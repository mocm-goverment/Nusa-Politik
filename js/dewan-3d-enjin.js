(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ui={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yh=0,Fl=1,vh=2;var yr=1,Mh=2,Ds=3,Oi=0,Rt=1,Yt=2,Ki=0,Ns=1,Ji=2,Ol=3,Bl=4,bh=5;var ji=100,Sh=101,Th=102,wh=103,Eh=104,Ah=200,Ch=201,Rh=202,Ph=203,kl=204,zl=205,Ih=206,Lh=207,Dh=208,Nh=209,Uh=210,Fh=211,Oh=212,Bh=213,kh=214,ma=0,ga=1,_a=2,ys=3,xa=4,ya=5,va=6,Ma=7,Gl=0,zh=1,Gh=2,ri=0,Vl=1,Hl=2,Wl=3,Xl=4,ql=5,Yl=6,Zl=7;var Kl=300,vi=301,Bi=302,vr=303,Mr=304,ba=1e3,$n=1001,Sa=1002,en=1003,Qa=1004;var Jl=1005;var Tn=1006,Vh=1007;var $i=1008;var Cn=1009,jl=1010,$l=1011,Us=1012,eo=1013,Yn=1014,gn=1015,Zn=1016,to=1017,no=1018,Qi=1020,Ql=35902,ec=35899,tc=1021,nc=1022,Fn=1023,ti=1026,ai=1027,$t=1028,io=1029,ki=1030,so=1031;var ro=1033,br=33776,Sr=33777,Tr=33778,wr=33779,ao=35840,oo=35841,lo=35842,co=35843,ho=36196,uo=37492,fo=37496,po=37488,mo=37489,Er=37490,go=37491,_o=37808,xo=37809,yo=37810,vo=37811,Mo=37812,bo=37813,So=37814,To=37815,wo=37816,Eo=37817,Ao=37818,Co=37819,Ro=37820,Po=37821,Io=36492,Lo=36494,Do=36495,No=36283,Uo=36284,Ar=36285,Fo=36286;var Js=2300,Ta=2301,da=2302,Tl=2303,wl=2400,El=2401,Al=2402;var Hh=3200;var Oo=0,Wh=1,Mi="",Ut="srgb",js="srgb-linear",$s="linear",Bt="srgb";var pa=7680;var Xh=519,qh=512,Yh=513,Zh=514,ic=515,Kh=516,Jh=517,sc=518,rc=519,jh=35044;var ac="300 es",Bn=2e3,vs=2001;function pf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var mf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mf.Float16Array=Float16Array);function gf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $h(){let i=Qs("canvas");return i.style.display="block",i}var Lc={},Ms=null;function oc(...i){let e="THREE."+i.shift();Ms?Ms("log",e,...i):console.log(e,...i)}function Qh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function gt(...i){i=Qh(i);let e="THREE."+i.shift();if(Ms)Ms("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function _t(...i){i=Qh(i);let e="THREE."+i.shift();if(Ms)Ms("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Qn(...i){let e=i.join(" ");e in Lc||(Lc[e]=!0,gt(...i))}function eu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var tu={[ma]:ma,[_a]:va,[xa]:xa,[ys]:ya,[ga]:ga,[va]:_a,[Ma]:Ma,[ya]:ys},Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dc=1234567,_s=Math.PI/180,bs=180/Math.PI;function es(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function lc(i,e){return(i%e+e)%e}function _f(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function xf(i,e,t){return i!==e?(t-i)/(e-i):0}function Ys(i,e,t){return(1-t)*i+t*e}function yf(i,e,t,n){return Ys(i,e,1-Math.exp(-t*n))}function vf(i,e=1){return e-Math.abs(lc(i,e*2)-e)}function Mf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function bf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Tf(i,e){return i+Math.random()*(e-i)}function wf(i){return i*(.5-Math.random())}function Ef(i){i!==void 0&&(Dc=i);let e=Dc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Af(i){return i*_s}function Cf(i){return i*bs}function Rf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Pf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Cr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function If(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*p,o*h,o*c);break;default:gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function iu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Bo={DEG2RAD:_s,RAD2DEG:bs,generateUUID:es,clamp:St,euclideanModulo:lc,mapLinear:_f,inverseLerp:xf,lerp:Ys,damp:yf,pingpong:vf,smoothstep:Mf,smootherstep:bf,randInt:Sf,randFloat:Tf,randFloatSpread:wf,seededRandom:Ef,degToRad:Af,radToDeg:Cf,isPowerOfTwo:Rf,ceilPowerOfTwo:Pf,floorPowerOfTwo:Cr,setQuaternionFromProperEuler:If,normalize:iu,denormalize:nu},He=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],p=r[a+1],m=r[a+2],I=r[a+3];if(d!==I||l!==f||c!==p||h!==m){let g=l*f+c*p+h*m+d*I;g<0&&(f=-f,p=-p,m=-m,I=-I,g=-g);let x=1-o;if(g<.9995){let R=Math.acos(g),V=Math.sin(R);x=Math.sin(x*R)/V,o=Math.sin(o*R)/V,l=l*x+f*o,c=c*x+p*o,h=h*x+m*o,d=d*x+I*o}else{l=l*x+f*o,c=c*x+p*o,h=h*x+m*o,d=d*x+I*o;let R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+h*d+l*p-c*f,e[t+1]=l*m+h*f+c*d-o*p,e[t+2]=c*m+h*p+o*f-l*d,e[t+3]=h*m-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*p*m,this._y=c*p*d-f*h*m,this._z=c*h*m+f*p*d,this._w=c*h*d-f*p*m;break;case"YXZ":this._x=f*h*d+c*p*m,this._y=c*p*d-f*h*m,this._z=c*h*m-f*p*d,this._w=c*h*d+f*p*m;break;case"ZXY":this._x=f*h*d-c*p*m,this._y=c*p*d+f*h*m,this._z=c*h*m+f*p*d,this._w=c*h*d-f*p*m;break;case"ZYX":this._x=f*h*d-c*p*m,this._y=c*p*d+f*h*m,this._z=c*h*m-f*p*d,this._w=c*h*d+f*p*m;break;case"YZX":this._x=f*h*d+c*p*m,this._y=c*p*d+f*h*m,this._z=c*h*m-f*p*d,this._w=c*h*d-f*p*m;break;case"XZY":this._x=f*h*d-c*p*m,this._y=c*p*d-f*h*m,this._z=c*h*m+f*p*d,this._w=c*h*d+f*p*m;break;default:gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},se=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jo.copy(this).projectOnVector(e),this.sub(jo)}reflect(e){return this.sub(jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jo=new se,Nc=new Ft,vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],m=n[8],I=s[0],g=s[3],x=s[6],R=s[1],V=s[4],D=s[7],K=s[2],G=s[5],b=s[8];return r[0]=a*I+o*R+l*K,r[3]=a*g+o*V+l*G,r[6]=a*x+o*D+l*b,r[1]=c*I+h*R+d*K,r[4]=c*g+h*V+d*G,r[7]=c*x+h*D+d*b,r[2]=f*I+p*R+m*K,r[5]=f*g+p*V+m*G,r[8]=f*x+p*D+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,p=c*r-a*l,m=t*d+n*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let I=1/m;return e[0]=d*I,e[1]=(s*c-h*n)*I,e[2]=(o*n-s*a)*I,e[3]=f*I,e[4]=(h*t-s*l)*I,e[5]=(s*r-o*t)*I,e[6]=p*I,e[7]=(n*l-c*t)*I,e[8]=(a*t-n*r)*I,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($o.makeScale(e,t)),this}rotate(e){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($o.makeRotation(-e)),this}translate(e,t){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($o.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$o=new vt,Uc=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fc=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lf(){let i={enabled:!0,workingColorSpace:js,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Bt&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Bt&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?$s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[js]:{primaries:e,whitePoint:n,transfer:$s,toXYZ:Uc,fromXYZ:Fc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:Bt,toXYZ:Uc,fromXYZ:Fc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var Ct=Lf();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var is,wa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{is===void 0&&(is=Qs("canvas")),is.width=e.width,is.height=e.height;let s=is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Df=0,Ss=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qo(s[a].image)):r.push(Qo(s[a]))}else r=Qo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(gt("Texture: Unable to serialize Texture."),{})}var Nf=0,el=new se,wn=class i extends Xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$n,s=$n,r=Tn,a=$i,o=Fn,l=Cn,c=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=es(),this.name="",this.source=new Ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(el).x}get height(){return this.source.getSize(el).y}get depth(){return this.source.getSize(el).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){gt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ba:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ba:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Kl;wn.DEFAULT_ANISOTROPY=1;var Wt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],m=l[9],I=l[2],g=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-I)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+I)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let V=(c+1)/2,D=(p+1)/2,K=(x+1)/2,G=(h+f)/4,b=(d+I)/4,z=(m+g)/4;return V>D&&V>K?V<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(V),s=G/n,r=b/n):D>K?D<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(D),n=G/s,r=z/s):K<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(K),n=b/r,s=z/r),this.set(n,s,r,t),this}let R=Math.sqrt((g-m)*(g-m)+(d-I)*(d-I)+(f-h)*(f-h));return Math.abs(R)<.001&&(R=1),this.x=(g-m)/R,this.y=(d-I)/R,this.z=(f-h)/R,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ea=class extends Xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ss(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Ea{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},er=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var xt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,f,p,m,I,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,f,p,m,I,g)}set(e,t,n,s,r,a,o,l,c,h,d,f,p,m,I,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=f,x[3]=p,x[7]=m,x[11]=I,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ss.setFromMatrixColumn(e,0).length(),r=1/ss.setFromMatrixColumn(e,1).length(),a=1/ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*d,m=o*h,I=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+m*c,t[5]=f-I*c,t[9]=-o*l,t[2]=I-f*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*d,m=c*h,I=c*d;t[0]=f+I*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=I+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*d,m=c*h,I=c*d;t[0]=f-I*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=I-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*d,m=o*h,I=o*d;t[0]=l*h,t[4]=m*c-p,t[8]=f*c+I,t[1]=l*d,t[5]=I*c+f,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,m=o*l,I=o*c;t[0]=l*h,t[4]=I-f*d,t[8]=m*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+m,t[10]=f-I*d}else if(e.order==="XZY"){let f=a*l,p=a*c,m=o*l,I=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+I,t[5]=a*h,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*h,t[10]=I*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uf,e,Ff)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Si.crossVectors(n,In),Si.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Si.crossVectors(n,In)),Si.normalize(),Nr.crossVectors(In,Si),s[0]=Si.x,s[4]=Nr.x,s[8]=In.x,s[1]=Si.y,s[5]=Nr.y,s[9]=In.y,s[2]=Si.z,s[6]=Nr.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],m=n[2],I=n[6],g=n[10],x=n[14],R=n[3],V=n[7],D=n[11],K=n[15],G=s[0],b=s[4],z=s[8],ne=s[12],N=s[1],L=s[5],j=s[9],ee=s[13],ce=s[2],F=s[6],ae=s[10],$=s[14],_e=s[3],fe=s[7],ye=s[11],Oe=s[15];return r[0]=a*G+o*N+l*ce+c*_e,r[4]=a*b+o*L+l*F+c*fe,r[8]=a*z+o*j+l*ae+c*ye,r[12]=a*ne+o*ee+l*$+c*Oe,r[1]=h*G+d*N+f*ce+p*_e,r[5]=h*b+d*L+f*F+p*fe,r[9]=h*z+d*j+f*ae+p*ye,r[13]=h*ne+d*ee+f*$+p*Oe,r[2]=m*G+I*N+g*ce+x*_e,r[6]=m*b+I*L+g*F+x*fe,r[10]=m*z+I*j+g*ae+x*ye,r[14]=m*ne+I*ee+g*$+x*Oe,r[3]=R*G+V*N+D*ce+K*_e,r[7]=R*b+V*L+D*F+K*fe,r[11]=R*z+V*j+D*ae+K*ye,r[15]=R*ne+V*ee+D*$+K*Oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],p=e[14],m=e[3],I=e[7],g=e[11],x=e[15],R=l*p-c*f,V=o*p-c*d,D=o*f-l*d,K=a*p-c*h,G=a*f-l*h,b=a*d-o*h;return t*(I*R-g*V+x*D)-n*(m*R-g*K+x*G)+s*(m*V-I*K+x*b)-r*(m*D-I*G+g*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],p=e[11],m=e[12],I=e[13],g=e[14],x=e[15],R=t*o-n*a,V=t*l-s*a,D=t*c-r*a,K=n*l-s*o,G=n*c-r*o,b=s*c-r*l,z=h*I-d*m,ne=h*g-f*m,N=h*x-p*m,L=d*g-f*I,j=d*x-p*I,ee=f*x-p*g,ce=R*ee-V*j+D*L+K*N-G*ne+b*z;if(ce===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/ce;return e[0]=(o*ee-l*j+c*L)*F,e[1]=(s*j-n*ee-r*L)*F,e[2]=(I*b-g*G+x*K)*F,e[3]=(f*G-d*b-p*K)*F,e[4]=(l*N-a*ee-c*ne)*F,e[5]=(t*ee-s*N+r*ne)*F,e[6]=(g*D-m*b-x*V)*F,e[7]=(h*b-f*D+p*V)*F,e[8]=(a*j-o*N+c*z)*F,e[9]=(n*N-t*j-r*z)*F,e[10]=(m*G-I*D+x*R)*F,e[11]=(d*D-h*G-p*R)*F,e[12]=(o*ne-a*L-l*z)*F,e[13]=(t*L-n*ne+s*z)*F,e[14]=(I*V-m*K-g*R)*F,e[15]=(h*K-d*V+f*R)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,p=r*h,m=r*d,I=a*h,g=a*d,x=o*d,R=l*c,V=l*h,D=l*d,K=n.x,G=n.y,b=n.z;return s[0]=(1-(I+x))*K,s[1]=(p+D)*K,s[2]=(m-V)*K,s[3]=0,s[4]=(p-D)*G,s[5]=(1-(f+x))*G,s[6]=(g+R)*G,s[7]=0,s[8]=(m+V)*b,s[9]=(g-R)*b,s[10]=(1-(f+I))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ss.set(s[0],s[1],s[2]).length(),o=ss.set(s[4],s[5],s[6]).length(),l=ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);let c=1/a,h=1/o,d=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,t.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Bn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),m,I;if(l)m=r/(a-r),I=a*r/(a-r);else if(o===Bn)m=-(a+r)/(a-r),I=-2*a*r/(a-r);else if(o===vs)m=-a/(a-r),I=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=I,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Bn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),m,I;if(l)m=1/(a-r),I=a/(a-r);else if(o===Bn)m=-2/(a-r),I=-(a+r)/(a-r);else if(o===vs)m=-1/(a-r),I=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=I,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ss=new se,Gn=new xt,Uf=new se(0,0,0),Ff=new se(1,1,1),Si=new se,Nr=new se,In=new se,Oc=new xt,Bc=new Ft,jt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jt.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Of=0,kc=new se,rs=new Ft,hi=new xt,Ur=new se,ks=new se,Bf=new se,kf=new Ft,zc=new se(1,0,0),Gc=new se(0,1,0),Vc=new se(0,0,1),Hc={type:"added"},zf={type:"removed"},as={type:"childadded",child:null},tl={type:"childremoved",child:null},nl=!0,il=!0,En=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new se,t=new jt,n=new Ft,s=new se(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new vt}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=nl,this.matrixWorldAutoUpdate=il,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(zc,e)}rotateY(e){return this.rotateOnAxis(Gc,e)}rotateZ(e){return this.rotateOnAxis(Vc,e)}translateOnAxis(e,t){return kc.copy(e).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zc,e)}translateY(e){return this.translateOnAxis(Gc,e)}translateZ(e){return this.translateOnAxis(Vc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ur.copy(e):Ur.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(ks,Ur,this.up):hi.lookAt(Ur,ks,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(hi),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hc),as.child=e,this.dispatchEvent(as),as.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zf),tl.child=e,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hc),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,e,Bf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il=e}};En.DEFAULT_UP=new se(0,1,0);var bt=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gf={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let I of e.hand.values()){let g=t.getJointPose(I,n),x=this._getHandJoint(c,I);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Vi={h:0,s:0,l:0};function sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ct.workingColorSpace){if(e=lc(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=sl(a,r,e+1/3),this.g=sl(a,r,e),this.b=sl(a,r,e-1/3)}return Ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&gt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:gt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);gt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=su[e.toLowerCase()];return n!==void 0?this.setHex(n,t):gt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return Ct.workingToColorSpace(vn.copy(this),e),Math.round(St(vn.r*255,0,255))*65536+Math.round(St(vn.g*255,0,255))*256+Math.round(St(vn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Ut){Ct.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(Vi),Vn.s===0&&(Vn.h=Vi.h),Vi.s===0&&(Vi.h=Vn.h);let n=Ys(Vn.h,Vi.h,t),s=Ys(Vn.s,Vi.s,t),r=Ys(Vn.l,Vi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ke;Ke.NAMES=su;var tr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ke(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},tn=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jt,this.environmentIntensity=1,this.environmentRotation=new jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new se,ui=new se,rl=new se,fi=new se,os=new se,ls=new se,Wc=new se,al=new se,ol=new se,ll=new se,cl=new Wt,hl=new Wt,ul=new Wt,Es=class i{constructor(e=new se,t=new se,n=new se){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),ui.subVectors(n,t),rl.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(ui),l=Hn.dot(rl),c=ui.dot(ui),h=ui.dot(rl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return cl.setScalar(0),hl.setScalar(0),ul.setScalar(0),cl.fromBufferAttribute(e,t),hl.fromBufferAttribute(e,n),ul.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(cl,r.x),a.addScaledVector(hl,r.y),a.addScaledVector(ul,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),ui.subVectors(e,t),Hn.cross(ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Hn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;os.subVectors(s,n),ls.subVectors(r,n),al.subVectors(e,n);let l=os.dot(al),c=ls.dot(al);if(l<=0&&c<=0)return t.copy(n);ol.subVectors(e,s);let h=os.dot(ol),d=ls.dot(ol);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(os,a);ll.subVectors(e,r);let p=os.dot(ll),m=ls.dot(ll);if(m>=0&&p<=m)return t.copy(r);let I=p*c-l*m;if(I<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ls,o);let g=h*m-p*d;if(g<=0&&d-h>=0&&p-m>=0)return Wc.subVectors(r,s),o=(d-h)/(d-h+(p-m)),t.copy(s).addScaledVector(Wc,o);let x=1/(g+I+f);return a=I*x,o=f*x,t.copy(n).addScaledVector(os,a).addScaledVector(ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kn=class{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(e.matrixWorld),this.union(Fr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zs),Or.subVectors(this.max,zs),cs.subVectors(e.a,zs),hs.subVectors(e.b,zs),us.subVectors(e.c,zs),!fl(Vf,cs,hs,us,Or)))return!1;Ti.subVectors(hs,cs),wi.subVectors(us,hs),Hi.subVectors(cs,us);let t=[0,-Ti.z,Ti.y,0,-wi.z,wi.y,0,-Hi.z,Hi.y,Ti.z,0,-Ti.x,wi.z,0,-wi.x,Hi.z,0,-Hi.x,-Ti.y,Ti.x,0,-wi.y,wi.x,0,-Hi.y,Hi.x,0];return fl(t,cs,hs,us,Or)?(Br.crossVectors(Ti,wi),t=[Br.x,Br.y,Br.z],fl(t,cs,hs,us,Or)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new se,new se,new se,new se,new se,new se,new se,new se],Wn=new se,Fr=new kn,cs=new se,hs=new se,us=new se,Ti=new se,wi=new se,Hi=new se,zs=new se,Or=new se,Br=new se,Wi=new se,Vf=[1,0,0,0,1,0,0,0,1];function fl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wi.fromArray(i,r);let o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=e.dot(Wi),c=t.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var on=new se,kr=new He,Hf=0,zt=class extends Xn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jh,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?cc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)kr.fromBufferAttribute(this,t),kr.applyMatrix3(e),this.setXY(t,kr.x,kr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):iu(e,this.array)}};var As=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cs=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Dt=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wf=new kn,Gs=new se,dl=new se,gi=class{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);let t=Gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(dl)),this.expandByPoint(Gs.copy(e.center).sub(dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xf=0,On=new xt,pl=new En,fs=new se,Ln=new kn,Vs=new kn,Jn=new se,zr=new se,Gr=new se,ln=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pf(e)?Cs:As)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return pl.lookAt(e),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,Ln.min),Gr.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(zr),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(zr.addVectors(Ln.min,Vs.min),Gr.addVectors(Ln.max,Vs.max),Ln.expandByPoint(zr),Ln.expandByPoint(Gr)):(Ln.expandByPoint(Vs.min),Ln.expandByPoint(Vs.max))}Ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Jn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Jn.fromBufferAttribute(o,c),l&&(fs.fromBufferAttribute(e,c),Jn.add(fs)),s=Math.max(s,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let ne=0;ne<n.count;ne++)o[ne]=new se,l[ne]=new se;let h=new se,d=new se,f=new se,p=new He,m=new He,I=new He,g=new se,x=new se;function R(ne,N,L){c[ne]=c[N]=c[L]=1,h.fromBufferAttribute(n,ne),d.fromBufferAttribute(n,N),f.fromBufferAttribute(n,L),p.fromBufferAttribute(r,ne),m.fromBufferAttribute(r,N),I.fromBufferAttribute(r,L),d.sub(h),f.sub(h),m.sub(p),I.sub(p);let j=1/(m.x*I.y-I.x*m.y);isFinite(j)&&(g.copy(d).multiplyScalar(I.y).addScaledVector(f,-m.y).multiplyScalar(j),x.copy(f).multiplyScalar(m.x).addScaledVector(d,-I.x).multiplyScalar(j),o[ne].add(g),o[N].add(g),o[L].add(g),l[ne].add(x),l[N].add(x),l[L].add(x))}let V=this.groups;V.length===0&&(V=[{start:0,count:e.count}]);for(let ne=0,N=V.length;ne<N;++ne){let L=V[ne],j=L.start,ee=L.count;for(let ce=j,F=Math.min(e.count,j+ee);ce<F;ce+=3)R(e.getX(ce+0),e.getX(ce+1),e.getX(ce+2))}let D=new se,K=new se,G=new se,b=new se;function z(ne){G.fromBufferAttribute(s,ne),b.copy(G);let N=o[ne];D.copy(N),D.sub(G.multiplyScalar(G.dot(N))).normalize(),D.lengthSq()===0&&(Math.abs(b.x)<.9?D.set(1,0,0):D.set(0,1,0),D.crossVectors(b,D).normalize()),K.crossVectors(b,N);let j=K.dot(l[ne])<0?-1:1;a.setXYZW(ne,D.x,D.y,D.z,j)}for(let ne=0,N=n.count;ne<N;++ne)c[ne]&&z(ne);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new se,r=new se,a=new se,o=new se,l=new se,c=new se,h=new se,d=new se;if(e)for(let f=0,p=e.count;f<p;f+=3){let m=e.getX(f+0),I=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,I),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,I),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(I,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jn.fromBufferAttribute(e,t),Jn.normalize(),e.setXYZ(t,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),p=0,m=0;for(let I=0,g=l.length;I<g;I++){o.isInterleavedBufferAttribute?p=l[I]*o.data.stride+o.offset:p=l[I]*h;for(let x=0;x<h;x++)f[m++]=c[p++]}return new zt(f,h,d)}if(this.index===null)return gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ml=new se,qf=new se,Yf=new vt,Sn=class{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ml.subVectors(n,t).cross(qf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yf.getNormalMatrix(e),s=this.coplanarPoint(ml).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zf=0,_i=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Ns,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=zl,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){gt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Sn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new He().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var pi=new se,gl=new se,Vr=new se,Hr=new se,Ai=class{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gl.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),Hr.copy(this.origin).sub(gl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Vr),o=Hr.dot(this.direction),l=-Hr.dot(Vr),c=Hr.lengthSq(),h=Math.abs(1-a*a),d,f,p,m;if(h>0)if(d=a*l-o,f=a*o-l,m=r*h,d>=0)if(f>=-m)if(f<=m){let I=1/h;d*=I,f*=I,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(gl).addScaledVector(Vr,f),p}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,f=e.y-a.y,p=e.z-a.z,m=t.x-a.x,I=t.y-a.y,g=t.z-a.z,x=n.x-a.x,R=n.y-a.y,V=n.z-a.z,D=Math.abs(l),K=Math.abs(c),G=Math.abs(h),b,z,ne,N,L,j,ee,ce,F,ae,$,_e;if(D>=K&&D>=G?(ne=l,j=d,F=m,_e=x,l>=0?(b=c,z=h,N=f,L=p,ee=I,ce=g,ae=R,$=V):(b=h,z=c,N=p,L=f,ee=g,ce=I,ae=V,$=R)):K>=G?(ne=c,j=f,F=I,_e=R,c>=0?(b=h,z=l,N=p,L=d,ee=g,ce=m,ae=V,$=x):(b=l,z=h,N=d,L=p,ee=m,ce=g,ae=x,$=V)):(ne=h,j=p,F=g,_e=V,h>=0?(b=l,z=c,N=d,L=f,ee=m,ce=I,ae=x,$=R):(b=c,z=l,N=f,L=d,ee=I,ce=m,ae=R,$=x)),ne===0)return null;let fe=b/ne,ye=z/ne,Oe=1/ne,Re=N-fe*j,ze=L-ye*j,xe=ee-fe*F,pe=ce-ye*F,Ue=ae-fe*_e,We=$-ye*_e,Le=Ue*pe-We*xe,Be=Re*We-ze*Ue,Je=xe*ze-pe*Re;if(s){if(Le<0||Be<0||Je<0)return null}else if((Le<0||Be<0||Je<0)&&(Le>0||Be>0||Je>0))return null;let Se=Le+Be+Je;if(Se===0)return null;let De=Oe*(Le*j+Be*F+Je*_e);return(Se>0?De<0:De>0)?null:this.at(De/Se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xc=new xt,Xi=new Ai,Wr=new gi,qc=new se,Xr=new se,qr=new se,Yr=new se,Yc=new se,Zc=new se,Kc=new se,Zr=new He,Kr=new He,Jr=new He,_l=new Wt,jr=new Wt,Jc=new se,$r=new se,ht=class extends En{constructor(e=new ln,t=new dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){jr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(_l.fromBufferAttribute(a[c],t),o?jr.addScaledVector(_l,d):jr.addScaledVector(_l.sub(n),d))}n.add(jr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(Wr.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Wr,qc)===null||Xi.origin.distanceToSquared(qc)>(e.far-e.near)**2))&&(Xc.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,I=f.length;m<I;m++){let g=f[m],x=a[g.materialIndex],R=Math.max(g.start,p.start),V=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let D=R,K=V;D<K;D+=3){let G=o.getX(D),b=o.getX(D+1),z=o.getX(D+2);s=Qr(this,x,e,n,c,h,d,G,b,z),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),I=Math.min(o.count,p.start+p.count);for(let g=m,x=I;g<x;g+=3){let R=o.getX(g),V=o.getX(g+1),D=o.getX(g+2);s=Qr(this,a,e,n,c,h,d,R,V,D),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,I=f.length;m<I;m++){let g=f[m],x=a[g.materialIndex],R=Math.max(g.start,p.start),V=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let D=R,K=V;D<K;D+=3){let G=D,b=D+1,z=D+2;s=Qr(this,x,e,n,c,h,d,G,b,z),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),I=Math.min(l.count,p.start+p.count);for(let g=m,x=I;g<x;g+=3){let R=g,V=g+1,D=g+2;s=Qr(this,a,e,n,c,h,d,R,V,D),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Kf(i,e,t,n,s,r,a,o){let l;if(e.side===Rt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Oi,o),l===null)return null;$r.copy(o),$r.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo($r);return c<t.near||c>t.far?null:{distance:c,point:$r.clone(),object:i}}function Qr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Xr),i.getVertexAttribute("position",l,qr),i.getVertexAttribute("position",c,Yr);let h=Kf(i,e,t,n,Xr,qr,Yr,Jc);if(h){let d=new se;Es.getBarycoord(Jc,Xr,qr,Yr,d),s&&(i.getVertexAttribute("uv",o,Zr),i.getVertexAttribute("uv",l,Kr),i.getVertexAttribute("uv",c,Jr),h.uv=new He().addScaledVector(Zr,d.x).addScaledVector(Kr,d.y).addScaledVector(Jr,d.z)),r&&(i.getVertexAttribute("uv1",o,Zr),i.getVertexAttribute("uv1",l,Kr),i.getVertexAttribute("uv1",c,Jr),h.uv1=new He().addScaledVector(Zr,d.x).addScaledVector(Kr,d.y).addScaledVector(Jr,d.z)),a&&(i.getVertexAttribute("normal",o,Yc),i.getVertexAttribute("normal",l,Zc),i.getVertexAttribute("normal",c,Kc),h.normal=new se().addScaledVector(Yc,d.x).addScaledVector(Zc,d.y).addScaledVector(Kc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new se,materialIndex:0};Es.getNormal(Xr,qr,Yr,f.normal),h.face=f,h.barycoord=d}return h}var qt=class extends wn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=en,h=en,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class extends zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ds=new xt,jc=new xt,ea=[],$c=new kn,Jf=new xt,Hs=new ht,Ws=new gi,mn=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),$c.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union($c)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),Ws.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),e.ray.intersectsSphere(Ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),jc.multiplyMatrices(n,ds),Hs.matrixWorld=jc,Hs.raycast(e,ea);for(let a=0,o=ea.length;a<o;a++){let l=ea[a];l.instanceId=r,l.object=this,t.push(l)}ea.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qt(new Float32Array(s*this.count),s,this.count,$t,gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qi=new gi,jf=new He(.5,.5),ta=new se,Ci=class{constructor(e=new Sn,t=new Sn,n=new Sn,s=new Sn,r=new Sn,a=new Sn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],p=r[7],m=r[8],I=r[9],g=r[10],x=r[11],R=r[12],V=r[13],D=r[14],K=r[15];if(s[0].setComponents(c-a,p-h,x-m,K-R).normalize(),s[1].setComponents(c+a,p+h,x+m,K+R).normalize(),s[2].setComponents(c+o,p+d,x+I,K+V).normalize(),s[3].setComponents(c-o,p-d,x-I,K-V).normalize(),n)s[4].setComponents(l,f,g,D).normalize(),s[5].setComponents(c-l,p-f,x-g,K-D).normalize();else if(s[4].setComponents(c-l,p-f,x-g,K-D).normalize(),t===Bn)s[5].setComponents(c+l,p+f,x+g,K+D).normalize();else if(t===vs)s[5].setComponents(l,f,g,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=jf.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ta.x=s.normal.x>0?e.max.x:e.min.x,ta.y=s.normal.y>0?e.max.y:e.min.y,ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qc=new xt,Ca=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Qc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(Qc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ci),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ri=class extends _i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ra=new se,Pa=new se,eh=new xt,Xs=new Ai,na=new gi,xl=new se,th=new se,Ia=class extends En{constructor(e=new ln,t=new Ri){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ra.fromBufferAttribute(t,s-1),Pa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ra.distanceTo(Pa);e.setAttribute("lineDistance",new Dt(n,1))}else gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,e.ray.intersectsSphere(na)===!1)return;eh.copy(s).invert(),Xs.copy(e.ray).applyMatrix4(eh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let I=p,g=m-1;I<g;I+=c){let x=h.getX(I),R=h.getX(I+1),V=ia(this,e,Xs,l,x,R,I);V&&t.push(V)}if(this.isLineLoop){let I=h.getX(m-1),g=h.getX(p),x=ia(this,e,Xs,l,I,g,m-1);x&&t.push(x)}}else{let p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let I=p,g=m-1;I<g;I+=c){let x=ia(this,e,Xs,l,I,I+1,I);x&&t.push(x)}if(this.isLineLoop){let I=ia(this,e,Xs,l,m-1,p,m-1);I&&t.push(I)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ia(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ra.fromBufferAttribute(o,s),Pa.fromBufferAttribute(o,r),t.distanceSqToSegment(Ra,Pa,xl,th)>n)return;xl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xl);if(!(c<e.near||c>e.far))return{distance:c,point:th.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var nh=new se,ih=new se,Yi=class extends Ia{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)nh.fromBufferAttribute(t,s),ih.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nh.distanceTo(ih);e.setAttribute("lineDistance",new Dt(n,1))}else gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var nr=class extends wn{constructor(e=[],t=vi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},an=class extends wn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends wn{constructor(e,t,n=Yn,s,r,a,o=en,l=en,c,h=ti,d=1){if(h!==ti&&h!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ir=class extends yi{constructor(e,t=Yn,n=vi,s,r,a=en,o=en,l,c=ti){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sr=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ot=class i extends ln{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,p=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(d,2));function m(I,g,x,R,V,D,K,G,b,z,ne){let N=D/b,L=K/z,j=D/2,ee=K/2,ce=G/2,F=b+1,ae=z+1,$=0,_e=0,fe=new se;for(let ye=0;ye<ae;ye++){let Oe=ye*L-ee;for(let Re=0;Re<F;Re++){let ze=Re*N-j;fe[I]=ze*R,fe[g]=Oe*V,fe[x]=ce,c.push(fe.x,fe.y,fe.z),fe[I]=0,fe[g]=0,fe[x]=G>0?1:-1,h.push(fe.x,fe.y,fe.z),d.push(Re/b),d.push(1-ye/z),$+=1}}for(let ye=0;ye<z;ye++)for(let Oe=0;Oe<b;Oe++){let Re=f+Oe+F*ye,ze=f+Oe+F*(ye+1),xe=f+(Oe+1)+F*(ye+1),pe=f+(Oe+1)+F*ye;l.push(Re,ze,pe),l.push(ze,xe,pe),_e+=6}o.addGroup(p,_e,ne),p+=_e,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ni=class i extends ln{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,f=t,p=2*d+f,m=n*2+r,I=s+1,g=new se,x=new se;for(let R=0;R<=m;R++){let V=0,D=0,K=0,G=0;if(R<=n){let ne=R/n,N=ne*Math.PI/2;D=-h-e*Math.cos(N),K=e*Math.sin(N),G=-e*Math.cos(N),V=ne*d}else if(R<=n+r){let ne=(R-n)/r;D=-h+ne*t,K=e,G=0,V=d+ne*f}else{let ne=(R-n-r)/n,N=ne*Math.PI/2;D=h+e*Math.sin(N),K=e*Math.cos(N),G=e*Math.sin(N),V=d+f+ne*d}let b=Math.max(0,Math.min(1,V/p)),z=0;R===0?z=-.5/s:R===m&&(z=.5/s);for(let ne=0;ne<=s;ne++){let N=ne/s,L=N*Math.PI*2,j=Math.sin(L),ee=Math.cos(L);x.x=-K*ee,x.y=D,x.z=K*j,o.push(x.x,x.y,x.z),g.set(-K*ee,G,K*j),g.normalize(),l.push(g.x,g.y,g.z),c.push(N+z,b)}if(R>0){let ne=(R-1)*I;for(let N=0;N<s;N++){let L=ne+N,j=ne+N+1,ee=R*I+N,ce=R*I+N+1;a.push(L,j,ee),a.push(j,ce,ee)}}}this.setIndex(a),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Et=class i extends ln{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],m=0,I=[],g=n/2,x=0;R(),a===!1&&(e>0&&V(!0),t>0&&V(!1)),this.setIndex(h),this.setAttribute("position",new Dt(d,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(p,2));function R(){let D=new se,K=new se,G=0,b=(t-e)/n;for(let z=0;z<=r;z++){let ne=[],N=z/r,L=N*(t-e)+e;for(let j=0;j<=s;j++){let ee=j/s,ce=ee*l+o,F=Math.sin(ce),ae=Math.cos(ce);K.x=L*F,K.y=-N*n+g,K.z=L*ae,d.push(K.x,K.y,K.z),D.set(F,b,ae).normalize(),f.push(D.x,D.y,D.z),p.push(ee,1-N),ne.push(m++)}I.push(ne)}for(let z=0;z<s;z++)for(let ne=0;ne<r;ne++){let N=I[ne][z],L=I[ne+1][z],j=I[ne+1][z+1],ee=I[ne][z+1];(e>0||ne!==0)&&(h.push(N,L,ee),G+=3),(t>0||ne!==r-1)&&(h.push(L,j,ee),G+=3)}c.addGroup(x,G,0),x+=G}function V(D){let K=m,G=new He,b=new se,z=0,ne=D===!0?e:t,N=D===!0?1:-1;for(let j=1;j<=s;j++)d.push(0,g*N,0),f.push(0,N,0),p.push(.5,.5),m++;let L=m;for(let j=0;j<=s;j++){let ce=j/s*l+o,F=Math.cos(ce),ae=Math.sin(ce);b.x=ne*ae,b.y=g*N,b.z=ne*F,d.push(b.x,b.y,b.z),f.push(0,N,0),G.x=F*.5+.5,G.y=ae*.5*N+.5,p.push(G.x,G.y),m++}for(let j=0;j<s;j++){let ee=K+j,ce=L+j;D===!0?h.push(ce,ce+1,ee):h.push(ce+1,ce,ee),z+=3}c.addGroup(x,z,D===!0?1:2),x+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ii=class i extends Et{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var sa=new se,ra=new se,yl=new se,aa=new Es,rr=class extends ln{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(_s*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),f=new Map,p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:I,b:g,c:x}=aa;if(I.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),x.fromBufferAttribute(o,c[2]),aa.getNormal(yl),d[0]=`${Math.round(I.x*s)},${Math.round(I.y*s)},${Math.round(I.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let R=0;R<3;R++){let V=(R+1)%3,D=d[R],K=d[V],G=aa[h[R]],b=aa[h[V]],z=`${D}_${K}`,ne=`${K}_${D}`,N=f.get(ne);N?(yl.dot(N.normal)<=r&&(p.push(G.x,G.y,G.z),p.push(b.x,b.y,b.z)),f.set(ne,null)):f.has(z)||f.set(z,{index0:c[R],index1:c[V],normal:yl.clone()})}}for(let m of f.values())if(m){let{index0:I,index1:g}=m;sa.fromBufferAttribute(o,I),ra.fromBufferAttribute(o,g),p.push(sa.x,sa.y,sa.z),p.push(ra.x,ra.y,ra.z)}this.setAttribute("position",new Dt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){gt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new He:new se);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new se,s=[],r=[],a=[],o=new se,l=new xt;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new se)}r[0]=new se,a[0]=new se;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(St(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(St(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Rs=class extends Nn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new He){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},La=class extends Rs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var sh=new se,rh=new se,vl=new hc,Ml=new hc,bl=new hc,Da=class extends Nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new se){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(rh.subVectors(s[0],s[1]).add(s[0]),c=rh);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(sh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),p),I=Math.pow(d.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);I<1e-4&&(I=1),m<1e-4&&(m=I),g<1e-4&&(g=I),vl.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,m,I,g),Ml.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,m,I,g),bl.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,m,I,g)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Ml.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),bl.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(vl.calc(l),Ml.calc(l),bl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ah(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function $f(i,e){let t=1-i;return t*t*e}function Qf(i,e){return 2*(1-i)*i*e}function ed(i,e){return i*i*e}function Zs(i,e,t,n){return $f(i,e)+Qf(i,t)+ed(i,n)}function td(i,e){let t=1-i;return t*t*t*e}function nd(i,e){let t=1-i;return 3*t*t*i*e}function id(i,e){return 3*(1-i)*i*i*e}function sd(i,e){return i*i*i*e}function Ks(i,e,t,n,s){return td(i,e)+nd(i,t)+id(i,n)+sd(i,s)}var ar=class extends Nn{constructor(e=new He,t=new He,n=new He,s=new He){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new He){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ks(e,s.x,r.x,a.x,o.x),Ks(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Na=class extends Nn{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ks(e,s.x,r.x,a.x,o.x),Ks(e,s.y,r.y,a.y,o.y),Ks(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},or=class extends Nn{constructor(e=new He,t=new He){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new He){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new He){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends Nn{constructor(e=new se,t=new se){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lr=class extends Nn{constructor(e=new He,t=new He,n=new He){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new He){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Zs(e,s.x,r.x,a.x),Zs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends Nn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Zs(e,s.x,r.x,a.x),Zs(e,s.y,r.y,a.y),Zs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cr=class extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new He){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(ah(o,l.x,c.x,h.x,d.x),ah(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new He().fromArray(s))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:La,CatmullRomCurve3:Da,CubicBezierCurve:ar,CubicBezierCurve3:Na,EllipseCurve:Rs,LineCurve:or,LineCurve3:Ua,QuadraticBezierCurve:lr,QuadraticBezierCurve3:Fa,SplineCurve:cr}),Oa=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Cl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},hr=class extends Oa{constructor(e){super(),this.type="Path",this.currentPoint=new He,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new or(this.currentPoint.clone(),new He(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new lr(this.currentPoint.clone(),new He(e,t),new He(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ar(this.currentPoint.clone(),new He(e,t),new He(n,s),new He(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new cr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Rs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pi=class extends hr{constructor(e){super(e),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new hr().fromJSON(s))}return this}};function rd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ru(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=hd(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let f=t;f<s;f+=t){let p=i[f],m=i[f+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ur(r,a,t,o,l,c,0),a}function ru(i,e,t,n,s){let r;if(s===Md(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=oh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=oh(a/n|0,i[a],i[a+1],r);return r&&Ps(r,r.next)&&(dr(r),r=r.next),r}function Zi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ps(t,t.next)||Qt(t.prev,t,t.next)===0)){if(dr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ur(i,e,t,n,s,r,a){if(!i)return;!a&&r&&md(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?od(i,n,s,r):ad(i)){e.push(l.i,i.i,c.i),dr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ld(Zi(i),e),ur(i,e,t,n,s,r,2)):a===2&&cd(i,e,t,n,s,r):ur(Zi(i),e,t,n,s,r,1);break}}}function ad(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=p&&qs(s,o,r,l,a,c,m.x,m.y)&&Qt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function od(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Qt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,p=Math.min(o,l,c),m=Math.min(h,d,f),I=Math.max(o,l,c),g=Math.max(h,d,f),x=Rl(p,m,e,t,n),R=Rl(I,g,e,t,n),V=i.prevZ,D=i.nextZ;for(;V&&V.z>=x&&D&&D.z<=R;){if(V.x>=p&&V.x<=I&&V.y>=m&&V.y<=g&&V!==s&&V!==a&&qs(o,h,l,d,c,f,V.x,V.y)&&Qt(V.prev,V,V.next)>=0||(V=V.prevZ,D.x>=p&&D.x<=I&&D.y>=m&&D.y<=g&&D!==s&&D!==a&&qs(o,h,l,d,c,f,D.x,D.y)&&Qt(D.prev,D,D.next)>=0))return!1;D=D.nextZ}for(;V&&V.z>=x;){if(V.x>=p&&V.x<=I&&V.y>=m&&V.y<=g&&V!==s&&V!==a&&qs(o,h,l,d,c,f,V.x,V.y)&&Qt(V.prev,V,V.next)>=0)return!1;V=V.prevZ}for(;D&&D.z<=R;){if(D.x>=p&&D.x<=I&&D.y>=m&&D.y<=g&&D!==s&&D!==a&&qs(o,h,l,d,c,f,D.x,D.y)&&Qt(D.prev,D,D.next)>=0)return!1;D=D.nextZ}return!0}function ld(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ps(n,s)&&ou(n,t,t.next,s)&&fr(n,s)&&fr(s,n)&&(e.push(n.i,t.i,s.i),dr(t),dr(t.next),t=i=s),t=t.next}while(t!==i);return Zi(t)}function cd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&xd(a,o)){let l=lu(a,o);a=Zi(a,a.next),l=Zi(l,l.next),ur(a,e,t,n,s,r,0),ur(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function hd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=ru(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(_d(c))}s.sort(ud);for(let r=0;r<s.length;r++)t=fd(s[r],t);return t}function ud(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function fd(i,e){let t=dd(i,e);if(!t)return e;let n=lu(t,i);return Zi(n,n.next),Zi(t,t.next)}function dd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ps(i,t))return t;do{if(Ps(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&au(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);fr(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&pd(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function pd(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function md(i,e,t,n){let s=i;do s.z===0&&(s.z=Rl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gd(s)}function gd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Rl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function _d(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function au(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function qs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&au(i,e,t,n,s,r,a,o)}function xd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!yd(i,e)&&(fr(i,e)&&fr(e,i)&&vd(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||Ps(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ps(i,e){return i.x===e.x&&i.y===e.y}function ou(i,e,t,n){let s=la(Qt(i,e,t)),r=la(Qt(i,e,n)),a=la(Qt(t,n,i)),o=la(Qt(t,n,e));return!!(s!==r&&a!==o||s===0&&oa(i,t,e)||r===0&&oa(i,n,e)||a===0&&oa(t,i,n)||o===0&&oa(t,e,n))}function oa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function la(i){return i>0?1:i<0?-1:0}function yd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ou(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function fr(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function vd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function lu(i,e){let t=Pl(i.i,i.x,i.y),n=Pl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function oh(i,e,t,n){let s=Pl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Md(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Il=class{static triangulate(e,t,n=2){return rd(e,t,n)}},ei=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];lh(e),ch(n,e);let a=e.length;t.forEach(lh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,ch(n,t[l]);let o=Il.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function lh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ch(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ii=class i extends ln{constructor(e=new Pi([new He(.5,.5),new He(-.5,.5),new He(-.5,-.5),new He(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Dt(s,3)),this.setAttribute("uv",new Dt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,I=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,R=t.UVGenerator!==void 0?t.UVGenerator:bd,V,D=!1,K,G,b,z;if(x){V=x.getSpacedPoints(h),D=!0,f=!1;let ge=x.isCatmullRomCurve3?x.closed:!1;K=x.computeFrenetFrames(h,ge),G=new se,b=new se,z=new se}f||(g=0,p=0,m=0,I=0);let ne=o.extractPoints(c),N=ne.shape,L=ne.holes;!ei.isClockWise(N)&&(N=N.reverse());for(let ge=0,ve=L.length;ge<ve;ge++){let Pe=L[ge];ei.isClockWise(Pe)&&(L[ge]=Pe.reverse())}function ee(ge){let Pe=10000000000000001e-36,Ie=ge[0];for(let Ce=1;Ce<=ge.length;Ce++){let Ve=Ce%ge.length,ke=ge[Ve],et=ke.x-Ie.x,Qe=ke.y-Ie.y,Ye=et*et+Qe*Qe,te=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Ie.x),Math.abs(Ie.y)),mt=Pe*te*te;if(Ye<=mt){ge.splice(Ve,1),Ce--;continue}Ie=ke}}ee(N),L.forEach(ee);let ce=L.length,F=N;for(let ge=0;ge<ce;ge++){let ve=L[ge];N=N.concat(ve)}function ae(ge,ve,Pe){return ve||_t("ExtrudeGeometry: vec does not exist"),ge.clone().addScaledVector(ve,Pe)}let $=N.length;function _e(ge,ve,Pe){let Ie,Ce,Ve,ke=ge.x-ve.x,et=ge.y-ve.y,Qe=Pe.x-ge.x,Ye=Pe.y-ge.y,te=ke*ke+et*et,mt=ke*Ye-et*Qe;if(Math.abs(mt)>Number.EPSILON){let Xe=Math.sqrt(te),at=Math.sqrt(Qe*Qe+Ye*Ye),Fe=ve.x-et/Xe,st=ve.y+ke/Xe,qe=Pe.x-Ye/at,Ze=Pe.y+Qe/at,q=((qe-Fe)*Ye-(Ze-st)*Qe)/(ke*Ye-et*Qe);Ie=Fe+ke*q-ge.x,Ce=st+et*q-ge.y;let S=Ie*Ie+Ce*Ce;if(S<=2)return new He(Ie,Ce);Ve=Math.sqrt(S/2)}else{let Xe=!1;ke>Number.EPSILON?Qe>Number.EPSILON&&(Xe=!0):ke<-Number.EPSILON?Qe<-Number.EPSILON&&(Xe=!0):Math.sign(et)===Math.sign(Ye)&&(Xe=!0),Xe?(Ie=-et,Ce=ke,Ve=Math.sqrt(te)):(Ie=ke,Ce=et,Ve=Math.sqrt(te/2))}return new He(Ie/Ve,Ce/Ve)}let fe=[];for(let ge=0,ve=F.length,Pe=ve-1,Ie=ge+1;ge<ve;ge++,Pe++,Ie++)Pe===ve&&(Pe=0),Ie===ve&&(Ie=0),fe[ge]=_e(F[ge],F[Pe],F[Ie]);let ye=[],Oe,Re=fe.concat();for(let ge=0,ve=ce;ge<ve;ge++){let Pe=L[ge];Oe=[];for(let Ie=0,Ce=Pe.length,Ve=Ce-1,ke=Ie+1;Ie<Ce;Ie++,Ve++,ke++)Ve===Ce&&(Ve=0),ke===Ce&&(ke=0),Oe[Ie]=_e(Pe[Ie],Pe[Ve],Pe[ke]);ye.push(Oe),Re=Re.concat(Oe)}let ze;if(g===0)ze=ei.triangulateShape(F,L);else{let ge=[],ve=[];for(let Pe=0;Pe<g;Pe++){let Ie=Pe/g,Ce=p*Math.cos(Ie*Math.PI/2),Ve=m*Math.sin(Ie*Math.PI/2)+I;for(let ke=0,et=F.length;ke<et;ke++){let Qe=ae(F[ke],fe[ke],Ve);Be(Qe.x,Qe.y,-Ce),Ie===0&&ge.push(Qe)}for(let ke=0,et=ce;ke<et;ke++){let Qe=L[ke];Oe=ye[ke];let Ye=[];for(let te=0,mt=Qe.length;te<mt;te++){let Xe=ae(Qe[te],Oe[te],Ve);Be(Xe.x,Xe.y,-Ce),Ie===0&&Ye.push(Xe)}Ie===0&&ve.push(Ye)}}ze=ei.triangulateShape(ge,ve)}let xe=ze.length,pe=m+I;for(let ge=0;ge<$;ge++){let ve=f?ae(N[ge],Re[ge],pe):N[ge];D?(b.copy(K.normals[0]).multiplyScalar(ve.x),G.copy(K.binormals[0]).multiplyScalar(ve.y),z.copy(V[0]).add(b).add(G),Be(z.x,z.y,z.z)):Be(ve.x,ve.y,0)}for(let ge=1;ge<=h;ge++)for(let ve=0;ve<$;ve++){let Pe=f?ae(N[ve],Re[ve],pe):N[ve];D?(b.copy(K.normals[ge]).multiplyScalar(Pe.x),G.copy(K.binormals[ge]).multiplyScalar(Pe.y),z.copy(V[ge]).add(b).add(G),Be(z.x,z.y,z.z)):Be(Pe.x,Pe.y,d/h*ge)}for(let ge=g-1;ge>=0;ge--){let ve=ge/g,Pe=p*Math.cos(ve*Math.PI/2),Ie=m*Math.sin(ve*Math.PI/2)+I;for(let Ce=0,Ve=F.length;Ce<Ve;Ce++){let ke=ae(F[Ce],fe[Ce],Ie);Be(ke.x,ke.y,d+Pe)}for(let Ce=0,Ve=L.length;Ce<Ve;Ce++){let ke=L[Ce];Oe=ye[Ce];for(let et=0,Qe=ke.length;et<Qe;et++){let Ye=ae(ke[et],Oe[et],Ie);D?Be(Ye.x,Ye.y+V[h-1].y,V[h-1].x+Pe):Be(Ye.x,Ye.y,d+Pe)}}}Ue(),We();function Ue(){let ge=s.length/3;if(f){let ve=0,Pe=$*ve;for(let Ie=0;Ie<xe;Ie++){let Ce=ze[Ie];Je(Ce[2]+Pe,Ce[1]+Pe,Ce[0]+Pe)}ve=h+g*2,Pe=$*ve;for(let Ie=0;Ie<xe;Ie++){let Ce=ze[Ie];Je(Ce[0]+Pe,Ce[1]+Pe,Ce[2]+Pe)}}else{for(let ve=0;ve<xe;ve++){let Pe=ze[ve];Je(Pe[2],Pe[1],Pe[0])}for(let ve=0;ve<xe;ve++){let Pe=ze[ve];Je(Pe[0]+$*h,Pe[1]+$*h,Pe[2]+$*h)}}n.addGroup(ge,s.length/3-ge,0)}function We(){let ge=s.length/3,ve=0;Le(F,ve),ve+=F.length;for(let Pe=0,Ie=L.length;Pe<Ie;Pe++){let Ce=L[Pe];Le(Ce,ve),ve+=Ce.length}n.addGroup(ge,s.length/3-ge,1)}function Le(ge,ve){let Pe=ge.length;for(;--Pe>=0;){let Ie=Pe,Ce=Pe-1;Ce<0&&(Ce=ge.length-1);for(let Ve=0,ke=h+g*2;Ve<ke;Ve++){let et=$*Ve,Qe=$*(Ve+1),Ye=ve+Ie+et,te=ve+Ce+et,mt=ve+Ce+Qe,Xe=ve+Ie+Qe;Se(Ye,te,mt,Xe)}}}function Be(ge,ve,Pe){l.push(ge),l.push(ve),l.push(Pe)}function Je(ge,ve,Pe){De(ge),De(ve),De(Pe);let Ie=s.length/3,Ce=R.generateTopUV(n,s,Ie-3,Ie-2,Ie-1);nt(Ce[0]),nt(Ce[1]),nt(Ce[2])}function Se(ge,ve,Pe,Ie){De(ge),De(ve),De(Ie),De(ve),De(Pe),De(Ie);let Ce=s.length/3,Ve=R.generateSideWallUV(n,s,Ce-6,Ce-3,Ce-2,Ce-1);nt(Ve[0]),nt(Ve[1]),nt(Ve[3]),nt(Ve[1]),nt(Ve[2]),nt(Ve[3])}function De(ge){s.push(l[ge*3+0]),s.push(l[ge*3+1]),s.push(l[ge*3+2])}function nt(ge){r.push(ge.x),r.push(ge.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Cl[s.type]().fromJSON(s)),new i(n,e.options)}},bd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new He(r,a),new He(o,l),new He(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[s*3],p=e[s*3+1],m=e[s*3+2],I=e[r*3],g=e[r*3+1],x=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new He(a,1-l),new He(c,1-d),new He(f,1-m),new He(I,1-x)]:[new He(o,1-l),new He(h,1-d),new He(p,1-m),new He(g,1-x)]}};function Sd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var kt=class i extends ln{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,p=[],m=[],I=[],g=[];for(let x=0;x<h;x++){let R=x*f-a;for(let V=0;V<c;V++){let D=V*d-r;m.push(D,-R,0),I.push(0,0,1),g.push(V/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let R=0;R<o;R++){let V=R+c*x,D=R+c*(x+1),K=R+1+c*(x+1),G=R+1+c*x;p.push(V,D,G),p.push(D,K,G)}this.setIndex(p),this.setAttribute("position",new Dt(m,3)),this.setAttribute("normal",new Dt(I,3)),this.setAttribute("uv",new Dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Mt=class i extends ln{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new se,f=new se,p=[],m=[],I=[],g=[];for(let x=0;x<=n;x++){let R=[],V=x/n,D=a+V*o,K=e*Math.cos(D),G=Math.sqrt(e*e-K*K),b=0;x===0&&a===0?b=.5/t:x===n&&l===Math.PI&&(b=-.5/t);for(let z=0;z<=t;z++){let ne=z/t,N=s+ne*r;d.x=-G*Math.cos(N),d.y=K,d.z=G*Math.sin(N),m.push(d.x,d.y,d.z),f.copy(d).normalize(),I.push(f.x,f.y,f.z),g.push(ne+b,1-V),R.push(c++)}h.push(R)}for(let x=0;x<n;x++)for(let R=0;R<t;R++){let V=h[x][R+1],D=h[x][R],K=h[x+1][R],G=h[x+1][R+1];(x!==0||a>0)&&p.push(V,D,G),(x!==n-1||l<Math.PI)&&p.push(D,K,G)}this.setIndex(p),this.setAttribute("position",new Dt(m,3)),this.setAttribute("normal",new Dt(I,3)),this.setAttribute("uv",new Dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var An=class i extends ln{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new se,p=new se,m=new se;for(let I=0;I<=n;I++){let g=a+I/n*o;for(let x=0;x<=s;x++){let R=x/s*r;p.x=(e+t*Math.cos(g))*Math.cos(R),p.y=(e+t*Math.cos(g))*Math.sin(R),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),f.x=e*Math.cos(R),f.y=e*Math.sin(R),m.subVectors(p,f).normalize(),h.push(m.x,m.y,m.z),d.push(x/s),d.push(I/n)}}for(let I=1;I<=n;I++)for(let g=1;g<=s;g++){let x=(s+1)*I+g-1,R=(s+1)*(I-1)+g-1,V=(s+1)*(I-1)+g,D=(s+1)*I+g;l.push(x,R,D),l.push(R,V,D)}this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ts(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(hh(s))s.isRenderTargetTexture?(gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(hh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=ts(i[t]);for(let s in n)e[s]=n[s]}return e}function hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Td(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var cu={clone:ts,merge:Mn},wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=Td(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new He().fromArray(s.value);break;case"v3":this.uniforms[n].value=new se().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ba=class extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Jt=class extends _i{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ke(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ka=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},za=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Li=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ga=class extends Li{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case El:r=e,o=2*t-n;break;case Al:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case El:a=e,l=2*n-t;break;case Al:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),I=m*m,g=I*m,x=-f*g+2*f*I-f*m,R=(1+f)*g+(-1.5-2*f)*I+(-.5+f)*m+1,V=(-1-p)*g+(1.5+p)*I+.5*m,D=p*g-p*I;for(let K=0;K!==o;++K)r[K]=x*a[h+K]+R*a[c+K]+V*a[l+K]+D*a[d+K];return r}},Va=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},Ha=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wa=class extends Li{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-t)/(s-t),I=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*I+a[l+g]*m;return r}let f=o*2,p=e-1;for(let m=0;m!==o;++m){let I=a[c+m],g=a[l+m],x=p*f+m*2,R=d[x],V=d[x+1],D=e*f+m*2,K=h[D],G=h[D+1],b=Cd(n,t,R,K,s);r[m]=hu(b,I,V,G,g)}return r}};function hu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ad(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Cd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=hu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ad(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ca(e.settings)&&(n.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case Ta:t=this.InterpolantFactoryMethodLinear;break;case da:t=this.InterpolantFactoryMethodSmooth;break;case Tl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return gt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ca(this.settings)&&(uh(this.settings.inTangents,e),uh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ca(this.settings)&&(fh(this.settings.inTangents,e),fh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){_t("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){_t("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&gf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){_t("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,f=d-n,p=d+n;for(let m=0;m!==n;++m){let I=t[d+m];if(I!==t[f+m]||I!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function fh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Ta;var Di=class extends Un{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Js;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Xa.prototype.ValueTypeName="color";var qa=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};qa.prototype.ValueTypeName="number";var Ya=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ft.slerpFlat(r,0,a,c-o,a,c,l);return r}},pr=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}};pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Un{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Js;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Za.prototype.ValueTypeName="vector";var Ka=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uu=new Ka,Ja=class{constructor(e){this.manager=e!==void 0?e:uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr=class extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},nn=class extends mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sl=new xt,dh=new se,ph=new se,ja=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(dh),ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ph),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===vs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ha=new se,ua=new Ft,jn=new se,gr=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ha,ua,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ha,ua,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ei=new se,mh=new He,gh=new He,Lt=class extends gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(_s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,mh,gh),t.subVectors(gh,mh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_s*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _r=class extends gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ll=class extends ja{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vt=class extends mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Ll}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ms=-90,gs=1,Is=class extends En{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(ms,gs,e,t);s.layers=this.layers,this.add(s);let r=new Lt(ms,gs,e,t);r.layers=this.layers,this.add(r);let a=new Lt(ms,gs,e,t);a.layers=this.layers,this.add(a);let o=new Lt(ms,gs,e,t);o.layers=this.layers,this.add(o);let l=new Lt(ms,gs,e,t);l.layers=this.layers,this.add(l);let c=new Lt(ms,gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let I=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=I,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},$a=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var fc="\\[\\]\\.:\\/",Rd=new RegExp("["+fc+"]","g"),dc="[^"+fc+"]",Pd="[^"+fc.replace("\\.","")+"]",Id=/((?:WC+[\/:])*)/.source.replace("WC",dc),Ld=/(WCOD+)?/.source.replace("WCOD",Pd),Dd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),Nd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),Ud=new RegExp("^"+Id+Ld+Dd+Nd+"$"),Fd=["material","materials","bones","map"],fa=["__proto__","constructor","prototype"],Dl=class{constructor(e,t,n){let s=n||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rd,"")}static parseTrackName(e){let t=Ud.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(fa.includes(n)||fa.includes(t.objectIndex)||fa.includes(s)||fa.includes(r)){_t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){_t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=Dl;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e_=new Float32Array(1);var _h=new xt,qn=class{constructor(e,t,n=0,s=1/0){this.ray=new Ai(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):_t("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _h.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_h),this}intersectObject(e,t=!0,n=[]){return Nl(e,this,n,t),n.sort(xh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Nl(e[s],this,n,t);return n.sort(xh),n}};function xh(i,e){return i.distance-e.distance}function Nl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Nl(r[a],e,t,!0)}}var Ls=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=St(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(St(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ul=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var xr=class extends Xn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function pc(i,e,t,n){let s=Od(n);switch(t){case tc:return i*e;case $t:return i*e/s.components*s.byteLength;case io:return i*e/s.components*s.byteLength;case ki:return i*e*2/s.components*s.byteLength;case so:return i*e*2/s.components*s.byteLength;case nc:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case ro:return i*e*4/s.components*s.byteLength;case br:case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tr:case wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oo:case co:return Math.max(i,16)*Math.max(e,8)/4;case ao:case lo:return Math.max(i,8)*Math.max(e,8)/2;case ho:case uo:case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fo:case Er:case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Io:case Lo:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*16;case No:case Uo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ar:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Od(i){switch(i){case Cn:case jl:return{byteLength:1,components:1};case Us:case $l:case Zn:return{byteLength:2,components:1};case to:case no:return{byteLength:2,components:4};case Yn:case eo:case gn:return{byteLength:4,components:1};case Ql:case ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Du(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Wd(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let d=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,d);else{f.sort(s);let p=0;for(let m=1;m<f.length;m++){let I=f[p],g=f[m];g.start<=I.start+I.count+1?I.count=Math.max(I.count,g.start+g.count-I.start):(++p,f[p]=g)}f.length=p+1;for(let m=0,I=f.length;m<I;m++){let g=f[m];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jd=`#ifdef USE_AOMAP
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
#endif`,$d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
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
#endif`,ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sp=`#ifdef USE_IRIDESCENCE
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
#endif`,rp=`#ifdef USE_BUMPMAP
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pp=`#define PI 3.141592653589793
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
} // validated`,mp=`vec3 transformedNormal = objectNormal;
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
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ip=`#ifdef USE_GRADIENTMAP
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
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fp=`#ifdef USE_ANISOTROPY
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
#endif`,Op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gp=`PhysicalMaterial material;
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
#endif`,Vp=`uniform sampler2D dfgLUT;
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
}`,Hp=`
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,em=`#if defined( USE_POINTS_UV )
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
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sm=`#if defined( USE_MORPHCOLORS )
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
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`#ifdef USE_MORPHTARGETS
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
#endif`,om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rm=`float getShadowMask() {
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
}`,Pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform float backgroundBlurriness;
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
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
}`,jm=`#if DEPTH_PACKING == 3200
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
}`,$m=`#define DISTANCE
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
}`,Qm=`#define DISTANCE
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`uniform float scale;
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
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
}`,l0=`#define MATCAP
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
}`,c0=`#define MATCAP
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
}`,h0=`#define NORMAL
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
}`,u0=`#define NORMAL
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
}`,f0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,p0=`#define STANDARD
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
}`,m0=`#define STANDARD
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
}`,g0=`#define TOON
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
}`,_0=`#define TOON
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
}`,x0=`uniform float size;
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
}`,y0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,M0=`uniform vec3 color;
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
}`,b0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:Xd,alphahash_pars_fragment:qd,alphamap_fragment:Yd,alphamap_pars_fragment:Zd,alphatest_fragment:Kd,alphatest_pars_fragment:Jd,aomap_fragment:jd,aomap_pars_fragment:$d,batching_pars_vertex:Qd,batching_vertex:ep,begin_vertex:tp,beginnormal_vertex:np,bsdfs:ip,iridescence_fragment:sp,bumpmap_pars_fragment:rp,clipping_planes_fragment:ap,clipping_planes_pars_fragment:op,clipping_planes_pars_vertex:lp,clipping_planes_vertex:cp,color_fragment:hp,color_pars_fragment:up,color_pars_vertex:fp,color_vertex:dp,common:pp,defaultnormal_vertex:mp,displacementmap_pars_vertex:gp,displacementmap_vertex:_p,emissivemap_fragment:xp,emissivemap_pars_fragment:yp,colorspace_fragment:vp,colorspace_pars_fragment:Mp,envmap_fragment:bp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:Tp,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Fp,envmap_vertex:Ep,fog_vertex:Ap,fog_pars_vertex:Cp,fog_fragment:Rp,fog_pars_fragment:Pp,gradientmap_pars_fragment:Ip,lightmap_pars_fragment:Lp,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Np,lights_pars_begin:Up,lights_toon_fragment:Op,lights_toon_pars_fragment:Bp,lights_phong_fragment:kp,lights_phong_pars_fragment:zp,lights_physical_fragment:Gp,lights_physical_pars_fragment:Vp,lights_fragment_begin:Hp,lights_fragment_maps:Wp,lights_fragment_end:Xp,lightprobes_pars_fragment:qp,logdepthbuf_fragment:Yp,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:Jp,map_fragment:jp,map_pars_fragment:$p,map_particle_fragment:Qp,map_particle_pars_fragment:em,metalnessmap_fragment:tm,metalnessmap_pars_fragment:nm,morphinstance_vertex:im,morphcolor_vertex:sm,morphnormal_vertex:rm,morphtarget_pars_vertex:am,morphtarget_vertex:om,normal_fragment_begin:lm,normal_fragment_maps:cm,normal_pars_fragment:hm,normal_pars_vertex:um,normal_vertex:fm,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:gm,iridescence_pars_fragment:_m,opaque_fragment:xm,packing:ym,premultiplied_alpha_fragment:vm,project_vertex:Mm,dithering_fragment:bm,dithering_pars_fragment:Sm,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:Am,shadowmap_vertex:Cm,shadowmask_pars_fragment:Rm,skinbase_vertex:Pm,skinning_pars_vertex:Im,skinning_vertex:Lm,skinnormal_vertex:Dm,specularmap_fragment:Nm,specularmap_pars_fragment:Um,tonemapping_fragment:Fm,tonemapping_pars_fragment:Om,transmission_fragment:Bm,transmission_pars_fragment:km,uv_pars_fragment:zm,uv_pars_vertex:Gm,uv_vertex:Vm,worldpos_vertex:Hm,background_vert:Wm,background_frag:Xm,backgroundCube_vert:qm,backgroundCube_frag:Ym,cube_vert:Zm,cube_frag:Km,depth_vert:Jm,depth_frag:jm,distance_vert:$m,distance_frag:Qm,equirect_vert:e0,equirect_frag:t0,linedashed_vert:n0,linedashed_frag:i0,meshbasic_vert:s0,meshbasic_frag:r0,meshlambert_vert:a0,meshlambert_frag:o0,meshmatcap_vert:l0,meshmatcap_frag:c0,meshnormal_vert:h0,meshnormal_frag:u0,meshphong_vert:f0,meshphong_frag:d0,meshphysical_vert:p0,meshphysical_frag:m0,meshtoon_vert:g0,meshtoon_frag:_0,points_vert:x0,points_frag:y0,shadow_vert:v0,shadow_frag:M0,sprite_vert:b0,sprite_frag:S0},Ir=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new nr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ot(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rt,blending:Ki});r.uniforms.tEquirect.value=t;let a=new ht(s,r),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=Tn),new Is(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Go=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Is(1,10,null),this._boxMesh=new ht(new ot(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===vi||e.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vo(i,e,t){return new Ir(i,{minFilter:$i,generateMipmaps:e,type:Zn,colorSpace:js,depthBuffer:t})}function Os(i,e,t){return new si({name:i,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:Rt,blending:Ki,depthTest:!1,depthWrite:!1})}function fu(i){return Os(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function du(i){return Os(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var T0=256,pu=256,w0=512,_c=class{constructor(e){this._cubeMapGenerator=new Go(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Cr(6/r),16),T0),o=Math.min(2*a,pu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vo(a,!1,!1),n.texture.minFilter=Tn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=E0());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===vi||e.mapping===Bi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Cr(s),pu),w0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function E0(){return Os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var it={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},li={basic:{uniforms:Mn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Mn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Mn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Mn([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Mn([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Mn([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Mn([it.points,it.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Mn([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Mn([it.common,it.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Mn([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Mn([it.sprite,it.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:Mn([it.common,it.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:Mn([it.lights,it.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};li.physical={uniforms:Mn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var ko={r:0,b:0,g:0},A0=new xt,Nu=new vt;Nu.set(-1,0,0,0,1,0,0,0,1);function C0(i,e,t,n,s,r){let a=new Ke(0),o=s===!0?0:1,l,c,h=null,d=0,f=null,p=new WeakMap,m=null;function I(K){let G=K.isScene===!0?K.background:null;if(G&&G.isTexture){let b=G.mapping;(b===vi||b===Bi||b===vr||b===Mr)&&K.backgroundBlurriness>0&&G.isPMREMTexture===!1?G=g(K):G=e.get(G)}return G}function g(K){let G=K.background,b=p.get(K);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},p.set(K,b));let z=K.backgroundBlurriness;if(b.texture!==G||b.version!==G.pmremVersion||b.blurriness!==z){let ne=G.image;if(!(ne&&(G.isCubeTexture===!0?ne.length===6&&ne.includes(void 0)===!1:ne.height>0)))return null;m===null&&(m=new _c(i)),b.renderTarget=m.fromTexture(G,z,b.renderTarget),b.texture!==G&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),G.addEventListener("dispose",b.onTextureDispose),b.texture=G),b.version=G.pmremVersion,b.blurriness=z}return b.renderTarget.texture}function x(K){let G=!1,b=I(K);b===null?V(a,o):b&&b.isColor&&(V(b,1),G=!0);let z=i.xr.getEnvironmentBlendMode();z==="additive"?t.buffers.color.setClear(0,0,0,1,r):z==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||G)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function R(K,G){let b=I(G);b&&b.isCubeTexture?(c===void 0&&(c=new ht(new ot(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:ts(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Rt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(z,ne,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=G.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=G.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(G.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nu),c.material.toneMapped=Ct.getTransfer(b.colorSpace)!==Bt,(h!==b||d!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,f=i.toneMapping),c.layers.enableAll(),K.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ht(new kt(2,2),new si({name:"BackgroundMaterial",uniforms:ts(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=G.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(b.colorSpace)!==Bt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,f=i.toneMapping),l.layers.enableAll(),K.unshift(l,l.geometry,l.material,0,0,null))}function V(K,G){K.getRGB(ko,uc(i)),t.buffers.color.setClear(ko.r,ko.g,ko.b,G,r)}function D(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(K,G=1){a.set(K),o=G,V(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(K){o=K,V(a,o)},render:x,addToRenderList:R,dispose:D}}function R0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(L,j,ee,ce,F){let ae=!1,$=d(L,ce,ee,j);r!==$&&(r=$,c(r.object)),ae=p(L,ce,ee,F),ae&&m(L,ce,ee,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(ae||a)&&(a=!1,D(L,j,ee,ce),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,j,ee,ce){let F=ce.wireframe===!0,ae=n[j.id];ae===void 0&&(ae={},n[j.id]=ae);let $=L.isInstancedMesh===!0?L.id:0,_e=ae[$];_e===void 0&&(_e={},ae[$]=_e);let fe=_e[ee.id];fe===void 0&&(fe={},_e[ee.id]=fe);let ye=fe[F];return ye===void 0&&(ye=f(l()),fe[F]=ye),ye}function f(L){let j=[],ee=[],ce=[];for(let F=0;F<t;F++)j[F]=0,ee[F]=0,ce[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:ee,attributeDivisors:ce,object:L,attributes:{},index:null}}function p(L,j,ee,ce){let F=r.attributes,ae=j.attributes,$=0,_e=ee.getAttributes();for(let fe in _e)if(_e[fe].location>=0){let Oe=F[fe],Re=ae[fe];if(Re===void 0&&(fe==="instanceMatrix"&&L.instanceMatrix&&(Re=L.instanceMatrix),fe==="instanceColor"&&L.instanceColor&&(Re=L.instanceColor)),Oe===void 0||Oe.attribute!==Re||Re&&Oe.data!==Re.data)return!0;$++}return r.attributesNum!==$||r.index!==ce}function m(L,j,ee,ce){let F={},ae=j.attributes,$=0,_e=ee.getAttributes();for(let fe in _e)if(_e[fe].location>=0){let Oe=ae[fe];Oe===void 0&&(fe==="instanceMatrix"&&L.instanceMatrix&&(Oe=L.instanceMatrix),fe==="instanceColor"&&L.instanceColor&&(Oe=L.instanceColor));let Re={};Re.attribute=Oe,Oe&&Oe.data&&(Re.data=Oe.data),F[fe]=Re,$++}r.attributes=F,r.attributesNum=$,r.index=ce}function I(){let L=r.newAttributes;for(let j=0,ee=L.length;j<ee;j++)L[j]=0}function g(L){x(L,0)}function x(L,j){let ee=r.newAttributes,ce=r.enabledAttributes,F=r.attributeDivisors;ee[L]=1,ce[L]===0&&(i.enableVertexAttribArray(L),ce[L]=1),F[L]!==j&&(i.vertexAttribDivisor(L,j),F[L]=j)}function R(){let L=r.newAttributes,j=r.enabledAttributes;for(let ee=0,ce=j.length;ee<ce;ee++)j[ee]!==L[ee]&&(i.disableVertexAttribArray(ee),j[ee]=0)}function V(L,j,ee,ce,F,ae,$){$===!0?i.vertexAttribIPointer(L,j,ee,F,ae):i.vertexAttribPointer(L,j,ee,ce,F,ae)}function D(L,j,ee,ce){I();let F=ce.attributes,ae=ee.getAttributes(),$=j.defaultAttributeValues;for(let _e in ae){let fe=ae[_e];if(fe.location>=0){let ye=F[_e];if(ye===void 0&&(_e==="instanceMatrix"&&L.instanceMatrix&&(ye=L.instanceMatrix),_e==="instanceColor"&&L.instanceColor&&(ye=L.instanceColor)),ye!==void 0){let Oe=ye.normalized,Re=ye.itemSize,ze=e.get(ye);if(ze===void 0)continue;let xe=ze.buffer,pe=ze.type,Ue=ze.bytesPerElement,We=pe===i.INT||pe===i.UNSIGNED_INT||ye.gpuType===eo;if(ye.isInterleavedBufferAttribute){let Le=ye.data,Be=Le.isInterleavedBuffer===!0?Le.stride:Le.itemSize,Je=ye.offset;if(Le.isInstancedInterleavedBuffer||Le.isInstancedBufferAttribute){for(let Se=0;Se<fe.locationSize;Se++)x(fe.location+Se,Le.meshPerAttribute);L.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0&&(ce._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let Se=0;Se<fe.locationSize;Se++)g(fe.location+Se);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let Se=0;Se<fe.locationSize;Se++)V(fe.location+Se,Re/fe.locationSize,pe,Oe,Be*Ue,(Je+Re/fe.locationSize*Se)*Ue,We)}else{if(ye.isInstancedBufferAttribute){for(let Le=0;Le<fe.locationSize;Le++)x(fe.location+Le,ye.meshPerAttribute);L.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0&&(ce._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Le=0;Le<fe.locationSize;Le++)g(fe.location+Le);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let Le=0;Le<fe.locationSize;Le++)V(fe.location+Le,Re/fe.locationSize,pe,Oe,Re*Ue,Re/fe.locationSize*Le*Ue,We)}}else if($!==void 0){let Oe=$[_e];if(Oe!==void 0)switch(Oe.length){case 2:i.vertexAttrib2fv(fe.location,Oe);break;case 3:i.vertexAttrib3fv(fe.location,Oe);break;case 4:i.vertexAttrib4fv(fe.location,Oe);break;default:i.vertexAttrib1fv(fe.location,Oe)}}}}R()}function K(){ne();for(let L in n){let j=n[L];for(let ee in j){let ce=j[ee];for(let F in ce){let ae=ce[F];for(let $ in ae)h(ae[$].object),delete ae[$];delete ce[F]}}delete n[L]}}function G(L){if(n[L.id]===void 0)return;let j=n[L.id];for(let ee in j){let ce=j[ee];for(let F in ce){let ae=ce[F];for(let $ in ae)h(ae[$].object),delete ae[$];delete ce[F]}}delete n[L.id]}function b(L){for(let j in n){let ee=n[j];for(let ce in ee){let F=ee[ce];if(F[L.id]===void 0)continue;let ae=F[L.id];for(let $ in ae)h(ae[$].object),delete ae[$];delete F[L.id]}}}function z(L){for(let j in n){let ee=n[j],ce=L.isInstancedMesh===!0?L.id:0,F=ee[ce];if(F!==void 0){for(let ae in F){let $=F[ae];for(let _e in $)h($[_e].object),delete $[_e];delete F[ae]}delete ee[ce],Object.keys(ee).length===0&&delete n[j]}}}function ne(){N(),a=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:ne,resetDefaultState:N,dispose:K,releaseStatesOfGeometry:G,releaseStatesOfObject:z,releaseStatesOfProgram:b,initAttributes:I,enableAttribute:g,disableUnusedAttributes:R}}function P0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function I0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Fn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let z=b===Zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Cn&&b!==gn&&!z&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),V=i.getParameter(i.MAX_VARYING_VECTORS),D=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),K=i.getParameter(i.MAX_SAMPLES),G=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:I,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:R,maxVaryings:V,maxFragmentUniforms:D,maxSamples:K,samples:G}}function L0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Sn,o=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){let m=d.clippingPlanes,I=d.clipIntersection,g=d.clipShadows,x=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let R=r?0:n,V=R*4,D=x.clippingState||null;l.value=D,D=h(m,f,V,p);for(let K=0;K!==V;++K)D[K]=t[K];x.clippingState=D,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,m){let I=d!==null?d.length:0,g=null;if(I!==0){if(g=l.value,m!==!0||g===null){let x=p+I*4,R=f.matrixWorldInverse;o.getNormalMatrix(R),(g===null||g.length<x)&&(g=new Float32Array(x));for(let V=0,D=p;V!==I;++V,D+=4)a.copy(d[V]).applyMatrix4(R,o),a.normal.toArray(g,D),g[D+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=I,e.numIntersection=0,g}}var mu=256,D0=3,N0=20,Uu=256,Fu=16,U0=3,F0=new se,O0=new Ke,Ho=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Go(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=F0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,I=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,I===null&&(e.background=l.getClearColor(O0));let g=new Is(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=I,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mu,Cr(e))}_fromTexture(e,t){e.mapping===vi||e.mapping===Bi?this._setSize(e.image.length===0?mu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vo(e,!1,!1),n=Math.log2(e)-D0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=B0(),this._integrationMaterial=k0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Fu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-U0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Uu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=z0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function B0(){return Os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function k0(){return Os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fu}},`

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
	`)}function z0(){return Os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N0}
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
	`)}function G0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===vr||p===Mr)if(e.has(f)){let m=e.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let I=new Ir(m.height);return I.fromEquirectangularTexture(i,f),e.set(f,I),f.addEventListener("dispose",c),o(I.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===vr||p===Mr,I=p===vi||p===Bi;if(m||I){let g=t.get(f),x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Ho(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let R=f.image;return m&&R&&R.height>0||I&&R&&l(R)?(n===null&&(n=new Ho(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,p){return p===vr?f.mapping=vi:p===Mr&&(f.mapping=Bi),f}function l(f){let p=0,m=6;for(let I=0;I<m;I++)f[I]!==void 0&&p++;return p===m}function c(f){let p=f.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function V0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Qn("WebGLRenderer: "+n+" extension not supported."),s}}}function H0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let I=r.get(m);I&&(e.remove(I),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,I){return s[I.id]!==void 0||(I.addEventListener("dispose",o),s[I.id]=new WeakRef(I),a.register(I,I.id,I),t.memory.geometries++),I}function h(m){let I=m.attributes;for(let g in I)e.update(I[g],i.ARRAY_BUFFER)}function d(m){let I=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let R=I!==null?I.count:g.count-1,V=g.count>=65535?Cs:As,D=new V(Math.ceil(R/3)*6,1),K=D.array;if(I!==null){let b=I.array;x=I.version;for(let z=0,ne=0;z<R;z+=3){let N=b[z+0],L=b[z+1],j=b[z+2];K[ne++]=N,K[ne++]=L,K[ne++]=L,K[ne++]=j,K[ne++]=j,K[ne++]=N}}else{x=g.version;for(let b=0,z=0;b<R;b+=3){let ne=b+0,N=b+1,L=b+2;K[z++]=ne,K[z++]=N,K[z++]=N,K[z++]=L,K[z++]=L,K[z++]=ne}}D.version=x;let G=r.get(m);G&&e.remove(G),r.set(m,D)}function f(m){let I=r.get(m);if(I){let g=m.index;g!==null&&I.version<g.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let I=s[m].deref();I!==void 0&&l(I)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function W0(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*a,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let I=0;for(let g=0;g<p;g++)I+=f[g];t.update(I,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function X0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function q0(i,e,t){let n=new WeakMap,s=new Wt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let ne=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",ne)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,I=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],V=0;p===!0&&(V=1),m===!0&&(V=2),I===!0&&(V=3);let D=o.attributes.position.count*V,K=1;D>e.maxTextureSize&&(K=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let G=new Float32Array(D*K*4*d),b=new er(G,D,K,d);b.type=gn,b.needsUpdate=!0;let z=V*4;for(let N=0;N<d;N++){let L=g[N],j=x[N],ee=R[N],ce=D*K*4*N;for(let F=0;F<L.count;F++){let ae=F*z;p===!0&&(s.fromBufferAttribute(L,F),G[ce+ae+0]=s.x,G[ce+ae+1]=s.y,G[ce+ae+2]=s.z,G[ce+ae+3]=0),m===!0&&(s.fromBufferAttribute(j,F),G[ce+ae+4]=s.x,G[ce+ae+5]=s.y,G[ce+ae+6]=s.z,G[ce+ae+7]=0),I===!0&&(s.fromBufferAttribute(ee,F),G[ce+ae+8]=s.x,G[ce+ae+9]=s.y,G[ce+ae+10]=s.z,G[ce+ae+11]=ee.itemSize===4?s.w:1)}}f={count:d,texture:b,size:new He(D,K)},n.set(o,f),o.addEventListener("dispose",ne)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let I=0;I<c.length;I++)p+=c[I];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Y0(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Z0={[Vl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function K0(i,e,t,n,s,r){let a=new Dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ln;h.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let d=new Ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ht(h,d),p=new _r(-1,1,1,-1,0,1),m=null,I=null,g=!1,x,R=null,V=[],D=!1,K=performance.now();this.setSize=function(G,b){a.setSize(G,b),o!==null&&o.setSize(G,b),l!==null&&l.setSize(G,b);for(let z=0;z<V.length;z++){let ne=V[z];ne.setSize&&ne.setSize(G,b)}},this.setEffects=function(G){V=G,D=V.length>0&&V[0].isRenderPass===!0;let b=a.width,z=a.height;V.length>0&&o===null&&(o=new Dn(b,z,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(b,z,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let ne=s===!0&&V.some(N=>N.needsDepthTexture===!0);ne!==(a.depthTexture!==null)&&(ne===!0&&c===null&&(c=new yi(b,z),r===!0&&(c.format=ai,c.type=Qi)),a.dispose(),a.depthTexture=ne?c:null,a.resolveDepthBuffer=ne,a.storeMultisampledDepthBuffer=ne);for(let N=0;N<V.length;N++){let L=V[N];L.setSize&&L.setSize(b,z),ne&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(G,b){if(g||G.toneMapping===ri&&V.length===0)return!1;if(R=b,b!==null){let z=b.width,ne=b.height;(a.width!==z||a.height!==ne)&&this.setSize(z,ne)}return D===!1&&G.setRenderTarget(a),x=G.toneMapping,G.toneMapping=ri,!0},this.hasRenderPass=function(){return D},this.end=function(G){G.toneMapping=x,g=!0;let b=performance.now(),z=(b-K)/1e3;K=b;let ne=a,N=o;for(let L=0;L<V.length;L++){let j=V[L];j.enabled!==!1&&(j.render(G,N,ne,z),j.needsSwap!==!1&&(ne=N,N=N===o?l:o))}if(m!==G.outputColorSpace||I!==G.toneMapping){m=G.outputColorSpace,I=G.toneMapping,d.defines={},Ct.getTransfer(m)===Bt&&(d.defines.SRGB_TRANSFER="");let L=Z0[I];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=ne.texture,G.setRenderTarget(R),G.render(f,p),R=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Ou=new wn,Bu=new yi(1,1),ku=new ir(1),zu=new er,Gu=new Aa,Vu=new nr,gu=[],_u=[],xu=new Float32Array(16),yu=new Float32Array(9),vu=new Float32Array(4);function Bs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gu[s];if(r===void 0&&(r=new Float32Array(s),gu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wo(i,e){let t=_u[e];t===void 0&&(t=new Int32Array(e),_u[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function J0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function eg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;vu.set(n),i.uniformMatrix2fv(this.addr,!1,vu),fn(t,n)}}function tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;yu.set(n),i.uniformMatrix3fv(this.addr,!1,yu),fn(t,n)}}function ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;xu.set(n),i.uniformMatrix4fv(this.addr,!1,xu),fn(t,n)}}function ig(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function og(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function Xo(i){return i.version===0&&(i.compareFunction=rc,i.needsUpdate=!0),i}function ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xo(Bu):r=Ou,t.setTexture2D(e||r,s)}function fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gu,s)}function dg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xo(ku):r=Vu,t.setTextureCube(e||r,s)}function pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zu,s)}function mg(i){switch(i){case 5126:return J0;case 35664:return j0;case 35665:return $0;case 35666:return Q0;case 35674:return eg;case 35675:return tg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return ag;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return pg}}function gg(i,e){i.uniform1fv(this.addr,e)}function _g(i,e){let t=Bs(e,this.size,2);i.uniform2fv(this.addr,t)}function xg(i,e){let t=Bs(e,this.size,3);i.uniform3fv(this.addr,t)}function yg(i,e){let t=Bs(e,this.size,4);i.uniform4fv(this.addr,t)}function vg(i,e){let t=Bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Mg(i,e){let t=Bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function bg(i,e){let t=Bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Sg(i,e){i.uniform1iv(this.addr,e)}function Tg(i,e){i.uniform2iv(this.addr,e)}function wg(i,e){i.uniform3iv(this.addr,e)}function Eg(i,e){i.uniform4iv(this.addr,e)}function Ag(i,e){i.uniform1uiv(this.addr,e)}function Cg(i,e){i.uniform2uiv(this.addr,e)}function Rg(i,e){i.uniform3uiv(this.addr,e)}function Pg(i,e){i.uniform4uiv(this.addr,e)}function Ig(i,e,t){let n=this.cache,s=e.length,r=Wo(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xo(Bu):a=Ou;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Lg(i,e,t){let n=this.cache,s=e.length,r=Wo(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Gu,r[a])}function Dg(i,e,t){let n=this.cache,s=e.length,r=Wo(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xo(ku):a=Vu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ng(i,e,t){let n=this.cache,s=e.length,r=Wo(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zu,r[a])}function Ug(i){switch(i){case 5126:return gg;case 35664:return _g;case 35665:return xg;case 35666:return yg;case 35674:return vg;case 35675:return Mg;case 35676:return bg;case 5124:case 35670:return Sg;case 35667:case 35671:return Tg;case 35668:case 35672:return wg;case 35669:case 35673:return Eg;case 5125:return Ag;case 36294:return Cg;case 36295:return Rg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ng}}var xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mg(t.type)}},yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ug(t.type)}},vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},mc=/(\w+)(\])?(\[|\.)?/g;function Mu(i,e){i.seq.push(e),i.map[e.id]=e}function Fg(i,e,t){let n=i.name,s=n.length;for(mc.lastIndex=0;;){let r=mc.exec(n),a=mc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mu(t,c===void 0?new xc(o,i,e):new yc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new vc(o),Mu(t,d)),t=d}}}var Fs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Fg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function bu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Og=37297,Bg=0;function kg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Su=new vt;function zg(i){Ct._getMatrix(Su,Ct.workingColorSpace,i);let e=`mat3( ${Su.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(i)){case $s:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return gt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+kg(i.getShaderSource(e),o)}else return r}function Gg(i,e){let t=zg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vg={[Vl]:"Linear",[Hl]:"Reinhard",[Wl]:"Cineon",[Xl]:"ACESFilmic",[Yl]:"AgX",[Zl]:"Neutral",[ql]:"Custom"};function Hg(i,e){let t=Vg[e];return t===void 0?(gt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zo=new se;function Wg(){Ct.getLuminanceCoefficients(zo);let i=zo.x.toFixed(4),e=zo.y.toFixed(4),t=zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function qg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Pr(i){return i!==""}function wu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Eu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(Zg,Kg)}function Kg(i,e){let t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mc(t)}var Jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(i){return i.replace(Jg,jg)}function jg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var $g={[yr]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function Qg(i){return $g[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var e1={[Bi]:"ENVMAP_MODE_REFRACTION"};function t1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":e1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var n1={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[zh]:"ENVMAP_BLENDING_MIX",[Gh]:"ENVMAP_BLENDING_ADD"};function i1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":n1[i.combine]||"ENVMAP_BLENDING_NONE"}function s1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Qg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=t1(t),d=i1(t),f=Xg(t),p=qg(r),m=s.createProgram(),I,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(I=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Pr).join(`
`),I.length>0&&(I+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Pr).join(`
`),g.length>0&&(g+=`
`)):(I=[Cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),g=[Cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?Tt.tonemapping_pars_fragment:"",t.toneMapping!==ri?Hg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,Gg("linearToOutputTexel",t.outputColorSpace),Wg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),a=Mc(a),a=wu(a,t),a=Eu(a,t),o=Mc(o),o=wu(o,t),o=Eu(o,t),a=Au(a),o=Au(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,I=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+I,g=["#define varying in",t.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let R=x+I+a,V=x+g+o,D=bu(s,s.VERTEX_SHADER,R),K=bu(s,s.FRAGMENT_SHADER,V);s.attachShader(m,D),s.attachShader(m,K),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function G(N){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",j=s.getShaderInfoLog(D)||"",ee=s.getShaderInfoLog(K)||"",ce=L.trim(),F=j.trim(),ae=ee.trim(),$=!0,_e=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,D,K);else{let fe=Tu(s,D,"vertex"),ye=Tu(s,K,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+ce+`
`+fe+`
`+ye)}else ce!==""?gt("WebGLProgram: Program Info Log:",ce):(F===""||ae==="")&&(_e=!1);_e&&(N.diagnostics={runnable:$,programLog:ce,vertexShader:{log:F,prefix:I},fragmentShader:{log:ae,prefix:g}})}s.deleteShader(D),s.deleteShader(K),b=new Fs(s,m),z=Yg(s,m)}let b;this.getUniforms=function(){return b===void 0&&G(this),b};let z;this.getAttributes=function(){return z===void 0&&G(this),z};let ne=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ne===!1&&(ne=s.getProgramParameter(m,Og)),ne},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=D,this.fragmentShader=K,this}var r1=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sc(e),t.set(e,n)),n}},Sc=class{constructor(e){this.id=r1++,this.code=e,this.usedTimes=0}};function a1(i){return i===ki||i===Er||i===Ar}function o1(i,e,t,n,s,r){let a=new Ts,o=new bc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,z,ne,N,L,j){let ee=N.fog,ce=L.geometry,F=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,ae=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,$=e.get(b.envMap||F,ae),_e=f[b.type],fe=n.precision;b.precision!==null&&(fe=n.getMaxPrecision(b.precision),fe!==b.precision&&gt("WebGLProgram.getParameters:",b.precision,"not supported, using",fe,"instead."));let ye=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Oe=ye!==void 0?ye.length:0,Re=0;ce.morphAttributes.position!==void 0&&(Re=1),ce.morphAttributes.normal!==void 0&&(Re=2),ce.morphAttributes.color!==void 0&&(Re=3);let ze,xe,pe,Ue;if(_e){let O=li[_e];ze=O.vertexShader,xe=O.fragmentShader}else{ze=b.vertexShader,xe=b.fragmentShader;let O=o.getVertexShaderStage(b),ue=o.getFragmentShaderStage(b);o.update(b,O,ue),pe=O.id,Ue=ue.id}let We=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),Be=L.isInstancedMesh===!0,Je=L.isBatchedMesh===!0,Se=!!b.map,De=!!b.matcap,nt=!!$,ge=nt&&$.isPMREMTexture===!0,ve=!!b.aoMap,Pe=!!b.lightMap,Ie=!!b.bumpMap&&b.wireframe===!1,Ce=!!b.normalMap,Ve=!!b.displacementMap,ke=!!b.emissiveMap,et=!!b.metalnessMap,Qe=!!b.roughnessMap,Ye=b.anisotropy>0,te=b.clearcoat>0,mt=b.diffuseRoughness>0,Xe=b.dispersion>0,at=b.retroreflectivity>0,Fe=b.iridescence>0,st=b.sheen>0,qe=b.transmission>0,Ze=Ye&&!!b.anisotropyMap,q=te&&!!b.clearcoatMap,S=te&&!!b.clearcoatNormalMap,oe=te&&!!b.clearcoatRoughnessMap,de=mt&&!!b.diffuseRoughnessMap,y=Fe&&!!b.iridescenceMap,H=Fe&&!!b.iridescenceThicknessMap,Y=st&&!!b.sheenColorMap,E=st&&!!b.sheenRoughnessMap,M=!!b.specularMap,A=!!b.specularColorMap,k=!!b.specularIntensityMap,u=qe&&!!b.transmissionMap,v=qe&&!!b.thicknessMap,P=!!b.gradientMap,_=!!b.alphaMap,C=b.alphaTest>0,Z=!!b.alphaHash,J=!!b.extensions,T=ri;b.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(T=i.toneMapping);let U=ge?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,ie={shaderID:_e,shaderType:b.type,shaderName:b.name,vertexShader:ze,fragmentShader:xe,defines:b.defines,customVertexShaderID:pe,customFragmentShaderID:Ue,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:fe,batching:Je,batchingColor:Je&&L._colorsTexture!==null,instancing:Be,instancingColor:Be&&L.instanceColor!==null,instancingMorph:Be&&L.morphTexture!==null,outputColorSpace:We===null?i.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Se,matcap:De,envMap:nt,envMapMode:nt&&$.mapping,envMapPMREM:ge,envMapMaxLod:ge?U.length-1:null,envMapSize:ge?U[0].width:null,aoMap:ve,lightMap:Pe,bumpMap:Ie,normalMap:Ce,displacementMap:Ve,emissiveMap:ke,normalMapObjectSpace:Ce&&b.normalMapType===Wh,normalMapTangentSpace:Ce&&b.normalMapType===Oo,packedNormalMap:Ce&&b.normalMapType===Oo&&a1(b.normalMap.format),metalnessMap:et,roughnessMap:Qe,anisotropy:Ye,anisotropyMap:Ze,clearcoat:te,clearcoatMap:q,clearcoatNormalMap:S,clearcoatRoughnessMap:oe,diffuseRoughness:mt,diffuseRoughnessMap:de,dispersion:Xe,retroreflection:at,iridescence:Fe,iridescenceMap:y,iridescenceThicknessMap:H,sheen:st,sheenColorMap:Y,sheenRoughnessMap:E,specularMap:M,specularColorMap:A,specularIntensityMap:k,transmission:qe,transmissionMap:u,thicknessMap:v,gradientMap:P,opaque:b.transparent===!1&&b.blending===Ns&&b.alphaToCoverage===!1,alphaMap:_,alphaTest:C,alphaHash:Z,combine:b.combine,mapUv:Se&&p(b.map.channel),aoMapUv:ve&&p(b.aoMap.channel),lightMapUv:Pe&&p(b.lightMap.channel),bumpMapUv:Ie&&p(b.bumpMap.channel),normalMapUv:Ce&&p(b.normalMap.channel),displacementMapUv:Ve&&p(b.displacementMap.channel),emissiveMapUv:ke&&p(b.emissiveMap.channel),metalnessMapUv:et&&p(b.metalnessMap.channel),roughnessMapUv:Qe&&p(b.roughnessMap.channel),anisotropyMapUv:Ze&&p(b.anisotropyMap.channel),clearcoatMapUv:q&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:y&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:H&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:Y&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:E&&p(b.sheenRoughnessMap.channel),specularMapUv:M&&p(b.specularMap.channel),specularColorMapUv:A&&p(b.specularColorMap.channel),specularIntensityMapUv:k&&p(b.specularIntensityMap.channel),transmissionMapUv:u&&p(b.transmissionMap.channel),thicknessMapUv:v&&p(b.thicknessMap.channel),alphaMapUv:_&&p(b.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(Ce||Ye),vertexNormals:!!ce.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!ce.attributes.uv&&(Se||_),fog:!!ee,useFog:b.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||ce.attributes.normal===void 0&&Ce===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Le,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:ce.attributes.position!==void 0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:Oe,morphTextureStride:Re,numSunLights:z.sun.length,numDirLights:z.directional.length,numPointLights:z.point.length,numSpotLights:z.spot.length,numSpotLightMaps:z.spotLightMap.length,numRectAreaLights:z.rectArea.length,numHemiLights:z.hemi.length,numSunLightShadows:z.sunShadowMap.length,numDirLightShadows:z.directionalShadowMap.length,numPointLightShadows:z.pointShadowMap.length,numSpotLightShadows:z.spotShadowMap.length,numSpotLightShadowsWithMaps:z.numSpotLightShadowsWithMaps,numLightProbeGrids:j.filter(O=>O.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&ne.length>0,shadowMapType:i.shadowMap.type,toneMapping:T,decodeVideoTexture:Se&&b.map.isVideoTexture===!0&&Ct.getTransfer(b.map.colorSpace)===Bt,decodeVideoTextureEmissive:ke&&b.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(b.emissiveMap.colorSpace)===Bt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Yt,flipSided:b.side===Rt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:J&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(J&&b.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function I(b){let z=[];if(b.shaderID?z.push(b.shaderID):(z.push(b.customVertexShaderID),z.push(b.customFragmentShaderID)),b.defines!==void 0)for(let ne in b.defines)z.push(ne),z.push(b.defines[ne]);return b.isRawShaderMaterial===!1&&(g(z,b),x(z,b)),z.push(b.customProgramCacheKey),z.join()}function g(b,z){b.push(z.precision),b.push(z.outputColorSpace),b.push(z.envMapMode),b.push(z.envMapPMREM),b.push(z.envMapMaxLod),b.push(z.envMapSize),b.push(z.mapUv),b.push(z.alphaMapUv),b.push(z.lightMapUv),b.push(z.aoMapUv),b.push(z.bumpMapUv),b.push(z.normalMapUv),b.push(z.displacementMapUv),b.push(z.emissiveMapUv),b.push(z.metalnessMapUv),b.push(z.roughnessMapUv),b.push(z.anisotropyMapUv),b.push(z.clearcoatMapUv),b.push(z.clearcoatNormalMapUv),b.push(z.clearcoatRoughnessMapUv),b.push(z.diffuseRoughnessMapUv),b.push(z.iridescenceMapUv),b.push(z.iridescenceThicknessMapUv),b.push(z.sheenColorMapUv),b.push(z.sheenRoughnessMapUv),b.push(z.specularMapUv),b.push(z.specularColorMapUv),b.push(z.specularIntensityMapUv),b.push(z.transmissionMapUv),b.push(z.thicknessMapUv),b.push(z.combine),b.push(z.fogExp2),b.push(z.sizeAttenuation),b.push(z.morphTargetsCount),b.push(z.numSunLights),b.push(z.numDirLights),b.push(z.numPointLights),b.push(z.numSpotLights),b.push(z.numSpotLightMaps),b.push(z.numHemiLights),b.push(z.numRectAreaLights),b.push(z.numSunLightShadows),b.push(z.numDirLightShadows),b.push(z.numPointLightShadows),b.push(z.numSpotLightShadows),b.push(z.numSpotLightShadowsWithMaps),b.push(z.numLightProbeGrids),b.push(z.shadowMapType),b.push(z.toneMapping),b.push(z.numClippingPlanes),b.push(z.numClipIntersection),b.push(z.depthPacking)}function x(b,z){a.disableAll(),z.instancing&&a.enable(0),z.instancingColor&&a.enable(1),z.instancingMorph&&a.enable(2),z.matcap&&a.enable(3),z.envMap&&a.enable(4),z.normalMapObjectSpace&&a.enable(5),z.normalMapTangentSpace&&a.enable(6),z.clearcoat&&a.enable(7),z.iridescence&&a.enable(8),z.alphaTest&&a.enable(9),z.vertexColors&&a.enable(10),z.vertexAlphas&&a.enable(11),z.vertexUv1s&&a.enable(12),z.vertexUv2s&&a.enable(13),z.vertexUv3s&&a.enable(14),z.vertexTangents&&a.enable(15),z.anisotropy&&a.enable(16),z.alphaHash&&a.enable(17),z.batching&&a.enable(18),z.dispersion&&a.enable(19),z.retroreflection&&a.enable(24),z.diffuseRoughness&&a.enable(25),z.batchingColor&&a.enable(20),z.gradientMap&&a.enable(21),z.packedNormalMap&&a.enable(22),z.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),z.fog&&a.enable(0),z.useFog&&a.enable(1),z.flatShading&&a.enable(2),z.logarithmicDepthBuffer&&a.enable(3),z.reversedDepthBuffer&&a.enable(4),z.skinning&&a.enable(5),z.morphTargets&&a.enable(6),z.morphNormals&&a.enable(7),z.morphColors&&a.enable(8),z.premultipliedAlpha&&a.enable(9),z.shadowMapEnabled&&a.enable(10),z.doubleSided&&a.enable(11),z.flipSided&&a.enable(12),z.useDepthPacking&&a.enable(13),z.dithering&&a.enable(14),z.transmission&&a.enable(15),z.sheen&&a.enable(16),z.opaque&&a.enable(17),z.pointsUvs&&a.enable(18),z.decodeVideoTexture&&a.enable(19),z.decodeVideoTextureEmissive&&a.enable(20),z.alphaToCoverage&&a.enable(21),z.numLightProbeGrids>0&&a.enable(22),z.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function R(b){let z=f[b.type],ne;if(z){let N=li[z];ne=cu.clone(N.uniforms)}else ne=b.uniforms;return ne}function V(b,z){let ne=h.get(z);return ne!==void 0?++ne.usedTimes:(ne=new s1(i,z,b,s),c.push(ne),h.set(z,ne)),ne}function D(b){if(--b.usedTimes===0){let z=c.indexOf(b);c[z]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function K(b){o.remove(b)}function G(){o.dispose()}return{getParameters:m,getProgramCacheKey:I,getUniforms:R,acquireProgram:V,releaseProgram:D,releaseShaderCache:K,programs:c,dispose:G}}function l1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function c1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ru(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,m,I,g,x){let R=i[e];return R===void 0?(R={id:f.id,object:f,geometry:p,material:m,materialVariant:a(f),groupOrder:I,renderOrder:f.renderOrder,z:g,group:x},i[e]=R):(R.id=f.id,R.object=f,R.geometry=p,R.material=m,R.materialVariant=a(f),R.groupOrder=I,R.renderOrder=f.renderOrder,R.z=g,R.group=x),e++,R}function l(f,p,m,I,g,x,R){R.reversedDepth===!0&&(g=-g);let V=o(f,p,m,I,g,x);m.transmission>0?n.push(V):m.transparent===!0?s.push(V):t.push(V)}function c(f,p,m,I,g,x){let R=o(f,p,m,I,g,x);m.transmission>0?n.unshift(R):m.transparent===!0?s.unshift(R):t.unshift(R)}function h(f,p){t.length>1&&t.sort(f||c1),n.length>1&&n.sort(p||Ru),s.length>1&&s.sort(p||Ru)}function d(){for(let f=e,p=i.length;f<p;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function h1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Pu,i.set(n,[a])):s>=r.length?(a=new Pu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function u1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new se,color:new Ke};break;case"SpotLight":t={position:new se,direction:new se,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new se,halfWidth:new se,halfHeight:new se};break}return i[e.id]=t,t}}}function f1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var d1=0;function p1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function m1(i){let e=new u1,t=f1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new se,r=new xt,a=new xt;function o(c){let h=0,d=0,f=0,p=0,m=0,I=0,g=0,x=0,R=0,V=0,D=0,K=0,G=0,b=0,z=0,ne=0;c.sort(p1);for(let L=0,j=c.length;L<j;L++){let ee=c[L],ce=ee.color,F=ee.intensity,ae=ee.distance,$=null;if(ee.shadow&&ee.shadow.map&&(ee.shadow.map.texture.format===ki?$=ee.shadow.map.texture:$=ee.shadow.map.depthTexture||ee.shadow.map.texture),ee.isAmbientLight)h+=ce.r*F,d+=ce.g*F,f+=ce.b*F;else if(ee.isSunLight){let _e=e.get(ee);if(_e.color.copy(ee.color).multiplyScalar(ee.intensity),ee.castShadow){let fe=ee.shadow,ye=t.get(ee);ye.shadowIntensity=fe.intensity,ye.shadowBias=fe.bias,ye.shadowNormalBias=fe.normalBias,ye.shadowRadius=fe.radius,ye.shadowMapSize.copy(fe.mapSize).multiply(fe.getFrameExtents()),n.sunShadow[m]=ye,n.sunShadowMap[m]=$;let Oe=fe.getViewportCount();for(let Re=0;Re<Oe;Re++)n.sunShadowMatrix[I+Re]=fe.getMatrix(Re),n.sunShadowCascade[I+Re]=fe._cascadeData[Re];I+=Oe,m++}n.sun[p]=_e,p++}else if(ee.isDirectionalLight){let _e=e.get(ee);if(_e.color.copy(ee.color).multiplyScalar(ee.intensity),ee.castShadow){let fe=ee.shadow,ye=t.get(ee);ye.shadowIntensity=fe.intensity,ye.shadowBias=fe.bias,ye.shadowNormalBias=fe.normalBias,ye.shadowRadius=fe.radius,ye.shadowMapSize=fe.mapSize,n.directionalShadow[g]=ye,n.directionalShadowMap[g]=$,n.directionalShadowMatrix[g]=ee.shadow.matrix,K++}n.directional[g]=_e,g++}else if(ee.isSpotLight){let _e=e.get(ee);_e.position.setFromMatrixPosition(ee.matrixWorld),_e.color.copy(ce).multiplyScalar(F),_e.distance=ae,_e.coneCos=Math.cos(ee.angle),_e.penumbraCos=Math.cos(ee.angle*(1-ee.penumbra)),_e.decay=ee.decay,n.spot[R]=_e;let fe=ee.shadow;if(ee.map&&(n.spotLightMap[z]=ee.map,z++,fe.updateMatrices(ee),ee.castShadow&&ne++),n.spotLightMatrix[R]=fe.matrix,ee.castShadow){let ye=t.get(ee);ye.shadowIntensity=fe.intensity,ye.shadowBias=fe.bias,ye.shadowNormalBias=fe.normalBias,ye.shadowRadius=fe.radius,ye.shadowMapSize=fe.mapSize,n.spotShadow[R]=ye,n.spotShadowMap[R]=$,b++}R++}else if(ee.isRectAreaLight){let _e=e.get(ee);_e.color.copy(ce).multiplyScalar(F),_e.halfWidth.set(ee.width*.5,0,0),_e.halfHeight.set(0,ee.height*.5,0),n.rectArea[V]=_e,V++}else if(ee.isPointLight){let _e=e.get(ee);if(_e.color.copy(ee.color).multiplyScalar(ee.intensity),_e.distance=ee.distance,_e.decay=ee.decay,ee.castShadow){let fe=ee.shadow,ye=t.get(ee);ye.shadowIntensity=fe.intensity,ye.shadowBias=fe.bias,ye.shadowNormalBias=fe.normalBias,ye.shadowRadius=fe.radius,ye.shadowMapSize=fe.mapSize,ye.shadowCameraNear=fe.camera.near,ye.shadowCameraFar=fe.camera.far,n.pointShadow[x]=ye,n.pointShadowMap[x]=$,n.pointShadowMatrix[x]=ee.shadow.matrix,G++}n.point[x]=_e,x++}else if(ee.isHemisphereLight){let _e=e.get(ee);_e.skyColor.copy(ee.color).multiplyScalar(F),_e.groundColor.copy(ee.groundColor).multiplyScalar(F),n.hemi[D]=_e,D++}}V>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let N=n.hash;(N.sunLength!==p||N.directionalLength!==g||N.pointLength!==x||N.spotLength!==R||N.rectAreaLength!==V||N.hemiLength!==D||N.numSunShadows!==m||N.numDirectionalShadows!==K||N.numPointShadows!==G||N.numSpotShadows!==b||N.numSpotMaps!==z)&&(n.sun.length=p,n.directional.length=g,n.spot.length=R,n.rectArea.length=V,n.point.length=x,n.hemi.length=D,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=I,n.sunShadowCascade.length=I,n.directionalShadow.length=K,n.directionalShadowMap.length=K,n.directionalShadowMatrix.length=K,n.pointShadow.length=G,n.pointShadowMap.length=G,n.pointShadowMatrix.length=G,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+z-ne,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=ne,N.sunLength=p,N.directionalLength=g,N.pointLength=x,N.spotLength=R,N.rectAreaLength=V,N.hemiLength=D,N.numSunShadows=m,N.numDirectionalShadows=K,N.numPointShadows=G,N.numSpotShadows=b,N.numSpotMaps=z,n.version=d1++)}function l(c,h){let d=0,f=0,p=0,m=0,I=0,g=0,x=h.matrixWorldInverse;for(let R=0,V=c.length;R<V;R++){let D=c[R];if(D.isSunLight){let K=n.sun[d];K.direction.setFromMatrixPosition(D.matrixWorld),K.direction.transformDirection(x),d++}else if(D.isDirectionalLight){let K=n.directional[f];K.direction.setFromMatrixPosition(D.matrixWorld),s.setFromMatrixPosition(D.target.matrixWorld),K.direction.sub(s),K.direction.transformDirection(x),f++}else if(D.isSpotLight){let K=n.spot[m];K.position.setFromMatrixPosition(D.matrixWorld),K.position.applyMatrix4(x),K.direction.setFromMatrixPosition(D.matrixWorld),s.setFromMatrixPosition(D.target.matrixWorld),K.direction.sub(s),K.direction.transformDirection(x),m++}else if(D.isRectAreaLight){let K=n.rectArea[I];K.position.setFromMatrixPosition(D.matrixWorld),K.position.applyMatrix4(x),a.identity(),r.copy(D.matrixWorld),r.premultiply(x),a.extractRotation(r),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),K.halfWidth.applyMatrix4(a),K.halfHeight.applyMatrix4(a),I++}else if(D.isPointLight){let K=n.point[p];K.position.setFromMatrixPosition(D.matrixWorld),K.position.applyMatrix4(x),p++}else if(D.isHemisphereLight){let K=n.hemi[g];K.direction.setFromMatrixPosition(D.matrixWorld),K.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function Iu(i){let e=new m1(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function g1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Iu(i),e.set(s,[o])):r>=a.length?(o=new Iu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var _1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x1=`uniform sampler2D shadow_pass;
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
}`,y1=[new se(1,0,0),new se(-1,0,0),new se(0,1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1)],v1=[new se(0,-1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1),new se(0,-1,0),new se(0,-1,0)],Lu=new xt,Rr=new se,gc=new se;function M1(i,e,t){let n=new Ci,s=new He,r=new He,a=new Wt,o=new ka,l=new za,c={},h=t.maxTextureSize,d={[Oi]:Rt,[Rt]:Oi,[Yt]:Yt},f=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:_1,fragmentShader:x1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ln;m.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let I=new ht(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let x=this.type;this.render=function(G,b,z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||G.length===0)return;this.type===Mh&&(gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr);let ne=i.getRenderTarget(),N=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),j=i.state;j.setBlending(Ki),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let ee=x!==this.type;ee&&b.traverse(function(ce){ce.material&&(Array.isArray(ce.material)?ce.material.forEach(F=>F.needsUpdate=!0):ce.material.needsUpdate=!0)});for(let ce=0,F=G.length;ce<F;ce++){let ae=G[ce],$=ae.shadow;if($===void 0){gt("WebGLShadowMap:",ae,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let _e=$.getFrameExtents();s.multiply(_e),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/_e.x),s.x=r.x*_e.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/_e.y),s.y=r.y*_e.y,$.mapSize.y=r.y));let fe=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=fe,$.map===null||ee===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Ds){if(ae.isPointLight){gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Dn(s.x,s.y,{format:ki,type:Zn,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),$.map.texture.name=ae.name+".shadowMap",$.map.depthTexture=new yi(s.x,s.y,gn),$.map.depthTexture.name=ae.name+".shadowMapDepth",$.map.depthTexture.format=ti,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=en,$.map.depthTexture.magFilter=en}else ae.isPointLight?($.map=new Ir(s.x),$.map.depthTexture=new ir(s.x,Yn)):($.map=new Dn(s.x,s.y),$.map.depthTexture=new yi(s.x,s.y,Yn)),$.map.depthTexture.name=ae.name+".shadowMap",$.map.depthTexture.format=ti,this.type===yr?($.map.depthTexture.compareFunction=fe?sc:ic,$.map.depthTexture.minFilter=Tn,$.map.depthTexture.magFilter=Tn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=en,$.map.depthTexture.magFilter=en);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let ye=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();ae.isPointLight!==!0&&$.updateMatrices(ae,z);let Oe=($.camera.layers.mask&4294967294)!==0?$.camera.layers:z.layers;for(let Re=0;Re<ye;Re++){let ze=$.getCamera(Re);if(ae.isPointLight){let xe=$.camera,pe=$.matrix,Ue=ae.distance||xe.far;Ue!==xe.far&&(xe.far=Ue,xe.updateProjectionMatrix()),Rr.setFromMatrixPosition(ae.matrixWorld),xe.position.copy(Rr),gc.copy(xe.position),gc.add(y1[Re]),xe.up.copy(v1[Re]),xe.lookAt(gc),xe.updateMatrixWorld(),pe.makeTranslation(-Rr.x,-Rr.y,-Rr.z),Lu.multiplyMatrices(xe.projectionMatrix,xe.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Lu,xe.coordinateSystem,xe.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Re),i.clear();else{Re===0&&(i.setRenderTarget($.map),i.clear());let xe=$.getViewport(Re);a.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),j.viewport(a)}n=$.getFrustum(Re),D(b,z,ze,ae,Oe,this.type)}$.isPointLightShadow!==!0&&this.type===Ds&&R($,z),$.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(ne,N,L)};function R(G,b){let z=e.update(I);f.defines.VSM_SAMPLES!==G.blurSamples&&(f.defines.VSM_SAMPLES=G.blurSamples,p.defines.VSM_SAMPLES=G.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),G.mapPass===null?G.mapPass=new Dn(s.x,s.y,{format:ki,type:Zn}):(G.mapPass.width!==G.map.width||G.mapPass.height!==G.map.height)&&G.mapPass.setSize(G.map.width,G.map.height),f.uniforms.shadow_pass.value=G.map.depthTexture,f.uniforms.resolution.value.set(G.map.width,G.map.height),f.uniforms.radius.value=G.radius,i.setRenderTarget(G.mapPass),i.clear(),i.renderBufferDirect(b,null,z,f,I,null),p.uniforms.shadow_pass.value=G.mapPass.texture,p.uniforms.resolution.value.set(G.map.width,G.map.height),p.uniforms.radius.value=G.radius,i.setRenderTarget(G.map),i.clear(),i.renderBufferDirect(b,null,z,p,I,null)}function V(G,b,z,ne){let N=null,L=z.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(L!==void 0)N=L;else if(N=z.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let j=N.uuid,ee=b.uuid,ce=c[j];ce===void 0&&(ce={},c[j]=ce);let F=ce[ee];F===void 0&&(F=N.clone(),ce[ee]=F,b.addEventListener("dispose",K)),N=F}if(N.visible=b.visible,N.wireframe=b.wireframe,ne===Ds?N.side=b.shadowSide!==null?b.shadowSide:b.side:N.side=b.shadowSide!==null?b.shadowSide:d[b.side],N.alphaMap=b.alphaMap,N.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,N.map=b.map,N.clipShadows=b.clipShadows,N.clippingPlanes=b.clippingPlanes,N.clipIntersection=b.clipIntersection,N.displacementMap=b.displacementMap,N.displacementScale=b.displacementScale,N.displacementBias=b.displacementBias,N.wireframeLinewidth=b.wireframeLinewidth,N.linewidth=b.linewidth,z.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let j=i.properties.get(N);j.light=z}return N}function D(G,b,z,ne,N,L){if(G.visible===!1)return;if(G.layers.test(N)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&L===Ds)&&(!G.frustumCulled||G.intersectsFrustum(n))){G.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,G.matrixWorld);let ce=e.update(G),F=G.material;if(Array.isArray(F)){let ae=ce.groups;for(let $=0,_e=ae.length;$<_e;$++){let fe=ae[$],ye=F[fe.materialIndex];if(ye&&ye.visible){let Oe=V(G,ye,ne,L);G.onBeforeShadow(i,G,b,z,ce,Oe,fe),i.renderBufferDirect(z,null,ce,Oe,G,fe),G.onAfterShadow(i,G,b,z,ce,Oe,fe)}}}else if(F.visible){let ae=V(G,F,ne,L);G.onBeforeShadow(i,G,b,z,ce,ae,null),i.renderBufferDirect(z,null,ce,ae,G,null),G.onAfterShadow(i,G,b,z,ce,ae,null)}}let ee=G.children;for(let ce=0,F=ee.length;ce<F;ce++)D(ee[ce],b,z,ne,N,L)}function K(G){G.target.removeEventListener("dispose",K);for(let z in c){let ne=c[z],N=G.target.uuid;N in ne&&(ne[N].dispose(),delete ne[N])}}}function b1(i,e){function t(){let u=!1,v=new Wt,P=null,_=new Wt(0,0,0,0);return{setMask:function(C){P!==C&&!u&&(i.colorMask(C,C,C,C),P=C)},setLocked:function(C){u=C},setClear:function(C,Z,J,T,U){U===!0&&(C*=T,Z*=T,J*=T),v.set(C,Z,J,T),_.equals(v)===!1&&(i.clearColor(C,Z,J,T),_.copy(v))},reset:function(){u=!1,P=null,_.set(-1,0,0,0)}}}function n(){let u=!1,v=!1,P=null,_=null,C=null;return{setReversed:function(Z){if(v!==Z){let J=e.get("EXT_clip_control");Z?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),v=Z;let T=C;C=null,this.setClear(T)}},getReversed:function(){return v},setTest:function(Z){Z?Le(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(Z){P!==Z&&!u&&(i.depthMask(Z),P=Z)},setFunc:function(Z){if(v&&(Z=tu[Z]),_!==Z){switch(Z){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_=Z}},setLocked:function(Z){u=Z},setClear:function(Z){C!==Z&&(C=Z,v&&(Z=1-Z),i.clearDepth(Z))},reset:function(){u=!1,P=null,_=null,C=null,v=!1}}}function s(){let u=!1,v=null,P=null,_=null,C=null,Z=null,J=null,T=null,U=null;return{setTest:function(ie){u||(ie?Le(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(ie){v!==ie&&!u&&(i.stencilMask(ie),v=ie)},setFunc:function(ie,O,ue){(P!==ie||_!==O||C!==ue)&&(i.stencilFunc(ie,O,ue),P=ie,_=O,C=ue)},setOp:function(ie,O,ue){(Z!==ie||J!==O||T!==ue)&&(i.stencilOp(ie,O,ue),Z=ie,J=O,T=ue)},setLocked:function(ie){u=ie},setClear:function(ie){U!==ie&&(i.clearStencil(ie),U=ie)},reset:function(){u=!1,v=null,P=null,_=null,C=null,Z=null,J=null,T=null,U=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},f={},p=new WeakMap,m=[],I=null,g=!1,x=null,R=null,V=null,D=null,K=null,G=null,b=null,z=new Ke(0,0,0),ne=0,N=!1,L=null,j=null,ee=null,ce=null,F=null,ae=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,_e=0,fe=i.getParameter(i.VERSION);fe.indexOf("WebGL")!==-1?(_e=parseFloat(/^WebGL (\d)/.exec(fe)[1]),$=_e>=1):fe.indexOf("OpenGL ES")!==-1&&(_e=parseFloat(/^OpenGL ES (\d)/.exec(fe)[1]),$=_e>=2);let ye=null,Oe={},Re=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),xe=new Wt().fromArray(Re),pe=new Wt().fromArray(ze);function Ue(u,v,P,_){let C=new Uint8Array(4),Z=i.createTexture();i.bindTexture(u,Z),i.texParameteri(u,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(u,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let J=0;J<P;J++)u===i.TEXTURE_3D||u===i.TEXTURE_2D_ARRAY?i.texImage3D(v,0,i.RGBA,1,1,_,0,i.RGBA,i.UNSIGNED_BYTE,C):i.texImage2D(v+J,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,C);return Z}let We={};We[i.TEXTURE_2D]=Ue(i.TEXTURE_2D,i.TEXTURE_2D,1),We[i.TEXTURE_CUBE_MAP]=Ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[i.TEXTURE_2D_ARRAY]=Ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),We[i.TEXTURE_3D]=Ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Le(i.DEPTH_TEST),a.setFunc(ys),Ce(!1),Ve(Fl),Le(i.CULL_FACE),Pe(Ki);function Le(u){h[u]!==!0&&(i.enable(u),h[u]=!0)}function Be(u){h[u]!==!1&&(i.disable(u),h[u]=!1)}function Je(u,v){return u===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===v&&f[i.READ_FRAMEBUFFER]===v?!1:(i.bindFramebuffer(i.FRAMEBUFFER,v),f[i.DRAW_FRAMEBUFFER]=v,f[i.READ_FRAMEBUFFER]=v,!0):f[u]===v?!1:(i.bindFramebuffer(u,v),f[u]=v,!0)}function Se(u){return u===i.FRAMEBUFFER&&(u=i.DRAW_FRAMEBUFFER),f[u]||null}function De(u,v){let P=m,_=!1;if(u){P=p.get(v),P===void 0&&(P=[],p.set(v,P));let C=u.textures;if(P.length!==C.length||P[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,J=C.length;Z<J;Z++)P[Z]=i.COLOR_ATTACHMENT0+Z;P.length=C.length,_=!0}}else P[0]!==i.BACK&&(P[0]=i.BACK,_=!0);_&&i.drawBuffers(P)}function nt(u){return I!==u?(i.useProgram(u),I=u,!0):!1}let ge={[ji]:i.FUNC_ADD,[Sh]:i.FUNC_SUBTRACT,[Th]:i.FUNC_REVERSE_SUBTRACT};ge[wh]=i.MIN,ge[Eh]=i.MAX;let ve={[Ah]:i.ZERO,[Ch]:i.ONE,[Rh]:i.SRC_COLOR,[kl]:i.SRC_ALPHA,[Uh]:i.SRC_ALPHA_SATURATE,[Dh]:i.DST_COLOR,[Ih]:i.DST_ALPHA,[Ph]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[Nh]:i.ONE_MINUS_DST_COLOR,[Lh]:i.ONE_MINUS_DST_ALPHA,[Fh]:i.CONSTANT_COLOR,[Oh]:i.ONE_MINUS_CONSTANT_COLOR,[Bh]:i.CONSTANT_ALPHA,[kh]:i.ONE_MINUS_CONSTANT_ALPHA};function Pe(u,v,P,_,C,Z,J,T,U,ie){if(u===Ki){g===!0&&(Be(i.BLEND),g=!1);return}if(g===!1&&(Le(i.BLEND),g=!0),u!==bh){if(u!==x||ie!==N){if((R!==ji||K!==ji)&&(i.blendEquation(i.FUNC_ADD),R=ji,K=ji),ie)switch(u){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_t("WebGLState: Invalid blending: ",u);break}else switch(u){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",u);break}V=null,D=null,G=null,b=null,z.set(0,0,0),ne=0,x=u,N=ie}return}C=C||v,Z=Z||P,J=J||_,(v!==R||C!==K)&&(i.blendEquationSeparate(ge[v],ge[C]),R=v,K=C),(P!==V||_!==D||Z!==G||J!==b)&&(i.blendFuncSeparate(ve[P],ve[_],ve[Z],ve[J]),V=P,D=_,G=Z,b=J),(T.equals(z)===!1||U!==ne)&&(i.blendColor(T.r,T.g,T.b,U),z.copy(T),ne=U),x=u,N=!1}function Ie(u,v){u.side===Yt?Be(i.CULL_FACE):Le(i.CULL_FACE);let P=u.side===Rt;v&&(P=!P),Ce(P),u.blending===Ns&&u.transparent===!1?Pe(Ki):Pe(u.blending,u.blendEquation,u.blendSrc,u.blendDst,u.blendEquationAlpha,u.blendSrcAlpha,u.blendDstAlpha,u.blendColor,u.blendAlpha,u.premultipliedAlpha),a.setFunc(u.depthFunc),a.setTest(u.depthTest),a.setMask(u.depthWrite),r.setMask(u.colorWrite);let _=u.stencilWrite;o.setTest(_),_&&(o.setMask(u.stencilWriteMask),o.setFunc(u.stencilFunc,u.stencilRef,u.stencilFuncMask),o.setOp(u.stencilFail,u.stencilZFail,u.stencilZPass)),et(u.polygonOffset,u.polygonOffsetFactor,u.polygonOffsetUnits),u.alphaToCoverage===!0?Le(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(u){L!==u&&(u?i.frontFace(i.CW):i.frontFace(i.CCW),L=u)}function Ve(u){u!==yh?(Le(i.CULL_FACE),u!==j&&(u===Fl?i.cullFace(i.BACK):u===vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),j=u}function ke(u){u!==ee&&($&&i.lineWidth(u),ee=u)}function et(u,v,P){u?(Le(i.POLYGON_OFFSET_FILL),(ce!==v||F!==P)&&(ce=v,F=P,a.getReversed()&&(v=-v,P=-P),i.polygonOffset(v,P))):Be(i.POLYGON_OFFSET_FILL)}function Qe(u){u?Le(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function Ye(u){u===void 0&&(u=i.TEXTURE0+ae-1),ye!==u&&(i.activeTexture(u),ye=u)}function te(u,v,P){P===void 0&&(ye===null?P=i.TEXTURE0+ae-1:P=ye);let _=Oe[P];_===void 0&&(_={type:void 0,texture:void 0},Oe[P]=_),(_.type!==u||_.texture!==v)&&(ye!==P&&(i.activeTexture(P),ye=P),i.bindTexture(u,v||We[u]),_.type=u,_.texture=v)}function mt(){let u=Oe[ye];u!==void 0&&u.type!==void 0&&(i.bindTexture(u.type,null),u.type=void 0,u.texture=void 0)}function Xe(){try{i.compressedTexImage2D(...arguments)}catch(u){_t("WebGLState:",u)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(u){_t("WebGLState:",u)}}function Fe(){try{i.texSubImage2D(...arguments)}catch(u){_t("WebGLState:",u)}}function st(){try{i.texSubImage3D(...arguments)}catch(u){_t("WebGLState:",u)}}function qe(){try{i.compressedTexSubImage2D(...arguments)}catch(u){_t("WebGLState:",u)}}function Ze(){try{i.compressedTexSubImage3D(...arguments)}catch(u){_t("WebGLState:",u)}}function q(){try{i.texStorage2D(...arguments)}catch(u){_t("WebGLState:",u)}}function S(){try{i.texStorage3D(...arguments)}catch(u){_t("WebGLState:",u)}}function oe(){try{i.texImage2D(...arguments)}catch(u){_t("WebGLState:",u)}}function de(){try{i.texImage3D(...arguments)}catch(u){_t("WebGLState:",u)}}function y(u){return d[u]!==void 0?d[u]:i.getParameter(u)}function H(u,v){d[u]!==v&&(i.pixelStorei(u,v),d[u]=v)}function Y(u){xe.equals(u)===!1&&(i.scissor(u.x,u.y,u.z,u.w),xe.copy(u))}function E(u){pe.equals(u)===!1&&(i.viewport(u.x,u.y,u.z,u.w),pe.copy(u))}function M(u,v){let P=c.get(v);P===void 0&&(P=new WeakMap,c.set(v,P));let _=P.get(u);_===void 0&&(_=i.getUniformBlockIndex(v,u.name),i.uniformBlockBinding(v,_,_),P.set(u,_))}function A(u,v,P){let C=c.get(v).get(u);l[C]!==P&&(i.bindBufferBase(i.UNIFORM_BUFFER,C,P),l[C]=P)}function k(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ye=null,Oe={},f={},l={},p=new WeakMap,m=[],I=null,g=!1,x=null,R=null,V=null,D=null,K=null,G=null,b=null,z=new Ke(0,0,0),ne=0,N=!1,L=null,j=null,ee=null,ce=null,F=null,xe.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Le,disable:Be,bindFramebuffer:Je,getBoundFramebuffer:Se,drawBuffers:De,useProgram:nt,setBlending:Pe,setMaterial:Ie,setFlipSided:Ce,setCullFace:Ve,setLineWidth:ke,setPolygonOffset:et,setScissorTest:Qe,activeTexture:Ye,bindTexture:te,unbindTexture:mt,compressedTexImage2D:Xe,compressedTexImage3D:at,texImage2D:oe,texImage3D:de,pixelStorei:H,getParameter:y,updateUBOMapping:M,uniformBlockBinding:A,texStorage2D:q,texStorage3D:S,texSubImage2D:Fe,texSubImage3D:st,compressedTexSubImage2D:qe,compressedTexSubImage3D:Ze,scissor:Y,viewport:E,reset:k}}function S1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,h=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,I=new FinalizationRegistry(q=>m.delete(q)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(q,S){return g?new OffscreenCanvas(q,S):Qs("canvas")}function R(q,S,oe){let de=1,y=Ze(q);if((y.width>oe||y.height>oe)&&(de=oe/Math.max(y.width,y.height)),de<1)if(typeof HTMLImageElement<"u"&&q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&q instanceof ImageBitmap||typeof VideoFrame<"u"&&q instanceof VideoFrame){let H=Math.floor(de*y.width),Y=Math.floor(de*y.height);f===void 0&&(f=x(H,Y));let E=S?x(H,Y):f;return E.width=H,E.height=Y,E.getContext("2d").drawImage(q,0,0,H,Y),gt("WebGLRenderer: Texture has been resized from ("+y.width+"x"+y.height+") to ("+H+"x"+Y+")."),E}else return"data"in q&&gt("WebGLRenderer: Image in DataTexture is too big ("+y.width+"x"+y.height+")."),q;return q}function V(q){return q.type===gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:q.generateMipmaps}function D(q){i.generateMipmap(q)}function K(q){return q.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:q.isWebGL3DRenderTarget?i.TEXTURE_3D:q.isWebGLArrayRenderTarget||q.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function G(q,S,oe,de,y,H=!1){if(q!==null){if(i[q]!==void 0)return i[q];gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+q+"'")}let Y;de&&(Y=e.get("EXT_texture_norm16"),Y||gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let E=S;if(S===i.RED&&(oe===i.FLOAT&&(E=i.R32F),oe===i.HALF_FLOAT&&(E=i.R16F),oe===i.UNSIGNED_BYTE&&(E=i.R8),oe===i.UNSIGNED_SHORT&&Y&&(E=Y.R16_EXT),oe===i.SHORT&&Y&&(E=Y.R16_SNORM_EXT)),S===i.RED_INTEGER&&(oe===i.UNSIGNED_BYTE&&(E=i.R8UI),oe===i.UNSIGNED_SHORT&&(E=i.R16UI),oe===i.UNSIGNED_INT&&(E=i.R32UI),oe===i.BYTE&&(E=i.R8I),oe===i.SHORT&&(E=i.R16I),oe===i.INT&&(E=i.R32I)),S===i.RG&&(oe===i.FLOAT&&(E=i.RG32F),oe===i.HALF_FLOAT&&(E=i.RG16F),oe===i.UNSIGNED_BYTE&&(E=i.RG8),oe===i.UNSIGNED_SHORT&&Y&&(E=Y.RG16_EXT),oe===i.SHORT&&Y&&(E=Y.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(oe===i.UNSIGNED_BYTE&&(E=i.RG8UI),oe===i.UNSIGNED_SHORT&&(E=i.RG16UI),oe===i.UNSIGNED_INT&&(E=i.RG32UI),oe===i.BYTE&&(E=i.RG8I),oe===i.SHORT&&(E=i.RG16I),oe===i.INT&&(E=i.RG32I)),S===i.RGB_INTEGER&&(oe===i.UNSIGNED_BYTE&&(E=i.RGB8UI),oe===i.UNSIGNED_SHORT&&(E=i.RGB16UI),oe===i.UNSIGNED_INT&&(E=i.RGB32UI),oe===i.BYTE&&(E=i.RGB8I),oe===i.SHORT&&(E=i.RGB16I),oe===i.INT&&(E=i.RGB32I)),S===i.RGBA_INTEGER&&(oe===i.UNSIGNED_BYTE&&(E=i.RGBA8UI),oe===i.UNSIGNED_SHORT&&(E=i.RGBA16UI),oe===i.UNSIGNED_INT&&(E=i.RGBA32UI),oe===i.BYTE&&(E=i.RGBA8I),oe===i.SHORT&&(E=i.RGBA16I),oe===i.INT&&(E=i.RGBA32I)),S===i.RGB&&(oe===i.UNSIGNED_SHORT&&Y&&(E=Y.RGB16_EXT),oe===i.SHORT&&Y&&(E=Y.RGB16_SNORM_EXT),oe===i.UNSIGNED_INT_5_9_9_9_REV&&(E=i.RGB9_E5),oe===i.UNSIGNED_INT_10F_11F_11F_REV&&(E=i.R11F_G11F_B10F)),S===i.RGBA){let M=H?$s:Ct.getTransfer(y);oe===i.FLOAT&&(E=i.RGBA32F),oe===i.HALF_FLOAT&&(E=i.RGBA16F),oe===i.UNSIGNED_BYTE&&(E=M===Bt?i.SRGB8_ALPHA8:i.RGBA8),oe===i.UNSIGNED_SHORT&&Y&&(E=Y.RGBA16_EXT),oe===i.SHORT&&Y&&(E=Y.RGBA16_SNORM_EXT),oe===i.UNSIGNED_SHORT_4_4_4_4&&(E=i.RGBA4),oe===i.UNSIGNED_SHORT_5_5_5_1&&(E=i.RGB5_A1)}return(E===i.R16F||E===i.R32F||E===i.RG16F||E===i.RG32F||E===i.RGBA16F||E===i.RGBA32F)&&e.get("EXT_color_buffer_float"),E}function b(q,S){let oe;return q?S===null||S===Yn||S===Qi?oe=i.DEPTH24_STENCIL8:S===gn?oe=i.DEPTH32F_STENCIL8:S===Us&&(oe=i.DEPTH24_STENCIL8,gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Yn||S===Qi?oe=i.DEPTH_COMPONENT24:S===gn?oe=i.DEPTH_COMPONENT32F:S===Us&&(oe=i.DEPTH_COMPONENT16),oe}function z(q,S){return V(q)===!0||q.isFramebufferTexture&&q.minFilter!==en&&q.minFilter!==Tn?Math.log2(Math.max(S.width,S.height))+1:q.mipmaps.length>0?q.mipmaps.length:q.isCompressedTexture&&Array.isArray(q.image)?S.mipmaps.length:1}function ne(q){let S=new WeakRef(q);n.get(q).__ref=S,m.add(S),I.register(q,S,S)}function N(q){let S=n.get(q).__ref;S!==void 0&&(m.delete(S),I.unregister(S))}function L(q){ee(q.target)}function j(q){ce(q.target)}function ee(q){q.removeEventListener("dispose",L),N(q),ae(q),q.isVideoTexture&&h.delete(q),q.isHTMLTexture&&d.delete(q)}function ce(q){q.removeEventListener("dispose",j),N(q),_e(q)}function F(){for(let q of m){let S=q.deref();S!==void 0&&(S.isRenderTarget===!0?ce(S):ee(S))}m.clear(),d.clear()}function ae(q){let S=n.get(q);if(S.__webglInit===void 0)return;let oe=q.source,de=p.get(oe);if(de){let y=de[S.__cacheKey];y.usedTimes--,y.usedTimes===0&&$(q),Object.keys(de).length===0&&p.delete(oe)}n.remove(q)}function $(q){let S=n.get(q);i.deleteTexture(S.__webglTexture);let oe=q.source,de=p.get(oe);delete de[S.__cacheKey],a.memory.textures--}function _e(q){let S=n.get(q);S.__depthDisposeCallback&&S.__depthDisposeCallback();let oe=q.depthTexture;if(oe&&oe.renderTarget===q&&ee(oe),q.isWebGLCubeRenderTarget)for(let y=0;y<6;y++){if(Array.isArray(S.__webglFramebuffer[y]))for(let H=0;H<S.__webglFramebuffer[y].length;H++)i.deleteFramebuffer(S.__webglFramebuffer[y][H]);else i.deleteFramebuffer(S.__webglFramebuffer[y]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[y])}else{if(Array.isArray(S.__webglFramebuffer))for(let y=0;y<S.__webglFramebuffer.length;y++)i.deleteFramebuffer(S.__webglFramebuffer[y]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let y=0;y<S.__webglColorRenderbuffer.length;y++)S.__webglColorRenderbuffer[y]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[y]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let de=q.textures;for(let y=0,H=de.length;y<H;y++){let Y=n.get(de[y]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(de[y])}n.remove(q)}let fe=0;function ye(){fe=0}function Oe(){return fe}function Re(q){fe=q}function ze(){let q=fe;return q>=s.maxTextures&&gt("WebGLTextures: Trying to use "+(q+1)+" texture units while this GPU supports only "+s.maxTextures),fe+=1,q}function xe(q){let S=[];return S.push(q.wrapS),S.push(q.wrapT),S.push(q.wrapR||0),S.push(q.magFilter),S.push(q.minFilter),S.push(q.anisotropy),S.push(q.internalFormat),S.push(q.format),S.push(q.type),S.push(q.generateMipmaps),S.push(q.mipmapsAutoUpdate),S.push(q.premultiplyAlpha),S.push(q.flipY),S.push(q.unpackAlignment),S.push(q.colorSpace),S.join()}function pe(q,S){let oe=n.get(q);if(q.isVideoTexture&&st(q),q.isRenderTargetTexture===!1&&q.isExternalTexture!==!0&&q.version>0&&oe.__version!==q.version){let de=q.image;if(de===null)gt("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)gt("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(oe,q,S);return}}else q.isExternalTexture&&(oe.__webglTexture=q.sourceTexture?q.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture,i.TEXTURE0+S)}function Ue(q,S){let oe=n.get(q);if(q.isRenderTargetTexture===!1&&q.version>0&&oe.__version!==q.version){Pe(oe,q,S);return}else q.isExternalTexture&&(oe.__webglTexture=q.sourceTexture?q.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,oe.__webglTexture,i.TEXTURE0+S)}function We(q,S){let oe=n.get(q);if(q.isRenderTargetTexture===!1&&q.version>0&&oe.__version!==q.version){Pe(oe,q,S);return}t.bindTexture(i.TEXTURE_3D,oe.__webglTexture,i.TEXTURE0+S)}function Le(q,S){let oe=n.get(q);if(q.version>0&&oe.__version!==q.version){Ie(oe,q,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture,i.TEXTURE0+S)}let Be={[ba]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},Je={[en]:i.NEAREST,[Qa]:i.NEAREST_MIPMAP_NEAREST,[Jl]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[Vh]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},Se={[qh]:i.NEVER,[rc]:i.ALWAYS,[Yh]:i.LESS,[ic]:i.LEQUAL,[Zh]:i.EQUAL,[sc]:i.GEQUAL,[Kh]:i.GREATER,[Jh]:i.NOTEQUAL};function De(q,S){let oe=S.magFilter,de=S.minFilter;if(S.type===gn&&S.format!==ti&&S.format!==ai&&e.has("OES_texture_float_linear")===!1&&((oe!==en||de!==en&&de!==Qa)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),oe=en,de=de!==en&&de!==Tn&&S.mipmaps.length>0?Qa:en),i.texParameteri(q,i.TEXTURE_WRAP_S,Be[S.wrapS]),i.texParameteri(q,i.TEXTURE_WRAP_T,Be[S.wrapT]),(q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY)&&i.texParameteri(q,i.TEXTURE_WRAP_R,Be[S.wrapR]),i.texParameteri(q,i.TEXTURE_MAG_FILTER,Je[oe]),i.texParameteri(q,i.TEXTURE_MIN_FILTER,Je[de]),S.compareFunction&&(i.texParameteri(q,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(q,i.TEXTURE_COMPARE_FUNC,Se[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===en||S.minFilter!==Jl&&S.minFilter!==$i||S.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(q,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function nt(q,S){let oe=!1;q.__webglInit===void 0&&(q.__webglInit=!0,S.addEventListener("dispose",L),ne(S));let de=S.source,y=p.get(de);y===void 0&&(y={},p.set(de,y));let H=xe(S);if(H!==q.__cacheKey){y[H]===void 0&&(y[H]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,oe=!0),y[H].usedTimes++;let Y=y[q.__cacheKey];Y!==void 0&&(y[q.__cacheKey].usedTimes--,Y.usedTimes===0&&$(S)),q.__cacheKey=H,q.__webglTexture=y[H].texture}return oe}function ge(q,S,oe){return Math.floor(Math.floor(q/oe)/S)}function ve(q,S,oe,de){let H=q.updateRanges;if(H.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,oe,de,S.data);else{H.sort((k,u)=>k.start-u.start);let Y=0;for(let k=1;k<H.length;k++){let u=H[Y],v=H[k],P=u.start+u.count,_=ge(v.start,S.width,4),C=ge(u.start,S.width,4);v.start<=P+1&&_===C&&ge(v.start+v.count-1,S.width,4)===_?u.count=Math.max(u.count,v.start+v.count-u.start):(++Y,H[Y]=v)}H.length=Y+1;let E=t.getParameter(i.UNPACK_ROW_LENGTH),M=t.getParameter(i.UNPACK_SKIP_PIXELS),A=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let k=0,u=H.length;k<u;k++){let v=H[k],P=Math.floor(v.start/4),_=Math.ceil(v.count/4),C=P%S.width,Z=Math.floor(P/S.width),J=_,T=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,C),t.pixelStorei(i.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(i.TEXTURE_2D,0,C,Z,J,T,oe,de,S.data)}q.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,E),t.pixelStorei(i.UNPACK_SKIP_PIXELS,M),t.pixelStorei(i.UNPACK_SKIP_ROWS,A)}}function Pe(q,S,oe){let de=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(de=i.TEXTURE_3D);let y=nt(q,S),H=S.source;t.bindTexture(de,q.__webglTexture,i.TEXTURE0+oe);let Y=n.get(H);if(H.version!==Y.__version||y===!0){if(t.activeTexture(i.TEXTURE0+oe),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let T=Ct.getPrimaries(Ct.workingColorSpace),U=S.colorSpace===Mi?null:Ct.getPrimaries(S.colorSpace),ie=S.colorSpace===Mi||T===U?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let M=R(S.image,!1,s.maxTextureSize);M=qe(S,M);let A=r.convert(S.format,S.colorSpace),k=r.convert(S.type),u=G(S.internalFormat,A,k,S.normalized,S.colorSpace,S.isVideoTexture);De(de,S);let v,P=S.mipmaps,_=S.isVideoTexture!==!0,C=Y.__version===void 0||y===!0,Z=H.dataReady,J=z(S,M);if(S.isDepthTexture)u=b(S.format===ai,S.type),C&&(_?t.texStorage2D(i.TEXTURE_2D,1,u,M.width,M.height):t.texImage2D(i.TEXTURE_2D,0,u,M.width,M.height,0,A,k,null));else if(S.isDataTexture)if(P.length>0){_&&C&&t.texStorage2D(i.TEXTURE_2D,J,u,P[0].width,P[0].height);for(let T=0,U=P.length;T<U;T++)v=P[T],_?Z&&t.texSubImage2D(i.TEXTURE_2D,T,0,0,v.width,v.height,A,k,v.data):t.texImage2D(i.TEXTURE_2D,T,u,v.width,v.height,0,A,k,v.data);S.generateMipmaps=!1}else _?(C&&t.texStorage2D(i.TEXTURE_2D,J,u,M.width,M.height),Z&&ve(S,M,A,k)):t.texImage2D(i.TEXTURE_2D,0,u,M.width,M.height,0,A,k,M.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){_&&C&&t.texStorage3D(i.TEXTURE_2D_ARRAY,J,u,P[0].width,P[0].height,M.depth);for(let T=0,U=P.length;T<U;T++)if(v=P[T],S.format!==Fn)if(A!==null)if(_){if(Z)if(S.layerUpdates.size>0){let ie=pc(v.width,v.height,S.format,S.type);for(let O of S.layerUpdates){let ue=v.data.subarray(O*ie/v.data.BYTES_PER_ELEMENT,(O+1)*ie/v.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,T,0,0,O,v.width,v.height,1,A,ue)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,T,0,0,0,v.width,v.height,M.depth,A,v.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,T,u,v.width,v.height,M.depth,0,v.data,0,0);else gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _?Z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,T,0,0,0,v.width,v.height,M.depth,A,k,v.data):t.texImage3D(i.TEXTURE_2D_ARRAY,T,u,v.width,v.height,M.depth,0,A,k,v.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{_&&C&&t.texStorage2D(i.TEXTURE_2D,J,u,P[0].width,P[0].height);for(let T=0,U=P.length;T<U;T++)v=P[T],S.format!==Fn?A!==null?_?Z&&t.compressedTexSubImage2D(i.TEXTURE_2D,T,0,0,v.width,v.height,A,v.data):t.compressedTexImage2D(i.TEXTURE_2D,T,u,v.width,v.height,0,v.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_?Z&&t.texSubImage2D(i.TEXTURE_2D,T,0,0,v.width,v.height,A,k,v.data):t.texImage2D(i.TEXTURE_2D,T,u,v.width,v.height,0,A,k,v.data)}else if(S.isDataArrayTexture)if(_){if(C&&t.texStorage3D(i.TEXTURE_2D_ARRAY,J,u,M.width,M.height,M.depth),Z)if(S.layerUpdates.size>0){let T=pc(M.width,M.height,S.format,S.type);for(let U of S.layerUpdates){let ie=M.data.subarray(U*T/M.data.BYTES_PER_ELEMENT,(U+1)*T/M.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,U,M.width,M.height,1,A,k,ie)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,M.width,M.height,M.depth,A,k,M.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,u,M.width,M.height,M.depth,0,A,k,M.data);else if(S.isData3DTexture)_?(C&&t.texStorage3D(i.TEXTURE_3D,J,u,M.width,M.height,M.depth),Z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,M.width,M.height,M.depth,A,k,M.data)):t.texImage3D(i.TEXTURE_3D,0,u,M.width,M.height,M.depth,0,A,k,M.data);else if(S.isFramebufferTexture){if(C)if(_)t.texStorage2D(i.TEXTURE_2D,J,u,M.width,M.height);else{let T=M.width,U=M.height;for(let ie=0;ie<J;ie++)t.texImage2D(i.TEXTURE_2D,ie,u,T,U,0,A,k,null),T>>=1,U>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let T=i.canvas;if(T.getAttribute("content")!=="drawable"&&T.setAttribute("content","drawable"),M.hasAttribute("drawable")||M.setAttribute("drawable",""),M.parentNode!==T){T.appendChild(M),d.add(S),T.onpaint=ue=>{let re=ue.changedElements;for(let he of d)re.includes(he.image)&&(he.needsUpdate=!0)},T.requestPaint();return}let U;try{U=T.getElementImageDefaultSize(M)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;T.requestPaint();return}let ie=Math.ceil(U.width),O=Math.ceil(U.height);if(ie===0||O===0)return;(C||q.__width!==ie||q.__height!==O)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ie,O,0,i.RGBA,i.UNSIGNED_BYTE,null),q.__width=ie,q.__height=O),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,M,{width:ie,height:O}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(P.length>0){if(_&&C){let T=Ze(P[0]);t.texStorage2D(i.TEXTURE_2D,J,u,T.width,T.height)}for(let T=0,U=P.length;T<U;T++)v=P[T],_?Z&&t.texSubImage2D(i.TEXTURE_2D,T,0,0,A,k,v):t.texImage2D(i.TEXTURE_2D,T,u,A,k,v);S.generateMipmaps=!1}else if(_){if(C){let T=Ze(M);t.texStorage2D(i.TEXTURE_2D,J,u,T.width,T.height)}Z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,A,k,M)}else t.texImage2D(i.TEXTURE_2D,0,u,A,k,M);V(S)&&S.mipmapsAutoUpdate===!0&&D(de),Y.__version=H.version,S.onUpdate&&S.onUpdate(S)}q.__version=S.version}function Ie(q,S,oe){if(S.image.length!==6)return;let de=nt(q,S),y=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+oe);let H=n.get(y);if(y.version!==H.__version||de===!0){t.activeTexture(i.TEXTURE0+oe);let Y=Ct.getPrimaries(Ct.workingColorSpace),E=S.colorSpace===Mi?null:Ct.getPrimaries(S.colorSpace),M=S.colorSpace===Mi||Y===E?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,M);let A=S.isCompressedTexture||S.image[0].isCompressedTexture,k=S.image[0]&&S.image[0].isDataTexture,u=[];for(let O=0;O<6;O++)!A&&!k?u[O]=R(S.image[O],!0,s.maxCubemapSize):u[O]=k?S.image[O].image:S.image[O],u[O]=qe(S,u[O]);let v=u[0],P=r.convert(S.format,S.colorSpace),_=r.convert(S.type),C=G(S.internalFormat,P,_,S.normalized,S.colorSpace),Z=S.isVideoTexture!==!0,J=H.__version===void 0||de===!0,T=y.dataReady,U=z(S,v);De(i.TEXTURE_CUBE_MAP,S);let ie;if(S.isDepthTexture){if(C=b(S.format===ai,S.type),J)if(Z)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,C,v.width,v.height);else for(let O=0;O<6;O++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,C,v.width,v.height,0,P,_,null)}else if(A){Z&&J&&t.texStorage2D(i.TEXTURE_CUBE_MAP,U,C,v.width,v.height);for(let O=0;O<6;O++){ie=u[O].mipmaps;for(let ue=0;ue<ie.length;ue++){let re=ie[ue];S.format!==Fn?P!==null?Z?T&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ue,0,0,re.width,re.height,P,re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ue,C,re.width,re.height,0,re.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?T&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ue,0,0,re.width,re.height,P,_,re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ue,C,re.width,re.height,0,P,_,re.data)}}}else{if(ie=S.mipmaps,Z&&J){ie.length>0&&U++;let O=Ze(u[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,U,C,O.width,O.height)}for(let O=0;O<6;O++)if(k){Z?T&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,u[O].width,u[O].height,P,_,u[O].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,C,u[O].width,u[O].height,0,P,_,u[O].data);for(let ue=0;ue<ie.length;ue++){let he=ie[ue].image[O].image;Z?T&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ue+1,0,0,he.width,he.height,P,_,he.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ue+1,C,he.width,he.height,0,P,_,he.data)}}else{Z?T&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,P,_,u[O]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,C,P,_,u[O]);for(let ue=0;ue<ie.length;ue++){let re=ie[ue];Z?T&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ue+1,0,0,P,_,re.image[O]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ue+1,C,P,_,re.image[O])}}}V(S)&&S.mipmapsAutoUpdate===!0&&D(i.TEXTURE_CUBE_MAP),H.__version=y.version,S.onUpdate&&S.onUpdate(S)}q.__version=S.version}function Ce(q,S,oe,de,y,H){let Y=r.convert(oe.format,oe.colorSpace),E=r.convert(oe.type),M=G(oe.internalFormat,Y,E,oe.normalized,oe.colorSpace),A=n.get(S),k=n.get(oe);if(k.__renderTarget=S,!A.__hasExternalTextures){let u=Math.max(1,S.width>>H),v=Math.max(1,S.height>>H);y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY?t.texImage3D(y,H,M,u,v,S.depth,0,Y,E,null):t.texImage2D(y,H,M,u,v,0,Y,E,null)}t.bindFramebuffer(i.FRAMEBUFFER,q),Fe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,y,k.__webglTexture,0,at(S)):(y===i.TEXTURE_2D||y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,y,k.__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(q,S,oe){if(i.bindRenderbuffer(i.RENDERBUFFER,q),S.depthBuffer){let de=S.depthTexture,y=de&&de.isDepthTexture?de.type:null,H=b(S.stencilBuffer,y),Y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Fe(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(S),H,S.width,S.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(S),H,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,H,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,q)}else{let de=S.textures;for(let y=0;y<de.length;y++){let H=de[y],Y=r.convert(H.format,H.colorSpace),E=r.convert(H.type),M=G(H.internalFormat,Y,E,H.normalized,H.colorSpace);Fe(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(S),M,S.width,S.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(S),M,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,M,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(q,S,oe){let de=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,q),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let y=n.get(S.depthTexture);y.__renderTarget=S;let H=de?S.depthTexture.image[0]:S.depthTexture.image;(!y.__webglTexture||H.width!==S.width||H.height!==S.height)&&(H.width=S.width,H.height=S.height,S.depthTexture.needsUpdate=!0),de?Le(S.depthTexture,0):pe(S.depthTexture,0);let Y=y.__webglTexture,E=at(S),M=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+oe:i.TEXTURE_2D,A=S.depthTexture.format===ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ti)Fe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,A,M,Y,0,E):i.framebufferTexture2D(i.FRAMEBUFFER,A,M,Y,0);else if(S.depthTexture.format===ai)Fe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,A,M,Y,0,E):i.framebufferTexture2D(i.FRAMEBUFFER,A,M,Y,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(q){let S=n.get(q),oe=q.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==q.depthTexture){let de=q.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),de){let y=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,de.removeEventListener("dispose",y)};de.addEventListener("dispose",y),S.__depthDisposeCallback=y}S.__boundDepthTexture=de}if(q.depthTexture&&!S.__autoAllocateDepthBuffer)if(oe)for(let de=0;de<6;de++)ke(S.__webglFramebuffer[de],q,de);else q.texture.mipmaps.length>0?ke(S.__webglFramebuffer[0],q,0):ke(S.__webglFramebuffer,q,0);else if(oe){S.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[de]),S.__webglDepthbuffer[de]===void 0)S.__webglDepthbuffer[de]=i.createRenderbuffer(),Ve(S.__webglDepthbuffer[de],q,!1);else{let y=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=S.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,y,i.RENDERBUFFER,H)}}else if(q.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ve(S.__webglDepthbuffer,q,!1);else{let y=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,y,i.RENDERBUFFER,H)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(q,S,oe){let de=n.get(q);S!==void 0&&Ce(de.__webglFramebuffer,q,q.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),oe!==void 0&&et(q)}function Ye(q){let S=q.texture,oe=n.get(q),de=n.get(S);q.addEventListener("dispose",j),ne(q);let y=q.textures,H=q.isWebGLCubeRenderTarget===!0,Y=y.length>1;if(Y||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=S.version,a.memory.textures++),H){oe.__webglFramebuffer=[];for(let E=0;E<6;E++)if(S.mipmaps.length>0){oe.__webglFramebuffer[E]=[];for(let M=0;M<S.mipmaps.length;M++)oe.__webglFramebuffer[E][M]=i.createFramebuffer()}else oe.__webglFramebuffer[E]=i.createFramebuffer()}else{if(S.mipmaps.length>0){oe.__webglFramebuffer=[];for(let E=0;E<S.mipmaps.length;E++)oe.__webglFramebuffer[E]=i.createFramebuffer()}else oe.__webglFramebuffer=i.createFramebuffer();if(Y)for(let E=0,M=y.length;E<M;E++){let A=n.get(y[E]);A.__webglTexture===void 0&&(A.__webglTexture=i.createTexture(),a.memory.textures++)}if(q.samples>0&&Fe(q)===!1){oe.__webglMultisampledFramebuffer=i.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let E=0;E<y.length;E++){let M=y[E];oe.__webglColorRenderbuffer[E]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,oe.__webglColorRenderbuffer[E]);let A=r.convert(M.format,M.colorSpace),k=r.convert(M.type),u=G(M.internalFormat,A,k,M.normalized,M.colorSpace,q.isXRRenderTarget===!0),v=at(q);i.renderbufferStorageMultisample(i.RENDERBUFFER,v,u,q.width,q.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.RENDERBUFFER,oe.__webglColorRenderbuffer[E])}i.bindRenderbuffer(i.RENDERBUFFER,null),q.depthBuffer&&(oe.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(oe.__webglDepthRenderbuffer,q,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),De(i.TEXTURE_CUBE_MAP,S);for(let E=0;E<6;E++)if(S.mipmaps.length>0)for(let M=0;M<S.mipmaps.length;M++)Ce(oe.__webglFramebuffer[E][M],q,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+E,M);else Ce(oe.__webglFramebuffer[E],q,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0);V(S)?D(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Y){for(let E=0,M=y.length;E<M;E++){let A=y[E],k=n.get(A),u=i.TEXTURE_2D;(q.isWebGL3DRenderTarget||q.isWebGLArrayRenderTarget)&&(u=q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(u,k.__webglTexture),De(u,A),Ce(oe.__webglFramebuffer,q,A,i.COLOR_ATTACHMENT0+E,u,0),V(A)&&D(u)}t.unbindTexture()}else{let E=i.TEXTURE_2D;if((q.isWebGL3DRenderTarget||q.isWebGLArrayRenderTarget)&&(E=q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(E,de.__webglTexture),De(E,S),S.mipmaps.length>0)for(let M=0;M<S.mipmaps.length;M++)Ce(oe.__webglFramebuffer[M],q,S,i.COLOR_ATTACHMENT0,E,M);else Ce(oe.__webglFramebuffer,q,S,i.COLOR_ATTACHMENT0,E,0);V(S)?D(E):S.mipmaps.length>0&&i.texParameteri(E,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}q.depthBuffer&&et(q)}function te(q){let S=q.textures;for(let oe=0,de=S.length;oe<de;oe++){let y=S[oe];if(V(y)&&y.mipmapsAutoUpdate===!0){let H=K(q),Y=n.get(y).__webglTexture;t.bindTexture(H,Y),D(H),t.unbindTexture()}}}let mt=[];function Xe(q){if(q.samples>0){if(Fe(q)===!1){let S=q.textures,oe=q.width,de=q.height,y=i.COLOR_BUFFER_BIT,H=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=n.get(q),E=S.length>1;if(E)for(let A=0;A<S.length;A++)t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+A,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+A,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),q.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let A=0;A<S.length;A++){if(q.resolveDepthBuffer&&(q.depthBuffer&&(y|=i.DEPTH_BUFFER_BIT),q.stencilBuffer&&q.resolveStencilBuffer&&(y|=i.STENCIL_BUFFER_BIT)),E){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Y.__webglColorRenderbuffer[A]);let k=n.get(S[A]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,oe,de,0,0,oe,de,y,i.NEAREST),l===!0&&(mt.length=0,mt.push(i.COLOR_ATTACHMENT0+A),q.depthBuffer&&q.storeMultisampledDepthBuffer===!1&&mt.push(H),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),E)for(let A=0;A<S.length;A++){t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+A,i.RENDERBUFFER,Y.__webglColorRenderbuffer[A]);let k=n.get(S[A]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+A,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(q.depthBuffer&&q.storeMultisampledDepthBuffer===!1&&l){let S=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function at(q){return Math.min(s.maxSamples,q.samples)}function Fe(q){let S=n.get(q);return q.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function st(q){let S=a.render.frame;h.get(q)!==S&&(h.set(q,S),q.update())}function qe(q,S){let oe=q.colorSpace,de=q.format,y=q.type;return q.isCompressedTexture===!0||q.isVideoTexture===!0||oe!==js&&oe!==Mi&&(Ct.getTransfer(oe)===Bt?(de!==Fn||y!==Cn)&&gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",oe)),S}function Ze(q){return typeof HTMLImageElement<"u"&&q instanceof HTMLImageElement?(c.width=q.naturalWidth||q.width,c.height=q.naturalHeight||q.height):typeof VideoFrame<"u"&&q instanceof VideoFrame?(c.width=q.displayWidth,c.height=q.displayHeight):(c.width=q.width,c.height=q.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=ye,this.getTextureUnits=Oe,this.setTextureUnits=Re,this.setTexture2D=pe,this.setTexture2DArray=Ue,this.setTexture3D=We,this.setTextureCube=Le,this.rebindTextures=Qe,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Fe,this.dispose=F}function T1(i,e){function t(n,s=Mi){let r,a=Ct.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===to)return i.UNSIGNED_SHORT_4_4_4_4;if(n===no)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jl)return i.BYTE;if(n===$l)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===eo)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===tc)return i.ALPHA;if(n===nc)return i.RGB;if(n===Fn)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===ai)return i.DEPTH_STENCIL;if(n===$t)return i.RED;if(n===io)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===so)return i.RG_INTEGER;if(n===ro)return i.RGBA_INTEGER;if(n===br||n===Sr||n===Tr||n===wr)if(a===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===oo||n===lo||n===co)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===Er||n===go)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===uo)return a===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===po)return r.COMPRESSED_R11_EAC;if(n===mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Er)return r.COMPRESSED_RG11_EAC;if(n===go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_o||n===xo||n===yo||n===vo||n===Mo||n===bo||n===So||n===To||n===wo||n===Eo||n===Ao||n===Co||n===Ro||n===Po)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yo)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mo)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bo)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wo)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eo)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ao)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Po)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Io||n===Lo||n===Do)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Io)return a===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===No||n===Uo||n===Ar||n===Fo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var w1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E1=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new si({vertexShader:w1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends Xn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,m=null,I=typeof XRWebGLBinding<"u",g=new Tc,x={},R=t.getContextAttributes(),V=null,D=null,K=[],G=[],b=new He,z=null,ne=null,N=new Lt;N.viewport=new Wt;let L=new Lt;L.viewport=new Wt;let j=[N,L],ee=new $a,ce=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(xe){let pe=K[xe];return pe===void 0&&(pe=new ws,K[xe]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(xe){let pe=K[xe];return pe===void 0&&(pe=new ws,K[xe]=pe),pe.getGripSpace()},this.getHand=function(xe){let pe=K[xe];return pe===void 0&&(pe=new ws,K[xe]=pe),pe.getHandSpace()};function ae(xe){let pe=G.indexOf(xe.inputSource);if(pe===-1)return;let Ue=K[pe];Ue!==void 0&&(Ue.update(xe.inputSource,xe.frame,c||a),Ue.dispatchEvent({type:xe.type,data:xe.inputSource}))}function $(){s.removeEventListener("select",ae),s.removeEventListener("selectstart",ae),s.removeEventListener("selectend",ae),s.removeEventListener("squeeze",ae),s.removeEventListener("squeezestart",ae),s.removeEventListener("squeezeend",ae),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",_e);for(let xe=0;xe<K.length;xe++){let pe=G[xe];pe!==null&&(G[xe]=null,K[xe].disconnect(pe))}ce=null,F=null,g.reset();for(let xe in x)delete x[xe];if(e.setRenderTarget(V),p=null,f=null,d=null,s=null,D=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(z),e.setSize(b.width,b.height,!1),ne!==null){let xe=ne.camera;xe.fov=ne.fov,xe.zoom=ne.zoom,xe.updateProjectionMatrix(),ne=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(xe){r=xe,n.isPresenting===!0&&gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(xe){o=xe,n.isPresenting===!0&&gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(xe){c=xe},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&I&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(xe){if(s=xe,s!==null){if(V=e.getRenderTarget(),s.addEventListener("select",ae),s.addEventListener("selectstart",ae),s.addEventListener("selectend",ae),s.addEventListener("squeeze",ae),s.addEventListener("squeezestart",ae),s.addEventListener("squeezeend",ae),s.addEventListener("end",$),s.addEventListener("inputsourceschange",_e),R.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(b),I&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,We=null,Le=null;R.depth&&(Le=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=R.stencil?ai:ti,We=R.stencil?Qi:Yn);let Be={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),D=new Dn(f.textureWidth,f.textureHeight,{format:Fn,type:Cn,depthTexture:new yi(f.textureWidth,f.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ue={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),D=new Dn(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function _e(xe){for(let pe=0;pe<xe.removed.length;pe++){let Ue=xe.removed[pe],We=G.indexOf(Ue);We>=0&&(G[We]=null,K[We].disconnect(Ue))}for(let pe=0;pe<xe.added.length;pe++){let Ue=xe.added[pe],We=G.indexOf(Ue);if(We===-1){for(let Be=0;Be<K.length;Be++)if(Be>=G.length){G.push(Ue),We=Be;break}else if(G[Be]===null){G[Be]=Ue,We=Be;break}if(We===-1)break}let Le=K[We];Le&&Le.connect(Ue)}}function fe(xe,pe){pe===null?xe.matrixWorld.copy(xe.matrix):xe.matrixWorld.multiplyMatrices(pe.matrixWorld,xe.matrix),xe.matrixWorldInverse.copy(xe.matrixWorld).invert()}this.updateCamera=function(xe){if(s===null)return;let pe=xe.near,Ue=xe.far;g.texture!==null&&(g.depthNear>0&&(pe=g.depthNear),g.depthFar>0&&(Ue=g.depthFar)),ee.near=L.near=N.near=pe,ee.far=L.far=N.far=Ue,(ce!==ee.near||F!==ee.far)&&(s.updateRenderState({depthNear:ee.near,depthFar:ee.far}),ce=ee.near,F=ee.far),ee.layers.mask=xe.layers.mask|6,N.layers.mask=ee.layers.mask&-5,L.layers.mask=ee.layers.mask&-3;let We=xe.parent,Le=ee.cameras;fe(ee,We);for(let Be=0;Be<Le.length;Be++)fe(Le[Be],We);ee.projectionMatrix.copy(N.projectionMatrix),ee.projectionMatrixInverse.copy(N.projectionMatrixInverse),ne===null&&xe.isPerspectiveCamera&&(ne={camera:xe,fov:xe.fov,zoom:xe.zoom}),ye(xe,ee,We)};function ye(xe,pe,Ue){Ue===null?xe.matrix.copy(pe.matrixWorld):(xe.matrix.copy(Ue.matrixWorld),xe.matrix.invert(),xe.matrix.multiply(pe.matrixWorld)),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.updateMatrixWorld(!0),xe.projectionMatrix.copy(pe.projectionMatrix),xe.projectionMatrixInverse.copy(pe.projectionMatrixInverse),xe.isPerspectiveCamera&&(xe.fov=bs*2*Math.atan(1/xe.projectionMatrix.elements[5]),xe.zoom=1)}this.getCamera=function(){return ee},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(xe){l=xe,f!==null&&(f.fixedFoveation=xe),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=xe)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(ee)},this.getCameraTexture=function(xe){return x[xe]};let Oe=null;function Re(xe,pe){if(h=pe.getViewerPose(c||a),m=pe,h!==null){let Ue=h.views;p!==null&&(e.setRenderTargetFramebuffer(D,p.framebuffer),e.setRenderTarget(D));let We=!1;Ue.length!==ee.cameras.length&&(ee.cameras.length=0,We=!0);for(let Se=0;Se<Ue.length;Se++){let De=Ue[Se],nt=null;if(p!==null)nt=p.getViewport(De);else{let ve=d.getViewSubImage(f,De);nt=ve.viewport,Se===0&&(e.setRenderTargetTextures(D,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(D))}let ge=j[Se];ge===void 0&&(ge=new Lt,ge.layers.enable(Se),ge.viewport=new Wt,j[Se]=ge),ge.matrix.fromArray(De.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(De.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(nt.x,nt.y,nt.width,nt.height),Se===0&&(ee.matrix.copy(ge.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale)),We===!0&&ee.cameras.push(ge)}let Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&I){d=n.getBinding();let Se=d.getDepthInformation(Ue[0]);Se&&Se.isValid&&Se.texture&&g.init(Se,s.renderState)}if(Le&&Le.includes("camera-access")&&I){e.state.unbindTexture(),d=n.getBinding();for(let Se=0;Se<Ue.length;Se++){let De=Ue[Se].camera;if(De){let nt=x[De];nt||(nt=new sr,x[De]=nt);let ge=d.getCameraImage(De);nt.sourceTexture=ge}}}}for(let Ue=0;Ue<K.length;Ue++){let We=G[Ue],Le=K[Ue];We!==null&&Le!==void 0&&Le.update(We,pe,c||a)}Oe&&Oe(xe,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),m=null}let ze=new Du;ze.setAnimationLoop(Re),this.setAnimationLoop=function(xe){Oe=xe},this.dispose=function(){}}},A1=new xt,Hu=new vt;Hu.set(-1,0,0,0,1,0,0,0,1);function C1(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,uc(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,R,V,D){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),d(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),f(g,x),x.isMeshPhysicalMaterial&&p(g,x,D)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),I(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,R,V):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Rt&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Rt&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let R=e.get(x),V=R.envMap,D=R.envMapRotation;V&&(g.envMap.value=V,g.envMapRotation.value.setFromMatrix4(A1.makeRotationFromEuler(D)).transpose(),V.isCubeTexture&&V.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Hu),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,R,V){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*R,g.scale.value=V*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function d(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function p(g,x,R){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Rt&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=R.texture,g.transmissionSamplerSize.value.set(R.width,R.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function I(g,x){let R=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(R.matrixWorld),g.nearDistance.value=R.shadow.camera.near,g.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function R1(i,e,t,n){let s={},r={};function a(R,V){let D=V.program;n.uniformBlockBinding(R,D,s[R.id])}function o(R,V){let D=s[R.id];D===void 0&&(m(R),D=l(R),s[R.id]=D,R.addEventListener("dispose",g));let K=V.program;n.updateUBOMapping(R,K);let G=e.render.frame;r[R.id]!==G&&(c(R),r[R.id]=G)}function l(R){let V=i.createBuffer(),D=R.__size,K=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,V),i.bufferData(i.UNIFORM_BUFFER,D,K),i.bindBuffer(i.UNIFORM_BUFFER,null),V}function c(R){let V=s[R.id],D=R.uniforms,K=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,V);for(let G=0,b=D.length;G<b;G++){let z=D[G];if(Array.isArray(z))for(let ne=0,N=z.length;ne<N;ne++)h(z[ne],G,ne,K);else h(z,G,0,K)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(R,V,D,K){if(f(R,V,D,K)===!0){let G=R.__offset,b=R.value;if(Array.isArray(b)){let z=0;for(let ne=0;ne<b.length;ne++){let N=b[ne],L=I(N,!0);d(N,R.__data,z),z+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,R.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,G,R.__data)}}function d(R,V,D){typeof R=="number"||typeof R=="boolean"?V[D]=R:R.isMatrix3?(V[D]=R.elements[0],V[D+1]=R.elements[1],V[D+2]=R.elements[2],V[D+3]=0,V[D+4]=R.elements[3],V[D+5]=R.elements[4],V[D+6]=R.elements[5],V[D+7]=0,V[D+8]=R.elements[6],V[D+9]=R.elements[7],V[D+10]=R.elements[8],V[D+11]=0):ArrayBuffer.isView(R)?V.set(R.subarray(0,V.length-D),D):R.toArray(V,D)}function f(R,V,D,K){let G=R.value,b=V+"_"+D;if(Array.isArray(G)){K[b]===void 0&&(K[b]=[]);let z=K[b],ne=!1;for(let N=0;N<G.length;N++)p(G[N],z,N)===!0&&(ne=!0);return ne}return p(G,K,b)}function p(R,V,D){if(V[D]===void 0)return typeof R=="number"||typeof R=="boolean"?V[D]=R:ArrayBuffer.isView(R)?V[D]=R.slice():V[D]=R.clone(),!0;{let K=V[D];if(typeof R=="number"||typeof R=="boolean"){if(K!==R)return V[D]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(K.equals(R)===!1)return K.copy(R),!0}}return!1}function m(R){let V=R.uniforms,D=0,K=16;for(let b=0,z=V.length;b<z;b++){let ne=Array.isArray(V[b])?V[b]:[V[b]];for(let N=0,L=ne.length;N<L;N++){let j=ne[N],ee=Array.isArray(j.value)?j.value:[j.value],ce=Array.isArray(V[b])||Array.isArray(j.value),F=D;for(let $=0,_e=ee.length;$<_e;$++){let fe=ee[$],ye=I(fe,ce),Oe=D%K,Re=Oe%ye.boundary,ze=Oe+Re;D+=Re,ze!==0&&K-ze<ye.storage&&(D+=K-ze),$===0&&(F=D),D+=ye.storage}let ae=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new ae((D-F)/Float32Array.BYTES_PER_ELEMENT),j.__offset=F}}let G=D%K;return G>0&&(D+=K-G),R.__size=D,R.__cache={},this}function I(R,V){let D={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(D.boundary=4,D.storage=4):R.isVector2?(D.boundary=8,D.storage=8):R.isVector3||R.isColor?(D.boundary=16,D.storage=12):R.isVector4?(D.boundary=16,D.storage=16):R.isMatrix3?(D.boundary=16,D.storage=48):R.isMatrix4?(D.boundary=16,D.storage=64):R.isTexture?gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(D.boundary=16,D.storage=R.byteLength):gt("WebGLRenderer: Unsupported uniform value type.",R),V===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function g(R){let V=R.target;V.removeEventListener("dispose",g),i.deleteBuffer(s[V.id]),delete s[V.id],delete r[V.id]}function x(){for(let R in s)i.deleteBuffer(s[R]);s={},r={}}return{bind:a,update:o,dispose:x}}var P1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function I1(){return oi===null&&(oi=new qt(P1,16,16,ki,Zn),oi.name="DFG_LUT",oi.minFilter=Tn,oi.magFilter=Tn,oi.wrapS=$n,oi.wrapT=$n,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var rn=class{constructor(e={}){let{canvas:t=$h(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Cn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let I=p,g=new Set([ro,so,io]),x=new Set([Cn,Yn,Us,Qi,to,no]),R=new Uint32Array(4),V=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},K=null,G=null,b=[],z=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,L=!1,j=null,ee=null,ce=null,F=null;this._outputColorSpace=Ut;let ae=0,$=0,_e=null,fe=-1,ye=null,Oe=new Wt,Re=new Wt,ze=null,xe=new Ke(0),pe=0,Ue=t.width,We=t.height,Le=1,Be=null,Je=null,Se=new Wt(0,0,Ue,We),De=new Wt(0,0,Ue,We),nt=!1,ge=new Ci,ve=new Ca,Pe=!1,Ie=!1,Ce=new xt,Ve=new se,ke=new Wt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function Ye(){return _e===null?Le:1}let te=n;function mt(B,me){return t.getContext(B,me)}let Xe,at,Fe,st,qe,Ze,q,S,oe,de,y,H,Y,E,M,A,k,u,v,P,_,C,Z;try{let B={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",U,!1),t.addEventListener("webglcontextrestored",ie,!1),t.addEventListener("webglcontextcreationerror",O,!1),te===null){let me="webgl2";if(te=mt(me,B),te===null)throw mt(me)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}J()}catch(B){throw t.removeEventListener("webglcontextlost",U,!1),t.removeEventListener("webglcontextrestored",ie,!1),t.removeEventListener("webglcontextcreationerror",O,!1),_t("WebGLRenderer: "+B.message),B}function J(){Xe=new V0(te),Xe.init(),_=new T1(te,Xe),at=new I0(te,Xe,e,_),Fe=new b1(te,Xe),at.reversedDepthBuffer&&f&&Fe.buffers.depth.setReversed(!0),ee=te.createFramebuffer(),ce=te.createFramebuffer(),F=te.createFramebuffer(),st=new X0(te),qe=new l1,Ze=new S1(te,Xe,Fe,qe,at,_,st),q=new G0(N),S=new Wd(te),C=new R0(te,S),oe=new H0(te,S,st,C),de=new Y0(te,oe,S,C,st),u=new q0(te,at,Ze),M=new L0(qe),y=new o1(N,q,Xe,at,C,M),H=new C1(N,qe),Y=new h1,E=new g1(Xe),k=new C0(N,q,Fe,de,m,l),A=new M1(N,de,at),Z=new R1(te,st,at,Fe),v=new P0(te,Xe,st),P=new W0(te,Xe,st),st.programs=y.programs,N.capabilities=at,N.extensions=Xe,N.properties=qe,N.renderLists=Y,N.shadowMap=A,N.state=Fe,N.info=st}I!==Cn&&(ne=new K0(I,t.width,t.height,o,s,r));let T=new wc(N,te);this.xr=T,this.getContext=function(){return te},this.getContextAttributes=function(){return te.getContextAttributes()},this.forceContextLoss=function(){let B=Xe.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=Xe.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(B){B===void 0||B===Le||(Le=B,this.setSize(Ue,We,!1))},this.getSize=function(B){return B.set(Ue,We)},this.setSize=function(B,me,Ae=!0){if(T.isPresenting){gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=B,We=me,t.width=Math.floor(B*Le),t.height=Math.floor(me*Le),Ae===!0&&(t.style.width=B+"px",t.style.height=me+"px"),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,B,me)},this.getDrawingBufferSize=function(B){return B.set(Ue*Le,We*Le).floor()},this.setDrawingBufferSize=function(B,me,Ae){Ue=B,We=me,Le=Ae,t.width=Math.floor(B*Ae),t.height=Math.floor(me*Ae),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,B,me)},this.setEffects=function(B){if(I===Cn){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let me=0;me<B.length;me++)if(B[me].isOutputPass===!0){gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}ne.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(Oe)},this.getViewport=function(B){return B.copy(Se)},this.setViewport=function(B,me,Ae,Me){B.isVector4?Se.set(B.x,B.y,B.z,B.w):Se.set(B,me,Ae,Me),Fe.viewport(Oe.copy(Se).multiplyScalar(Ye()).round())},this.getScissor=function(B){return B.copy(De)},this.setScissor=function(B,me,Ae,Me){B.isVector4?De.set(B.x,B.y,B.z,B.w):De.set(B,me,Ae,Me),Fe.scissor(Re.copy(De).multiplyScalar(Ye()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(B){Fe.setScissorTest(nt=B)},this.setOpaqueSort=function(B){Be=B},this.setTransparentSort=function(B){Je=B},this.getClearColor=function(B){return B.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(B=!0,me=!0,Ae=!0){let Me=0;if(B){let be=!1;if(_e!==null){let je=_e.texture.format;be=g.has(je)}if(be){let je=_e.texture.type,lt=x.has(je),$e=k.getClearColor(),rt=k.getClearAlpha(),pt=$e.r,yt=$e.g,At=$e.b;lt?(R[0]=pt,R[1]=yt,R[2]=At,R[3]=rt,te.clearBufferuiv(te.COLOR,0,R)):(V[0]=pt,V[1]=yt,V[2]=At,V[3]=rt,te.clearBufferiv(te.COLOR,0,V))}else Me|=te.COLOR_BUFFER_BIT}me&&(Me|=te.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ae&&(Me|=te.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Me!==0&&te.clear(Me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),j=B},this.dispose=function(){t.removeEventListener("webglcontextlost",U,!1),t.removeEventListener("webglcontextrestored",ie,!1),t.removeEventListener("webglcontextcreationerror",O,!1),ne!==null&&ne.dispose(),k.dispose(),Y.dispose(),E.dispose(),Ze.dispose(),qe.dispose(),q.dispose(),de.dispose(),oe.dispose(),C.dispose(),Z.dispose(),y.dispose(),T.dispose(),T.removeEventListener("sessionstart",Q),T.removeEventListener("sessionend",le),Te.stop()};function U(B){B.preventDefault(),oc("WebGLRenderer: Context Lost."),L=!0}function ie(){oc("WebGLRenderer: Context Restored."),L=!1;let B=st.autoReset,me=A.enabled,Ae=A.autoUpdate,Me=A.needsUpdate,be=A.type;J(),st.autoReset=B,A.enabled=me,A.autoUpdate=Ae,A.needsUpdate=Me,A.type=be}function O(B){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function ue(B){let me=B.target;me.removeEventListener("dispose",ue),re(me)}function re(B){he(B),qe.remove(B)}function he(B){let me=qe.get(B).programs;me!==void 0&&(me.forEach(function(Ae){y.releaseProgram(Ae)}),(B.isShaderMaterial||B.isNodeMaterial)&&y.releaseShaderCache(B))}this.renderBufferDirect=function(B,me,Ae,Me,be,je){me===null&&(me=et);let lt=be.isMesh&&be.matrixWorld.determinantAffine()<0,$e=uf(B,me,Ae,Me,be);Fe.setMaterial(Me,lt);let rt=Ae.index,pt=1;if(Me.wireframe===!0){if(rt=oe.getWireframeAttribute(Ae),rt===void 0)return;pt=2}let yt=Ae.drawRange,At=Ae.attributes.position,ut=yt.start*pt,wt=(yt.start+yt.count)*pt;je!==null&&(ut=Math.max(ut,je.start*pt),wt=Math.min(wt,(je.start+je.count)*pt)),rt!==null?(ut=Math.max(ut,0),wt=Math.min(wt,rt.count)):At!=null&&(ut=Math.max(ut,0),wt=Math.min(wt,At.count));let sn=wt-ut;if(sn<0||sn===1/0)return;C.setup(be,Me,$e,Ae,rt);let Xt,Ht=v;if(rt!==null&&(Xt=S.get(rt),Ht=P,Ht.setIndex(Xt)),be.isMesh)Me.wireframe===!0?(Fe.setLineWidth(Me.wireframeLinewidth*Ye()),Ht.setMode(te.LINES)):Ht.setMode(te.TRIANGLES);else if(be.isLine){let _n=Me.linewidth;_n===void 0&&(_n=1),Fe.setLineWidth(_n*Ye()),be.isLineSegments?Ht.setMode(te.LINES):be.isLineLoop?Ht.setMode(te.LINE_LOOP):Ht.setMode(te.LINE_STRIP)}else be.isPoints?Ht.setMode(te.POINTS):be.isSprite&&Ht.setMode(te.TRIANGLES);if(be.isBatchedMesh)if(Xe.get("WEBGL_multi_draw"))Ht.renderMultiDraw(be._multiDrawStarts,be._multiDrawCounts,be._multiDrawCount);else{let _n=be._multiDrawStarts,ct=be._multiDrawCounts,bn=be._multiDrawCount,Nt=rt?S.get(rt).bytesPerElement:1,zi=qe.get(Me).currentProgram.getUniforms();for(let xn=0;xn<bn;xn++)zi.setValue(te,"_gl_DrawID",xn),Ht.render(_n[xn]/Nt,ct[xn])}else if(be.isInstancedMesh)Ht.renderInstances(ut,sn,be.count);else if(Ae.isInstancedBufferGeometry){let _n=Ae._maxInstanceCount!==void 0?Ae._maxInstanceCount:1/0,ct=Math.min(Ae.instanceCount,_n);Ht.renderInstances(ut,sn,ct)}else Ht.render(ut,sn)};function X(B,me,Ae,Me){j!==null&&B.isNodeMaterial&&j.setObject(Me,B),Pe===!0&&M.setState(B,Ae,!1),B.transparent===!0&&B.side===Yt&&B.forceSinglePass===!1?(B.side=Rt,B.needsUpdate=!0,Pt(B,me,Me),B.side=Oi,B.needsUpdate=!0,Pt(B,me,Me),B.side=Yt):Pt(B,me,Me)}this.compile=function(B,me,Ae=null){Ae===null&&(Ae=B),j!==null&&j.renderStart(B,me,Ae),G=E.get(Ae),G.init(me),z.push(G),Ae.traverseVisible(function(be){be.isLight&&be.layers.test(me.layers)&&(G.pushLight(be),be.castShadow&&G.pushShadow(be))}),B!==Ae&&B.traverseVisible(function(be){be.isLight&&be.layers.test(me.layers)&&(G.pushLight(be),be.castShadow&&G.pushShadow(be))}),G.setupLights(),j!==null&&j.updateLights(G.state.lightsArray),Ie=this.localClippingEnabled,Pe=M.init(this.clippingPlanes,Ie),Pe===!0&&M.setGlobalState(this.clippingPlanes,me),j!==null&&A.render(G.state.shadowsArray,Ae,me);let Me=new Set;return B.traverse(function(be){if(!(be.isMesh||be.isPoints||be.isLine||be.isSprite))return;let je=be.material;if(je)if(Array.isArray(je))for(let lt=0;lt<je.length;lt++){let $e=je[lt];X($e,Ae,me,be),Me.add($e)}else X(je,Ae,me,be),Me.add(je)}),G=z.pop(),j!==null&&j.renderEnd(),Me},this.compileAsync=function(B,me,Ae=null){let Me=this.compile(B,me,Ae);return new Promise(be=>{function je(){if(Me.forEach(function(lt){let rt=qe.get(lt).currentProgram;(rt===void 0||rt.isReady())&&Me.delete(lt)}),Me.size===0){be(B);return}setTimeout(je,10)}Xe.get("KHR_parallel_shader_compile")!==null?je():setTimeout(je,10)})};let w=null;function W(B){w&&w(B)}function Q(){Te.stop()}function le(){Te.start()}let Te=new Du;Te.setAnimationLoop(W),typeof self<"u"&&Te.setContext(self),this.setAnimationLoop=function(B){w=B,T.setAnimationLoop(B),B===null?Te.stop():Te.start()},T.addEventListener("sessionstart",Q),T.addEventListener("sessionend",le),this.render=function(B,me){if(me!==void 0&&me.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;j!==null&&j.renderStart(B,me);let Ae=T.enabled===!0&&T.isPresenting===!0,Me=ne!==null&&(_e===null||Ae)&&ne.begin(N,_e);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),me.parent===null&&me.matrixWorldAutoUpdate===!0&&me.updateMatrixWorld(),T.enabled===!0&&T.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(T.cameraAutoUpdate===!0&&T.updateCamera(me),me=T.getCamera()),B.isScene===!0&&B.onBeforeRender(N,B,me,_e),G=E.get(B,z.length),G.init(me),G.state.textureUnits=Ze.getTextureUnits(),z.push(G),Ce.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),me.isArrayCamera?ve.setFromArrayCamera(me):ge.setFromProjectionMatrix(Ce,Bn,me.reversedDepth),Ie=this.localClippingEnabled,Pe=M.init(this.clippingPlanes,Ie),K=Y.get(B,b.length),K.init(),b.push(K),this.info.render.frame++,T.enabled===!0&&T.isPresenting===!0){let lt=N.xr.getDepthSensingMesh();lt!==null&&Ne(lt,me,-1/0,N.sortObjects)}Ne(B,me,0,N.sortObjects),K.finish(),j!==null&&j.updateLights(G.state.lightsArray),N.sortObjects===!0&&K.sort(Be,Je),Qe=T.enabled===!1||T.isPresenting===!1||T.hasDepthSensing()===!1,Qe&&k.addToRenderList(K,B),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&M.beginShadows();let be=G.state.shadowsArray;if(A.render(be,B,me),Pe===!0&&M.endShadows(),(Me&&ne.hasRenderPass())===!1){let lt=K.opaque,$e=K.transmissive;if(G.setupLights(),me.isArrayCamera){let rt=me.cameras;if($e.length>0)for(let pt=0,yt=rt.length;pt<yt;pt++){let At=rt[pt];we(lt,$e,B,At)}Qe&&k.render(B);for(let pt=0,yt=rt.length;pt<yt;pt++){let At=rt[pt];Ee(K,B,At,At.viewport)}}else $e.length>0&&we(lt,$e,B,me),Qe&&k.render(B),Ee(K,B,me)}_e!==null&&$===0&&(Ze.updateMultisampleRenderTarget(_e),Ze.updateRenderTargetMipmap(_e)),Me&&ne.end(N),B.isScene===!0&&B.onAfterRender(N,B,me),C.resetDefaultState(),fe=-1,ye=null,z.pop(),z.length>0?(G=z[z.length-1],Ze.setTextureUnits(G.state.textureUnits),Pe===!0&&M.setGlobalState(N.clippingPlanes,G.state.camera)):G=null,b.pop(),b.length>0?K=b[b.length-1]:K=null,j!==null&&j.renderEnd()};function Ne(B,me,Ae,Me){if(B.visible===!1)return;if(B.layers.test(me.layers)){if(B.isGroup)Ae=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(me);else if(B.isLight)G.pushLight(B),B.castShadow&&G.pushShadow(B);else if(B.isSprite){let lt=me.isArrayCamera?ve:ge;if(!B.frustumCulled||B.intersectsFrustum(lt)){Me&&ke.setFromMatrixPosition(B.matrixWorld).applyMatrix4(Ce);let $e=de.update(B),rt=B.material;rt.visible&&K.push(B,$e,rt,Ae,ke.z,null,me)}}else if(B.isMesh||B.isLine||B.isPoints){let lt=me.isArrayCamera?ve:ge;if(!B.frustumCulled||B.intersectsFrustum(lt)){let $e=de.update(B),rt=B.material;if(Me&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),ke.copy(B.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),ke.copy($e.boundingSphere.center)),ke.applyMatrix4(B.matrixWorld).applyMatrix4(Ce)),Array.isArray(rt)){let pt=$e.groups;for(let yt=0,At=pt.length;yt<At;yt++){let ut=pt[yt],wt=rt[ut.materialIndex];wt&&wt.visible&&K.push(B,$e,wt,Ae,ke.z,ut,me)}}else rt.visible&&K.push(B,$e,rt,Ae,ke.z,null,me)}}}let je=B.children;for(let lt=0,$e=je.length;lt<$e;lt++)Ne(je[lt],me,Ae,Me)}function Ee(B,me,Ae,Me){let{opaque:be,transmissive:je,transparent:lt}=B;G.setupLightsView(Ae),Pe===!0&&M.setGlobalState(N.clippingPlanes,Ae),Me&&Fe.viewport(Oe.copy(Me)),be.length>0&&Ge(be,me,Ae),je.length>0&&Ge(je,me,Ae),lt.length>0&&Ge(lt,me,Ae),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function we(B,me,Ae,Me){if((Ae.isScene===!0?Ae.overrideMaterial:null)!==null)return;if(G.state.transmissionRenderTarget[Me.id]===void 0){let ut=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");G.state.transmissionRenderTarget[Me.id]=new Dn(1,1,{generateMipmaps:!0,type:ut?Zn:Cn,minFilter:$i,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let je=G.state.transmissionRenderTarget[Me.id],lt=Me.viewport||Oe;je.setSize(lt.z*N.transmissionResolutionScale,lt.w*N.transmissionResolutionScale);let $e=N.getRenderTarget(),rt=N.getActiveCubeFace(),pt=N.getActiveMipmapLevel();N.setRenderTarget(je),N.getClearColor(xe),pe=N.getClearAlpha(),pe<1&&N.setClearColor(16777215,.5),N.clear(),Qe&&k.render(Ae);let yt=N.toneMapping;N.toneMapping=ri;let At=Me.viewport;if(Me.viewport!==void 0&&(Me.viewport=void 0),G.setupLightsView(Me),Pe===!0&&M.setGlobalState(N.clippingPlanes,Me),Ge(B,Ae,Me),Ze.updateMultisampleRenderTarget(je),Ze.updateRenderTargetMipmap(je),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let wt=0,sn=me.length;wt<sn;wt++){let Xt=me[wt],{object:Ht,geometry:_n,material:ct,group:bn}=Xt;if(ct.side===Yt&&Ht.layers.test(Me.layers)){let Nt=ct.side;ct.side=Rt,ct.needsUpdate=!0,tt(Ht,Ae,Me,_n,ct,bn),ct.side=Nt,ct.needsUpdate=!0,ut=!0}}ut===!0&&(Ze.updateMultisampleRenderTarget(je),Ze.updateRenderTargetMipmap(je))}N.setRenderTarget($e,rt,pt),N.setClearColor(xe,pe),At!==void 0&&(Me.viewport=At),N.toneMapping=yt}function Ge(B,me,Ae){let Me=me.isScene===!0?me.overrideMaterial:null;for(let be=0,je=B.length;be<je;be++){let lt=B[be],{object:$e,geometry:rt,group:pt}=lt,yt=lt.material;yt.allowOverride===!0&&Me!==null&&(yt=Me),$e.layers.test(Ae.layers)&&tt($e,me,Ae,rt,yt,pt)}}function tt(B,me,Ae,Me,be,je){j!==null&&be.isNodeMaterial&&j.setObject(B,be),B.onBeforeRender(N,me,Ae,Me,be,je),B.modelViewMatrix.multiplyMatrices(Ae.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),be.onBeforeRender(N,me,Ae,Me,B,je),be.transparent===!0&&be.side===Yt&&be.forceSinglePass===!1?(be.side=Rt,be.needsUpdate=!0,N.renderBufferDirect(Ae,me,Me,be,B,je),be.side=Oi,be.needsUpdate=!0,N.renderBufferDirect(Ae,me,Me,be,B,je),be.side=Yt):N.renderBufferDirect(Ae,me,Me,be,B,je),B.onAfterRender(N,me,Ae,Me,be,je)}function ft(B){let me=0;for(let Ae of B)Ae.texture!==null&&me++;return me}function Pt(B,me,Ae){me.isScene!==!0&&(me=et);let Me=qe.get(B),be=G.state.lights,je=G.state.shadowsArray,lt=be.state.version,$e=y.getParameters(B,be.state,je,me,Ae,G.state.lightProbeGridArray),rt=y.getProgramCacheKey($e),pt=Me.programs;Me.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?me.environment:null,Me.fog=me.fog;let yt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;Me.envMap=q.get(B.envMap||Me.environment,yt),Me.envMapRotation=Me.environment!==null&&B.envMap===null?me.environmentRotation:B.envMapRotation,pt===void 0&&(B.addEventListener("dispose",ue),pt=new Map,Me.programs=pt,Me.programVariants=new Map);let At=pt.get(rt);if(At!==void 0){if(Me.currentProgram===At&&Me.lightsStateVersion===lt)return Rc(B,$e),At}else $e.uniforms=y.getUniforms(B),j!==null&&B.isNodeMaterial&&j.build(B,Ae,$e),B.onBeforeCompile($e,N),At=y.acquireProgram($e,rt),pt.set(rt,At),Me.uniforms=$e.uniforms;let ut=Me.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(ut.clippingPlanes=M.uniform),Rc(B,$e),Me.needsLights=df(B),Me.lightsStateVersion=lt,Me.needsLights&&(ut.ambientLightColor.value=be.state.ambient,ut.sunLights.value=be.state.sun,ut.sunLightShadows.value=be.state.sunShadow,ut.directionalLights.value=be.state.directional,ut.directionalLightShadows.value=be.state.directionalShadow,ut.spotLights.value=be.state.spot,ut.spotLightShadows.value=be.state.spotShadow,ut.rectAreaLights.value=be.state.rectArea,ut.ltc_1.value=be.state.rectAreaLTC1,ut.ltc_2.value=be.state.rectAreaLTC2,ut.pointLights.value=be.state.point,ut.pointLightShadows.value=be.state.pointShadow,ut.hemisphereLights.value=be.state.hemi,ut.sunShadowMatrix.value=be.state.sunShadowMatrix,ut.sunShadowCascade.value=be.state.sunShadowCascade,ut.directionalShadowMatrix.value=be.state.directionalShadowMatrix,ut.spotLightMatrix.value=be.state.spotLightMatrix,ut.spotLightMap.value=be.state.spotLightMap,ut.pointShadowMatrix.value=be.state.pointShadowMatrix),Me.numLightProbeGrids=ft(G.state.lightProbeGridArray),Me.currentProgram=At,Me.uniformsList=null,At}function cn(B,me,Ae,Me,be){let je=qe.get(B),lt=je.currentProgram.id+","+Me+","+be,$e=je.programVariants.get(lt);return $e===void 0?($e=Pt(B,me,Ae),je.programVariants.set(lt,$e)):(je.currentProgram=$e,je.uniformsList=null,je.outputColorSpace=Me,je.toneMapping=be),$e}function ns(B){if(B.uniformsList===null){let me=B.currentProgram.getUniforms();B.uniformsList=Fs.seqWithValue(me.seq,B.uniforms)}return B.uniformsList}function Rc(B,me){let Ae=qe.get(B);Ae.outputColorSpace=me.outputColorSpace,Ae.batching=me.batching,Ae.batchingColor=me.batchingColor,Ae.instancing=me.instancing,Ae.instancingColor=me.instancingColor,Ae.instancingMorph=me.instancingMorph,Ae.skinning=me.skinning,Ae.morphTargets=me.morphTargets,Ae.morphNormals=me.morphNormals,Ae.morphColors=me.morphColors,Ae.morphTargetsCount=me.morphTargetsCount,Ae.numClippingPlanes=me.numClippingPlanes,Ae.numIntersection=me.numClipIntersection,Ae.vertexAlphas=me.vertexAlphas,Ae.vertexTangents=me.vertexTangents,Ae.toneMapping=me.toneMapping}function uf(B,me,Ae,Me,be){me.isScene!==!0&&(me=et),Ze.resetTextureUnits();let je=me.fog,lt=Me.isMeshStandardMaterial||Me.isMeshLambertMaterial||Me.isMeshPhongMaterial?me.environment:null,$e=_e===null?N.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Ct.workingColorSpace,rt=Me.isMeshStandardMaterial||Me.isMeshLambertMaterial&&!Me.envMap||Me.isMeshPhongMaterial&&!Me.envMap,pt=q.get(Me.envMap||lt,rt),yt=Me.vertexColors===!0&&!!Ae.attributes.color&&Ae.attributes.color.itemSize===4,At=!!Ae.attributes.tangent&&(!!Me.normalMap||Me.anisotropy>0),ut=!!Ae.morphAttributes.position,wt=!!Ae.morphAttributes.normal,sn=!!Ae.morphAttributes.color,Xt=ri;Me.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Xt=N.toneMapping);let Ht=Ae.morphAttributes.position||Ae.morphAttributes.normal||Ae.morphAttributes.color,_n=Ht!==void 0?Ht.length:0,ct=qe.get(Me),bn=G.state.lights;if(Pe===!0&&(Ie===!0||B!==ye)){let Zt=B===ye&&Me.id===fe;M.setState(Me,B,Zt)}let Nt=!1,zi=!1;Me.version===ct.__version?ct.needsLights&&ct.lightsStateVersion!==bn.state.version||be.isBatchedMesh&&ct.batching===!1||!be.isBatchedMesh&&ct.batching===!0||be.isBatchedMesh&&ct.batchingColor===!0&&be._colorsTexture===null||be.isBatchedMesh&&ct.batchingColor===!1&&be._colorsTexture!==null||be.isInstancedMesh&&ct.instancing===!1||!be.isInstancedMesh&&ct.instancing===!0||be.isSkinnedMesh&&ct.skinning===!1||!be.isSkinnedMesh&&ct.skinning===!0||be.isInstancedMesh&&ct.instancingColor===!0&&be.instanceColor===null||be.isInstancedMesh&&ct.instancingColor===!1&&be.instanceColor!==null||be.isInstancedMesh&&ct.instancingMorph===!0&&be.morphTexture===null||be.isInstancedMesh&&ct.instancingMorph===!1&&be.morphTexture!==null||ct.envMap!==pt||Me.fog===!0&&ct.fog!==je||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==M.numPlanes||ct.numIntersection!==M.numIntersection)||ct.vertexAlphas!==yt||ct.vertexTangents!==At||ct.morphTargets!==ut||ct.morphNormals!==wt||ct.morphColors!==sn||ct.morphTargetsCount!==_n||ct.numLightProbeGrids!==ft(G.state.lightProbeGridArray)?Nt=!0:(ct.outputColorSpace!==$e||ct.toneMapping!==Xt)&&(zi=!0):(Nt=!0,ct.__version=Me.version);let xn=ct.currentProgram;(Nt===!0||zi===!0)&&(xn=zi===!0?cn(Me,me,be,$e,Xt):Pt(Me,me,be),j&&Me.isNodeMaterial&&j.onUpdateProgram(Me,xn,ct));let Dr=!1,bi=!1,Gi=!1,It=xn.getUniforms(),pn=ct.uniforms;if(Fe.useProgram(xn.program)&&(Dr=!0,bi=!0,Gi=!0),Me.id!==fe&&(fe=Me.id,bi=!0),Dr||ye!==B){Fe.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),It.setValue(te,"projectionMatrix",B.projectionMatrix),It.setValue(te,"viewMatrix",B.matrixWorldInverse);let hn=It.map.cameraPosition;hn!==void 0&&hn.setValue(te,Ve.setFromMatrixPosition(B.matrixWorld)),at.logarithmicDepthBuffer&&It.setValue(te,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(Me.isMeshPhongMaterial||Me.isMeshToonMaterial||Me.isMeshLambertMaterial||Me.isMeshBasicMaterial||Me.isMeshStandardMaterial||Me.isShaderMaterial)&&It.setValue(te,"isOrthographic",B.isOrthographicCamera===!0),ye!==B&&(ye=B,bi=!0,Gi=!0)}if(ct.needsLights&&(bn.state.sunShadowMap.length>0&&It.setValue(te,"sunShadowMap",bn.state.sunShadowMap,Ze),bn.state.directionalShadowMap.length>0&&It.setValue(te,"directionalShadowMap",bn.state.directionalShadowMap,Ze),bn.state.spotShadowMap.length>0&&It.setValue(te,"spotShadowMap",bn.state.spotShadowMap,Ze),bn.state.pointShadowMap.length>0&&It.setValue(te,"pointShadowMap",bn.state.pointShadowMap,Ze)),be.isSkinnedMesh){It.setOptional(te,be,"bindMatrix"),It.setOptional(te,be,"bindMatrixInverse");let Zt=be.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),It.setValue(te,"boneTexture",Zt.boneTexture,Ze))}be.isBatchedMesh&&(It.setOptional(te,be,"batchingTexture"),It.setValue(te,"batchingTexture",be._matricesTexture,Ze),It.setOptional(te,be,"batchingIdTexture"),It.setValue(te,"batchingIdTexture",be._indirectTexture,Ze),It.setOptional(te,be,"batchingColorTexture"),be._colorsTexture!==null&&It.setValue(te,"batchingColorTexture",be._colorsTexture,Ze));let zn=Ae.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&u.update(be,Ae,xn),(bi||ct.receiveShadow!==be.receiveShadow)&&(ct.receiveShadow=be.receiveShadow,It.setValue(te,"receiveShadow",be.receiveShadow)),(Me.isMeshStandardMaterial||Me.isMeshLambertMaterial||Me.isMeshPhongMaterial)&&Me.envMap===null&&me.environment!==null&&(pn.envMapIntensity.value=me.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=I1()),bi){if(It.setValue(te,"toneMappingExposure",N.toneMappingExposure),ct.needsLights&&ff(pn,Gi),je&&Me.fog===!0&&H.refreshFogUniforms(pn,je),H.refreshMaterialUniforms(pn,Me,Le,We,G.state.transmissionRenderTarget[B.id]),ct.needsLights&&ct.numLightProbeGrids>0){let Zt=D,hn=0;for(let Kn of G.state.lightProbeGridArray)Kn.texture!==null&&(Zt.textures[hn]=Kn.texture,Zt.min[hn]=Kn.boundingBox.min,Zt.max[hn]=Kn.boundingBox.max,Zt.resolution[hn]=Kn.resolution,Zt.intensity[hn]=Kn.intensity,hn++);for(let Kn in Zt)Zt[Kn].length=hn;pn.probesSH.value=Zt.textures,pn.probesMin.value=Zt.min,pn.probesMax.value=Zt.max,pn.probesResolution.value=Zt.resolution,pn.probesIntensity.value=Zt.intensity}Fs.upload(te,ns(ct),pn,Ze)}if(Me.isShaderMaterial&&Me.uniformsNeedUpdate===!0&&(Fs.upload(te,ns(ct),pn,Ze),Me.uniformsNeedUpdate=!1),Me.isSpriteMaterial&&It.setValue(te,"center",be.center),It.setValue(te,"modelViewMatrix",be.modelViewMatrix),It.setValue(te,"normalMatrix",be.normalMatrix),It.setValue(te,"modelMatrix",be.matrixWorld),Me.uniformsGroups!==void 0){let Zt=Me.uniformsGroups;for(let hn=0,Kn=Zt.length;hn<Kn;hn++){let Ic=Zt[hn];Z.update(Ic,xn),Z.bind(Ic,xn)}}return xn}function ff(B,me){B.ambientLightColor.needsUpdate=me,B.sunLights.needsUpdate=me,B.sunLightShadows.needsUpdate=me,B.directionalLights.needsUpdate=me,B.directionalLightShadows.needsUpdate=me,B.pointLights.needsUpdate=me,B.pointLightShadows.needsUpdate=me,B.spotLights.needsUpdate=me,B.spotLightShadows.needsUpdate=me,B.rectAreaLights.needsUpdate=me,B.hemisphereLights.needsUpdate=me}function df(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return _e},this.setRenderTargetTextures=function(B,me,Ae){let Me=qe.get(B);Me.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,Me.__autoAllocateDepthBuffer===!1&&(Me.__useRenderToTexture=!1),qe.get(B.texture).__webglTexture=me,qe.get(B.depthTexture).__webglTexture=Me.__autoAllocateDepthBuffer?void 0:Ae,Me.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,me){let Ae=qe.get(B);Ae.__webglFramebuffer=me,Ae.__useDefaultFramebuffer=me===void 0},this.setRenderTarget=function(B,me=0,Ae=0){_e=B,ae=me,$=Ae;let Me=null,be=!1,je=!1;if(B){let $e=qe.get(B);if($e.__useDefaultFramebuffer!==void 0){Fe.bindFramebuffer(te.FRAMEBUFFER,$e.__webglFramebuffer),Oe.copy(B.viewport),Re.copy(B.scissor),ze=B.scissorTest,Fe.viewport(Oe),Fe.scissor(Re),Fe.setScissorTest(ze),fe=-1;return}else if($e.__webglFramebuffer===void 0)Ze.setupRenderTarget(B);else if($e.__hasExternalTextures)Ze.rebindTextures(B,qe.get(B.texture).__webglTexture,qe.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let yt=B.depthTexture;if($e.__boundDepthTexture!==yt){if(yt!==null&&qe.has(yt)&&(B.width!==yt.image.width||B.height!==yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(B)}}let rt=B.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(je=!0);let pt=qe.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(pt[me])?Me=pt[me][Ae]:Me=pt[me],be=!0):B.samples>0&&Ze.useMultisampledRTT(B)===!1?Me=qe.get(B).__webglMultisampledFramebuffer:Array.isArray(pt)?Me=pt[Ae]:Me=pt,Oe.copy(B.viewport),Re.copy(B.scissor),ze=B.scissorTest}else Oe.copy(Se).multiplyScalar(Le).round(),Re.copy(De).multiplyScalar(Le).round(),ze=nt;if(Ae!==0&&(Me=ee),Fe.bindFramebuffer(te.FRAMEBUFFER,Me)&&Fe.drawBuffers(B,Me),Fe.viewport(Oe),Fe.scissor(Re),Fe.setScissorTest(ze),be){let $e=qe.get(B.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e.__webglTexture,Ae)}else if(je){let $e=me;for(let rt=0;rt<B.textures.length;rt++){let pt=qe.get(B.textures[rt]);te.framebufferTextureLayer(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0+rt,pt.__webglTexture,Ae,$e)}}else if(B!==null&&Ae!==0){let $e=qe.get(B.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,$e.__webglTexture,Ae)}fe=-1};function Pc(B){let me=qe.get(B);return(me.__readFormat!==B.format||me.__readType!==B.type)&&(me.__readFormat=B.format,me.__readType=B.type,me.__formatReadable=at.textureFormatReadable(B.format),me.__typeReadable=at.textureTypeReadable(B.type)),me}this.readRenderTargetPixels=function(B,me,Ae,Me,be,je,lt,$e=0){if(!(B&&B.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let rt=qe.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&lt!==void 0&&(rt=rt[lt]),Array.isArray(rt)&&(rt=rt[0]),rt){let pt=Fe.getBoundFramebuffer(te.READ_FRAMEBUFFER);Fe.bindFramebuffer(te.READ_FRAMEBUFFER,rt);try{let yt=B.textures[$e],At=yt.format,ut=yt.type;B.textures.length>1&&te.readBuffer(te.COLOR_ATTACHMENT0+$e);let wt=Pc(yt);if(wt.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}me>=0&&me<=B.width-Me&&Ae>=0&&Ae<=B.height-be&&te.readPixels(me,Ae,Me,be,_.convert(At),_.convert(ut),je)}finally{Fe.bindFramebuffer(te.READ_FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(B,me,Ae,Me,be,je,lt,$e=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let rt=qe.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&lt!==void 0&&(rt=rt[lt]),Array.isArray(rt)&&(rt=rt[0]),rt)if(me>=0&&me<=B.width-Me&&Ae>=0&&Ae<=B.height-be){let pt=Fe.getBoundFramebuffer(te.READ_FRAMEBUFFER);Fe.bindFramebuffer(te.READ_FRAMEBUFFER,rt);let yt=B.textures[$e],At=yt.format,ut=yt.type;B.textures.length>1&&te.readBuffer(te.COLOR_ATTACHMENT0+$e);let wt=Pc(yt);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=te.createBuffer();te.bindBuffer(te.PIXEL_PACK_BUFFER,sn),te.bufferData(te.PIXEL_PACK_BUFFER,je.byteLength,te.STREAM_READ),te.readPixels(me,Ae,Me,be,_.convert(At),_.convert(ut),0),te.bindBuffer(te.PIXEL_PACK_BUFFER,null),Fe.bindFramebuffer(te.READ_FRAMEBUFFER,pt);let Xt=te.fenceSync(te.SYNC_GPU_COMMANDS_COMPLETE,0);return te.flush(),await eu(te,Xt,4),te.bindBuffer(te.PIXEL_PACK_BUFFER,sn),te.getBufferSubData(te.PIXEL_PACK_BUFFER,0,je),te.bindBuffer(te.PIXEL_PACK_BUFFER,null),te.deleteBuffer(sn),te.deleteSync(Xt),je}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,me=null,Ae=0){let Me=Math.pow(2,-Ae),be=Math.floor(B.image.width*Me),je=Math.floor(B.image.height*Me),lt=me!==null?me.x:0,$e=me!==null?me.y:0;Ze.setTexture2D(B,0),Fe.activeTexture(te.TEXTURE0),te.copyTexSubImage2D(te.TEXTURE_2D,Ae,0,0,lt,$e,be,je),Fe.unbindTexture()},this.copyTextureToTexture=function(B,me,Ae=null,Me=null,be=0,je=0){let lt,$e,rt,pt,yt,At,ut,wt,sn,Xt=B.isCompressedTexture?B.mipmaps[je]:B.image;if(Ae!==null)lt=Ae.max.x-Ae.min.x,$e=Ae.max.y-Ae.min.y,rt=Ae.isBox3?Ae.max.z-Ae.min.z:1,pt=Ae.min.x,yt=Ae.min.y,At=Ae.isBox3?Ae.min.z:0;else{let It=Math.pow(2,-be);lt=Math.floor(B.width*It),$e=Math.floor(B.height*It),B.isDataArrayTexture?rt=Xt.depth:B.isData3DTexture?rt=Math.floor(Xt.depth*It):rt=1,pt=0,yt=0,At=0}Me!==null?(ut=Me.x,wt=Me.y,sn=Me.z):(ut=0,wt=0,sn=0);let Ht=_.convert(me.format),_n=_.convert(me.type),ct;me.isData3DTexture?(Ze.setTexture3D(me,0),ct=te.TEXTURE_3D):me.isDataArrayTexture||me.isCompressedArrayTexture?(Ze.setTexture2DArray(me,0),ct=te.TEXTURE_2D_ARRAY):(Ze.setTexture2D(me,0),ct=te.TEXTURE_2D),Fe.activeTexture(te.TEXTURE0),Fe.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,me.flipY),Fe.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,me.premultiplyAlpha),Fe.pixelStorei(te.UNPACK_ALIGNMENT,me.unpackAlignment);let bn=Fe.getParameter(te.UNPACK_ROW_LENGTH),Nt=Fe.getParameter(te.UNPACK_IMAGE_HEIGHT),zi=Fe.getParameter(te.UNPACK_SKIP_PIXELS),xn=Fe.getParameter(te.UNPACK_SKIP_ROWS),Dr=Fe.getParameter(te.UNPACK_SKIP_IMAGES);Fe.pixelStorei(te.UNPACK_ROW_LENGTH,Xt.width),Fe.pixelStorei(te.UNPACK_IMAGE_HEIGHT,Xt.height),Fe.pixelStorei(te.UNPACK_SKIP_PIXELS,pt),Fe.pixelStorei(te.UNPACK_SKIP_ROWS,yt),Fe.pixelStorei(te.UNPACK_SKIP_IMAGES,At);let bi=B.isDataArrayTexture||B.isData3DTexture,Gi=me.isDataArrayTexture||me.isData3DTexture;if(B.isDepthTexture){let It=qe.get(B),pn=qe.get(me),zn=qe.get(It.__renderTarget),Zt=qe.get(pn.__renderTarget);Fe.bindFramebuffer(te.READ_FRAMEBUFFER,zn.__webglFramebuffer),Fe.bindFramebuffer(te.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let hn=0;hn<rt;hn++)bi&&(te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,qe.get(B).__webglTexture,be,At+hn),te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,qe.get(me).__webglTexture,je,sn+hn)),te.blitFramebuffer(pt,yt,pt+lt,yt+$e,ut,wt,ut+lt,wt+$e,te.DEPTH_BUFFER_BIT,te.NEAREST);Fe.bindFramebuffer(te.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else if(be!==0||B.isRenderTargetTexture||qe.has(B)){let It=qe.get(B),pn=qe.get(me);Fe.bindFramebuffer(te.READ_FRAMEBUFFER,ce),Fe.bindFramebuffer(te.DRAW_FRAMEBUFFER,F);for(let zn=0;zn<rt;zn++)bi?te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,It.__webglTexture,be,At+zn):te.framebufferTexture2D(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,It.__webglTexture,be),Gi?te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,pn.__webglTexture,je,sn+zn):te.framebufferTexture2D(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,pn.__webglTexture,je),be!==0?te.blitFramebuffer(pt,yt,pt+lt,yt+$e,ut,wt,ut+lt,wt+$e,te.COLOR_BUFFER_BIT,te.NEAREST):Gi?te.copyTexSubImage3D(ct,je,ut,wt,sn+zn,pt,yt,lt,$e):te.copyTexSubImage2D(ct,je,ut,wt,pt,yt,lt,$e);Fe.bindFramebuffer(te.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else Gi?B.isDataTexture||B.isData3DTexture?te.texSubImage3D(ct,je,ut,wt,sn,lt,$e,rt,Ht,_n,Xt.data):me.isCompressedArrayTexture?te.compressedTexSubImage3D(ct,je,ut,wt,sn,Xt.width,Xt.height,rt,Ht,Xt.data):te.texSubImage3D(ct,je,ut,wt,sn,lt,$e,rt,Ht,_n,Xt):B.isDataTexture?te.texSubImage2D(te.TEXTURE_2D,je,ut,wt,lt,$e,Ht,_n,Xt.data):B.isCompressedTexture?te.compressedTexSubImage2D(te.TEXTURE_2D,je,ut,wt,Xt.width,Xt.height,Ht,Xt.data):te.texSubImage2D(te.TEXTURE_2D,je,ut,wt,lt,$e,Ht,_n,Xt);Fe.pixelStorei(te.UNPACK_ROW_LENGTH,bn),Fe.pixelStorei(te.UNPACK_IMAGE_HEIGHT,Nt),Fe.pixelStorei(te.UNPACK_SKIP_PIXELS,zi),Fe.pixelStorei(te.UNPACK_SKIP_ROWS,xn),Fe.pixelStorei(te.UNPACK_SKIP_IMAGES,Dr),je===0&&me.generateMipmaps===!0&&me.mipmapsAutoUpdate===!0&&te.generateMipmap(ct),Fe.unbindTexture()},this.initRenderTarget=function(B){qe.get(B).__webglFramebuffer===void 0&&Ze.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?Ze.setTextureCube(B,0):B.isData3DTexture?Ze.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?Ze.setTexture2DArray(B,0):Ze.setTexture2D(B,0),Fe.unbindTexture()},this.resetState=function(){ae=0,$=0,_e=null,Fe.reset(),C.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var Wu={type:"change"},Ac={type:"start"},qu={type:"end"},qo=new Ai,Xu=new Sn,L1=Math.cos(70*Bo.DEG2RAD),dn=new se,Rn=2*Math.PI,Ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ec=1e-6,Pn=class extends xr{constructor(e,t=null){super(e,t),this.state=Ot.NONE,this.target=new se,this.cursor=new se,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ui.ROTATE,MIDDLE:Ui.DOLLY,RIGHT:Ui.PAN},this.touches={ONE:Fi.ROTATE,TWO:Fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new se,this._lastQuaternion=new Ft,this._lastTargetPosition=new se,this._quat=new Ft().setFromUnitVectors(e.up,new se(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ls,this._sphericalDelta=new Ls,this._scale=1,this._panOffset=new se,this._rotateStart=new He,this._rotateEnd=new He,this._rotateDelta=new He,this._panStart=new He,this._panEnd=new He,this._panDelta=new He,this._dollyStart=new He,this._dollyEnd=new He,this._dollyDelta=new He,this._dollyDirection=new se,this._mouse=new He,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=N1.bind(this),this._onPointerDown=D1.bind(this),this._onPointerUp=U1.bind(this),this._onContextMenu=V1.bind(this),this._onMouseWheel=B1.bind(this),this._onKeyDown=k1.bind(this),this._onTouchStart=z1.bind(this),this._onTouchMove=G1.bind(this),this._onMouseDown=F1.bind(this),this._onMouseMove=O1.bind(this),this._interceptControlDown=H1.bind(this),this._interceptControlUp=W1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ot.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Wu),this.update(),this.state=Ot.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;dn.copy(t).sub(this.target),dn.applyQuaternion(this._quat),this._spherical.setFromVector3(dn),this.autoRotate&&this.state===Ot.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Rn:n>Math.PI&&(n-=Rn),s<-Math.PI?s+=Rn:s>Math.PI&&(s-=Rn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(dn.setFromSpherical(this._spherical),dn.applyQuaternion(this._quatInverse),t.copy(this.target).add(dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=dn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new se(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new se(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(qo.origin.copy(this.object.position),qo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qo.direction))<L1?this.object.lookAt(this.target):(Xu.setFromNormalAndCoplanarPoint(this.object.up,this.target),qo.intersectPlane(Xu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ec||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ec||this._lastTargetPosition.distanceToSquared(this.target)>Ec?(this.dispatchEvent(Wu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Rn/60*this.autoRotateSpeed*e:Rn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){dn.setFromMatrixColumn(t,0),dn.multiplyScalar(-e),this._panOffset.add(dn)}_panUp(e,t){this.screenSpacePanning===!0?dn.setFromMatrixColumn(t,1):(dn.setFromMatrixColumn(t,0),dn.crossVectors(this.object.up,dn)),dn.multiplyScalar(e),this._panOffset.add(dn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;dn.copy(s).sub(this.target);let r=dn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new He,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function D1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function N1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function U1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qu),this.state=Ot.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function F1(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ui.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ot.DOLLY;break;case Ui.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ot.ROTATE}break;case Ui.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ot.PAN}break;default:this.state=Ot.NONE}this.state!==Ot.NONE&&this.dispatchEvent(Ac)}function O1(i){switch(this.state){case Ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function B1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ot.NONE||(i.preventDefault(),this.dispatchEvent(Ac),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qu))}function k1(i){this.enabled!==!1&&this._handleKeyDown(i)}function z1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fi.ROTATE:if(this.enableRotate===!1){this.state=Ot.NONE;break}this._handleTouchStartRotate(i),this.state=Ot.TOUCH_ROTATE;break;case Fi.PAN:if(this.enablePan===!1){this.state=Ot.NONE;break}this._handleTouchStartPan(i),this.state=Ot.TOUCH_PAN;break;default:this.state=Ot.NONE}break;case 2:switch(this.touches.TWO){case Fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ot.TOUCH_DOLLY_PAN;break;case Fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ot.TOUCH_DOLLY_ROTATE;break;default:this.state=Ot.NONE}break;default:this.state=Ot.NONE}this.state!==Ot.NONE&&this.dispatchEvent(Ac)}function G1(i){switch(this._trackPointer(i),this.state){case Ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ot.NONE}}function V1(i){this.enabled!==!1&&i.preventDefault()}function H1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function W1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Yu="#15151B",Zu=new Ke("#4a4a5c"),X1=new Ke("#FFE45C");function Ku(i){let e=i.kanvas,t=i.bekas,n=i.kawasan,s=n.length,r=-1,a=!1,o=0,l=new rn({canvas:e,antialias:!0,powerPreference:"low-power"}),c=Math.min(window.devicePixelRatio||1,2),h=c,d=c;l.setPixelRatio(d);let f=new tn;f.background=new Ke(Yu);let p=new Lt(32,1,.1,400),m=new Pn(p,e);m.maxPolarAngle=1.35,m.minDistance=3,m.maxDistance=120,m.zoomToCursor=!0,f.add(new nn(16777215,5921408,2));let I=new Vt(16777215,1.9);I.position.set(-6,14,9),f.add(I);let g=new se,x=1/1e3,R=n.map(O=>{let ue=[];return O.d.split("M").slice(1).forEach(re=>{let he=re.match(/-?\d+(\.\d+)?/g).map(Number),X=he[0],w=he[1],W=[[X*x,w*x]];for(let Q=2;Q+1<he.length;Q+=2)X+=he[Q],w+=he[Q+1],W.push([X*x,w*x]);W.length>3&&ue.push(W)}),ue}),V=O=>{let ue=0;return O.forEach((re,he)=>{let X=O[(he+1)%O.length];ue+=re[0]*X[1]-X[0]*re[1]}),ue/2},D=n.map(O=>O.negeri==="12"||O.negeri==="13"||O.negeri==="15"),K=O=>{let ue=1e9,re=1e9,he=-1e9,X=-1e9;return R.forEach((w,W)=>{O(W)&&w.forEach(Q=>Q.forEach(le=>{ue=Math.min(ue,le[0]),re=Math.min(re,le[1]),he=Math.max(he,le[0]),X=Math.max(X,le[1])}))}),[ue,re,he,X]},G=K(O=>!D[O]),b=G,z=K(O=>D[O]),ne=[],N=[],L=[],j=[],ee=[],ce=[],F=[];R.forEach((O,ue)=>{let re=D[ue]?1:0;O.forEach(he=>{let X=V(he)>0?he.slice().reverse():he,w=X.map(le=>new He(le[0],le[1])),W=[];try{W=ei.triangulateShape(w,[])}catch{return}let Q=(le,Te,Ne,Ee,we,Ge)=>{ne.push(le,Te,Ne),N.push(Ee,we,Ge),L.push(ue),j.push(re)};W.forEach(le=>{let[Te,Ne,Ee]=le.map(we=>X[we]);(Ne[0]-Te[0])*(Ee[1]-Te[1])-(Ee[0]-Te[0])*(Ne[1]-Te[1])>0&&([Ne,Ee]=[Ee,Ne]),[Te,Ne,Ee].forEach(we=>Q(we[0],1,we[1],0,1,0))}),X.forEach((le,Te)=>{let Ne=X[(Te+1)%X.length],Ee=Ne[0]-le[0],we=Ne[1]-le[1],Ge=Math.hypot(Ee,we)||1,tt=we/Ge,ft=-Ee/Ge;[[le,0],[le,1],[Ne,1],[le,0],[Ne,1],[Ne,0]].forEach(([Pt,cn])=>Q(Pt[0],cn,Pt[1],-tt*-1,0,-ft*-1)),ee.push(le[0],1,le[1],Ne[0],1,Ne[1]),ce.push(ue,ue),F.push(re,re)})})});let ae=new qt(new Float32Array(s*2*4),s,2,Fn,gn),$=ae.image.data,_e={value:new He},fe={value:1},ye={value:0},Oe={value:-1},Re=`attribute float kw;attribute float bor;uniform sampler2D tD;uniform vec2 uB;uniform float uS;uniform float uR;uniform float uA;varying vec3 vW;
`;function ze(O,ue){return O.onBeforeCompile=re=>{re.uniforms.tD={value:ae},re.uniforms.uB=_e,re.uniforms.uS=fe,re.uniforms.uR=ye,re.uniforms.uA=Oe,re.vertexShader=Re+re.vertexShader.replace("#include <begin_vertex>",`vec4 a_=texelFetch(tD,ivec2(int(kw+.5),0),0);vec4 b_=texelFetch(tD,ivec2(int(kw+.5),1),0);float lain=uR*step(.5,abs(kw-uA));vW=mix(mix(a_.rgb,vec3(1.),b_.r),vec3(.045,.045,.065),lain*.62);float hh=mix(a_.a,.1,lain);float sk=mix(uS,1.,bor);vec3 transformed=vec3(position.x*sk+uB.x*bor,position.y*hh${ue?"+.006":""},position.z*sk+uB.y*bor);`),ue||(re.fragmentShader=`varying vec3 vW;
`+re.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb=vW;"))},O}let xe=(O,ue)=>new Dt(O,ue),pe=new qt(new Uint8Array([110,190,255]),3,1,$t);pe.needsUpdate=!0;let Ue=new ln;Ue.setAttribute("position",xe(ne,3)),Ue.setAttribute("normal",xe(N,3)),Ue.setAttribute("kw",xe(L,1)),Ue.setAttribute("bor",xe(j,1));let We=new ln;We.setAttribute("position",xe(ee,3)),We.setAttribute("kw",xe(ce,1)),We.setAttribute("bor",xe(F,1));let Le=new ht(Ue,ze(new Jt({gradientMap:pe,side:Yt}))),Be=new Yi(We,ze(new Ri({color:Yu}),1));Le.frustumCulled=Be.frustumCulled=!1,f.add(Le,Be);let Je=R.map(O=>{let ue=0,re=[0,0];return O.forEach(he=>ei.triangulateShape(he.map(X=>new He(X[0],X[1])),[]).forEach(X=>{let w=X.map(Q=>he[Q]),W=Math.abs(V(w));W>ue&&(ue=W,re=[(w[0][0]+w[1][0]+w[2][0])/3,(w[0][1]+w[1][1]+w[2][1])/3])})),re}),Se=O=>D[O]?[Je[O][0]+_e.value.x,Je[O][1]+_e.value.y]:[Je[O][0]*fe.value,Je[O][1]*fe.value],De=new ht(new Et(.018,.018,.6,8),new dt({color:"#FFE45C"}));De.visible=!1,f.add(De);let nt=.09,ge=new Float32Array(s).fill(nt),ve=new Float32Array(s).fill(nt),Pe=new Float32Array(s),Ie=n.map(()=>Zu.clone()),Ce=[],Ve=!1,ke=0,et=0,Qe=[],Ye=null,te=1,mt="semua",Xe=0,at={fps:0},Fe=O=>nt+.06+Math.max(0,Math.min(1,O))*.5,st=matchMedia("(prefers-reduced-motion: reduce)").matches;function qe(){for(let O=0;O<s;O++){let ue=O*4,re=Ie[O];$[ue]=re.r,$[ue+1]=re.g,$[ue+2]=re.b,$[ue+3]=ge[O],$[(s+O)*4]=Pe[O]}if(ae.needsUpdate=!0,r>=0){let O=Se(r);De.position.set(O[0],ge[r]+.3,O[1])}}function Ze(){!Ve&&!a&&(Ve=!0,requestAnimationFrame(q))}function q(O){if(Ve=!1,a)return;let ue=O-ke,re=Math.min(120,ue||16);if(ke=O,ue>0&&ue<250){if(Qe.push(ue),Qe.length>=24){let le=1e3*Qe.length/Qe.reduce((Te,Ne)=>Te+Ne,0);if(Qe=[],at.fps=Math.round(le),le<45&&h>1)h=Math.max(1,h-.25);else if(le<12&&h<=1){if(++o===2&&i.perlahan&&(i.perlahan(Math.round(le)),a))return}else o=0}}else Qe=[];let he=Ce;if(Ce=[],Ce=he.filter(le=>le(O,re)!==!0).concat(Ce),a)return;let w=!1,W=1-Math.pow(.004,re/600),Q=Math.pow(.02,re/600);for(let le=0;le<s;le++){let Te=ve[le]-ge[le];Math.abs(Te)>.001?(ge[le]+=Te*W,w=!0):ge[le]=ve[le],Pe[le]>.01?(Pe[le]*=Q,w=!0):Pe[le]=0}qe(),d!==h&&(d=h,l.setPixelRatio(d)),l.render(f,p),S(),clearTimeout(et),Ce.length||w?Ze():h<c&&(et=setTimeout(()=>{!Ve&&!a&&(d=c,l.setPixelRatio(d),l.render(f,p))},300))}function S(){let O=i.label;if(r<0){O.hidden=!0;return}let ue=Se(r);g.set(ue[0],ge[r]+.62,ue[1]).project(p),O.hidden=g.z>1||Math.abs(g.x)>1||Math.abs(g.y)>1,O.style.transform=`translate(${(g.x+1)/2*t.clientWidth}px,${(1-g.y)/2*t.clientHeight}px) translate(-50%,-100%)`}m.addEventListener("change",Ze);let oe=!0;function de(){let O=t.getBoundingClientRect();oe=O.width/O.height<1.15,fe.value=oe?1.35:1;let ue=fe.value;_e.value.set(oe?G[0]*ue-.2-z[0]:G[2]+.5-z[0],oe?G[3]*ue-.75-z[1]:(G[1]+G[3])/2-(z[1]+z[3])/2+.6)}function y(O){let ue=_e.value,re=b.map(X=>X*fe.value),he=[z[0]+ue.x,z[1]+ue.y,z[2]+ue.x,z[3]+ue.y];if(O==="sem")return re;if(O==="bor")return he;if(O==="anda"){let X=Se(r),w=.62*fe.value;return[X[0]-w,X[1]-w,X[0]+w,X[1]+w]}return[Math.min(re[0],he[0]),Math.min(re[1],he[1]),Math.max(re[2],he[2]),Math.max(re[3],he[3])]}function H(O,ue){let[re,he,X,w]=y(O),W=new se((re+X)/2,0,(he+w)/2),Q=O==="anda"?.95:oe?.98:.86,le=new se(Math.sin(ue||0)*Math.cos(Q),Math.sin(Q),Math.cos(ue||0)*Math.cos(Q)),Te=p.clone(),Ne=1,Ee=150,we=oe?.97:.93;for(let Ge=0;Ge<26;Ge++){let tt=(Ne+Ee)/2;Te.position.copy(W).addScaledVector(le,tt),Te.lookAt(W),Te.updateMatrixWorld();let ft=!0;[[re,he],[X,he],[re,w],[X,w]].forEach(([Pt,cn])=>[0,.5].forEach(ns=>{g.set(Pt,ns,cn).project(Te),(g.z>1||Math.abs(g.x)>we||g.y>.8||g.y<-we)&&(ft=!1)})),ft?Ee=tt:Ne=tt}return[W.clone().addScaledVector(le,Ee),W]}let Y=0;function E(O,ue,re){O==="anda"&&r<0&&(O="semua"),O!=="anda"&&(mt=O),i.pandang&&i.pandang(O);let he=++Y,X=ye.value,w=O==="anda"?1:0,[W,Q]=H(O),le=p.position.clone(),Te=m.target.clone();m.enabled=!1;let Ne=Ge=>{ye.value=X+(w-X)*Ge,p.position.lerpVectors(le,W,Ge),m.target.lerpVectors(Te,Q,Ge),p.lookAt(m.target)},Ee=()=>{m.enabled=!0,m.update(),Ze()};if(ue||st){Ne(1),Ee();return}let we=0;Ce.push(Ge=>{if(he!==Y)return!0;we=we||Ge;let tt=Math.min(1,(Ge-we)/(re||1100));if(Ne(tt<.5?4*tt*tt*tt:1-Math.pow(-2*tt+2,3)/2),tt>=1)return Ee(),!0}),Ze()}function M(O,ue,re){Ie[ue].set(O.warna[ue]),ve[ue]=Fe(O.tinggi[ue]),re||(Pe[ue]=1),Xe++,O.isytihar(ue)}function A(O){Ye=null,Ce=[],Y++,Xe=0,r=O??-1,Oe.value=r,De.visible=r>=0;for(let ue=0;ue<s;ue++)ve[ue]=nt,ge[ue]=nt,Pe[ue]=0,Ie[ue].copy(ue===r?X1:Zu);E("semua",!0)}function k(O){if(A(O.anda),Ye=O,st){v();return}let ue=0,re=!1;Ce.push((he,X)=>{if(Ye!==O)return!0;if(re)return!1;ue+=X*te;let w=Math.min(1,ue/26e3),W=Math.floor((w<.12?w*.45:.054+(w-.12)*1.075)*(s+.5));for(;Xe<Math.min(s,W);){let Q=O.turut[Xe];if(Q===O.anda&&O.duel)return re=!0,u(O,()=>{re=!1}),!1;M(O,Q)}if(Xe>=s)return Ye=null,O.siap(),!0}),Ze()}function u(O,ue){let re=0;E("anda",!1,1300),O.duelMula(),Ce.push((he,X)=>{if(Ye!==O)return!0;re+=X*te/O.duel.ms;let w=Math.min(1,Math.max(0,re-.18)/.82);if(w>.02&&Ie[r].set(O.duel.warna(w)),ve[r]=.22+w*.3,O.duelKira(w),w>=1){M(O,r),ve[r]=.6,O.duelTamat();let W=0;return Ce.push((Q,le)=>{if(Ye!==O)return!0;if(W+=le*te,W>2800)return E("semua"),ue(),!0}),!0}})}function v(){let O=Ye;if(O){for(Ye=null;Xe<s;)M(O,O.turut[Xe],!0);E("semua"),O.siap(),Ze()}}let P=new qn,_=new He,C=new Sn(new se(0,1,0),0),Z=null,J=(O,ue,re)=>{let he=!1;for(let X=0,w=O.length-1;X<O.length;w=X++)O[X][1]>re!=O[w][1]>re&&ue<(O[w][0]-O[X][0])*(re-O[X][1])/(O[w][1]-O[X][1])+O[X][0]&&(he=!he);return he};function T(O,ue){let re=e.getBoundingClientRect();_.set((O-re.left)/re.width*2-1,1-(ue-re.top)/re.height*2),P.setFromCamera(_,p);for(let he=.75;he>=0;he-=.02)if(C.constant=-he,!!P.ray.intersectPlane(C,g))for(let X=0;X<s;X++){if((ye.value>.5&&X!==r?.1:ge[X])<he-.02)continue;let w=D[X]?g.x-_e.value.x:g.x/fe.value,W=D[X]?g.z-_e.value.y:g.z/fe.value;if(R[X].some(Q=>J(Q,w,W)))return X}return-1}e.addEventListener("pointerdown",O=>{Z=[O.clientX,O.clientY]}),e.addEventListener("pointercancel",()=>{Z=null}),e.addEventListener("pointerup",O=>{Z&&Math.hypot(O.clientX-Z[0],O.clientY-Z[1])<=8&&i.ketik&&i.ketik(T(O.clientX,O.clientY))}),e.addEventListener("webglcontextlost",O=>{O.preventDefault(),!a&&i.hilang&&i.hilang()});function U(){let O=t.getBoundingClientRect();!O.width||!O.height||a||(l.setSize(O.width,O.height,!1),p.aspect=O.width/O.height,p.updateProjectionMatrix(),de(),E(ye.value>.5?"anda":mt,!0))}let ie=new ResizeObserver(U);return ie.observe(t),U(),Object.assign(at,{sedia:A,mula:k,langkau:v,ke:O=>E(O),laju:O=>{te=O},isytihar:()=>Xe,skrin:O=>{let ue=Se(O),re=e.getBoundingClientRect();return g.set(ue[0],ge[O],ue[1]).project(p),[re.left+(g.x+1)/2*re.width,re.top+(1-g.y)/2*re.height]},mati:()=>{a=!0,clearTimeout(et),ie.disconnect(),m.dispose(),Ue.dispose(),We.dispose(),ae.dispose(),Le.material.dispose(),Be.material.dispose(),l.dispose()}})}function Gt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ln;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],f=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,d=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Ju(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let p=[];for(let I=0;I<a[h].length;++I)p.push(a[h][I][f]);let m=Ju(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Ju(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?gn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new zt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let f=0,p=h.count;f<p;f++)for(let m=0;m<t;m++){let I=h.getComponent(f,m);o.setComponent(f+d,m,I)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var q1=new Float64Array(1),sv=new Int32Array(q1.buffer);var Cc="#111111";function ju(i){let e=i.kanvas,t=i.bekas,n=!1,s=0,r=new rn({canvas:e,antialias:!0,powerPreference:"low-power"}),a=Math.min(window.devicePixelRatio||1,2),o=a,l=a;r.setPixelRatio(l);let c=new tn;c.background=new Ke("#FFE45C");let h=new Lt(30,1,.1,300),d=new Pn(h,e);d.enablePan=!1,d.minPolarAngle=.55,d.maxPolarAngle=1.42,d.minAzimuthAngle=.04,d.maxAzimuthAngle=1.35,d.minDistance=6,d.maxDistance=90;let f=new nn(16777215,13482378,2);c.add(f);let p=new Vt(16777215,1.8);p.position.set(6,12,9),c.add(p);let m=new qt(new Uint8Array([140,205,255]),3,1,$t);m.needsUpdate=!0;let I=new Jt({vertexColors:!0,gradientMap:m}),g=new dt({color:Cc,side:Rt}),x=null,R=.045,V=new xt,D=new Ft,K=new jt,G=new se,b=new se(1,1,1);function z(E,M,A,k,u,v,P,_,C){V.compose(G.set(k,u,v),D.setFromEuler(K.set(_||0,P||0,C||0)),b),E.applyMatrix4(V);let Z=new Ke(A),J=E.attributes.position.count,T=new Float32Array(J*3);for(let U=0;U<J;U++)T[U*3]=Z.r,T[U*3+1]=Z.g,T[U*3+2]=Z.b;E.setAttribute("color",new zt(T,3)),x.g.push(E),M&&(M.applyMatrix4(V),x.h.push(M))}let ne=(E,M,A,k,u,v,P,_,C,Z)=>z(new ot(E,M,A),new ot(E+R*2,M+R*2,A+R*2),k,u,v+M/2,P,_,C,Z),N=(E,M,A,k,u,v,P,_)=>z(new ot(E,M,A),null,k,u,v+M/2,P,_),L=(E,M,A,k,u,v,P,_,C,Z)=>z(new Et(E,M,A,Z||14),new Et(E+R,M+R,A+R*2,Z||14),k,u,v+A/2,P,0,_,C),j=(E,M,A,k,u,v)=>{let P=new Mt(E,14,10),_=new Mt(E+R,14,10);v&&(P.scale(1,v,1),_.scale(1,v,1)),z(P,_,M,A,k,u)},ee=null,ce=[];function F(E,M,A,k,u,v){v=v||{},x={g:[],h:[],t:[]},k();let P=new bt;if(x.g.length){let _=new ht(Gt(x.g),I);_.userData.b=P,P.add(_)}return x.h.length&&P.add(new ht(Gt(x.h),g)),x.t.forEach(_=>{_.userData.b=P,P.add(_)}),P.position.set(M,v.y||0,A),P.rotation.y=v.ry||0,P.userData={nama:E,info:u,lantai:!!v.lantai},ee.add(P),ce.push(P),P}function ae(E,M,A,k,u,v,P){let _=document.createElement("canvas"),C=180;_.width=Math.round(E*C),_.height=Math.round(M*C);let Z=_.getContext("2d");v(Z,_.width,_.height);let J=new an(_);J.colorSpace=Ut,J.anisotropy=4;let T=new ht(new kt(E,M),new dt({map:J}));T.position.set(A,k,u),T.rotation.y=P||0,x.t.push(T)}let $=(E,M,A,k,u,v,P)=>{E.fillStyle=v||Cc,E.font=`800 ${u}px "Plus Jakarta Sans", sans-serif`,E.textAlign=P||"center",E.textBaseline="middle",E.fillText(M,A,k)},_e="#a9683a",fe="#7a4524",ye=["#d9a97e","#c98f62","#e8bd95","#a86f45"];function Oe(E,M,A,k,u,v){let P=A?.55:.85;A||(L(.13,.13,.85,"#2b2f3a",-.14,0,0),L(.13,.13,.85,"#2b2f3a",.14,0,0)),L(.3,.36,.75,E,0,P,0),L(.09,.09,.55,E,-.4,P+.12,.12,-.5),L(.09,.09,.55,E,.4,P+.12,.12,-.5),k?(j(.33,k,0,P+1,-.03,1.15),j(.24,ye[M],0,P+1.02,.13)):(j(.27,ye[M],0,P+1,0,1.1),j(.275,u||"#1b1713",0,P+1.12,-.06,.8),v&&j(.29,u||"#1b1713",0,P+.92,-.12,1.2)),N(.05,.06,.03,"#111",-.09,P+1,k?.36:.27),N(.05,.06,.03,"#111",.09,P+1,k?.36:.27)}let Re=E=>{ne(.62,.07,.6,E,0,.48,0),ne(.62,.6,.07,E,0,.58,-.28),[[-.26,-.24],[.26,-.24],[-.26,.24],[.26,.24]].forEach(([M,A])=>ne(.07,.48,.07,E,M,0,A))},ze=(E,M)=>{L(.34,.38,.08,"#30303a",0,0,0),L(.06,.06,.4,"#30303a",0,.08,0),ne(.75,.14,.7,E,0,.48,0),ne(.75,M||.8,.13,E,0,.62,-.36)},xe=E=>{ne(.8,.16,.75,E,0,.42,0),ne(.8,.6,.14,E,0,.55,.36),ne(.1,.5,.75,fe,-.42,0,0),ne(.1,.5,.75,fe,.42,0,0)},pe=(E,M)=>{ne(E,.4,.9,M,0,.12,0),ne(E,.65,.25,M,0,.4,-.42),ne(.25,.62,.95,M,-E/2,.12,0),ne(.25,.62,.95,M,E/2,.12,0)},Ue=E=>{L(.28*E,.2*E,.45*E,"#c8573a",0,0,0),[[0,1.1,0,.42],[-.28,.85,.1,.3],[.27,.9,-.05,.32],[.05,.8,.25,.28]].forEach(([M,A,k,u])=>j(u*E,"#2f8f4e",M*E,A*E,k*E,1.2))},We=E=>{ne(.75,.5*E,.65,"#8f9bab",0,0,0);for(let M=0;M<E;M++)N(.62,.4,.03,"#b3becb",0,.05+.5*M,.33),N(.2,.06,.05,"#111",0,.24+.5*M,.36)},Le=(E,M,A)=>{ne(E,M,.4,fe,0,0,0);let k=Math.round(M/.7),u=["#C8102E","#2a4fc0","#137a55","#F2B705","#6b4bb5","#e8e3d0"];for(let v=0;v<k;v++){let P=.12+v*(M-.1)/k;if(N(E-.16,(M-.1)/k-.12,.02,"#4d2a14",0,P,.2),v<A)for(let _=-E/2+.2,C=v;_<E/2-.2;_+=.16,C++)N(.12,.34+C*7%3*.06,.2,u[(C*5+v)%6],_,P,.22)}},Be=(E,M,A,k)=>{L(.13*k,.16*k,.1*k,"#4d2a14",E,M,A),L(.03*k,.03*k,.14*k,"#F2B705",E,M+.1*k,A),L(.17*k,.07*k,.24*k,"#F2B705",E,M+.24*k,A)},Je=E=>{if(L(.26,.3,.1,"#7a4524",0,0,0),L(.035,.035,2.5,"#d9b13b",0,.1,0),j(.08,"#F2B705",0,2.66,0),E==="my"){for(let M=0;M<7;M++)N(.9,.11,.05,M%2?"#ffffff":"#C8102E",.5,1.72+M*.11,0);N(.46,.46,.07,"#1f3a93",.27,2.03,0),N(.16,.16,.09,"#F2B705",.24,2.18,0,0),ne(.9,.77,.02,"#ffffff",.5,1.72,0)}else ve.bendera.img?(ne(.96,.64,.03,"#ffffff",.52,1.8,0),[1,-1].forEach(M=>ae(.96,.64,.52,2.12,.03*M,(A,k,u)=>A.drawImage(ve.bendera.img,0,0,k,u),M>0?0:Math.PI))):(ne(.9,.77,.05,ve.bendera.u,.5,1.72,0),N(.9,.18,.07,ve.bendera.c,.5,2.015,0))};function Se(E,M,A){ne(E+.2,M+.2,.1,"#fffdf0",0,-.1,0),N(E,M,.04,"#8fd3f7",0,0,.05);let k=E/2,u=.08;if(A===0&&(N(E,M*.3,.03,"#4da35a",0,0,u),N(.7,.45,.04,"#c98a4b",-k*.35,M*.22,u+.02),N(.9,.16,.05,"#8c2f20",-k*.35,M*.22+.45,u+.02),[[.35,.95],[.7,.75]].forEach(([v,P])=>{N(.06,P,.04,"#7a4524",k*v,M*.2,u+.02),N(.5,.1,.04,"#2f8f4e",k*v,M*.2+P,u+.03,0),N(.1,.3,.04,"#2f8f4e",k*v,M*.2+P-.08,u+.04)})),A===1&&(N(E,M*.18,.03,"#8b8f99",0,0,u),["#e9c46a","#e07a5f","#81b29a","#f2cc8f","#6d9dc5"].forEach((v,P)=>{let _=-k+(P+.5)*E/5;N(E/5-.03,M*.5,.04,v,_,M*.16,u+.02),N(E/5-.12,.14,.05,"#3a4a63",_,M*.46,u+.03)})),A>=2){let v=Math.round(E*2.4),P=A===2?.55:A===3?.78:.6;A===4&&(N(E,M*.24,.03,"#4aa7d8",0,0,u),N(E,.06,.04,"#e8e3d0",0,M*.24,u+.01));for(let _=0;_<v;_++){let C=(_*73+17)%41/41,Z=M*(.2+C*P),J=["#5b7da6","#7f9cc0","#41618c","#9db4cf"][_%4],T=-k+(_+.5)*E/v;N(E/v-.02,Z,.03,J,T,A===4?M*.24:0,u+.02);for(let U=.15;U<Z-.12;U+=.2)N(E/v*.5,.06,.04,"#ffe9a0",T,(A===4?M*.24:0)+U,u+.03)}}N(.07,M,.1,"#fffdf0",0,0,.09),E>3&&(N(.07,M,.1,"#fffdf0",-E/4,0,.09),N(.07,M,.1,"#fffdf0",E/4,0,.09))}let De=[{id:0,W:7,D:6,H:3,l:"#c9b79a",d1:"#e9e0c4",d2:"#dcd0ad"},{id:1,W:8.6,D:7,H:3.4,l:"#b9c3cc",d1:"#dfeaf0",d2:"#cddde6"},{id:2,W:10.4,D:8.2,H:3.9,l:"#c58f5c",d1:"#f3ead7",d2:"#e5d8bd"},{id:3,W:12.6,D:9.8,H:4.6,l:"#8a5a3a",d1:"#e6ecf4",d2:"#d3dce8"},{id:4,W:15.5,D:12,H:6,l:"#6f4126",d1:"#f4ecda",d2:"#e6d9ba"}],nt=De[0],ge=0,ve=null;function Pe(E){ve=E,ge=E.stres;let M=De[E.tahap];nt=M;let{W:A,D:k,H:u,id:v}=M,P=-A/2,_=-k/2;ee=new bt,ce=[],F("Bilik",0,0,()=>{ne(A,.3,k,M.l,0,-.3,0);for(let re=1;re<A;re++)N(.03,.012,k,Ie(M.l,.86),P+re,0,0);if(ne(A+.25,u,.25,M.d1,-.125,0,_-.125),ne(.25,u,k,M.d2,P-.125,0,0),N(A,.22,.05,v>2?fe:"#fffdf0",0,0,_+.03),N(.05,.22,k,v>2?fe:"#fffdf0",P+.03,0,0),v===4){for(let re=0;re<6;re++){let he=P+1+re*(A-2)/5;Math.abs(he)>3.3&&L(.28,.32,u,"#fffaf0",he,0,_+.3)}N(A,.3,.12,"#d9b13b",0,u-.4,_+.06),N(.12,.3,k,"#d9b13b",P+.06,u-.4,0)}},null,{lantai:1}),v>=2&&F("Permaidani",v===4?0:-.2,v===4?.8:.6,()=>{let re=A*.62,he=k*.55;ne(re,.05,he,v===4?"#1f3a93":v===3?"#8f1d2c":"#2f6f62",0,0,0),N(re-.5,.06,he-.5,v===4?"#2a4fc0":v===3?"#b3283a":"#3b8878",0,.001,0)},null,{lantai:1});let C=[2.2,2.6,3.2,4.8,6][v],Z=[1.3,1.5,1.8,2.5,3.6][v];F("Tingkap",v===4?0:A*.12,_+.06,()=>Se(C,Z,v),1,{y:[1.15,1.25,1.35,1.35,1.3][v]});let J=_+[1.9,2.1,2.5,2.9,3.6][v],T=v===4?0:A*.1,U=[1.8,2,2.4,2.9,3.8][v];F("Meja",T,J,()=>{v===0?(ne(U,.07,.8,"#f1f1f1",0,.78,0),[[-.8,0],[.8,0]].forEach(([X])=>{ne(.05,.78,.05,"#7b818c",X,0,-.3),ne(.05,.78,.05,"#7b818c",X,0,.3)})):(ne(U,.12,1.05,v===4?fe:_e,0,.78,0),ne(U-.2,.74,.1,v===4?"#5f3319":fe,0,.04,.38),ne(.5,.78,.9,v===4?"#5f3319":fe,-U/2+.32,0,0),ne(.5,.78,.9,v===4?"#5f3319":fe,U/2-.32,0,0),v===4&&N(U-.5,.1,.03,"#d9b13b",0,.6,.45));let re=v?.9:.85;v>=1&&(ne(.75,.48,.05,"#22252e",-U*.24,re+.14,-.1,.25),N(.66,.38,.07,"#7cc7ee",-U*.24,re+.19,-.1,.25),ne(.1,.14,.1,"#22252e",-U*.24,re,-.12));let he=[1,3,5][ge];for(let X=0;X<he;X++){let w=ge?.12+X%3*.13:.06;ne(.36,w,.28,"#fffef4",U*(ge?-.02:.2)+X*.33-(ge?.1:0),re,X%2?.22:-.18,X*.4)}ge>1?[[.1,.4],[-.35,.35],[.62,.42]].forEach(([X,w])=>{L(.07,.06,.15,"#fff",X,re,w)}):L(.07,.06,.15,"#C8102E",-U*.02,re,.28),ae(v?1:.8,.2,0,re+.13,.46,(X,w,W)=>{X.fillStyle=v===4?"#5f3319":"#111",X.fillRect(0,0,w,W);let Q=String(ve.plat||"").toUpperCase();$(X,Q,w/2,W/2+1,Math.min(W*.5,w*1.45/Math.max(6,Q.length)),"#FFE45C")})},1),F("Anda",T,J-.95,()=>{ze(v===0?"#b8bec8":v===4?"#6b1f1f":"#2b2f3a",v===4?1.35:.75+v*.08),Oe(ve.saya.baju,ve.saya.kulit,1,ve.saya.tudung,ve.saya.rambut,ve.saya.panjang),N(.12,.12,.04,ve.saya.lencana,.16,1.08,.31)},1),F("Papan",P+.08,v===0?.4:-.2,()=>{let re=[1.9,2.2,2.4,3,3.2][v],he=[1.2,1.3,1.45,1.8,2][v];ne(re+.12,he+.12,.08,v<2?"#c9ced6":"#22252e",0,-.06,0),ae(re,he,0,he/2,.06,(X,w,W)=>{X.fillStyle=v<2?"#fff":"#15151B",X.fillRect(0,0,w,W);let Q=v<2?Cc:"#fff",le=String(ve.papan.tajuk||"").toUpperCase();$(X,le,w/2,W*.15,Math.min(W*.115,w*1.45/Math.max(8,le.length)),Q),ve.papan.nilai.forEach((Te,Ne)=>{X.fillStyle=["#C8102E","#2a4fc0","#137a55","#F2B705","#7b4fd0"][Ne];let Ee=W*.6*Math.max(.02,Math.min(1,Te/100));X.fillRect(w*(.12+Ne*.165),W*.92-Ee,w*.11,Ee)}),X.fillStyle=Q,X.fillRect(w*.07,W*.92,w*.86,W*.015)})},1,{y:[1.1,1.2,1.35,1.5,1.9][v],ry:Math.PI/2}),F("Keluarga",v===0?P+.1:T-C/2-.8,v===0?-1.75:_+.08,()=>{ne(.75,.6,.07,"#d9b13b",0,0,0),N(.62,.47,.09,"#bfe3f7",0,.065,0),ve.keluarga.slice(0,5).map((re,he,X)=>[(he-(X.length-1)/2)*.13,re.dewasa?.3:.2,re.warna]).forEach(([re,he,X])=>{N(.11,he*.6,.11,X,re,.07,0),N(.1,.1,.115,ye[0],re,.07+he*.6,0)})},1,{y:v===0?1.4:[0,1.7,1.9,2.3,2.6][v],ry:v===0?Math.PI/2:0});let ie=Math.max(0,Math.min([1,6,8,10,14][v],ve.piala)),O=[.9,1.3,1.7,2.2,3][v];if(F("Piala",v===4?A/2-2.3:A/2-O/2-.25,_+.35,()=>{v===0?ne(.8,.75,.5,"#c98a4b",0,0,0):Le(O,[0,1.6,2.3,2.6,3.2][v],[0,1,2,2,3][v]);for(let re=0;re<ie;re++){let he=Math.max(1,Math.floor(O/.42)),X=Math.floor(re/he),w=-O/2+.25+re%he*.42;v===0?Be(0,.75,0,1):X===0?Be(w,[0,1.6,2.3,2.6,3.2][v],0,.95):Be(w,.12+(Math.round([0,1.6,2.3,2.6,3.2][v]/.7)-1)*([0,1.6,2.3,2.6,3.2][v]-.1)/Math.round([0,1.6,2.3,2.6,3.2][v]/.7),.26,.62)}},1),v===0&&(F("Kipas",A/2-.7,-.3,()=>{L(.3,.34,.08,"#e8e8ec",0,0,0),L(.035,.035,1.25,"#9aa0aa",0,.08,0),L(.42,.42,.1,"#c9ced6",0,1.3,0,Math.PI/2),L(.09,.09,.2,"#2a4fc0",0,1.3,.06,Math.PI/2)},1,{ry:-.7}),F("Risalah",P+.75,_+.75,()=>{ne(.8,.55,.6,"#c98a4b",0,0,0),ne(.7,.5,.55,"#c98a4b",.1,.57,.05,.25),N(.36,.06,.28,"#fff",.1,1.07,.05)},1),F("Bunting",0,_+.12,()=>{for(let he=0;he<14;he++){let X=P+.35+he*(A-.7)/13,w=2.62-Math.sin(he/13*Math.PI)*.22;N(.26,.24,.04,[ve.bunting[0],"#ffffff",ve.bunting[1]][he%3],X,w,0)}N(A-.5,.03,.03,"#111",0,2.8,0)},1),[[-1.6,1.3,.3],[-.4,1.7,.1],[.9,1.5,-.2]].forEach(([re,he,X],w)=>F("Kerusi plastik",re,he,()=>Re("#d7262e"),1,{ry:Math.PI+X}))),v>=1&&F("Penghawa dingin",A*.33,_+.22,()=>{ne(1.3,.4,.32,"#fff",0,0,0),N(1.1,.05,.34,"#9aa0aa",0,.05,0)},1,{y:u-.75}),v>=1&&v<4&&F("Kabinet fail",P+.55,_+.5,()=>We(3),1),v>=1&&[[-.55],[.55]].forEach(([re],he)=>{v===1&&he||F("Kerusi tetamu",T+(v===1?0:re*1.3),J+1.75,()=>xe(["","#2a4fc0","#137a55","#8f1d2c","#1f3a93"][v]),1)}),v>=1&&F("Bendera negara",T+U/2+.9,_+.75,()=>Je("my"),1),v>=2&&ve.bendera&&F("Bendera parti",T-U/2-1.7,_+.75,()=>Je("parti"),1),v>=1&&F("Pokok",A/2-.6,k/2-.7,()=>Ue(v>2?1.35:1),1),v>=2&&(F("Sofa",P+.75,k/2-2.1,()=>pe([0,0,1.9,2.4,3][v],["","","#c98a4b","#3a4a63","#6b1f1f"][v]),1,{ry:Math.PI/2}),F("Meja kopi",P+2.1,k/2-2.1,()=>{ne(.7,.1,1.2,fe,0,.36,0),ne(.5,.36,.9,_e,0,0,0),L(.07,.06,.14,"#fff",.1,.46,.2),L(.07,.06,.14,"#fff",-.1,.46,-.25)},1)),v>=3){let re=v===4?[A/2-3,k/2-2.9,3.4]:[A/2-2.6,k/2-2.4,2.6];F("Meja mesyuarat",re[0],re[1],()=>{ne(1.3,.12,re[2],_e,0,.74,0),ne(.5,.74,re[2]-.8,fe,0,0,0);for(let he=0;he<3;he++)N(.3,.02,.22,"#fff",-.35,.87,-re[2]/2+.5+he*(re[2]-1)/2),N(.3,.02,.22,"#fff",.35,.87,-re[2]/2+.5+he*(re[2]-1)/2)},1),[-1,0,1].forEach(he=>[-1,1].forEach(X=>F("Kerusi mesyuarat",re[0]+X*1.05,re[1]+he*(re[2]-1)/2,()=>ze("#2b2f3a",.6),null,{ry:X>0?-Math.PI/2:Math.PI/2})))}if(v===4&&F("Lampu gantung",0,1,()=>{L(.03,.03,1.1,"#d9b13b",0,0,0),L(.9,.7,.14,"#d9b13b",0,-.12,0,0,0,20);for(let re=0;re<8;re++){let he=re*Math.PI/4;j(.13,"#fff6c9",Math.cos(he)*.85,.12,Math.sin(he)*.85)}},1,{y:u-1.1}),v>=1&&F("Kerusi plastik lama",P+(v===4?.8:1.55),_+(v===4?.9:.65),()=>Re("#d7262e"),1,{ry:.6}),[[],[[A*.28,.8,"#2a4fc0",1,"#e8344f"]],[[A*.33,.3,"#137a55",2,null],[P+3.3,k/2-1.1,"#e9c46a",1,"#3b6ea5"]],[[A*.36,-1.6,"#22252e",3,null],[-A*.28,-.9,"#8f1d2c",2,"#f1d9a8"]],[[A*.22,-1.9,"#22252e",3,null],[-A*.3,-1.5,"#1f3a93",1,"#C8102E"],[P+3.6,1.2,"#22252e",2,null]]][v].forEach(([re,he,X,w,W],Q)=>F("Kakitangan",re,he,()=>{Oe(X,w,0,W),ne(.3,.38,.05,"#c98a4b",.28,1.05,.32,0,-.2)},1,{ry:Math.atan2(T-re,J-he)})),ge>1)for(let re=0;re<9+v*4;re++)F("Kertas",T+(re*37%23/23-.5)*A*.5,J+.9+re*53%19/19*k*.35,()=>N(.32+v*.05,.015,.24+v*.04,"#fffef4",0,.06,0,re),null,{lantai:1});return ee}function Ie(E,M){return"#"+new Ke(E).multiplyScalar(M).getHexString()}let Ce=!1,Ve=[],ke=[],et=0,Qe=0,Ye=null,te={fps:0},mt=matchMedia("(prefers-reduced-motion: reduce)").matches;function Xe(){!Ce&&!n&&(Ce=!0,requestAnimationFrame(at))}function at(E){if(Ce=!1,n)return;let M=E-et;if(et=E,M>0&&M<250){if(ke.push(M),ke.length>=24){let k=1e3*ke.length/ke.reduce((u,v)=>u+v,0);if(ke=[],te.fps=Math.round(k),k<45&&o>1)o=Math.max(1,o-.25);else if(k<12&&o<=1){if(++s===2&&i.perlahan&&(i.perlahan(Math.round(k)),n))return}else s=0}}else ke=[];let A=Ve;Ve=[],Ve=A.filter(k=>k(E)!==!0).concat(Ve),l!==o&&(l=o,r.setPixelRatio(l)),r.render(c,h),clearTimeout(Qe),Ve.length?Xe():o<a&&(Qe=setTimeout(()=>{!Ce&&!n&&(l=a,r.setPixelRatio(l),r.render(c,h))},300))}d.addEventListener("change",Xe);function Fe(){let{W:E,D:M,H:A}=nt,k=new se(0,A*.36,0),u=(h.aspect<1?new se(.72,.86,.8):new se(.56,.58,.82)).normalize(),v=h.clone(),P=5,_=120;for(let C=0;C<24;C++){let Z=(P+_)/2;v.position.copy(k).addScaledVector(u,Z),v.lookAt(k),v.updateMatrixWorld();let J=!0;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([T,U])=>[-.3,A].forEach(ie=>{ie===A&&T>0&&U>0||(G.set(T*E/2,ie,U*M/2).project(v),(Math.abs(G.x)>.94||Math.abs(G.y)>.93)&&(J=!1))})),J?_=Z:P=Z}return[k.clone().addScaledVector(u,_),k]}let st=0;function qe(E){let M=++st,[A,k]=Fe(),u=h.position.clone(),v=d.target.clone(),P=C=>{h.position.lerpVectors(u,A,C),d.target.lerpVectors(v,k,C),h.lookAt(d.target)};if(E||mt){P(1),d.enabled=!0,d.update(),Xe();return}d.enabled=!1;let _=0;Ve.push(C=>{if(M!==st)return!0;_=_||C;let Z=Math.min(1,(C-_)/900);if(P(1-Math.pow(1-Z,3)),Z>=1)return d.enabled=!0,d.update(),!0}),Xe()}function Ze(E){c.remove(E),E.traverse(M=>{M.geometry&&M.geometry.dispose(),M.material&&M.material!==I&&M.material!==g&&(M.material.map&&M.material.map.dispose(),M.material.dispose())})}function q(E,M){let A=Ye;Ye=Pe(E),c.add(Ye),A&&Ze(A),f.intensity=[2,1.75,1.35][E.stres],p.intensity=[1.8,1.6,1.25][E.stres];let k=ce.slice(),u=Ye;if(!M&&!mt){k.forEach((P,_)=>{_&&P.scale.setScalar(.001)});let v=0;Ve.push(P=>{if(u!==Ye)return!0;v=v||P;let _=!0;return k.forEach((C,Z)=>{if(!Z)return;let J=Math.max(0,Math.min(1,(P-v-250-Z*38)/380)),T=J<=0?.001:1+2.4*Math.pow(J-1,3)+1.4*Math.pow(J-1,2);C.scale.setScalar(Math.max(.001,T)),J<1&&(_=!1)}),_})}qe(M)}function S(){Ve=[],st++,d.enabled=!0,ce.forEach(E=>E.scale.setScalar(1)),qe(!0)}let oe=new qn,de=new He,y=null;e.addEventListener("pointerdown",E=>{y=[E.clientX,E.clientY]}),e.addEventListener("pointercancel",()=>{y=null}),e.addEventListener("pointerup",E=>{if(!Ye||!y||Math.hypot(E.clientX-y[0],E.clientY-y[1])>8)return;let M=e.getBoundingClientRect();de.set((E.clientX-M.left)/M.width*2-1,1-(E.clientY-M.top)/M.height*2),oe.setFromCamera(de,h);let A=oe.intersectObject(Ye,!0).map(u=>{let v=u.object;for(;v&&!(v.userData&&v.userData.nama);)v=v.parent;return v}).filter(Boolean)[0],k=A&&A.userData.info;if(i.ketik(k?A.userData.nama:null),k&&!mt){let u=0;Ve.push(v=>{u=u||v;let P=Math.min(1,(v-u)/360);return A.scale.setScalar(1+Math.sin(P*Math.PI)*.12),P>=1}),Xe()}}),e.addEventListener("webglcontextlost",E=>{E.preventDefault(),!n&&i.hilang&&i.hilang()});function H(){let E=t.getBoundingClientRect();n||!E.width||!E.height||(r.setSize(E.width,E.height,!1),h.aspect=E.width/E.height,h.updateProjectionMatrix(),Ye&&qe(!0),Xe())}let Y=new ResizeObserver(H);return Y.observe(t),H(),Object.assign(te,{pasang:q,siap:S,barang:()=>ce.map(E=>E.userData.nama),bil:E=>ce.filter(M=>M.userData.nama===E).length,skrin:E=>{let M=ce.find(u=>u.userData.nama===E);new kn().setFromObject(M).getCenter(G).project(h);let k=e.getBoundingClientRect();return[k.left+(G.x+1)/2*k.width,k.top+(1-G.y)/2*k.height]},mati:()=>{n=!0,clearTimeout(Qe),Y.disconnect(),d.dispose(),Ye&&Ze(Ye),I.dispose(),g.dispose(),m.dispose(),r.dispose()}})}var $u="#111111";function Qu(i){let e=i.kanvas,t=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=460,o=null,l=new rn({canvas:e,antialias:!0,powerPreference:"low-power"}),h=Math.min(window.devicePixelRatio||1,2);l.setPixelRatio(h);let d=new tn,f=new Lt(34,1,.1,300),p=new Pn(f,e);p.enablePan=!1,p.minPolarAngle=.4,p.maxPolarAngle=1.5,p.minDistance=4,p.maxDistance=75;let m=new nn(13227263,5525642,2.1);d.add(m);let I=new Vt(16773320,1.7);I.position.set(7,12,9),d.add(I);let g=new Vt(16769696,1.2);g.position.set(0,7,-14),d.add(g);let x=new qt(new Uint8Array([120,195,255]),3,1,$t);x.needsUpdate=!0;let R=new Jt({vertexColors:!0,gradientMap:x}),V=new dt({color:$u,side:Rt}),D=new dt({vertexColors:!0}),K=null,G=.05,b=new xt,z=new Ft,ne=new jt,N=new se,L=new se(1,1,1);function j(T,U){let ie=new Ke(U),O=T.attributes.position.count,ue=new Float32Array(O*3);for(let re=0;re<O;re++)ue[re*3]=ie.r,ue[re*3+1]=ie.g,ue[re*3+2]=ie.b;return T.setAttribute("color",new zt(ue,3)),T}function ee(T,U,ie,O,ue,re,he,X,w,W){b.compose(N.set(O,ue,re),z.setFromEuler(ne.set(X||0,he||0,w||0)),L),T.applyMatrix4(b),j(T,ie),(W?K.n:K.g).push(T),U&&(U.applyMatrix4(b),K.h.push(U))}let ce=(T,U,ie,O,ue,re,he,X,w,W)=>ee(new ot(T,U,ie),new ot(T+G*2,U+G*2,ie+G*2),O,ue,re+U/2,he,X,w,W),F=(T,U,ie,O,ue,re,he,X)=>ee(new ot(T,U,ie),null,O,ue,re+U/2,he,X),ae=(T,U,ie,O,ue,re,he,X)=>ee(new ot(T,U,ie),null,O,ue,re+U/2,he,X,0,0,1),$=(T,U,ie,O,ue)=>ee(new Mt(T,8,6),null,U,ie,O,ue,0,0,0,1),_e=(T,U,ie,O,ue,re,he,X,w,W)=>ee(new Et(T,U,ie,W||12),new Et(T+G,U+G,ie+G*2,W||12),O,ue,re+ie/2,he,0,X,w),fe=(T,U,ie,O,ue,re)=>{let he=new Mt(T,14,10),X=new Mt(T+G,14,10);re&&(he.scale(1,re,1),X.scale(1,re,1)),ee(he,X,U,ie,O,ue)};function ye(T,U,ie,O,ue,re){let he=K;K={g:[],h:[],n:[],t:[]},T();let X=new bt;return[["g",R],["h",V],["n",D]].forEach(([w,W])=>{K[w].length&&X.add(new ht(Gt(K[w]),W))}),K.t.forEach(w=>X.add(w)),X.position.set(U||0,ie||0,O||0),X.rotation.y=ue||0,(re||Ie).add(X),K=he,X}function Oe(T,U,ie,O,ue,re,he){let X=document.createElement("canvas"),w=110;X.width=Math.round(T*w),X.height=Math.round(U*w),re(X.getContext("2d"),X.width,X.height);let W=new an(X);W.colorSpace=Ut,W.anisotropy=4;let Q=new ht(new kt(T,U),new dt({map:W}));Q.position.set(ie,O,ue),Q.rotation.y=he||0,K.t.push(Q)}let Re=(T,U,ie,O,ue,re)=>{T.fillStyle=re,T.font=`800 ${ue}px "Plus Jakarta Sans", sans-serif`,T.textAlign="center",T.textBaseline="middle",T.fillText(U,ie,O)},ze=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],xe=7,pe=()=>(xe=xe*16807%2147483647)/2147483647,Ue={uT:{value:0},uSorak:{value:0},uHadir:{value:0}};function We(T,U){return T.onBeforeCompile=ie=>{Object.assign(ie.uniforms,Ue),ie.vertexShader=ie.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; uniform float uT,uSorak,uHadir;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  float ck = clamp((uSorak * 1.45 - aP.w) * 3.0, 0.0, 1.0); float ada = smoothstep(0.0, .05, uHadir - aP.y);
  ${U?"transformed *= ck;":""} transformed *= step(.02, ada);
  transformed.y += ck * abs(sin(uT * 6.5 + aP.x)) * .32 + aP.z * ck * .3 + sin(uT * 1.6 + aP.x) * .012; transformed.z -= (1.0 - ada) * 7.0; transformed.y += (1.0 - ada) * abs(sin(uT * 9.0 + aP.x)) * .1;`)},T.customProgramCacheKey=()=>"orang"+(U?1:0),T}let Le=We(new Jt({gradientMap:x})),Be=We(new dt({color:$u,side:Rt})),Je=We(new Jt({gradientMap:x}),1),Se=We(new dt({})),De=(T,U,ie,O)=>(T.translate(U,ie,O),T),nt=T=>(T.deleteAttribute("uv"),T),ge=(T,U,ie,O,ue)=>De(new Et(T,U,ie,ue||8),0,O,0),ve=(T,U,ie,O)=>{let ue=new Mt(T,9,7);return ue.scale(1,O||1,1),De(ue,0,U,ie||0)},Pe={badan:ge(.2,.27,.8,.75),kaki:ge(.17,.15,.4,.2),kepala:ve(.21,1.32,0,1.08),rambut:ve(.225,1.4,-.05,.85),tudung:ve(.265,1.29,-.045,1.2),muka:ve(.18,1.32,.1,1),songkok:ge(.2,.22,.18,1.53),mata:Gt([De(new ot(.04,.05,.03),-.07,1.35,1*.2),De(new ot(.04,.05,.03),.07,1.35,.2)]),mataT:Gt([De(new ot(.04,.05,.03),-.07,1.35,.275),De(new ot(.04,.05,.03),.07,1.35,.275)]),luar:Gt([ge(.245,.315,.88,.75),ve(.265,1.34,-.02,1.12)]),luarT:Gt([ge(.245,.315,.88,.75),ve(.31,1.29,-.045,1.19)]),lengan:Gt([(()=>{let T=new ot(.1,.55,.1);return T.rotateZ(.3),De(T,-.33,1.35,0)})(),(()=>{let T=new ot(.1,.55,.1);return T.rotateZ(-.3),De(T,.33,1.35,0)})()]),bendera:Gt([De(new ot(.03,.9,.03),.42,1.75,0),De(new ot(.46,.3,.03),.66,2.04,0)]),telefon:De(new ot(.13,.2,.03),-.24,1.6,.28),kerusi:Gt([De(new ot(.5,.06,.36),0,.42,-.12),De(new ot(.5,.5,.06),0,.72,-.24),De(new ot(.4,.42,.24),0,.21,-.12)])},Ie,Ce,Ve,ke=[],et=[],Qe=null,Ye="#C8102E",te="#ffffff",mt=T=>{let U=new Ke(T);return .3*U.r+.6*U.g+.1*U.b>.45},Xe=(T,U)=>"#"+new Ke(T).multiplyScalar(U).getHexString(),at=T=>T.traverse(U=>{U.geometry&&U.geometry.dispose(),U.material&&![R,V,D,Le,Be,Je,Se].includes(U.material)&&(U.material.map&&U.material.map.dispose(),U.material.dispose()),U.isInstancedMesh&&U.dispose()});function Fe(T){Ce&&(Ce.removeFromParent(),at(Ce)),Ce=new bt,Ie.add(Ce),xe=11;let U=[],ie=T===2?25:22;for(let X=0;X<19;X++)for(let w=0;w<ie;w++){let W=(w-(ie-1)/2)*.98+(pe()-.5)*.34+X%2*.3,Q=-4+X*.94+(pe()-.5)*.3;if(Math.abs(W)<.55&&X<7||Math.abs(W)>10.4)continue;let le=X<7;!le&&pe()<.1||U.push({x:W,z:Q,duduk:le,o:Math.min(.93,.02+(le?X*.035:.24+(X-7)*.045)+pe()*.14)})}if(U.length>a){let X=U.length/a,w=[];for(let W=0;W<a;W++)w.push(U[Math.floor(W*X)]);U.length=0,U.push(...w)}let O=[Ye,"#ffffff","#ffffff",te,"#2a4fc0","#137a55","#F2B705","#7B4FD0","#e07a5f","#3a4a63","#81b29a"],ue=["#e8344f","#f8fafc","#2f6f9f","#f1d9a8","#1b1b20","#b86fa5","#7fc6b0"];U.forEach(X=>{X.j=pe()<o.tudung?"t":pe()<o.tudung*.5?"s":"r",X.b=O[Math.floor(pe()*O.length)],X.k=ze[Math.floor(pe()*4)],X.td=ue[Math.floor(pe()*ue.length)],X.sk=.92+pe()*.16,X.ph=pe()*6.28,X.gh=pe()*.95,X.ry=Math.PI-Math.atan2(X.x,14)*-1+(pe()-.5)*.2});let re=(X,w,W,Q)=>{if(!W.length)return null;let le=Pe[X].clone(),Te=new mn(le,w,W.length),Ne=new Float32Array(W.length*4),Ee=new Ke;return W.forEach((we,Ge)=>{let tt=we.sk;b.compose(N.set(we.x,we.duduk&&X!=="kerusi"?-.12:0,we.z),z.setFromEuler(ne.set(0,Math.atan2(-we.x,-7.5-we.z)+(we.ry-Math.PI)*.2,0)),new se(tt,tt,tt)),Te.setMatrixAt(Ge,b),Q&&Te.setColorAt(Ge,Ee.set(Q(we,Ge))),Ne.set([we.ph,X==="kerusi"?-9:we.o,we.duduk?1:0,X==="kerusi"?99:we.gh],Ge*4)}),le.setAttribute("aP",new xi(Ne,4)),Te.frustumCulled=!1,Ce.add(Te),Te},he=X=>U.filter(w=>X.includes(w.j));re("badan",Le,U,X=>X.b),re("kaki",Le,U,()=>"#2b2f3a"),re("kepala",Le,he("rs"),X=>X.k),re("rambut",Le,he("r"),(X,w)=>w%9?"#1b1713":"#d5d7dd"),re("songkok",Le,he("s"),()=>"#15151b"),re("tudung",Le,he("t"),X=>X.td),re("muka",Le,he("t"),X=>X.k),re("mata",Se,he("rs"),()=>"#111"),re("mataT",Se,he("t"),()=>"#111"),re("luar",Be,he("rs")),re("luarT",Be,he("t")),re("lengan",Je,U,X=>X.k),re("kerusi",Le,U.filter(X=>X.duduk),()=>"#d7262e"),re("bendera",Le,U.filter((X,w)=>!X.duduk&&w%5===0),(X,w)=>w%3?Ye:te),re("telefon",Se,U.filter((X,w)=>w%9===4),()=>"#d8f2ff")}function st(T,U,ie){ie=ie||{};let O=ie.duduk?.5:.85;ie.duduk?ce(.4,.16,.5,"#2b2f3a",0,.42,.22):(_e(.13,.13,.85,"#2b2f3a",-.14,0,0),_e(.13,.13,.85,"#2b2f3a",.14,0,0)),_e(.3,.36,.75,T,0,O,0),ie.tanpaLengan||(_e(.09,.09,.55,T,-.4,O+.12,.12,-.5),_e(.09,.09,.55,T,.4,O+.12,.12,-.5)),ie.td?(fe(.33,ie.td,0,O+1,-.03,1.15),fe(.24,ze[U],0,O+1.02,.13)):(fe(.27,ze[U],0,O+1,0,1.1),fe(.275,ie.rambut||"#1b1713",0,O+1.12,-.06,.8),ie.panjang&&fe(.29,ie.rambut||"#1b1713",0,O+.92,-.12,1.2),ie.songkok&&_e(.26,.28,.24,"#15151b",0,O+1.15,0)),F(.05,.06,.03,"#111",-.09,O+1,ie.td?.36:.27),F(.05,.06,.03,"#111",.09,O+1,ie.td?.36:.27)}function qe(T){o=T,Ye=T.warna.u,te=T.warna.c;let U=T.kaw,ie=mt(Ye)?"#111111":"#ffffff";Ie&&(d.remove(Ie),at(Ie),Ce=null),Ie=new bt,d.add(Ie),ke=[],et=[];let O=["#1b2050","#25205a","#1a1d3a"][U];d.background=new Ke(O),d.fog=new tr(d.background,46,95),ye(()=>{F(90,.3,74,U===0?"#3f7d46":U===1?"#5a5c6b":"#467a4c",0,-.3,-2),xe=5;for(let X=0;X<46;X++)F(1+pe()*1.6,.02,.5+pe(),U===1?"#6a6c7c":"#4b8f53",(pe()-.5)*46,0,(pe()-.5)*36);{$(2,"#fff3c4",-24,27,-40);for(let X=0;X<50;X++)$(.09+pe()*.08,"#ffffff",(pe()-.5)*90,14+pe()*26,-42)}}),ye(()=>{ce(14,1.2,5,"#2b2f3a",0,0,-9.2),F(14,.5,.06,Ye,0,.35,-6.66);for(let X=0;X<14;X++)F(.5,.5,.08,X%2?te:Ye,-6.5+X,.35,-6.65);F(13.8,.05,4.8,Xe(Ye,.62),0,1.2,-9.2),[0,1,2].forEach(X=>ce(1.5,.4*(3-X),.45,"#3a3f4d",7.9,0,-8+(X-1)*-0+X*.45)),ce(11.6,5,.2,"#111",0,1.2,-11.4),[-6.4,6.4].forEach(X=>{ce(.3,9,.3,"#9aa0aa",X,0,-11.2),ce(.3,9,.3,"#9aa0aa",X,0,-6.9),ce(.26,.26,4.4,"#9aa0aa",X,8.8,-9.05)}),ce(13,.28,.28,"#9aa0aa",0,8.8,-11.2),ce(13,.28,.28,"#9aa0aa",0,8.8,-6.9),[-5,-3,-1,1,3,5].forEach((X,w)=>{ce(.35,.4,.4,"#22252e",X,8.35,-6.85),$(.17,["#ffe45c","#ff8a8a","#fff"][w%3],X,8.35,-6.75)}),[-7.9,7.9].forEach(X=>{for(let w=0;w<3;w++)ce(1.35,1.25,1,"#1d2029",X,0+w*1.3,-6.4-(X>0,0)),_e(.42,.42,.06,"#4a4f5e",X,.6+w*1.3,-5.88,Math.PI/2),_e(.16,.16,.08,"#111",X,.6+w*1.3,-5.85,Math.PI/2)}),Oe(11.2,4.7,0,3.75,-11.28,(X,w,W)=>{let Q=X.createLinearGradient(0,0,0,W);Q.addColorStop(0,Ye),Q.addColorStop(1,Xe(Ye,.55)),X.fillStyle=Q,X.fillRect(0,0,w,W),X.save(),X.globalAlpha=.13,X.fillStyle="#fff";for(let we=0;we<24;we+=2)X.beginPath(),X.moveTo(w/2,W*1.05),X.arc(w/2,W*1.05,w,Math.PI+we*Math.PI/24,Math.PI+(we+1)*Math.PI/24),X.fill();X.restore(),X.fillStyle="#FFE45C",X.fillRect(0,W*.88,w,W*.12);let le=(we,Ge)=>Math.min(Ge,w*1.4/Math.max(6,we.length)),Te=T.tajuk.toUpperCase(),Ne=T.sub.toUpperCase(),Ee=T.tempat.toUpperCase();Re(X,Te,w/2,W*.2,le(Te,W*.17),ie),Re(X,Ne,w/2,W*.38,le(Ne,W*.1),ie==="#ffffff"?"#FFE45C":ie),Re(X,Ee,w/2,W*.945,le(Ee,W*.062),"#111")})}),T.bendera&&[-1,1].forEach(X=>ye(()=>{[-1.1,1.1].forEach(w=>_e(.03,.03,.5,"#9aa0aa",w,8.35,0)),ce(2.7,1.8,.06,"#ffffff",0,6.55,0),Oe(2.7,1.8,0,7.45,.1,(w,W,Q)=>w.drawImage(T.bendera,0,0,W,Q))},2.7*X,0,-11.1)),[[-4.4,"#ffffff",1,T.tudung>.2?{td:Ye}:{panjang:1}],[-3.2,"#ffffff",0,{songkok:T.tudung>.2}],[3.2,"#ffffff",3,{}],[4.4,"#ffffff",2,{td:T.tudung>.2?"#f8fafc":null}]].forEach(([X,w,W,Q])=>ye(()=>{ce(.75,.14,.7,"#3a3f4d",0,.3,0),ce(.75,.9,.13,"#3a3f4d",0,.42,-.36),st(w,W,Object.assign({duduk:1},Q))},X,1.25,-10,0)),ye(()=>{ce(.95,1.02,.55,"#a9683a",0,0,0),ce(1.1,.1,.7,"#7a4524",0,1.02,0),F(.55,.5,.04,"#FFE45C",0,.3,.29),_e(.02,.02,.4,"#22252e",0,1.1,.1),fe(.07,"#22252e",0,1.55,.1)},0,1.25,-7.35),Ve=ye(()=>{st(T.saya.baju,T.saya.kulit,{tanpaLengan:1,songkok:T.saya.songkok,td:T.saya.tudung,rambut:T.saya.rambut,panjang:T.saya.panjang}),F(.12,.12,.04,T.saya.lencana,.16,1.4,.33)},0,1.25,-8.15),Ve.scale.setScalar(1.12),[-1,1].forEach(X=>{let w=ye(()=>{_e(.09,.09,.5,T.saya.baju,0,-.5,0),fe(.1,ze[0],0,-.55,0)},.33*X,1.52,0,0,Ve);w.userData.s=X,ke.push(w)}),[-5,-1.7,1.7,5].forEach((X,w)=>{let W=new ii(1.7,11,18,1,!0);W.translate(0,-5.5,0);let Q=new ht(W,new dt({color:["#ffe45c","#ffffff","#ffffff","#ffe45c"][w],transparent:!0,opacity:.1,depthWrite:!1,side:Yt,blending:Ji,fog:!1}));Q.position.set(X,8.4,-6.8),Q.userData.i=w,Ie.add(Q),et.push(Q)}),ye(()=>{let X=[[-11.6,-5],[-11.6,3],[-11.6,11],[11.6,-5],[11.6,3],[11.6,11]];X.forEach(([W,Q])=>_e(.07,.07,5,"#d8dbe2",W,0,Q));let w=(W,Q)=>{for(let le=0;le<=12;le++){let Te=le/12,Ne=4.95-Math.sin(Te*Math.PI)*1;$(.11,["#ffe9a0","#ffd24d","#fff6d8"][le%3],W[0]+(Q[0]-W[0])*Te,Ne,W[1]+(Q[1]-W[1])*Te)}};w(X[0],X[1]),w(X[1],X[2]),w(X[3],X[4]),w(X[4],X[5]),w(X[2],X[5]),[-9.6,9.6].forEach((W,Q)=>[-1.2,0,1.2].forEach((le,Te)=>{Math.abs(W+le)<8.6||(_e(.04,.04,4,"#d9b13b",W+le,0,-9.5),ce(.85,1.7,.05,Te%2?te:Ye,W+le+.45,2.2,-9.5))}))});let ue=(X,w,W,Q,le,Te)=>ye(()=>{ce(2.9,.95,.95,"#c98a4b",0,0,.3),F(2.7,.06,.9,"#fffdf0",0,.95,.3),[-1.4,1.4].forEach(Ne=>_e(.05,.05,2.5,"#d8dbe2",Ne,0,-.6));for(let Ne=0;Ne<6;Ne++)F(.5,.1,2.1,Ne%2?"#ffffff":le,-1.25+Ne*.5,2.45,.1);ae(2.4,.07,.08,"#fff6d8",0,2.3,.4),Te(),st(le,1,{td:Q==="BURGER"?null:"#f1d9a8"}),Oe(2.6,.55,0,2.95,.75,(Ne,Ee,we)=>{Ne.fillStyle="#111",Ne.fillRect(0,0,Ee,we),Re(Ne,Q,Ee/2,we/2+2,we*.6,"#FFE45C")})},X,0,w,W),re=()=>["#ff7a3d","#8ed14f","#f06aa0","#f7d64a"].forEach((X,w)=>{_e(.17,.15,.42,X,-.95+w*.6,1.02,.4)}),he=()=>{ce(1,.1,.6,"#22252e",-.5,1,.35),[-.75,-.3].forEach(X=>{_e(.13,.15,.14,"#e0a458",X,1.1,.35)}),_e(.08,.08,.3,"#d7262e",.5,1,.35),_e(.08,.08,.3,"#F2B705",.75,1,.35)};ue(-14,1,1.25,"AIR BALANG","#137a55",re),ue(14,0,-1.25,"BURGER","#d7262e",he),ue(-14.3,6,1.35,"KEROPOK LEKOR","#2a4fc0",()=>{_e(.4,.3,.22,"#4a4f5e",-.3,1,.35);for(let X=0;X<5;X++)F(.4,.09,.1,"#a77a5a",.6,1+X*.05,.2+X*.08)}),U===1&&(ue(14.3,5,-1.35,"APAM BALIK","#F2B705",he),ue(-14.6,11,1.45,"NASI LEMAK","#e07a5f",re),ue(14.6,10,-1.45,"ABC","#7B4FD0",re)),ye(()=>{if(xe=21,U===0){let X=(w,W,Q)=>{[-1.4,1.4].forEach(le=>[-1,1].forEach(Te=>ce(.2,.9,.2,"#5f3319",w+le*Q,0,W+Te*Q))),ce(3.8*Q,1.9*Q,2.8*Q,"#9a6237",w,.9,W),ce(4.7*Q,.25,2.2*Q,"#6d2a20",w,.9+2.2*Q,W+.9*Q,0,.55),ce(4.7*Q,.25,2.2*Q,"#6d2a20",w,.9+2.2*Q,W-.9*Q,0,-.55),ae(.7,.8,.06,"#ffd977",w-1*Q,1.6,W+1.42*Q),ae(.7,.8,.06,"#ffd977",w+1*Q,1.6,W+1.42*Q)};X(-17,-15,1.2),X(17,-16,1.3),X(-24,-8,1.1),X(24,-7,1.1),[[-11,-17,7],[-20.5,-13,6],[11,-18,8],[21,-12,6.5],[4,-20,7.5],[-4.5,-21,8.5],[-18,4,6.5],[19,9,6],[27,-14,8],[-28,-15,8]].forEach(([w,W,Q])=>{_e(.14,.24,Q,"#7a5634",w,0,W,0,.05);for(let le=0;le<7;le++){let Te=le*.9;ce(2,.09,.42,le%2?"#2f8f4e":"#267a42",w-.15+Math.cos(Te)*.9,Q-.1,W+Math.sin(Te)*.9,-Te,0,-.35)}})}if(U===1){let X=["#e9c46a","#e07a5f","#81b29a","#f2cc8f","#6d9dc5","#d8a7b1"];for(let w=0;w<14;w++){let W=-27.5+w*4.2,Q=-17;ce(4,6.4,3,X[w%6],W,0,Q),F(3.4,2,.1,"#3a4a63",W,.2,Q+1.52),ae(3.6,.5,.12,["#ff6b6b","#ffe45c","#7ce0ff","#8ff0a4"][w%4],W,2.5,Q+1.55),[-1.1,0,1.1].forEach(le=>(pe()<.6?ae:F)(.7,1.2,.08,"#ffd977",W+le,4,Q+1.53))}}U===2&&[[-24,-20,15],[-15,-24,19],[-6,-26,23],[4,-25,20],[13,-23,24],[23,-20,17]].forEach(([X,w,W],Q)=>{ce(7,W,4,["#5b6a94","#6f7fae","#4f5d86"][Q%3],X,0,w);for(let Te=1.4;Te<W-1;Te+=1.6){F(7,.12,.3,"#8f9cc4",X,Te-.35,w+2.1);for(let Ne=-2.8;Ne<=2.8;Ne+=1.12)pe()<.62&&ae(.62,.75,.06,pe()<.3?"#cfe8ff":"#ffd977",X+Ne,Te,w+2.03)}}),[[-9,16.5,"#2a4fc0"],[-4.5,17,"#ffffff"],[5,16.8,"#F2B705"],[9.5,16.5,"#137a55"]].forEach(([X,w,W])=>{ce(2.9,.7,1.5,W,X,.3,w),ce(1.6,.6,1.35,"#9fd4ee",X-.1,1,w),[-.9,.9].forEach(Q=>_e(.32,.32,1.6,"#15151b",X+Q,.02,w,Math.PI/2))})}),Fe(U);{let w=new kt(.2,.13),W=new dt({side:Yt});Qe=new mn(w,W,420);let Q=new Float32Array(420*4),le=new Ke;for(let Te=0;Te<420;Te++)b.compose(N.set((pe()-.5)*20,0,-7+pe()*13),z.setFromEuler(ne.set(pe()*6,pe()*6,0)),L),Qe.setMatrixAt(Te,b),Qe.setColorAt(Te,le.set(["#FFE45C",Ye,"#ffffff","#7ce0ff"][Te%4])),Q.set([pe()*6.28,pe(),0,0],Te*4);w.setAttribute("aP",new xi(Q,4)),W.onBeforeCompile=Te=>{Te.uniforms.uT=Ue.uT,Te.vertexShader=Te.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; uniform float uT;`).replace("#include <project_vertex>","vec4 mvPosition = instanceMatrix * vec4(transformed, 1.0); float jt = mod(aP.y * 9.0 - uT * 1.9, 9.0); mvPosition.y += jt; mvPosition.x += sin(uT * 2.0 + aP.x) * .4; mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;")},Qe.frustumCulled=!1,Qe.visible=!1,Ie.add(Qe)}}let Ze=0,q=0,S=[];function oe(T){let U=f.aspect<1,ie=U?.62:1;if(T===2)return{p:new se(U?1.7:2.6,U?5:4.1,U?-11.1:-10.9),q:new se(U?-.4:-1.2,.6,U?2:2.5),f:U?62:48};let O=T?new se(0,3.3,-9):new se(0,U?1.2:2.2,-2.5),ue=(T?new se(.2,.17,1):new se(U?.42:.5,U?.72:.5,1)).normalize(),re=f.clone(),he=T?[[-7*ie,.6,-9],[7*ie,.6,-9],[-6.6*ie,6.8,-11],[6.6*ie,6.8,-11]]:[[-13*ie,0,-7],[13*ie,0,-7],[-11*ie,0,12],[11*ie,0,12],[-7*ie,8.9,-11],[7*ie,8.9,-11]];re.fov=34,re.updateProjectionMatrix();let X=5,w=74;for(let W=0;W<22;W++){let Q=(X+w)/2;re.position.copy(O).addScaledVector(ue,Q),re.lookAt(O),re.updateMatrixWorld(),he.every(([le,Te,Ne])=>(N.set(le,Te,Ne).project(re),Math.abs(N.x)<.97&&Math.abs(N.y)<(T?.8:.9)))?w=Q:X=Q}return{p:O.clone().addScaledVector(ue,w),q:O,f:34}}function de(T,U){q=T;let ie=++Ze,O=oe(T),ue=f.position.clone(),re=p.target.clone(),he=f.fov,X=W=>{f.position.lerpVectors(ue,O.p,W),p.target.lerpVectors(re,O.q,W),f.fov=he+(O.f-he)*W,f.updateProjectionMatrix(),f.lookAt(p.target)};if(i.pandang(T),U||n||T===2||he>40){X(1),p.enabled=!0,p.update(),v();return}p.enabled=!1;let w=0;S.push(W=>{if(ie!==Ze)return!0;w=w||W;let Q=Math.min(1,(W-w)/1100);if(X(Q<.5?4*Q*Q*Q:1-Math.pow(-2*Q+2,3)/2),Q>=1)return p.enabled=!0,p.update(),!0}),v()}let y=!1,H=[],Y=0,E=.08,M=0,A=0,k=-1,u={fps:0};function v(){!y&&!s&&(y=!0,requestAnimationFrame(P))}function P(T){if(y=!1,s)return;let U=T-Y;if(Y=T,U>0&&U<400){if(H.push(U),H.length>=30){let re=1e3*H.length/H.reduce((he,X)=>he+X,0);if(H=[],u.fps=Math.round(re),re<45&&h>1)h=Math.max(1,h-.25),l.setPixelRatio(h);else if(re<28&&h<=1&&a>240&&o)a=240,Fe(o.kaw);else if(re<12&&a<=240){if(++r===2&&i.perlahan&&(i.perlahan(u.fps),s))return}else r=0}}else H=[];let ie=Math.min(.05,U/1e3||0);Ue.uT.value+=n?0:ie;let O=Ue.uT.value;Ue.uSorak.value+=(E-Ue.uSorak.value)*Math.min(1,ie*5),Ue.uHadir.value+=Math.sign(M-Ue.uHadir.value)*Math.min(Math.abs(M-Ue.uHadir.value),ie*.42),n&&(Ue.uSorak.value=E,Ue.uHadir.value=M),Ue.uHadir.value!==k&&(k=Ue.uHadir.value,i.hadir(k)),Ve&&(Ve.rotation.y=Math.sin(O*.9)*.28*A,Ve.position.y=1.25+Math.abs(Math.sin(O*4))*.04*A,ke.forEach(re=>{let he=re.userData.s;re.rotation.z=he*(.25+A*(he>0?1.9+Math.sin(O*5)*.55:.55+Math.sin(O*3.1)*.4)),re.rotation.x=-.5-A*.35})),et.forEach(re=>{re.rotation.z=Math.sin(O*.7+re.userData.i*1.7)*.4,re.rotation.x=-.55+Math.sin(O*.5+re.userData.i)*.25,re.material.opacity=(.07+Ue.uSorak.value*.09)*(q===2?.35:1)});let ue=S;S=[],S=ue.filter(re=>re(T)!==!0).concat(S),l.render(d,f),(!document.hidden&&!n||S.length)&&v()}p.addEventListener("change",v),document.addEventListener("visibilitychange",v),e.addEventListener("webglcontextlost",T=>{T.preventDefault(),!s&&i.hilang&&i.hilang()});function _(){let T=t.getBoundingClientRect();s||!T.width||!T.height||(l.setSize(T.width,T.height,!1),f.aspect=T.width/T.height,f.updateProjectionMatrix(),de(q,!0))}let C=0,Z=new ResizeObserver(()=>{cancelAnimationFrame(C),C=requestAnimationFrame(_)});Z.observe(t),_();function J(T){T.hadir!==void 0&&(M=T.hadir),T.kini!==void 0&&(Ue.uHadir.value=T.kini),T.sorak!==void 0&&(E=T.sorak),T.cakap!==void 0&&(A=T.cakap),T.konfeti!==void 0&&Qe&&(Qe.visible=T.konfeti&&!n),v()}return Object.assign(u,{pasang:T=>{qe(T),v()},kamera:de,suasana:J,keadaan:()=>({hadir:Ue.uHadir.value,sorak:Ue.uSorak.value,tuju:E,sudut:q,konfeti:!!(Qe&&Qe.visible),bil:Ce?Ce.children[0].count:0}),mati:()=>{s=!0,cancelAnimationFrame(C),Z.disconnect(),p.dispose(),document.removeEventListener("visibilitychange",v),Ie&&at(Ie),[R,V,D,Le,Be,Je,Se,x].forEach(T=>T.dispose()),Object.values(Pe).forEach(T=>T.dispose()),l.dispose()}})}var ef="#111111";function tf(i){let e=i.kanvas,t=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new rn({canvas:e,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new tn,h=new Lt(34,1,.1,300),d=new nn(16777215,14203274,2);c.add(d);let f=new Vt(16773320,1.7);f.position.set(7,12,9),c.add(f);let p=new Vt(16769696,1.2);p.position.set(0,7,-14),c.add(p);let m=new qt(new Uint8Array([120,195,255]),3,1,$t);m.needsUpdate=!0;let I=new Jt({vertexColors:!0,gradientMap:m}),g=new dt({color:ef,side:Rt}),x=new dt({vertexColors:!0}),R=null,V=.05,D=new xt,K=new Ft,G=new jt,b=new se,z=new se(1,1,1);function ne(_,C){let Z=new Ke(C),J=_.attributes.position.count,T=new Float32Array(J*3);for(let U=0;U<J;U++)T[U*3]=Z.r,T[U*3+1]=Z.g,T[U*3+2]=Z.b;return _.setAttribute("color",new zt(T,3)),_}function N(_,C,Z,J,T,U,ie,O,ue,re){D.compose(b.set(J,T,U),K.setFromEuler(G.set(O||0,ie||0,ue||0)),z),_.applyMatrix4(D),ne(_,Z),(re?R.n:R.g).push(_),C&&(C.applyMatrix4(D),R.h.push(C))}let L=(_,C,Z,J,T,U,ie,O,ue,re)=>N(new ot(_,C,Z),new ot(_+V*2,C+V*2,Z+V*2),J,T,U+C/2,ie,O,ue,re),j=(_,C,Z,J,T,U,ie,O)=>N(new ot(_,C,Z),null,J,T,U+C/2,ie,O),ee=(_,C,Z,J,T,U,ie,O)=>N(new ot(_,C,Z),null,J,T,U+C/2,ie,O,0,0,1),ce=(_,C,Z,J,T)=>N(new Mt(_,8,6),null,C,Z,J,T,0,0,0,1),F=(_,C,Z,J,T,U,ie,O,ue,re)=>N(new Et(_,C,Z,re||12),new Et(_+V,C+V,Z+V*2,re||12),J,T,U+Z/2,ie,0,O,ue),ae=(_,C,Z,J,T,U)=>{let ie=new Mt(_,14,10),O=new Mt(_+V,14,10);U&&(ie.scale(1,U,1),O.scale(1,U,1)),N(ie,O,C,Z,J,T)};function $(_,C,Z,J,T,U){let ie=R;R={g:[],h:[],n:[],t:[]},_();let O=new bt;return[["g",I],["h",g],["n",x]].forEach(([ue,re])=>{R[ue].length&&O.add(new ht(Gt(R[ue]),re))}),R.t.forEach(ue=>O.add(ue)),O.position.set(C||0,Z||0,J||0),O.rotation.y=T||0,(U||ze).add(O),R=ie,O}function _e(_,C,Z,J,T,U,ie){let O=document.createElement("canvas"),ue=110;O.width=Math.round(_*ue),O.height=Math.round(C*ue),U(O.getContext("2d"),O.width,O.height);let re=new an(O);re.colorSpace=Ut,re.anisotropy=4;let he=new ht(new kt(_,C),new dt({map:re}));he.position.set(Z,J,T),he.rotation.y=ie||0,R.t.push(he)}let fe=(_,C,Z,J,T,U)=>{_.fillStyle=U,_.font=`800 ${T}px PJS, sans-serif`,_.textAlign="center",_.textBaseline="middle",_.fillText(C,Z,J)},ye=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],Oe=7,Re=()=>(Oe=Oe*16807%2147483647)/2147483647,ze;function xe(_,C,Z){Z=Z||{};let J=Z.duduk?.5:.85;Z.duduk?L(.4,.16,.5,"#2b2f3a",0,.42,.22):(F(.13,.13,.85,"#2b2f3a",-.14,0,0),F(.13,.13,.85,"#2b2f3a",.14,0,0)),F(.3,.36,.75,_,0,J,0),Z.tanpaLengan||(F(.09,.09,.55,_,-.4,J+.12,.12,-.5),F(.09,.09,.55,_,.4,J+.12,.12,-.5)),Z.td?(ae(.33,Z.td,0,J+1,-.03,1.15),ae(.24,ye[C],0,J+1.02,.13)):(ae(.27,ye[C],0,J+1,0,1.1),ae(.275,"#1b1713",0,J+1.12,-.06,.8),Z.songkok&&F(.26,.28,.24,"#15151b",0,J+1.15,0)),j(.05,.06,.03,"#111",-.09,J+1,Z.td?.36:.27),j(.05,.06,.03,"#111",.09,J+1,Z.td?.36:.27)}let pe=[{n:8,r:1,w:"#dfe5ee",w2:"#aab4c4",b:"#2a4fc0"},{n:10,r:1.05,w:"#F2C230",w2:"#d99a12",b:"#C8102E"},{n:12,r:1.12,w:"#F2C230",w2:"#ffffff",b:"#137a55"},{n:16,r:1.22,w:"#F2C230",w2:"#ffe9a0",b:"#6B3FA0"}];function Ue(_,C,Z){let J=new Pi;for(let T=0;T<=_*2;T++){let U=T*Math.PI/_,ie=T%2?Z:C;J[T?"lineTo":"moveTo"](Math.sin(U)*ie,Math.cos(U)*ie)}return J}function We(_,C,Z,J){let T={depth:C,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:1,curveSegments:20},U=new Ii(_,T);U.translate(0,0,J),U.deleteAttribute("uv");let ie=U.index?U.toNonIndexed():U;ne(ie,Z),R.g.push(ie)}function Le(_){let C=pe[_],Z=new bt,J=R;R={g:[],h:[],n:[],t:[]};let T=(he,X,w,W,Q)=>{let le=new Ii(Ue(he,X,w),{depth:W,bevelEnabled:!1});return le.translate(0,0,Q),le};if(We(Ue(C.n,C.r,C.r*.62),.1,C.w,-.05),_>=1&&We(Ue(C.n,C.r*.8,C.r*.5),.1,C.w2,.06),_>=3){let he=Ue(24,C.r*1.28,C.r*.9);We(he,.05,"#ffe9a0",-.12)}let U=new Et(C.r*.42,C.r*.42,.34,28).toNonIndexed();U.rotateX(Math.PI/2),U.deleteAttribute("uv"),ne(U,C.w),R.g.push(U);let ie=new Et(C.r*.33,C.r*.33,.4,28).toNonIndexed();ie.rotateX(Math.PI/2),ie.deleteAttribute("uv"),ne(ie,C.b),R.g.push(ie),We(Ue(5,C.r*.22,C.r*.1),.05,"#fff",.2);let O=new ht(Gt(R.g),I),ue=_>=3?C.r*1.36:C.r*1.09,re=new ht(T(_>=3?24:C.n,ue,ue*(_>=3?.72:.65),.1,_>=3?-.16:-.09),Be);return Z.add(O,re),R=J,Z}let Be=new dt({color:ef,side:Rt}),Je=["#1f6f8b","#1f3a93","#6B3FA0","#a3182e"],Se=["#8fd3e8","#F2C230","#f0a63c","#F2C230"];function De(_){let C=R,Z;R={g:[],h:[],n:[],t:[]},F(.26,.26,1.9,"#fff8e3",0,-.95,0),F(.3,.3,.28,Je[_],0,-.14,0),ae(.13,"#F2C230",0,0,.32),[-1,1].forEach(U=>F(.16,.16,.1,"#e3d3a6",0,U*.95-.05,0)),Z=new bt;let J=new ht(Gt(R.g),I),T=new ht(Gt(R.h),Be);return J.rotation.z=T.rotation.z=Math.PI/4,Z.add(J,T),R=C,Z}function nt(_,C,Z,J){F(.27,.27,.16,"#15151b",Z||0,_,J||0),L(.78,.06,.78,"#15151b",Z||0,_+.16,J||0),ae(.05,C,Z||0,_+.25,J||0),j(.03,.32,.03,C,(Z||0)+.38,_-.1,(J||0)+.3)}let ge,ve=[],Pe=[],Ie,Ce,Ve=[],ke=null,et=[],Qe=0;function Ye(_,C){let Z=C.jan;Qe=_,ze&&(c.remove(ze),ze.traverse(he=>{he.geometry&&he.geometry.dispose(),he.material&&![I,g,x,Be].includes(he.material)&&he.material.dispose(),he.isInstancedMesh&&he.dispose()})),ze=new bt,c.add(ze),Ve=[],ve=[],Pe=[],et=[],c.background=new Ke("#7a1326"),Oe=9,$(()=>{j(24,.3,30,"#e9dcc0",0,-.3,0);for(let he=0;he<12;he++)for(let X=0;X<15;X++)(he+X)%2&&j(2,.01,2,"#dccba6",-11+he*2,0,-14+X*2);L(3,.04,20,"#F2B705",0,0,5),j(2.4,.05,20,"#C8102E",0,.001,5),L(11,.35,5,"#8f1d2c",0,0,-8),L(9.6,.35,4.2,"#a92338",0,.35,-8.4),j(9.4,.04,.1,"#F2C230",0,.62,-6.28),j(10.8,.04,.1,"#F2C230",0,.27,-5.48),L(24,9,.4,"#f4ecda",0,0,-11.2);for(let he=0;he<15;he++)F(.42,.42,7.2,he%2?"#F2C230":"#f7d25a",-5.6+he*.8,.7,-10.8);for(let he=0;he<9;he++)ae(.85,"#E0A90E",-5.6+he*1.4,7.9,-10.6,.55);L(12.4,.5,.9,"#C8102E",0,8,-10.6),j(12.4,.12,.95,"#F2C230",0,8.02,-10.6),[-7.6,7.6].forEach(he=>[-9,-3.5,2,7.5].forEach(X=>{F(.42,.5,8.4,"#fffaf0",he,0,X),L(1.3,.4,1.3,"#F2C230",he,0,X),L(1.3,.35,1.3,"#F2C230",he,8.2,X)})),[-1,1].forEach(he=>{F(.32,.22,.6,"#c8573a",he*4.3,.7,-7.4),[[0,1.75,.5],[-.3,1.5,.38],[.3,1.5,.38]].forEach(([X,w,W])=>ae(W,X?"#ff9ab0":"#fff",he*4.3+X,w,-7.4))})}),[2.5,-4].forEach(he=>$(()=>{F(.04,.04,1.4,"#d9b13b",0,.3,0),F(1.3,1,.16,"#d9b13b",0,.2,0,0,0,20);for(let X=0;X<10;X++){let w=X*Math.PI/5;ce(.16,"#fff6c9",Math.cos(w)*1.2,.5,Math.sin(w)*1.2)}},0,7,he));let J=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#e9e3cd"],T=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0"];[-1,1].forEach(he=>{for(let X=0;X<5;X++)for(let w=0;w<2;w++){let W=he*(3.1+w*1.5),Q=-2.2+X*1.9,le=Math.floor(Re()*9),Te=$(()=>{L(.75,.12,.7,"#8f1d2c",0,.3,0),L(.75,.85,.12,"#8f1d2c",0,.42,-.36),xe(J[(le+X)%6],le%4,{duduk:1,tanpaLengan:1,td:(le+w)%2?T[le%4]:null,songkok:!((le+w)%2)&&le%3<2})},W,0,Q,-he*.75+Math.PI),Ne=[-1,1].map(Ee=>{let we=$(()=>{F(.08,.08,.5,J[(le+X)%6],0,-.25,.22,-1.1),ae(.1,ye[le%4],0,.12,.5)},.28*Ee,1.05,.12,0,Te);return we.userData.q=Ee,we.userData.f=Re()*6,we});Ve.push(...Ne)}}),$(()=>{F(.35,.5,1.1,"#7a4524",0,0,0),F(.62,.62,.1,"#F2C230",0,1.1,0,0,0,20),L(.95,.2,.95,"#C8102E",0,1.2,0),[-1,1].forEach(he=>[-1,1].forEach(X=>ae(.09,"#F2C230",he*.48,1.28,X*.48)))},0,.7,-8.2),ge=new bt,ze.add(ge);let U=!!C.graduan,ie=U?Je[_]:Z?"#1f3a93":"#22252e";$(()=>{F(.3,.36,.75,ie,0,.85,0),U?(F(.36,.5,.8,ie,0,.1,0),j(.09,.8,.04,"#ffffff",0,.75,.36),nt(2.06,Se[_])):Z?F(.36,.46,.85,ie,0,.06,0):(F(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(X=>ae(.035,"#F2C230",0,1.2+X*.15,.34))),C.tudung?(ae(.33,"#F2C230",0,1.85,-.03,1.15),ae(.24,ye[C.kulit||0],0,1.87,.13)):(ae(.27,ye[C.kulit||0],0,1.85,0,1.1),ae(.275,C.rambut||"#1b1713",0,1.97,-.06,.8),C.panjang&&ae(.29,C.rambut||"#1b1713",0,1.77,-.12,1.2),C.songkok&&F(.26,.28,.24,"#15151b",0,2,0));let he=C.tudung?.36:.27;j(.05,.06,.03,"#111",-.09,1.85,he),j(.05,.06,.03,"#111",.09,1.85,he);{let X=new An(.065,.016,6,10,Math.PI);X.rotateZ(Math.PI),N(X,null,"#7a2a20",0,1.75,he-.005)}},0,0,0,0,ge),!Z&&!U&&[-1,1].forEach(he=>{let X=$(()=>F(.13,.13,.8,"#22252e",0,-.8,0),.15*he,.82,0,0,ge);X.userData.q=he,ve.push(X)}),[-1,1].forEach(he=>{let X=$(()=>{F(.09,U?.17:.1,.55,ie,0,-.55,0),ae(.1,ye[C.kulit||0],0,-.6,0)},.37*he,1.5,0,0,ge);X.userData.q=he,Pe.push(X)});let O=$(()=>{[[.4,.2,U?Se[_]:["#2a4fc0","#F2C230","#F2C230","#F2C230"][_]],[.405,.05,_?"#C8102E":"#ffffff"]].forEach(([X,w,W])=>{let Q=new Et(X,X,w,28,1,!1);Q.scale(1.5,1,1),N(Q,null,W,0,1.24,0,0,0,.86)})},0,0,0,0,ge);O.visible=!1,ge.userData.sel=O,Ie=U?De(_):Le(_),ze.add(Ie),Ce=new bt;for(let he=0;he<14;he++){let X=new kt(.16,9);X.translate(0,4.9,0);let w=new ht(X,new dt({color:"#FFE45C",transparent:!0,opacity:.3,depthWrite:!1,side:Yt,blending:Ji}));w.rotation.z=he*Math.PI/7,Ce.add(w)}Ce.visible=!1,ze.add(Ce);let ue=[90,160,260,420][_];ke=new mn(new kt(.2,.13),new dt({side:Yt}),ue),ke.userData.d=[...Array(ue)].map(()=>(()=>{let he=(Re()-.5)*13;return[he,Re()*9,Math.abs(he)<1.5?-10+Re()*3:-10+Re()*8,Re()*6.28,.8+Re()]})());let re=new Ke;for(let he=0;he<ue;he++)ke.setColorAt(he,re.set(["#FFE45C","#ffffff","#E4002B","#F2C230"][he%4]));ke.visible=!1,ke.frustumCulled=!1,ze.add(ke)}let te=_=>(_=Math.max(0,Math.min(1,_)),_*_*(3-2*_)),mt=_=>_<=0?0:_>=1?1:1+2.4*Math.pow(_-1,3)+1.4*Math.pow(_-1,2),Xe=2.4,at=4.8,Fe=6.1,st=0,qe=!1,Ze=new se,q=new se;function S(_,C,Z){h.position.copy(_),h.fov=Z,h.updateProjectionMatrix(),h.lookAt(C)}function oe(_,C){let Z=h.aspect<1,J=te(_/Xe),T=9-J*15.4,U=T>-5.6?0:T>-6.4?.35:.7,ie=_<Xe?1:0;ge.position.set(0,U+ie*Math.abs(Math.sin(_*9))*.05,T),ge.rotation.y=Math.PI+te((_-at+.5)/.5)*Math.PI,ve.forEach(le=>{le.rotation.x=ie*Math.sin(_*9)*.6*le.userData.q});let O=te((_-3.6)/.5)*(1-te((_-4.4)/.4)),ue=_>5?Math.sin(Math.min(1,(_-5)/.3)*Math.PI/2):0;Pe.forEach(le=>{le.rotation.x=-ie*Math.sin(_*9)*.5*le.userData.q-O*1.2,le.rotation.z=le.userData.q*(.15+(le.userData.q>0?ue*(2.5+Math.sin(C*8)*.25):0))});let re=te((_-Xe)/.7),he=te((_-3.75)/.55),X=Ze.set(.2,1.25,.42).applyAxisAngle(b.set(0,1,0),ge.rotation.y).add(ge.position);Ie.position.set(0,2.2+re*1.35,-8.2).lerp(X,he);let w=(.42+re*.5)*(1-he)+.24*he;Ie.scale.setScalar(w),Ie.rotation.set((1-re)*-1.2,re*(1-he)*(C*3.4)+he*ge.rotation.y,0),Ce.visible=_>Xe+.2&&_<4.1,Ce.position.copy(Ie.position).z-=.3,Ce.rotation.z=C*.5,Ce.scale.setScalar(te((_-Xe-.2)/.5)*(1-te((_-3.7)/.4))),ge.userData.sel.visible=_>4.15,ge.userData.sel.scale.setScalar(Math.max(.01,mt((_-4.15)/.4)));let W=_>4.6?1:0;Ve.forEach(le=>{le.rotation.y=-le.userData.q*(W?.32+.3*Math.abs(Math.sin(C*11+le.userData.f)):.1)}),ke.visible=_>4.9,ke.visible&&(ke.userData.d.forEach((le,Te)=>{let Ne=((le[1]-(_-Fe)*le[4]*1.4)%9+9)%9;D.compose(b.set(le[0]+Math.sin(C*1.5+le[3])*.3,Ne,le[2]),K.setFromEuler(G.set(C*2+le[3],C*1.4+le[3],0)),z),ke.setMatrixAt(Te,D)}),ke.instanceMatrix.needsUpdate=!0);let Q=Z?1.25:1;if(_<Xe){let le=te(_/Xe);S(Ze.set(2.4-le*1.2,3.1+le*.5,T+6.2*Q),q.set(0,1.7+le*.7,T-5),44)}else if(_<4.05){let le=te((_-Xe)/1.4);S(Ze.set(-1.6+le*.9,3.4,-8.2+(4.4-le*.9)*Q),q.set(0,3.2,-8.2),40)}else if(_<4.95){let le=te((_-4.05)/.9);S(Ze.set((1-le)*1.7,2.75,-6.4+4.6*Q),q.set(0,2,-6.4),38)}else if(_<Fe){let le=te((_-4.95)/1.2);S(Ze.set(-2.3+le*.5,3.7,-9.7),q.set(.5,1.3,-1.5),Z?58:46)}else{let le=te((_-Fe)/1.4);S(Ze.set((1-le)*-.9,2.5,-6.4+(5.6+le*.5)*Q),q.set(0,Z?1.45:1.35,-6.4),38)}}let de=!1,y=0,H=[],Y=!1,E=!1,M={fps:0};function A(){!de&&!s&&Y&&(de=!0,requestAnimationFrame(k))}function k(_){if(de=!1,s)return;let C=_-y;if(y=_,C>0&&C<400){if(H.push(C),H.length>=24){let Z=1e3*H.length/H.reduce((J,T)=>J+T,0);if(H=[],M.fps=Math.round(Z),Z<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(Z<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(M.fps),s))return}else r=0}}else H=[];st+=Math.min(.05,Math.max(0,C/1e3)),u(),!s&&!document.hidden&&!(n&&qe)&&A()}function u(){oe(st,st),a.render(c,h),st>4.6&&!E&&(E=!0,i.tepuk&&i.tepuk()),st>=Fe&&!qe&&(qe=!0,i.kad())}function v(){let _=t.getBoundingClientRect();s||!_.width||!_.height||(a.setSize(_.width,_.height,!1),h.aspect=_.width/_.height,h.updateProjectionMatrix(),Y&&(oe(st,st),a.render(c,h)))}let P=new ResizeObserver(v);return P.observe(t),v(),document.addEventListener("visibilitychange",A),e.addEventListener("webglcontextlost",_=>{_.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(M,{pasang:_=>{Ye(_.tahap,Object.assign({},_.saya,{graduan:!!_.graduan})),st=n?Fe:0,qe=E=!1,Y=!0,y=0,A()},langkau:()=>{st<Fe&&(st=Fe,A())},ke:_=>{st=_,A()},masa:()=>st,mati:()=>{s=!0,P.disconnect(),document.removeEventListener("visibilitychange",A),ze&&ze.traverse(_=>{_.geometry&&_.geometry.dispose(),_.material&&_.material.dispose(),_.isInstancedMesh&&_.dispose()}),[I,g,x,Be,m].forEach(_=>_.dispose()),a.dispose()}})}var Y1="#111111";function nf(i){let e=i.kanvas,t=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new rn({canvas:e,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new tn,h=new Lt(34,1,.1,300),d=new nn(16777215,14203274,2);c.add(d);let f=new Vt(16773320,1.7);f.position.set(7,12,9),c.add(f);let p=new Vt(16769696,1.2);p.position.set(0,7,-14),c.add(p);let m=new qt(new Uint8Array([120,195,255]),3,1,$t);m.needsUpdate=!0;let I=new Jt({vertexColors:!0,gradientMap:m}),g=new dt({color:Y1,side:Rt}),x=new dt({vertexColors:!0}),R=null,V=.05,D=new xt,K=new Ft,G=new jt,b=new se,z=new se(1,1,1);function ne(M,A){let k=new Ke(A),u=M.attributes.position.count,v=new Float32Array(u*3);for(let P=0;P<u;P++)v[P*3]=k.r,v[P*3+1]=k.g,v[P*3+2]=k.b;return M.setAttribute("color",new zt(v,3)),M}function N(M,A,k,u,v,P,_,C,Z,J){D.compose(b.set(u,v,P),K.setFromEuler(G.set(C||0,_||0,Z||0)),z),M.applyMatrix4(D),ne(M,k),(J?R.n:R.g).push(M),A&&(A.applyMatrix4(D),R.h.push(A))}let L=(M,A,k,u,v,P,_,C,Z,J)=>N(new ot(M,A,k),new ot(M+V*2,A+V*2,k+V*2),u,v,P+A/2,_,C,Z,J),j=(M,A,k,u,v,P,_,C)=>N(new ot(M,A,k),null,u,v,P+A/2,_,C),ee=(M,A,k,u,v,P,_,C)=>N(new ot(M,A,k),null,u,v,P+A/2,_,C,0,0,1),ce=(M,A,k,u,v)=>N(new Mt(M,8,6),null,A,k,u,v,0,0,0,1),F=(M,A,k,u,v,P,_,C,Z,J)=>N(new Et(M,A,k,J||12),new Et(M+V,A+V,k+V*2,J||12),u,v,P+k/2,_,0,C,Z),ae=(M,A,k,u,v,P)=>{let _=new Mt(M,14,10),C=new Mt(M+V,14,10);P&&(_.scale(1,P,1),C.scale(1,P,1)),N(_,C,A,k,u,v)};function $(M,A,k,u,v,P){let _=R;R={g:[],h:[],n:[],t:[]},M();let C=new bt;return[["g",I],["h",g],["n",x]].forEach(([Z,J])=>{R[Z].length&&C.add(new ht(Gt(R[Z]),J))}),R.t.forEach(Z=>C.add(Z)),C.position.set(A||0,k||0,u||0),C.rotation.y=v||0,(P||ze).add(C),R=_,C}function _e(M,A,k,u,v,P,_){let C=document.createElement("canvas"),Z=110;C.width=Math.round(M*Z),C.height=Math.round(A*Z),P(C.getContext("2d"),C.width,C.height);let J=new an(C);J.colorSpace=Ut,J.anisotropy=4;let T=new ht(new kt(M,A),new dt({map:J}));T.position.set(k,u,v),T.rotation.y=_||0,R.t.push(T)}let fe=(M,A,k,u,v,P)=>{M.fillStyle=P,M.font=`800 ${v}px PJS, sans-serif`,M.textAlign="center",M.textBaseline="middle",M.fillText(A,k,u)},ye=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],Oe=7,Re=()=>(Oe=Oe*16807%2147483647)/2147483647,ze;function xe(M,A,k){k=k||{};let u=k.duduk?.5:.85;k.duduk?L(.4,.16,.5,"#2b2f3a",0,.42,.22):(F(.13,.13,.85,"#2b2f3a",-.14,0,0),F(.13,.13,.85,"#2b2f3a",.14,0,0)),F(.3,.36,.75,M,0,u,0),k.tanpaLengan||(F(.09,.09,.55,M,-.4,u+.12,.12,-.5),F(.09,.09,.55,M,.4,u+.12,.12,-.5)),k.td?(ae(.33,k.td,0,u+1,-.03,1.15),ae(.24,ye[A],0,u+1.02,.13)):(ae(.27,ye[A],0,u+1,0,1.1),ae(.275,"#1b1713",0,u+1.12,-.06,.8),k.songkok&&F(.26,.28,.24,"#15151b",0,u+1.15,0)),j(.05,.06,.03,"#111",-.09,u+1,k.td?.36:.27),j(.05,.06,.03,"#111",.09,u+1,k.td?.36:.27)}let pe="#F2C230",Ue={melayu:{tirai:"#a3254a",pel:"#7a1631",lantai:"#e9dcc0",karpet:"#a3254a",bunga:["#f7a8b8","#ffffff","#e8718a"],sofa:"#ffd98a",bL:"#f3ead2",bP:"#f3ead2",alat:"kompang",tamu:["#137a55","#1f3a93","#6B3FA0","#c8573a","#0b6470","#8f1d2c"],td:.75,sk:.7},cina:{tirai:"#d7182f",pel:"#8f1020",lantai:"#f0dcc0",karpet:"#c8102e",bunga:["#ffd43b","#ff8a8a","#ffffff"],sofa:"#c8102e",bL:"#8f1020",bP:"#d7182f",alat:"gendang",tamu:["#22252e","#8f1d2c","#F2B705","#1f3a93","#e8a0b4","#137a55"],td:0,sk:0},india:{tirai:"#e07b00",pel:"#8a3b00",lantai:"#f3e0b8",karpet:"#b3123a",bunga:["#ff9d1f","#ffd43b","#ffffff"],sofa:"#b3123a",bL:"#fff6e0",bP:"#b3123a",alat:"gendang",tamu:["#6B3FA0","#137a55","#e07b00","#c8102e","#1f3a93","#F2B705"],td:0,sk:0},dayak:{tirai:"#6b3517",pel:"#3d1d0c",lantai:"#c9a26b",karpet:"#8f1d2c",bunga:["#ffd43b","#e4002b","#ffffff"],sofa:"#a9683a",bL:"#1b1b22",bP:"#c8102e",alat:"gong",tamu:["#1b1b22","#c8102e","#8a5a2b","#137a55","#e9e3cd","#1f3a93"],td:0,sk:0},kdm:{tirai:"#1b1b22",pel:"#0d0d12",lantai:"#d9bd8a",karpet:"#c8102e",bunga:["#ffd43b","#e4002b","#ffffff"],sofa:"#8f1d2c",bL:"#15151b",bP:"#15151b",alat:"gong",tamu:["#1b1b22","#c8102e","#F2B705","#1f3a93","#e9e3cd","#137a55"],td:0,sk:0},lain:{tirai:"#dfe8f5",pel:"#9fb4d6",lantai:"#ece6da",karpet:"#e8a0b4",bunga:["#f7a8b8","#ffffff","#bfe3c8"],sofa:"#9fb4d6",bL:"#22252e",bP:"#ffffff",alat:"",tamu:["#22252e","#1f3a93","#6B3FA0","#137a55","#c8573a","#e8a0b4"],td:0,sk:0}},We=[],Le=[],Be=[],Je=null,Se=0,De=(M,A,k,u,v)=>{v=v||1,[[0,0,0,.34],[.38,.12,.08,.28],[-.34,.16,.06,.28],[.05,-.3,.1,.26]].forEach(([P,_,C,Z],J)=>ae(Z*v,u[J%3],M+P*v,A+_*v,k+C))};function nt(M,A,k,u){let v=new bt,P=ye[u.kulit||0],_=M==="P",C=_?k.bP:k.bL,Z=[],J=[],T=u.rambut||"#1b1713";ze.add(v),$(()=>{F(.3,.36,.75,C,0,.85,0),_?(F(.35,A==="lain"?.72:.5,.86,C,0,.05,0),A==="cina"&&(j(.1,.7,.04,pe,0,.85,.34),F(.505,.515,.08,pe,0,.12,0)),A==="india"&&(F(.51,.53,.12,pe,0,.08,0),L(.2,1,.05,pe,.12,.72,.33,0,0,.5)),A==="melayu"&&(F(.44,.47,.1,pe,0,.3,0),F(.37,.39,.09,pe,0,.82,0))):A==="melayu"?(F(.375,.41,.36,pe,0,.7,0),[0,1,2].forEach(ie=>ae(.035,pe,0,1.2+ie*.15,.34))):A==="cina"?(F(.37,.44,.6,C,0,.4,0),[0,1,2,3].forEach(ie=>j(.22,.04,.04,pe,0,.95+ie*.16,.34))):A==="india"?(F(.37,.42,.62,"#fff6e0",0,.3,0),j(.5,.06,.04,pe,0,.32,.4),L(.16,.95,.05,"#b3123a",-.12,.74,.33,0,0,-.45)):A==="lain"&&(j(.2,.4,.04,"#ffffff",0,1.18,.315),j(.07,.3,.05,"#8f1d2c",0,1.2,.33)),A==="dayak"&&(["#ffd43b","#e4002b","#ffffff","#1f6fd0","#ffd43b"].forEach((ie,O)=>F(.325+O*.012,.332+O*.012,.055,ie,0,1.42-O*.1,0)),F(.4,.42,.14,"#dfe5ee",0,.78,0),_&&[["#ffd43b",.5],["#1f6fd0",.36],["#ffffff",.22]].forEach(([ie,O])=>F(.47-O*.12,.48-O*.12,.07,ie,0,O,0))),A==="kdm"&&(j(.08,.72,.04,pe,0,.86,.34),F(.372,.382,.1,pe,0,.82,0),F(.385,.395,.05,"#c8102e",0,.72,0),F(.315,.325,.06,pe,0,1.48,0),_&&F(.49,.5,.1,pe,0,.12,0)),u.tudung?(ae(.34,"#ffffff",0,1.85,-.03,1.18),ae(.24,P,0,1.87,.14)):(ae(.27,P,0,1.85,0,1.1),ae(.275,T,0,1.97,-.06,.8),_&&ae(.29,T,0,1.77,-.12,1.15));let U=u.tudung?.37:.27;j(.05,.06,.03,"#111",-.09,1.84,U),j(.05,.06,.03,"#111",.09,1.84,U),j(.12,.03,.03,"#b03a4a",0,1.74,U),(A==="melayu"||A==="lain"&&_)&&(_?(F(.2,.23,.07,pe,0,2.18,.02),[-.16,-.08,0,.08,.16].forEach((ie,O)=>F(.005,.04,O===2?.24:.15,pe,ie,2.24,.1))):(F(.27,.29,.17,"#d6a324",0,2.02,0),L(.12,.42,.06,"#d6a324",.13,2.12,.06,0,0,-.45),L(.12,.28,.06,"#F2C230",-.02,2.14,.1,0,0,-.2))),A==="cina"&&(_?(ae(.15,T,0,2.2,-.06),[-1,1].forEach(ie=>{F(.02,.02,.4,pe,ie*.16,2.12,.02,0,ie*-.9),ae(.06,"#ff8a8a",ie*.2,2.14,.12)})):(F(.24,.27,.13,"#15151b",0,2.04,0),ae(.06,"#c8102e",0,2.2,0))),A==="india"&&(_?([-.2,-.1,0,.1,.2].forEach(ie=>ae(.07,ie?"#ffffff":"#ff9d1f",ie,2.13-Math.abs(ie)*.4,.06)),ae(.03,"#c8102e",0,1.97,.27)):(ae(.31,"#c8102e",0,2.06,-.02,.72),ae(.06,pe,0,2.12,.27),L(.05,.22,.04,"#ffffff",0,2.18,.22))),A==="dayak"&&(F(.27,.28,.13,_?"#dfe5ee":"#a9683a",0,2.03,0),_?[-.2,-.1,0,.1,.2].forEach(ie=>F(.004,.035,.34-Math.abs(ie)*.6,"#dfe5ee",ie,2.14,.1)):[-.5,-.25,0,.25,.5].forEach((ie,O)=>L(.07,.72,.03,O%2?"#ffffff":"#15151b",ie*.32,2.12,-.16,0,.22,-ie*.6))),A==="kdm"&&(_?(F(.24,.26,.08,pe,0,2.06,0),[-1,0,1].forEach(ie=>ae(.07,"#e4002b",ie*.15,2.18,.08))):(F(.26,.29,.18,"#c8102e",0,2.02,0),L(.34,.3,.05,"#c8102e",0,2.14,-.1,0,0,.5),j(.4,.04,.04,pe,0,2.06,.27)))},0,0,0,0,v),_&&(A==="melayu"||A==="lain")&&$(()=>L(.62,1.25,.05,"#ffffff",0,.85,-.36,0,.08),0,0,0,0,v),_||[-1,1].forEach(U=>{let ie=$(()=>{F(.13,.13,.8,A==="india"?"#fff6e0":A==="melayu"?C:"#22252e",0,-.8,0),L(.2,.09,.32,"#15151b",0,-.84,.06)},.15*U,.82,0,0,v);ie.userData.q=U,Z.push(ie)}),[-1,1].forEach(U=>{let ie=$(()=>{F(.09,.11,.55,C,0,-.55,0),ae(.1,P,0,-.6,0),_&&U>0&&De(0,-.62,.16,k.bunga,.42)},.37*U,1.5,0,0,v);ie.userData.q=U,J.push(ie)}),v.userData={j:M,kaki:Z,tgn:J},We.push(v)}function ge(M){M.traverse(A=>{A.geometry&&A.geometry.dispose(),A.material&&![I,g,x].includes(A.material)&&(A.material.map&&A.material.map.dispose(),A.material.dispose()),A.isInstancedMesh&&A.dispose()})}function ve(M){let A=Ue[M.tema]?M.tema:"lain",k=Ue[A],u=M.skala===1;Se=M.skala,ze&&(c.remove(ze),ge(ze)),ze=new bt,c.add(ze),We=[],Le=[],Be=[],Oe=9,c.background=new Ke(u?"#9fd8f0":M.skala?"#3a1b2c":"#f6ead2"),$(()=>{if(u){j(60,.3,60,"#5aa552",0,-.3,0);for(let J=0;J<40;J++)j(.8+Re(),.02,.4+Re()*.6,"#6bb862",(Re()-.5)*40,0,(Re()-.5)*40);j(16,.05,26,k.lantai,0,0,0)}else{j(24,.3,32,k.lantai,0,-.3,0);for(let J=0;J<12;J++)for(let T=0;T<16;T++)(J+T)%2&&j(2,.01,2,M.skala?"#d8c39a":"#efe0c0",-11+J*2,0,-15+T*2)}j(2.6,.07,20,k.karpet,0,.001,3.4),[-1.36,1.36].forEach(J=>j(.1,.08,20,pe,J,.001,3.4)),L(10,.35,4.6,k.pel,0,0,-8.1),L(8.4,.35,3.6,k.tirai,0,.35,-8.5),j(8.2,.05,.1,pe,0,.6,-6.68),j(9.8,.05,.1,pe,0,.25,-5.78)}),$(()=>{if(A==="india"){[[-3.2,-10],[3.2,-10],[-3.2,-7.2],[3.2,-7.2]].forEach(([J,T])=>{F(.2,.22,4.4,pe,J,.7,T);for(let U=0;U<8;U++)ae(.2,U%2?"#ff9d1f":"#ffd43b",J,1+U*.55,T+.16)}),L(7.2,.4,3.6,k.tirai,0,5.1,-8.6),L(6,.5,2.8,"#b3123a",0,5.5,-8.6),L(3.4,.6,1.8,pe,0,6,-8.6),ae(.4,pe,0,6.95,-8.6);for(let J=0;J<13;J++){let T=.35+Math.abs(Math.sin(J*.9))*.55;for(let U=0;U<Math.ceil(T/.2);U++)ae(.12,U%2?"#ff9d1f":"#ffd43b",-3+J*.5,5-U*.2,-6.75)}L(7,4.2,.2,"#c2410c",0,.7,-10.4)}else if(A==="dayak"||A==="kdm"){L(9,5.4,.3,A==="kdm"?"#c9a26b":"#8a5a2b",0,.6,-10.6);for(let J=0;J<18;J++)j(.1,5.3,.1,A==="kdm"?"#a77f4b":"#6b3f1c",-4.25+J*.5,.65,-10.4);for(let J=0;J<9;J++)for(let T=0;T<2;T++)L(.52,.52,.06,(A==="kdm"?["#c8102e","#15151b",pe]:["#e4002b","#ffd43b","#15151b"])[(J+T)%3],-3.6+J*.9,1.5+T*2.9,-10.32,0,0,.785);[-1,1].forEach(J=>{F(.24,.3,5.6,"#5b3010",J*4.6,.3,-9.9)}),L(10.6,.3,3.6,"#4a2510",0,6.05,-9.6,0,.3),[-1,1].forEach(J=>{F(.55,.55,.14,"#d9b13b",J*3.1,3.6,-10.1,Math.PI/2),ae(.17,pe,J*3.1,3.6,-9.95)})}else{L(8.4,5.2,.3,k.pel,0,.6,-10.6),F(4.2,4.2,.3,k.pel,0,5.65,-10.6,Math.PI/2,0,30),j(7.2,5,.2,k.tirai,0,.6,-10.35);{let T=new Et(3.6,3.6,.2,40);N(T,null,k.tirai,0,5.6,-10.35,0,Math.PI/2,0)}for(let T=0;T<9;T++)j(.09,5.2,.06,T%2?pe:k.pel,-3.2+T*.8,.65,-10.22);let J=15;for(let T=0;T<=J;T++){let U=Math.PI*T/J;De(Math.cos(U)*4.05,5.6+Math.sin(U)*4,-10.1,k.bunga,.85)}[1.2,2.6,4].forEach(T=>[-1,1].forEach(U=>De(U*4.05,T,-10.1,k.bunga,.8))),A==="cina"&&(F(1.15,1.15,.12,pe,0,5.2,-10.1,Math.PI/2,0,30),F(.95,.95,.16,"#c8102e",0,5.2,-10.08,Math.PI/2,0,30),[-1,1].forEach(T=>{j(.5,.09,.06,pe,T*.3,5.72,-9.96),j(.09,.42,.06,pe,T*.3,5.62,-9.96),j(.42,.34,.05,pe,T*.3,5.2,-9.97),j(.24,.16,.08,"#c8102e",T*.3,5.29,-9.97),j(.5,.08,.06,pe,T*.3,5.03,-9.96),j(.36,.28,.05,pe,T*.3,4.66,-9.97),j(.2,.13,.08,"#c8102e",T*.3,4.74,-9.97)}))}L(3.1,.55,1,k.sofa,0,.7,-8.9),L(3.3,1.5,.28,k.sofa,0,.7,-9.5),[-1.65,1.65].forEach(J=>{L(.3,.95,1.1,k.sofa,J,.7,-8.9),ae(.17,pe,J,1.72,-8.5)}),L(3.3,.1,.32,pe,0,2.2,-9.5),[-1,1].forEach(J=>{if(F(.36,.24,.7,pe,J*2.9,.7,-7.6),De(J*2.9,1.7,-7.6,k.bunga,1.1),A==="melayu"){F(.03,.03,1.1,pe,J*2.25,.7,-7.3);for(let T=0;T<3;T++)F(.34-T*.09,.36-T*.09,.1,T%2?"#fff":pe,J*2.25,1.3+T*.22,-7.3);ae(.1,"#e8718a",J*2.25,2.02,-7.3)}})}),u?($(()=>{[-6.8,6.8].forEach(J=>[-5,1,7,12].forEach(T=>F(.08,.08,5.2,"#ffffff",J,0,T)));for(let J=0;J<10;J++){let T=J%2?"#ffffff":k.karpet==="#ffffff"?"#9fb4d6":k.karpet;[-1,1].forEach(U=>L(7.3,.07,1.72,T,U*3.5,5.75,-4.2+J*1.72,0,0,U*-.2))}[[-11,-9],[11,-10],[-12,3],[12,2]].forEach(([J,T])=>{F(.16,.26,5.4,"#8a5a2b",J,0,T);for(let U=0;U<7;U++)L(2.4,.1,.5,U%2?"#2f8f4e":"#3aa65c",J+Math.cos(U*.9)*1.05,5.3,T+Math.sin(U*.9)*1.05,-U*.9,0,-.32)})}),$(()=>{[-1.4,1.4].forEach(J=>[-1,1].forEach(T=>F(.12,.12,1,"#5f3319",J*1.3,0,T))),L(5,2.2,3,"#b0713f",0,1,0),L(5.8,.2,2.3,"#7a2f22",0,3.6,.95,0,.6),L(5.8,.2,2.3,"#7a2f22",0,3.6,-.95,0,-.6),j(.9,1.2,.06,"#ffe9a0",-1.2,1.4,1.52),j(.9,1.7,.06,"#5f3319",.9,1,1.52)},-12.5,0,-14,.5)):($(()=>{L(24,10,.4,M.skala?"#f4ecda":"#fffaf0",0,0,-12),[-11.8,11.8].forEach(J=>L(.4,10,30,M.skala?"#efe3c8":"#fbf1dc",J,0,2)),M.skala?[-8,8].forEach(J=>[-9,-3.5,2,7.5].forEach(T=>{F(.4,.48,9,"#fffaf0",J,0,T),L(1.2,.4,1.2,pe,J,0,T),De(J,5.4,T+.5,k.bunga,.9)})):[-8.5,8.5].forEach(J=>{L(2.2,3,.1,"#bfe3f5",J,2.2,-11.7),L(.1,3,.14,"#ffffff",J,2.2,-11.65)})}),M.skala&&[2.8,-3.4].forEach(J=>$(()=>{F(.04,.04,1.4,"#d9b13b",0,.3,0),F(1.3,1,.16,"#d9b13b",0,.2,0,0,0,20);for(let T=0;T<10;T++){let U=T*Math.PI/5;ce(.16,"#fff6c9",Math.cos(U)*1.2,.5,Math.sin(U)*1.2)}},0,7.4,J))),A==="cina"&&$(()=>[-5.2,5.2].forEach(J=>[-6.4,-1,4.4].forEach(T=>{F(.02,.02,1,"#111",J,5,T),ae(.5,"#d7182f",J,4.6,T,.85),F(.26,.26,.1,pe,J,4.98,T),F(.26,.26,.1,pe,J,4.12,T),F(.05,.02,.4,pe,J,3.72,T)})));let v=[pe,"#f8fafc","#e8a0b4","#7fc6b0","#c9b6f2"],P=[3,5,6][M.skala],_=[1,2,2][M.skala];[-1,1].forEach(J=>{for(let T=0;T<P;T++)for(let U=0;U<_;U++){let ie=J*(2.9+U*1.45),O=-3+T*1.8,ue=Math.floor(Re()*12),re=(ue+U+T)%2,he=k.tamu[(ue+T)%6],X=$(()=>{L(.75,.12,.7,u?"#e4002b":"#d9b13b",0,.3,0),L(.75,.85,.12,u?"#e4002b":"#d9b13b",0,.42,-.36),xe(he,ue%4,{duduk:1,tanpaLengan:1,panjang:re,td:re&&Re()<k.td?v[ue%5]:null,songkok:!re&&Re()<k.sk})},ie,0,O,-J*.75+Math.PI);[-1,1].forEach(w=>{let W=$(()=>{F(.08,.08,.5,he,0,-.25,.22,-1.1),ae(.1,ye[ue%4],0,.12,.5)},.28*w,1.05,.12,0,X);W.userData.q=w,W.userData.f=Re()*6,Le.push(W)})}}),M.skala&&k.alat&&[-1,1].forEach(J=>{for(let T=0;T<3;T++){let U=8.4+T*1.5,ie=J*2.5,O=$(()=>{xe(k.alat==="kompang"?"#ffffff":k.bL==="#fff6e0"?"#e07b00":"#c8102e",T,{tanpaLengan:1,songkok:k.sk>0}),k.alat==="kompang"?(F(.4,.36,.14,"#fff8e3",-.3,1.28,.42,Math.PI/2-.2),F(.42,.42,.06,"#8a5a2b",-.3,1.32,.36,Math.PI/2-.2)):k.alat==="gendang"?(F(.42,.34,.7,"#c8102e",0,.75,.7),F(.44,.44,.06,"#fff8e3",0,1.45,.7),F(.43,.43,.05,pe,0,1.38,.7)):([-.55,.55].forEach(ue=>F(.05,.05,1.7,"#5b3010",ue,0,.75)),F(.05,.05,1.2,"#5b3010",0,1.1,.75,0,Math.PI/2),F(.42,.42,.1,"#d9b13b",0,.95,.75,Math.PI/2),ae(.12,pe,0,1,.84))},ie,0,U,-J*1.15);[-1,1].forEach(ue=>{let re=$(()=>{F(.08,.08,.5,"#ffffff",0,-.25,.22,-1.1),ae(.1,ye[T],0,.12,.5)},.3*ue,1.25,.12,0,O);re.userData.q=ue,re.userData.f=T*.15,Be.push(re)})}}),nt("L",A,k,M.L),nt("P",A,k,M.P);let C=[120,260,420][M.skala];Je=new mn(new kt(.18,.14),new dt({side:Yt}),C),Je.userData.d=[...Array(C)].map(()=>[(Re()-.5)*11,Re()*9,-9.6+Re()*9,Re()*6.28,.6+Re()*.8]);let Z=new Ke;for(let J=0;J<C;J++)Je.setColorAt(J,Z.set([k.bunga[0],k.bunga[1],k.bunga[2],"#FFE45C"][J%4]));Je.visible=!1,Je.frustumCulled=!1,ze.add(Je)}let Pe=M=>(M=Math.max(0,Math.min(1,M)),M*M*(3-2*M)),Ie=4.2,Ce=5.6,Ve=7.6,ke=0,et=!1,Qe=new se,Ye=new se;function te(M,A,k){h.position.copy(M),h.fov=k,h.updateProjectionMatrix(),h.lookAt(A)}function mt(M,A){let k=Math.min(1,M/Ie),u=9.5-k*16.7,v=u>-5.7?0:u>-6.6?.35:.7,P=M<Ie?1:0,_=Pe((M-Ie)/.6),C=Pe((M-Ie-.5)/.7);if(We.forEach(T=>{let U=T.userData.j==="L"?1:-1;T.position.set(U*(.48+C*.14),v+P*Math.abs(Math.sin(M*6))*.035-C*.27,u-C*1.38),T.rotation.y=Math.PI*(1-_),T.userData.kaki.forEach(ie=>{ie.rotation.x=P*Math.sin(M*6)*.42*ie.userData.q-C*1.45}),T.userData.tgn.forEach(ie=>{let O=ie.userData.q;ie.rotation.x=-P*Math.sin(M*6)*.2*O-C*.75,ie.rotation.z=O*.15,M>Ve&&U*O<0&&(ie.rotation.x=-C*.75-(.5+.5*Math.sin(A*1.4))*.1)})}),Le.forEach(T=>{T.rotation.y=-T.userData.q*(M>Ce?.32+.3*Math.abs(Math.sin(A*9+T.userData.f)):.1)}),Be.forEach(T=>{T.rotation.x=Math.abs(Math.sin(A*7+T.userData.f+T.userData.q))*-.5+.1}),Je.visible=M>Ce&&!n,Je.visible&&(Je.userData.d.forEach((T,U)=>{let ie=((T[1]-(M-Ve)*T[4]*1.1)%9+9)%9;D.compose(b.set(T[0]+Math.sin(A*1.2+T[3])*.3,ie,T[2]),K.setFromEuler(G.set(A*1.6+T[3],A+T[3],0)),z),Je.setMatrixAt(U,D)}),Je.instanceMatrix.needsUpdate=!0),Xe)return;let Z=h.aspect<1,J=Z?1.3:1;if(M<2.4){let T=M/2.4;te(Qe.set(2.2-T,2.6+T*.5,u-5.2*J+T),Ye.set(0,1.4,u),42)}else if(M<Ie+.3){let T=Pe((M-2.4)/1.8);te(Qe.set(-1.8+T*1.2,3.4,u+6.4*J),Ye.set(0,1.9+T*.4,u-4),44)}else{let T=Pe((M-Ie-.3)/2.6);te(Qe.set((1-T)*2.4,3.1-T*.3,-8.4+(7.2+T*1.6)*J),Ye.set(0,2.25+(Z?.5:.3)*T,-8.6),Z?48:40)}}let Xe=!1,at=null,Fe=!1,st=0,qe=[],Ze=!1,q=!1,S={fps:0};function oe(){Xe||(Xe=!0,at=new Pn(h,e),at.target.set(0,2.3,-8.6),at.enablePan=!1,at.minDistance=4,at.maxDistance=19,at.minPolarAngle=.5,at.maxPolarAngle=1.52,at.minAzimuthAngle=-1.25,at.maxAzimuthAngle=1.25,at.update(),at.addEventListener("change",de))}function de(){!Fe&&!s&&Ze&&(Fe=!0,requestAnimationFrame(y))}function y(M){if(Fe=!1,s)return;let A=M-st;if(st=M,A>0&&A<400){if(qe.push(A),qe.length>=24){let k=1e3*qe.length/qe.reduce((u,v)=>u+v,0);if(qe=[],S.fps=Math.round(k),k<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(k<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(S.fps),s))return}else r=0}}else qe=[];ke+=Math.min(.05,Math.max(0,A/1e3)),H(),!s&&!document.hidden&&!(n&&et)&&de()}function H(){mt(ke,ke),a.render(c,h),ke>Ce&&!q&&(q=!0,i.sorak&&i.sorak()),ke>=Ve&&!et&&(et=!0,oe(),i.kad())}function Y(){let M=t.getBoundingClientRect();s||!M.width||!M.height||(a.setSize(M.width,M.height,!1),h.aspect=M.width/M.height,h.updateProjectionMatrix(),Ze&&(mt(ke,ke),a.render(c,h)))}let E=new ResizeObserver(Y);return E.observe(t),Y(),document.addEventListener("visibilitychange",de),e.addEventListener("webglcontextlost",M=>{M.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(S,{pasang:M=>{ve(M),ke=n?Ve:0,et=q=!1,Ze=!0,st=0,de()},langkau:()=>{ke<Ve&&(ke=Ve,de())},ke:M=>{ke=M,de()},masa:()=>ke,gambar:()=>(mt(ke,ke),a.render(c,h),e.toDataURL("image/jpeg",.9)),mati:()=>{s=!0,E.disconnect(),at&&at.dispose(),document.removeEventListener("visibilitychange",de),ze&&ge(ze),[I,g,x,m].forEach(M=>M.dispose()),a.dispose()}})}var Z1="#111111";function sf(i){let e=i.kanvas,t=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new rn({canvas:e,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new tn,h=new Lt(34,1,.1,300),d=new nn(16777215,14203274,2);c.add(d);let f=new Vt(16773320,1.7);f.position.set(7,12,9),c.add(f);let p=new Vt(16769696,1.2);p.position.set(0,7,-14),c.add(p);let m=new qt(new Uint8Array([120,195,255]),3,1,$t);m.needsUpdate=!0;let I=new Jt({vertexColors:!0,gradientMap:m}),g=new dt({color:Z1,side:Rt}),x=new dt({vertexColors:!0}),R=null,V=.05,D=new xt,K=new Ft,G=new jt,b=new se,z=new se(1,1,1);function ne(w,W){let Q=new Ke(W),le=w.attributes.position.count,Te=new Float32Array(le*3);for(let Ne=0;Ne<le;Ne++)Te[Ne*3]=Q.r,Te[Ne*3+1]=Q.g,Te[Ne*3+2]=Q.b;return w.setAttribute("color",new zt(Te,3)),w}function N(w,W,Q,le,Te,Ne,Ee,we,Ge,tt){D.compose(b.set(le,Te,Ne),K.setFromEuler(G.set(we||0,Ee||0,Ge||0)),z),w.applyMatrix4(D),ne(w,Q),(tt?R.n:R.g).push(w),W&&(W.applyMatrix4(D),R.h.push(W))}let L=(w,W,Q,le,Te,Ne,Ee,we,Ge,tt)=>N(new ot(w,W,Q),new ot(w+V*2,W+V*2,Q+V*2),le,Te,Ne+W/2,Ee,we,Ge,tt),j=(w,W,Q,le,Te,Ne,Ee,we)=>N(new ot(w,W,Q),null,le,Te,Ne+W/2,Ee,we),ee=(w,W,Q,le,Te,Ne,Ee,we)=>N(new ot(w,W,Q),null,le,Te,Ne+W/2,Ee,we,0,0,1),ce=(w,W,Q,le,Te)=>N(new Mt(w,8,6),null,W,Q,le,Te,0,0,0,1),F=(w,W,Q,le,Te,Ne,Ee,we,Ge,tt)=>N(new Et(w,W,Q,tt||12),new Et(w+V,W+V,Q+V*2,tt||12),le,Te,Ne+Q/2,Ee,0,we,Ge),ae=(w,W,Q,le,Te,Ne)=>{let Ee=new Mt(w,14,10),we=new Mt(w+V,14,10);Ne&&(Ee.scale(1,Ne,1),we.scale(1,Ne,1)),N(Ee,we,W,Q,le,Te)};function $(w,W,Q,le,Te,Ne){let Ee=R;R={g:[],h:[],n:[],t:[]},w();let we=new bt;return[["g",I],["h",g],["n",x]].forEach(([Ge,tt])=>{R[Ge].length&&we.add(new ht(Gt(R[Ge]),tt))}),R.t.forEach(Ge=>we.add(Ge)),we.position.set(W||0,Q||0,le||0),we.rotation.y=Te||0,(Ne||ze).add(we),R=Ee,we}function _e(w,W,Q,le,Te,Ne,Ee){let we=document.createElement("canvas"),Ge=110;we.width=Math.round(w*Ge),we.height=Math.round(W*Ge),Ne(we.getContext("2d"),we.width,we.height);let tt=new an(we);tt.colorSpace=Ut,tt.anisotropy=4;let ft=new ht(new kt(w,W),new dt({map:tt}));ft.position.set(Q,le,Te),ft.rotation.y=Ee||0,R.t.push(ft)}let fe=(w,W,Q,le,Te,Ne)=>{w.fillStyle=Ne,w.font=`800 ${Te}px PJS, sans-serif`,w.textAlign="center",w.textBaseline="middle",w.fillText(W,Q,le)},ye=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],Oe=7,Re=()=>(Oe=Oe*16807%2147483647)/2147483647,ze;function xe(w,W,Q){Q=Q||{};let le=Q.duduk?.5:.85;Q.duduk?L(.4,.16,.5,"#2b2f3a",0,.42,.22):(F(.13,.13,.85,"#2b2f3a",-.14,0,0),F(.13,.13,.85,"#2b2f3a",.14,0,0)),F(.3,.36,.75,w,0,le,0),Q.tanpaLengan||(F(.09,.09,.55,w,-.4,le+.12,.12,-.5),F(.09,.09,.55,w,.4,le+.12,.12,-.5)),Q.td?(ae(.33,Q.td,0,le+1,-.03,1.15),ae(.24,ye[W],0,le+1.02,.13)):(ae(.27,ye[W],0,le+1,0,1.1),ae(.275,"#1b1713",0,le+1.12,-.06,.8),Q.songkok&&F(.26,.28,.24,"#15151b",0,le+1.15,0)),j(.05,.06,.03,"#111",-.09,le+1,Q.td?.36:.27),j(.05,.06,.03,"#111",.09,le+1,Q.td?.36:.27)}let pe="#F2C230",Ue=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#c8573a","#0b6470"],We=[pe,"#f8fafc","#e8a0b4","#7fc6b0","#c9b6f2"];function Le(w){w.traverse(W=>{W.geometry&&W.geometry.dispose(),W.material&&![I,g,x].includes(W.material)&&(W.material.map&&W.material.map.dispose(),W.material.dispose()),W.isInstancedMesh&&W.dispose()})}let Be=null,Je=[],Se=[],De={},nt=null,ge=null,ve="pecah";function Pe(w,W,Q,le,Te,Ne,Ee){Ee=Ee||{};let we=$(()=>{xe(Te,Ne,{tanpaLengan:1,td:Ee.td,songkok:Ee.songkok}),Ee.panjang&&F(.36,.48,.85,Te,0,.05,0),Ee.helmet&&(ae(.3,Ee.helmet,0,Ee.td?1.98:1.97,0,.72),F(.38,.38,.05,Ee.helmet,0,1.98,.04)),Ee.tali&&j(.07,.32,.04,Ee.tali,0,1.2,.35)},w,W,Q,le);return we.userData.tgn=[-1,1].map(Ge=>{let tt=$(()=>{F(.09,.11,.55,Te,0,-.55,0),ae(.1,ye[Ne],0,-.6,0),Ee.cangkul&&Ge>0&&(F(.03,.03,1.15,"#7a4524",0,-1.35,.1),L(.26,.32,.05,"#d9b13b",0,-1.62,.1))},.37*Ge,1.5,0,0,we);return tt.userData.q=Ge,tt}),we}function Ie(w,W,Q){F(.14*Q,.22*Q,1.6*Q,"#7a4b25",w,0,W),ae(1.05*Q,"#2f8f4e",w,2.2*Q,W,.9),ae(.75*Q,"#3aa65c",w+.6*Q,2.7*Q,W+.2,.9)}function Ce(w,W,Q,le){F(.05,.06,le||4.2,"#e9edf2",w,0,W),ae(.09,pe,w,(le||4.2)+.05,W),L(1.25,.75,.05,Q,w+.66,(le||4.2)-.85,W)}function Ve(w,W,Q,le,Te,Ne,Ee,we){L(w+.3,W+.3,.14,"#111",Q,le,Te-.1),_e(w,W,Q,le+W/2+.15,Te,(Ge,tt,ft)=>{Ge.fillStyle=we,Ge.fillRect(0,0,tt,ft),Ge.fillStyle=pe,Ge.fillRect(0,ft*.87,tt,ft*.05);let Pt=ft*(Ee?.27:.4);for(Ge.font=`800 ${Pt}px PJS, sans-serif`;Ge.measureText(Ne).width>tt*.92&&Pt>12;)Pt-=2,Ge.font=`800 ${Pt}px PJS, sans-serif`;if(fe(Ge,Ne,tt/2,ft*(Ee?.3:.45),Pt,"#fff"),Ee){let cn=ft*.24;for(Ge.font=`800 ${cn}px PJS, sans-serif`;Ge.measureText(Ee).width>tt*.92&&cn>12;)cn-=2,Ge.font=`800 ${cn}px PJS, sans-serif`;fe(Ge,Ee,tt/2,ft*.63,cn,"#FFE45C")}})}function ke(w,W,Q,le,Te,Ne){for(let Ee=0;Ee<w;Ee++)for(let we=0;we<W;we++){let Ge=we-(W-1)/2,tt=Ge*1.45+Math.sign(Ge)*1.1,ft=Math.floor(Re()*40),Pt=(ft+we+Ee)%2,cn=Ue[(ft+Ee)%7],ns=$(()=>{Ne&&(L(.75,.12,.7,Ne,0,.3,0),L(.75,.85,.12,Ne,0,.42,-.36)),xe(cn,ft%4,{duduk:1,tanpaLengan:1,td:Pt&&Re()<.6?We[ft%5]:null,songkok:!Pt&&Re()<.35})},tt,0,Q+Ee*le,Te);et(ns,cn,ft%4)}}function et(w,W,Q){[-1,1].forEach(le=>{let Te=$(()=>{F(.08,.08,.5,W,0,-.25,.22,-1.1),ae(.1,ye[Q],0,.12,.5)},.28*le,1.05,.12,0,w);Te.userData.q=le,Te.userData.f=Re()*6,Se.push(Te)})}function Qe(w,W,Q,le){return $(()=>{for(let Te=0;Te<Q;Te++)L(.7,.1,.7,"#e08a00",0,Te,0),[-.3,.3].forEach(Ne=>[-.3,.3].forEach(Ee=>j(.09,1,.09,"#e08a00",Ne,Te,Ee))),j(.06,1.2,.06,"#c87400",0,Te,.34);L(1.1,.9,1.1,pe,0,Q,0),L(7.5,.35,.4,"#e08a00",2.4,Q+.9,0),L(1.2,.8,.7,"#555c66",-1.8,Q+.4,0),F(.03,.03,2.6,"#111",5.2,Q-1.7,0),L(.9,.5,.7,"#9aa3ad",5.2,Q-2.2,0),F(.04,.04,1.4,"#111",0,Q+1.2,0)},w,0,W,le)}function Ye(){[[-14,13,-34,1.5],[6,15,-38,1.9],[17,12,-32,1.3]].forEach(([w,W,Q,le])=>{[[0,0,1.5],[1.6,.2,1.1],[-1.6,.1,1.1]].forEach(([Te,Ne,Ee])=>N(new Mt(Ee*le,12,8),null,"#ffffff",w+Te*le,W+Ne*le,Q))})}let te=(w,W,Q,le,Te,Ne,Ee,we,Ge)=>{L(w,W,Q,le,Te,Ne,Ee);for(let tt=0;tt<we;tt++)for(let ft=0;ft<Ge;ft++)j(w/Ge*.62,W/we*.5,.05,"#bfe3f5",Te-w/2+w/Ge*(ft+.5),Ne+W/we*(tt+.28),Ee+Q/2+.06)},mt={rel(){L(26,.5,3.4,"#9aa3ad",0,1.6,-12);for(let w=0;w<6;w++)F(.5,.6,1.6,"#c3cad2",-11+w*4.4,0,-12);[-.7,.7].forEach(w=>j(26,.12,.14,"#555c66",0,2.1,-12+w)),De.tren=$(()=>{[0,1,2].forEach(Q=>{L(5.2,1.9,2.1,"#ffffff",-Q*5.5,.15,0),j(5,.55,.06,"#0b3b8c",-Q*5.5,1.05,1.1),j(5.2,.18,.07,"#c8102e",-Q*5.5,.55,1.1)});let w=new Mt(1,14,10),W=new Mt(1.05,14,10);w.scale(2.6,.95,1.05),W.scale(2.6,.95,1.05),N(w,W,"#ffffff",2.6,1.1,0),L(.9,.4,1.5,"#0b3b8c",3.7,1.3,0)},3,2.15,-12)},lapangan(){te(15,3,4.4,"#e9edf2",-3,0,-13.5,2,11),L(16,.35,5.4,"#0b6470",-3,3,-13.5),F(.8,1.1,6.6,"#f4f6f8",7.4,0,-14),F(1.8,1.3,1.3,"#0b6470",7.4,6.6,-14),F(2,2,.25,"#fff",7.4,7.9,-14),De.pesawat=$(()=>{let w=new ni(.62,4.6,6,12),W=new ni(.67,4.6,6,12);N(w,W,"#ffffff",0,0,0,0,0,Math.PI/2),L(1.2,.1,6.4,"#c3cad2",.1,-.15,0),L(.8,1.5,.1,"#c8102e",-2.5,.4,0),L(.6,.08,2.2,"#c8102e",-2.5,.3,0),[-1.6,1.6].forEach(Q=>F(.2,.2,.8,"#0b3b8c",.4,-.75,Q,0,Math.PI/2))},0,9,-15)},pelabuhan(){j(40,.12,14,"#3a8fc0",0,.01,-18),L(22,.5,4,"#b9c0c8",0,0,-10.8),[-6,3].forEach(w=>{[[-1.4,0],[1.4,0]].forEach(([W])=>{L(.3,6,.3,"#c8102e",w+W,.5,-10),L(.3,6,.3,"#c8102e",w+W,.5,-12)}),L(3.4,.5,2.6,"#c8102e",w,6.4,-11),L(.5,.4,9,"#c8102e",w,6.9,-13)}),L(13,1.7,3.4,"#15151b",1,.3,-17),L(13.2,.3,3.6,"#c8102e",1,0,-17),L(1.8,2.6,2.6,"#fff",-4.4,2,-17);for(let w=0;w<6;w++)for(let W=0;W<2;W++)L(1.5,.8,2.6,["#F2C230","#0b3b8c","#137a55","#c8573a"][(w+W)%4],-2+w*1.6,2+W*.85,-17)},ai(){te(5,7,4,"#1f3a93",-4,0,-13,6,4),te(6,4.4,4,"#e9edf2",2.4,0,-13,3,5);for(let w=0;w<6;w++)ee(.12,6.4,.1,w%2?"#7cf0ff":"#c9b6f2",-6.2+w*.9,.3,-10.9);F(1.2,1.5,.5,"#c3cad2",2.4,4.4,-13),De.pinggan=$(()=>{let w=new Mt(1.4,16,8,0,6.29,0,1.1),W=new Mt(1.45,16,8,0,6.29,0,1.1);w.scale(1,-.7,1),W.scale(1,-.7,1),N(w,W,"#ffffff",0,1.4,0,0,.7),F(.05,.05,1,"#c8102e",0,.7,.4,.7)},2.4,4.8,-13)},hospital(){te(12,6,4.4,"#ffffff",0,0,-13,4,9),L(4,7.4,4.8,"#e9f6f0",0,0,-12.9),L(.7,2.2,.1,"#137a55",0,4.8,-10.4),L(2.2,.7,.1,"#137a55",0,5.55,-10.4),L(4.6,.25,2,"#137a55",0,1.9,-9.8),[-2,2].forEach(w=>F(.1,.1,1.9,"#137a55",w,0,-9)),Xe(-5.6,-8.6,"#ffffff","#137a55")},sekolah(){te(15,4,3.2,"#ffe9a0",0,0,-13,2,10),L(16,.3,4.2,"#c8573a",0,4,-12.8),L(16,.8,2.2,"#c8573a",0,4.2,-13),j(15,.14,.2,"#137a55",0,2,-11.2),Ce(-5.4,-9.2,"#c8102e",5),L(2.6,1.7,.1,"#15151b",0,1.1,-10.9),ee(2.3,1.4,.06,"#7cf0ff",0,1.25,-10.82)},solar(){for(let w=0;w<4;w++)for(let W=0;W<6;W++){let Q=-8.4+W*3.35,le=-9.6-w*2.3;F(.08,.08,.9,"#777",Q,0,le),L(2.9,.1,1.7,"#12307a",Q,.95,le,0,.55);for(let Te=0;Te<3;Te++)N(new ot(.04,.02,1.66),null,"#8fb7ff",Q-.9+Te*.9,1.07,le,0,.55)}De.kincir=[[-9,-20],[8.6,-21]].map(([w,W])=>(F(.16,.28,7.4,"#fff",w,0,W),[w,W]))},angkasa(){F(3,3.4,.5,"#9aa3ad",0,0,-13),De.roket=$(()=>{F(.85,.95,5.4,"#ffffff",0,0,0),N(new ii(.88,1.9,14),new ii(.95,2,14),"#c8102e",0,6.3,0),F(.96,.97,.5,"#0b3b8c",0,3.6,0),ae(.32,"#bfe3f5",0,4.5,.68),[0,1,2,3].forEach(w=>{let W=w*Math.PI/2+.78;L(.12,1.6,1,"#c8102e",Math.sin(W)*1.1,0,Math.cos(W)*1.1,W)}),F(.5,.75,.5,"#444",0,-.45,0)},0,.95,-13),[-2.6].forEach(w=>{for(let W=0;W<8;W++)L(.9,.1,.9,"#e08a00",w,.5+W,-13),[-.35,.35].forEach(Q=>[-.35,.35].forEach(le=>j(.1,1,.1,"#e08a00",w+Q,.5+W,-13+le)))}),te(5,2.6,3,"#e9edf2",7,0,-14,2,4)},jalan(){L(26,.5,4.4,"#555c66",0,2.6,-12);for(let w=0;w<9;w++)j(1.4,.02,.14,"#fff",-11+w*2.8,3.11,-12);[-2.1,2.1].forEach(w=>L(26,.5,.15,"#c3cad2",0,3.1,-12+w));for(let w=0;w<5;w++)F(.55,.7,2.6,"#c3cad2",-10+w*5,0,-12);De.kereta=[$(()=>Xe(0,0,"#c8102e"),-4,3.1,-11),$(()=>Xe(0,0,"#1f3a93"),4,3.1,-13)]},rumah(){for(let w=0;w<2;w++)for(let W=0;W<5;W++){let Q=-8+W*4,le=-11-w*4.4,Te=["#ffe9a0","#bfe3f5","#f7c8b8","#cfe9c8","#e4d5f5"][(W+w)%5];L(3,2.2,2.8,Te,Q,0,le),[-1,1].forEach(Ne=>L(3.4,.16,1.9,"#a5402c",Q,2.35,le+Ne*.8,0,Ne*.55)),L(.6,1.3,.08,"#7a4524",Q-.6,0,le+1.42),L(.8,.6,.08,"#ffffff",Q+.6,.9,le+1.42)}},taman(){for(let w=0;w<14;w++)Ie(-10+w*7.3%20,-10-w*3.1%8,.9+w%3*.3);j(9,.06,4,"#3a8fc0",0,.02,-10),L(3.4,.15,1.2,"#b0713f",0,.5,-10),[-1.6,1.6].forEach(w=>F(.08,.08,1.2,"#7a4524",w,0,-9.4))},kilang(){te(8,4,4.6,"#e9edf2",-3,0,-13,2,6),[0,1,2,3].forEach(w=>L(1.9,.9,4.6,"#0b6470",-6+w*2,4,-13,0,0,.25)),te(4,6.6,4,"#1f3a93",4.4,0,-13.4,5,3),[-1,1].forEach(w=>F(.4,.5,7.4,"#c3cad2",8+w*.8,0,-14))}};function Xe(w,W,Q,le){L(2.2,.6,1.1,Q,w,.25,W),L(1.3,.5,1,le?Q:"#bfe3f5",w-.1,.85,W),le&&j(2.2,.16,.05,le,w,.5,W+.6),[-.7,.7].forEach(Te=>[-.5,.5].forEach(Ne=>F(.24,.24,.16,"#15151b",w+Te,.1,W+Ne,Math.PI/2)))}let at={lebuh:"jalan",banjir:"pelabuhan",air:"kilang",rumah:"rumah",transit:"jalan",jagaan:"hospital",teknologi:"ai",logistik:"pelabuhan",agro:"solar",pelancongan:"taman",rimba:"taman",kemahiran:"sekolah"};function Fe(w){let W=document.createElement("canvas");W.width=1024,W.height=400;let Q=new an(W);Q.colorSpace=Ut;let le=new ht(new kt(9.6,3.75),new dt({map:Q}));le.position.set(0,6.1,-11.55),ze.add(le),ge={g:W.getContext("2d"),t:Q,m:w,n:-1},st(0)}function st(w){if(!ge||ge.n===w)return;ge.n=w;let W=ge.g,Q=ge.m.kira,le=Q.s+Q.b+Q.k;W.fillStyle="#0d1b26",W.fillRect(0,0,1024,400);for(let we=0;we<le;we++){let Ge=34+we%28*34.3,tt=26+Math.floor(we/28)*36;W.fillStyle=we>=w?"#2b3c4b":we<Q.s?"#2fbf71":we<Q.s+Q.b?"#e5484d":"#f2c14e",W.fillRect(Ge,tt,26,25)}let Te=Math.min(w,Q.s),Ne=Math.max(0,Math.min(w-Q.s,Q.b)),Ee=Math.max(0,w-Q.s-Q.b);[[Te,"#2fbf71",200],[Ne,"#ff6b6f",512],[Ee,"#f2c14e",824]].forEach(([we,Ge,tt])=>{W.fillStyle=Ge,W.fillRect(tt-74,317,34,34),fe(W,String(we),tt+26,338,66,"#ffffff")}),ge.t.needsUpdate=!0}function qe(w){c.background=new Ke("#24465e"),Oe=5,$(()=>{j(30,.3,40,"#2b5a78",0,-.3,4),j(3,.03,26,"#1f7a55",0,0,6),L(30,13,.4,"#2f5d7c",0,0,-12.4),L(11.5,12.4,.3,"#d6a324",0,0,-12);for(let W=0;W<23;W++)j(.09,12.3,.06,"#b98612",-5.5+W*.5,0,-11.82);[-14.8,14.8].forEach(W=>L(.4,13,40,"#2f5d7c",W,0,4));for(let W=0;W<9;W++)[-1,1].forEach(Q=>j(.12,11,.5,"#3f7596",Q*14.5,.5,-9+W*3.4));L(11,.5,6,"#22543d",0,0,-9),L(8,.5,3,"#1b4532",0,.5,-10.2),L(7.4,1.25,1,"#1f7a55",0,1,-9.6),j(7.4,.1,.06,pe,0,2.05,-9.08)}),w.jenis!=="undi"?$(()=>{F(1.85,1.85,.16,"#dcecff",0,7.3-.08,-11.7,Math.PI/2,0,36);let W=(Q,le,Te,Ne,Ee)=>N(Q,null,"#3b6ea8",le,Te,-11.56,0,0,Ee||0);[1.8,1.25,.65].forEach(Q=>{let le=new An(1.8,.035,6,40);le.scale(Q/1.8,1,1),W(le,0,7.3)}),[-.95,0,.95].forEach(Q=>W(new ot(2*Math.sqrt(3.24-Q*Q),.06,.04),0,7.3+Q)),W(new ot(.06,3.6,.04),0,7.3)}):Fe(w),[-1.9,0,1.9].forEach((W,Q)=>{$(()=>{L(.9,1.6,.2,"#8f5a2b",0,.9,-.5),xe(["#22252e","#1f3a93","#6B3FA0"][Q],(Q+1)%4,{duduk:1,td:Q===2?"#c9b6f2":null})},W,1,-10.5)}),$(()=>{[-1,1].forEach(W=>{for(let Q=0;Q<9;Q++)Ce(W*(6.4+Q*.85),-11.2,[["#c8102e","#0b3b8c","#137a55",pe,"#e07b00","#6B3FA0","#7cc4e8","#ffffff","#15151b"][(Q+(W>0?4:0))%9]][0],4.6)})});for(let W=0;W<7;W++)[-1,1].forEach(Q=>{for(let le=0;le<4;le++){let Te=Q*(2.6+le*1.7),Ne=-2.2+W*2.3,Ee=Math.floor(Re()*40),we=Ue[Ee%7],Ge=W===1&&Q>0&&le===0,tt=$(()=>{L(1.55,.8,.5,"#8f5a2b",0,0,.85),L(.62,.22,.06,Ge?"#ffffff":"#dcecff",0,.8,1.02),Ge&&j(.62,.07,.07,"#c8102e",0,.82,1.02),L(.7,.9,.12,"#1f3f55",0,.4,-.34),xe(Ge?"#1f3a93":we,Ee%4,{duduk:1,tanpaLengan:1,td:!Ge&&Ee%5===0?We[Ee%5]:null,songkok:Ge})},Te,0,Ne,Math.PI-Q*-.12);if(et(tt,Ge?"#1f3a93":we,Ee%4),w.jenis==="undi"){let ft=$(()=>ce(.09,"#ffffff",.55,.9,1),0,0,0,0,tt);ft.visible=!1,Je.push(ft)}}});w.jenis==="ucap"&&($(()=>{L(1.5,1.15,.8,"#1f7a55",0,.5,-6.6),L(1.7,.1,1,"#15151b",0,1.65,-6.6),_e(1.2,.42,0,1.25,-6.17,(W,Q,le)=>{W.fillStyle="#fff",W.fillRect(0,0,Q,le),fe(W,"MALAYSIA",Q/2,le/2,le*.5,"#111")}),[-.3,.3].forEach(W=>{F(.02,.02,.4,"#111",W,1.75,-6.4,.3),ae(.06,"#111",W,2.14,-6.28)}),L(2.6,.25,1.6,"#1b4532",0,.5,-7.5)}),Be=Pe(0,.75,-7.4,0,w.baju,w.saya.kulit||0,{td:w.saya.tudung,songkok:w.saya.songkok,panjang:w.saya.jan,tali:w.saya.jan?null:"#c8102e"}))}function Ze(w){ve=w.jenis,ze&&(c.remove(ze),Le(ze)),ze=new bt,c.add(ze),Be=null,Je=[],Se=[],De={},ge=null,nt=null,Oe=11;let W=w.saya||{},Q={td:W.tudung,songkok:W.songkok,panjang:W.jan};if(w.baju=w.baju||(W.jan?"#6B3FA0":"#1f3a93"),ve==="ucap"||ve==="undi"){qe(w);return}let le=ve==="pecah";c.background=new Ke(le?"#a8dcf5":"#ffdcae"),$(()=>{j(90,.3,90,le?"#d9b98a":"#7fb56a",0,-.3,-10),j(17,.03,20,le?"#c9a472":"#d5dae0",0,0,2),Ye(),[-13,-10.6,10.8,13.4].forEach((Ee,we)=>Ie(Ee,-4+we%2*5,1.1))}),le?($(()=>{for(let Ee=0;Ee<60;Ee++)ae(.12+Re()*.22,"#b0834f",(Re()-.5)*26,0,-5-Re()*14,.5);L(24,.1,.1,"#e08a00",0,1.1,-5.6);for(let Ee=0;Ee<13;Ee++)L(.12,1.3,.12,"#fff",-12+Ee*2,0,-5.6),Ee<12&&L(1.9,.3,.06,Ee%2?"#e08a00":"#ffffff",-11+Ee*2,.55,-5.6)}),De.kren=[Qe(-8.5,-14,9,.3),Qe(8.5,-17,11,2.7)],$(()=>{L(2.6,1.2,1.7,pe,0,.75,0),L(1.1,1.1,1.3,"#bfe3f5",-.5,1.95,0),L(3,.7,.6,"#333",0,.1,-.85),L(3,.7,.6,"#333",0,.1,.85),L(2.6,.3,.4,pe,1.9,2.3,0,0,0,.5),L(1.7,.28,.36,pe,3.2,1.6,0,0,0,-1.1),L(.8,.7,.9,"#777",3.6,.5,0)},6.6,0,-8.4,-.5),$(()=>{[-6.2,6.2].forEach(Ee=>{F(.09,.09,4.9,"#fff",Ee,0,-3.4),F(.09,.09,4.9,"#fff",Ee,0,1.4)});for(let Ee=0;Ee<9;Ee++)L(1.46,.08,5.6,Ee%2?"#ffffff":"#c8102e",-5.84+Ee*1.46,5,-1,0,-.1);[-5.4,5.4].forEach(Ee=>Ce(Ee*1.5,1.8,Ee<0?"#0b3b8c":pe))}),$(()=>Ve(9.4,1.5,0,3,-3.35,w.tajuk,w.nama,"#0b3b8c")),$(()=>{ae(2.1,"#8a5a2b",0,-.25,0,.34),ae(1.3,"#9c6a37",.9,-.2,.3,.38)},0,0,.6),Be=Pe(0,0,-.95,0,w.baju,W.kulit||0,Object.assign({},Q,{helmet:"#ffffff",songkok:0,cangkul:1})),Je=[-2.1,2.1].map((Ee,we)=>Pe(Ee,0,-.5,-Ee*.16,["#137a55","#8f1d2c"][we],(we+1)%4,{helmet:pe,cangkul:1,td:we?"#e8a0b4":null,panjang:we})),De.tanah=[...Array(16)].map((Ee,we)=>{let Ge=$(()=>ae(.07+we%3*.03,"#8a5a2b",0,0,0));return Ge.userData={a:we*.39,v:1.6+we%5*.35,f:we%3},Ge}),ke(3,6,5.2,1.7,Math.PI,"#c8102e")):($(()=>(mt[w.id]||mt[at[w.id]]||mt.kilang)()),De.kincir&&(De.kincir=De.kincir.map(([Ee,we])=>$(()=>{ae(.3,"#fff",0,0,0),[0,1,2].forEach(Ge=>{let tt=Ge*2.094;N(new ot(.3,2.9,.08),null,"#ffffff",Math.sin(tt)*1.5,Math.cos(tt)*1.5,.1,0,0,-tt)})},Ee,7.4,we+.35))),$(()=>{[-4.2,4.2].forEach(Ee=>{L(.5,7.4,.5,"#c8102e",Ee,0,-3.2),ae(.36,pe,Ee,7.8,-3.2);for(let we=0;we<12;we++)ae(.27,[pe,"#ffffff","#e8718a"][we%3],Ee+(we%2?.3:-.3),.4+we*.6,-2.95)}),Ve(8,1.45,0,6.2,-3.1,w.tajuk,w.nama,"#8f1d2c"),j(2.6,.05,16,"#c8102e",0,.01,5),[-1.36,1.36].forEach(Ee=>j(.1,.06,16,pe,Ee,.01,5)),[-3.4,3.4].forEach(Ee=>{F(.09,.12,1.3,pe,Ee,0,-.6),ae(.15,pe,Ee,1.38,-.6)})}),De.reben=[-1,1].map(Ee=>$(()=>{L(3.4,.3,.05,"#d7182f",Ee*-1.7,-.15,0),[-1,1].forEach(we=>L(.55,.42,.1,"#d7182f",Ee*-3.3+we*.05,-.2,.05,0,0,we*.4))},Ee*3.4,1.15,-.6)),Be=Pe(0,0,-1.5,0,w.baju,W.kulit||0,Q),Je=[-1.9,1.9].map((Ee,we)=>Pe(Ee,0,-1.6,0,["#137a55","#22252e"][we],(we+1)%4,{td:we?null:"#F2C230",panjang:!we,songkok:we,tali:we?"#c8102e":null})),ke(3,6,5.4,1.7,Math.PI,"#d9b13b"));let Te=le?110:300;nt=new mn(new kt(.2,.14),new dt({side:Yt}),Te),nt.userData.d=[...Array(Te)].map(()=>[(Re()-.5)*15,Re()*9,-7+Re()*12,Re()*6.28,.6+Re()*.8]);let Ne=new Ke;for(let Ee=0;Ee<Te;Ee++)nt.setColorAt(Ee,Ne.set(["#c8102e","#0b3b8c",pe,"#137a55","#ffffff"][Ee%5]));nt.visible=!1,nt.frustumCulled=!1,ze.add(nt)}let q=w=>(w=Math.max(0,Math.min(1,w)),w*w*(3-2*w)),S={pecah:4.4,siap:4,ucap:5.2,undi:5.4},oe={pecah:6.2,siap:6.4,ucap:6.4,undi:6.6},de=0,y=!1,H=-9,Y=new se,E=new se;function M(w,W,Q){h.position.copy(w),h.fov=Q,h.updateProjectionMatrix(),h.lookAt(W)}function A(w){let W=h.aspect<1?q((w-oe[ve]+.8)/.8)*(ve==="ucap"?.13:.2):0;W>0?h.setViewOffset(1e3*h.aspect,1e3,0,1e3*W,1e3*h.aspect,1e3):h.view&&h.clearViewOffset()}function k(w,W,Q,le){w&&w.userData.tgn.forEach(Te=>{let Ne=Te.userData.q;Te.rotation.x=Ne<0?W:Q,Te.rotation.z=Ne*(le||.15)})}function u(w,W){let Q=S[ve],le=oe[ve],Te=w>Q&&ve!=="undi"&&ve!=="ucap"||W-H<2.6||ve==="ucap"&&w>Q&&w<le+1.4;if(Se.forEach(Ge=>{Ge.rotation.y=-Ge.userData.q*(Te?.32+.3*Math.abs(Math.sin(W*9+Ge.userData.f)):.1)}),ve==="pecah"){let Ge=w>1.8&&w<Q?Math.sin((w-1.8)*4.8):0,tt=w<Q?-.95-Ge*.45:-.35;[Be].concat(Je).forEach((ft,Pt)=>{k(ft,tt,tt+.1,-.12),ft&&(ft.rotation.x=w<Q?.1+Ge*.08:0),Pt===0&&w>Q&&k(ft,-2.7-Math.sin(W*5)*.12,-.4,.25)}),De.kren.forEach((ft,Pt)=>{ft.rotation.y=[.3,2.7][Pt]+Math.sin(W*.22+Pt)*.28}),De.tanah.forEach(ft=>{let Pt=(w-2.2-ft.userData.f*.4)%1.3/1.3,cn=w>2.2&&w<Q+.5&&Pt>0;ft.visible=cn,cn&&ft.position.set(Math.cos(ft.userData.a)*Pt*ft.userData.v,.7+Math.sin(Pt*Math.PI)*ft.userData.v*.8,.7+Math.sin(ft.userData.a)*Pt)})}if(ve==="siap"){let Ge=q((w-Q+.2)/.7);De.reben.forEach((tt,ft)=>{let Pt=ft?1:-1;tt.rotation.z=Pt*Ge*1.3,tt.position.y=1.15-Ge*.1}),k(Be,w<Q?-1.1:-2.6-Math.sin(W*5)*.14,w<Q?-1.1+Math.sin(W*8)*(w>Q-.8?.12:0):-.3,w<Q?-.25:.3),Je.forEach((tt,ft)=>k(tt,w>Q?-1.2:-.1,w>Q?-1.2-Math.sin(W*8+ft)*.1:-.1,w>Q?-.3:.12)),De.tren&&(De.tren.position.x=-16+q((w-1)/5)*15.6),De.pesawat&&De.pesawat.position.set(-13+w*2.6%34,8.6+Math.sin(W*.5)*.3,-16),De.pinggan&&(De.pinggan.rotation.y=W*.5),Array.isArray(De.kincir)&&De.kincir.forEach(tt=>{tt.rotation.z=W*1.1}),De.roket&&(De.roket.position.y=.95+q((w-Q)/3.5)*1.6),De.kereta&&De.kereta.forEach((tt,ft)=>{tt.position.x=ft?12-W*2.4%24:-12+W*2.9%24})}if(ve==="ucap"&&Be){let Ge=Math.min(1,w/1.8);Be.position.set((1-Ge)*5.4,.75,-7.4-(1-Ge)*.3),Be.rotation.y=Ge<1?-Math.PI/2*(1-q((w-1.3)/.5)):Math.sin(W*.5)*.14,Ge<1?k(Be,Math.sin(w*6)*.4,-Math.sin(w*6)*.4):k(Be,-1-Math.max(0,Math.sin(W*1.1))*.7,-.9-Math.max(0,Math.sin(W*1.1+2))*.7,.22)}if(ve==="undi"){let Ge=ge.m.kira,tt=Ge.s+Ge.b+Ge.k,ft=Math.floor(q((w-1.2)/3.9)*tt);st(w>=Q?tt:ft),Je.forEach((Pt,cn)=>{Pt.visible=w>1+cn%9*.33})}if(nt&&(nt.visible=w>Q&&!n,nt.visible&&(nt.userData.d.forEach((Ge,tt)=>{let ft=((Ge[1]-(w-Q)*Ge[4]*1.1)%9+9)%9;D.compose(b.set(Ge[0]+Math.sin(W*1.2+Ge[3])*.3,ft,Ge[2]),K.setFromEuler(G.set(W*1.6+Ge[3],W+Ge[3],0)),z),nt.setMatrixAt(tt,D)}),nt.instanceMatrix.needsUpdate=!0)),A(w),v)return;let Ne=h.aspect<1,Ee=Ne?1.35:1,we=q(w/(le-.6));ve==="pecah"?M(Y.set(6*(1-we)-.9*we,4.8+we*.5,(13-we*2.4)*Ee),E.set(0,2.1,-1.5),Ne?50:42):ve==="siap"?M(Y.set(-8*(1-we),6.5-we*1.6,(5+we*6.6)*Ee),E.set(0,3.2,-6),Ne?54:46):ve==="ucap"?M(Y.set(5*(1-we)+.9*we,4.6-we*1.5,9.5*(1-we)*Ee+we*(-.4+(Ne?1.2:0))),E.set(0,3.2-(Ne?1.15:.5)*we,-8),Ne?54:46):M(Y.set(3.6*(1-we),5.4-we*.4,(14-we*5.4)*Ee),E.set(0,4.3-(Ne?.8:0),-9),Ne?54:44)}let v=!1,P=null,_=!1,C=0,Z=[],J=!1,T=!1,U={fps:0};function ie(){v||(v=!0,P=new Pn(h,e),P.target.set(...{pecah:[0,1.9,-1.5],siap:[0,2.6,-5],ucap:[0,2.1,-8],undi:[0,3.5,-9]}[ve]),P.enablePan=!1,P.minDistance=4,P.maxDistance=21,P.minPolarAngle=.5,P.maxPolarAngle=1.52,P.minAzimuthAngle=-1.25,P.maxAzimuthAngle=1.25,P.update(),P.addEventListener("change",O))}function O(){!_&&!s&&J&&(_=!0,requestAnimationFrame(ue))}function ue(w){if(_=!1,s)return;let W=w-C;if(C=w,W>0&&W<400){if(Z.push(W),Z.length>=24){let Q=1e3*Z.length/Z.reduce((le,Te)=>le+Te,0);if(Z=[],U.fps=Math.round(Q),Q<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(Q<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(U.fps),s))return}else r=0}}else Z=[];de+=Math.min(.05,Math.max(0,W/1e3)),re(),!s&&!document.hidden&&!(n&&y)&&O()}function re(){u(de,de),a.render(c,h),de>S[ve]&&!T&&(T=!0,i.sorak&&i.sorak()),de>=oe[ve]&&!y&&(y=!0,ie(),i.kad())}function he(){let w=t.getBoundingClientRect();s||!w.width||!w.height||(a.setSize(w.width,w.height,!1),h.aspect=w.width/w.height,h.updateProjectionMatrix(),J&&(u(de,de),a.render(c,h)))}let X=new ResizeObserver(he);return X.observe(t),he(),document.addEventListener("visibilitychange",O),e.addEventListener("webglcontextlost",w=>{w.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(U,{pasang:w=>{P&&(P.dispose(),P=null),v=!1,H=-9,Ze(w),de=n?oe[w.jenis]:0,y=T=!1,J=!0,C=0,O()},langkau:()=>{de<oe[ve]&&(de=oe[ve],O())},ke:w=>{de=w,O()},masa:()=>de,sorak:()=>{H=de,O()},gambar:()=>(u(de,de),a.render(c,h),e.toDataURL("image/jpeg",.9)),mati:()=>{s=!0,X.disconnect(),P&&P.dispose(),document.removeEventListener("visibilitychange",O),ze&&Le(ze),[I,g,x,m].forEach(w=>w.dispose()),a.dispose()}})}var K1="#111111";function rf(i){let e=i.kanvas,t=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new rn({canvas:e,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new tn,h=new Lt(34,1,.1,300),d=new nn(16777215,14203274,2);c.add(d);let f=new Vt(16773320,1.7);f.position.set(7,12,9),c.add(f);let p=new Vt(16769696,1.2);p.position.set(0,7,-14),c.add(p);let m=new qt(new Uint8Array([120,195,255]),3,1,$t);m.needsUpdate=!0;let I=new Jt({vertexColors:!0,gradientMap:m}),g=new dt({color:K1,side:Rt}),x=new dt({vertexColors:!0}),R=null,V=.05,D=new xt,K=new Ft,G=new jt,b=new se,z=new se(1,1,1);function ne(y,H){let Y=new Ke(H),E=y.attributes.position.count,M=new Float32Array(E*3);for(let A=0;A<E;A++)M[A*3]=Y.r,M[A*3+1]=Y.g,M[A*3+2]=Y.b;return y.setAttribute("color",new zt(M,3)),y}function N(y,H,Y,E,M,A,k,u,v,P){D.compose(b.set(E,M,A),K.setFromEuler(G.set(u||0,k||0,v||0)),z),y.applyMatrix4(D),ne(y,Y),(P?R.n:R.g).push(y),H&&(H.applyMatrix4(D),R.h.push(H))}let L=(y,H,Y,E,M,A,k,u,v,P)=>N(new ot(y,H,Y),new ot(y+V*2,H+V*2,Y+V*2),E,M,A+H/2,k,u,v,P),j=(y,H,Y,E,M,A,k,u)=>N(new ot(y,H,Y),null,E,M,A+H/2,k,u),ee=(y,H,Y,E,M,A,k,u)=>N(new ot(y,H,Y),null,E,M,A+H/2,k,u,0,0,1),ce=(y,H,Y,E,M)=>N(new Mt(y,8,6),null,H,Y,E,M,0,0,0,1),F=(y,H,Y,E,M,A,k,u,v,P)=>N(new Et(y,H,Y,P||12),new Et(y+V,H+V,Y+V*2,P||12),E,M,A+Y/2,k,0,u,v),ae=(y,H,Y,E,M,A)=>{let k=new Mt(y,14,10),u=new Mt(y+V,14,10);A&&(k.scale(1,A,1),u.scale(1,A,1)),N(k,u,H,Y,E,M)};function $(y,H,Y,E,M,A){let k=R;R={g:[],h:[],n:[],t:[]},y();let u=new bt;return[["g",I],["h",g],["n",x]].forEach(([v,P])=>{R[v].length&&u.add(new ht(Gt(R[v]),P))}),R.t.forEach(v=>u.add(v)),u.position.set(H||0,Y||0,E||0),u.rotation.y=M||0,(A||ze).add(u),R=k,u}function _e(y,H,Y,E,M,A,k){let u=document.createElement("canvas"),v=110;u.width=Math.round(y*v),u.height=Math.round(H*v),A(u.getContext("2d"),u.width,u.height);let P=new an(u);P.colorSpace=Ut,P.anisotropy=4;let _=new ht(new kt(y,H),new dt({map:P}));_.position.set(Y,E,M),_.rotation.y=k||0,R.t.push(_)}let fe=(y,H,Y,E,M,A)=>{y.fillStyle=A,y.font=`800 ${M}px PJS, sans-serif`,y.textAlign="center",y.textBaseline="middle",y.fillText(H,Y,E)},ye=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],Oe=7,Re=()=>(Oe=Oe*16807%2147483647)/2147483647,ze;function xe(y,H,Y){Y=Y||{};let E=Y.duduk?.5:.85;Y.duduk?L(.4,.16,.5,"#2b2f3a",0,.42,.22):(F(.13,.13,.85,"#2b2f3a",-.14,0,0),F(.13,.13,.85,"#2b2f3a",.14,0,0)),F(.3,.36,.75,y,0,E,0),Y.tanpaLengan||(F(.09,.09,.55,y,-.4,E+.12,.12,-.5),F(.09,.09,.55,y,.4,E+.12,.12,-.5)),Y.td?(ae(.33,Y.td,0,E+1,-.03,1.15),ae(.24,ye[H],0,E+1.02,.13)):(ae(.27,ye[H],0,E+1,0,1.1),ae(.275,"#1b1713",0,E+1.12,-.06,.8),Y.songkok&&F(.26,.28,.24,"#15151b",0,E+1.15,0)),j(.05,.06,.03,"#111",-.09,E+1,Y.td?.36:.27),j(.05,.06,.03,"#111",.09,E+1,Y.td?.36:.27)}let pe=[],Ue,We=[],Le=null,Be="ketua",Je=-1;function Se(y,H){let Y=new bt;ze.add(Y);let E=y.jan,M=ye[y.kulit||0];$(()=>{F(.3,.36,.75,H,0,.85,0),E?F(.36,.46,.85,H,0,.06,0):(F(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(v=>ae(.035,"#F2C230",0,1.2+v*.15,.34))),y.tudung?(ae(.33,y.tudung===!0?"#F2C230":y.tudung,0,1.85,-.03,1.15),ae(.24,M,0,1.87,.13)):(ae(.27,M,0,1.85,0,1.1),ae(.275,y.rambut||"#1b1713",0,1.97,-.06,.8),y.panjang&&ae(.29,y.rambut||"#1b1713",0,1.77,-.12,1.2),y.songkok&&F(.26,.28,.24,"#15151b",0,2,0));let u=y.tudung?.36:.27;j(.05,.06,.03,"#111",-.09,1.85,u),j(.05,.06,.03,"#111",.09,1.85,u);{let v=new An(.06,.015,6,10,Math.PI);v.rotateZ(Math.PI),N(v,null,"#7a2a20",0,1.75,u-.005)}},0,0,0,0,Y);let A=E?[]:[-1,1].map(u=>{let v=$(()=>F(.13,.13,.8,"#22252e",0,-.8,0),.15*u,.82,0,0,Y);return v.userData.q=u,v}),k=[-1,1].map(u=>{let v=$(()=>{F(.09,.1,.55,H,0,-.55,0),ae(.1,M,0,-.6,0)},.37*u,1.5,0,0,Y);return v.userData.q=u,v});return{G:Y,kaki:A,tgn:k}}function De(y,H,Y,E,M){let A=$(()=>{L(.75,.12,.7,"#8f1d2c",0,.3,0),L(.75,.85,.12,"#8f1d2c",0,.42,-.36),xe(H,y.kulit||0,{duduk:1,tanpaLengan:1,td:y.tudung?y.tudung===!0?"#F2C230":y.tudung:null,songkok:y.songkok})},Y,0,E,M);return[-1,1].forEach(k=>{let u=$(()=>{F(.08,.08,.5,H,0,-.25,.22,-1.1),ae(.1,ye[y.kulit||0],0,.12,.5)},.28*k,1.05,.12,0,A);u.userData.q=k,u.userData.f=Re()*6,We.push(u)}),A}function nt(y){Be=y.cara,ze&&(c.remove(ze),ze.traverse(_=>{_.geometry&&_.geometry.dispose(),_.material&&![I,g,x].includes(_.material)&&_.material.dispose(),_.isInstancedMesh&&_.dispose()})),ze=new bt,c.add(ze),We=[],pe=[],Ue=null,c.background=new Ke(y.w2).multiplyScalar(.55),Oe=11;let H=y.w1,Y=y.w2;$(()=>{j(24,.3,30,"#e9dcc0",0,-.3,0);for(let _=0;_<12;_++)for(let C=0;C<15;C++)(_+C)%2&&j(2,.01,2,"#dccba6",-11+_*2,0,-14+C*2);L(3,.04,20,"#F2B705",0,0,5),j(2.4,.05,20,Y,0,.001,5),L(12,.35,5,Y,0,0,-8.6),L(9.6,.35,4.2,Y,0,.35,-9),j(9.4,.04,.1,"#F2C230",0,.62,-6.88),j(11.8,.04,.1,"#F2C230",0,.27,-6.08),L(24,9,.4,"#f4ecda",0,0,-11.6);for(let _=0;_<15;_++)F(.42,.42,7.2,H,-5.6+_*.8,.7,-11.2);for(let _=0;_<9;_++)ae(.85,"#E0A90E",-5.6+_*1.4,7.9,-11,.55);L(12.4,.5,.9,Y,0,8,-11),j(12.4,.12,.95,"#F2C230",0,8.02,-11),[-7.6,7.6].forEach(_=>[-9,-3.5,2,7.5].forEach(C=>{F(.42,.5,8.4,"#fffaf0",_,0,C),L(1.3,.4,1.3,"#F2C230",_,0,C),L(1.3,.35,1.3,"#F2C230",_,8.2,C)})),[y.takhta?[-1.05,1.05]:[0]].flat().forEach(_=>{L(1.3,.3,1.1,"#F2C230",_,.7,-9.4),L(1.1,.25,.95,Y,_,1,-9.35),L(1.2,y.takhta?2.3:1.7,.2,"#F2C230",_,1,-9.9),L(.9,y.takhta?1.7:1.2,.1,Y,_,1.35,-9.78),[-1,1].forEach(C=>L(.14,.55,.9,"#F2C230",_+C*.58,1.2,-9.4)),y.takhta&&(ae(.2,"#F2C230",_,3.5,-9.9),[-1,1].forEach(C=>ae(.13,"#F2C230",_+C*.5,3.4,-9.9)))}),L(1.9,.75,.9,"#7a4524",-2.3,0,-4.7),L(2,.08,1,Y,-2.3,.75,-4.7),j(.62,.03,.45,"#ffffff",-2.3,.84,-4.6),j(.5,.012,.04,"#777",-2.3,.87,-4.68),j(.5,.012,.04,"#777",-2.3,.87,-4.6),F(.05,.07,.16,"#F2C230",-1.75,.83,-4.75),F(.2,.24,.06,"#333",.5,0,-4),F(.025,.025,1.2,"#555",.5,.05,-4),ae(.065,"#222",.46,1.3,-3.96),[-1,1].forEach(_=>{F(.32,.22,.6,"#c8573a",_*5,.35,-7),[[0,1.45,.5],[-.3,1.2,.38],[.3,1.2,.38]].forEach(([C,Z,J])=>ae(J,C?"#ff9ab0":"#fff",_*5+C,Z,-7))})}),y.panji.forEach((_,C)=>{let Z=C%2?1:-1,J=Z*(3.3+Math.floor(C/2)*.95);$(()=>{F(.05,.05,4,"#d9b13b",0,0,0),ae(.11,"#F2C230",0,4.1,0),_.forEach((T,U)=>{let ie=1.9/_.length;L(.62,ie,.1,T,.1*Z,1.75+(_.length-1-U)*ie,.06)})},J,.7,-8.2)}),[2.5,-4].forEach(_=>$(()=>{F(.04,.04,1.4,"#d9b13b",0,.3,0),F(1.3,1,.16,"#d9b13b",0,.2,0,0,0,20);for(let C=0;C<10;C++){let Z=C*Math.PI/5;ce(.16,"#fff6c9",Math.cos(Z)*1.2,.5,Math.sin(Z)*1.2)}},0,7,_));let E=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#e9e3cd"],M=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0"],A=y.rakan.length?y.rakan:E;[-1,1].forEach(_=>{for(let C=0;C<5;C++)for(let Z=0;Z<2;Z++){let J=_*(3.1+Z*1.5),T=-1.6+C*1.9,U=Math.floor(Re()*9),ie=_*.75+Math.PI;if(Be==="saksi"&&_===1&&C===0&&Z===0){Ue=De(y.saya,y.saya.jan?"#1f3a93":"#22252e",J,T,ie);continue}De({kulit:U%4,tudung:(U+Z)%2?M[U%4]:null,songkok:!((U+Z)%2)&&U%3<2},C<2?A[(C*2+Z+(_>0?1:0))%A.length]:E[(U+C)%6],J,T,ie)}});let k=Se({songkok:!0,kulit:1},"#f7f2e2");if(k.G.position.set(2.2,0,-4.6),k.G.rotation.y=-1.15,k.tgn.forEach(_=>{_.rotation.x=-.9}),$(()=>{L(.5,.05,.36,Y,0,1.12,.62),j(.44,.02,.3,"#fff",0,1.17,.62)},0,0,0,0,k.G),Be==="ramai"){[-2.6,-1.3,0,1.3,2.6].forEach((C,Z)=>{let J=Z===2?y.saya:{jan:Z%2===0,tudung:Z===0?"#e8a0b4":null,panjang:Z===4,songkok:Z===1,kulit:Z*3%4},T=Se(J,J.jan?["#6B3FA0",0,"#1f3a93",0,"#137a55"][Z]:"#22252e");T.x=C,pe.push(T)});let _=Se(y.ketua,"#22252e");_.G.position.set(-4.4,0,-5.2),_.G.rotation.y=1,Ue=pe[2].G}else{let _=Se(Be==="ketua"?y.saya:y.ketua,(Be==="ketua"?y.saya:y.ketua).jan?"#1f3a93":"#22252e");_.x=0,pe.push(_),Be==="ketua"&&(Ue=_.G)}let u=Be==="ketua"?300:200;Le=new mn(new kt(.2,.13),new dt({side:Yt}),u),Le.userData.d=[...Array(u)].map(()=>[(Re()-.5)*13,Re()*9,-9+Re()*12,Re()*6.28,.8+Re()]);let v=new Ke,P=["#FFE45C","#ffffff",H,Y];for(let _=0;_<u;_++)Le.setColorAt(_,v.set(P[_%4]));Le.visible=!1,Le.frustumCulled=!1,ze.add(Le)}let ge=y=>(y=Math.max(0,Math.min(1,y)),y*y*(3-2*y)),ve=2.4,Pe=6,Ie=8.4,Ce=10.2,Ve=0,ke=!1,et=new se,Qe=new se;function Ye(y,H,Y,E,M,A,k){h.position.set(y,H,Y),h.fov=k,h.updateProjectionMatrix(),h.lookAt(E,M,A)}function te(y,H){let Y=h.aspect<1,E=Y?1.25:1,M=Be==="ramai",A=Be==="saksi",k=y<ve&&!M?1:0,u=ge(y/ve),v=y<ve?0:y<Pe?1:y<Ie&&!M?2:3;v!==Je&&(Je=v,i.babak&&i.babak(v)),pe.forEach((C,Z)=>{let J=ge((y-Ie+.4)/.6),T=M?0:ge((y-Pe)/.7)*(1-ge((y-Ie+.4)/.6));C.G.position.set(C.x-2.3*T,k*Math.abs(Math.sin(y*9))*.05,M?-3.2:9-u*12.3),C.G.rotation.y=Math.PI*(1-J)+0,C.kaki.forEach(ue=>{ue.rotation.x=k*Math.sin(y*9)*.6*ue.userData.q});let U=ge((y-ve-.4-Z*.06)/.5)*(1-ge((y-Pe+.4)/.4)),ie=!M&&y>Pe+.7&&y<Ie-.4?1:0,O=y>Ie+.3?Math.sin(Math.min(1,(y-Ie-.3)/.3)*Math.PI/2):0;C.tgn.forEach(ue=>{let re=ue.userData.q<0;ue.rotation.x=-k*Math.sin(y*9)*.5*ue.userData.q-(re?U*2.55+ie*(1.15+Math.sin(H*14)*.06):0)-(M&&y>Ie?1.1:0),ue.rotation.z=ue.userData.q*(.15+(re&&!M?O*(2.4+Math.sin(H*8)*.25):0))+(re?ie*Math.sin(H*14)*.08:0)+(M&&y>Ie?-ue.userData.q*(.3+.25*Math.abs(Math.sin(H*11))):0)})});let P=y>Ie?1:0;We.forEach(C=>{C.rotation.y=-C.userData.q*(P?.32+.3*Math.abs(Math.sin(H*11+C.userData.f)):.1)}),Le.visible=y>Ie+.3,Le.visible&&(Le.userData.d.forEach((C,Z)=>{let J=((C[1]-(y-Ce)*C[4]*1.4)%9+9)%9;D.compose(b.set(C[0]+Math.sin(H*1.5+C[3])*.3,J,C[2]),K.setFromEuler(G.set(H*2+C[3],H*1.4+C[3],0)),z),Le.setMatrixAt(Z,D)}),Le.instanceMatrix.needsUpdate=!0);let _=9-u*12.3;if(y<ve)if(A)Ye(4.6,2.3,.6+1.2*E,0-u*.3,1.5,_-1,Y?66:50);else if(M){let C=ge(y/ve);Ye(4.5-C*4,3.2,3.5-C*.5+(E-1)*8,0,1.5,-5,Y?58:44)}else Ye(2.4-u*1.2,3.1,_+6.2*E,0,1.9,_-5,44);else if(y<Pe){let C=ge((y-ve)/3.4);A&&y>ve+1.7?Ye(5.1,2.15,.9+.6*E,.2,1.55,-4.4,Y?58:46):Ye((M?1.6:1.1)-C*.7,2.15,(M?-8-(E-1)*7:-6.6-(E-1)*3)+C*.3,0,1.5,-3.2,M?Y?62:46:Y?54:38)}else if(y<Ie&&!M){let C=ge((y-Pe)/2.2);Ye(-.3-C*.5,2.7,-6.7-(E-1)*2,-2.3,1.1,-4.1,Y?60:44)}else if(A){let C=ge((y-Ie)/1.2);Ye(1.35-C*.2,1.75,-3.6-.5*E,3.1,1.1,-1.6,Y?52:44)}else{let C=ge((y-Ie)/1.6);Ye((1-C)*-1.6,2.3+C*.2,-3.2+((M?6.6:5.4)+C*.4)*E,0,Y?1.35:1.5,-3.2,M&&Y?52:38)}}let mt=!1,Xe=0,at=[],Fe=!1,st=!1,qe={fps:0};function Ze(){!mt&&!s&&Fe&&(mt=!0,requestAnimationFrame(q))}function q(y){if(mt=!1,s)return;let H=y-Xe;if(Xe=y,H>0&&H<400){if(at.push(H),at.length>=24){let Y=1e3*at.length/at.reduce((E,M)=>E+M,0);if(at=[],qe.fps=Math.round(Y),Y<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(Y<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(qe.fps),s))return}else r=0}}else at=[];Ve+=Math.min(.05,Math.max(0,H/1e3)),S(),!s&&!document.hidden&&!(n&&ke)&&Ze()}function S(){te(Ve,Ve),a.render(c,h),Ve>Ie+.2&&!st&&(st=!0,i.tepuk&&i.tepuk()),Ve>=Ce&&!ke&&(ke=!0,i.kad())}function oe(){let y=t.getBoundingClientRect();s||!y.width||!y.height||(a.setSize(y.width,y.height,!1),h.aspect=y.width/y.height,h.updateProjectionMatrix(),Fe&&(te(Ve,Ve),a.render(c,h)))}let de=new ResizeObserver(oe);return de.observe(t),oe(),document.addEventListener("visibilitychange",Ze),e.addEventListener("webglcontextlost",y=>{y.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(qe,{pasang:y=>{Je=-1,nt(y),Ve=n?Ce:0,ke=st=!1,Fe=!0,Xe=0,Ze()},langkau:()=>{Ve<Ce&&(Ve=Ce,Ze())},ke:y=>{Ve=y,Ze()},masa:()=>Ve,mati:()=>{s=!0,de.disconnect(),document.removeEventListener("visibilitychange",Ze),ze&&ze.traverse(y=>{y.geometry&&y.geometry.dispose(),y.material&&y.material.dispose(),y.isInstancedMesh&&y.dispose()}),[I,g,x,m].forEach(y=>y.dispose()),a.dispose()}})}var J1="#111111";function af(i){let e=i.kanvas,t=i.bekas,n=i.warna||"#C8102E",s=i.warna2||"#F2C230",r=i.saya||{jan:!1,songkok:!0,kulit:0},a=matchMedia("(prefers-reduced-motion: reduce)").matches,o=!1,l=new rn({canvas:e,antialias:!0,powerPreference:"low-power"}),h=Math.min(window.devicePixelRatio||1,2),d=[],f=0;l.setPixelRatio(h);let p=new tn,m=new Lt(40,1,.1,200);p.add(new nn(16777215,14203274,2));let I=new Vt(16773320,1.8);I.position.set(6,12,9),p.add(I);let g=new qt(new Uint8Array([120,195,255]),3,1,$t);g.needsUpdate=!0;let x=new Jt({vertexColors:!0,gradientMap:g}),R=new dt({color:J1,side:Rt}),V=new dt({vertexColors:!0}),D=null,K=.05,G=new xt,b=new Ft,z=new jt,ne=new se,N=new se(1,1,1);function L(y,H){let Y=new Ke(H),E=y.attributes.position.count,M=new Float32Array(E*3);for(let A=0;A<E;A++)M[A*3]=Y.r,M[A*3+1]=Y.g,M[A*3+2]=Y.b;return y.setAttribute("color",new zt(M,3)),y}function j(y,H,Y,E,M,A,k,u,v,P){G.compose(ne.set(E,M,A),b.setFromEuler(z.set(u||0,k||0,v||0)),N),y.applyMatrix4(G),L(y,Y),(P?D.n:D.g).push(y),H&&(H.applyMatrix4(G),D.h.push(H))}let ee=(y,H,Y,E,M,A,k,u,v,P)=>j(new ot(y,H,Y),new ot(y+K*2,H+K*2,Y+K*2),E,M,A+H/2,k,u,v,P),ce=(y,H,Y,E,M,A,k,u)=>j(new ot(y,H,Y),null,E,M,A+H/2,k,u),F=(y,H,Y,E,M,A,k,u)=>j(new ot(y,H,Y),null,E,M,A+H/2,k,u,0,0,1),ae=(y,H,Y,E,M)=>j(new Mt(y,8,6),null,H,Y,E,M,0,0,0,1),$=(y,H,Y,E,M,A,k,u,v,P)=>j(new Et(y,H,Y,P||12),new Et(y+K,H+K,Y+K*2,P||12),E,M,A+Y/2,k,0,u,v),_e=(y,H,Y,E,M,A)=>{let k=new Mt(y,14,10),u=new Mt(y+K,14,10);A&&(k.scale(1,A,1),u.scale(1,A,1)),j(k,u,H,Y,E,M)};function fe(y,H,Y,E,M,A){let k=D;D={g:[],h:[],n:[],t:[]},y();let u=new bt;return[["g",x],["h",R],["n",V]].forEach(([v,P])=>{D[v].length&&u.add(new ht(Gt(D[v]),P))}),D.t.forEach(v=>u.add(v)),u.position.set(H||0,Y||0,E||0),u.rotation.y=M||0,(A||pe).add(u),D=k,u}function ye(y,H,Y,E,M,A,k){let u=document.createElement("canvas"),v=110;u.width=Math.round(y*v),u.height=Math.round(H*v),A(u.getContext("2d"),u.width,u.height);let P=new an(u);P.colorSpace=Ut,P.anisotropy=4;let _=new ht(new kt(y,H),new dt({map:P}));_.position.set(Y,E,M),_.rotation.y=k||0,D.t.push(_)}let Oe=(y,H,Y,E,M,A)=>{y.fillStyle=A,y.font=`800 ${M}px PJS, sans-serif`,y.textAlign="center",y.textBaseline="middle",y.fillText(H,Y,E)},Re=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],ze=7,xe=()=>(ze=ze*16807%2147483647)/2147483647,pe;function Ue(y,H,Y){Y=Y||{};let E=Y.duduk?.5:.85;Y.duduk?ee(.4,.16,.5,"#2b2f3a",0,.42,.22):($(.13,.13,.85,"#2b2f3a",-.14,0,0),$(.13,.13,.85,"#2b2f3a",.14,0,0)),$(.3,.36,.75,y,0,E,0),Y.tanpaLengan||($(.09,.09,.55,y,-.4,E+.12,.12,-.5),$(.09,.09,.55,y,.4,E+.12,.12,-.5)),Y.td?(_e(.33,Y.td,0,E+1,-.03,1.15),_e(.24,Re[H],0,E+1.02,.13)):(_e(.27,Re[H],0,E+1,0,1.1),_e(.275,"#1b1713",0,E+1.12,-.06,.8),Y.songkok&&$(.26,.28,.24,"#15151b",0,E+1.15,0)),ce(.05,.06,.03,"#111",-.09,E+1,Y.td?.36:.27),ce(.05,.06,.03,"#111",.09,E+1,Y.td?.36:.27)}function We(y,H){let Y=new bt;pe.add(Y);let E=y.jan,M=Re[y.kulit||0];fe(()=>{$(.3,.36,.75,H,0,.85,0),E?$(.36,.46,.85,H,0,.06,0):($(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(v=>_e(.035,"#F2C230",0,1.2+v*.15,.34))),y.tudung?(_e(.33,y.tudung===!0?"#F2C230":y.tudung,0,1.85,-.03,1.15),_e(.24,M,0,1.87,.13)):(_e(.27,M,0,1.85,0,1.1),_e(.275,y.rambut||"#1b1713",0,1.97,-.06,.8),y.panjang&&_e(.29,y.rambut||"#1b1713",0,1.77,-.12,1.2),y.songkok&&$(.26,.28,.24,"#15151b",0,2,0));let u=y.tudung?.36:.27;ce(.05,.06,.03,"#111",-.09,1.85,u),ce(.05,.06,.03,"#111",.09,1.85,u);{let v=new An(.06,.015,6,10,Math.PI);v.rotateZ(Math.PI),j(v,null,"#7a2a20",0,1.75,u-.005)}},0,0,0,0,Y);let A=E?[]:[-1,1].map(u=>{let v=fe(()=>$(.13,.13,.8,"#22252e",0,-.8,0),.15*u,.82,0,0,Y);return v.userData.q=u,v}),k=[-1,1].map(u=>{let v=fe(()=>{$(.09,.1,.55,H,0,-.55,0),_e(.1,M,0,-.6,0)},.37*u,1.5,0,0,Y);return v.userData.q=u,v});return{G:Y,kaki:A,tgn:k}}let Le=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#c8573a","#2f6fae"],Be=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0","#c9b6f2"],Je=y=>(y=Math.max(0,Math.min(1,y)),y*y*(3-2*y)),Se={},De="",nt=0,ge=null;function ve(y,H,Y,E,M){M=M||{};let A=y%3===1?Be[y%5]:null;return fe(()=>{M.kerusi&&(ee(.7,.1,.65,M.kerusi,0,.32,0),ee(.7,.8,.1,M.kerusi,0,.42,-.34)),Ue(M.baju||Le[y%7],y%4,{duduk:!!M.kerusi,td:A,songkok:!A&&y%4===0,tanpaLengan:!!M.tanpa})},H,M.y||0,Y,E)}function Pe(y,H,Y,E){return M=>fe(()=>{$(.09,.1,.5,Y,0,0,0),_e(.11,Re[H%4],0,.56,0)},.37*y,E,0,0,M)}function Ie(y,H,Y,E){fe(()=>{ee(1.1,1.05,.7,"#7a4524",0,0,0),ee(1.25,.1,.85,E,0,1.05,0),F(.7,.45,.02,E,0,.35,.37),$(.02,.02,.35,"#333",.2,1.15,.1),_e(.06,"#111",.2,1.52,.1)},y,0,H,Y)}function Ce(y,H,Y,E,M,A,k,u,v){fe(()=>{ee(y+.3,H+.3,.12,"#111",0,0,-.1),ye(y,H,0,H/2+.15,.02,(P,_,C)=>{P.fillStyle=u,P.fillRect(0,0,_,C),P.fillStyle="#F2C230",P.fillRect(0,C*.86,_,C*.05),Oe(P,i.logo||"",_/2,C*.45,Math.min(C*.5,_/Math.max(3,String(i.logo||"").length)*1.3),"#fff")})},Y,E,M,v)}function Ve(y,H,Y,E){ge=new mn(new kt(.2,.13),new dt({side:Yt}),y),ge.userData.d=[...Array(y)].map(()=>[(xe()-.5)*H,xe()*8,E+xe()*Y,xe()*6.28,.8+xe()]);for(let M=0;M<y;M++)ge.setColorAt(M,new Ke(["#F2C230","#C8102E","#1f3a93","#159a50","#fff"][M%5]));ge.visible=!1,ge.frustumCulled=!1,pe.add(ge)}let ke={pidato(){fe(()=>{ce(26,.3,30,"#e8d6b0",0,-.3,0),ee(16,.6,6,"#8f1d2c",0,0,-9),ce(15.8,.05,.12,"#F2C230",0,.5,-5.95),ee(26,9,.4,"#f4ecda",0,0,-12.2),[-10,-8.6,8.6,10].forEach(H=>$(.45,.5,8.6,"#fffaf0",H,0,-11)),[-6.8,6.8].forEach(H=>{ee(1.1,2.4,1,"#22252e",H,.6,-7.2),_e(.34,"#555",H,2.1,-6.75),_e(.34,"#555",H,1.3,-6.75)})},0,0,0),Ce(10,3.6,0,3,-11.7,"","",n),fe(()=>{[-3.6,-2.4,2.4,3.6].forEach((H,Y)=>Qe(H,Y))},0,.6,-9.6);let y=fe(()=>{},0,.6,0);Ye(y,0,-7.6,"#F2C230"),Se.saya=We(r,r.jan?"#6B3FA0":"#1f3a93"),Se.saya.G.position.set(0,.6,-8.5),Se.baris=[];for(let H=0;H<6;H++)Se.baris.push(fe(()=>{for(let Y=0;Y<9;Y++){let E=-6.4+Y*1.6+H%2*.5;et(H*9+Y,E,0,Math.PI,"#8f1d2c")}},0,0,-3.4+H*1.7));Se.bendera=[...Array(16)].map((H,Y)=>fe(()=>{$(.03,.03,1.5,"#7a4524",0,0,0),ee(.75,.45,.05,Y%2?"#C8102E":"#F2C230",.4,1.05,0)},-6+Y%8*1.7,1,-3+Math.floor(Y/8)*3.4+Y%3*.5)),Ve(180,14,14,-8)},baris(){fe(()=>{ce(26,.3,24,"#dfe6ef",0,-.3,0);for(let y=0;y<13;y++)for(let H=0;H<12;H++)(y+H)%2&&ce(2,.01,2,"#cfd8e4",-12+y*2,0,-11+H*2);ee(26,7,.4,"#fffdf0",0,0,-5.2),ee(26,.5,.5,"#C8102E",0,6.4,-5),[-9,-3,3,9].forEach(y=>{ee(2.6,3,.15,"#111",y,2,-4.95),F(2.3,2.7,.1,"#bfe3ff",y,2.15,-4.85)}),$(.5,.4,.7,"#c8573a",-8,0,-3.6),_e(.8,"#137a55",-8,1.3,-3.6),$(.5,.4,.7,"#c8573a",9,0,-3.6),_e(.8,"#137a55",9,1.3,-3.6)},0,0,0),Se.saya=We(r,r.jan?"#6B3FA0":"#1f3a93"),Se.saya.G.position.set(-2.4,0,0),Se.saya.G.rotation.y=Math.PI/2,Se.q=[...Array(7)].map((y,H)=>{let Y=We({jan:H%3===1,tudung:H%3===1?Be[H%5]:null,songkok:H%3===0,kulit:H%4,panjang:!1},H%3===1?["#6B3FA0","#137a55"][H%2]:Le[H]);return Y.no=H,Y.G.rotation.y=-Math.PI/2,Y}),Se.idx=0,Se.geser=1,Ve(60,8,4,-2)},kira(){fe(()=>{ce(26,.3,26,"#3a3150",0,-.3,0),ee(18,.5,9,"#4a3f66",0,0,-5),ee(26,10,.4,"#241d38",0,0,-10);for(let y=0;y<9;y++)F(.12,9,.05,y%2?"#F2C230":"#C8102E",-12+y*3,.5,-9.7);[-9,9].forEach(y=>{$(.1,.1,7,"#888",y,0,-2),ee(1,.7,.7,"#22252e",y,6.8,-2)})},0,0,0),Ce(9,2.4,0,6,-9.4,"","",n),Se.tiang=[-4.6,0,4.6].map((y,H)=>fe(()=>ee(2.2,1,1.6,["#1f3a93","#F2C230","#137a55"][H],0,0,0),y,.5,-6.6)),Se.calon=[-4.6,0,4.6].map((y,H)=>{let Y=We(H===1?r:H?{jan:!0,tudung:"#7fc6b0",kulit:2}:{jan:!1,kulit:1},["#22252e",r.jan?"#6B3FA0":"#1f3a93","#137a55"][H]);return Y.G.position.set(y,1.5,-6.6),Y}),Se.peti=[-4.6,0,4.6].map((y,H)=>fe(()=>{ee(1.5,.1,1.1,"#fff",0,.75,0),[-.6,.6].forEach(Y=>ee(.12,.75,.9,"#777",Y,0,0)),ee(1,.9,.8,["#8fb0e8","#ffe9a0","#9fdcbc"][H],0,.85,0),ee(1.1,.12,.9,"#111",0,1.75,0)},y,.5,-2.6)),Se.kertas=[...Array(18)].map((y,H)=>fe(()=>ce(.4,.03,.3,"#ffffff",0,0,0),0,-5,0)),Ve(260,16,12,-10)},cawangan(){fe(()=>{ce(15,.3,16,"#d9b98a",0,-.3,0);for(let y=0;y<15;y++)ce(.03,.01,16,"#b8935f",-7+y,0,0);ee(15,5.4,.3,"#bfe3d2",0,0,-6.2),ee(.3,5.4,16,"#cdeadd",-7.5,0,0),[-4.6,4.6].forEach(y=>{ee(2.2,1.9,.12,"#7a4524",y,2.1,-6),F(1.9,1.6,.1,"#cfeeff",y,2.25,-5.95),ee(.08,1.6,.14,"#7a4524",y,2.25,-5.9)}),ee(4.6,.9,1.3,"#C8102E",0,0,-4),ee(4.8,.1,1.5,"#fff",0,.9,-4),[-1.4,1.4].forEach(y=>{$(.09,.11,.3,"#cfeeff",y,1,-3.7)}),ce(.6,.03,.45,"#fff",0,1.01,-3.8),ee(1.2,.9,.7,"#7a4524",6,0,-5),$(.25,.3,.6,"#c9c9d2",6,.9,-5)},0,0,0),Ce(5.4,1.5,0,3.4,-5.9,"","",n),Se.kipas=fe(()=>{$(.06,.06,.9,"#555",0,0,0),$(.25,.25,.16,"#777",0,-.12,0),[0,1,2].forEach(y=>ee(1.7,.05,.34,"#f2f2f2",Math.cos(y*2.09)*.95,-.08,Math.sin(y*2.09)*.95,-y*2.09))},0,5,.2),Se.saya=We(r,r.jan?"#6B3FA0":"#1f3a93"),Se.saya.G.position.set(0,0,-5),[-1.5,1.5].forEach((y,H)=>ve(H+1,y,-5,0,{})),Se.ahli=[];for(let y=0;y<3;y++)for(let H=0;H<5;H++){let Y=y*5+H,E=Le[Y*3%7],M=ve(Y,-3.6+H*1.8,-1+y*1.9,Math.PI,{kerusi:["#d8263b","#2f6fae","#159a50"][y],baju:E,tanpa:1}),A=fe(()=>{$(.09,.1,.5,E,0,0,0),_e(.11,Re[Y%4],0,.55,0)},-.36,1.1,0,0,M),k=fe(()=>{$(.09,.09,.5,E,0,0,0)},.36,.7,.1,0,M),u=fe(()=>{ee(.16,.3,.08,"#FFE45C",0,.22,0),ee(.16,.13,.08,"#FFE45C",0,0,0)},0,2.6,0,0,M);Se.ahli.push({g:M,a:A,p:u})}Se.angkat=[2,6,13]},debat(){fe(()=>{ce(24,.3,26,"#d7dfe9",0,-.3,0),ee(14,.4,6,"#1f2a44",0,0,-6),ce(13.8,.05,.1,"#F2C230",0,.33,-2.95),ee(24,8.5,.4,"#e9eef6",0,0,-9.4)},0,0,0),fe(()=>{ee(5.4,5.6,.15,"#137a55",-3.4,1.1,-9.1),ee(5.4,5.6,.15,"#C8102E",3.4,1.1,-9.1)}),fe(()=>{ye(3.4,3.4,0,0,0,(y,H,Y)=>{y.fillStyle="#111",y.beginPath(),y.arc(H/2,Y/2,H*.49,0,7),y.fill(),y.fillStyle="#FFE45C",y.beginPath(),y.arc(H/2,Y/2,H*.43,0,7),y.fill(),Oe(y,"VS",H/2,Y/2+8,Y*.42,"#111")}),D.t[0].material.transparent=!0},0,4.4,-8.6),[[-3.2,1,"#159a50"],[3.2,-1,"#e0364c"]].forEach(([y,H,Y])=>{fe(()=>{ee(1.1,1.05,.7,"#7a4524",0,.4,0),ee(1.25,.1,.85,Y,0,1.45,0),F(.7,.45,.02,Y,0,.75,.37)},y+H*.85,0,-4.8,H*.75)}),Se.saya=We(r,r.jan?"#6B3FA0":"#1f3a93"),Se.saya.G.position.set(-3.2,.4,-5.3),Se.saya.G.rotation.y=.75,Se.lawan=We({jan:!1,kulit:2},"#6b1420"),Se.lawan.G.position.set(3.2,.4,-5.3),Se.lawan.G.rotation.y=-.75,Se.ahli=[];for(let y=0;y<4;y++)for(let H=0;H<8;H++){let Y=-5.6+H*1.6+y%2*.3;Se.ahli.push({g:ve(y*8+H,Y,-.4+y*1.6,Math.PI,{kerusi:"#39445e"}),x:Y})}Se.kad=fe(()=>{F(1.2,.8,.06,"#fff",0,0,0)},0,-9,0),Ve(120,10,8,-7)},pau(){fe(()=>{$(19,19,.3,"#2a2440",0,-.3,0,0,0,40),ee(13,.8,5,"#8f1d2c",0,0,-11),ce(12.8,.06,.12,"#F2C230",0,.68,-8.45),ee(20,11,.4,"#1b1630",0,0,-14),[-7.6,7.6].forEach(y=>{ee(3.4,5.4,.2,"#C8102E",y,2.2,-13.6),F(3,.25,.1,"#F2C230",y,3,-13.4)})},0,0,0),Ce(9.6,4,0,3,-13.5,"","",n),Ie(0,-9.4,0,"#F2C230"),Se.saya=We(r,r.jan?"#6B3FA0":"#1f3a93"),Se.saya.G.position.set(0,.8,-10.3),fe(()=>{[-4.4,-3.2,-2,2,3.2,4.4].forEach((y,H)=>et(H+2,y,0,0,"#F2C230"))},0,.8,-11.6),Se.blok=[];for(let y=0;y<2;y++)for(let H=0;H<3;H++){let Y=(H-1)*6.2,E=-4.4+y*6.2,M=new dt({color:"#8a8f99"}),A=new ht(new ot(5.6,.14,5.4),M);A.position.set(Y,.02,E),pe.add(A);let k=fe(()=>{for(let v=0;v<4;v++)for(let P=0;P<5;P++)et(v*5+P+y*7+H*3,-2.1+P*1.05,-1.9+v*1.25,Math.PI,"#4a3f66")},Y,.1,E),u=fe(()=>{for(let v=0;v<4;v++)for(let P=0;P<5;P++)(v*3+P)%4&&($(.07,.08,.6,Le[(v+P)%7],-2.35+P*1.05,1.1,-1.9+v*1.25),_e(.1,Re[P%4],-2.35+P*1.05,1.75,-1.9+v*1.25))},Y,.1,E);u.visible=!1,Se.blok.push({g:k,lampu:M,tg:u,st:0})}Ve(260,20,18,-10)}};function et(y,H,Y,E,M){let A=D,k=y%3===1?Be[y%5]:null;D={g:[],h:[],n:[],t:[]},ee(.7,.1,.65,M,0,.32,0),ee(.7,.8,.1,M,0,.42,-.34),Ue(Le[y*5%7],y%4,{duduk:!0,td:k,songkok:!k&&y%4===0});let u=new xt().makeRotationY(E).setPosition(H,0,Y);[...D.g,...D.h].forEach(v=>v.applyMatrix4(u)),A.g.push(...D.g),A.h.push(...D.h),D=A}function Qe(y,H){et(H+5,y,0,0,"#F2C230")}function Ye(y,H,Y,E){let M=pe;pe=y,Ie(H,Y,0,E),pe=M}let te={sorak:0,lompat:0,pusing:0,putusan:null,nilai:0,kira:0};function mt(y,H){te.sorak=Math.max(0,te.sorak-H*.35);let Y=te.sorak,E=m.aspect<1,M=(A,k,u)=>{A.tgn.forEach(v=>{v.rotation.x=v.userData.q===k||k===0?u:0})};if(De==="pidato")Se.baris.forEach((A,k)=>{A.position.y=Math.abs(Math.sin(y*9+k))*.28*Y}),Se.bendera.forEach((A,k)=>{A.rotation.z=Math.sin(y*7+k)*.45*(.15+Y),A.position.y=Y>.05?1:-3}),M(Se.saya,0,-.9-Math.sin(y*3)*.3-Y*1.4),Xe(Math.sin(y*.18)*1.6,3.7,E?7.4:5.4,0,1.9,-9,E?54:44);else if(De==="baris")Se.geser=Math.min(1,Se.geser+H*1.6),Se.q.forEach((A,k)=>{let u=k-Se.idx+(1-Je(Se.geser)),v=-.9+u*1.7,P=0;u<0&&(v=-.9+u*1.2,P=-u*2.6,A.G.rotation.y=-Math.PI/2-.8),A.G.position.set(v,Math.abs(Math.sin(y*9))*.06*(Se.geser<1?1:0),P),A.kaki.forEach(_=>{_.rotation.x=Se.geser<1?Math.sin(y*9)*.5*_.userData.q:0}),A.G.visible=u>-2,A.tgn.forEach(_=>{_.rotation.x=Math.abs(u)<.1&&_.userData.q>0?-1.35+Math.sin(y*9)*.1*(Y>0?1:0):0})}),M(Se.saya,-1,-1.35+(Y>0?Math.sin(y*9)*.12:0)),Xe(-.7+Math.sin(y*.2)*.3,2.2,E?8.6:6.4,-.6,1.55,0,E?46:42);else if(De==="kira"){let A=te.nilai;(te.tinggi||[.62,1,.8]).forEach((v,P)=>{let _=.2+Je(A)*v*3.4+(A>.1&&A<1?Math.sin(y*5+P*2)*.06:0);Se.tiang[P].scale.y=_,Se.calon[P].G.position.y=.5+_}),Se.kertas.forEach((v,P)=>{let _=(y*.7+P/18)%1,C=[-4.6,0,4.6][P%3];v.visible=A>0&&A<1,v.position.set(C+Math.sin(P*7)*.3*_,2.4+_*2.2,-2.6-_*3),v.rotation.set(_*5,P,_*3)});let k=A>=1,u=te.juara==null?1:te.juara;k&&!te.sudah&&(te.sudah=1,te.sorak=1),Se.calon.forEach((v,P)=>M(v,0,k&&P===u?-2.8:0)),Xe(Math.sin(y*.2)*1.2,3.6+A*.6,E?14.5:7.5,0,(E?1.6:2.7)+A*.5,-6,E?48:42),k&&u===1&&(te.sorak=Math.max(te.sorak,.5))}else if(De==="cawangan")Se.kipas.rotation.y=y*7,Se.ahli.forEach((A,k)=>{let u=Se.angkat.indexOf(k)>=0;A.a.position.y=1.1+(u?.28+Math.sin(y*6+k)*.05:-.42),A.p.visible=u,A.p.position.y=2+Math.sin(y*4+k)*.08,A.g.position.y=u?.06:Math.max(0,te.panas||0)*Math.abs(Math.sin(y*8+k))*.12}),M(Se.saya,1,-1.1-Math.sin(y*2)*.15),Xe(E?1.2+Math.sin(y*.2)*.4:2,E?4.5:4,E?9:7.2,0,E?-.3:1.2,-2.4,E?50:44);else if(De==="debat"){let A=te.giliran||0;Se.ahli.forEach((k,u)=>{let v=u*7919%100/100<.5+(te.nilai||0)/200;k.g.position.y=Y*Math.abs(Math.sin(y*9+u))*.3*(te.nilai>=0===v?1:.15)}),M(Se.saya,0,-.9-(A===1?.8+Math.sin(y*8)*.3:0)),M(Se.lawan,0,-.9-(A===2?.8+Math.sin(y*8)*.3:0)),Se.lawan.G.position.y=.4+(A===2?Math.abs(Math.sin(y*8))*.08:0),Se.saya.G.position.y=.4+(A===1?Math.abs(Math.sin(y*8))*.08:0),Xe((te.nilai||0)*-.012+Math.sin(y*.2)*.4,3.3,E?10:6.2,0,E?1.1:2.1,-6,E?50:44)}else De==="pau"&&(Se.blok.forEach((A,k)=>{A.lampu.color.set(["#8a8f99","#22b463","#e0364c"][A.st]),A.tg.visible=te.undi&&A.st===1,A.tg.position.y=.1+Math.sin(y*6+k)*.06,A.g.position.y=.1+Y*Math.abs(Math.sin(y*9+k))*.2*(A.st===1?1:0)}),M(Se.saya,0,-.9-Math.sin(y*2.4)*.5),Xe(Math.sin(y*.16)*2,E?9:7.4,E?14.5:10.5,0,E?-1.8:1.2,-6.5,E?54:44));ge&&(ge.visible=Y>.35,ge.visible&&(ge.userData.d.forEach((A,k)=>{let u=((A[1]-y*A[4]*1.5)%8+8)%8;G.compose(ne.set(A[0],u,A[2]),b.setFromEuler(z.set(y*2+A[3],y+A[3],0)),N),ge.setMatrixAt(k,G)}),ge.instanceMatrix.needsUpdate=!0))}function Xe(y,H,Y,E,M,A,k){m.position.set(y,H,Y),m.fov=k,m.updateProjectionMatrix(),m.lookAt(E,M,A)}function at(y){pe&&(p.remove(pe),pe.traverse(H=>{H.geometry&&H.geometry.dispose()})),pe=new bt,p.add(pe),Se={},ge=null,ze=7,De=y,Object.assign(te,{sorak:0,nilai:0,undi:0,giliran:0,sudah:0,panas:0,tinggi:null,juara:null}),p.background=new Ke({pidato:"#f3dfb6",baris:"#e9f1f8",kira:"#1b1630",cawangan:"#cdeadd",debat:"#dbe5f1",pau:"#120e22"}[y]),ke[y]()}let Fe=0,st=0,qe=!1,Ze={st:te,pasang:y=>{at(y),q()},get A(){return Se},sorak:y=>{te.sorak=Math.max(te.sorak,y),q()},minta:q,ke:y=>{st=y,mt(y,.001),l.render(p,m)},mati:()=>{o=!0,de.disconnect(),document.removeEventListener("visibilitychange",q),pe&&pe.traverse(y=>{y.geometry&&y.geometry.dispose(),y.material&&y.material.dispose(),y.isInstancedMesh&&y.dispose()}),[x,R,V,g].forEach(y=>y.dispose()),l.dispose(),l.forceContextLoss&&l.forceContextLoss()}};function q(){!qe&&!o&&De&&(qe=!0,requestAnimationFrame(oe))}function S(){let y=t.getBoundingClientRect();o||!y.width||!y.height||(l.setSize(y.width,y.height,!1),m.aspect=y.width/y.height,De&&(mt(st,.001),l.render(p,m)))}function oe(y){if(qe=!1,o)return;let H=y-Fe,Y=Math.min(.05,Math.max(0,H/1e3));if(Fe=y,st+=Y,H>0&&H<400&&(d.push(H),d.length>=24)){let E=1e3*d.length/d.reduce((M,A)=>M+A,0);d=[],E<40&&h>.8?(h=Math.max(.75,h*.75),l.setPixelRatio(h),S()):E<12&&++f>=3&&i.perlahan&&i.perlahan(E)}mt(st,Y),l.render(p,m),!document.hidden&&(!a||te.sorak>0||De==="kira"&&te.nilai<1)&&q()}let de=new ResizeObserver(S);return de.observe(t),S(),document.addEventListener("visibilitychange",q),e.addEventListener("webglcontextlost",y=>{y.preventDefault(),!o&&i.hilang&&i.hilang()}),Ze}var j1="#111111";function of(i){let e=i.kanvas,t=i.bekas,n=!1,s=new rn({canvas:e,antialias:!0,powerPreference:"low-power"}),r=Math.min(window.devicePixelRatio||1,2),a=[],o=0;s.setPixelRatio(r);let l=matchMedia("(prefers-reduced-motion: reduce)").matches,c=i.teks||{},h=i.warna||"#d7263d",d=new tn,f=new Lt(34,1,.1,300),p=new nn(16777215,10131144,1.7);d.add(p);let m=new Vt(16774364,1.9);m.position.set(5,12,9),d.add(m);let I=new qt(new Uint8Array([120,195,255]),3,1,$t);I.needsUpdate=!0;let g=new Jt({vertexColors:!0,gradientMap:I}),x=new dt({color:j1,side:Rt}),R=new dt({vertexColors:!0}),V=null,D=.05,K=new xt,G=new Ft,b=new jt,z=new se,ne=new se(1,1,1);function N(u,v){let P=new Ke(v),_=u.attributes.position.count,C=new Float32Array(_*3);for(let Z=0;Z<_;Z++)C[Z*3]=P.r,C[Z*3+1]=P.g,C[Z*3+2]=P.b;return u.setAttribute("color",new zt(C,3)),u}function L(u,v,P,_,C,Z,J,T,U,ie){K.compose(z.set(_,C,Z),G.setFromEuler(b.set(T||0,J||0,U||0)),ne),u.applyMatrix4(K),N(u,P),(ie?V.n:V.g).push(u),v&&(v.applyMatrix4(K),V.h.push(v))}let j=(u,v,P,_,C,Z,J,T,U,ie)=>L(new ot(u,v,P),new ot(u+D*2,v+D*2,P+D*2),_,C,Z+v/2,J,T,U,ie),ee=(u,v,P,_,C,Z,J,T)=>L(new ot(u,v,P),null,_,C,Z+v/2,J,T),ce=(u,v,P,_,C,Z,J,T)=>L(new ot(u,v,P),null,_,C,Z+v/2,J,T,0,0,1),F=(u,v,P,_,C)=>L(new Mt(u,8,6),null,v,P,_,C,0,0,0,1),ae=(u,v,P,_,C,Z,J,T,U,ie)=>L(new Et(u,v,P,ie||12),new Et(u+D,v+D,P+D*2,ie||12),_,C,Z+P/2,J,0,T,U),$=(u,v,P,_,C,Z)=>{let J=new Mt(u,14,10),T=new Mt(u+D,14,10);Z&&(J.scale(1,Z,1),T.scale(1,Z,1)),L(J,T,v,P,_,C)};function _e(u,v,P,_,C,Z){let J=V;V={g:[],h:[],n:[],t:[]},u();let T=new bt;return[["g",g],["h",x],["n",R]].forEach(([U,ie])=>{V[U].length&&T.add(new ht(Gt(V[U]),ie))}),V.t.forEach(U=>T.add(U)),T.position.set(v||0,P||0,_||0),T.rotation.y=C||0,(Z||xe).add(T),V=J,T}function fe(u,v,P,_,C,Z,J){let T=document.createElement("canvas"),U=110;T.width=Math.round(u*U),T.height=Math.round(v*U),Z(T.getContext("2d"),T.width,T.height);let ie=new an(T);ie.colorSpace=Ut,ie.anisotropy=4;let O=new ht(new kt(u,v),new dt({map:ie}));O.position.set(P,_,C),O.rotation.y=J||0,V.t.push(O)}let ye=(u,v,P,_,C,Z)=>{u.fillStyle=Z,u.font=`800 ${C}px PJS, sans-serif`,u.textAlign="center",u.textBaseline="middle",u.fillText(v,P,_)},Oe=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],Re=7,ze=()=>(Re=Re*16807%2147483647)/2147483647,xe;function pe(u,v,P){P=P||{};let _=P.duduk?.5:.85;P.duduk?j(.4,.16,.5,"#2b2f3a",0,.42,.22):(ae(.13,.13,.85,"#2b2f3a",-.14,0,0),ae(.13,.13,.85,"#2b2f3a",.14,0,0)),ae(.3,.36,.75,u,0,_,0),P.tanpaLengan||(ae(.09,.09,.55,u,-.4,_+.12,.12,-.5),ae(.09,.09,.55,u,.4,_+.12,.12,-.5)),P.td?($(.33,P.td,0,_+1,-.03,1.15),$(.24,Oe[v],0,_+1.02,.13)):($(.27,Oe[v],0,_+1,0,1.1),$(.275,"#1b1713",0,_+1.12,-.06,.8),P.songkok&&ae(.26,.28,.24,"#15151b",0,_+1.15,0)),ee(.05,.06,.03,"#111",-.09,_+1,P.td?.36:.27),ee(.05,.06,.03,"#111",.09,_+1,P.td?.36:.27)}function Ue(u,v){let P=new bt;xe.add(P);let _=u.jan,C=Oe[u.kulit||0];_e(()=>{ae(.3,.36,.75,v,0,.85,0),_?ae(.36,.46,.85,v,0,.06,0):(ae(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(U=>$(.035,"#F2C230",0,1.2+U*.15,.34))),u.tudung?($(.33,u.tudung===!0?"#F2C230":u.tudung,0,1.85,-.03,1.15),$(.24,C,0,1.87,.13)):($(.27,C,0,1.85,0,1.1),$(.275,u.rambut||"#1b1713",0,1.97,-.06,.8),u.panjang&&$(.29,u.rambut||"#1b1713",0,1.77,-.12,1.2),u.songkok&&ae(.26,.28,.24,"#15151b",0,2,0));let T=u.tudung?.36:.27;ee(.05,.06,.03,"#111",-.09,1.85,T),ee(.05,.06,.03,"#111",.09,1.85,T);{let U=new An(.06,.015,6,10,Math.PI);U.rotateZ(Math.PI),L(U,null,"#7a2a20",0,1.75,T-.005)}},0,0,0,0,P);let Z=_?[]:[-1,1].map(T=>{let U=_e(()=>ae(.13,.13,.8,"#22252e",0,-.8,0),.15*T,.82,0,0,P);return U.userData.q=T,U}),J=[-1,1].map(T=>{let U=_e(()=>{ae(.09,.1,.55,v,0,-.55,0),$(.1,C,0,-.6,0)},.37*T,1.5,0,0,P);return U.userData.q=T,U});return{G:P,kaki:Z,tgn:J}}let We=new Ke(h),Le={};We.getHSL(Le);let Be=Le.h>.28&&Le.h<.55&&Le.s>.2?"#d7263d":"#0b6a4f",Je="",Se=[],De=[],nt=null,ge=null,ve=[50],Pe=-1,Ie=0,Ce=0;function Ve(u,v,P,_,C,Z){return _e(()=>{j(.85,.14,.75,Z||"#2b2f3a",0,.3,0),j(.85,1.05,.14,Z||"#2b2f3a",0,.42,-.4),pe(u,v.kulit||0,{duduk:1,td:v.tudung,songkok:v.songkok})},P,0,_,C)}function ke(u){xe&&(d.remove(xe),xe.traverse(v=>{v.geometry&&v.geometry.dispose()})),xe=new bt,d.add(xe),d.background=new Ke(u),Re=9,Se=[],De=[],ge=null}function et(u,v,P,_,C,Z){ae(u,u,v,P,C||0,_,Z||0,0,0,48)}function Qe(){if(!ge)return;let u=ge.g,v=ge.c.width,P=ge.c.height;u.fillStyle="#0d1b4c",u.fillRect(0,0,v,P);let _=u.createLinearGradient(0,0,v,0);_.addColorStop(0,h),_.addColorStop(.5,"#0d1b4c"),_.addColorStop(1,Be),u.fillStyle=_,u.fillRect(0,0,v,P*.34),ye(u,c.debat||"DEBAT CALON",v/2,P*.18,P*.19,"#FFE45C"),u.strokeStyle="rgba(255,255,255,.25)",u.lineWidth=3,u.setLineDash([14,12]),u.beginPath(),u.moveTo(60,P*.66),u.lineTo(v-60,P*.66),u.stroke(),u.setLineDash([]),ye(u,c.anda||"ANDA",110,P*.45,34,"#ffb3bd"),ye(u,c.lawan||"LAWAN",120,P*.9,34,"#9ff0cb"),u.strokeStyle="#FFE45C",u.lineWidth=11,u.lineJoin="round",u.beginPath();let C=40;ve.slice(-C).forEach((Z,J)=>{let T=220+J*(v-300)/(C-1),U=P*.66-(Z-50)/50*P*.27;J?u.lineTo(T,U):u.moveTo(T,U)}),u.stroke(),ge.t.needsUpdate=!0}function Ye(){Je="debat",ke("#0b1030"),ve=[50],_e(()=>{et(16,.3,"#141b45",-.3),et(6.4,.3,"#2a3aa0",0,0,-.4),et(6,.02,"#3b4fd0",.3,0,-.4),ee(.14,.02,5.4,"#FFE45C",0,.33,.4),j(22,9,.4,"#19225c",0,0,-7.4);for(let U=0;U<11;U++)ce(.16,8.4,.1,U%2?"#5b7cff":"#d7263d",-10+U*2,.2,-7.1);j(9.8,5.4,.3,"#0b0f26",0,2.1,-6.6),[-1,1].forEach(U=>{let ie=U*3.1;j(1.35,1.1,.75,U<0?h:Be,ie,.3,.55,U*-.35),j(1.5,.12,.9,"#f4ecda",ie,1.4,.55,U*-.35),ae(.02,.02,.3,"#444",ie+U*-.42,1.5,.6),$(.06,"#111",ie+U*-.42,1.84,.6)}),j(3.1,.85,.95,"#f4ecda",0,.3,-2.1),j(3.3,.12,1.1,"#1f3a93",0,1.15,-2.1),ee(.5,.02,.36,"#fff",-.3,1.28,-2),j(16,.22,.22,"#50566b",0,8.3,1.4),j(16,.22,.22,"#50566b",0,8.3,-3);for(let U=0;U<7;U++)ae(.24,.34,.5,"#22252e",-6+U*2,7.6,1.4,.5),F(.24,"#fff6c9",-6+U*2,7.55,1.5);for(let U=0;U<3;U++)j(15,.45+U*.45,1.5,"#10163a",0,-.3,7.4+U*1.7);[-1,1].forEach(U=>{let ie=U*5.6,O=4;ae(.05,.3,1.5,"#22252e",ie,0,O),j(.55,.55,1,"#3a4054",ie,1.5,O,U*.75),ae(.2,.2,.35,"#111",ie-U*.45,1.65,O-.5,1.57),F(.07,"#ff2d2d",ie,2.2,O)})},0,0,0);let u=document.createElement("canvas");u.width=1024,u.height=530;let v=new an(u);v.colorSpace=Ut;let P=new ht(new kt(9.3,4.85),new dt({map:v}));P.position.set(0,4.8,-6.4),xe.add(P),ge={c:u,g:u.getContext("2d"),t:v},Qe();let _=Ue(i.saya||{kulit:0,songkok:!0},h),C=Ue({kulit:1},Be);[[_,-3.3,.35],[C,3.3,-.35]].forEach(([U,ie,O])=>{U.G.position.set(ie,.3,-.35),U.G.rotation.y=O,Se.push(U)});let Z=Ve("#6B3FA0",{kulit:2,tudung:"#F2C230"},0,-3,0);Z.position.y=.45;let J=["#F2C230","#e8a0b4","#7fc6b0","#f8fafc"],T=["#1f3a93","#c9452f","#137a55","#8f1d2c","#e9e3cd","#6B3FA0"];for(let U=0;U<3;U++)for(let ie=0;ie<9;ie++){let O=Ve(T[(ie*2+U)%6],{kulit:(ie+U)%4,tudung:(ie+U)%3===0?J[ie%4]:null,songkok:(ie+U)%5===1},-6+ie*1.5+U%2*.5,7.4+U*1.7,Math.PI,"#39418a");O.position.y=.15+U*.45,O.userData.p=U*9+ie,De.push(O)}}let te={setuju:"#22b463",ragu:"#F2B705",bantah:"#e0364c",anda:"#5b7cff"};function mt(u){Je="sidang",ke("#1b1440");let v=u.negara.length;_e(()=>{et(17,.3,"#5a1626",-.3),et(13,.02,"#7a1f33",0),et(9.6,.02,"#F2C230",.01),et(9.4,.02,"#8f2740",.02);for(let _=0;_<40;_++){let C=_*Math.PI/20;j(1.02,.95,.95,"#7a4524",Math.sin(C)*5.6,0,Math.cos(C)*5.6,C)}for(let _=0;_<40;_++){let C=_*Math.PI/20;ee(1.06,.1,1.15,"#c98a4b",Math.sin(C)*5.6,.96,Math.cos(C)*5.6,C)}et(2.4,.3,"#137a55",.03);for(let _=0;_<26;_++){let C=_*2.4,Z=Math.sqrt(_/26)*2.1;$(.3,["#ff9ab0","#fff","#F2C230","#b28bff"][_%4],Math.sin(C)*Z,.5,Math.cos(C)*Z)}ae(.5,.7,.5,"#F2C230",0,.3,0),$(.62,"#3b7dd8",0,1.3,0),$(.27,"#22b463",.36,1.5,.36),$(.3,"#22b463",-.4,1.15,.36),$(.27,"#22b463",.1,1.1,-.5);for(let _=0;_<16;_++){let C=Math.PI*(.52+_/15*.96);j(3,8.5,.4,_%2?"#f4ecda":"#e6d9b8",Math.sin(C)*14,0,Math.cos(C)*14,C),_%2===0&&ce(.3,6.6,.12,"#ffe9a8",Math.sin(C)*13.7,.8,Math.cos(C)*13.7,C)}for(let _=0;_<14;_++){let C=_*Math.PI/7;F(.24,"#fff6c9",Math.sin(C)*5,7.6,Math.cos(C)*5)}},0,0,0),_e(()=>fe(9.4,2.1,0,6.2,-12,(_,C,Z)=>{_.fillStyle="#12306E",_.fillRect(0,0,C,Z),_.fillStyle="#F2C230",_.fillRect(0,Z-22,C,22),ye(_,c.sidang||"SIDANG KEMUNCAK ASEAN",C/2,Z*.45,Z*.33,"#fff")}),0,0,0);let P=["#22252e","#1f3a93","#4a2a5e","#2d4a3a","#5e3a1c","#22252e","#33415e"];u.negara.forEach((_,C)=>{let Z=C*2*Math.PI/v,J=Math.sin(Z),T=Math.cos(Z),U=C===0,ie=Ve(U?"#1f3a93":P[C%7],U&&i.saya?{kulit:i.saya.kulit,tudung:i.saya.tudung===!0?"#F2C230":i.saya.tudung,songkok:i.saya.songkok}:{kulit:C*3%4,tudung:C===1?"#F2C230":null,songkok:U||C===2||C===9},J*7.25,T*7.25,Z+Math.PI,U?"#8f1d2c":"#F2C230");ie.userData.q=Z,Se.push({G:ie}),_e(()=>{fe(1.75,.5,0,1.36,.02,(he,X,w)=>{he.fillStyle="#fff",he.fillRect(0,0,X,w),he.fillStyle=_.w,he.fillRect(0,0,14,w),ye(he,_.n,X/2+6,w*.54,Math.min(w*.52,X/_.n.length*1.45),"#111")},Math.PI),fe(1.75,.5,0,1.36,0,(he,X,w)=>{he.fillStyle="#fff",he.fillRect(0,0,X,w),he.fillStyle=_.w,he.fillRect(0,0,14,w),ye(he,_.n,X/2+6,w*.54,Math.min(w*.52,X/_.n.length*1.45),"#111")})},J*5.15,0,T*5.15,Z+Math.PI);let O=new Mt(.3,16,12),ue=new ht(O,new dt({color:te[_.s]})),re=new ht(new Mt(.37,16,12),x);ue.add(re),ue.position.set(J*7.25,2.75,T*7.25),ue.userData.i=C,xe.add(ue),De.push(ue)})}let Xe="lebar",at=new se,Fe=new se,st=new se,qe=new se,Ze=40;function q(){let u=f.aspect<1,v=Math.sin(Ie*.25);if(Je==="debat")return Xe==="anda"?(st.set(-1.1,2.5,4.3+(u?1.6:0)),qe.set(-3.1,u?1.55:1.8,0),38):Xe==="lawan"?(st.set(1.1,2.5,4.3+(u?1.6:0)),qe.set(3.1,u?1.55:1.8,0),38):Xe==="penonton"?(st.set(-4.2,3.2,-3.4),qe.set(1.5,.8,8),u?62:46):(st.set(v*1.4,u?4.6:4.2,u?17.5:11.6),qe.set(0,u?2.1:2.6,-2),u?f.aspect<.5?58:51:44);if(Xe==="negara"&&nt!==null){let P=Se[nt].G.userData.q;return st.set(Math.sin(P)*1.9,2.7,Math.cos(P)*1.9),qe.set(Math.sin(P)*7.2,u?.75:1.3,Math.cos(P)*7.2),u?50:40}return Xe==="kerusi"?(st.set(.9,4.2,10),qe.set(0,u?.2:1,-3),u?66:50):(st.set(Math.sin(v*.5)*14,u?14.5:9.5,u?18.5:14.5),qe.set(0,u?-1.6:.6,u?1.6:-.6),u?f.aspect<.5?58:52:44)}function S(u){let v=q(),P=u?1:.08;at.lerp(st,P),Fe.lerp(qe,P),Ze+=(v-Ze)*P,f.position.copy(at),f.fov=Ze,f.updateProjectionMatrix(),f.lookAt(Fe),Je==="debat"?(Se.forEach((_,C)=>{let Z=Pe===C;_.tgn.forEach(J=>{let T=J.userData.q>0;J.rotation.x=Z?-(T?1.25+Math.sin(Ie*7)*.35:.75+Math.sin(Ie*5)*.2):-.55,J.rotation.z=J.userData.q*.12}),_.G.position.y=.3+(Z?Math.abs(Math.sin(Ie*6))*.03:0)}),De.forEach(_=>{_.position.y=.15+Math.floor(_.userData.p/9)*.45+(Ce>0?Math.abs(Math.sin(Ie*10+_.userData.p))*.14:0)})):De.forEach((_,C)=>{_.position.y=2.75+Math.sin(Ie*2+C)*.06,_.visible=Xe!=="negara"&&!(Xe==="kerusi"&&C===0),_.scale.setScalar(nt===C?1.35+Math.sin(Ie*6)*.12:1)}),s.render(d,f)}let oe=0,de=!1,y=()=>!!Je;function H(){!de&&!n&&y()&&(de=!0,requestAnimationFrame(Y))}function Y(u){if(de=!1,n)return;let v=u-oe,P=Math.min(.05,Math.max(0,v/1e3));if(oe=u,Ie+=P,Ce>0&&(Ce-=P),v>0&&v<400&&(a.push(v),a.length>=24)){let _=1e3*a.length/a.reduce((C,Z)=>C+Z,0);if(a=[],_<40&&r>.8)r=Math.max(.75,r*.75),s.setPixelRatio(r),E();else if(_<12&&++o>=3&&i.perlahan&&(i.perlahan(_),n))return}S(l),!document.hidden&&!l&&H()}function E(){let u=t.getBoundingClientRect();n||!u.width||!u.height||(s.setSize(u.width,u.height,!1),f.aspect=u.width/u.height,y()&&S(!0))}let M=new ResizeObserver(E);M.observe(t),document.addEventListener("visibilitychange",H),e.addEventListener("webglcontextlost",u=>{u.preventDefault(),!n&&i.hilang&&i.hilang()});let A=new qn;return e.addEventListener("click",u=>{if(Je!=="sidang"||!i.ketik)return;let v=e.getBoundingClientRect();A.setFromCamera(new He((u.clientX-v.left)/v.width*2-1,1-(u.clientY-v.top)/v.height*2),f);let P=9e9,_=-1;Se.forEach((C,Z)=>{let J=new se().setFromMatrixPosition(C.G.matrixWorld);J.y=1.4;let T=A.ray.distanceToPoint(J);T<1.1&&T<P&&(P=T,_=Z)}),_>0&&i.ketik(_)}),{st:{},minta:H,pasang:(u,v)=>{u==="sidang"?mt(v):Ye(),nt=null,Xe="lebar",E(),H()},pandang:(u,v)=>{Xe=u,nt=v===void 0?null:v,H()},cakap:u=>{Pe=u,H()},undi:u=>{ve.push(u),Qe(),H()},sorak:()=>{Ce=2.2,H()},status:(u,v)=>{De[u]&&De[u].material.color.set(te[v]),H()},mati:()=>{n=!0,M.disconnect(),document.removeEventListener("visibilitychange",H),xe&&xe.traverse(u=>{u.geometry&&u.geometry.dispose(),u.material&&(u.material.map&&u.material.map.dispose(),u.material.dispose())}),[g,x,R,I].forEach(u=>u.dispose()),s.dispose(),s.forceContextLoss&&s.forceContextLoss()}}}var Zo=.42,Ko=6.6,Jo=1.35,lf=1.05,Lr=6,Yo=1118481,$1=["#e0ac7e","#c98f62","#a86f45","#f0c9a0","#8a5636"];function hf(i){let e=Math.PI/Lr,t=c=>Math.max(1,Math.round(((Ko+c*Jo)*e-lf)/.82))*Lr,n=1,s=t(0);for(;s<i&&n<12;)s+=t(n),n++;let r=[],a=i;for(let c=0;c<n;c++){let h=c===n-1?a:Math.min(a,Math.round(i*t(c)/s));r.push(h),a-=h}let o=[],l=[2,3,1,4,0,5];return r.forEach((c,h)=>{let d=Ko+h*Jo,f=lf/d,p=Array(Lr).fill(Math.floor(c/Lr));for(let m=0;m<c%Lr;m++)p[l[m]]++;p.forEach((m,I)=>{for(let g=0;g<m;g++){let x=I*e+f/2+(e-f)*(g+.5)/m;o.push({t:x,r:d,x:-d*Math.cos(x),z:d*Math.sin(x),y:h*Zo})}})}),o.sort((c,h)=>c.t-h.t||h.r-c.r),{pos:o,baris:n,luar:Ko+(n-1)*Jo+.9}}var cf=i=>(i*2654435761>>>0)/4294967296;function Q1(i){let e=i.kanvas,t=i.bekas,n=i.label,s=new rn({canvas:e,antialias:!0,powerPreference:"low-power"}),r=Math.min(window.devicePixelRatio||1,2),a=r,o=r;s.setPixelRatio(o);let l=new tn,c=new Lt(42,1,.1,250),h=new Pn(c,e);h.enablePan=!1,h.maxPolarAngle=1.45,h.minDistance=.3,h.maxDistance=110,e.style.touchAction="pan-y",l.add(new nn(16777215,14272394,2.1));let d=new Vt(16777215,1.7);d.position.set(-8,20,12),l.add(d);let f=new qt(new Uint8Array([150,215,255]),3,1,$t);f.needsUpdate=!0;let p=S=>new Jt({color:S,gradientMap:f}),m=new dt({color:Yo,side:Rt}),I=new Ri({color:Yo}),g=null,x=null,R=[],V=null,D=15.6,K=!1,G="dewan",b=[],z=!1,ne=0,N=[],L=0,j=0,ee=null,ce=0,F=0,ae=0,$=!1,_e=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,fe=new xt,ye=new se,Oe=new se(1,1,1),Re=new se(1e-4,1e-4,1e-4),ze=new se(0,1,0),xe=new Ke,pe=new Ke("#fffdf0");function Ue(S){S.traverse(oe=>{oe.geometry&&oe.geometry.dispose(),oe.material&&oe.material!==m&&oe.material!==I&&oe.material.dispose(),oe.isInstancedMesh&&oe.dispose()}),l.remove(S)}function We(S,oe,de,y,H,Y,E){let M=new ht(new ot(S,oe,de),p(y)),A=new ht(new ot(S+.1,oe+.1,de+.1),m);M.position.set(H,Y,E),A.position.copy(M.position),g.add(M,A)}function Le(S){let oe=D+4.4,de=new ht(new Et(oe,oe,.3,64),p("#fffdf0"));de.position.y=-.2,g.add(de),de=new ht(new Et(oe+.25,oe+.25,.3,64),new dt({color:Yo})),de.position.y=-.32,g.add(de);for(let Y=1;Y<S;Y++){let E=new Pi,M=.06;E.absarc(0,0,D,-M,Math.PI+M,!1),E.absarc(0,0,Ko+Y*Jo-.72,Math.PI+M,-M,!0);let A=new Ii(E,{depth:Zo,bevelEnabled:!1,curveSegments:36});A.rotateX(Math.PI/2),de=new ht(A,p(Y%2?"#fff2a8":"#fffdf0")),de.position.y=Y*Zo;let k=new Yi(new rr(A,40),I);k.position.y=Y*Zo,g.add(de,k)}We(9,.5,4,"#fff2a8",0,.2,-5.2),We(5.4,.5,2.8,"#fffdf0",0,.7,-5.6),We(3.2,1.3,.7,"#9b5a2c",0,1.6,-4.9),We(1.5,3,.35,"#C8102E",0,2.4,-6.7),We(3.4,.8,1.6,"#9b5a2c",0,.45,.4),We(2.4,.16,.16,"#F2B705",0,1,.4),We(13,5.4,.3,"#fffdf0",0,2.5,-8.2);let y=new ht(new ni(.36,.7,3,10),p("#222")),H=new ht(new Mt(.3,14,10),p("#c98f62"));y.position.set(0,1.7,-5.9),H.position.set(0,2.6,-5.9),g.add(y,H)}function Be(S,oe,de){let y=new mn(S,oe,de);return y.frustumCulled=!1,g.add(y),y}function Je(S,oe,de,y,H,Y){ye.set(de.x+Math.sin(de.ry)*H,de.y+y,de.z+Math.cos(de.ry)*H),fe.compose(ye,de.q,Y),S.setMatrixAt(oe,fe)}function Se(S,oe){let de=R[S],y=de.naik*.55,H=K&&de===V?Re:Oe,Y=x;Je(Y.badan,S,de,.62+y,0,H),Je(Y.badanO,S,de,.62+y,0,H),Je(Y.kep,S,de,1.28+y,0,H),Je(Y.kepO,S,de,1.28+y,0,H),oe&&(Je(Y.ker,S,de,.55,-.34,H),Je(Y.meja,S,de,.28,.5,H),Je(Y.perabot,S,de,0,0,H)),xe.set(de.warna),de.padam&&xe.lerp(pe,.72),Y.badan.setColorAt(S,xe),Y.ker.setColorAt(S,xe),xe.set(de.kulit),de.padam&&xe.lerp(pe,.6),Y.kep.setColorAt(S,xe)}function De(S){Object.keys(x).forEach(oe=>{let de=x[oe];(S||!/^(ker|meja|perabot)$/.test(oe))&&(de.instanceMatrix.needsUpdate=!0,de.boundingSphere=null),de.instanceColor&&(de.instanceColor.needsUpdate=!0)}),Pe()}let nt="";function ge(S){let oe=JSON.stringify(S);if(oe===nt){Pe();return}nt=oe,Ye(),g&&Ue(g),g=new bt,l.add(g),K=!1;let de=S.jumlah,y=hf(de);D=y.luar,Le(y.baris),R=[],V=null;let H=0;S.blok.forEach(E=>{for(let M=0;M<E.n&&H<de;M++,H++){let A=y.pos[H],k=Math.atan2(-A.x,-A.z),u=!!S.anda&&S.anda.i===H,v={...A,i:H,ry:k,q:new Ft().setFromAxisAngle(ze,k),blok:E.nama,warna:u?"#FFC107":E.warna,warnaB:E.warna,kj:u?!!S.anda.kj:H<S.kj,me:u,nama:u?S.anda.nama:"",kulit:$1[Math.floor(cf(H+1)*5)],naik:0,padam:!1};u&&(V=v),R.push(v)}});let Y=R.length;if(x={badan:Be(new ni(.25,.42,2,8),p("#fff"),Y),badanO:Be(new ni(.3,.42,2,8),m,Y),kep:Be(new Mt(.21,10,7),p("#fff"),Y),kepO:Be(new Mt(.255,10,7),m,Y),ker:Be(new ot(.66,.85,.12),p("#fff"),Y),meja:Be(new ot(.78,.5,.3),p("#c98a4b"),Y),perabot:Be(Gt([new ot(.75,.94,.21).translate(0,.55,-.34),new ot(.86,.58,.38).translate(0,.28,.5)]),m,Y)},R.forEach((E,M)=>Se(M,!0)),V){let E=new dt({color:Yo}),M=new ht(new An(.62,.1,8,28),E),A=new ht(new ii(.3,.6,4),E);M.rotation.x=Math.PI/2,A.rotation.x=Math.PI,M.position.set(V.x,V.y+.06,V.z),A.position.set(V.x,V.y+2.5,V.z),V.tanda=[M,A],g.add(M,A)}De(!0),Qe(G==="anda"&&!V?"dewan":G,!0)}function ve(S){S!==o&&(o=S,s.setPixelRatio(S))}function Pe(){!z&&!$&&(z=!0,requestAnimationFrame(Ie))}function Ie(S){z=!1,!($||!e.isConnected||!t.clientWidth)&&(b=b.filter(oe=>oe(S)!==!0),ve(a),s.render(l,c),Ve(),Ce(S),clearTimeout(ae),a<r&&!b.length&&(ae=setTimeout(()=>{!$&&!z&&t.clientWidth&&(ve(r),s.render(l,c))},300)),b.length&&Pe())}function Ce(S){let oe=S-ne;if(ne=S,oe>250||oe<=0){N=[];return}if(N.push(oe),N.length<24)return;let de=1e3*N.length/N.reduce((y,H)=>y+H,0);N=[],de<45&&a>1?a=Math.max(1,a-.25):de<15&&a<=1?++j===2&&i.perlahan&&i.perlahan(Math.round(de)):j=0,q.fps=Math.round(de)}function Ve(){if(n){if(!V||K){n.hidden=!0;return}ye.set(V.x,V.y+3,V.z).project(c),n.hidden=ye.z>1||Math.abs(ye.x)>1||Math.abs(ye.y)>1,n.style.transform=`translate(${(ye.x+1)/2*t.clientWidth}px,${(1-ye.y)/2*t.clientHeight}px) translate(-50%,-100%)`}}h.addEventListener("change",Pe);function ke(S){if(S==="anda"&&V){let H=new se(-V.x,0,-V.z).normalize();return[new se(V.x,V.y+2.45,V.z),new se(V.x,V.y+2.29,V.z).addScaledVector(H,.5),62]}if(S==="speaker")return[new se(0,6.2,-7.4),new se(0,1.6,6),68];let oe=Math.atan(Math.tan(21*Math.PI/180)*c.aspect),de=Math.max(.75,D/15.6),y=Math.max((D+1)/Math.tan(oe),36*de);return[new se(0,y*.74,3*de+y*.67),new se(0,.5,3.4*de),42]}function et(S){!V||K===S||(K=S,V.tanda.forEach(oe=>{oe.visible=!S}),Se(V.i,!0),De(!0))}function Qe(S,oe){G=S;let de=++F,[y,H,Y]=ke(S),E=c.position.clone(),M=h.target.clone(),A=c.fov,k=0;h.enabled=!1,et(!1);let u=P=>{c.position.lerpVectors(E,y,P),h.target.lerpVectors(M,H,P),c.fov=A+(Y-A)*P,c.updateProjectionMatrix(),c.lookAt(h.target)},v=()=>{h.enabled=!0,h.update(),S==="anda"&&et(!0),Pe()};if(oe||_e){u(1),v();return}b.push(P=>{if(de!==F)return!0;k=k||P;let _=Math.min(1,(P-k)/1e3);if(u(_<.5?4*_*_*_:1-Math.pow(-2*_+2,3)/2),_>=1)return v(),!0}),Pe()}function Ye(){ce++,ee=null,x&&R.some(S=>S.naik||S.padam)&&(R.forEach((S,oe)=>{S.naik=0,S.padam=!1,Se(oe)}),De())}function te(S,oe,de){Ye();let y=ce,H=R.length,Y=_e?1:4200,E=0,M=R.map(u=>[u.i,(u.me?-9:0)+(u.kj?0:5)+cf(u.i+7)]).sort((u,v)=>u[1]-v[1]),A=new Array(H).fill(!1);M.slice(0,S.sokong).forEach(u=>{A[u[0]]=!0});let k=u=>{let v=0,P=0,_=!1;R.forEach((C,Z)=>{let J=Math.max(0,Math.min(1,(u-Z/H)*14));J>0&&(A[Z]?v++:P++);let T=A[Z]?J:0,U=!A[Z]&&J>.5;(T!==C.naik||U!==C.padam)&&(C.naik=T,C.padam=U,Se(Z),_=!0)}),_&&De(),oe(v,P)};ee=()=>{ee=null,ce++,k(2),de&&de()},Qe("dewan",!0),b.push(u=>{if(y!==ce)return!0;E=E||u;let v=(u-E)/Y;if(v>1.08)return ee(),!0;k(v)}),Pe()}let mt=new qn,Xe=new He,at=null;e.addEventListener("pointerdown",S=>{at=[S.clientX,S.clientY]}),e.addEventListener("pointercancel",()=>{at=null}),e.addEventListener("pointerup",S=>{if(!at||!x||Math.hypot(S.clientX-at[0],S.clientY-at[1])>8)return;let oe=e.getBoundingClientRect();Xe.set((S.clientX-oe.left)/oe.width*2-1,1-(S.clientY-oe.top)/oe.height*2),mt.setFromCamera(Xe,c);let de=mt.intersectObjects([x.badanO,x.kepO,x.perabot],!1)[0];i.ketik&&i.ketik(de?R[de.instanceId]:null)}),t.addEventListener("wheel",S=>{S.ctrlKey||S.stopPropagation()},{capture:!0,passive:!0}),e.addEventListener("webglcontextlost",S=>{S.preventDefault(),!$&&i.hilang&&i.hilang()});let Fe=0,st=0;function qe(){let S=t.clientWidth,oe=t.clientHeight;!S||!oe||((S!==Fe||oe!==st)&&(Fe=S,st=oe,s.setSize(S,oe,!1),c.aspect=S/oe,c.updateProjectionMatrix(),Qe(G,!0)),Pe())}let Ze=new ResizeObserver(qe);Ze.observe(t);let q={data:ge,ke:Qe,undi:te,batalUndi:Ye,langkau:()=>{ee&&ee()},saiz:qe,fps:0,latar:S=>{l.background=new Ke(S),Pe()},ahli:()=>R,skrin:S=>{let oe=R[S];return ye.set(oe.x,oe.y+1.2,oe.z).project(c),[(ye.x+1)/2*t.clientWidth,(1-ye.y)/2*t.clientHeight]},mati:()=>{$=!0,Ze.disconnect(),h.dispose(),g&&Ue(g),s.dispose()}};return q}window.NusaDewan3DEnjin={buat:Q1,susun:hf,buatUndi:Ku,buatPejabat:ju,buatCeramah:Qu,buatGelaran:tf,buatSumpah:rf,buatMini:af,buatPentas:of,buatKahwin:nf,buatDunia:sf};})();
