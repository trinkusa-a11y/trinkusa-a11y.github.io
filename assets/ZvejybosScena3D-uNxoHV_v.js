import{aM as Ms,W as ip,b3 as Ll,kI as kc,aw as oo,L as Ss,gF as np,gG as Td,lY as sp,aR as ap,aU as Ad,rq as rp,mm as op,jJ as lp,a_ as gr,b9 as ds,he as cp,j1 as up,c_ as hp}from"./game-ui-CZiqG6wK.js";import{b as wd,m as dp,k as Eu,g as fp,v as pp,a as mp}from"./index-BqswhiI3.js";import{d as Nl,b as Rd,c as gp,a as _p,k as kd,l as vp,v as xp,p as Mp,s as Ho,V as yp}from"./ValciuVietos-BzxV_2hP.js";import"./game-catalog-BMtjdcHp.js";import"./phaser-Jt__PiWe.js";import"./supabase-Bfd5Thr0.js";const Cc="187",Sp=0,Tu=1,bp=2,Qr=1,Ep=2,Va=3,is=0,vi=1,$i=2,Qs=0,Xa=1,Ja=2,Au=3,wu=4,Tp=5,js=100,Ap=101,wp=102,Rp=103,kp=104,Cp=200,Ip=201,Pp=202,Lp=203,Cd=204,Id=205,Np=206,Dp=207,Up=208,Fp=209,Op=210,zp=211,Bp=212,Vp=213,Gp=214,Dl=0,Ul=1,Fl=2,Qa=3,Ol=4,zl=5,Bl=6,Vl=7,Pd=0,Hp=1,Wp=2,zn=0,Ld=1,Nd=2,Dd=3,Ic=4,Ud=5,Fd=6,Od=7,Ru="attached",Xp="detached",zd=300,sa=301,er=302,Wo=303,Xo=304,ns=1e3,_n=1001,lo=1002,ei=1003,Bd=1004,Ga=1005,oi=1006,eo=1007,Zi=1008,Ci=1009,Vd=1010,Gd=1011,tr=1012,Pc=1013,xn=1014,Bi=1015,Mn=1016,Lc=1017,Nc=1018,aa=1020,Hd=35902,Wd=35899,Xd=1021,qd=1022,Ji=1023,ss=1026,Qn=1027,Dc=1028,Uc=1029,bs=1030,Fc=1031,Oc=1033,to=33776,io=33777,no=33778,so=33779,Gl=35840,Hl=35841,Wl=35842,Xl=35843,ql=36196,Kl=37492,Yl=37496,$l=37488,jl=37489,co=37490,Zl=37491,Jl=37808,Ql=37809,ec=37810,tc=37811,ic=37812,nc=37813,sc=37814,ac=37815,rc=37816,oc=37817,lc=37818,cc=37819,uc=37820,hc=37821,dc=36492,fc=36494,pc=36495,mc=36283,gc=36284,uo=36285,_c=36286,zc=2200,Bc=2201,qp=2202,ir=2300,nr=2301,qo=2302,ku=2303,Zs=2400,Js=2401,ho=2402,Vc=2500,Kp=2501,Yp=0,Kd=1,vc=2,$p=3200,xc=0,jp=1,Un="",ri="srgb",Pi="srgb-linear",fo="linear",xt="srgb",Ko=7680,Zp=519,Jp=512,Qp=513,em=514,Yd=515,tm=516,im=517,$d=518,jd=519,Zd=35044,Cu="300 es",Qi=2e3,sr=2001;function nm(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function sm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ar(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function am(){const s=ar("canvas");return s.style.display="block",s}const Iu={};function po(...s){const e="THREE."+s.shift();console.log(e,...s)}function Jd(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ne(...s){s=Jd(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ve(...s){s=Jd(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ea(...s){const e=s.join(" ");e in Iu||(Iu[e]=!0,Ne(...s))}function rm(s,e,t){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const om={[Dl]:Dl,[Fl]:Bl,[Ol]:Ol,[Qa]:zl,[Ul]:Ul,[Bl]:Fl,[Vl]:Vl,[zl]:Qa};class as{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const a=n.indexOf(t);a!==-1&&n.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,e);e.target=null}}}const ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pu=1234567;const qa=Math.PI/180,ra=180/Math.PI;function Sn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ui[s&255]+ui[s>>8&255]+ui[s>>16&255]+ui[s>>24&255]+"-"+ui[e&255]+ui[e>>8&255]+"-"+ui[e>>16&15|64]+ui[e>>24&255]+"-"+ui[t&63|128]+ui[t>>8&255]+"-"+ui[t>>16&255]+ui[t>>24&255]+ui[i&255]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]).toLowerCase()}function at(s,e,t){return Math.max(e,Math.min(t,s))}function Gc(s,e){return(s%e+e)%e}function lm(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function cm(s,e,t){return s!==e?(t-s)/(e-s):0}function Ka(s,e,t){return(1-t)*s+t*e}function um(s,e,t,i){return Ka(s,e,1-Math.exp(-t*i))}function hm(s,e=1){return e-Math.abs(Gc(s,e*2)-e)}function dm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function fm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function pm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function mm(s,e){return s+Math.random()*(e-s)}function gm(s){return s*(.5-Math.random())}function _m(s){s!==void 0&&(Pu=s);let e=Pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vm(s){return s*qa}function xm(s){return s*ra}function Mm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function ym(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Qd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Sm(s,e,t,i,n){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+i)/2),u=r((e+i)/2),h=a((e-i)/2),d=r((e-i)/2),f=a((i-e)/2),g=r((i-e)/2);switch(n){case"XYX":s.set(o*u,l*h,l*d,o*c);break;case"YZY":s.set(l*d,o*u,l*h,o*c);break;case"ZXZ":s.set(l*h,l*d,o*u,o*c);break;case"XZX":s.set(o*u,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*u,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*u,o*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Ao(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hc(s,e){if(e.constructor===Float32Array)return s;const t=Ao(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Wc(s,e){if(e.constructor===Float32Array)return s;const t=Ao(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const bm={DEG2RAD:qa,RAD2DEG:ra,generateUUID:Sn,clamp:at,euclideanModulo:Gc,mapLinear:lm,inverseLerp:cm,lerp:Ka,damp:um,pingpong:hm,smoothstep:dm,smootherstep:fm,randInt:pm,randFloat:mm,randFloatSpread:gm,seededRandom:_m,degToRad:vm,radToDeg:xm,isPowerOfTwo:Mm,ceilPowerOfTwo:ym,floorPowerOfTwo:Qd,setQuaternionFromProperEuler:Sm,normalize:Wc,denormalize:Hc},uu=class uu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*n+e.x,this.y=a*n+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uu.prototype.isVector2=!0;let Ge=uu;class Kt{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,a,r,o){let l=i[n+0],c=i[n+1],u=i[n+2],h=i[n+3],d=a[r+0],f=a[r+1],g=a[r+2],x=a[r+3];if(h!==x||l!==d||c!==f||u!==g){let p=l*d+c*f+u*g+h*x;p<0&&(d=-d,f=-f,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){const y=Math.acos(p),A=Math.sin(y);m=Math.sin(m*y)/A,o=Math.sin(o*y)/A,l=l*m+d*o,c=c*m+f*o,u=u*m+g*o,h=h*m+x*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+g*o,h=h*m+x*o;const y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,n,a,r){const o=i[n],l=i[n+1],c=i[n+2],u=i[n+3],h=a[r],d=a[r+1],f=a[r+2],g=a[r+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(n/2),h=o(a/2),d=l(i/2),f=l(n/2),g=l(a/2);switch(r){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(a-c)*f,this._z=(r-n)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(n+r)/f,this._z=(a+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(a-c)/f,this._x=(n+r)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(r-n)/f,this._x=(a+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+r*o+n*c-a*l,this._y=n*u+r*l+a*o-i*c,this._z=a*u+r*c+i*l-n*o,this._w=r*u-i*o-n*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const hu=class hu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*n,this.y=a[1]*t+a[4]*i+a[7]*n,this.z=a[2]*t+a[5]*i+a[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*n-o*i),u=2*(o*t-a*n),h=2*(a*i-r*t);return this.x=t+l*c+r*h-o*u,this.y=i+l*u+o*c-a*h,this.z=n+l*h+a*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n,this.y=a[1]*t+a[5]*i+a[9]*n,this.z=a[2]*t+a[6]*i+a[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=n*l-a*o,this.y=a*r-i*l,this.z=i*o-n*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yo.copy(this).projectOnVector(e),this.sub(Yo)}reflect(e){return this.sub(Yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hu.prototype.isVector3=!0;let L=hu;const Yo=new L,Lu=new Kt,du=class du{constructor(e,t,i,n,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,r,o,l,c)}set(e,t,i,n,a,r,o,l,c){const u=this.elements;return u[0]=e,u[1]=n,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],x=n[0],p=n[3],m=n[6],y=n[1],A=n[4],S=n[7],T=n[2],E=n[5],_=n[8];return a[0]=r*x+o*y+l*T,a[3]=r*p+o*A+l*E,a[6]=r*m+o*S+l*_,a[1]=c*x+u*y+h*T,a[4]=c*p+u*A+h*E,a[7]=c*m+u*S+h*_,a[2]=d*x+f*y+g*T,a[5]=d*p+f*A+g*E,a[8]=d*m+f*S+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*o*c-i*a*u+i*o*l+n*a*c-n*r*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*r-o*c,d=o*l-u*a,f=c*a-r*l,g=t*h+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(n*c-u*i)*x,e[2]=(o*i-n*r)*x,e[3]=d*x,e[4]=(u*t-n*l)*x,e[5]=(n*a-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(r*t-i*a)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-n*c,n*l,-n*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return ea("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($o.makeScale(e,t)),this}rotate(e){return ea("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($o.makeRotation(-e)),this}translate(e,t){return ea("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($o.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};du.prototype.isMatrix3=!0;let He=du;const $o=new He,Nu=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Du=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Em(){const s={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(n,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===xt&&(n.r=Bn(n.r),n.g=Bn(n.g),n.b=Bn(n.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===xt&&(n.r=ta(n.r),n.g=ta(n.g),n.b=ta(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Un?fo:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Pi]:{primaries:e,whitePoint:i,transfer:fo,toXYZ:Nu,fromXYZ:Du,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Nu,fromXYZ:Du,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),s}const st=Em();function Bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ta(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ws;class Tm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ws===void 0&&(ws=ar("canvas")),ws.width=e.width,ws.height=e.height;const n=ws.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=ws}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ar("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=Bn(a[r]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bn(t[i]/255)*255):t[i]=Bn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Am=0;class Xc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(jo(n[r].image)):a.push(jo(n[r]))}else a=jo(n);i.url=a}return t||(e.images[this.uuid]=i),i}}function jo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Tm.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}let wm=0;const Zo=new L;class Yt extends as{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,i=_n,n=_n,a=oi,r=Zi,o=Ji,l=Ci,c=Yt.DEFAULT_ANISOTROPY,u=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Sn(),this.name="",this.source=new Xc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zo).x}get height(){return this.source.getSize(Zo).y}get depth(){return this.source.getSize(Zo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=zd;Yt.DEFAULT_ANISOTROPY=1;const fu=class fu{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*n+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,a;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,S=(f+1)/2,T=(m+1)/2,E=(u+d)/4,_=(h+x)/4,b=(g+p)/4;return A>S&&A>T?A<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(A),n=E/i,a=_/i):S>T?S<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(S),i=E/n,a=b/n):T<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(T),i=_/a,n=b/a),this.set(i,n,a,t),this}let y=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fu.prototype.isVector4=!0;let rt=fu;class Rm extends as{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];const n=i.count;for(let a=0;a<n;a++)this.textures[a]=new Yt({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new Xc(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vn extends Rm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ef extends Yt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=ei,this.minFilter=ei,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class km extends Yt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=ei,this.minFilter=ei,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const To=class To{constructor(e,t,i,n,a,r,o,l,c,u,h,d,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,r,o,l,c,u,h,d,f,g,x,p)}set(e,t,i,n,a,r,o,l,c,u,h,d,f,g,x,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=n,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new To().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/Rs.setFromMatrixColumn(e,0).length(),a=1/Rs.setFromMatrixColumn(e,1).length(),r=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const d=r*u,f=r*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*o,t[4]=g*o-f,t[8]=r*c,t[1]=r*h,t[5]=r*u,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=r*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*o,t[4]=-r*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=r*u,t[9]=x-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const d=r*u,f=r*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=r*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){const d=r*l,f=r*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=r*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cm,e,Im)}lookAt(e,t,i){const n=this.elements;return Ri.subVectors(e,t),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Xn.crossVectors(i,Ri),Xn.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Xn.crossVectors(i,Ri)),Xn.normalize(),_r.crossVectors(Ri,Xn),n[0]=Xn.x,n[4]=_r.x,n[8]=Ri.x,n[1]=Xn.y,n[5]=_r.y,n[9]=Ri.y,n[2]=Xn.z,n[6]=_r.z,n[10]=Ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],y=i[3],A=i[7],S=i[11],T=i[15],E=n[0],_=n[4],b=n[8],P=n[12],w=n[1],N=n[5],U=n[9],V=n[13],I=n[2],G=n[6],q=n[10],H=n[14],Q=n[3],$=n[7],ie=n[11],ae=n[15];return a[0]=r*E+o*w+l*I+c*Q,a[4]=r*_+o*N+l*G+c*$,a[8]=r*b+o*U+l*q+c*ie,a[12]=r*P+o*V+l*H+c*ae,a[1]=u*E+h*w+d*I+f*Q,a[5]=u*_+h*N+d*G+f*$,a[9]=u*b+h*U+d*q+f*ie,a[13]=u*P+h*V+d*H+f*ae,a[2]=g*E+x*w+p*I+m*Q,a[6]=g*_+x*N+p*G+m*$,a[10]=g*b+x*U+p*q+m*ie,a[14]=g*P+x*V+p*H+m*ae,a[3]=y*E+A*w+S*I+T*Q,a[7]=y*_+A*N+S*G+T*$,a[11]=y*b+A*U+S*q+T*ie,a[15]=y*P+A*V+S*H+T*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15],y=l*f-c*d,A=o*f-c*h,S=o*d-l*h,T=r*f-c*u,E=r*d-l*u,_=r*h-o*u;return t*(x*y-p*A+m*S)-i*(g*y-p*T+m*E)+n*(g*A-x*T+m*_)-a*(g*S-x*E+p*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(r*u-o*c)-i*(a*u-o*l)+n*(a*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],y=t*o-i*r,A=t*l-n*r,S=t*c-a*r,T=i*l-n*o,E=i*c-a*o,_=n*c-a*l,b=u*x-h*g,P=u*p-d*g,w=u*m-f*g,N=h*p-d*x,U=h*m-f*x,V=d*m-f*p,I=y*V-A*U+S*N+T*w-E*P+_*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/I;return e[0]=(o*V-l*U+c*N)*G,e[1]=(n*U-i*V-a*N)*G,e[2]=(x*_-p*E+m*T)*G,e[3]=(d*E-h*_-f*T)*G,e[4]=(l*w-r*V-c*P)*G,e[5]=(t*V-n*w+a*P)*G,e[6]=(p*S-g*_-m*A)*G,e[7]=(u*_-d*S+f*A)*G,e[8]=(r*U-o*w+c*b)*G,e[9]=(i*w-t*U-a*b)*G,e[10]=(g*E-x*S+m*y)*G,e[11]=(h*S-u*E-f*y)*G,e[12]=(o*P-r*N-l*b)*G,e[13]=(t*N-i*P+n*b)*G,e[14]=(x*A-g*T-p*y)*G,e[15]=(u*T-h*A+d*y)*G,this}scale(e){const t=this.elements,i=e.x,n=e.y,a=e.z;return t[0]*=i,t[4]*=n,t[8]*=a,t[1]*=i,t[5]*=n,t[9]*=a,t[2]*=i,t[6]*=n,t[10]*=a,t[3]*=i,t[7]*=n,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,u=a*o;return this.set(c*r+i,c*o-n*l,c*l+n*o,0,c*o+n*l,u*o+i,u*l-n*r,0,c*l-n*o,u*l+n*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,a,r){return this.set(1,i,a,0,e,1,r,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,u=r+r,h=o+o,d=a*c,f=a*u,g=a*h,x=r*u,p=r*h,m=o*h,y=l*c,A=l*u,S=l*h,T=i.x,E=i.y,_=i.z;return n[0]=(1-(x+m))*T,n[1]=(f+S)*T,n[2]=(g-A)*T,n[3]=0,n[4]=(f-S)*E,n[5]=(1-(d+m))*E,n[6]=(p+y)*E,n[7]=0,n[8]=(g+A)*_,n[9]=(p-y)*_,n[10]=(1-(d+x))*_,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=Rs.set(n[0],n[1],n[2]).length();const o=Rs.set(n[4],n[5],n[6]).length(),l=Rs.set(n[8],n[9],n[10]).length();a<0&&(r=-r),Wi.copy(this);const c=1/r,u=1/o,h=1/l;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=u,Wi.elements[5]*=u,Wi.elements[6]*=u,Wi.elements[8]*=h,Wi.elements[9]*=h,Wi.elements[10]*=h,t.setFromRotationMatrix(Wi),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,n,a,r,o=Qi,l=!1){const c=this.elements,u=2*a/(t-e),h=2*a/(i-n),d=(t+e)/(t-e),f=(i+n)/(i-n);let g,x;if(l)g=a/(r-a),x=r*a/(r-a);else if(o===Qi)g=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===sr)g=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,a,r,o=Qi,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-n),d=-(t+e)/(t-e),f=-(i+n)/(i-n);let g,x;if(l)g=1/(r-a),x=r/(r-a);else if(o===Qi)g=-2/(r-a),x=-(r+a)/(r-a);else if(o===sr)g=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};To.prototype.isMatrix4=!0;let We=To;const Rs=new L,Wi=new We,Cm=new L(0,0,0),Im=new L(1,1,1),Xn=new L,_r=new L,Ri=new L,Uu=new We,Fu=new Kt;class Li{constructor(e=0,t=0,i=0,n=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,a=n[0],r=n[4],o=n[8],l=n[1],c=n[5],u=n[9],h=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-at(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class tf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Pm=0;const Ou=new L,ks=new Kt,Rn=new We,vr=new L,Aa=new L,Lm=new L,Nm=new Kt,zu=new L(1,0,0),Bu=new L(0,1,0),Vu=new L(0,0,1),Gu={type:"added"},Dm={type:"removed"},Cs={type:"childadded",child:null},Jo={type:"childremoved",child:null};class At extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new L,t=new Li,i=new Kt,n=new L(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new We},normalMatrix:{value:new He}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(zu,e)}rotateY(e){return this.rotateOnAxis(Bu,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return Ou.copy(e).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zu,e)}translateY(e){return this.translateOnAxis(Bu,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vr.copy(e):vr.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Aa,vr,this.up):Rn.lookAt(vr,Aa,this.up),this.quaternion.setFromRotationMatrix(Rn),n&&(Rn.extractRotation(n.matrixWorld),ks.setFromRotationMatrix(Rn),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gu),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dm),Jo.child=e,this.dispatchEvent(Jo),Jo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gu),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,e,Lm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,Nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*n,a[13]+=i-a[1]*t-a[5]*i-a[9]*n,a[14]+=n-a[2]*t-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));n.material=o}else n.material=a(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),h=r(e.shapes),d=r(e.skeletons),f=r(e.animations),g=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}At.DEFAULT_UP=new L(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class pt extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Um={type:"move"};class Qo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},xr={h:0,s:0,l:0};function el(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ee{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=st.workingColorSpace){if(e=Gc(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=el(r,a,e+1/3),this.g=el(r,a,e),this.b=el(r,a,e-1/3)}return st.colorSpaceToWorking(this,n),this}setStyle(e,t=ri){function i(a){a!==void 0&&parseFloat(a)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ri){const i=nf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=ta(e.r),this.g=ta(e.g),this.b=ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ri){return st.workingToColorSpace(hi.copy(this),e),Math.round(at(hi.r*255,0,255))*65536+Math.round(at(hi.g*255,0,255))*256+Math.round(at(hi.b*255,0,255))}getHexString(e=ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(hi.copy(this),t);const i=hi.r,n=hi.g,a=hi.b,r=Math.max(i,n,a),o=Math.min(i,n,a);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case i:l=(n-a)/h+(n<a?6:0);break;case n:l=(a-i)/h+2;break;case a:l=(i-n)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=ri){st.workingToColorSpace(hi.copy(this),e);const t=hi.r,i=hi.g,n=hi.b;return e!==ri?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(xr);const i=Ka(qn.h,xr.h,t),n=Ka(qn.s,xr.s,t),a=Ka(qn.l,xr.l,t);return this.setHSL(i,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*n,this.g=a[1]*t+a[4]*i+a[7]*n,this.b=a[2]*t+a[5]*i+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hi=new Ee;Ee.NAMES=nf;class qc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ee(e),this.near=t,this.far=i}clone(){return new qc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Fm extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Xi=new L,kn=new L,tl=new L,Cn=new L,Is=new L,Ps=new L,Hu=new L,il=new L,nl=new L,sl=new L,al=new rt,rl=new rt,ol=new rt;class zi{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Xi.subVectors(e,t),n.cross(Xi);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,i,n,a){Xi.subVectors(n,t),kn.subVectors(i,t),tl.subVectors(e,t);const r=Xi.dot(Xi),o=Xi.dot(kn),l=Xi.dot(tl),c=kn.dot(kn),u=kn.dot(tl),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,g=(r*u-o*l)*d;return a.set(1-f-g,g,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(e,t,i,n,a,r,o,l){return this.getBarycoord(e,t,i,n,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Cn.x),l.addScaledVector(r,Cn.y),l.addScaledVector(o,Cn.z),l)}static getInterpolatedAttribute(e,t,i,n,a,r){return al.setScalar(0),rl.setScalar(0),ol.setScalar(0),al.fromBufferAttribute(e,t),rl.fromBufferAttribute(e,i),ol.fromBufferAttribute(e,n),r.setScalar(0),r.addScaledVector(al,a.x),r.addScaledVector(rl,a.y),r.addScaledVector(ol,a.z),r}static isFrontFacing(e,t,i,n){return Xi.subVectors(i,t),kn.subVectors(e,t),Xi.cross(kn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xi.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),Xi.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return zi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,a){return zi.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}containsPoint(e){return zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,a=this.c;let r,o;Is.subVectors(n,i),Ps.subVectors(a,i),il.subVectors(e,i);const l=Is.dot(il),c=Ps.dot(il);if(l<=0&&c<=0)return t.copy(i);nl.subVectors(e,n);const u=Is.dot(nl),h=Ps.dot(nl);if(u>=0&&h<=u)return t.copy(n);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),t.copy(i).addScaledVector(Is,r);sl.subVectors(e,a);const f=Is.dot(sl),g=Ps.dot(sl);if(g>=0&&f<=g)return t.copy(a);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ps,o);const p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return Hu.subVectors(a,n),o=(h-u)/(h-u+(f-g)),t.copy(n).addScaledVector(Hu,o);const m=1/(p+x+d);return r=x*m,o=d*m,t.copy(i).addScaledVector(Is,r).addScaledVector(Ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Vn{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,qi):qi.fromBufferAttribute(a,r),qi.applyMatrix4(e.matrixWorld),this.expandByPoint(qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mr.copy(i.boundingBox)),Mr.applyMatrix4(e.matrixWorld),this.union(Mr)}const n=e.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qi),qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wa),yr.subVectors(this.max,wa),Ls.subVectors(e.a,wa),Ns.subVectors(e.b,wa),Ds.subVectors(e.c,wa),Kn.subVectors(Ns,Ls),Yn.subVectors(Ds,Ns),fs.subVectors(Ls,Ds);let t=[0,-Kn.z,Kn.y,0,-Yn.z,Yn.y,0,-fs.z,fs.y,Kn.z,0,-Kn.x,Yn.z,0,-Yn.x,fs.z,0,-fs.x,-Kn.y,Kn.x,0,-Yn.y,Yn.x,0,-fs.y,fs.x,0];return!ll(t,Ls,Ns,Ds,yr)||(t=[1,0,0,0,1,0,0,0,1],!ll(t,Ls,Ns,Ds,yr))?!1:(Sr.crossVectors(Kn,Yn),t=[Sr.x,Sr.y,Sr.z],ll(t,Ls,Ns,Ds,yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const In=[new L,new L,new L,new L,new L,new L,new L,new L],qi=new L,Mr=new Vn,Ls=new L,Ns=new L,Ds=new L,Kn=new L,Yn=new L,fs=new L,wa=new L,yr=new L,Sr=new L,ps=new L;function ll(s,e,t,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){ps.fromArray(s,a);const o=n.x*Math.abs(ps.x)+n.y*Math.abs(ps.y)+n.z*Math.abs(ps.z),l=e.dot(ps),c=t.dot(ps),u=i.dot(ps);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Jt=new L,br=new Ge;let Om=0;class Qt extends as{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Om++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zd,this.updateRanges=[],this.gpuType=Bi,this.version=0,this._normalizationScale=e!==void 0?Ao(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXY(t,br.x,br.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wc(e,this.array)}}class sf extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class af extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ut extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const zm=new Vn,Ra=new L,cl=new L;class bn{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):zm.setFromPoints(e).getCenter(i);let n=0;for(let a=0,r=e.length;a<r;a++)n=Math.max(n,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ra.subVectors(e,this.center);const t=Ra.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Ra,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ra.copy(e.center).add(cl)),this.expandByPoint(Ra.copy(e.center).sub(cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Bm=0;const Ni=new We,ul=new At,Us=new L,ki=new Vn,ka=new Vn,ai=new L;class $t extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nm(e)?af:sf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new He().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,i){return Ni.makeTranslation(e,t,i),this.applyMatrix4(Ni),this}scale(e,t,i){return Ni.makeScale(e,t,i),this.applyMatrix4(Ni),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,a=e.length;n<a;n++){const r=e[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ut(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const a=t[i];ki.setFromBufferAttribute(a),this.morphTargetsRelative?(ai.addVectors(this.boundingBox.min,ki.min),this.boundingBox.expandByPoint(ai),ai.addVectors(this.boundingBox.max,ki.max),this.boundingBox.expandByPoint(ai)):(this.boundingBox.expandByPoint(ki.min),this.boundingBox.expandByPoint(ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(ki.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];ka.setFromBufferAttribute(o),this.morphTargetsRelative?(ai.addVectors(ki.min,ka.min),ki.expandByPoint(ai),ai.addVectors(ki.max,ka.max),ki.expandByPoint(ai)):(ki.expandByPoint(ka.min),ki.expandByPoint(ka.max))}ki.getCenter(i);let n=0;for(let a=0,r=e.count;a<r;a++)ai.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(ai));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ai.fromBufferAttribute(o,c),l&&(Us.fromBufferAttribute(e,c),ai.add(Us)),n=Math.max(n,i.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Qt(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new L,l[P]=new L;const u=new L,h=new L,d=new L,f=new Ge,g=new Ge,x=new Ge,p=new L,m=new L;function y(P,w,N){c[P]=c[w]=c[N]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,N),f.fromBufferAttribute(a,P),g.fromBufferAttribute(a,w),x.fromBufferAttribute(a,N),h.sub(u),d.sub(u),g.sub(f),x.sub(f);const U=1/(g.x*x.y-x.x*g.y);isFinite(U)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(U),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(U),o[P].add(p),o[w].add(p),o[N].add(p),l[P].add(m),l[w].add(m),l[N].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let P=0,w=A.length;P<w;++P){const N=A[P],U=N.start,V=N.count;for(let I=U,G=U+V;I<G;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const S=new L,T=new L,E=new L,_=new L;function b(P){E.fromBufferAttribute(n,P),_.copy(E);const w=o[P];S.copy(w),S.sub(E.multiplyScalar(E.dot(w))).normalize(),T.crossVectors(_,w);const U=T.dot(l[P])<0?-1:1;r.setXYZW(P,S.x,S.y,S.z,U)}for(let P=0,w=i.count;P<w;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new L,a=new L,r=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);n.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,p),u.subVectors(r,a),h.subVectors(n,a),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),u.subVectors(r,a),h.subVectors(n,a),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ai.fromBufferAttribute(e,t),ai.normalize(),e.setXYZ(t,ai.x,ai.y,ai.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new Qt(d,u,h)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new $t,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(n[l]=u,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const c in n){const u=n[c];this.setAttribute(c,u.clone(t))}const a=e.morphAttributes;for(const c in a){const u=[],h=a[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zd,this.updateRanges=[],this.version=0,this.uuid=Sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,a=this.stride;n<a;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Wu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Wu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Wu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Sn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const gi=new L;class rr{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?Ao(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)gi.fromBufferAttribute(this,t),gi.applyMatrix4(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gi.fromBufferAttribute(this,t),gi.applyNormalMatrix(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gi.fromBufferAttribute(this,t),gi.transformDirection(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=a,this}clone(e){if(e===void 0){po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[n+a])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new rr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wc(e,this.data.array)}}const hl=new L,Vm=new L,Gm=new He;class Dn{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=hl.subVectors(i,t).cross(Vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(hl),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Gm.getNormalMatrix(e),n=this.coplanarPoint(hl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Hm=0;class en extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Sn(),this.name="",this.type="Material",this.blending=Xa,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cd,this.blendDst=Id,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=Qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=n(e.textures),r=n(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Dn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class of extends en{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Fs;const Ca=new L,Os=new L,zs=new L,Bs=new Ge,Ia=new Ge,lf=new We,Er=new L,Pa=new L,Tr=new L,Xu=new Ge,dl=new Ge,qu=new Ge;class Wm extends At{constructor(e=new of){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new $t;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new rf(t,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new rr(i,3,0,!1)),Fs.setAttribute("uv",new rr(i,2,3,!1))}this.geometry=Fs,this.material=e,this.center=new Ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),lf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-zs.z);const i=this.material.rotation;let n,a;i!==0&&(a=Math.cos(i),n=Math.sin(i));const r=this.center;Ar(Er.set(-.5,-.5,0),zs,r,Os,n,a),Ar(Pa.set(.5,-.5,0),zs,r,Os,n,a),Ar(Tr.set(.5,.5,0),zs,r,Os,n,a),Xu.set(0,0),dl.set(1,0),qu.set(1,1);let o=e.ray.intersectTriangle(Er,Pa,Tr,!1,Ca);if(o===null&&(Ar(Pa.set(-.5,.5,0),zs,r,Os,n,a),dl.set(0,1),o=e.ray.intersectTriangle(Er,Tr,Pa,!1,Ca),o===null))return;const l=e.ray.origin.distanceTo(Ca);l<e.near||l>e.far||t.push({distance:l,point:Ca.clone(),uv:zi.getInterpolation(Ca,Er,Pa,Tr,Xu,dl,qu,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Ar(s,e,t,i,n,a){Bs.subVectors(s,t).addScalar(.5).multiply(i),n!==void 0?(Ia.x=a*Bs.x-n*Bs.y,Ia.y=n*Bs.x+a*Bs.y):Ia.copy(Bs),s.copy(e),s.x+=Ia.x,s.y+=Ia.y,s.applyMatrix4(lf)}const Pn=new L,fl=new L,wr=new L,Rr=new L;class wo{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){fl.copy(e).add(t).multiplyScalar(.5),wr.copy(t).sub(e).normalize(),Rr.copy(this.origin).sub(fl);const a=e.distanceTo(t)*.5,r=-this.direction.dot(wr),o=Rr.dot(this.direction),l=-Rr.dot(wr),c=Rr.lengthSq(),u=Math.abs(1-r*r);let h,d,f,g;if(u>0)if(h=r*l-o,d=r*o-l,g=a*u,h>=0)if(d>=-g)if(d<=g){const x=1/u;h*=x,d*=x,f=h*(h+r*d+2*o)+d*(r*h+d+2*l)+c}else d=a,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d=-a,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-r*a+o)),d=h>0?-a:Math.min(Math.max(-a,-l),a),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(h=Math.max(0,-(r*a+o)),d=h>0?a:Math.min(Math.max(-a,-l),a),f=-h*h+d*(d+2*l)+c);else d=r>0?-a:a,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(fl).addScaledVector(wr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Pn.subVectors(e.center,this.origin);const i=Pn.dot(this.direction),n=Pn.dot(Pn)-i*i,a=e.radius*e.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,a,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),u>=0?(a=(e.min.y-d.y)*u,r=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,r=(e.min.y-d.y)*u),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,i,n,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-r.x,d=e.y-r.y,f=e.z-r.z,g=t.x-r.x,x=t.y-r.y,p=t.z-r.z,m=i.x-r.x,y=i.y-r.y,A=i.z-r.z,S=Math.abs(l),T=Math.abs(c),E=Math.abs(u);let _,b,P,w,N,U,V,I,G,q,H,Q;if(S>=T&&S>=E?(P=l,U=h,G=g,Q=m,l>=0?(_=c,b=u,w=d,N=f,V=x,I=p,q=y,H=A):(_=u,b=c,w=f,N=d,V=p,I=x,q=A,H=y)):T>=E?(P=c,U=d,G=x,Q=y,c>=0?(_=u,b=l,w=f,N=h,V=p,I=g,q=A,H=m):(_=l,b=u,w=h,N=f,V=g,I=p,q=m,H=A)):(P=u,U=f,G=p,Q=A,u>=0?(_=l,b=c,w=h,N=d,V=g,I=x,q=m,H=y):(_=c,b=l,w=d,N=h,V=x,I=g,q=y,H=m)),P===0)return null;const $=_/P,ie=b/P,ae=1/P,Ae=w-$*U,Fe=N-ie*U,J=V-$*G,ce=I-ie*G,Me=q-$*Q,Pe=H-ie*Q,de=Me*ce-Pe*J,ze=Ae*Pe-Fe*Me,bt=J*Fe-ce*Ae;if(n){if(de<0||ze<0||bt<0)return null}else if((de<0||ze<0||bt<0)&&(de>0||ze>0||bt>0))return null;const re=de+ze+bt;if(re===0)return null;const Ye=ae*(de*U+ze*G+bt*Q);return(re>0?Ye<0:Ye>0)?null:this.at(Ye/re,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fn extends en{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ku=new We,ms=new wo,kr=new bn,Yu=new L,Cr=new L,Ir=new L,Pr=new L,pl=new L,Lr=new L,$u=new L,Nr=new L;class ot extends At{constructor(e=new $t,t=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(a&&o){Lr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const u=o[l],h=a[l];u!==0&&(pl.fromBufferAttribute(h,e),r?Lr.addScaledVector(pl,u):Lr.addScaledVector(pl.sub(t),u))}t.add(Lr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kr.copy(i.boundingSphere),kr.applyMatrix4(a),ms.copy(e.ray).recast(e.near),!(kr.containsPoint(ms.origin)===!1&&(ms.intersectSphere(kr,Yu)===null||ms.origin.distanceToSquared(Yu)>(e.far-e.near)**2))&&(Ku.copy(a).invert(),ms.copy(e.ray).applyMatrix4(Ku),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,i){let n;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=r[p.materialIndex],y=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let S=y,T=A;S<T;S+=3){const E=o.getX(S),_=o.getX(S+1),b=o.getX(S+2);n=Dr(this,m,e,i,c,u,h,E,_,b),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const y=o.getX(p),A=o.getX(p+1),S=o.getX(p+2);n=Dr(this,r,e,i,c,u,h,y,A,S),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=r[p.materialIndex],y=Math.max(p.start,f.start),A=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=y,T=A;S<T;S+=3){const E=S,_=S+1,b=S+2;n=Dr(this,m,e,i,c,u,h,E,_,b),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const y=p,A=p+1,S=p+2;n=Dr(this,r,e,i,c,u,h,y,A,S),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}}}function Xm(s,e,t,i,n,a,r,o){let l;if(e.side===vi?l=i.intersectTriangle(r,a,n,!0,o):l=i.intersectTriangle(n,a,r,e.side===is,o),l===null)return null;Nr.copy(o),Nr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Nr);return c<t.near||c>t.far?null:{distance:c,point:Nr.clone(),object:s}}function Dr(s,e,t,i,n,a,r,o,l,c){s.getVertexPosition(o,Cr),s.getVertexPosition(l,Ir),s.getVertexPosition(c,Pr);const u=Xm(s,e,t,i,Cr,Ir,Pr,$u);if(u){const h=new L;zi.getBarycoord($u,Cr,Ir,Pr,h),n&&(u.uv=zi.getInterpolatedAttribute(n,o,l,c,h,new Ge)),a&&(u.uv1=zi.getInterpolatedAttribute(a,o,l,c,h,new Ge)),r&&(u.normal=zi.getInterpolatedAttribute(r,o,l,c,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new L,materialIndex:0};zi.getNormal(Cr,Ir,Pr,d.normal),u.face=d,u.barycoord=h}return u}const La=new rt,ju=new rt,Zu=new rt,qm=new rt,Ju=new We,Ur=new L,ml=new bn,Qu=new We,gl=new wo;class Km extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ru,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ur),this.boundingBox.expandByPoint(Ur)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ur),this.boundingSphere.expandByPoint(Ur)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(n),e.ray.intersectsSphere(ml)!==!1&&(Qu.copy(n).invert(),gl.copy(e.ray).applyMatrix4(Qu),!(this.boundingBox!==null&&gl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new rt,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,n=this.geometry;ju.fromBufferAttribute(n.attributes.skinIndex,e),Zu.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(La.copy(t),t.set(0,0,0,0)):(La.set(t.x,t.y,t.z,1),t.set(0,0,0)),La.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){const r=Zu.getComponent(a);if(r!==0){const o=ju.getComponent(a);Ju.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(qm.copy(La).applyMatrix4(Ju),r)}}return t.isVector4&&(t.w=La.w),t.applyMatrix4(this.bindMatrixInverse)}}class cf extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Kc extends Yt{constructor(e=null,t=1,i=1,n,a,r,o,l,c=ei,u=ei,h,d){super(null,r,o,l,c,u,n,a,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const eh=new We,Ym=new We;class Yc{constructor(e=[],t=[]){this.uuid=Sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new We;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let a=0,r=e.length;a<r;a++){const o=e[a]?e[a].matrixWorld:Ym;eh.multiplyMatrices(o,t[a]),eh.toArray(i,a*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new Yc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Kc(t,e,e,Ji,Bi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){const a=e.bones[i];let r=t[a];r===void 0&&(Ne("Skeleton: No bone found with UUID:",a),r=new cf),this.bones.push(r),this.boneInverses.push(new We().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let n=0,a=t.length;n<a;n++){const r=t[n];e.bones.push(r.uuid);const o=i[n];e.boneInverses.push(o.toArray())}return e}}class mo extends Qt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Vs=new We,th=new We,Fr=[],ih=new Vn,$m=new We,Na=new ot,Da=new bn;class jm extends ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,$m)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vs),ih.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(ih)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vs),Da.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(e,t){const i=this.matrixWorld,n=this.count;if(Na.geometry=this.geometry,Na.material=this.material,Na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(i),e.ray.intersectsSphere(Da)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,Vs),th.multiplyMatrices(i,Vs),Na.matrixWorld=th,Na.raycast(e,Fr);for(let r=0,o=Fr.length;r<o;r++){const l=Fr[r];l.instanceId=a,l.object=this,t.push(l)}Fr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kc(new Float32Array(n*this.count),n,this.count,Dc,Bi));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=n*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const gs=new bn,Zm=new Ge(.5,.5),Or=new L;class or{constructor(e=new Dn,t=new Dn,i=new Dn,n=new Dn,a=new Dn,r=new Dn){this.planes=[e,t,i,n,a,r]}set(e,t,i,n,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qi,i=!1){const n=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],h=a[5],d=a[6],f=a[7],g=a[8],x=a[9],p=a[10],m=a[11],y=a[12],A=a[13],S=a[14],T=a[15];if(n[0].setComponents(c-r,f-u,m-g,T-y).normalize(),n[1].setComponents(c+r,f+u,m+g,T+y).normalize(),n[2].setComponents(c+o,f+h,m+x,T+A).normalize(),n[3].setComponents(c-o,f-h,m-x,T-A).normalize(),i)n[4].setComponents(l,d,p,S).normalize(),n[5].setComponents(c-l,f-d,m-p,T-S).normalize();else if(n[4].setComponents(c-l,f-d,m-p,T-S).normalize(),t===Qi)n[5].setComponents(c+l,f+d,m+p,T+S).normalize();else if(t===sr)n[5].setComponents(l,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);const t=Zm.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(Or.x=n.normal.x>0?e.max.x:e.min.x,Or.y=n.normal.y>0?e.max.y:e.min.y,Or.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Or)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const nh=new We;class $c{constructor(){this.coordinateSystem=Qi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){const a=t[n];nh.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[n]===void 0&&(i[n]=new or),i[n].setFromProjectionMatrix(nh,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new or),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new $c().copy(this)}}class jc extends en{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const go=new L,_o=new L,sh=new We,Ua=new wo,zr=new bn,_l=new L,ah=new L;class Zc extends At{constructor(e=new $t,t=new jc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,a=t.count;n<a;n++)go.fromBufferAttribute(t,n-1),_o.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=go.distanceTo(_o);e.setAttribute("lineDistance",new Ut(i,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zr.copy(i.boundingSphere),zr.applyMatrix4(n),zr.radius+=a,e.ray.intersectsSphere(zr)===!1)return;sh.copy(n).invert(),Ua.copy(e.ray).applyMatrix4(sh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=c){const m=u.getX(x),y=u.getX(x+1),A=Br(this,e,Ua,l,m,y,x);A&&t.push(A)}if(this.isLineLoop){const x=u.getX(g-1),p=u.getX(f),m=Br(this,e,Ua,l,x,p,g-1);m&&t.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=c){const m=Br(this,e,Ua,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){const x=Br(this,e,Ua,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Br(s,e,t,i,n,a,r){const o=s.geometry.attributes.position;if(go.fromBufferAttribute(o,n),_o.fromBufferAttribute(o,a),t.distanceSqToSegment(go,_o,_l,ah)>i)return;_l.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(_l);if(!(c<e.near||c>e.far))return{distance:c,point:ah.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const rh=new L,oh=new L;class uf extends Zc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,a=t.count;n<a;n+=2)rh.fromBufferAttribute(t,n),oh.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+rh.distanceTo(oh);e.setAttribute("lineDistance",new Ut(i,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Jm extends Zc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Ro extends en{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const lh=new We,Mc=new wo,Vr=new bn,Gr=new L;class Jc extends At{constructor(e=new $t,t=new Ro){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vr.copy(i.boundingSphere),Vr.applyMatrix4(n),Vr.radius+=a,e.ray.intersectsSphere(Vr)===!1)return;lh.copy(n).invert(),Mc.copy(e.ray).applyMatrix4(lh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,x=f;g<x;g++){const p=c.getX(g);Gr.fromBufferAttribute(h,p),ch(Gr,p,l,n,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let g=d,x=f;g<x;g++)Gr.fromBufferAttribute(h,g),ch(Gr,g,l,n,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function ch(s,e,t,i,n,a,r){const o=Mc.distanceSqToPoint(s);if(o<t){const l=new L;Mc.closestPointToPoint(s,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class hf extends Yt{constructor(e=[],t=sa,i,n,a,r,o,l,c,u){super(e,t,i,n,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qm extends Yt{constructor(e,t,i,n,a,r,o,l,c){super(e,t,i,n,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class oa extends Yt{constructor(e,t,i=xn,n,a,r,o=ei,l=ei,c,u=ss,h=1){if(u!==ss&&u!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,n,a,r,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class df extends oa{constructor(e,t=xn,i=sa,n,a,r=ei,o=ei,l,c=ss){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,n,a,r,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ff extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class hr extends $t{constructor(e=1,t=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,i,t,e,r,a,0),g("z","y","x",1,-1,i,t,-e,r,a,1),g("x","z","y",1,1,e,i,t,n,r,2),g("x","z","y",1,-1,e,i,-t,n,r,3),g("x","y","z",1,-1,e,t,i,n,a,4),g("x","y","z",-1,-1,e,t,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(h,2));function g(x,p,m,y,A,S,T,E,_,b,P){const w=S/_,N=T/b,U=S/2,V=T/2,I=E/2,G=_+1,q=b+1;let H=0,Q=0;const $=new L;for(let ie=0;ie<q;ie++){const ae=ie*N-V;for(let Ae=0;Ae<G;Ae++){const Fe=Ae*w-U;$[x]=Fe*y,$[p]=ae*A,$[m]=I,c.push($.x,$.y,$.z),$[x]=0,$[p]=0,$[m]=E>0?1:-1,u.push($.x,$.y,$.z),h.push(Ae/_),h.push(1-ie/b),H+=1}}for(let ie=0;ie<b;ie++)for(let ae=0;ae<_;ae++){const Ae=d+ae+G*ie,Fe=d+ae+G*(ie+1),J=d+(ae+1)+G*(ie+1),ce=d+(ae+1)+G*ie;l.push(Ae,Fe,ce),l.push(Fe,J,ce),Q+=6}o.addGroup(f,Q,P),f+=Q,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class es extends $t{constructor(e=1,t=1,i=1,n=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),a=Math.floor(a);const u=[],h=[],d=[],f=[];let g=0;const x=[],p=i/2;let m=0;y(),r===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function y(){const S=new L,T=new L;let E=0;const _=(t-e)/i;for(let b=0;b<=a;b++){const P=[],w=b/a,N=w*(t-e)+e;for(let U=0;U<=n;U++){const V=U/n,I=V*l+o,G=Math.sin(I),q=Math.cos(I);T.x=N*G,T.y=-w*i+p,T.z=N*q,h.push(T.x,T.y,T.z),S.set(G,_,q).normalize(),d.push(S.x,S.y,S.z),f.push(V,1-w),P.push(g++)}x.push(P)}for(let b=0;b<n;b++)for(let P=0;P<a;P++){const w=x[P][b],N=x[P+1][b],U=x[P+1][b+1],V=x[P][b+1];(e>0||P!==0)&&(u.push(w,N,V),E+=3),(t>0||P!==a-1)&&(u.push(N,U,V),E+=3)}c.addGroup(m,E,0),m+=E}function A(S){const T=g,E=new Ge,_=new L;let b=0;const P=S===!0?e:t,w=S===!0?1:-1;for(let U=1;U<=n;U++)h.push(0,p*w,0),d.push(0,w,0),f.push(.5,.5),g++;const N=g;for(let U=0;U<=n;U++){const I=U/n*l+o,G=Math.cos(I),q=Math.sin(I);_.x=P*q,_.y=p*w,_.z=P*G,h.push(_.x,_.y,_.z),d.push(0,w,0),E.x=G*.5+.5,E.y=q*.5*w+.5,f.push(E.x,E.y),g++}for(let U=0;U<n;U++){const V=T+U,I=N+U;S===!0?u.push(I,I+1,V):u.push(I+1,I,V),b+=3}c.addGroup(m,b,S===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class da extends $t{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<u;m++){const y=m*d-r;for(let A=0;A<c;A++){const S=A*h-a;g.push(S,-y,0),x.push(0,0,1),p.push(A/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){const A=y+c*m,S=y+c*(m+1),T=y+1+c*(m+1),E=y+1+c*m;f.push(A,S,E),f.push(S,T,E)}this.setIndex(f),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.width,e.height,e.widthSegments,e.heightSegments)}}class Qc extends $t{constructor(e=.5,t=1,i=32,n=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],u=[];let h=e;const d=(t-e)/n,f=new L,g=new Ge;for(let x=0;x<=n;x++){for(let p=0;p<=i;p++){const m=a+p/i*r;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<n;x++){const p=x*(i+1);for(let m=0;m<i;m++){const y=m+p,A=y,S=y+i+1,T=y+i+2,E=y+1;o.push(A,S,E),o.push(S,T,E)}}this.setIndex(o),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class la extends $t{constructor(e=1,t=32,i=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const u=[],h=new L,d=new L,f=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){const y=[],A=m/i,S=r+A*o,T=e*Math.cos(S),E=Math.sqrt(e*e-T*T);let _=0;m===0&&r===0?_=.5/t:m===i&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){const P=b/t,w=n+P*a;h.x=-E*Math.cos(w),h.y=T,h.z=E*Math.sin(w),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),p.push(P+_,1-A),y.push(c++)}u.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){const A=u[m][y+1],S=u[m][y],T=u[m+1][y],E=u[m+1][y+1];(m!==0||r>0)&&f.push(A,S,E),(m!==i-1||l<Math.PI)&&f.push(S,T,E)}this.setIndex(f),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new la(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class eu extends $t{constructor(e=1,t=.4,i=12,n=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),n=Math.floor(n);const l=[],c=[],u=[],h=[],d=new L,f=new L,g=new L;for(let x=0;x<=i;x++){const p=r+x/i*o;for(let m=0;m<=n;m++){const y=m/n*a;f.x=(e+t*Math.cos(p))*Math.cos(y),f.y=(e+t*Math.cos(p))*Math.sin(y),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),g.subVectors(f,d).normalize(),u.push(g.x,g.y,g.z),h.push(m/n),h.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=n;p++){const m=(n+1)*x+p-1,y=(n+1)*(x-1)+p-1,A=(n+1)*(x-1)+p,S=(n+1)*x+p;l.push(m,y,S),l.push(y,A,S)}this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ca(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const n=s[t][i];if(uh(n))n.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(uh(n[0])){const a=[];for(let r=0,o=n.length;r<o;r++)a[r]=n[r].clone();e[t][i]=a}else e[t][i]=n.slice();else e[t][i]=n}}return e}function _i(s){const e={};for(let t=0;t<s.length;t++){const i=ca(s[t]);for(const n in i)e[n]=i[n]}return e}function uh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function eg(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function pf(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const tg={clone:ca,merge:_i};var ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends en{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ig,this.fragmentShader=ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ca(e.uniforms),this.uniformsGroups=eg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Ee().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ge().fromArray(n.value);break;case"v3":this.uniforms[i].value=new L().fromArray(n.value);break;case"v4":this.uniforms[i].value=new rt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new He().fromArray(n.value);break;case"m4":this.uniforms[i].value=new We().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class sg extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Vi extends en{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nn extends Vi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ea('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ea('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ag extends en{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rg extends en{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Jn(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ha(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function og(s){function e(n,a){return s[n]-s[a]}const t=s.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function hh(s,e,t){const i=s.length,n=new s.constructor(i);for(let a=0,r=0;r!==i;++a){const o=t[a]*e;for(let l=0;l!==e;++l)n[r++]=s[o+l]}return n}function lg(s,e,t,i){let n=1,a=s[0];for(;a!==void 0&&a[i]===void 0;)a=s[n++];if(a===void 0)return;let r=a[i];if(r!==void 0)if(Array.isArray(r))do r=a[i],r!==void 0&&(e.push(a.time),t.push(...r)),a=s[n++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[i],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=s[n++];while(a!==void 0);else do r=a[i],r!==void 0&&(e.push(a.time),t.push(r)),a=s[n++];while(a!==void 0)}class fa{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,n=t[i],a=t[i-1];e:{t:{let r;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=n,n=t[++i],e<n)break t}r=t.length;break i}if(!(e>=a)){const o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=a,a=t[--i-1],e>=a)break t}r=i,i=0;break i}break e}for(;i<r;){const o=i+r>>>1;e<t[o]?r=o:i=o+1}if(n=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,n)}return this.interpolate_(i,a,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,a=e*n;for(let r=0;r!==n;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class cg extends fa{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zs,endingEnd:Zs}}intervalChanged_(e,t,i){const n=this.parameterPositions;let a=e-2,r=e+1,o=n[a],l=n[r];if(o===void 0)switch(this.getSettings_().endingStart){case Js:a=e,o=2*t-i;break;case ho:a=n.length-2,o=t+n[a]-n[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Js:r=e,l=2*i-t;break;case ho:r=1,l=i+n[1]-n[0];break;default:r=e-1,l=t}const c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(e,t,i,n){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(n-t),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,y=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,A=(-1-f)*p+(1.5+f)*x+.5*g,S=f*p-f*x;for(let T=0;T!==o;++T)a[T]=m*r[u+T]+y*r[c+T]+A*r[l+T]+S*r[h+T];return a}}class mf extends fa{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(n-t),h=1-u;for(let d=0;d!==o;++d)a[d]=r[c+d]*h+r[l+d]*u;return a}}class ug extends fa{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}}class hg extends fa{interpolate_(e,t,i,n){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const g=(i-t)/(n-t),x=1-g;for(let p=0;p!==o;++p)a[p]=r[c+p]*x+r[l+p]*g;return a}const d=o*2,f=e-1;for(let g=0;g!==o;++g){const x=r[c+g],p=r[l+g],m=f*d+g*2,y=h[m],A=h[m+1],S=e*d+g*2,T=u[S],E=u[S+1],_=fg(i,t,y,T,n);a[g]=gf(_,x,A,E,p)}return a}}function gf(s,e,t,i,n){const a=1-s;return a*a*a*e+3*a*a*s*t+3*a*s*s*i+s*s*s*n}function dg(s,e,t,i,n){const a=1-s;return 3*a*a*(t-e)+6*a*s*(i-t)+3*s*s*(n-i)}function fg(s,e,t,i,n){let a=(s-e)/(n-e);for(let r=0;r<8;r++){const o=gf(a,e,t,i,n)-s;if(Math.abs(o)<1e-10)break;const l=dg(a,e,t,i,n);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}class sn{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jn(t,this.TimeBufferType),this.values=Jn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Jn(e.times,Array),values:Jn(e.values,Array)};const n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Ha(e.settings)&&(i.settings={inTangents:Jn(e.settings.inTangents,Array),outTangents:Jn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ug(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new hg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ir:t=this.InterpolantFactoryMethodDiscrete;break;case nr:t=this.InterpolantFactoryMethodLinear;break;case qo:t=this.InterpolantFactoryMethodSmooth;break;case ku:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ne("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return nr;case this.InterpolantFactoryMethodSmooth:return qo;case this.InterpolantFactoryMethodBezier:return ku}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Ha(this.settings)&&(dh(this.settings.inTangents,e),dh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Ha(this.settings)&&(fh(this.settings.inTangents,e),fh(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,n=i.length;let a=0,r=n-1;for(;a!==n&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==n){a>=r&&(r=Math.max(r,1),a=r-1);const o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,n=this.values,a=i.length;a===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(n!==void 0&&sm(n))for(let o=0,l=n.length;o!==l;++o){const c=n[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===qo,a=e.length-1;let r=1;for(let o=1;o<a;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(n)l=!0;else{const h=o*i,d=h-i,f=h+i;for(let g=0;g!==i;++g){const x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];const h=o*i,d=r*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ha(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}}function dh(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]+=e}function fh(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=nr;class pa extends sn{constructor(e,t,i){super(e,t,i)}}pa.prototype.ValueTypeName="bool";pa.prototype.ValueBufferType=Array;pa.prototype.DefaultInterpolation=ir;pa.prototype.InterpolantFactoryMethodLinear=void 0;pa.prototype.InterpolantFactoryMethodSmooth=void 0;class _f extends sn{constructor(e,t,i,n){super(e,t,i,n)}}_f.prototype.ValueTypeName="color";class lr extends sn{constructor(e,t,i,n){super(e,t,i,n)}}lr.prototype.ValueTypeName="number";class pg extends fa{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t);let c=e*o;for(let u=c+o;c!==u;c+=4)Kt.slerpFlat(a,0,r,c-o,r,c,l);return a}}class cr extends sn{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new pg(this.times,this.values,this.getValueSize(),e)}}cr.prototype.ValueTypeName="quaternion";cr.prototype.InterpolantFactoryMethodSmooth=void 0;class ma extends sn{constructor(e,t,i){super(e,t,i)}}ma.prototype.ValueTypeName="string";ma.prototype.ValueBufferType=Array;ma.prototype.DefaultInterpolation=ir;ma.prototype.InterpolantFactoryMethodLinear=void 0;ma.prototype.InterpolantFactoryMethodSmooth=void 0;class vo extends sn{constructor(e,t,i,n){super(e,t,i,n)}}vo.prototype.ValueTypeName="vector";class ua{constructor(e="",t=-1,i=[],n=Vc){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=Sn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,n=1/(e.fps||1);for(let r=0,o=i.length;r!==o;++r)t.push(gg(i[r]).scale(n));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){const t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,r=i.length;a!==r;++a)t.push(sn.toJSON(i[a]));return n}static CreateFromMorphTargetSequence(e,t,i,n){const a=t.length,r=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);const u=og(l);l=hh(l,1,u),c=hh(c,1,u),!n&&l[0]===0&&(l.push(a),c.push(c[0])),r.push(new lr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,r)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const n={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(a);if(u&&u.length>1){const h=u[1];let d=n[h];d||(n[h]=d=[]),d.push(c)}}const r=[];for(const o in n)r.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return r}resetDuration(){const e=this.tracks;let t=0;for(let i=0,n=e.length;i!==n;++i){const a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function mg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return lr;case"vector":case"vector2":case"vector3":case"vector4":return vo;case"color":return _f;case"quaternion":return cr;case"bool":case"boolean":return pa;case"string":return ma}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function gg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=mg(s.type);if(s.times===void 0){const i=[],n=[];lg(s.keys,i,n,"value"),s.times=i,s.values=n}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Ha(s.settings)&&(t.settings={inTangents:Jn(s.settings.inTangents,Float32Array),outTangents:Jn(s.settings.outTangents,Float32Array)}),t}const On={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(ph(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!ph(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function ph(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class _g{constructor(e,t,i){const n=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&n.onStart!==void 0&&n.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,n.onProgress!==void 0&&n.onProgress(u,r,o),r===o&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const vg=new _g;class ga{constructor(e){this.manager=e!==void 0?e:vg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(n,a){i.load(e,n,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}ga.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ln={};class xg extends Error{constructor(e,t){super(e),this.response=t}}class vf extends ga{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=On.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(Ln[e]!==void 0){Ln[e].push({onLoad:t,onProgress:i,onError:n});return}Ln[e]=[],Ln[e].push({onLoad:t,onProgress:i,onError:n});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Ln[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let x=0;const p=new ReadableStream({start(m){y();function y(){h.read().then(({done:A,value:S})=>{if(A)m.close();else{x+=S.byteLength;const T=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let E=0,_=u.length;E<_;E++){const b=u[E];b.onProgress&&b.onProgress(T)}m.enqueue(S),y()}},A=>{m.error(A)})}}});return new Response(p)}else throw new xg(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{On.add(`file:${e}`,c);const u=Ln[e];delete Ln[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const u=Ln[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ln[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Gs=new WeakMap;class Mg extends ga{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=On.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let h=Gs.get(r);h===void 0&&(h=[],Gs.set(r,h)),h.push({onLoad:t,onError:n})}return r}const o=ar("img");function l(){u(),t&&t(this);const h=Gs.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}Gs.delete(this),a.manager.itemEnd(e)}function c(h){u(),n&&n(h),On.remove(`image:${e}`);const d=Gs.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(h)}Gs.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),On.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class yg extends ga{constructor(e){super(e)}load(e,t,i,n){const a=new Yt,r=new Mg(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,n),a}}class ko extends At{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class mh extends ko{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const vl=new We,gh=new L,_h=new L;class tu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=Ci,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;gh.setFromMatrixPosition(e.matrixWorld),t.position.copy(gh),_h.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_h),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(vl,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=n?n.z/a.x:1,o=n?n.w/a.y:1,l=n?n.x/a.x:0,c=n?n.y/a.y:0;e.coordinateSystem===sr||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Hr=new L,Wr=new Kt,cn=new L;class xf extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hr,Wr,cn),cn.x===1&&cn.y===1&&cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Wr,cn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Hr,Wr,cn),cn.x===1&&cn.y===1&&cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Wr,cn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const $n=new L,vh=new Ge,xh=new Ge;class Ti extends xf{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,vh,xh),t.subVectors(xh,vh)}setViewOffset(e,t,i,n,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qa*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*n/l,t-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Sg extends tu{constructor(){super(new Ti(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=ra*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||n!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=n,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class bg extends ko{constructor(e,t,i=0,n=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=i,this.angle=n,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new Sg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Eg extends tu{constructor(){super(new Ti(90,1,.5,500)),this.isPointLightShadow=!0}}class Mf extends ko{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Eg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class iu extends xf{constructor(e=-1,t=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-e,r=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Tg extends tu{constructor(){super(new iu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ao extends ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Tg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Ya{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const xl=new WeakMap;class Ag extends ga{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=On.get(`image-bitmap:${e}`);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(c=>{xl.has(r)===!0?(n&&n(xl.get(r)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return On.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){n&&n(c),xl.set(l,c),On.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});On.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Hs=-90,Ws=1;class yc extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ti(Hs,Ws,e,t);n.layers=this.layers,this.add(n);const a=new Ti(Hs,Ws,e,t);a.layers=this.layers,this.add(a);const r=new Ti(Hs,Ws,e,t);r.layers=this.layers,this.add(r);const o=new Ti(Hs,Ws,e,t);o.layers=this.layers,this.add(o);const l=new Ti(Hs,Ws,e,t);l.layers=this.layers,this.add(l);const c=new Ti(Hs,Ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class wg extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Rg{constructor(e,t,i){this.binding=e,this.valueSize=i;let n,a,r;switch(t){case"quaternion":n=this._slerp,a=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":n=this._select,a=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:n=this._lerp,a=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=a,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const i=this.buffer,n=this.valueSize,a=e*n+n;let r=this.cumulativeWeight;if(r===0){for(let o=0;o!==n;++o)i[a+o]=i[o];r=t}else{r+=t;const o=t/r;this._mixBufferRegion(i,a,0,o,n)}this.cumulativeWeight=r}accumulateAdditive(e){const t=this.buffer,i=this.valueSize,n=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,n,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,i=this.buffer,n=e*t+t,a=this.cumulativeWeight,r=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){const l=t*this._origIndex;this._mixBufferRegion(i,n,l,1-a,t)}r>0&&this._mixBufferRegionAdditive(i,n,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,n);break}}saveOriginalState(){const e=this.binding,t=this.buffer,i=this.valueSize,n=i*this._origIndex;e.getValue(t,n);for(let a=i,r=n;a!==r;++a)t[a]=t[n+a%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,n,a){if(n>=.5)for(let r=0;r!==a;++r)e[t+r]=e[i+r]}_slerp(e,t,i,n){Kt.slerpFlat(e,t,e,t,e,i,n)}_slerpAdditive(e,t,i,n,a){const r=this._workIndex*a;Kt.multiplyQuaternionsFlat(e,r,e,t,e,i),Kt.slerpFlat(e,t,e,t,e,r,n)}_lerp(e,t,i,n,a){const r=1-n;for(let o=0;o!==a;++o){const l=t+o;e[l]=e[l]*r+e[i+o]*n}}_lerpAdditive(e,t,i,n,a){for(let r=0;r!==a;++r){const o=t+r;e[o]=e[o]+e[i+r]*n}}}const nu="\\[\\]\\.:\\/",kg=new RegExp("["+nu+"]","g"),su="[^"+nu+"]",Cg="[^"+nu.replace("\\.","")+"]",Ig=/((?:WC+[\/:])*)/.source.replace("WC",su),Pg=/(WCOD+)?/.source.replace("WCOD",Cg),Lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),Ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),Dg=new RegExp("^"+Ig+Pg+Lg+Ng+"$"),Ug=["material","materials","bones","map"];class Fg{constructor(e,t,i){const n=i||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,a=i.length;n!==a;++n)i[n].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class ft{constructor(e,t,i){this.path=t,this.parsedPath=i||ft.parseTrackName(t),this.node=ft.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new ft.Composite(e,t,i):new ft(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kg,"")}static parseTrackName(e){const t=Dg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){const a=i.nodeName.substring(n+1);Ug.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(a){for(let r=0;r<a.length;r++){const o=a[r];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,n=t.propertyName;let a=t.propertyIndex;if(e||(e=ft.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[n];if(r===void 0){const c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ft.Composite=Fg;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Og{constructor(e,t,i=null,n=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=n;const a=t.tracks,r=a.length,o=new Array(r),l={endingStart:Zs,endingEnd:Zs};for(let c=0;c!==r;++c){const u=a[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Bc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){const n=this._clip.duration,a=e._clip.duration,r=a/n,o=n/a;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){const n=this._mixer,a=n.time,r=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=n._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=a,l[1]=a+i,c[0]=e/r,c[1]=t/r,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,n){if(!this.enabled){this._updateWeight(e);return}const a=this._startTime;if(a!==null){const l=(e-a)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);const r=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Kp:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(r),c[u].accumulateAdditive(o);break;case Vc:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(r),c[u].accumulate(n,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const i=this._weightInterpolant;if(i!==null){const n=i.evaluate(e)[0];t*=n,e>i.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const i=this._timeScaleInterpolant;if(i!==null){const n=i.evaluate(e)[0];t*=n,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,i=this.loop;let n=this.time+e,a=this._loopCount;const r=i===qp;if(e===0)return a===-1?n:r&&(a&1)===1?t-n:n;if(i===zc){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(n>=t)n=t;else if(n<0)n=0;else{this.time=n;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),n>=t||n<0){const o=Math.floor(n/t);n-=t*o,a+=Math.abs(o);const l=this.repetitions-a;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=e>0?t:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=a,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=a,this.time=n;if(r&&(a&1)===1)return t-n}return n}_setEndings(e,t,i){const n=this._interpolantSettings;i?(n.endingStart=Js,n.endingEnd=Js):(e?n.endingStart=this.zeroSlopeAtStart?Js:Zs:n.endingStart=ho,t?n.endingEnd=this.zeroSlopeAtEnd?Js:Zs:n.endingEnd=ho)}_scheduleFading(e,t,i){const n=this._mixer,a=n.time;let r=this._weightInterpolant;r===null&&(r=n._lendControlInterpolant(),this._weightInterpolant=r);const o=r.parameterPositions,l=r.sampleValues;return o[0]=a,l[0]=t,o[1]=a+e,l[1]=i,this}}const zg=new Float32Array(1);class au extends as{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const i=e._localRoot||this._root,n=e._clip.tracks,a=n.length,r=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==a;++h){const d=n[h],f=d.name;let g=u[f];if(g!==void 0)++g.referenceCount,r[h]=g;else{if(g=r[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const x=t&&t._propertyBindings[h].binding.parsedPath;g=new Rg(ft.create(i,f,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),r[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const i=(e._localRoot||this._root).uuid,n=e._clip.uuid,a=this._actionsByClip[n];this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,n,i)}const t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){const a=t[i];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){const a=t[i];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){const n=this._actions,a=this._actionsByClip;let r=a[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,a[t]=r;else{const o=r.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=n.length,n.push(e),r.actionByRoot[i]=e}_removeInactiveAction(e){const t=this._actions,i=t[t.length-1],n=e._cacheIndex;i._cacheIndex=n,t[n]=i,t.pop(),e._cacheIndex=null;const a=e._clip.uuid,r=this._actionsByClip,o=r[a],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;const h=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete r[a],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){const a=t[i];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(e){const t=this._actions,i=e._cacheIndex,n=this._nActiveActions++,a=t[n];e._cacheIndex=n,t[n]=e,a._cacheIndex=i,t[i]=a}_takeBackAction(e){const t=this._actions,i=e._cacheIndex,n=--this._nActiveActions,a=t[n];e._cacheIndex=n,t[n]=e,a._cacheIndex=i,t[i]=a}_addInactiveBinding(e,t,i){const n=this._bindingsByRootAndName,a=this._bindings;let r=n[t];r===void 0&&(r={},n[t]=r),r[i]=e,e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){const t=this._bindings,i=e.binding,n=i.rootNode.uuid,a=i.path,r=this._bindingsByRootAndName,o=r[n],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[a],Object.keys(o).length===0&&delete r[n]}_lendBinding(e){const t=this._bindings,i=e._cacheIndex,n=this._nActiveBindings++,a=t[n];e._cacheIndex=n,t[n]=e,a._cacheIndex=i,t[i]=a}_takeBackBinding(e){const t=this._bindings,i=e._cacheIndex,n=--this._nActiveBindings,a=t[n];e._cacheIndex=n,t[n]=e,a._cacheIndex=i,t[i]=a}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let i=e[t];return i===void 0&&(i=new mf(new Float32Array(2),new Float32Array(2),1,zg),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){const t=this._controlInterpolants,i=e.__cacheIndex,n=--this._nActiveControlInterpolants,a=t[n];e.__cacheIndex=n,t[n]=e,a.__cacheIndex=i,t[i]=a}clipAction(e,t,i){const n=t||this._root,a=n.uuid;let r=typeof e=="string"?ua.findByName(n,e):e;const o=r!==null?r.uuid:e,l=this._actionsByClip[o];let c=null;if(i===void 0&&(r!==null?i=r.blendMode:i=Vc),l!==void 0){const h=l.actionByRoot[a];if(h!==void 0&&h.blendMode===i)return h;c=l.knownActions[0],r===null&&(r=c._clip)}if(r===null)return null;const u=new Og(this,r,t,i);return this._bindAction(u,c),this._addInactiveAction(u,o,a),u}existingAction(e,t){const i=t||this._root,n=i.uuid,a=typeof e=="string"?ua.findByName(i,e):e,r=a?a.uuid:e,o=this._actionsByClip[r];return o!==void 0&&o.actionByRoot[n]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;const t=this._actions,i=this._nActiveActions,n=this.time+=e,a=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(n,e,a,r);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,i=e.uuid,n=this._actionsByClip,a=n[i];if(a!==void 0){const r=a.knownActions;for(let o=0,l=r.length;o!==l;++o){const c=r[o];this._deactivateAction(c);const u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete n[i]}}uncacheRoot(e){const t=e.uuid,i=this._actionsByClip;for(const r in i){const o=i[r].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const n=this._bindingsByRootAndName,a=n[t];if(a!==void 0)for(const r in a){const o=a[r];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}}function Mh(s,e,t,i){const n=Bg(i);switch(t){case Xd:return s*e;case Dc:return s*e/n.components*n.byteLength;case Uc:return s*e/n.components*n.byteLength;case bs:return s*e*2/n.components*n.byteLength;case Fc:return s*e*2/n.components*n.byteLength;case qd:return s*e*3/n.components*n.byteLength;case Ji:return s*e*4/n.components*n.byteLength;case Oc:return s*e*4/n.components*n.byteLength;case to:case io:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case no:case so:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hl:case Xl:return Math.max(s,16)*Math.max(e,8)/4;case Gl:case Wl:return Math.max(s,8)*Math.max(e,8)/2;case ql:case Kl:case $l:case jl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Yl:case co:case Zl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ec:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case tc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ic:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case nc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case sc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ac:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case rc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case oc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case lc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case hc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case dc:case fc:case pc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case mc:case gc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case uo:case _c:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bg(s){switch(s){case Ci:case Vd:return{byteLength:1,components:1};case tr:case Gd:case Mn:return{byteLength:2,components:1};case Lc:case Nc:return{byteLength:2,components:4};case xn:case Pc:case Bi:return{byteLength:4,components:1};case Hd:case Wd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cc}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cc);function yf(){let s=null,e=!1,t=null,i=null;function n(a,r){i=s.requestAnimationFrame(n),t(a,r)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function Vg(s){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(s.bindBuffer(c,o),h.length===0)s.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const x=h[f];s.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:a,update:r}}var Gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hg=`#ifdef USE_ALPHAHASH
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
#endif`,Wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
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
#endif`,$g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jg=`#ifdef USE_BATCHING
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
#endif`,Zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,t0=`#ifdef USE_IRIDESCENCE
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
#endif`,i0=`#ifdef USE_BUMPMAP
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,c0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,h0=`#define PI 3.141592653589793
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
} // validated`,d0=`vec3 transformedNormal = objectNormal;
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
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_0="gl_FragColor = linearToOutputTexel( gl_FragColor );",v0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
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
}`,k0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P0=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,L0=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,N0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O0=`PhysicalMaterial material;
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
#endif`,z0=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,B0=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z0=`#if defined( USE_POINTS_UV )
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
#endif`,J0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t_=`#if defined( USE_MORPHCOLORS )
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
#endif`,i_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`#ifdef USE_MORPHTARGETS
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
#endif`,s_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u_=`#ifdef USE_NORMALMAP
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
#endif`,h_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,__=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A_=`float getShadowMask() {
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
}`,w_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R_=`#ifdef USE_SKINNING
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
#endif`,k_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,I_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const V_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G_=`uniform sampler2D t2D;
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`#include <common>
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
}`,Y_=`#if DEPTH_PACKING == 3200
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
}`,$_=`#define DISTANCE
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
}`,j_=`#define DISTANCE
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`uniform float scale;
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
}`,ev=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,iv=`uniform vec3 diffuse;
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
}`,nv=`#define LAMBERT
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
}`,sv=`#define LAMBERT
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
}`,av=`#define MATCAP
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
}`,rv=`#define MATCAP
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
}`,ov=`#define NORMAL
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
}`,lv=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,uv=`#define PHONG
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
}`,hv=`#define STANDARD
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
}`,dv=`#define STANDARD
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
}`,fv=`#define TOON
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
}`,pv=`#define TOON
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
}`,mv=`uniform float size;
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
}`,gv=`uniform vec3 diffuse;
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
}`,_v=`#include <common>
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
}`,vv=`uniform vec3 color;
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
}`,xv=`uniform float rotation;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Gg,alphahash_pars_fragment:Hg,alphamap_fragment:Wg,alphamap_pars_fragment:Xg,alphatest_fragment:qg,alphatest_pars_fragment:Kg,aomap_fragment:Yg,aomap_pars_fragment:$g,batching_pars_vertex:jg,batching_vertex:Zg,begin_vertex:Jg,beginnormal_vertex:Qg,bsdfs:e0,iridescence_fragment:t0,bumpmap_pars_fragment:i0,clipping_planes_fragment:n0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:a0,clipping_planes_vertex:r0,color_fragment:o0,color_pars_fragment:l0,color_pars_vertex:c0,color_vertex:u0,common:h0,defaultnormal_vertex:d0,displacementmap_pars_vertex:f0,displacementmap_vertex:p0,emissivemap_fragment:m0,emissivemap_pars_fragment:g0,colorspace_fragment:_0,colorspace_pars_fragment:v0,envmap_fragment:x0,envmap_common_pars_fragment:M0,envmap_pars_fragment:y0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:L0,envmap_vertex:b0,fog_vertex:E0,fog_pars_vertex:T0,fog_fragment:A0,fog_pars_fragment:w0,gradientmap_pars_fragment:R0,lightmap_pars_fragment:k0,lights_lambert_fragment:C0,lights_lambert_pars_fragment:I0,lights_pars_begin:P0,lights_toon_fragment:N0,lights_toon_pars_fragment:D0,lights_phong_fragment:U0,lights_phong_pars_fragment:F0,lights_physical_fragment:O0,lights_physical_pars_fragment:z0,lights_fragment_begin:B0,lights_fragment_maps:V0,lights_fragment_end:G0,lightprobes_pars_fragment:H0,logdepthbuf_fragment:W0,logdepthbuf_pars_fragment:X0,logdepthbuf_pars_vertex:q0,logdepthbuf_vertex:K0,map_fragment:Y0,map_pars_fragment:$0,map_particle_fragment:j0,map_particle_pars_fragment:Z0,metalnessmap_fragment:J0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:e_,morphcolor_vertex:t_,morphnormal_vertex:i_,morphtarget_pars_vertex:n_,morphtarget_vertex:s_,normal_fragment_begin:a_,normal_fragment_maps:r_,normal_pars_fragment:o_,normal_pars_vertex:l_,normal_vertex:c_,normalmap_pars_fragment:u_,clearcoat_normal_fragment_begin:h_,clearcoat_normal_fragment_maps:d_,clearcoat_pars_fragment:f_,iridescence_pars_fragment:p_,opaque_fragment:m_,packing:g_,premultiplied_alpha_fragment:__,project_vertex:v_,dithering_fragment:x_,dithering_pars_fragment:M_,roughnessmap_fragment:y_,roughnessmap_pars_fragment:S_,shadowmap_pars_fragment:b_,shadowmap_pars_vertex:E_,shadowmap_vertex:T_,shadowmask_pars_fragment:A_,skinbase_vertex:w_,skinning_pars_vertex:R_,skinning_vertex:k_,skinnormal_vertex:C_,specularmap_fragment:I_,specularmap_pars_fragment:P_,tonemapping_fragment:L_,tonemapping_pars_fragment:N_,transmission_fragment:D_,transmission_pars_fragment:U_,uv_pars_fragment:F_,uv_pars_vertex:O_,uv_vertex:z_,worldpos_vertex:B_,background_vert:V_,background_frag:G_,backgroundCube_vert:H_,backgroundCube_frag:W_,cube_vert:X_,cube_frag:q_,depth_vert:K_,depth_frag:Y_,distance_vert:$_,distance_frag:j_,equirect_vert:Z_,equirect_frag:J_,linedashed_vert:Q_,linedashed_frag:ev,meshbasic_vert:tv,meshbasic_frag:iv,meshlambert_vert:nv,meshlambert_frag:sv,meshmatcap_vert:av,meshmatcap_frag:rv,meshnormal_vert:ov,meshnormal_frag:lv,meshphong_vert:cv,meshphong_frag:uv,meshphysical_vert:hv,meshphysical_frag:dv,meshtoon_vert:fv,meshtoon_frag:pv,points_vert:mv,points_frag:gv,shadow_vert:_v,shadow_frag:vv,sprite_vert:xv,sprite_frag:Mv},Se={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},mn={basic:{uniforms:_i([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:_i([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:_i([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:_i([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:_i([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:_i([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:_i([Se.points,Se.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:_i([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:_i([Se.common,Se.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:_i([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:_i([Se.sprite,Se.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:_i([Se.common,Se.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:_i([Se.lights,Se.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};mn.physical={uniforms:_i([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const Xr={r:0,b:0,g:0},yv=new We,Sf=new He;Sf.set(-1,0,0,0,1,0,0,0,1);function Sv(s,e,t,i,n,a){const r=new Ee(0);let o=n===!0?0:1,l,c,u=null,h=0,d=null;function f(y){let A=y.isScene===!0?y.background:null;if(A&&A.isTexture){const S=y.backgroundBlurriness>0;A=e.get(A,S)}return A}function g(y){let A=!1;const S=f(y);S===null?p(r,o):S&&S.isColor&&(p(S,1),A=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(s.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,A){const S=f(A);S&&S.isCubeTexture?(c===void 0&&(c=new ot(new hr(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:ca(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yv.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sf),c.material.toneMapped=st.getTransfer(S.colorSpace)!==xt,(u!==S||h!==S.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ot(new da(2,2),new tn({name:"BackgroundMaterial",uniforms:ca(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=st.getTransfer(S.colorSpace)!==xt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,A){y.getRGB(Xr,pf(s)),t.buffers.color.setClear(Xr.r,Xr.g,Xr.b,A,a)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(y,A=1){r.set(y),o=A,p(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(r,o)},render:g,addToRenderList:x,dispose:m}}function bv(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null);let a=n,r=!1;function o(N,U,V,I,G){let q=!1;const H=h(N,I,V,U);a!==H&&(a=H,c(a.object)),q=f(N,I,V,G),q&&g(N,I,V,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,S(N,U,V,I),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function u(N){return s.deleteVertexArray(N)}function h(N,U,V,I){const G=I.wireframe===!0;let q=i[U.id];q===void 0&&(q={},i[U.id]=q);const H=N.isInstancedMesh===!0?N.id:0;let Q=q[H];Q===void 0&&(Q={},q[H]=Q);let $=Q[V.id];$===void 0&&($={},Q[V.id]=$);let ie=$[G];return ie===void 0&&(ie=d(l()),$[G]=ie),ie}function d(N){const U=[],V=[],I=[];for(let G=0;G<t;G++)U[G]=0,V[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:V,attributeDivisors:I,object:N,attributes:{},index:null}}function f(N,U,V,I){const G=a.attributes,q=U.attributes;let H=0;const Q=V.getAttributes();for(const $ in Q)if(Q[$].location>=0){const ae=G[$];let Ae=q[$];if(Ae===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(Ae=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(Ae=N.instanceColor)),ae===void 0||ae.attribute!==Ae||Ae&&ae.data!==Ae.data)return!0;H++}return a.attributesNum!==H||a.index!==I}function g(N,U,V,I){const G={},q=U.attributes;let H=0;const Q=V.getAttributes();for(const $ in Q)if(Q[$].location>=0){let ae=q[$];ae===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(ae=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(ae=N.instanceColor));const Ae={};Ae.attribute=ae,ae&&ae.data&&(Ae.data=ae.data),G[$]=Ae,H++}a.attributes=G,a.attributesNum=H,a.index=I}function x(){const N=a.newAttributes;for(let U=0,V=N.length;U<V;U++)N[U]=0}function p(N){m(N,0)}function m(N,U){const V=a.newAttributes,I=a.enabledAttributes,G=a.attributeDivisors;V[N]=1,I[N]===0&&(s.enableVertexAttribArray(N),I[N]=1),G[N]!==U&&(s.vertexAttribDivisor(N,U),G[N]=U)}function y(){const N=a.newAttributes,U=a.enabledAttributes;for(let V=0,I=U.length;V<I;V++)U[V]!==N[V]&&(s.disableVertexAttribArray(V),U[V]=0)}function A(N,U,V,I,G,q,H){H===!0?s.vertexAttribIPointer(N,U,V,G,q):s.vertexAttribPointer(N,U,V,I,G,q)}function S(N,U,V,I){x();const G=I.attributes,q=V.getAttributes(),H=U.defaultAttributeValues;for(const Q in q){const $=q[Q];if($.location>=0){let ie=G[Q];if(ie===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor)),ie!==void 0){const ae=ie.normalized,Ae=ie.itemSize,Fe=e.get(ie);if(Fe===void 0)continue;const J=Fe.buffer,ce=Fe.type,Me=Fe.bytesPerElement,Pe=ce===s.INT||ce===s.UNSIGNED_INT||ie.gpuType===Pc;if(ie.isInterleavedBufferAttribute){const de=ie.data,ze=de.isInterleavedBuffer===!0?de.stride:de.itemSize,bt=ie.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let re=0;re<$.locationSize;re++)m($.location+re,de.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let re=0;re<$.locationSize;re++)p($.location+re);s.bindBuffer(s.ARRAY_BUFFER,J);for(let re=0;re<$.locationSize;re++)A($.location+re,Ae/$.locationSize,ce,ae,ze*Me,(bt+Ae/$.locationSize*re)*Me,Pe)}else{if(ie.isInstancedBufferAttribute){for(let de=0;de<$.locationSize;de++)m($.location+de,ie.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let de=0;de<$.locationSize;de++)p($.location+de);s.bindBuffer(s.ARRAY_BUFFER,J);for(let de=0;de<$.locationSize;de++)A($.location+de,Ae/$.locationSize,ce,ae,Ae*Me,Ae/$.locationSize*de*Me,Pe)}}else if(H!==void 0){const ae=H[Q];if(ae!==void 0)switch(ae.length){case 2:s.vertexAttrib2fv($.location,ae);break;case 3:s.vertexAttrib3fv($.location,ae);break;case 4:s.vertexAttrib4fv($.location,ae);break;default:s.vertexAttrib1fv($.location,ae)}}}}y()}function T(){P();for(const N in i){const U=i[N];for(const V in U){const I=U[V];for(const G in I){const q=I[G];for(const H in q)u(q[H].object),delete q[H];delete I[G]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;const U=i[N.id];for(const V in U){const I=U[V];for(const G in I){const q=I[G];for(const H in q)u(q[H].object),delete q[H];delete I[G]}}delete i[N.id]}function _(N){for(const U in i){const V=i[U];for(const I in V){const G=V[I];if(G[N.id]===void 0)continue;const q=G[N.id];for(const H in q)u(q[H].object),delete q[H];delete G[N.id]}}}function b(N){for(const U in i){const V=i[U],I=N.isInstancedMesh===!0?N.id:0,G=V[I];if(G!==void 0){for(const q in G){const H=G[q];for(const Q in H)u(H[Q].object),delete H[Q];delete G[q]}delete V[I],Object.keys(V).length===0&&delete i[U]}}}function P(){w(),r=!0,a!==n&&(a=n,c(a.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Ev(s,e,t){let i;function n(l){i=l}function a(l,c){s.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,u){u!==0&&(s.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,i,1)}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Tv(s,e,t,i){let n;function a(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(_){return!(_!==Ji&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Ci&&_!==Bi&&!b&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:S,maxSamples:T,samples:E}}function Av(s){const e=this;let t=null,i=0,n=!1,a=!1;const r=new Dn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||n;return n=d,i=h.length,f},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=s.get(h);if(!n||g===null||g.length===0||a&&!p)a?u(null):c();else{const y=a?0:i,A=y*4;let S=m.clippingState||null;l.value=S,S=u(g,d,A,f);for(let T=0;T!==A;++T)S[T]=t[T];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){const x=h!==null?h.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,S=f;A!==x;++A,S+=4)r.copy(h[A]).applyMatrix4(y,o),r.normal.toArray(p,S),p[S+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}class ru extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new hf(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new hr(5,5,5),a=new tn({name:"CubemapFromEquirect",uniforms:ca(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vi,blending:Qs});a.uniforms.tEquirect.value=t;const r=new ot(n,a),o=t.minFilter;return t.minFilter===Zi&&(t.minFilter=oi),new yc(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,n);e.setRenderTarget(a)}}const yh=256,wv=3,Rv=20,bf=256,Ef=16,kv=3,Cv=new L,Iv=new Ee;class xo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new yc(1,10,null),this._boxMesh=new ot(new hr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,a={}){const{size:r=256,position:o=Cv}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Iv));const p=new yc(i,n,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yh,Qd(e))}_fromTexture(e,t){e.mapping===sa||e.mapping===er?this._setSize(e.image.length===0?yh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Sh(e,!1,!1),i=Math.log2(e)-wv;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Sh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const n=this._boxMesh,a=this._cubeCamera;n.material=i,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===sa||e.mapping===er?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Pv(),this._integrationMaterial=Lv());const t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Ef);for(let r=0;r<=i;r++){const o=xo.lodToRoughness(r,i);if(r>i-kv)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(bf*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Nv());const i=this._blurMaterial,n=i.uniforms,a=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=a.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(a,0,i)}}function Sh(s,e,t){return new ru(s,{minFilter:Zi,generateMipmaps:e,type:Mn,colorSpace:Pi,depthBuffer:t})}function dr(s,e,t){return new tn({name:s,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:vi,blending:Qs,depthTest:!1,depthWrite:!1})}function Pv(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bf}u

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
	`)}function Lv(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ef}},`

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
	`)}function Nv(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rv}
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
	`)}function bh(){return dr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eh(){return dr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Dv(s){let e=new WeakMap,t=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){const f=d.mapping;if(f===Wo||f===Xo)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const x=new ru(g.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,g=f===Wo||f===Xo,x=f===sa||f===er;if(g||x){let p=t.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new xo(s)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const y=d.image;return g&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new xo(s)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,f){return f===Wo?d.mapping=sa:f===Xo&&(d.mapping=er),d}function l(d){let f=0;const g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function c(d){const f=d.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:h}}function Uv(s){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&ea("WebGLRenderer: "+i+" extension not supported."),n}}}function Fv(s,e,t,i){const n={},a=new WeakMap,r=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete n[g.id],r.unregister(g);const x=a.get(g);x&&(e.remove(x),a.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),r.register(x,x.id,x),t.memory.geometries++),x}function u(g){const x=g.attributes;for(const p in x)e.update(x[p],s.ARRAY_BUFFER)}function h(g){const x=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const y=x!==null?x.array.length:p.array.length/3-1,A=p.count>=65535?af:sf,S=new A(Math.ceil(y/3)*6,1),T=S.array;if(x!==null){const _=x.array;m=x.version;for(let b=0,P=0;b<y;b+=3){const w=_[b+0],N=_[b+1],U=_[b+2];T[P++]=w,T[P++]=N,T[P++]=N,T[P++]=U,T[P++]=U,T[P++]=w}}else{m=p.version;for(let _=0,b=0;_<y;_+=3){const P=_+0,w=_+1,N=_+2;T[b++]=P,T[b++]=w,T[b++]=w,T[b++]=N,T[b++]=N,T[b++]=P}}S.version=m;const E=a.get(g);E&&e.remove(E),a.set(g,S)}function d(g){const x=a.get(g);if(x){const p=g.index;p!==null&&x.version<p.version&&h(g)}else h(g);return a.get(g)}function f(){for(const g in n){const x=n[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Ov(s,e,t){let i;function n(h){i=h}let a,r;function o(h){a=h.type,r=h.bytesPerElement}function l(h,d){s.drawElements(i,d,a,h*r),t.update(d,i,1)}function c(h,d,f){f!==0&&(s.drawElementsInstanced(i,d,a,h*r,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,h,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];t.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function zv(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=o*(a/3);break;case s.LINES:t.lines+=o*(a/2);break;case s.LINE_STRIP:t.lines+=o*(a-1);break;case s.LINE_LOOP:t.lines+=o*a;break;case s.POINTS:t.points+=o*a;break;default:Ve("WebGLInfo: Unknown draw mode:",r);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Bv(s,e,t){const i=new WeakMap,n=new rt;function a(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let P=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let A=0;f===!0&&(A=1),g===!0&&(A=2),x===!0&&(A=3);let S=o.attributes.position.count*A,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const E=new Float32Array(S*T*4*h),_=new ef(E,S,T,h);_.type=Bi,_.needsUpdate=!0;const b=A*4;for(let w=0;w<h;w++){const N=p[w],U=m[w],V=y[w],I=S*T*4*w;for(let G=0;G<N.count;G++){const q=G*b;f===!0&&(n.fromBufferAttribute(N,G),E[I+q+0]=n.x,E[I+q+1]=n.y,E[I+q+2]=n.z,E[I+q+3]=0),g===!0&&(n.fromBufferAttribute(U,G),E[I+q+4]=n.x,E[I+q+5]=n.y,E[I+q+6]=n.z,E[I+q+7]=0),x===!0&&(n.fromBufferAttribute(V,G),E[I+q+8]=n.x,E[I+q+9]=n.y,E[I+q+10]=n.z,E[I+q+11]=V.itemSize===4?n.w:1)}}d={count:h,texture:_,size:new Ge(S,T)},i.set(o,d),o.addEventListener("dispose",P)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:a}}function Vv(s,e,t,i,n){let a=new WeakMap;function r(c){const u=n.render.frame,h=c.geometry,d=e.get(c,h);if(a.get(d)!==u&&(e.update(d),a.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==u&&(f.update(),a.set(f,u))}return d}function o(){a=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const Gv={[Ld]:"LINEAR_TONE_MAPPING",[Nd]:"REINHARD_TONE_MAPPING",[Dd]:"CINEON_TONE_MAPPING",[Ic]:"ACES_FILMIC_TONE_MAPPING",[Fd]:"AGX_TONE_MAPPING",[Od]:"NEUTRAL_TONE_MAPPING",[Ud]:"CUSTOM_TONE_MAPPING"};function Hv(s,e,t,i,n,a){const r=new vn(e,t,{type:s,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new $t;u.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ut([0,2,0,0,2,0],2));const h=new sg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ot(u,h),f=new iu(-1,1,1,-1,0,1);let g=null,x=null,p=!1,m,y=null,A=[],S=!1;this.setSize=function(T,E){r.setSize(T,E),o!==null&&o.setSize(T,E),l!==null&&l.setSize(T,E);for(let _=0;_<A.length;_++){const b=A[_];b.setSize&&b.setSize(T,E)}},this.setEffects=function(T){A=T,S=A.length>0&&A[0].isRenderPass===!0;const E=r.width,_=r.height;A.length>0&&o===null&&(o=new vn(E,_,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(E,_,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));const b=n===!0&&A.some(P=>P.needsDepthTexture===!0);b!==(r.depthTexture!==null)&&(b===!0&&c===null&&(c=new oa(E,_),a===!0&&(c.format=Qn,c.type=aa)),r.dispose(),r.depthTexture=b?c:null,r.resolveDepthBuffer=b,r.storeMultisampledDepthBuffer=b);for(let P=0;P<A.length;P++){const w=A[P];w.setSize&&w.setSize(E,_),b&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(T,E){if(p||T.toneMapping===zn&&A.length===0)return!1;if(y=E,E!==null){const _=E.width,b=E.height;(r.width!==_||r.height!==b)&&this.setSize(_,b)}return S===!1&&T.setRenderTarget(r),m=T.toneMapping,T.toneMapping=zn,!0},this.hasRenderPass=function(){return S},this.end=function(T,E){T.toneMapping=m,p=!0;let _=r,b=o;for(let P=0;P<A.length;P++){const w=A[P];w.enabled!==!1&&(w.render(T,b,_,E),w.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(g!==T.outputColorSpace||x!==T.toneMapping){g=T.outputColorSpace,x=T.toneMapping,h.defines={},st.getTransfer(g)===xt&&(h.defines.SRGB_TRANSFER="");const P=Gv[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(y),T.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const Tf=new Yt,Af=new oa(1,1),wf=new df(1),Rf=new ef,kf=new km,Cf=new hf,Th=[],Ah=[],wh=new Float32Array(16),Rh=new Float32Array(9),kh=new Float32Array(4);function _a(s,e,t){const i=s[0];if(i<=0||i>0)return s;const n=e*t;let a=Th[n];if(a===void 0&&(a=new Float32Array(n),Th[n]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,s[r].toArray(a,o)}return a}function ti(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function ii(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Co(s,e){let t=Ah[e];t===void 0&&(t=new Int32Array(e),Ah[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Wv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Xv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;s.uniform2fv(this.addr,e),ii(t,e)}}function qv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ti(t,e))return;s.uniform3fv(this.addr,e),ii(t,e)}}function Kv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;s.uniform4fv(this.addr,e),ii(t,e)}}function Yv(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(ti(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ii(t,e)}else{if(ti(t,i))return;kh.set(i),s.uniformMatrix2fv(this.addr,!1,kh),ii(t,i)}}function $v(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(ti(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ii(t,e)}else{if(ti(t,i))return;Rh.set(i),s.uniformMatrix3fv(this.addr,!1,Rh),ii(t,i)}}function jv(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(ti(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ii(t,e)}else{if(ti(t,i))return;wh.set(i),s.uniformMatrix4fv(this.addr,!1,wh),ii(t,i)}}function Zv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Jv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;s.uniform2iv(this.addr,e),ii(t,e)}}function Qv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ti(t,e))return;s.uniform3iv(this.addr,e),ii(t,e)}}function ex(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;s.uniform4iv(this.addr,e),ii(t,e)}}function tx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function ix(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;s.uniform2uiv(this.addr,e),ii(t,e)}}function nx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ti(t,e))return;s.uniform3uiv(this.addr,e),ii(t,e)}}function sx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;s.uniform4uiv(this.addr,e),ii(t,e)}}function Io(s){return s.version===0&&(s.compareFunction=jd,s.needsUpdate=!0),s}function ax(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?a=Io(Af):a=Tf,t.setTexture2D(e||a,n)}function rx(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||kf,n)}function ox(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Io(wf):a=Cf,t.setTextureCube(e||a,n)}function lx(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Rf,n)}function cx(s){switch(s){case 5126:return Wv;case 35664:return Xv;case 35665:return qv;case 35666:return Kv;case 35674:return Yv;case 35675:return $v;case 35676:return jv;case 5124:case 35670:return Zv;case 35667:case 35671:return Jv;case 35668:case 35672:return Qv;case 35669:case 35673:return ex;case 5125:return tx;case 36294:return ix;case 36295:return nx;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return lx}}function ux(s,e){s.uniform1fv(this.addr,e)}function hx(s,e){const t=_a(e,this.size,2);s.uniform2fv(this.addr,t)}function dx(s,e){const t=_a(e,this.size,3);s.uniform3fv(this.addr,t)}function fx(s,e){const t=_a(e,this.size,4);s.uniform4fv(this.addr,t)}function px(s,e){const t=_a(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function mx(s,e){const t=_a(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function gx(s,e){const t=_a(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function _x(s,e){s.uniform1iv(this.addr,e)}function vx(s,e){s.uniform2iv(this.addr,e)}function xx(s,e){s.uniform3iv(this.addr,e)}function Mx(s,e){s.uniform4iv(this.addr,e)}function yx(s,e){s.uniform1uiv(this.addr,e)}function Sx(s,e){s.uniform2uiv(this.addr,e)}function bx(s,e){s.uniform3uiv(this.addr,e)}function Ex(s,e){s.uniform4uiv(this.addr,e)}function Tx(s,e,t){const i=this.cache,n=e.length,a=Co(t,n);ti(i,a)||(s.uniform1iv(this.addr,a),ii(i,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=Io(Af):r=Tf;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||r,a[o])}function Ax(s,e,t){const i=this.cache,n=e.length,a=Co(t,n);ti(i,a)||(s.uniform1iv(this.addr,a),ii(i,a));for(let r=0;r!==n;++r)t.setTexture3D(e[r]||kf,a[r])}function wx(s,e,t){const i=this.cache,n=e.length,a=Co(t,n);ti(i,a)||(s.uniform1iv(this.addr,a),ii(i,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Io(wf):r=Cf;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||r,a[o])}function Rx(s,e,t){const i=this.cache,n=e.length,a=Co(t,n);ti(i,a)||(s.uniform1iv(this.addr,a),ii(i,a));for(let r=0;r!==n;++r)t.setTexture2DArray(e[r]||Rf,a[r])}function kx(s){switch(s){case 5126:return ux;case 35664:return hx;case 35665:return dx;case 35666:return fx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return _x;case 35667:case 35671:return vx;case 35668:case 35672:return xx;case 35669:case 35673:return Mx;case 5125:return yx;case 36294:return Sx;case 36295:return bx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Rx}}class Cx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=cx(t.type)}}class Ix{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kx(t.type)}}class Px{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(e,t[o.id],i)}}}const Ml=/(\w+)(\])?(\[|\.)?/g;function Ch(s,e){s.seq.push(e),s.map[e.id]=e}function Lx(s,e,t){const i=s.name,n=i.length;for(Ml.lastIndex=0;;){const a=Ml.exec(i),r=Ml.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===n){Ch(t,c===void 0?new Cx(o,s,e):new Ix(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new Px(o),Ch(t,h)),t=h}}}class ro{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);Lx(o,l,this)}const n=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(r):a.push(r);n.length>0&&(this.seq=n.concat(a))}setValue(e,t,i,n){const a=this.map[t];a!==void 0&&a.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,a=e.length;n!==a;++n){const r=e[n];r.id in t&&i.push(r)}return i}}function Ih(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const Nx=37297;let Dx=0;function Ux(s,e){const t=s.split(`
`),i=[],n=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=n;r<a;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const Ph=new He;function Fx(s){st._getMatrix(Ph,st.workingColorSpace,s);const e=`mat3( ${Ph.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(s)){case fo:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Lh(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Ux(s.getShaderSource(e),o)}else return a}function Ox(s,e){const t=Fx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const zx={[Ld]:"Linear",[Nd]:"Reinhard",[Dd]:"Cineon",[Ic]:"ACESFilmic",[Fd]:"AgX",[Od]:"Neutral",[Ud]:"Custom"};function Bx(s,e){const t=zx[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const qr=new L;function Vx(){st.getLuminanceCoefficients(qr);const s=qr.x.toFixed(4),e=qr.y.toFixed(4),t=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function Hx(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Wx(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=s.getActiveAttrib(e,n),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:s.getAttribLocation(e,r),locationSize:o}}return t}function Wa(s){return s!==""}function Nh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(s){return s.replace(Xx,qx)}function qx(s,e){const t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sc(t)}const Kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uh(s){return s.replace(Kx,Yx)}function Yx(s,e,t,i){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Fh(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const $x={[Qr]:"SHADOWMAP_TYPE_PCF",[Va]:"SHADOWMAP_TYPE_VSM"};function jx(s){return $x[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Zx={[er]:"ENVMAP_MODE_REFRACTION"};function Jx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Zx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Qx={[Pd]:"ENVMAP_BLENDING_MULTIPLY",[Hp]:"ENVMAP_BLENDING_MIX",[Wp]:"ENVMAP_BLENDING_ADD"};function eM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Qx[s.combine]||"ENVMAP_BLENDING_NONE"}function tM(s,e,t,i){const n=s.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=jx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Jx(t),h=eM(t),d=Gx(t),f=Hx(a),g=n.createProgram();let x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Wa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Wa).join(`
`),p.length>0&&(p+=`
`)):(x=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),p=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zn?"#define TONE_MAPPING":"",t.toneMapping!==zn?Qe.tonemapping_pars_fragment:"",t.toneMapping!==zn?Bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,Ox("linearToOutputTexel",t.outputColorSpace),Vx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wa).join(`
`)),r=Sc(r),r=Nh(r,t),r=Dh(r,t),o=Sc(o),o=Nh(o,t),o=Dh(o,t),r=Uh(r),o=Uh(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=m+x+r,A=m+p+o,S=Ih(n,n.VERTEX_SHADER,y),T=Ih(n,n.FRAGMENT_SHADER,A);n.attachShader(g,S),n.attachShader(g,T),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function E(w){if(s.debug.checkShaderErrors){const N=n.getProgramInfoLog(g)||"",U=n.getShaderInfoLog(S)||"",V=n.getShaderInfoLog(T)||"",I=N.trim(),G=U.trim(),q=V.trim();let H=!0,Q=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,S,T);else{const $=Lh(n,S,"vertex"),ie=Lh(n,T,"fragment");Ve("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+$+`
`+ie)}else I!==""?Ne("WebGLProgram: Program Info Log:",I):(G===""||q==="")&&(Q=!1);Q&&(w.diagnostics={runnable:H,programLog:I,vertexShader:{log:G,prefix:x},fragmentShader:{log:q,prefix:p}})}n.deleteShader(S),n.deleteShader(T),_=new ro(n,g),b=Wx(n,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(g,Nx)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}let iM=0;class nM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new sM(e),t.set(e,i)),i}}class sM{constructor(e){this.id=iM++,this.code=e,this.usedTimes=0}}function aM(s){return s===bs||s===co||s===uo}function rM(s,e,t,i,n,a){const r=new tf,o=new nM,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,P,w,N,U){const V=w.fog,I=N.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||G,q),Q=d[_.type];let $=i.precision;_.precision!==null&&($=i.getMaxPrecision(_.precision),$!==_.precision&&Ne("WebGLProgram.getParameters:",_.precision,"not supported, using",$,"instead."));const ie=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ae=ie!==void 0?ie.length:0;let Ae=0;I.morphAttributes.position!==void 0&&(Ae=1),I.morphAttributes.normal!==void 0&&(Ae=2),I.morphAttributes.color!==void 0&&(Ae=3);let Fe,J,ce,Me;if(Q){const ue=mn[Q];Fe=ue.vertexShader,J=ue.fragmentShader}else{Fe=_.vertexShader,J=_.fragmentShader;const ue=o.getVertexShaderStage(_),je=o.getFragmentShaderStage(_);o.update(_,ue,je),ce=ue.id,Me=je.id}const Pe=s.getRenderTarget(),de=s.state.buffers.depth.getReversed(),ze=N.isInstancedMesh===!0,bt=N.isBatchedMesh===!0,re=!!_.map,Ye=!!_.matcap,lt=!!H,Xe=lt&&H.isPMREMTexture===!0,Lt=!!_.aoMap,Nt=!!_.lightMap,ni=!!_.bumpMap&&_.wireframe===!1,Et=!!_.normalMap,xi=!!_.displacementMap,Dt=!!_.emissiveMap,jt=!!_.metalnessMap,li=!!_.roughnessMap,ut=_.anisotropy>0,D=_.clearcoat>0,Wt=_.diffuseRoughness>0,mt=_.dispersion>0,Tt=_.retroreflectivity>0,_e=_.iridescence>0,kt=_.sheen>0,De=_.transmission>0,Ie=ut&&!!_.anisotropyMap,R=D&&!!_.clearcoatMap,M=D&&!!_.clearcoatNormalMap,z=D&&!!_.clearcoatRoughnessMap,oe=Wt&&!!_.diffuseRoughnessMap,te=_e&&!!_.iridescenceMap,fe=_e&&!!_.iridescenceThicknessMap,ve=kt&&!!_.sheenColorMap,Z=kt&&!!_.sheenRoughnessMap,W=!!_.specularMap,me=!!_.specularColorMap,C=!!_.specularIntensityMap,ee=De&&!!_.transmissionMap,j=De&&!!_.thicknessMap,ge=!!_.gradientMap,he=!!_.alphaMap,se=_.alphaTest>0,Ce=!!_.alphaHash,qe=!!_.extensions;let ne=zn;_.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ne=s.toneMapping);const Le=Xe?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Oe={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:Fe,fragmentShader:J,defines:_.defines,customVertexShaderID:ce,customFragmentShaderID:Me,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:$,batching:bt,batchingColor:bt&&N._colorsTexture!==null,instancing:ze,instancingColor:ze&&N.instanceColor!==null,instancingMorph:ze&&N.morphTexture!==null,outputColorSpace:Pe===null?s.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:re,matcap:Ye,envMap:lt,envMapMode:lt&&H.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Le.length-1:null,envMapSize:Xe?Le[0].width:null,aoMap:Lt,lightMap:Nt,bumpMap:ni,normalMap:Et,displacementMap:xi,emissiveMap:Dt,normalMapObjectSpace:Et&&_.normalMapType===jp,normalMapTangentSpace:Et&&_.normalMapType===xc,packedNormalMap:Et&&_.normalMapType===xc&&aM(_.normalMap.format),metalnessMap:jt,roughnessMap:li,anisotropy:ut,anisotropyMap:Ie,clearcoat:D,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:z,diffuseRoughness:Wt,diffuseRoughnessMap:oe,dispersion:mt,retroreflection:Tt,iridescence:_e,iridescenceMap:te,iridescenceThicknessMap:fe,sheen:kt,sheenColorMap:ve,sheenRoughnessMap:Z,specularMap:W,specularColorMap:me,specularIntensityMap:C,transmission:De,transmissionMap:ee,thicknessMap:j,gradientMap:ge,opaque:_.transparent===!1&&_.blending===Xa&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:se,alphaHash:Ce,combine:_.combine,mapUv:re&&f(_.map.channel),aoMapUv:Lt&&f(_.aoMap.channel),lightMapUv:Nt&&f(_.lightMap.channel),bumpMapUv:ni&&f(_.bumpMap.channel),normalMapUv:Et&&f(_.normalMap.channel),displacementMapUv:xi&&f(_.displacementMap.channel),emissiveMapUv:Dt&&f(_.emissiveMap.channel),metalnessMapUv:jt&&f(_.metalnessMap.channel),roughnessMapUv:li&&f(_.roughnessMap.channel),anisotropyMapUv:Ie&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:W&&f(_.specularMap.channel),specularColorMapUv:me&&f(_.specularColorMap.channel),specularIntensityMapUv:C&&f(_.specularIntensityMap.channel),transmissionMapUv:ee&&f(_.transmissionMap.channel),thicknessMapUv:j&&f(_.thicknessMap.channel),alphaMapUv:he&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Et||ut),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(re||he),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Et===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Ae,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(ue=>ue.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:ne,decodeVideoTexture:re&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===xt,decodeVideoTextureEmissive:Dt&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===xt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===$i,flipSided:_.side===vi,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:qe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&_.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)b.push(P),b.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(b,_),m(b,_),b.push(s.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function p(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function y(_){const b=d[_.type];let P;if(b){const w=mn[b];P=tg.clone(w.uniforms)}else P=_.uniforms;return P}function A(_,b){let P=u.get(b);return P!==void 0?++P.usedTimes:(P=new tM(s,b,_,n),c.push(P),u.set(b,P)),P}function S(_){if(--_.usedTimes===0){const b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:A,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:E}}function oM(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:a}}function lM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Oh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function zh(){const s=[];let e=0;const t=[],i=[],n=[];function a(){e=0,t.length=0,i.length=0,n.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,x,p,m){let y=s[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},s[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=r(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=p,y.group=m),e++,y}function l(d,f,g,x,p,m,y){y.reversedDepth===!0&&(p=-p);const A=o(d,f,g,x,p,m);g.transmission>0?i.push(A):g.transparent===!0?n.push(A):t.push(A)}function c(d,f,g,x,p,m){const y=o(d,f,g,x,p,m);g.transmission>0?i.unshift(y):g.transparent===!0?n.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||lM),i.length>1&&i.sort(f||Oh),n.length>1&&n.sort(f||Oh)}function h(){for(let d=e,f=s.length;d<f;d++){const g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:n,init:a,push:l,unshift:c,finish:h,sort:u}}function cM(){let s=new WeakMap;function e(i,n){const a=s.get(i);let r;return a===void 0?(r=new zh,s.set(i,[r])):n>=a.length?(r=new zh,a.push(r)):r=a[n],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function uM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ee};break;case"SpotLight":t={position:new L,direction:new L,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function hM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let dM=0;function fM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function pM(s){const e=new uM,t=hM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const n=new L,a=new We,r=new We;function o(c){let u=0,h=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,y=0,A=0,S=0,T=0,E=0,_=0,b=0,P=0,w=0;c.sort(fM);for(let U=0,V=c.length;U<V;U++){const I=c[U],G=I.color,q=I.intensity,H=I.distance;let Q=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===bs?Q=I.shadow.map.texture:Q=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=G.r*q,h+=G.g*q,d+=G.b*q;else if(I.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(I.sh.coefficients[$],q);w++}else if(I.isSunLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ie=I.shadow,ae=t.get(I);ae.shadowIntensity=ie.intensity,ae.shadowBias=ie.bias,ae.shadowNormalBias=ie.normalBias,ae.shadowRadius=ie.radius,ae.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),i.sunShadow[g]=ae,i.sunShadowMap[g]=Q;const Ae=ie.getViewportCount();for(let Fe=0;Fe<Ae;Fe++)i.sunShadowMatrix[x+Fe]=ie.getMatrix(Fe),i.sunShadowCascade[x+Fe]=ie._cascadeData[Fe];x+=Ae,g++}i.sun[f]=$,f++}else if(I.isDirectionalLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ie=I.shadow,ae=t.get(I);ae.shadowIntensity=ie.intensity,ae.shadowBias=ie.bias,ae.shadowNormalBias=ie.normalBias,ae.shadowRadius=ie.radius,ae.shadowMapSize=ie.mapSize,i.directionalShadow[p]=ae,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=I.shadow.matrix,T++}i.directional[p]=$,p++}else if(I.isSpotLight){const $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(G).multiplyScalar(q),$.distance=H,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,i.spot[y]=$;const ie=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,ie.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[y]=ie.matrix,I.castShadow){const ae=t.get(I);ae.shadowIntensity=ie.intensity,ae.shadowBias=ie.bias,ae.shadowNormalBias=ie.normalBias,ae.shadowRadius=ie.radius,ae.shadowMapSize=ie.mapSize,i.spotShadow[y]=ae,i.spotShadowMap[y]=Q,_++}y++}else if(I.isRectAreaLight){const $=e.get(I);$.color.copy(G).multiplyScalar(q),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),i.rectArea[A]=$,A++}else if(I.isPointLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){const ie=I.shadow,ae=t.get(I);ae.shadowIntensity=ie.intensity,ae.shadowBias=ie.bias,ae.shadowNormalBias=ie.normalBias,ae.shadowRadius=ie.radius,ae.shadowMapSize=ie.mapSize,ae.shadowCameraNear=ie.camera.near,ae.shadowCameraFar=ie.camera.far,i.pointShadow[m]=ae,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=I.shadow.matrix,E++}i.point[m]=$,m++}else if(I.isHemisphereLight){const $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(q),$.groundColor.copy(I.groundColor).multiplyScalar(q),i.hemi[S]=$,S++}}A>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const N=i.hash;(N.sunLength!==f||N.directionalLength!==p||N.pointLength!==m||N.spotLength!==y||N.rectAreaLength!==A||N.hemiLength!==S||N.numSunShadows!==g||N.numDirectionalShadows!==T||N.numPointShadows!==E||N.numSpotShadows!==_||N.numSpotMaps!==b||N.numLightProbes!==w)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=A,i.point.length=m,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=w,N.sunLength=f,N.directionalLength=p,N.pointLength=m,N.spotLength=y,N.rectAreaLength=A,N.hemiLength=S,N.numSunShadows=g,N.numDirectionalShadows=T,N.numPointShadows=E,N.numSpotShadows=_,N.numSpotMaps=b,N.numLightProbes=w,i.version=dM++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0,p=0;const m=u.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){const S=c[y];if(S.isSunLight){const T=i.sun[h];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),h++}else if(S.isDirectionalLight){const T=i.directional[d];T.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(m),d++}else if(S.isSpotLight){const T=i.spot[g];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(m),g++}else if(S.isRectAreaLight){const T=i.rectArea[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),r.identity(),a.copy(S.matrixWorld),a.premultiply(m),r.extractRotation(a),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),x++}else if(S.isPointLight){const T=i.point[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const T=i.hemi[p];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Bh(s){const e=new pM(s),t=[],i=[],n=[];function a(h){u.camera=h,t.length=0,i.length=0,n.length=0}function r(h){h.isLightProbeGrid?n.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),n.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function mM(s){let e=new WeakMap;function t(n,a=0){const r=e.get(n);let o;return r===void 0?(o=new Bh(s),e.set(n,[o])):a>=r.length?(o=new Bh(s),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const gM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_M=`uniform sampler2D shadow_pass;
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
}`,vM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],xM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Vh=new We,Fa=new L,yl=new L;function MM(s,e,t){let i=new or;const n=new Ge,a=new Ge,r=new rt,o=new ag,l=new rg,c={},u=t.maxTextureSize,h={[is]:vi,[vi]:is,[$i]:$i},d=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:gM,fragmentShader:_M}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new $t;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ot(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qr;let m=this.type;this.render=function(E,_,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Ep&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qr);const P=s.getRenderTarget(),w=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Qs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const V=m!==this.type;V&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(G=>G.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,G=E.length;I<G;I++){const q=E[I],H=q.shadow;if(H===void 0){Ne("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);const Q=H.getFrameExtents();n.multiply(Q),a.copy(H.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(a.x=Math.floor(u/Q.x),n.x=a.x*Q.x,H.mapSize.x=a.x),n.y>u&&(a.y=Math.floor(u/Q.y),n.y=a.y*Q.y,H.mapSize.y=a.y));const $=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=$,H.map===null||V===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Va){if(q.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new vn(n.x,n.y,{format:bs,type:Mn,minFilter:oi,magFilter:oi,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new oa(n.x,n.y,Bi),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=ss,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ei,H.map.depthTexture.magFilter=ei}else q.isPointLight?(H.map=new ru(n.x),H.map.depthTexture=new df(n.x,xn)):(H.map=new vn(n.x,n.y),H.map.depthTexture=new oa(n.x,n.y,xn)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=ss,this.type===Qr?(H.map.depthTexture.compareFunction=$?$d:Yd,H.map.depthTexture.minFilter=oi,H.map.depthTexture.magFilter=oi):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ei,H.map.depthTexture.magFilter=ei);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==n.x||H.map.height!==n.y)&&H.map.setSize(n.x,n.y);const ie=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,b);const ae=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Ae=0;Ae<ie;Ae++){const Fe=H.getCamera(Ae);if(q.isPointLight){const J=H.camera,ce=H.matrix,Me=q.distance||J.far;Me!==J.far&&(J.far=Me,J.updateProjectionMatrix()),Fa.setFromMatrixPosition(q.matrixWorld),J.position.copy(Fa),yl.copy(J.position),yl.add(vM[Ae]),J.up.copy(xM[Ae]),J.lookAt(yl),J.updateMatrixWorld(),ce.makeTranslation(-Fa.x,-Fa.y,-Fa.z),Vh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Vh,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,Ae),s.clear();else{Ae===0&&(s.setRenderTarget(H.map),s.clear());const J=H.getViewport(Ae);r.set(a.x*J.x,a.y*J.y,a.x*J.z,a.y*J.w),U.viewport(r)}i=H.getFrustum(Ae),S(_,b,Fe,q,ae,this.type)}H.isPointLightShadow!==!0&&this.type===Va&&y(H,b),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(P,w,N)};function y(E,_){const b=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new vn(n.x,n.y,{format:bs,type:Mn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(_,null,b,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(_,null,b,f,x,null)}function A(E,_,b,P){let w=null;const N=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)w=N;else if(w=b.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const U=w.uuid,V=_.uuid;let I=c[U];I===void 0&&(I={},c[U]=I);let G=I[V];G===void 0&&(G=w.clone(),I[V]=G,_.addEventListener("dispose",T)),w=G}if(w.visible=_.visible,w.wireframe=_.wireframe,P===Va?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:h[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const U=s.properties.get(w);U.light=b}return w}function S(E,_,b,P,w,N){if(E.visible===!1)return;if(E.layers.test(w)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===Va)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);const I=e.update(E),G=E.material;if(Array.isArray(G)){const q=I.groups;for(let H=0,Q=q.length;H<Q;H++){const $=q[H],ie=G[$.materialIndex];if(ie&&ie.visible){const ae=A(E,ie,P,N);E.onBeforeShadow(s,E,_,b,I,ae,$),s.renderBufferDirect(b,null,I,ae,E,$),E.onAfterShadow(s,E,_,b,I,ae,$)}}}else if(G.visible){const q=A(E,G,P,N);E.onBeforeShadow(s,E,_,b,I,q,null),s.renderBufferDirect(b,null,I,q,E,null),E.onAfterShadow(s,E,_,b,I,q,null)}}const V=E.children;for(let I=0,G=V.length;I<G;I++)S(V[I],_,b,P,w,N)}function T(E){E.target.removeEventListener("dispose",T);for(const b in c){const P=c[b],w=E.target.uuid;w in P&&(P[w].dispose(),delete P[w])}}}function yM(s,e){function t(){let C=!1;const ee=new rt;let j=null;const ge=new rt(0,0,0,0);return{setMask:function(he){j!==he&&!C&&(s.colorMask(he,he,he,he),j=he)},setLocked:function(he){C=he},setClear:function(he,se,Ce,qe,ne){ne===!0&&(he*=qe,se*=qe,Ce*=qe),ee.set(he,se,Ce,qe),ge.equals(ee)===!1&&(s.clearColor(he,se,Ce,qe),ge.copy(ee))},reset:function(){C=!1,j=null,ge.set(-1,0,0,0)}}}function i(){let C=!1,ee=!1,j=null,ge=null,he=null;return{setReversed:function(se){if(ee!==se){const Ce=e.get("EXT_clip_control");se?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),ee=se;const qe=he;he=null,this.setClear(qe)}},getReversed:function(){return ee},setTest:function(se){se?de(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(se){j!==se&&!C&&(s.depthMask(se),j=se)},setFunc:function(se){if(ee&&(se=om[se]),ge!==se){switch(se){case Dl:s.depthFunc(s.NEVER);break;case Ul:s.depthFunc(s.ALWAYS);break;case Fl:s.depthFunc(s.LESS);break;case Qa:s.depthFunc(s.LEQUAL);break;case Ol:s.depthFunc(s.EQUAL);break;case zl:s.depthFunc(s.GEQUAL);break;case Bl:s.depthFunc(s.GREATER);break;case Vl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=se}},setLocked:function(se){C=se},setClear:function(se){he!==se&&(he=se,ee&&(se=1-se),s.clearDepth(se))},reset:function(){C=!1,j=null,ge=null,he=null,ee=!1}}}function n(){let C=!1,ee=null,j=null,ge=null,he=null,se=null,Ce=null,qe=null,ne=null;return{setTest:function(Le){C||(Le?de(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(Le){ee!==Le&&!C&&(s.stencilMask(Le),ee=Le)},setFunc:function(Le,Oe,ue){(j!==Le||ge!==Oe||he!==ue)&&(s.stencilFunc(Le,Oe,ue),j=Le,ge=Oe,he=ue)},setOp:function(Le,Oe,ue){(se!==Le||Ce!==Oe||qe!==ue)&&(s.stencilOp(Le,Oe,ue),se=Le,Ce=Oe,qe=ue)},setLocked:function(Le){C=Le},setClear:function(Le){ne!==Le&&(s.clearStencil(Le),ne=Le)},reset:function(){C=!1,ee=null,j=null,ge=null,he=null,se=null,Ce=null,qe=null,ne=null}}}const a=new t,r=new i,o=new n;let l={};const c=new WeakMap;let u={},h={},d={},f=new WeakMap,g=[],x=null,p=!1,m=null,y=null,A=null,S=null,T=null,E=null,_=null,b=new Ee(0,0,0),P=0,w=!1,N=null,U=null,V=null,I=null,G=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Q=0;const $=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec($)[1]),H=Q>=1):$.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=Q>=2);let ie=null,ae={};const Ae=s.getParameter(s.SCISSOR_BOX),Fe=s.getParameter(s.VIEWPORT),J=new rt().fromArray(Ae),ce=new rt().fromArray(Fe);function Me(C,ee,j,ge){const he=new Uint8Array(4),se=s.createTexture();s.bindTexture(C,se),s.texParameteri(C,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(C,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ce=0;Ce<j;Ce++)C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY?s.texImage3D(ee,0,s.RGBA,1,1,ge,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(ee+Ce,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return se}const Pe={};Pe[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),Pe[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pe[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),de(s.DEPTH_TEST),r.setFunc(Qa),ni(!1),Et(Tu),de(s.CULL_FACE),Lt(Qs);function de(C){u[C]!==!0&&(s.enable(C),u[C]=!0)}function ze(C){u[C]!==!1&&(s.disable(C),u[C]=!1)}function bt(C,ee){return d[C]!==ee?(s.bindFramebuffer(C,ee),d[C]=ee,C===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ee),C===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ee),!0):!1}function re(C,ee){let j=g,ge=!1;if(C){j=f.get(ee),j===void 0&&(j=[],f.set(ee,j));const he=C.textures;if(j.length!==he.length||j[0]!==s.COLOR_ATTACHMENT0){for(let se=0,Ce=he.length;se<Ce;se++)j[se]=s.COLOR_ATTACHMENT0+se;j.length=he.length,ge=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,ge=!0);ge&&s.drawBuffers(j)}function Ye(C){return x!==C?(s.useProgram(C),x=C,!0):!1}const lt={[js]:s.FUNC_ADD,[Ap]:s.FUNC_SUBTRACT,[wp]:s.FUNC_REVERSE_SUBTRACT};lt[Rp]=s.MIN,lt[kp]=s.MAX;const Xe={[Cp]:s.ZERO,[Ip]:s.ONE,[Pp]:s.SRC_COLOR,[Cd]:s.SRC_ALPHA,[Op]:s.SRC_ALPHA_SATURATE,[Up]:s.DST_COLOR,[Np]:s.DST_ALPHA,[Lp]:s.ONE_MINUS_SRC_COLOR,[Id]:s.ONE_MINUS_SRC_ALPHA,[Fp]:s.ONE_MINUS_DST_COLOR,[Dp]:s.ONE_MINUS_DST_ALPHA,[zp]:s.CONSTANT_COLOR,[Bp]:s.ONE_MINUS_CONSTANT_COLOR,[Vp]:s.CONSTANT_ALPHA,[Gp]:s.ONE_MINUS_CONSTANT_ALPHA};function Lt(C,ee,j,ge,he,se,Ce,qe,ne,Le){if(C===Qs){p===!0&&(ze(s.BLEND),p=!1);return}if(p===!1&&(de(s.BLEND),p=!0),C!==Tp){if(C!==m||Le!==w){if((y!==js||T!==js)&&(s.blendEquation(s.FUNC_ADD),y=js,T=js),Le)switch(C){case Xa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ja:s.blendFunc(s.ONE,s.ONE);break;case Au:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ve("WebGLState: Invalid blending: ",C);break}else switch(C){case Xa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ja:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Au:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wu:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",C);break}A=null,S=null,E=null,_=null,b.set(0,0,0),P=0,m=C,w=Le}return}he=he||ee,se=se||j,Ce=Ce||ge,(ee!==y||he!==T)&&(s.blendEquationSeparate(lt[ee],lt[he]),y=ee,T=he),(j!==A||ge!==S||se!==E||Ce!==_)&&(s.blendFuncSeparate(Xe[j],Xe[ge],Xe[se],Xe[Ce]),A=j,S=ge,E=se,_=Ce),(qe.equals(b)===!1||ne!==P)&&(s.blendColor(qe.r,qe.g,qe.b,ne),b.copy(qe),P=ne),m=C,w=!1}function Nt(C,ee){C.side===$i?ze(s.CULL_FACE):de(s.CULL_FACE);let j=C.side===vi;ee&&(j=!j),ni(j),C.blending===Xa&&C.transparent===!1?Lt(Qs):Lt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),r.setFunc(C.depthFunc),r.setTest(C.depthTest),r.setMask(C.depthWrite),a.setMask(C.colorWrite);const ge=C.stencilWrite;o.setTest(ge),ge&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Dt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?de(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function ni(C){N!==C&&(C?s.frontFace(s.CW):s.frontFace(s.CCW),N=C)}function Et(C){C!==Sp?(de(s.CULL_FACE),C!==U&&(C===Tu?s.cullFace(s.BACK):C===bp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),U=C}function xi(C){C!==V&&(H&&s.lineWidth(C),V=C)}function Dt(C,ee,j){C?(de(s.POLYGON_OFFSET_FILL),(I!==ee||G!==j)&&(I=ee,G=j,r.getReversed()&&(ee=-ee,j=-j),s.polygonOffset(ee,j))):ze(s.POLYGON_OFFSET_FILL)}function jt(C){C?de(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function li(C){C===void 0&&(C=s.TEXTURE0+q-1),ie!==C&&(s.activeTexture(C),ie=C)}function ut(C,ee,j){j===void 0&&(ie===null?j=s.TEXTURE0+q-1:j=ie);let ge=ae[j];ge===void 0&&(ge={type:void 0,texture:void 0},ae[j]=ge),(ge.type!==C||ge.texture!==ee)&&(ie!==j&&(s.activeTexture(j),ie=j),s.bindTexture(C,ee||Pe[C]),ge.type=C,ge.texture=ee)}function D(){const C=ae[ie];C!==void 0&&C.type!==void 0&&(s.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Wt(){try{s.compressedTexImage2D(...arguments)}catch(C){Ve("WebGLState:",C)}}function mt(){try{s.compressedTexImage3D(...arguments)}catch(C){Ve("WebGLState:",C)}}function Tt(){try{s.texSubImage2D(...arguments)}catch(C){Ve("WebGLState:",C)}}function _e(){try{s.texSubImage3D(...arguments)}catch(C){Ve("WebGLState:",C)}}function kt(){try{s.compressedTexSubImage2D(...arguments)}catch(C){Ve("WebGLState:",C)}}function De(){try{s.compressedTexSubImage3D(...arguments)}catch(C){Ve("WebGLState:",C)}}function Ie(){try{s.texStorage2D(...arguments)}catch(C){Ve("WebGLState:",C)}}function R(){try{s.texStorage3D(...arguments)}catch(C){Ve("WebGLState:",C)}}function M(){try{s.texImage2D(...arguments)}catch(C){Ve("WebGLState:",C)}}function z(){try{s.texImage3D(...arguments)}catch(C){Ve("WebGLState:",C)}}function oe(C){return h[C]!==void 0?h[C]:s.getParameter(C)}function te(C,ee){h[C]!==ee&&(s.pixelStorei(C,ee),h[C]=ee)}function fe(C){J.equals(C)===!1&&(s.scissor(C.x,C.y,C.z,C.w),J.copy(C))}function ve(C){ce.equals(C)===!1&&(s.viewport(C.x,C.y,C.z,C.w),ce.copy(C))}function Z(C,ee){let j=c.get(ee);j===void 0&&(j=new WeakMap,c.set(ee,j));let ge=j.get(C);ge===void 0&&(ge=s.getUniformBlockIndex(ee,C.name),s.uniformBlockBinding(ee,ge,ge),j.set(C,ge))}function W(C,ee,j){const he=c.get(ee).get(C);l[he]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,he,j),l[he]=j)}function me(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},ie=null,ae={},d={},l={},f=new WeakMap,g=[],x=null,p=!1,m=null,y=null,A=null,S=null,T=null,E=null,_=null,b=new Ee(0,0,0),P=0,w=!1,N=null,U=null,V=null,I=null,G=null,J.set(0,0,s.canvas.width,s.canvas.height),ce.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:de,disable:ze,bindFramebuffer:bt,drawBuffers:re,useProgram:Ye,setBlending:Lt,setMaterial:Nt,setFlipSided:ni,setCullFace:Et,setLineWidth:xi,setPolygonOffset:Dt,setScissorTest:jt,activeTexture:li,bindTexture:ut,unbindTexture:D,compressedTexImage2D:Wt,compressedTexImage3D:mt,texImage2D:M,texImage3D:z,pixelStorei:te,getParameter:oe,updateUBOMapping:Z,uniformBlockBinding:W,texStorage2D:Ie,texStorage3D:R,texSubImage2D:Tt,texSubImage3D:_e,compressedTexSubImage2D:kt,compressedTexSubImage3D:De,scissor:fe,viewport:ve,reset:me}}function SM(s,e,t,i,n,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,u=new WeakMap,h=new Set;let d;const f=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return p?new OffscreenCanvas(R,M):ar("canvas")}function y(R,M,z){let oe=1;const te=Ie(R);if((te.width>z||te.height>z)&&(oe=z/Math.max(te.width,te.height)),oe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const fe=Math.floor(oe*te.width),ve=Math.floor(oe*te.height);d===void 0&&(d=m(fe,ve));const Z=M?m(fe,ve):d;return Z.width=fe,Z.height=ve,Z.getContext("2d").drawImage(R,0,0,fe,ve),Ne("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+fe+"x"+ve+")."),Z}else return"data"in R&&Ne("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function A(R){return R.generateMipmaps}function S(R){s.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(R,M,z,oe,te,fe=!1){if(R!==null){if(s[R]!==void 0)return s[R];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ve;oe&&(ve=e.get("EXT_texture_norm16"),ve||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===s.RED&&(z===s.FLOAT&&(Z=s.R32F),z===s.HALF_FLOAT&&(Z=s.R16F),z===s.UNSIGNED_BYTE&&(Z=s.R8),z===s.UNSIGNED_SHORT&&ve&&(Z=ve.R16_EXT),z===s.SHORT&&ve&&(Z=ve.R16_SNORM_EXT)),M===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.R8UI),z===s.UNSIGNED_SHORT&&(Z=s.R16UI),z===s.UNSIGNED_INT&&(Z=s.R32UI),z===s.BYTE&&(Z=s.R8I),z===s.SHORT&&(Z=s.R16I),z===s.INT&&(Z=s.R32I)),M===s.RG&&(z===s.FLOAT&&(Z=s.RG32F),z===s.HALF_FLOAT&&(Z=s.RG16F),z===s.UNSIGNED_BYTE&&(Z=s.RG8),z===s.UNSIGNED_SHORT&&ve&&(Z=ve.RG16_EXT),z===s.SHORT&&ve&&(Z=ve.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RG8UI),z===s.UNSIGNED_SHORT&&(Z=s.RG16UI),z===s.UNSIGNED_INT&&(Z=s.RG32UI),z===s.BYTE&&(Z=s.RG8I),z===s.SHORT&&(Z=s.RG16I),z===s.INT&&(Z=s.RG32I)),M===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),z===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),z===s.UNSIGNED_INT&&(Z=s.RGB32UI),z===s.BYTE&&(Z=s.RGB8I),z===s.SHORT&&(Z=s.RGB16I),z===s.INT&&(Z=s.RGB32I)),M===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),z===s.UNSIGNED_INT&&(Z=s.RGBA32UI),z===s.BYTE&&(Z=s.RGBA8I),z===s.SHORT&&(Z=s.RGBA16I),z===s.INT&&(Z=s.RGBA32I)),M===s.RGB&&(z===s.UNSIGNED_SHORT&&ve&&(Z=ve.RGB16_EXT),z===s.SHORT&&ve&&(Z=ve.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),M===s.RGBA){const W=fe?fo:st.getTransfer(te);z===s.FLOAT&&(Z=s.RGBA32F),z===s.HALF_FLOAT&&(Z=s.RGBA16F),z===s.UNSIGNED_BYTE&&(Z=W===xt?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&ve&&(Z=ve.RGBA16_EXT),z===s.SHORT&&ve&&(Z=ve.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(R,M){let z;return R?M===null||M===xn||M===aa?z=s.DEPTH24_STENCIL8:M===Bi?z=s.DEPTH32F_STENCIL8:M===tr&&(z=s.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===xn||M===aa?z=s.DEPTH_COMPONENT24:M===Bi?z=s.DEPTH_COMPONENT32F:M===tr&&(z=s.DEPTH_COMPONENT16),z}function b(R,M){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==ei&&R.minFilter!==oi?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function P(R){const M=new WeakRef(R);i.get(R).__ref=M,g.add(M),x.register(R,M,M)}function w(R){const M=i.get(R).__ref;M!==void 0&&(g.delete(M),x.unregister(M))}function N(R){V(R.target)}function U(R){I(R.target)}function V(R){R.removeEventListener("dispose",N),w(R),q(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function I(R){R.removeEventListener("dispose",U),w(R),Q(R)}function G(){for(const R of g){const M=R.deref();M!==void 0&&(M.isRenderTarget===!0?I(M):V(M))}g.clear(),h.clear()}function q(R){const M=i.get(R);if(M.__webglInit===void 0)return;const z=R.source,oe=f.get(z);if(oe){const te=oe[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&H(R),Object.keys(oe).length===0&&f.delete(z)}i.remove(R)}function H(R){const M=i.get(R);s.deleteTexture(M.__webglTexture);const z=R.source,oe=f.get(z);delete oe[M.__cacheKey],r.memory.textures--}function Q(R){const M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();const z=R.depthTexture;if(z&&z.renderTarget===R&&V(z),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let fe=0;fe<M.__webglFramebuffer[te].length;fe++)s.deleteFramebuffer(M.__webglFramebuffer[te][fe]);else s.deleteFramebuffer(M.__webglFramebuffer[te]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)s.deleteFramebuffer(M.__webglFramebuffer[te]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let te=0;te<M.__webglColorRenderbuffer.length;te++)M.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[te]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const oe=R.textures;for(let te=0,fe=oe.length;te<fe;te++){const ve=i.get(oe[te]);ve.__webglTexture&&(s.deleteTexture(ve.__webglTexture),r.memory.textures--),i.remove(oe[te])}i.remove(R)}let $=0;function ie(){$=0}function ae(){return $}function Ae(R){$=R}function Fe(){const R=$;return R>=n.maxTextures&&Ne("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),$+=1,R}function J(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function ce(R,M){const z=i.get(R);if(R.isVideoTexture&&kt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const oe=R.image;if(oe===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Nt(z,R,M);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+M)}function Me(R,M){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Nt(z,R,M);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+M)}function Pe(R,M){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Nt(z,R,M);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+M)}function de(R,M){const z=i.get(R);if(R.version>0&&z.__version!==R.version){ni(z,R,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+M)}const ze={[ns]:s.REPEAT,[_n]:s.CLAMP_TO_EDGE,[lo]:s.MIRRORED_REPEAT},bt={[ei]:s.NEAREST,[Bd]:s.NEAREST_MIPMAP_NEAREST,[Ga]:s.NEAREST_MIPMAP_LINEAR,[oi]:s.LINEAR,[eo]:s.LINEAR_MIPMAP_NEAREST,[Zi]:s.LINEAR_MIPMAP_LINEAR},re={[Jp]:s.NEVER,[jd]:s.ALWAYS,[Qp]:s.LESS,[Yd]:s.LEQUAL,[em]:s.EQUAL,[$d]:s.GEQUAL,[tm]:s.GREATER,[im]:s.NOTEQUAL};function Ye(R,M){if(M.type===Bi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===oi||M.magFilter===eo||M.magFilter===Ga||M.magFilter===Zi||M.minFilter===oi||M.minFilter===eo||M.minFilter===Ga||M.minFilter===Zi)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ze[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ze[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ze[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,bt[M.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,bt[M.minFilter]),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,re[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ei||M.minFilter!==Ga&&M.minFilter!==Zi||M.type===Bi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function lt(R,M){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",N),P(M));const oe=M.source;let te=f.get(oe);te===void 0&&(te={},f.set(oe,te));const fe=J(M);if(fe!==R.__cacheKey){te[fe]===void 0&&(te[fe]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,z=!0),te[fe].usedTimes++;const ve=te[R.__cacheKey];ve!==void 0&&(te[R.__cacheKey].usedTimes--,ve.usedTimes===0&&H(M)),R.__cacheKey=fe,R.__webglTexture=te[fe].texture}return z}function Xe(R,M,z){return Math.floor(Math.floor(R/z)/M)}function Lt(R,M,z,oe){const fe=R.updateRanges;if(fe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,z,oe,M.data);else{fe.sort((C,ee)=>C.start-ee.start);let ve=0;for(let C=1;C<fe.length;C++){const ee=fe[ve],j=fe[C],ge=ee.start+ee.count,he=Xe(j.start,M.width,4),se=Xe(ee.start,M.width,4);j.start<=ge+1&&he===se&&Xe(j.start+j.count-1,M.width,4)===he?ee.count=Math.max(ee.count,j.start+j.count-ee.start):(++ve,fe[ve]=j)}fe.length=ve+1;const Z=t.getParameter(s.UNPACK_ROW_LENGTH),W=t.getParameter(s.UNPACK_SKIP_PIXELS),me=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let C=0,ee=fe.length;C<ee;C++){const j=fe[C],ge=Math.floor(j.start/4),he=Math.ceil(j.count/4),se=ge%M.width,Ce=Math.floor(ge/M.width),qe=he,ne=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,se),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(s.TEXTURE_2D,0,se,Ce,qe,ne,z,oe,M.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Z),t.pixelStorei(s.UNPACK_SKIP_PIXELS,W),t.pixelStorei(s.UNPACK_SKIP_ROWS,me)}}function Nt(R,M,z){let oe=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(oe=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(oe=s.TEXTURE_3D);const te=lt(R,M),fe=M.source;t.bindTexture(oe,R.__webglTexture,s.TEXTURE0+z);const ve=i.get(fe);if(fe.version!==ve.__version||te===!0){if(t.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const ne=st.getPrimaries(st.workingColorSpace),Le=M.colorSpace===Un?null:st.getPrimaries(M.colorSpace),Oe=M.colorSpace===Un||ne===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let W=y(M.image,!1,n.maxTextureSize);W=De(M,W);const me=a.convert(M.format,M.colorSpace),C=a.convert(M.type);let ee=E(M.internalFormat,me,C,M.normalized,M.colorSpace,M.isVideoTexture);Ye(oe,M);let j;const ge=M.mipmaps,he=M.isVideoTexture!==!0,se=ve.__version===void 0||te===!0,Ce=fe.dataReady,qe=b(M,W);if(M.isDepthTexture)ee=_(M.format===Qn,M.type),se&&(he?t.texStorage2D(s.TEXTURE_2D,1,ee,W.width,W.height):t.texImage2D(s.TEXTURE_2D,0,ee,W.width,W.height,0,me,C,null));else if(M.isDataTexture)if(ge.length>0){he&&se&&t.texStorage2D(s.TEXTURE_2D,qe,ee,ge[0].width,ge[0].height);for(let ne=0,Le=ge.length;ne<Le;ne++)j=ge[ne],he?Ce&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,j.width,j.height,me,C,j.data):t.texImage2D(s.TEXTURE_2D,ne,ee,j.width,j.height,0,me,C,j.data);M.generateMipmaps=!1}else he?(se&&t.texStorage2D(s.TEXTURE_2D,qe,ee,W.width,W.height),Ce&&Lt(M,W,me,C)):t.texImage2D(s.TEXTURE_2D,0,ee,W.width,W.height,0,me,C,W.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){he&&se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,qe,ee,ge[0].width,ge[0].height,W.depth);for(let ne=0,Le=ge.length;ne<Le;ne++)if(j=ge[ne],M.format!==Ji)if(me!==null)if(he){if(Ce)if(M.layerUpdates.size>0){const Oe=Mh(j.width,j.height,M.format,M.type);for(const ue of M.layerUpdates){const je=j.data.subarray(ue*Oe/j.data.BYTES_PER_ELEMENT,(ue+1)*Oe/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,ue,j.width,j.height,1,me,je)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,j.width,j.height,W.depth,me,j.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ne,ee,j.width,j.height,W.depth,0,j.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Ce&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,j.width,j.height,W.depth,me,C,j.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ne,ee,j.width,j.height,W.depth,0,me,C,j.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{he&&se&&t.texStorage2D(s.TEXTURE_2D,qe,ee,ge[0].width,ge[0].height);for(let ne=0,Le=ge.length;ne<Le;ne++)j=ge[ne],M.format!==Ji?me!==null?he?Ce&&t.compressedTexSubImage2D(s.TEXTURE_2D,ne,0,0,j.width,j.height,me,j.data):t.compressedTexImage2D(s.TEXTURE_2D,ne,ee,j.width,j.height,0,j.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Ce&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,j.width,j.height,me,C,j.data):t.texImage2D(s.TEXTURE_2D,ne,ee,j.width,j.height,0,me,C,j.data)}else if(M.isDataArrayTexture)if(he){if(se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,qe,ee,W.width,W.height,W.depth),Ce)if(M.layerUpdates.size>0){const ne=Mh(W.width,W.height,M.format,M.type);for(const Le of M.layerUpdates){const Oe=W.data.subarray(Le*ne/W.data.BYTES_PER_ELEMENT,(Le+1)*ne/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Le,W.width,W.height,1,me,C,Oe)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,me,C,W.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ee,W.width,W.height,W.depth,0,me,C,W.data);else if(M.isData3DTexture)he?(se&&t.texStorage3D(s.TEXTURE_3D,qe,ee,W.width,W.height,W.depth),Ce&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,me,C,W.data)):t.texImage3D(s.TEXTURE_3D,0,ee,W.width,W.height,W.depth,0,me,C,W.data);else if(M.isFramebufferTexture){if(se)if(he)t.texStorage2D(s.TEXTURE_2D,qe,ee,W.width,W.height);else{let ne=W.width,Le=W.height;for(let Oe=0;Oe<qe;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,ee,ne,Le,0,me,C,null),ne>>=1,Le>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){const ne=s.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),W.parentNode!==ne){ne.appendChild(W),h.add(M),ne.onpaint=Le=>{const Oe=Le.changedElements;for(const ue of h)Oe.includes(ue.image)&&(ue.needsUpdate=!0)},ne.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,W);else{const Oe=s.RGBA,ue=s.RGBA,je=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Oe,ue,je,W)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ge.length>0){if(he&&se){const ne=Ie(ge[0]);t.texStorage2D(s.TEXTURE_2D,qe,ee,ne.width,ne.height)}for(let ne=0,Le=ge.length;ne<Le;ne++)j=ge[ne],he?Ce&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,me,C,j):t.texImage2D(s.TEXTURE_2D,ne,ee,me,C,j);M.generateMipmaps=!1}else if(he){if(se){const ne=Ie(W);t.texStorage2D(s.TEXTURE_2D,qe,ee,ne.width,ne.height)}Ce&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,C,W)}else t.texImage2D(s.TEXTURE_2D,0,ee,me,C,W);A(M)&&M.mipmapsAutoUpdate===!0&&S(oe),ve.__version=fe.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ni(R,M,z){if(M.image.length!==6)return;const oe=lt(R,M),te=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);const fe=i.get(te);if(te.version!==fe.__version||oe===!0){t.activeTexture(s.TEXTURE0+z);const ve=st.getPrimaries(st.workingColorSpace),Z=M.colorSpace===Un?null:st.getPrimaries(M.colorSpace),W=M.colorSpace===Un||ve===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);const me=M.isCompressedTexture||M.image[0].isCompressedTexture,C=M.image[0]&&M.image[0].isDataTexture,ee=[];for(let ue=0;ue<6;ue++)!me&&!C?ee[ue]=y(M.image[ue],!0,n.maxCubemapSize):ee[ue]=C?M.image[ue].image:M.image[ue],ee[ue]=De(M,ee[ue]);const j=ee[0],ge=a.convert(M.format,M.colorSpace),he=a.convert(M.type);let se=E(M.internalFormat,ge,he,M.normalized,M.colorSpace);const Ce=M.isVideoTexture!==!0,qe=fe.__version===void 0||oe===!0,ne=te.dataReady;let Le=b(M,j);Ye(s.TEXTURE_CUBE_MAP,M);let Oe;if(M.isDepthTexture){if(se=_(M.format===Qn,M.type),qe)if(Ce)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,se,j.width,j.height);else for(let ue=0;ue<6;ue++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,se,j.width,j.height,0,ge,he,null)}else if(me){Ce&&qe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,se,j.width,j.height);for(let ue=0;ue<6;ue++){Oe=ee[ue].mipmaps;for(let je=0;je<Oe.length;je++){const Ct=Oe[je];M.format!==Ji?ge!==null?Ce?ne&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,je,0,0,Ct.width,Ct.height,ge,Ct.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,je,se,Ct.width,Ct.height,0,Ct.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,je,0,0,Ct.width,Ct.height,ge,he,Ct.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,je,se,Ct.width,Ct.height,0,ge,he,Ct.data)}}}else{if(Oe=M.mipmaps,Ce&&qe){Oe.length>0&&Le++;const ue=Ie(ee[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,se,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(C){Ce?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ee[ue].width,ee[ue].height,ge,he,ee[ue].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,se,ee[ue].width,ee[ue].height,0,ge,he,ee[ue].data);for(let je=0;je<Oe.length;je++){const fi=Oe[je].image[ue].image;Ce?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,je+1,0,0,fi.width,fi.height,ge,he,fi.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,je+1,se,fi.width,fi.height,0,ge,he,fi.data)}}else{Ce?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ge,he,ee[ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,se,ge,he,ee[ue]);for(let je=0;je<Oe.length;je++){const Ct=Oe[je];Ce?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,je+1,0,0,ge,he,Ct.image[ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,je+1,se,ge,he,Ct.image[ue])}}}A(M)&&M.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),fe.__version=te.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Et(R,M,z,oe,te,fe){const ve=a.convert(z.format,z.colorSpace),Z=a.convert(z.type),W=E(z.internalFormat,ve,Z,z.normalized,z.colorSpace),me=i.get(M),C=i.get(z);if(C.__renderTarget=M,!me.__hasExternalTextures){const ee=Math.max(1,M.width>>fe),j=Math.max(1,M.height>>fe);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,fe,W,ee,j,M.depth,0,ve,Z,null):t.texImage2D(te,fe,W,ee,j,0,ve,Z,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),_e(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,te,C.__webglTexture,0,Tt(M)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,oe,te,C.__webglTexture,fe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function xi(R,M,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer){const oe=M.depthTexture,te=oe&&oe.isDepthTexture?oe.type:null,fe=_(M.stencilBuffer,te),ve=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;_e(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Tt(M),fe,M.width,M.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt(M),fe,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,fe,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,R)}else{const oe=M.textures;for(let te=0;te<oe.length;te++){const fe=oe[te],ve=a.convert(fe.format,fe.colorSpace),Z=a.convert(fe.type),W=E(fe.internalFormat,ve,Z,fe.normalized,fe.colorSpace);_e(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Tt(M),W,M.width,M.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt(M),W,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,W,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Dt(R,M,z){const oe=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=i.get(M.depthTexture);te.__renderTarget=M;const fe=oe?M.depthTexture.image[0]:M.depthTexture.image;(!te.__webglTexture||fe.width!==M.width||fe.height!==M.height)&&(fe.width=M.width,fe.height=M.height,M.depthTexture.needsUpdate=!0),oe?de(M.depthTexture,0):ce(M.depthTexture,0);const ve=te.__webglTexture,Z=Tt(M),W=oe?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,me=M.depthTexture.format===Qn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===ss)_e(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,W,ve,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,me,W,ve,0);else if(M.depthTexture.format===Qn)_e(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,W,ve,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,me,W,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(R){const M=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const oe=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),oe){const te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,oe.removeEventListener("dispose",te)};oe.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=oe}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let oe=0;oe<6;oe++)Dt(M.__webglFramebuffer[oe],R,oe);else R.texture.mipmaps.length>0?Dt(M.__webglFramebuffer[0],R,0):Dt(M.__webglFramebuffer,R,0);else if(z){M.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[oe]),M.__webglDepthbuffer[oe]===void 0)M.__webglDepthbuffer[oe]=s.createRenderbuffer(),xi(M.__webglDepthbuffer[oe],R,!1);else{const te=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer[oe];s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,fe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),xi(M.__webglDepthbuffer,R,!1);else{const te=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,fe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function li(R,M,z){const oe=i.get(R);M!==void 0&&Et(oe.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&jt(R)}function ut(R){const M=R.texture,z=i.get(R),oe=i.get(M);R.addEventListener("dispose",U),P(R);const te=R.textures,fe=R.isWebGLCubeRenderTarget===!0,ve=te.length>1;if(ve||(oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture()),oe.__version=M.version,r.memory.textures++),fe){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let W=0;W<M.mipmaps.length;W++)z.__webglFramebuffer[Z][W]=s.createFramebuffer()}else z.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(M.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)z.__webglFramebuffer[Z]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(ve)for(let Z=0,W=te.length;Z<W;Z++){const me=i.get(te[Z]);me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture(),r.memory.textures++)}if(R.samples>0&&_e(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<te.length;Z++){const W=te[Z];z.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);const me=a.convert(W.format,W.colorSpace),C=a.convert(W.type),ee=E(W.internalFormat,me,C,W.normalized,W.colorSpace,R.isXRRenderTarget===!0),j=Tt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,ee,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),xi(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(fe){t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture),Ye(s.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let W=0;W<M.mipmaps.length;W++)Et(z.__webglFramebuffer[Z][W],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,W);else Et(z.__webglFramebuffer[Z],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);A(M)?S(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let Z=0,W=te.length;Z<W;Z++){const me=te[Z],C=i.get(me);let ee=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ee,C.__webglTexture),Ye(ee,me),Et(z.__webglFramebuffer,R,me,s.COLOR_ATTACHMENT0+Z,ee,0),A(me)&&S(ee)}t.unbindTexture()}else{let Z=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Z,oe.__webglTexture),Ye(Z,M),M.mipmaps.length>0)for(let W=0;W<M.mipmaps.length;W++)Et(z.__webglFramebuffer[W],R,M,s.COLOR_ATTACHMENT0,Z,W);else Et(z.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,Z,0);A(M)?S(Z):M.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&jt(R)}function D(R){const M=R.textures;for(let z=0,oe=M.length;z<oe;z++){const te=M[z];if(A(te)&&te.mipmapsAutoUpdate===!0){const fe=T(R),ve=i.get(te).__webglTexture;t.bindTexture(fe,ve),S(fe),t.unbindTexture()}}}const Wt=[];function mt(R){if(R.samples>0){if(_e(R)===!1){const M=R.textures,z=R.width,oe=R.height;let te=s.COLOR_BUFFER_BIT;const fe=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=i.get(R),Z=M.length>1;if(Z)for(let me=0;me<M.length;me++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let me=0;me<M.length;me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const C=i.get(M[me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,C,0)}s.blitFramebuffer(0,0,z,oe,0,0,z,oe,te,s.NEAREST),l===!0&&(Wt.length=0,Wt.push(s.COLOR_ATTACHMENT0+me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Wt.push(fe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let me=0;me<M.length;me++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const C=i.get(M[me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,C,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const M=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Tt(R){return Math.min(n.maxSamples,R.samples)}function _e(R){const M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function kt(R){const M=r.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function De(R,M){const z=R.colorSpace,oe=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Pi&&z!==Un&&(st.getTransfer(z)===xt?(oe!==Ji||te!==Ci)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",z)),M}function Ie(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=ie,this.getTextureUnits=ae,this.setTextureUnits=Ae,this.setTexture2D=ce,this.setTexture2DArray=Me,this.setTexture3D=Pe,this.setTextureCube=de,this.rebindTextures=li,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=_e,this.dispose=G}function bM(s,e){function t(i,n=Un){let a;const r=st.getTransfer(n);if(i===Ci)return s.UNSIGNED_BYTE;if(i===Lc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Nc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Hd)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Wd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vd)return s.BYTE;if(i===Gd)return s.SHORT;if(i===tr)return s.UNSIGNED_SHORT;if(i===Pc)return s.INT;if(i===xn)return s.UNSIGNED_INT;if(i===Bi)return s.FLOAT;if(i===Mn)return s.HALF_FLOAT;if(i===Xd)return s.ALPHA;if(i===qd)return s.RGB;if(i===Ji)return s.RGBA;if(i===ss)return s.DEPTH_COMPONENT;if(i===Qn)return s.DEPTH_STENCIL;if(i===Dc)return s.RED;if(i===Uc)return s.RED_INTEGER;if(i===bs)return s.RG;if(i===Fc)return s.RG_INTEGER;if(i===Oc)return s.RGBA_INTEGER;if(i===to||i===io||i===no||i===so)if(r===xt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===to)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===io)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===no)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===so)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===to)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===io)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===no)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===so)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gl||i===Hl||i===Wl||i===Xl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Gl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ql||i===Kl||i===Yl||i===$l||i===jl||i===co||i===Zl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ql||i===Kl)return r===xt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Yl)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===$l)return a.COMPRESSED_R11_EAC;if(i===jl)return a.COMPRESSED_SIGNED_R11_EAC;if(i===co)return a.COMPRESSED_RG11_EAC;if(i===Zl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jl||i===Ql||i===ec||i===tc||i===ic||i===nc||i===sc||i===ac||i===rc||i===oc||i===lc||i===cc||i===uc||i===hc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Jl)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ql)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ec)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tc)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ic)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nc)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sc)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ac)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rc)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oc)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lc)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cc)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uc)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hc)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dc||i===fc||i===pc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===dc)return r===xt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mc||i===gc||i===uo||i===_c)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===mc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===gc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_c)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===aa?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const EM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TM=`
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

}`;class AM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ff(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new tn({vertexShader:EM,fragmentShader:TM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new da(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wM extends as{constructor(e,t){super();const i=this;let n=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",p=new AM,m={},y=t.getContextAttributes();let A=null,S=null;const T=[],E=[],_=new Ge;let b=null,P=null;const w=new Ti;w.viewport=new rt;const N=new Ti;N.viewport=new rt;const U=[w,N],V=new wg;let I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ce=T[J];return ce===void 0&&(ce=new Qo,T[J]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(J){let ce=T[J];return ce===void 0&&(ce=new Qo,T[J]=ce),ce.getGripSpace()},this.getHand=function(J){let ce=T[J];return ce===void 0&&(ce=new Qo,T[J]=ce),ce.getHandSpace()};function q(J){const ce=E.indexOf(J.inputSource);if(ce===-1)return;const Me=T[ce];Me!==void 0&&(Me.update(J.inputSource,J.frame,c||r),Me.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){n.removeEventListener("select",q),n.removeEventListener("selectstart",q),n.removeEventListener("selectend",q),n.removeEventListener("squeeze",q),n.removeEventListener("squeezestart",q),n.removeEventListener("squeezeend",q),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",Q);for(let J=0;J<T.length;J++){const ce=E[J];ce!==null&&(E[J]=null,T[J].disconnect(ce))}I=null,G=null,p.reset();for(const J in m)delete m[J];if(e.setRenderTarget(A),f=null,d=null,h=null,n=null,S=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),P!==null){const J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(n,t)),h},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(A=e.getRenderTarget(),n.addEventListener("select",q),n.addEventListener("selectstart",q),n.addEventListener("selectend",q),n.addEventListener("squeeze",q),n.addEventListener("squeezestart",q),n.addEventListener("squeezeend",q),n.addEventListener("end",H),n.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Pe=null,de=null;y.depth&&(de=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=y.stencil?Qn:ss,Pe=y.stencil?aa:xn);const ze={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:a};h=this.getBinding(),d=h.createProjectionLayer(ze),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new vn(d.textureWidth,d.textureHeight,{format:Ji,type:Ci,depthTexture:new oa(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(n,t,Me),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new vn(f.framebufferWidth,f.framebufferHeight,{format:Ji,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(o),Fe.setContext(n),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(J){for(let ce=0;ce<J.removed.length;ce++){const Me=J.removed[ce],Pe=E.indexOf(Me);Pe>=0&&(E[Pe]=null,T[Pe].disconnect(Me))}for(let ce=0;ce<J.added.length;ce++){const Me=J.added[ce];let Pe=E.indexOf(Me);if(Pe===-1){for(let ze=0;ze<T.length;ze++)if(ze>=E.length){E.push(Me),Pe=ze;break}else if(E[ze]===null){E[ze]=Me,Pe=ze;break}if(Pe===-1)break}const de=T[Pe];de&&de.connect(Me)}}function $(J,ce){ce===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ce.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let ce=J.near,Me=J.far;p.texture!==null&&(p.depthNear>0&&(ce=p.depthNear),p.depthFar>0&&(Me=p.depthFar)),V.near=N.near=w.near=ce,V.far=N.far=w.far=Me,(I!==V.near||G!==V.far)&&(n.updateRenderState({depthNear:V.near,depthFar:V.far}),I=V.near,G=V.far),V.layers.mask=J.layers.mask|6,w.layers.mask=V.layers.mask&-5,N.layers.mask=V.layers.mask&-3;const Pe=J.parent,de=V.cameras;$(V,Pe);for(let ze=0;ze<de.length;ze++)$(de[ze],Pe);V.projectionMatrix.copy(w.projectionMatrix),V.projectionMatrixInverse.copy(w.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),ie(J,V,Pe)};function ie(J,ce,Me){Me===null?J.matrix.copy(ce.matrixWorld):(J.matrix.copy(Me.matrixWorld),J.matrix.invert(),J.matrix.multiply(ce.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ce.projectionMatrix),J.projectionMatrixInverse.copy(ce.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ra*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(J){return m[J]};let ae=null;function Ae(J,ce){if(u=ce.getViewerPose(c||r),g=ce,u!==null){const Me=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Pe=!1;Me.length!==V.cameras.length&&(V.cameras.length=0,Pe=!0);for(let re=0;re<Me.length;re++){const Ye=Me[re];let lt=null;if(f!==null)lt=f.getViewport(Ye);else{const Lt=h.getViewSubImage(d,Ye);lt=Lt.viewport,re===0&&(e.setRenderTargetTextures(S,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(S))}let Xe=U[re];Xe===void 0&&(Xe=new Ti,Xe.layers.enable(re),Xe.viewport=new rt,U[re]=Xe),Xe.matrix.fromArray(Ye.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Ye.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(lt.x,lt.y,lt.width,lt.height),re===0&&(V.matrix.copy(Xe.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Pe===!0&&V.cameras.push(Xe)}const de=n.enabledFeatures;if(de&&de.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const re=h.getDepthInformation(Me[0]);re&&re.isValid&&re.texture&&p.init(re,n.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let re=0;re<Me.length;re++){const Ye=Me[re].camera;if(Ye){let lt=m[Ye];lt||(lt=new ff,m[Ye]=lt);const Xe=h.getCameraImage(Ye);lt.sourceTexture=Xe}}}}for(let Me=0;Me<T.length;Me++){const Pe=E[Me],de=T[Me];Pe!==null&&de!==void 0&&de.update(Pe,ce,c||r)}ae&&ae(J,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),g=null}const Fe=new yf;Fe.setAnimationLoop(Ae),this.setAnimationLoop=function(J){ae=J},this.dispose=function(){}}}const RM=new We,If=new He;If.set(-1,0,0,0,1,0,0,0,1);function kM(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,pf(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,y,A,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(p,m):m.isMeshLambertMaterial?(a(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(p,m),h(p,m)):m.isMeshPhongMaterial?(a(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,S)):m.isMeshMatcapMaterial?(a(p,m),g(p,m)):m.isMeshDepthMaterial?a(p,m):m.isMeshDistanceMaterial?(a(p,m),x(p,m)):m.isMeshNormalMaterial?a(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,A):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===vi&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===vi&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=e.get(m),A=y.envMap,S=y.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(RM.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(If),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=A*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===vi&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function CM(s,e,t,i){let n={},a={};function r(y,A){const S=A.program;i.uniformBlockBinding(y,S,n[y.id])}function o(y,A){let S=n[y.id];S===void 0&&(g(y),S=l(y),n[y.id]=S,y.addEventListener("dispose",p));const T=A.program;i.updateUBOMapping(y,T);const E=e.render.frame;a[y.id]!==E&&(c(y),a[y.id]=E)}function l(y){const A=s.createBuffer(),S=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,A),s.bufferData(s.UNIFORM_BUFFER,S,T),s.bindBuffer(s.UNIFORM_BUFFER,null),A}function c(y){const A=n[y.id],S=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let E=0,_=S.length;E<_;E++){const b=S[E];if(Array.isArray(b))for(let P=0,w=b.length;P<w;P++)u(b[P],E,P,T);else u(b,E,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,A,S,T){if(d(y,A,S,T)===!0){const E=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let P=0;P<_.length;P++){const w=_[P],N=x(w,!0);h(w,y.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,y.__data)}}function h(y,A,S){typeof y=="number"||typeof y=="boolean"?A[S]=y:y.isMatrix3?(A[S]=y.elements[0],A[S+1]=y.elements[1],A[S+2]=y.elements[2],A[S+3]=0,A[S+4]=y.elements[3],A[S+5]=y.elements[4],A[S+6]=y.elements[5],A[S+7]=0,A[S+8]=y.elements[6],A[S+9]=y.elements[7],A[S+10]=y.elements[8],A[S+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-S),S):y.toArray(A,S)}function d(y,A,S,T){const E=y.value,_=A+"_"+S;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);const b=T[_];let P=!1;for(let w=0;w<E.length;w++)f(E[w],b,w)===!0&&(P=!0);return P}return f(E,T,_)}function f(y,A,S){if(A[S]===void 0)return typeof y=="number"||typeof y=="boolean"?A[S]=y:ArrayBuffer.isView(y)?A[S]=y.slice():A[S]=y.clone(),!0;{const T=A[S];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return A[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){const A=y.uniforms;let S=0;const T=16;for(let _=0,b=A.length;_<b;_++){const P=Array.isArray(A[_])?A[_]:[A[_]];for(let w=0,N=P.length;w<N;w++){const U=P[w],V=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(A[_])||Array.isArray(U.value);let G=S;for(let H=0,Q=V.length;H<Q;H++){const $=V[H],ie=x($,I),ae=S%T,Ae=ae%ie.boundary,Fe=ae+Ae;S+=Ae,Fe!==0&&T-Fe<ie.storage&&(S+=T-Fe),H===0&&(G=S),S+=ie.storage}const q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((S-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}const E=S%T;return E>0&&(S+=T-E),y.__size=S,y.__cache={},this}function x(y,A){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(y){const A=y.target;A.removeEventListener("dispose",p),s.deleteBuffer(n[A.id]),delete n[A.id],delete a[A.id]}function m(){for(const y in n)s.deleteBuffer(n[y]);n={},a={}}return{bind:r,update:o,dispose:m}}const IM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let un=null;function PM(){return un===null&&(un=new Kc(IM,16,16,bs,Mn),un.name="DFG_LUT",un.minFilter=oi,un.magFilter=oi,un.wrapS=_n,un.wrapT=_n,un.generateMipmaps=!1,un.needsUpdate=!0),un}class LM{constructor(e={}){const{canvas:t=am(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ci}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const x=f,p=new Set([Oc,Fc,Uc]),m=new Set([Ci,xn,tr,aa,Lc,Nc]),y=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let T=null,E=null;const _=[],b=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let N=!1,U=null,V=null,I=null,G=null;this._outputColorSpace=ri;let q=0,H=0,Q=null,$=-1,ie=null;const ae=new rt,Ae=new rt;let Fe=null;const J=new Ee(0);let ce=0,Me=t.width,Pe=t.height,de=1,ze=null,bt=null;const re=new rt(0,0,Me,Pe),Ye=new rt(0,0,Me,Pe);let lt=!1;const Xe=new or,Lt=new $c;let Nt=!1,ni=!1;const Et=new We,xi=new L,Dt=new rt,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let li=!1;function ut(){return Q===null?de:1}let D=i;function Wt(v,k){return t.getContext(v,k)}let mt,Tt,_e,kt,De,Ie,R,M,z,oe,te,fe,ve,Z,W,me,C,ee,j,ge,he,se,Ce;try{const v={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Cc}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",ue,!1),D===null){const k="webgl2";if(D=Wt(k,v),D===null)throw Wt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(v){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ve("WebGLRenderer: "+v.message),v}function qe(){mt=new Uv(D),mt.init(),he=new bM(D,mt),Tt=new Tv(D,mt,e,he),_e=new yM(D,mt),Tt.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),V=D.createFramebuffer(),I=D.createFramebuffer(),G=D.createFramebuffer(),kt=new zv(D),De=new oM,Ie=new SM(D,mt,_e,De,Tt,he,kt),R=new Dv(w),M=new Vg(D),se=new bv(D,M),z=new Fv(D,M,kt,se),oe=new Vv(D,z,M,se,kt),ee=new Bv(D,Tt,Ie),W=new Av(De),te=new rM(w,R,mt,Tt,se,W),fe=new kM(w,De),ve=new cM,Z=new mM(mt),C=new Sv(w,R,_e,oe,g,l),me=new MM(w,oe,Tt),Ce=new CM(D,kt,Tt,_e),j=new Ev(D,mt,kt),ge=new Ov(D,mt,kt),kt.programs=te.programs,w.capabilities=Tt,w.extensions=mt,w.properties=De,w.renderLists=ve,w.shadowMap=me,w.state=_e,w.info=kt}x!==Ci&&(P=new Hv(x,t.width,t.height,o,n,a));const ne=new wM(w,D);this.xr=ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const v=mt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=mt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(v){v!==void 0&&(de=v,this.setSize(Me,Pe,!1))},this.getSize=function(v){return v.set(Me,Pe)},this.setSize=function(v,k,K=!0){if(ne.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=v,Pe=k,t.width=Math.floor(v*de),t.height=Math.floor(k*de),K===!0&&(t.style.width=v+"px",t.style.height=k+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,v,k)},this.getDrawingBufferSize=function(v){return v.set(Me*de,Pe*de).floor()},this.setDrawingBufferSize=function(v,k,K){Me=v,Pe=k,de=K,t.width=Math.floor(v*K),t.height=Math.floor(k*K),this.setViewport(0,0,v,k)},this.setEffects=function(v){if(x===Ci){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let k=0;k<v.length;k++)if(v[k].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ae)},this.getViewport=function(v){return v.copy(re)},this.setViewport=function(v,k,K,O){v.isVector4?re.set(v.x,v.y,v.z,v.w):re.set(v,k,K,O),_e.viewport(ae.copy(re).multiplyScalar(ut()).round())},this.getScissor=function(v){return v.copy(Ye)},this.setScissor=function(v,k,K,O){v.isVector4?Ye.set(v.x,v.y,v.z,v.w):Ye.set(v,k,K,O),_e.scissor(Ae.copy(Ye).multiplyScalar(ut()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(v){_e.setScissorTest(lt=v)},this.setOpaqueSort=function(v){ze=v},this.setTransparentSort=function(v){bt=v},this.getClearColor=function(v){return v.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(v=!0,k=!0,K=!0){let O=0;if(v){let B=!1;if(Q!==null){const pe=Q.texture.format;B=p.has(pe)}if(B){const pe=Q.texture.type,le=m.has(pe),xe=C.getClearColor(),ye=C.getClearAlpha(),Re=xe.r,Be=xe.g,Ze=xe.b;le?(y[0]=Re,y[1]=Be,y[2]=Ze,y[3]=ye,D.clearBufferuiv(D.COLOR,0,y)):(A[0]=Re,A[1]=Be,A[2]=Ze,A[3]=ye,D.clearBufferiv(D.COLOR,0,A))}else O|=D.COLOR_BUFFER_BIT}k&&(O|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(O|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&D.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),U=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),C.dispose(),ve.dispose(),Z.dispose(),Ie.dispose(),De.dispose(),R.dispose(),oe.dispose(),z.dispose(),se.dispose(),Ce.dispose(),te.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",fr),ne.removeEventListener("sessionend",pr),En.stop()};function Le(v){v.preventDefault(),po("WebGLRenderer: Context Lost."),N=!0}function Oe(){po("WebGLRenderer: Context Restored."),N=!1;const v=kt.autoReset,k=me.enabled,K=me.autoUpdate,O=me.needsUpdate,B=me.type;qe(),kt.autoReset=v,me.enabled=k,me.autoUpdate=K,me.needsUpdate=O,me.type=B}function ue(v){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function je(v){const k=v.target;k.removeEventListener("dispose",je),Ct(k)}function Ct(v){fi(v),De.remove(v)}function fi(v){const k=De.get(v).programs;k!==void 0&&(k.forEach(function(K){te.releaseProgram(K)}),v.isShaderMaterial&&te.releaseShaderCache(v))}this.renderBufferDirect=function(v,k,K,O,B,pe){k===null&&(k=jt);const le=B.isMesh&&B.matrixWorld.determinantAffine()<0,xe=Uo(v,k,K,O,B);_e.setMaterial(O,le);let ye=K.index,Re=1;if(O.wireframe===!0){if(ye=z.getWireframeAttribute(K),ye===void 0)return;Re=2}const Be=K.drawRange,Ze=K.attributes.position;let Te=Be.start*Re,Ke=(Be.start+Be.count)*Re;pe!==null&&(Te=Math.max(Te,pe.start*Re),Ke=Math.min(Ke,(pe.start+pe.count)*Re)),ye!==null?(Te=Math.max(Te,0),Ke=Math.min(Ke,ye.count)):Ze!=null&&(Te=Math.max(Te,0),Ke=Math.min(Ke,Ze.count));const It=Ke-Te;if(It<0||It===1/0)return;se.setup(B,O,xe,K,ye);let gt,dt=j;if(ye!==null&&(gt=M.get(ye),dt=ge,dt.setIndex(gt)),B.isMesh)O.wireframe===!0?(_e.setLineWidth(O.wireframeLinewidth*ut()),dt.setMode(D.LINES)):dt.setMode(D.TRIANGLES);else if(B.isLine){let Ot=O.linewidth;Ot===void 0&&(Ot=1),_e.setLineWidth(Ot*ut()),B.isLineSegments?dt.setMode(D.LINES):B.isLineLoop?dt.setMode(D.LINE_LOOP):dt.setMode(D.LINE_STRIP)}else B.isPoints?dt.setMode(D.POINTS):B.isSprite&&dt.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))dt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ot=B._multiDrawStarts,ke=B._multiDrawCounts,Zt=B._multiDrawCount,Je=ye?M.get(ye).bytesPerElement:1,on=De.get(O).currentProgram.getUniforms();for(let Xt=0;Xt<Zt;Xt++)on.setValue(D,"_gl_DrawID",Xt),dt.render(Ot[Xt]/Je,ke[Xt])}else if(B.isInstancedMesh)dt.renderInstances(Te,It,B.count);else if(K.isInstancedBufferGeometry){const Ot=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ke=Math.min(K.instanceCount,Ot);dt.renderInstances(Te,It,ke)}else dt.render(Te,It)};function Es(v,k,K,O){U!==null&&v.isNodeMaterial&&U.setObject(O,v),Nt===!0&&W.setState(v,K,!1),v.transparent===!0&&v.side===$i&&v.forceSinglePass===!1?(v.side=vi,v.needsUpdate=!0,an(v,k,O),v.side=is,v.needsUpdate=!0,an(v,k,O),v.side=$i):an(v,k,O)}this.compile=function(v,k,K=null){K===null&&(K=v),U!==null&&U.renderStart(v,k,K),E=Z.get(K),E.init(k),b.push(E),K.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(E.pushLight(B),B.castShadow&&E.pushShadow(B))}),v!==K&&v.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(E.pushLight(B),B.castShadow&&E.pushShadow(B))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),ni=this.localClippingEnabled,Nt=W.init(this.clippingPlanes,ni),Nt===!0&&W.setGlobalState(this.clippingPlanes,k),U!==null&&me.render(E.state.shadowsArray,K,k);const O=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const pe=B.material;if(pe)if(Array.isArray(pe))for(let le=0;le<pe.length;le++){const xe=pe[le];Es(xe,K,k,B),O.add(xe)}else Es(pe,K,k,B),O.add(pe)}),E=b.pop(),U!==null&&U.renderEnd(),O},this.compileAsync=function(v,k,K=null){const O=this.compile(v,k,K);return new Promise(B=>{function pe(){if(O.forEach(function(le){const ye=De.get(le).currentProgram;(ye===void 0||ye.isReady())&&O.delete(le)}),O.size===0){B(v);return}setTimeout(pe,10)}mt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Gn=null;function Do(v){Gn&&Gn(v)}function fr(){En.stop()}function pr(){En.start()}const En=new yf;En.setAnimationLoop(Do),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(v){Gn=v,ne.setAnimationLoop(v),v===null?En.stop():En.start()},ne.addEventListener("sessionstart",fr),ne.addEventListener("sessionend",pr),this.render=function(v,k){if(k!==void 0&&k.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(v,k);const K=ne.enabled===!0&&ne.isPresenting===!0,O=P!==null&&(Q===null||K)&&P.begin(w,Q);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(k),k=ne.getCamera()),v.isScene===!0&&v.onBeforeRender(w,v,k,Q),E=Z.get(v,b.length),E.init(k),E.state.textureUnits=Ie.getTextureUnits(),b.push(E),Et.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Lt.setFromArrayCamera(k):Xe.setFromProjectionMatrix(Et,Qi,k.reversedDepth),ni=this.localClippingEnabled,Nt=W.init(this.clippingPlanes,ni),T=ve.get(v,_.length),T.init(),_.push(T),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){const le=w.xr.getDepthSensingMesh();le!==null&&va(le,k,-1/0,w.sortObjects)}va(v,k,0,w.sortObjects),T.finish(),U!==null&&U.updateLights(E.state.lightsArray),w.sortObjects===!0&&T.sort(ze,bt),li=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,li&&C.addToRenderList(T,v),this.info.autoReset===!0&&this.info.reset(),Nt===!0&&W.beginShadows();const B=E.state.shadowsArray;if(me.render(B,v,k),Nt===!0&&W.endShadows(),(O&&P.hasRenderPass())===!1){const le=T.opaque,xe=T.transmissive;if(E.setupLights(),k.isArrayCamera){const ye=k.cameras;if(xe.length>0)for(let Re=0,Be=ye.length;Re<Be;Re++){const Ze=ye[Re];xa(le,xe,v,Ze)}li&&C.render(v);for(let Re=0,Be=ye.length;Re<Be;Re++){const Ze=ye[Re];rs(T,v,Ze,Ze.viewport)}}else xe.length>0&&xa(le,xe,v,k),li&&C.render(v),rs(T,v,k)}Q!==null&&H===0&&(Ie.updateMultisampleRenderTarget(Q),Ie.updateRenderTargetMipmap(Q)),O&&P.end(w),v.isScene===!0&&v.onAfterRender(w,v,k),se.resetDefaultState(),$=-1,ie=null,b.pop(),b.length>0?(E=b[b.length-1],Ie.setTextureUnits(E.state.textureUnits),Nt===!0&&W.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,U!==null&&U.renderEnd()};function va(v,k,K,O){if(v.visible===!1)return;if(v.layers.test(k.layers)){if(v.isGroup)K=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(k);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){const le=k.isArrayCamera?Lt:Xe;if(!v.frustumCulled||v.intersectsFrustum(le)){O&&Dt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Et);const xe=oe.update(v),ye=v.material;ye.visible&&T.push(v,xe,ye,K,Dt.z,null,k)}}else if(v.isMesh||v.isLine||v.isPoints){const le=k.isArrayCamera?Lt:Xe;if(!v.frustumCulled||v.intersectsFrustum(le)){const xe=oe.update(v),ye=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Dt.copy(v.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Dt.copy(xe.boundingSphere.center)),Dt.applyMatrix4(v.matrixWorld).applyMatrix4(Et)),Array.isArray(ye)){const Re=xe.groups;for(let Be=0,Ze=Re.length;Be<Ze;Be++){const Te=Re[Be],Ke=ye[Te.materialIndex];Ke&&Ke.visible&&T.push(v,xe,Ke,K,Dt.z,Te,k)}}else ye.visible&&T.push(v,xe,ye,K,Dt.z,null,k)}}}const pe=v.children;for(let le=0,xe=pe.length;le<xe;le++)va(pe[le],k,K,O)}function rs(v,k,K,O){const{opaque:B,transmissive:pe,transparent:le}=v;E.setupLightsView(K),Nt===!0&&W.setGlobalState(w.clippingPlanes,K),O&&_e.viewport(ae.copy(O)),B.length>0&&os(B,k,K),pe.length>0&&os(pe,k,K),le.length>0&&os(le,k,K),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function xa(v,k,K,O){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[O.id]===void 0){const Te=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[O.id]=new vn(1,1,{generateMipmaps:!0,type:Te?Mn:Ci,minFilter:Zi,samples:Math.max(4,Tt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const pe=E.state.transmissionRenderTarget[O.id],le=O.viewport||ae;pe.setSize(le.z*w.transmissionResolutionScale,le.w*w.transmissionResolutionScale);const xe=w.getRenderTarget(),ye=w.getActiveCubeFace(),Re=w.getActiveMipmapLevel();w.setRenderTarget(pe),w.getClearColor(J),ce=w.getClearAlpha(),ce<1&&w.setClearColor(16777215,.5),w.clear(),li&&C.render(K);const Be=w.toneMapping;w.toneMapping=zn;const Ze=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),E.setupLightsView(O),Nt===!0&&W.setGlobalState(w.clippingPlanes,O),os(v,K,O),Ie.updateMultisampleRenderTarget(pe),Ie.updateRenderTargetMipmap(pe),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Ke=0,It=k.length;Ke<It;Ke++){const gt=k[Ke],{object:dt,geometry:Ot,material:ke,group:Zt}=gt;if(ke.side===$i&&dt.layers.test(O.layers)){const Je=ke.side;ke.side=vi,ke.needsUpdate=!0,Ma(dt,K,O,Ot,ke,Zt),ke.side=Je,ke.needsUpdate=!0,Te=!0}}Te===!0&&(Ie.updateMultisampleRenderTarget(pe),Ie.updateRenderTargetMipmap(pe))}w.setRenderTarget(xe,ye,Re),w.setClearColor(J,ce),Ze!==void 0&&(O.viewport=Ze),w.toneMapping=Be}function os(v,k,K){const O=k.isScene===!0?k.overrideMaterial:null;for(let B=0,pe=v.length;B<pe;B++){const le=v[B],{object:xe,geometry:ye,group:Re}=le;let Be=le.material;Be.allowOverride===!0&&O!==null&&(Be=O),xe.layers.test(K.layers)&&Ma(xe,k,K,ye,Be,Re)}}function Ma(v,k,K,O,B,pe){U!==null&&B.isNodeMaterial&&U.setObject(v,B),v.onBeforeRender(w,k,K,O,B,pe),v.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(w,k,K,O,v,pe),B.transparent===!0&&B.side===$i&&B.forceSinglePass===!1?(B.side=vi,B.needsUpdate=!0,w.renderBufferDirect(K,k,O,B,v,pe),B.side=is,B.needsUpdate=!0,w.renderBufferDirect(K,k,O,B,v,pe),B.side=$i):w.renderBufferDirect(K,k,O,B,v,pe),v.onAfterRender(w,k,K,O,B,pe)}function ls(v){let k=0;for(const K of v)K.texture!==null&&k++;return k}function an(v,k,K){k.isScene!==!0&&(k=jt);const O=De.get(v),B=E.state.lights,pe=E.state.shadowsArray,le=B.state.version,xe=te.getParameters(v,B.state,pe,k,K,E.state.lightProbeGridArray),ye=te.getProgramCacheKey(xe);let Re=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?k.environment:null,O.fog=k.fog;const Be=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=R.get(v.envMap||O.environment,Be),O.envMapRotation=O.environment!==null&&v.envMap===null?k.environmentRotation:v.envMapRotation,Re===void 0&&(v.addEventListener("dispose",je),Re=new Map,O.programs=Re,O.programVariants=new Map);let Ze=Re.get(ye);if(Ze!==void 0){if(O.currentProgram===Ze&&O.lightsStateVersion===le)return ht(v,xe),Ze}else xe.uniforms=te.getUniforms(v),U!==null&&v.isNodeMaterial&&U.build(v,K,xe),v.onBeforeCompile(xe,w),Ze=te.acquireProgram(xe,ye),Re.set(ye,Ze),O.uniforms=xe.uniforms;const Te=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Te.clippingPlanes=W.uniform),ht(v,xe),O.needsLights=wt(v),O.lightsStateVersion=le,O.needsLights&&(Te.ambientLightColor.value=B.state.ambient,Te.lightProbe.value=B.state.probe,Te.sunLights.value=B.state.sun,Te.sunLightShadows.value=B.state.sunShadow,Te.directionalLights.value=B.state.directional,Te.directionalLightShadows.value=B.state.directionalShadow,Te.spotLights.value=B.state.spot,Te.spotLightShadows.value=B.state.spotShadow,Te.rectAreaLights.value=B.state.rectArea,Te.ltc_1.value=B.state.rectAreaLTC1,Te.ltc_2.value=B.state.rectAreaLTC2,Te.pointLights.value=B.state.point,Te.pointLightShadows.value=B.state.pointShadow,Te.hemisphereLights.value=B.state.hemi,Te.sunShadowMatrix.value=B.state.sunShadowMatrix,Te.sunShadowCascade.value=B.state.sunShadowCascade,Te.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Te.spotLightMatrix.value=B.state.spotLightMatrix,Te.spotLightMap.value=B.state.spotLightMap,Te.pointShadowMatrix.value=B.state.pointShadowMatrix),O.numLightProbeGrids=ls(E.state.lightProbeGridArray),O.currentProgram=Ze,O.uniformsList=null,Ze}function cs(v,k,K,O,B){const pe=De.get(v),le=pe.currentProgram.id+","+O+","+B;let xe=pe.programVariants.get(le);return xe===void 0?(xe=an(v,k,K),pe.programVariants.set(le,xe)):(pe.currentProgram=xe,pe.uniformsList=null,pe.outputColorSpace=O,pe.toneMapping=B),xe}function ya(v){if(v.uniformsList===null){const k=v.currentProgram.getUniforms();v.uniformsList=ro.seqWithValue(k.seq,v.uniforms)}return v.uniformsList}function ht(v,k){const K=De.get(v);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function Uo(v,k,K,O,B){k.isScene!==!0&&(k=jt),Ie.resetTextureUnits();const pe=k.fog,le=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?k.environment:null,xe=Q===null?w.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:st.workingColorSpace,ye=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Re=R.get(O.envMap||le,ye),Be=O.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ze=!!K.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Te=!!K.morphAttributes.position,Ke=!!K.morphAttributes.normal,It=!!K.morphAttributes.color;let gt=zn;O.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(gt=w.toneMapping);const dt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ot=dt!==void 0?dt.length:0,ke=De.get(O),Zt=E.state.lights;if(Nt===!0&&(ni===!0||v!==ie)){const Rt=v===ie&&O.id===$;W.setState(O,v,Rt)}let Je=!1,on=!1;O.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Zt.state.version||B.isBatchedMesh&&ke.batching===!1||!B.isBatchedMesh&&ke.batching===!0||B.isBatchedMesh&&ke.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&ke.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&ke.instancing===!1||!B.isInstancedMesh&&ke.instancing===!0||B.isSkinnedMesh&&ke.skinning===!1||!B.isSkinnedMesh&&ke.skinning===!0||B.isInstancedMesh&&ke.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ke.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ke.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ke.instancingMorph===!1&&B.morphTexture!==null||ke.envMap!==Re||O.fog===!0&&ke.fog!==pe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==W.numPlanes||ke.numIntersection!==W.numIntersection)||ke.vertexAlphas!==Be||ke.vertexTangents!==Ze||ke.morphTargets!==Te||ke.morphNormals!==Ke||ke.morphColors!==It||ke.morphTargetsCount!==Ot||ke.numLightProbeGrids!==ls(E.state.lightProbeGridArray)?Je=!0:(ke.outputColorSpace!==xe||ke.toneMapping!==gt)&&(on=!0):(Je=!0,ke.__version=O.version);let Xt=ke.currentProgram;(Je===!0||on===!0)&&(Xt=on===!0?cs(O,k,B,xe,gt):an(O,k,B),U&&O.isNodeMaterial&&U.onUpdateProgram(O,Xt,ke));let Hn=!1,wi=!1,ci=!1;const it=Xt.getUniforms(),Pt=ke.uniforms;if(_e.useProgram(Xt.program)&&(Hn=!0,wi=!0,ci=!0),O.id!==$&&($=O.id,wi=!0),Hn||ie!==v){_e.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),it.setValue(D,"projectionMatrix",v.projectionMatrix),it.setValue(D,"viewMatrix",v.matrixWorldInverse);const zt=it.map.cameraPosition;zt!==void 0&&zt.setValue(D,xi.setFromMatrixPosition(v.matrixWorld)),Tt.logarithmicDepthBuffer&&it.setValue(D,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&it.setValue(D,"isOrthographic",v.isOrthographicCamera===!0),ie!==v&&(ie=v,wi=!0,ci=!0)}if(ke.needsLights&&(Zt.state.sunShadowMap.length>0&&it.setValue(D,"sunShadowMap",Zt.state.sunShadowMap,Ie),Zt.state.directionalShadowMap.length>0&&it.setValue(D,"directionalShadowMap",Zt.state.directionalShadowMap,Ie),Zt.state.spotShadowMap.length>0&&it.setValue(D,"spotShadowMap",Zt.state.spotShadowMap,Ie),Zt.state.pointShadowMap.length>0&&it.setValue(D,"pointShadowMap",Zt.state.pointShadowMap,Ie)),B.isSkinnedMesh){it.setOptional(D,B,"bindMatrix"),it.setOptional(D,B,"bindMatrixInverse");const Rt=B.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),it.setValue(D,"boneTexture",Rt.boneTexture,Ie))}B.isBatchedMesh&&(it.setOptional(D,B,"batchingTexture"),it.setValue(D,"batchingTexture",B._matricesTexture,Ie),it.setOptional(D,B,"batchingIdTexture"),it.setValue(D,"batchingIdTexture",B._indirectTexture,Ie),it.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&it.setValue(D,"batchingColorTexture",B._colorsTexture,Ie));const Mi=K.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&ee.update(B,K,Xt),(wi||ke.receiveShadow!==B.receiveShadow)&&(ke.receiveShadow=B.receiveShadow,it.setValue(D,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&k.environment!==null&&(Pt.envMapIntensity.value=k.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=PM()),wi){if(it.setValue(D,"toneMappingExposure",w.toneMappingExposure),ke.needsLights&&ct(Pt,ci),pe&&O.fog===!0&&fe.refreshFogUniforms(Pt,pe),fe.refreshMaterialUniforms(Pt,O,de,Pe,E.state.transmissionRenderTarget[v.id]),ke.needsLights&&ke.numLightProbeGrids>0){const Rt=S;let zt=0;for(const Bt of E.state.lightProbeGridArray)Bt.texture!==null&&(Rt.textures[zt]=Bt.texture,Rt.min[zt]=Bt.boundingBox.min,Rt.max[zt]=Bt.boundingBox.max,Rt.resolution[zt]=Bt.resolution,zt++);for(const Bt in Rt)Rt[Bt].length=zt;Pt.probesSH.value=Rt.textures,Pt.probesMin.value=Rt.min,Pt.probesMax.value=Rt.max,Pt.probesResolution.value=Rt.resolution}ro.upload(D,ya(ke),Pt,Ie)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(ro.upload(D,ya(ke),Pt,Ie),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&it.setValue(D,"center",B.center),it.setValue(D,"modelViewMatrix",B.modelViewMatrix),it.setValue(D,"normalMatrix",B.normalMatrix),it.setValue(D,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){const Rt=O.uniformsGroups;for(let zt=0,Bt=Rt.length;zt<Bt;zt++){const Wn=Rt[zt];Ce.update(Wn,Xt),Ce.bind(Wn,Xt)}}return Xt}function ct(v,k){v.ambientLightColor.needsUpdate=k,v.lightProbe.needsUpdate=k,v.sunLights.needsUpdate=k,v.sunLightShadows.needsUpdate=k,v.directionalLights.needsUpdate=k,v.directionalLightShadows.needsUpdate=k,v.pointLights.needsUpdate=k,v.pointLightShadows.needsUpdate=k,v.spotLights.needsUpdate=k,v.spotLightShadows.needsUpdate=k,v.rectAreaLights.needsUpdate=k,v.hemisphereLights.needsUpdate=k}function wt(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(v,k,K){const O=De.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),De.get(v.texture).__webglTexture=k,De.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:K,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,k){const K=De.get(v);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(v,k=0,K=0){Q=v,q=k,H=K;let O=null,B=!1,pe=!1;if(v){const xe=De.get(v);if(xe.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(D.FRAMEBUFFER,xe.__webglFramebuffer),ae.copy(v.viewport),Ae.copy(v.scissor),Fe=v.scissorTest,_e.viewport(ae),_e.scissor(Ae),_e.setScissorTest(Fe),$=-1;return}else if(xe.__webglFramebuffer===void 0)Ie.setupRenderTarget(v);else if(xe.__hasExternalTextures)Ie.rebindTextures(v,De.get(v.texture).__webglTexture,De.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const Be=v.depthTexture;if(xe.__boundDepthTexture!==Be){if(Be!==null&&De.has(Be)&&(v.width!==Be.image.width||v.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(v)}}const ye=v.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(pe=!0);const Re=De.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Re[k])?O=Re[k][K]:O=Re[k],B=!0):v.samples>0&&Ie.useMultisampledRTT(v)===!1?O=De.get(v).__webglMultisampledFramebuffer:Array.isArray(Re)?O=Re[K]:O=Re,ae.copy(v.viewport),Ae.copy(v.scissor),Fe=v.scissorTest}else ae.copy(re).multiplyScalar(de).floor(),Ae.copy(Ye).multiplyScalar(de).floor(),Fe=lt;if(K!==0&&(O=V),_e.bindFramebuffer(D.FRAMEBUFFER,O)&&_e.drawBuffers(v,O),_e.viewport(ae),_e.scissor(Ae),_e.setScissorTest(Fe),B){const xe=De.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,xe.__webglTexture,K)}else if(pe){const xe=k;for(let ye=0;ye<v.textures.length;ye++){const Re=De.get(v.textures[ye]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ye,Re.__webglTexture,K,xe)}}else if(v!==null&&K!==0){const xe=De.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xe.__webglTexture,K)}$=-1};function rn(v){const k=De.get(v);return(k.__readFormat!==v.format||k.__readType!==v.type)&&(k.__readFormat=v.format,k.__readType=v.type,k.__formatReadable=Tt.textureFormatReadable(v.format),k.__typeReadable=Tt.textureTypeReadable(v.type)),k}this.readRenderTargetPixels=function(v,k,K,O,B,pe,le,xe=0){if(!(v&&v.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=De.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&le!==void 0&&(ye=ye[le],Array.isArray(ye)&&(ye=ye[0])),ye){_e.bindFramebuffer(D.FRAMEBUFFER,ye);try{const Re=v.textures[xe],Be=Re.format,Ze=Re.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+xe);const Te=rn(Re);if(Te.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=v.width-O&&K>=0&&K<=v.height-B&&D.readPixels(k,K,O,B,he.convert(Be),he.convert(Ze),pe)}finally{const Re=Q!==null?De.get(Q).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(v,k,K,O,B,pe,le,xe=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=De.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&le!==void 0&&(ye=ye[le],Array.isArray(ye)&&(ye=ye[0])),ye)if(k>=0&&k<=v.width-O&&K>=0&&K<=v.height-B){_e.bindFramebuffer(D.FRAMEBUFFER,ye);const Re=v.textures[xe],Be=Re.format,Ze=Re.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+xe);const Te=rn(Re);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ke),D.bufferData(D.PIXEL_PACK_BUFFER,pe.byteLength,D.STREAM_READ),D.readPixels(k,K,O,B,he.convert(Be),he.convert(Ze),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);const It=Q!==null?De.get(Q).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,It);const gt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await rm(D,gt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ke),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ke),D.deleteSync(gt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,k=null,K=0){const O=Math.pow(2,-K),B=Math.floor(v.image.width*O),pe=Math.floor(v.image.height*O),le=k!==null?k.x:0,xe=k!==null?k.y:0;Ie.setTexture2D(v,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,le,xe,B,pe),_e.unbindTexture()},this.copyTextureToTexture=function(v,k,K=null,O=null,B=0,pe=0){let le,xe,ye,Re,Be,Ze,Te,Ke,It;const gt=v.isCompressedTexture?v.mipmaps[pe]:v.image;if(K!==null)le=K.max.x-K.min.x,xe=K.max.y-K.min.y,ye=K.isBox3?K.max.z-K.min.z:1,Re=K.min.x,Be=K.min.y,Ze=K.isBox3?K.min.z:0;else{const it=Math.pow(2,-B);le=Math.floor(gt.width*it),xe=Math.floor(gt.height*it),v.isDataArrayTexture?ye=gt.depth:v.isData3DTexture?ye=Math.floor(gt.depth*it):ye=1,Re=0,Be=0,Ze=0}O!==null?(Te=O.x,Ke=O.y,It=O.z):(Te=0,Ke=0,It=0);const dt=he.convert(k.format),Ot=he.convert(k.type);let ke;k.isData3DTexture?(Ie.setTexture3D(k,0),ke=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ie.setTexture2DArray(k,0),ke=D.TEXTURE_2D_ARRAY):(Ie.setTexture2D(k,0),ke=D.TEXTURE_2D),_e.activeTexture(D.TEXTURE0),_e.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),_e.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_e.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);const Zt=_e.getParameter(D.UNPACK_ROW_LENGTH),Je=_e.getParameter(D.UNPACK_IMAGE_HEIGHT),on=_e.getParameter(D.UNPACK_SKIP_PIXELS),Xt=_e.getParameter(D.UNPACK_SKIP_ROWS),Hn=_e.getParameter(D.UNPACK_SKIP_IMAGES);_e.pixelStorei(D.UNPACK_ROW_LENGTH,gt.width),_e.pixelStorei(D.UNPACK_IMAGE_HEIGHT,gt.height),_e.pixelStorei(D.UNPACK_SKIP_PIXELS,Re),_e.pixelStorei(D.UNPACK_SKIP_ROWS,Be),_e.pixelStorei(D.UNPACK_SKIP_IMAGES,Ze);const wi=v.isDataArrayTexture||v.isData3DTexture,ci=k.isDataArrayTexture||k.isData3DTexture;if(v.isDepthTexture){const it=De.get(v),Pt=De.get(k),Mi=De.get(it.__renderTarget),Rt=De.get(Pt.__renderTarget);_e.bindFramebuffer(D.READ_FRAMEBUFFER,Mi.__webglFramebuffer),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let zt=0;zt<ye;zt++)wi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.get(v).__webglTexture,B,Ze+zt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.get(k).__webglTexture,pe,It+zt)),D.blitFramebuffer(Re,Be,Re+le,Be+xe,Te,Ke,Te+le,Ke+xe,D.DEPTH_BUFFER_BIT,D.NEAREST);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||De.has(v)){const it=De.get(v),Pt=De.get(k);_e.bindFramebuffer(D.READ_FRAMEBUFFER,I),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let Mi=0;Mi<ye;Mi++)wi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,it.__webglTexture,B,Ze+Mi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,it.__webglTexture,B),ci?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pt.__webglTexture,pe,It+Mi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pt.__webglTexture,pe),B!==0?D.blitFramebuffer(Re,Be,Re+le,Be+xe,Te,Ke,Te+le,Ke+xe,D.COLOR_BUFFER_BIT,D.NEAREST):ci?D.copyTexSubImage3D(ke,pe,Te,Ke,It+Mi,Re,Be,le,xe):D.copyTexSubImage2D(ke,pe,Te,Ke,Re,Be,le,xe);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ci?v.isDataTexture||v.isData3DTexture?D.texSubImage3D(ke,pe,Te,Ke,It,le,xe,ye,dt,Ot,gt.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(ke,pe,Te,Ke,It,le,xe,ye,dt,gt.data):D.texSubImage3D(ke,pe,Te,Ke,It,le,xe,ye,dt,Ot,gt):v.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,pe,Te,Ke,le,xe,dt,Ot,gt.data):v.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,pe,Te,Ke,gt.width,gt.height,dt,gt.data):D.texSubImage2D(D.TEXTURE_2D,pe,Te,Ke,le,xe,dt,Ot,gt);_e.pixelStorei(D.UNPACK_ROW_LENGTH,Zt),_e.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Je),_e.pixelStorei(D.UNPACK_SKIP_PIXELS,on),_e.pixelStorei(D.UNPACK_SKIP_ROWS,Xt),_e.pixelStorei(D.UNPACK_SKIP_IMAGES,Hn),pe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&D.generateMipmap(ke),_e.unbindTexture()},this.initRenderTarget=function(v){De.get(v).__webglFramebuffer===void 0&&Ie.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ie.setTextureCube(v,0):v.isData3DTexture?Ie.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ie.setTexture2DArray(v,0):Ie.setTexture2D(v,0),_e.unbindTexture()},this.resetState=function(){q=0,H=0,Q=null,_e.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const NM=2e3,Gh=45,DM=22,UM=.85,Hh=.8,Wh=.6,Xh=1e4;class FM{dalis=1;praejo=0;kadrai=[];bandyti=1/0;laukti=Xh;kadras(e,t){if(e<=0||e>250||(this.praejo+=e,this.praejo<NM)||(this.kadrai.push(e),this.kadrai.length<Gh))return!1;const i=this.kadrai.sort((a,r)=>a-r)[Gh>>1];this.kadrai=[];const n=Math.max(DM,t>0?1e3/t*1.3:0);return i>n?this.dalis<=Wh?!1:(this.dalis=Math.max(Wh,this.dalis*Hh),this.bandyti=this.praejo+this.laukti,this.laukti*=2,!0):this.dalis>=1||this.praejo<this.bandyti||i>n*UM?!1:(this.dalis=Math.min(1,this.dalis/Hh),this.bandyti=this.praejo+Xh,!0)}}const OM=.6,zM=.35;function ou(s){return s.kliutis==="zoles"||s.bega&&s.kliutis===null?-s.kryptis:0}function bc(s,e){return e.puse*ou(s)>.4}function BM(s,e,t){const i=r=>({tekstas:r,skubu:!0}),n=r=>({tekstas:r,skubu:!1}),a=ou(s)<0?"į kairę":"į dešinę";if(s.negyvas)return n(e.suka?"Kažkas sunkaus, bet nesipriešina…":"Kažkas sunkaus… Suk!");if(s.renkasi!==null)return i("Lydeka griebė tavo žuvį! Laikyk – trauksi abi. Atleisk – paleis.");if(s.kliutis)return s.itempimas>Ms.iki?i("Per stipriai — atleisk!"):s.itempimas<Ms.nuo?n(`${s.kliutis==="dugnas"?"Atsigulė ant dugno":"Įlindo į žoles"} — suk, kol valas žaliame ruože!`):s.kliutis==="zoles"&&!bc(s,e)?i(`Vesk meškerę ${a} — trauk iš žolių!`):n(s.kliutis==="dugnas"?"Taip ir laikyk — žuvis kyla!":"Taip ir laikyk — traukiasi iš žolių!");if(s.itempimas>.9)return i("Valas tuoj trūks — atleisk!");if(s.atsigavo)return i("Atsigavo ir neria iš naujo — leisk jai!");if(s.milzinas)return i("Kažkas milžiniško! Neskubėk ir saugok valą.");if(s.iZoles&&!bc(s,e))return i(`Lenda į žoles — vesk meškerę ${a}!`);if(s.itempimas<ip)return i("Valas laisvas — suk, kad žuvis nenusikabintų!");if(s.sunkumas>=Ll){if(s.suolis>0&&e.suka)return i("Iššoko — nesuk!");if(s.smugis)return i("Pamatė krantą — puola dar kartą!");const r=e.stabdis??0;if(s.istverme>OM&&r>-1)return n("Stipri žuvis! Atleisk ritės stabdį (−), kol ji pilna jėgų.");if(s.istverme<zM&&r<1)return n("Žuvis pavargo — priveržk ritės stabdį (+).")}return n(t?"Laikyk pirštą — suki ritę. Vesk į šoną prieš žuvį.":"Laikyk pelę (ar tarpą) — suki ritę. ← → — meškerė į šoną.")}const qh=.15,Pf=1.9,Kh=9,VM=.6,GM=1.1;function Lf(s){return qh+(Pf-qh)*lu(s)}function HM(s,e,t){const i=lu(e),n=Math.max(t,Lf(i)),a=(n-t)/Kh;if(s<a)return{pakelimas:t+s*Kh,lenkimas:-.1*i,skrenda:null};const r=.16+.16*i,o=-.22-.2*i,l=(s-a)/r,c=s-a-r*VM,u=c>=0?c:null;if(l<1){const f=l*l*(3-2*l);return{pakelimas:n+(o-n)*f,lenkimas:-(.15+.75*i)*Math.sin(Math.PI*l),skrenda:u}}const h=s-a-r,d=Math.min(1,h/GM);return{pakelimas:o*(1-d*d*(3-2*d)),lenkimas:.04+(.12+.4*i)*Math.exp(-h*5)*Math.cos(h*19),skrenda:u}}function WM(s){const e=lu((s-.35)/(Pf-.35));return e*e*(3-2*e)}function lu(s){return Math.max(0,Math.min(1,s))}const Ec=["deze","masalai","saltkrepsis","kibiras","knyga","kedute","valtis","stovas"],di=80,Nf=22,ia=150,yn=2,Mo=15,yo=Mo-917/51.2,Kr=110,XM=60,Df=4.5;function ur(s){return s*180/Math.PI}function Ai(s){return s*Math.PI/180}const Sl="valtyje",Fi=s=>typeof s=="number"&&Number.isFinite(s);function bl(s){const e=s;if(!e||!Fi(e.x)||!Fi(e.y))return null;const t=e.atspindys;return{x:e.x,y:e.y,...typeof e.failas=="string"&&/^[a-z0-9-]+$/.test(e.failas)?{failas:e.failas}:{},...t&&Fi(t.x)&&Fi(t.y)?{atspindys:{x:t.x,y:t.y}}:{}}}function Oa(s,e,t){return e.failas?/^lieptas(-l\d+)?$/.test(e.failas)?`${e.failas}-${t}`:e.failas:`${s}-${t}`}function qM(s){const e=s,t=bl(e?.fonas);if(!e||!t||!Fi(e.plotis)||!Fi(e.aukstis)||e.plotis<=0||e.aukstis<=0)return null;const i=h=>{const d={};for(const[f,g]of Object.entries(h??{})){const x=Ec.find(m=>m===f),p=bl(g);x&&p&&(d[x]=p)}return d},n=i(e.daiktai),a=i(e.atviri),r=(Array.isArray(e.nendres)?e.nendres:[]).flatMap(h=>{const d=bl(h);return d&&Fi(h.saknis)?[{...d,saknis:h.saknis}]:[]}),o=Fi(e.priekis)&&e.priekis>0?e.priekis:Df,l=Fi(e.akys)&&e.akys>=.8&&e.akys<=3?e.akys:yn,c=e.sviesa,u=c&&Fi(c.x)&&Fi(c.y)?{x:c.x,y:c.y,mastelis:Fi(c.mastelis)&&c.mastelis>=.5&&c.mastelis<=8?c.mastelis:1}:null;return{plotis:e.plotis,aukstis:e.aukstis,fonas:t,daiktai:n,atviri:a,nendres:r,sviesa:u,priekis:o,akys:l}}function za(s,e,t){const i=s.plotis/(di*2);return{ilguma:e/i-di,platuma:Nf-t/i}}function Yh(s,e){const t=s.plotis/(di*2);return{x:(e.ilguma+di)*t,y:(Nf-e.platuma)*t}}const $h=di-.5,KM=-79,YM=-44;function jh(s,e,t){const i=Math.tan(Ai(s)/2),n=i*e,a=Math.sin(Ai(t)),r=Math.cos(Ai(t));let o=0;for(const l of[-i,0,i])o=Math.max(o,ur(Math.atan2(n,r-l*a)));return o}function El(s,e,t,i){const n=Math.min(e.aukstyn,Math.max(YM,KM+t/2));let a=Math.max(n,Math.min(e.aukstyn,e.aukstyn+s.aukstyn));for(;a<e.aukstyn&&jh(t,i,a)>$h;)a=Math.min(e.aukstyn,a+1);const r=Math.max(0,$h-jh(t,i,a));return{sonu:Math.max(-r,Math.min(r,e.sonu+s.sonu))-e.sonu,aukstyn:a-e.aukstyn}}const $M=12;function Zh(s,e){return Math.hypot(s,e)<=$M?null:e>0&&e>=Math.abs(s)*.8?"meta":"dairosi"}function jM(s,e,t,i,n){const a=i/Math.max(1,n);return{sonu:s.sonu-e*a,aukstyn:s.aukstyn+t*a}}const ZM=["seda","jaukas","alus"],$a={seda:2800,jaukas:2600,alus:4400},JM=450,QM=550,Jh=1450,Qh=1900,ey=1650,ty=.72,ed=.285,_s=s=>{const e=Math.max(0,Math.min(1,s));return e*e*(3-2*e)};function iy(s){return(s==="seda"?0:ey)+$a[s]}function ny(s,e){const t=iy(s);if(e<0||e>=t)return null;const i=Math.max(0,e-(t-$a[s])),n=e>=t-$a[s],a=i/$a[s],r=1-_s((e-t+350)/350);return{klipas:n?a:null,klipoMs:i,klipoLiko:t-e,zvilgsnis:s==="seda"?0:_s(e/JM)*(1-_s((e-Jh)/(Qh-Jh))),atviras:s!=="seda"&&e>=QM&&e<Qh,posvyris:s==="seda"?1-_s((a-.55)/.45):0,zemyn:s==="seda"?(.3+.7*_s((a-.3)/.25))*(1-_s((a-.7)/.3)):0,meskereNuleista:s==="seda"?r:_s(e/350)*r,krinta:s==="jaukas"&&a>=ty}}const sy={Lazdynas:"Kotas",Bambukas:"Kotas",Bamblys:"Kotas",PludinesZalia:"Kotas",AnglisPluostas:"Kotas",KarbonasPro:"Kotas",JurosMelyna:"Kotas",ApvijaVirve:"Apvija",ApvijaMolis:"Apvija",ApvijaSmelio:"Apvija",ApvijaMelyna:"Apvija",ApvijaVaris:"Apvija",ApvijaBalta:"Apvija",RitesMediena:"Rite",RitesRiesutas:"Rite",RiteBalta:"Rite",RiteGrafitas:"Rite",RiteAntracitas:"Rite",RiteJuros:"Rite",RiteZalia:"RitesDetales",RiteMelyna:"RitesDetales",RiteVaris:"RitesDetales",RiteBaltaJ:"RitesDetales",Kamstis:"Rankena",EVA:"Rankena",Riesutmedis:"Rankena",Viela:"Ziedai",ZiedaiPilki:"Ziedai",ZiedaiTamsus:"Ziedai"};function ay(s){return sy[s.replace(/\.\d+$/,"")]??null}const Uf=s=>s.isMesh===!0;function ry(s){const e=new Map;return s.traverse(t=>{if(Uf(t))for(const i of Array.isArray(t.material)?t.material:[t.material])e.set(i.name.replace(/\.\d+$/,""),i)}),e}function oy(s,e){const t=[];return s.traverse(i=>{if(!Uf(i)||Array.isArray(i.material))return;const n=ay(i.material.name),a=n&&e.get(n);a&&(t.push([i,i.material]),i.material=a)}),()=>{for(const[i,n]of t)i.material=n}}function td(s,e){if(e===Yp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===vc||e===Kd){let t=s.getIndex();if(t===null){const a=[],r=s.getAttribute("position");if(r!==void 0){for(let o=0;o<r.count;o++)a.push(o);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const i=t.count-2,n=[];if(e===vc)for(let a=1;a<=i;a++)n.push(t.getX(0)),n.push(t.getX(a)),n.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(n.push(t.getX(a)),n.push(t.getX(a+1)),n.push(t.getX(a+2))):(n.push(t.getX(a+2)),n.push(t.getX(a+1)),n.push(t.getX(a)));return n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(n),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Ff(s){const e=new Map,t=new Map,i=s.clone();return Of(s,i,function(n,a){e.set(a,n),t.set(n,a)}),i.traverse(function(n){if(!n.isSkinnedMesh)return;const a=n,r=e.get(n),o=r.skeleton.bones;a.skeleton=r.skeleton.clone(),a.bindMatrix.copy(r.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),i}function Of(s,e,t){t(s,e);for(let i=0;i<s.children.length;i++)Of(s.children[i],e.children[i],t)}class zf extends ga{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new dy(t)}),this.register(function(t){return new fy(t)}),this.register(function(t){return new py(t)}),this.register(function(t){return new by(t)}),this.register(function(t){return new Ey(t)}),this.register(function(t){return new Ty(t)}),this.register(function(t){return new gy(t)}),this.register(function(t){return new _y(t)}),this.register(function(t){return new vy(t)}),this.register(function(t){return new xy(t)}),this.register(function(t){return new hy(t)}),this.register(function(t){return new My(t)}),this.register(function(t){return new my(t)}),this.register(function(t){return new Sy(t)}),this.register(function(t){return new yy(t)}),this.register(function(t){return new cy(t)}),this.register(function(t){return new id(t,et.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new id(t,et.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ay(t)})}load(e,t,i,n){const a=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=Ya.extractUrlBase(e);r=Ya.resolveURL(c,this.path)}else r=Ya.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){n?n(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new vf(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,r,function(u){t(u),a.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let a;const r={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Bf){try{r[et.KHR_BINARY_GLTF]=new wy(e)}catch(h){n&&n(h);return}a=JSON.parse(r[et.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new By(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){const h=a.extensionsUsed[u],d=a.extensionsRequired||[];switch(h){case et.KHR_MATERIALS_UNLIT:r[h]=new uy;break;case et.KHR_DRACO_MESH_COMPRESSION:r[h]=new Ry(a,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:r[h]=new ky;break;case et.KHR_MESH_QUANTIZATION:r[h]=new Cy;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(i,n)}parseAsync(e,t){const i=this;return new Promise(function(n,a){i.parse(e,t,n,a)})}}function ly(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Ft(s,e,t){const i=s.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class cy{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){const a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let n=t.cache.get(i);if(n)return n;const a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let c;const u=new Ee(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Pi);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ao(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Mf(u),c.distance=h;break;case"spot":c=new bg(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),fn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),n=Promise.resolve(c),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,a=i.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}}class uy{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Fn}extendParams(e,t,i){const n=[];e.color=new Ee(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Pi),e.opacity=r[3]}a.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",a.baseColorTexture,ri))}return Promise.all(n)}}class hy{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=Ft(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class dy{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){const i=Ft(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(n.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const a=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ge(a,a)}return Promise.all(n)}}class fy{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){const i=Ft(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(n)}}class py{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){const i=Ft(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class my{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){const i=Ft(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(n)}}class gy{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){const i=Ft(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];if(t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const a=i.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Pi)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,ri)),i.sheenRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(n)}}class _y{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){const i=Ft(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&n.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(n)}}class vy{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){const i=Ft(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const a=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(a[0],a[1],a[2],Pi),Promise.all(n)}}class xy{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){const i=Ft(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class My{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){const i=Ft(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const a=i.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(a[0],a[1],a[2],Pi),i.specularColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,ri)),Promise.all(n)}}class yy{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){const i=Ft(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&n.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(n)}}class Sy{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){const i=Ft(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&n.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(n)}}class by{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;const a=n.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}}class Ey{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,n=i.json,a=n.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=n.images[r.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,r.source,l)}}class Ty{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,n=i.json,a=n.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=n.images[r.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,r.source,l)}}class id{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const n=i.extensions[this.name],a=this.parser.getDependency("buffer",n.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){const l=n.byteOffset||0,c=n.byteLength||0,u=n.count,h=n.byteStride,d=new Uint8Array(o,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(u,h,d,n.mode,n.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(u*h);return r.decodeGltfBuffer(new Uint8Array(f),u,h,d,n.mode,n.filter),f})})}else return null}}class Ay{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const n=t.meshes[i.mesh];for(const c of n.primitives)if(c.mode!==Ui.TRIANGLES&&c.mode!==Ui.TRIANGLE_STRIP&&c.mode!==Ui.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=i.extensions[this.name].attributes,o=[],l={};for(const c in r)o.push(this.parser.getDependency("accessor",r[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(const g of h){const x=new We,p=new L,m=new Kt,y=new L(1,1,1),A=new jm(g.geometry,g.material,d);for(let T=0;T<d;T++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,T),l.SCALE&&y.fromBufferAttribute(l.SCALE,T),A.setMatrixAt(T,x.compose(p,m,y));let S=null;for(const T in l)if(T==="_COLOR_0"){const E=l[T];A.instanceColor=new mo(E.array,E.itemSize,E.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(S===null){const _=A.geometry;S=new $t,S.name=_.name;for(const b in _.attributes)S.setAttribute(b,_.attributes[b]);for(const b in _.morphAttributes)S.morphAttributes[b]=_.morphAttributes[b];_.index!==null&&S.setIndex(_.index),S.morphTargetsRelative=_.morphTargetsRelative;for(const b of _.groups)S.addGroup(b.start,b.count,b.materialIndex);_.boundingBox!==null&&(S.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(S.boundingSphere=_.boundingSphere.clone()),S.drawRange.start=_.drawRange.start,S.drawRange.count=_.drawRange.count,S.userData=Object.assign({},_.userData),A.geometry=S}const E=l[T];S.setAttribute(T,new mo(E.array,E.itemSize,E.normalized))}At.prototype.copy.call(A,g),this.parser.assignFinalMaterial(A),f.push(A)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const Bf="glTF",Ba=12,nd={JSON:1313821514,BIN:5130562};class wy{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ba),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Bf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const n=this.header.length-Ba,a=new DataView(e,Ba);let r=0;for(;r<n;){const o=a.getUint32(r,!0);r+=4;const l=a.getUint32(r,!0);if(r+=4,l===nd.JSON){const c=new Uint8Array(e,Ba+r,o);this.content=i.decode(c)}else if(l===nd.BIN){const c=Ba+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ry{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,n=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},c={};for(const u in r){const h=Tc[u]||u.toLowerCase();o[h]=r[u]}for(const u in e.attributes){const h=Tc[u]||u.toLowerCase();if(r[u]!==void 0){const d=i.accessors[e.attributes[u]],f=na[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",a).then(function(u){return new Promise(function(h,d){n.decodeDracoFile(u,function(f){for(const g in f.attributes){const x=f.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}h(f)},o,c,Pi,d)})})}}class ky{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Cy{constructor(){this.name=et.KHR_MESH_QUANTIZATION}}class Vf extends fa{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,a=e*n*3+n;for(let r=0;r!==n;r++)t[r]=i[a+r];return t}interpolate_(e,t,i,n){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=n-t,h=(i-t)/u,d=h*h,f=d*h,g=e*c,x=g-c,p=-2*f+3*d,m=f-d,y=1-p,A=m-d+h;for(let S=0;S!==o;S++){const T=r[x+S+o],E=r[x+S+l]*u,_=r[g+S+o],b=r[g+S]*u;a[S]=y*T+A*E+p*_+m*b}return a}}const Iy=new Kt;class Py extends Vf{interpolate_(e,t,i,n){const a=super.interpolate_(e,t,i,n);return Iy.fromArray(a).normalize().toArray(a),a}}const Ui={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},na={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},sd={9728:ei,9729:oi,9984:Bd,9985:eo,9986:Ga,9987:Zi},ad={33071:_n,33648:lo,10497:ns},Tl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Tc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},jn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ly={CUBICSPLINE:void 0,LINEAR:nr,STEP:ir},Al={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ny(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Vi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:is})),s.DefaultMaterial}function vs(s,e,t){for(const i in t.extensions)s[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function fn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Dy(s,e,t){let i=!1,n=!1,a=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(n=!0),h.COLOR_0!==void 0&&(a=!0),i&&n&&a)break}if(!i&&!n&&!a)return Promise.resolve(s);const r=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(i){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;r.push(d)}if(n){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(d)}if(a){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return i&&(s.morphAttributes.position=u),n&&(s.morphAttributes.normal=h),a&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Uy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)s.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Fy(s){let e;const t=s.extensions&&s.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wl(t.attributes):e=s.indices+":"+wl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let i=0,n=s.targets.length;i<n;i++)e+=":"+wl(s.targets[i]);return e}function wl(s){let e="";const t=Object.keys(s).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+s[t[i]]+";";return e}function Ac(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Oy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const zy=new We;class By{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ly,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,a=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||a&&r<98?(this.textureLoader=new yg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ag(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,n=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(r){const o={scene:r[0][n.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:n.asset,parser:i,userData:{}};return vs(a,o,n),fn(o,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,a=t.length;n<a;n++){const r=t[n].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let n=0,a=e.length;n<a;n++){const r=e[n];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(i[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const n=i.clone(),a=(r,o)=>{const l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(const[c,u]of r.children.entries())a(u,o.children[c])};return a(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const n=e(t[i]);if(n)return n}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let n=0;n<t.length;n++){const a=e(t[n]);a&&i.push(a)}return i}getDependency(e,t){const i=e+":"+t;let n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":n=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(a,r){return i.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);const n=this.options;return new Promise(function(a,r){i.load(Ya.resolveURL(t.uri,n.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const n=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+n)})}loadAccessor(e){const t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){const r=Tl[n.type],o=na[n.componentType],l=n.normalized===!0,c=new o(n.count*r);return Promise.resolve(new Qt(c,r,l))}const a=[];return n.bufferView!==void 0?a.push(this.getDependency("bufferView",n.bufferView)):a.push(null),n.sparse!==void 0&&(a.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(a).then(function(r){const o=r[0],l=Tl[n.type],c=na[n.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=n.byteOffset||0,f=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,g=n.normalized===!0;let x,p;if(f&&f!==h){const m=Math.floor(d/f),y="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+m+":"+n.count;let A=t.cache.get(y);A||(x=new c(o,m*f,n.count*f/u),A=new rf(x,f/u),t.cache.add(y,A)),p=new rr(A,l,d%f/u,g)}else o===null?x=new c(n.count*l):x=new c(o,d,n.count*l),p=new Qt(x,l,g);if(n.sparse!==void 0){const m=Tl.SCALAR,y=na[n.sparse.indices.componentType],A=n.sparse.indices.byteOffset||0,S=n.sparse.values.byteOffset||0,T=new y(r[1],A,n.sparse.count*m),E=new c(r[2],S,n.sparse.count*l);o!==null&&(p=new Qt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let _=0,b=T.length;_<b;_++){const P=T[_];if(p.setX(P,E[_*l]),l>=2&&p.setY(P,E[_*l+1]),l>=3&&p.setZ(P,E[_*l+2]),l>=4&&p.setW(P,E[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,i=this.options,a=t.textures[e].source,r=t.images[a];let o=this.textureLoader;if(r.uri){const l=i.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,i){const n=this,a=this.json,r=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=r.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(a.samplers||{})[r.sampler]||{};return u.magFilter=sd[d.magFilter]||oi,u.minFilter=sd[d.minFilter]||Zi,u.wrapS=ad[d.wrapS]||ns,u.wrapT=ad[d.wrapT]||ns,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ei&&u.minFilter!==oi,n.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,n=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const r=n.images[e],o=self.URL||self.webkitURL;let l=r.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)u=i.getDependency("bufferView",r.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(r.bufferView!==void 0)l=i.getDependency("bufferView",r.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:r.mimeType});return l=o.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,g){let x=f;t.isImageBitmapLoader===!0&&(x=function(p){const m=new Yt(p);m.needsUpdate=!0,f(m)}),t.load(Ya.resolveURL(d,a.path),x,void 0,g)})})}const h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),fn(d,r),d.userData.mimeType=r.mimeType||Oy(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,i,n){const a=this;return this.getDependency("texture",i.index).then(function(r){if(!r)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(r=r.clone(),r.channel=i.texCoord),a.extensions[et.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=a.associations.get(r);r=a.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,l)}}return n!==void 0&&(r.colorSpace=n),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const n=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Ro,en.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new jc,en.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(n||a||r){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),a&&(l.vertexColors=!0),r&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Vi}loadMaterial(e){const t=this,i=this.json,n=this.extensions,a=i.materials[e];let r;const o={},l=a.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){const h=n[et.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),c.push(h.extendParams(o,a,t))}else{const h=a.pbrMetallicRoughness||{};if(o.color=new Ee(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Pi),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,ri)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=$i);const u=a.alphaMode||Al.OPAQUE;if(u===Al.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Al.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==Fn&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new Ge(1,1),a.normalTexture.scale!==void 0)){const h=a.normalTexture.scale;o.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&r!==Fn&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==Fn){const h=a.emissiveFactor;o.emissive=new Ee().setRGB(h[0],h[1],h[2],Pi)}return a.emissiveTexture!==void 0&&r!==Fn&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,ri)),Promise.all(c).then(function(){const h=new r(o);return a.name&&(h.name=a.name),fn(h,a),t.associations.set(h,{materials:e}),a.extensions&&vs(n,h,a),h})}createUniqueName(e){const t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,n=this.primitiveCache;function a(o){return i[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return rd(l,o,t)})}const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=Fy(c),h=n[u];if(h)r.push(h.promise);else{let d;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=a(c):d=rd(new $t,c,t),c.mode===Ui.TRIANGLE_STRIP?d=d.then(f=>td(f,Kd)):c.mode===Ui.TRIANGLE_FAN&&(d=d.then(f=>td(f,vc))),n[u]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){const t=this,i=this.json,n=this.extensions,a=i.meshes[e],r=a.primitives,o=[];for(let l=0,c=r.length;l<c;l++){const u=r[l].material===void 0?Ny(this.cache):this.getDependency("material",r[l].material);o.push(u)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){const x=u[f],p=r[f];let m;const y=c[f];if(p.mode===Ui.TRIANGLES||p.mode===Ui.TRIANGLE_STRIP||p.mode===Ui.TRIANGLE_FAN||p.mode===void 0){const A=a.isSkinnedMesh===!0,S=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");A&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=A&&S?new Km(x,y):new ot(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===Ui.LINES)m=new uf(x,y);else if(p.mode===Ui.LINE_STRIP)m=new Zc(x,y);else if(p.mode===Ui.LINE_LOOP)m=new Jm(x,y);else if(p.mode===Ui.POINTS)m=new Jc(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Uy(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),fn(m,a),p.extensions&&vs(n,m,p),t.assignFinalMaterial(m),h.push(m)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return a.extensions&&vs(n,h[0],a),h[0];const d=new pt;a.extensions&&vs(n,d,a),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t;const i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Ti(bm.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new iu(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),fn(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let n=0,a=t.joints.length;n<a;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){const a=n.pop(),r=n,o=[],l=[];for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h){o.push(h);const d=new We;a!==null&&d.fromArray(a.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Yc(o,l)})}loadAnimation(e){const t=this.json,i=this,n=t.animations[e],a=n.name?n.name:"animation_"+e,r=[],o=[],l=[],c=[],u=[];for(let h=0,d=n.channels.length;h<d;h++){const f=n.channels[h],g=n.samplers[f.sampler],x=f.target,p=x.node,m=n.parameters!==void 0?n.parameters[g.input]:g.input,y=n.parameters!==void 0?n.parameters[g.output]:g.output;x.node!==void 0&&(r.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),u.push(x))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],g=h[2],x=h[3],p=h[4],m=[];for(let A=0,S=d.length;A<S;A++){const T=d[A],E=f[A],_=g[A],b=x[A],P=p[A];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const w=i._createAnimationTracks(T,E,_,b,P);if(w)for(let N=0;N<w.length;N++)m.push(w[N])}const y=new ua(a,void 0,m);return fn(y,n),y})}createNodeMesh(e){const t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(a){const r=i._getNodeRef(i.meshCache,n.mesh,a);return n.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,c=n.weights.length;l<c;l++)o.morphTargetInfluences[l]=n.weights[l]}),r})}loadNode(e){const t=this.json,i=this,n=t.nodes[e],a=i._loadNodeShallow(e),r=[],o=n.children||[];for(let c=0,u=o.length;c<u;c++)r.push(i.getDependency("node",o[c]));const l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([a,Promise.all(r),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,zy)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){const f=u.userData.pivot,g=h[0];u.pivot=new L().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],r=a.name?n.createUniqueName(a.name):"",o=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(n.getDependency("camera",a.camera).then(function(c){return n._getNodeRef(n.cameraCache,a.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(a.isBone===!0?u=new cf:c.length>1?u=new pt:c.length===1?u=c[0]:u=new At,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(a.name&&(u.userData.name=a.name,u.name=r),fn(u,a),a.extensions&&vs(i,u,a),a.matrix!==void 0){const h=new We;h.fromArray(a.matrix),u.applyMatrix4(h)}else a.translation!==void 0&&u.position.fromArray(a.translation),a.rotation!==void 0&&u.quaternion.fromArray(a.rotation),a.scale!==void 0&&u.scale.fromArray(a.scale);if(!n.associations.has(u))n.associations.set(u,{});else if(a.mesh!==void 0&&n.meshCache.refs[a.mesh]>1){const h=n.associations.get(u);n.associations.set(u,{...h})}return n.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],n=this,a=new pt;i.name&&(a.name=n.createUniqueName(i.name)),fn(a,i),i.extensions&&vs(t,a,i);const r=i.nodes||[],o=[];for(let l=0,c=r.length;l<c;l++)o.push(n.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){const d=l[u];d.parent!==null?a.add(Ff(d)):a.add(d)}const c=u=>{const h=new Map;for(const[d,f]of n.associations)(d instanceof en||d instanceof Yt)&&h.set(d,f);return u.traverse(d=>{const f=n.associations.get(d);f!=null&&h.set(d,f)}),h};return n.associations=c(a),a})}_createAnimationTracks(e,t,i,n,a){const r=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}jn[a.path]===jn.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(jn[a.path]){case jn.weights:u=lr;break;case jn.rotation:u=cr;break;case jn.translation:case jn.scale:u=vo;break;default:i.itemSize===1?u=lr:u=vo;break}const h=n.interpolation!==void 0?Ly[n.interpolation]:nr,d=this._getArrayFromAccessor(i);for(let f=0,g=l.length;f<g;f++){const x=new u(l[f]+"."+jn[a.path],t.array,d,h);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),r.push(x)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Ac(t.constructor),n=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)n[a]=t[a]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const n=this instanceof cr?Py:Vf;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Vy(s,e,t){const i=e.attributes,n=new Vn;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(n.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){const u=Ac(na[o.componentType]);n.min.multiplyScalar(u),n.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const o=new L,l=new L;for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const x=Ac(na[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}s.boundingBox=n;const r=new bn;n.getCenter(r.center),r.radius=n.min.distanceTo(n.max)/2,s.boundingSphere=r}function rd(s,e,t){const i=e.attributes,n=[];function a(r,o){return t.getDependency("accessor",r).then(function(l){s.setAttribute(o,l)})}for(const r in i){const o=Tc[r]||r.toLowerCase();o in s.attributes||n.push(a(i[r],o))}if(e.indices!==void 0&&!s.index){const r=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});n.push(r)}return st.workingColorSpace!==Pi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),fn(s,e),Vy(s,e,t),Promise.all(n).then(function(){return e.targets!==void 0?Dy(s,e.targets,t):s})}function Gy(s){return kc(`../zvejyba3d/${s}.glb`)}const Hy=new zf;function Ii(s){return Hy.loadAsync(Gy(s))}function Mt(s){s.traverse(e=>{const t=e;if(t.isMesh){t.geometry.dispose();for(const i of Array.isArray(t.material)?t.material:[t.material]){for(const n of Object.values(i))n instanceof Yt&&n.dispose();i.dispose()}}})}const Wy=2.7,Nn=14,Rl={x:.56,y:-.72,tolis:.56},Xy=new L(0,-.12,-.06),qy=new Li(-1.1,.12,0,"YXZ"),Ky=Xy.clone().applyEuler(qy),Yy=-.36,$y=5;class Po{constructor(e=0){this.sluoksnis=e,this.pastatyk(55,16/9),this.grupe.add(this.pagrindas),this.pagrindas.rotation.order="YXZ";const t=new Vi({color:4015700,roughness:.38,metalness:.05}),i=new Vi({color:12106946,roughness:.35,metalness:.2});this.medziagos.push(t,i);let n=this.pagrindas;const a=Wy/Nn;for(let f=0;f<Nn;f+=1){const g=new At;f>0&&(g.position.y=a),n.add(g);const x=.016-.0125*f/Nn,p=.016-.0125*(f+1)/Nn,m=new es(p,x,a,6);if(m.translate(0,a/2,0),this.geometrijos.push(m),g.add(new ot(m,t)),f%3===2){const y=new eu(x*1.3,.0011,4,12);this.geometrijos.push(y);const A=new ot(y,i);A.position.set(0,a*.5,-x*1.6),g.add(A)}this.sanariai.push(g),n=g}this.virsune.position.y=a,n.add(this.virsune),this.rankena=new pt;const r=new es(.019,.017,.42,10);r.translate(0,-.21,0);const o=new Vi({color:10779471,roughness:.9}),l=new es(.038,.038,.03,18);l.rotateZ(Math.PI/2);const c=new Vi({color:5989488,roughness:.4,metalness:.6}),u=new es(.004,.004,.06,5);u.translate(0,.03,0);const h=new la(.008,8,6);h.translate(0,.06,0),this.geometrijos.push(r,l,u,h),this.medziagos.push(o,c),this.rankena.add(new ot(r,o));const d=new ot(l,c);d.position.set(0,-.12,-.05),this.rankena.add(d),this.ritesSukis.position.set(-.02,-.12,-.05),this.ritesSukis.add(new ot(u,c),new ot(h,o)),this.rankena.add(this.ritesSukis),this.pagrindas.add(this.rankena),this.aktyvus={sanariai:this.sanariai,virsune:this.virsune,rankenele:this.ritesSukis},this.nustatyk(0,0,0,0),this.iSluoksni(this.pagrindas)}sluoksnis;grupe=new pt;pagrindas=new pt;sanariai=[];virsune=new At;rankena;ritesSukis=new pt;geometrijos=[];medziagos=[];aktyvus;modelis=null;lygis=-1;nepavyko=new Set;isvaizda=null;apdaila=null;nuimkApdaila=null;sunaikinta=!1;varpelioPrasyta=!1;varpelioModelis=null;iSluoksni(e){e.traverse(t=>t.layers.set(this.sluoksnis))}get rankenosMatrica(){return this.pagrindas.matrixWorld}galvutesVieta(e){const{rankenele:t}=this.aktyvus,i=t.getObjectByName("rankeneles-galvute");return i?i.getWorldPosition(e):t.localToWorld(e.set(0,.06,0))}galoVieta(e){return this.pagrindas.localToWorld(e.set(0,Yy,0))}pastatyk(e,t){const i=Math.tan(e*Math.PI/360)*Rl.tolis;this.grupe.position.set(Rl.x*i*t,Rl.y*i,-.56).sub(Ky)}get modelioLygis(){return this.modelis?this.lygis:null}get uzdetaIsvaizda(){return this.nuimkApdaila?this.apdaila?.raktas??null:null}naudok(e,t){if(!this.sunaikinta&&(this.naudokIsvaizda(t),e!==this.lygis)){if(this.lygis=e,this.nepavyko.has(e)){this.rodykKodoMeskere();return}Ii(`meskere-${e}`).then(i=>{if(this.sunaikinta||e!==this.lygis){Mt(i.scene);return}this.uzdekModeli(i.scene)},()=>{this.nepavyko.add(e),e===this.lygis&&this.rodykKodoMeskere()})}}naudokIsvaizda(e){e!==this.isvaizda&&(this.isvaizda=e,this.pasalinkApdaila(),e&&Ii(`isvaizda-${e}`).then(t=>{if(this.sunaikinta||e!==this.isvaizda)return Mt(t.scene);this.apdaila={raktas:e,rinkinys:t.scene},this.papuosk()},()=>{}))}papuosk(){!this.modelis||!this.apdaila||this.nuimkApdaila||(this.nuimkApdaila=oy(this.modelis,ry(this.apdaila.rinkinys)))}pasalinkApdaila(){this.nuimkApdaila?.(),this.nuimkApdaila=null,this.apdaila&&Mt(this.apdaila.rinkinys),this.apdaila=null}uzdekModeli(e){const t=[];for(let a=0;a<Nn;a+=1){const r=e.getObjectByName(`sanarys${a}`);if(!r)return this.netinka(e);t.push(r)}const i=e.getObjectByName("virsune"),n=e.getObjectByName("rankenele");if(!i||!n)return this.netinka(e);e.traverse(a=>{a.frustumCulled=!1}),this.iSluoksni(e),this.pasalinkModeli(),this.modelis=e,this.pagrindas.add(e);for(const a of this.pagrindas.children)a!==e&&(a.visible=!1);this.aktyvus={sanariai:t,virsune:i,rankenele:n},this.papuosk(),this.pakabinkVarpeli()}netinka(e){console.warn(`Meškerės modelis ${this.lygis} be reikiamų sąnarių`),Mt(e),this.nepavyko.add(this.lygis),this.rodykKodoMeskere()}rodykKodoMeskere(){this.pasalinkModeli();for(const e of this.pagrindas.children)e.visible=!0;this.aktyvus={sanariai:this.sanariai,virsune:this.virsune,rankenele:this.ritesSukis},this.pakabinkVarpeli()}pasalinkModeli(){this.modelis&&(this.nuimkApdaila?.(),this.nuimkApdaila=null,this.varpelioModelis?.removeFromParent(),this.pagrindas.remove(this.modelis),Mt(this.modelis),this.modelis=null)}nustatyk(e,t,i,n){this.pagrindas.rotation.set(-1.1+e,.12-t*.6,-t*.5);let a=0;for(let r=0;r<Nn;r+=1)a+=((r+1)/Nn)**2;for(let r=0;r<Nn;r+=1){const o=((r+1)/Nn)**2/a;this.aktyvus.sanariai[r].rotation.set(-i*o,0,-n*o)}}nustatykRankoje(e,t){this.grupe.position.set(0,0,0),this.nustatyk(0,0,e,t),this.pagrindas.rotation.set(0,0,0)}varpelis(e,t,i){e&&!this.varpelioPrasyta&&(this.varpelioPrasyta=!0,Ii("varpelis").then(r=>{if(this.sunaikinta)return Mt(r.scene);this.varpelioModelis=r.scene,this.pakabinkVarpeli()},()=>{}));const n=this.varpelioModelis;if(!n)return;n.visible=e;const a=n.getObjectByName("skambutis");a&&(a.rotation.x=Math.sin(i*1.9)*.05+Math.sin(i*24)*.5*t)}pakabinkVarpeli(){this.varpelioModelis&&(this.iSluoksni(this.varpelioModelis),this.aktyvus.sanariai[$y].add(this.varpelioModelis))}sukRite(e){this.aktyvus.rankenele.rotation.x=e}virsunesVieta(e){return this.aktyvus.virsune.getWorldPosition(e)}sunaikink(){this.sunaikinta=!0,this.varpelioModelis?.removeFromParent(),this.varpelioModelis&&Mt(this.varpelioModelis),this.pasalinkModeli(),this.pasalinkApdaila();for(const e of this.geometrijos)e.dispose();for(const e of this.medziagos)e.dispose()}}const hn=40,jy=1.15,od=11846604,Zy=.55;function Jy(s,e,t){return 2*Math.tan(e*Math.PI/360)*s*jy/Math.max(1,t)}class Lo{mesh;pozicijos;taskai=[];a=new L;b=new L;c=new L;medziaga;constructor(){this.pozicijos=new Float32Array(hn*2*3);const e=new $t;e.setAttribute("position",new Qt(this.pozicijos,3));const t=new Float32Array(hn*2*4).fill(1);for(let n=0;n<hn*2;n+=1)t[n*4+3]=1-.6*(Math.floor(n/2)/(hn-1));e.setAttribute("color",new Qt(t,4));const i=[];for(let n=0;n<hn-1;n+=1){const a=n*2;i.push(a,a+1,a+2,a+1,a+3,a+2)}e.setIndex(i),this.medziaga=new Fn({color:od,vertexColors:!0,transparent:!0,opacity:Zy,side:$i,depthWrite:!1}),this.mesh=new ot(e,this.medziaga),this.mesh.frustumCulled=!1;for(let n=0;n<hn;n+=1)this.taskai.push(new L)}atnaujink(e,t,i,n,a,r){this.medziaga.color.setHex(od).multiplyScalar(1-.7*a);const o=t.y<.1,l=o?Math.max(0,t.y):t.y;o&&(i=Math.min(i,Math.max(0,e.y-n.position.y)/4));for(let u=0;u<hn;u+=1){const h=u/(hn-1);this.taskai[u].lerpVectors(e,t,h),this.taskai[u].y=Math.max(0,e.y+(l-e.y)*h-i*4*h*(1-h))}const c=n.getWorldPosition(this.c);for(let u=0;u<hn;u+=1){const h=this.taskai[u],d=this.taskai[Math.min(hn-1,u+1)],f=this.taskai[Math.max(0,u-1)];this.a.subVectors(d,f).normalize(),this.b.subVectors(c,h);const g=Jy(this.b.length(),n.fov,r);this.b.normalize(),this.a.cross(this.b).normalize().multiplyScalar(g/2),this.pozicijos.set([h.x-this.a.x,h.y-this.a.y,h.z-this.a.z,h.x+this.a.x,h.y+this.a.y,h.z+this.a.z],u*6)}this.mesh.geometry.getAttribute("position").needsUpdate=!0}sunaikink(){this.mesh.geometry.dispose(),this.medziaga.dispose()}}const Qy=6,eS=.5;function ji(s){return eS*Math.pow(Math.max(1,s/Qy),.65)}const pn=.1,gn={nuo:.262,aukstis:.082,plotis:.027},ld={plotis:.0025,aukstis:.013},tS=600,cd=new Ee(16734720),iS=new Ee(16754768),nS=(s,e)=>2*Math.tan(e*Math.PI/360)*s;function Gf(s,e,t){const i=Math.max(1,s),n=Math.max(1,tS/Math.max(1,t)),a=r=>n*nS(i,e)*Math.pow(20/i,i>20?r:.1)/ji(i);return{plotis:Math.max(1,ld.plotis*a(.15)/gn.plotis),aukstis:Math.max(1,ld.aukstis*a(.35)/gn.aukstis)}}function sS(s,e,t){return ji(s)*(gn.nuo+gn.aukstis*Gf(s,e,t).aukstis)}class No{grupe=new pt;geometrijos=[];medziagos=[];kodoDalys=[];galiukoMedziaga=new Fn({color:cd,toneMapped:!1,fog:!1});galiukas;modelis=null;sunaikinta=!1;constructor(){const e=new la(.09,14,8,0,Math.PI*2,0,Math.PI/2),t=new la(.09,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2);t.scale(1,1.8,1);const i=new es(.012,.016,.32,6);i.translate(0,.16,0);const n=new es(gn.plotis/2,gn.plotis/2,gn.aukstis,8);n.translate(0,gn.nuo+gn.aukstis/2,0),this.geometrijos.push(e,t,i,n);const a=new Vi({color:15217692,roughness:.4,emissive:new Ee(3803136)}),r=new Vi({color:16052712,roughness:.5});this.medziagos.push(a,r),this.galiukas=new ot(n,this.galiukoMedziaga),this.kodoDalys.push(new ot(e,a),new ot(t,r),new ot(i,a),this.galiukas),this.grupe.add(...this.kodoDalys),Ii("plude").then(o=>{if(this.sunaikinta){Mt(o.scene);return}this.modelis=o.scene,this.grupe.add(o.scene);for(const l of this.kodoDalys)l.visible=!1;o.scene.traverse(l=>{!(l instanceof ot)||l.material.name!=="PludeSviecianti"||(this.medziagos.push(l.material),l.material=this.galiukoMedziaga,this.galiukas=l)})},()=>{})}get ikelta(){return this.modelis!==null}padek(e,t,i,n,a){const r=e.distanceTo(t),o=ji(r);this.grupe.position.copy(e),this.grupe.scale.setScalar(o);const l=Gf(r,i,a);this.galiukas.scale.set(l.plotis,l.aukstis,l.plotis),this.galiukas.position.y=gn.nuo*(1-l.aukstis),this.galiukoMedziaga.color.lerpColors(cd,iS,n)}sunaikink(){this.sunaikinta=!0,this.modelis&&Mt(this.modelis);for(const e of this.geometrijos)e.dispose();for(const e of this.medziagos)e.dispose();this.galiukoMedziaga.dispose()}}const Yr={x:-.49,y:.495,z:-.8,kryptis:.6};class aS{constructor(e,t){this.valtis=e,this.scena=t,this.meskere.grupe.rotation.x=-Math.PI/2,this.grupe.position.set(Yr.x,Yr.y,Yr.z),this.grupe.rotation.y=Yr.kryptis,this.grupe.visible=this.valas.mesh.visible=this.plude.grupe.visible=!1,e.add(this.grupe),t.add(this.valas.mesh,this.plude.grupe)}valtis;scena;grupe=new pt;meskere=new Po;valas=new Lo;plude=new No;lizdas=null;prasyta=!1;sunaikinta=!1;kitasRatilas=0;virsune=new L;krauk(){this.prasyta||(this.prasyta=!0,Ii("stovas-valtis").then(e=>{if(this.sunaikinta)return Mt(e.scene);this.grupe.add(e.scene),this.lizdas=e.scene.getObjectByName("lizdas")??e.scene,this.lizdas.add(this.meskere.grupe)},()=>{}))}get rodoma(){return this.plude.grupe.visible}atnaujink(e,t,i,n){e&&this.krauk();const a=e!==null&&t&&this.lizdas!==null;if(this.grupe.visible=this.valas.mesh.visible=this.plude.grupe.visible=a,!e||!a)return;this.meskere.naudok(e.meskere,e.isvaizda),this.meskere.nustatykRankoje(e.kimba?.32+Math.abs(Math.sin(n.laikas*9))*.3:.05,0),this.valtis.updateWorldMatrix(!0,!0),this.meskere.virsunesVieta(this.virsune);const r=i.distanceTo(n.kamera.position);i.y=e.kimba?-.4-Math.abs(Math.sin(n.laikas*13))*.06:Math.sin(n.laikas*2+2)*.012-pn*ji(r),e.kimba&&n.dabar>=this.kitasRatilas&&(this.kitasRatilas=n.dabar+300,n.ratilai.ismesk(i.x,i.z,.6,1,.4)),this.plude.padek(i,n.kamera.position,n.kamera.fov,n.naktis,n.ekranoAukstis),this.plude.grupe.rotation.z=Math.sin(n.laikas*1.5+1)*.06,this.valas.atnaujink(this.virsune,i,e.kimba?.03:.2,n.kamera,n.naktis,n.ekranoAukstis)}sunaikink(){this.sunaikinta=!0,this.scena.remove(this.valas.mesh,this.plude.grupe),this.meskere.sunaikink(),this.valas.sunaikink(),this.plude.sunaikink()}}const rS=1.46,oS=new L(0,0,-1);class Hf{constructor(e=0,t=null){this.sluoksnis=e,this.vanduo=t,this.grupe.visible=!1}sluoksnis;vanduo;grupe=new pt;lankas=null;tinklas=null;kaire=null;prasyta=!1;sunaikinta=!1;zemyn=new L;q=new Kt;q2=new Kt;posukis=new Li(0,0,0,"YXZ");krauk(){this.prasyta||(this.prasyta=!0,Ii("graibstas").then(({scene:e})=>{const[t,i,n]=["lankas","tinklas","kaires-vieta"].map(a=>e.getObjectByName(a)??null);if(this.sunaikinta||!t||!i||!n)return Mt(e);[this.lankas,this.tinklas,this.kaire]=[t,i,n],e.traverse(a=>{a.frustumCulled=!1,a.layers.set(this.sluoksnis);const r=a.material;r&&this.vanduo&&(r.clippingPlanes=[this.vanduo])}),this.grupe.add(e)},()=>{}))}get yra(){return this.lankas!==null}lankoVieta(e){return this.lankas?this.lankas.getWorldPosition(e):this.grupe.getWorldPosition(e)}nukreipk(e,t,i,n){const a=this.lankas?.position.y??rS,r=Math.max(-.95,Math.min(.95,(n-t.y)/a));this.posukis.set(-Math.acos(r),-i,0),this.grupe.position.copy(e.worldToLocal(this.zemyn.copy(t))),this.grupe.quaternion.copy(e.getWorldQuaternion(this.q).invert()).multiply(this.q2.setFromEuler(this.posukis))}get kairesMatrica(){return this.kaire?.matrixWorld??null}atnaujink(){const e=this.tinklas;e&&(this.grupe.updateWorldMatrix(!0,!0),e.parent.getWorldQuaternion(this.q).invert(),e.quaternion.setFromUnitVectors(oS,this.zemyn.set(0,-1,0).applyQuaternion(this.q).normalize()),e.updateMatrixWorld(!0))}sunaikink(){this.sunaikinta=!0,this.grupe.removeFromParent(),Mt(this.grupe)}}const Xs=[.42,0,0],ud=[-.12,.12,-.2],hd=[-.14,.33,-.22],dd=[.56,-.02,.05],fd=[.46,-.05,.03],pd=.2;function lS(s,e){if(s===null)return Xs;const t=e?[[0,Xs],[300,ud],[oo,hd],[900,dd],[1200,fd],[Ss+350,fd],[Ss+800,Xs]]:[[0,Xs],[300,ud],[oo,hd],[800,dd],[1200,Xs]],i=t.findIndex(([u])=>u>s);if(i<=0)return Xs;const[[n,a],[r,o]]=[t[i-1],t[i]],l=(s-n)/(r-n),c=l*l*(3-2*l);return a.map((u,h)=>u+(o[h]-u)*c)}const cS=new Set(["pleksne","otas"]),uS=.1;function hS(s){return kc(`../zuvys3d/${s}.glb`)}const So=s=>s.replace(/^legenda_/,"");function dS(s,e){const t=So(e),i=t!==e,n=Td(t),a=n==="ungurine"?1.9:n==="lydeka"||n==="ersketas"?1.3:n==="diskas"||n==="plokscia"?.8:i&&n==="samas"?1.3:1;return Math.max(.1,Math.min(i?2.2:1.6,.38*Math.cbrt(Math.max(.02,s))*a))}class wc{kunas=new pt;seselis={x:0,z:0,kursas:0,ilgis:.4,plotis:.1,ryskumas:0};dabartine="";ilgis=.4;krovejas=new zf;modeliai=new Map;kraunami=new Set;medziagos=[];sunaikinta=!1;rusis="";kg=0;modelis=null;ziotys=null;maisytuvas=null;klipai=[];veiksmas=null;judesys="plaukia";judesioTrukme=0;kabo=!1;kampai=new Li;constructor(){this.kunas.visible=!1}pasiruosk(e,t){const i=`${e}|${t.toFixed(2)}`;i!==this.dabartine&&(this.dabartine=i,this.rusis=e,this.kg=t,this.lipdyk())}judek(e,t=!1,i=0){e===this.judesys&&!t||(this.judesys=e,this.judesioTrukme=i,this.pritaikykJudesi())}kabok(e){e!==this.kabo&&(this.kabo=e,this.paguldyk())}paguldyk(){this.modelis&&(this.modelis.rotation.x=cS.has(this.rusis)&&!this.kabo?-Math.PI/2:0)}gulekVandenyje(e,t,i){this.kunas.position.set(e.x,Math.sin(i*1.9)*.015-.01,e.z),this.pastatyk(t,1.25+Math.sin(i*1.3)*.12,Math.sin(i*2.3)*.05)}gulekGraibste(e,t,i){this.kunas.position.set(e.x,e.y-.14,e.z),this.pastatyk(t,1.05+Math.sin(i*5)*.14,.3+Math.sin(i*7)*.06)}pastatyk(e,t,i){this.kunas.quaternion.setFromEuler(this.kampai.set(t,Math.PI/2-e,i,"YXZ")),this.kunas.visible=!0,this.kabok(!1),this.judek("guli"),this.seselioRyskumas(0)}atnaujink(e){this.maisytuvas?.update(e)}ziociuVieta(e){return this.kunas.updateMatrixWorld(!0),this.ziotys?this.ziotys.getWorldPosition(e):this.kunas.localToWorld(e.set(this.ilgis*.5,0,0))}lipdyk(){this.isvalyk();const e=this.rusis,t=dS(this.kg,e);this.ilgis=t;const i=t*np(So(e)),a=Td(So(e))==="plokscia"?i*.25:i*.48;this.seselis.ilgis=t*1.15,this.seselis.plotis=a*.9+t*.08;const r=this.modeliai.get(e);if(r){this.dekModeli(r,t);return}this.krauk(e)}naktis(e){for(const t of this.medziagos)t.emissiveIntensity=uS*e}yra(e){return this.modeliai.has(e)}krauk(e){this.modeliai.has(e)||this.kraunami.has(e)||(this.kraunami.add(e),this.krovejas.loadAsync(hS(e)).then(t=>{t.scene.traverse(i=>{!(i instanceof ot)||!(i.material instanceof Vi)||!i.material.map||(i.material.emissiveMap=i.material.map,i.material.emissive=new Ee(16777215),i.material.emissiveIntensity=0,this.medziagos.push(i.material))}),this.modeliai.set(e,t)},()=>{}).finally(()=>{if(this.kraunami.delete(e),this.sunaikinta){const t=this.modeliai.get(e);t&&Mt(t.scene);return}this.rusis===e&&this.modeliai.get(e)&&this.lipdyk()}))}dekModeli(e,t){const i=Ff(e.scene);i.traverse(a=>{a.frustumCulled=!1});const n=new pt;n.add(i),n.scale.setScalar(t),this.kunas.add(n),this.modelis=n,this.paguldyk(),this.ziotys=i.getObjectByName("ziotys")??null,this.maisytuvas=new au(i),this.klipai=e.animations,this.veiksmas=null,this.pritaikykJudesi()}pritaikykJudesi(){if(!this.maisytuvas)return;const e=ua.findByName(this.klipai,this.judesys);if(!e)return;const t=this.maisytuvas.clipAction(e);t.reset(),t.enabled=!0,this.judesys==="sokteli"?(t.setLoop(zc,1),t.clampWhenFinished=!0):t.setLoop(Bc,1/0),t.timeScale=this.judesioTrukme>0?e.duration/this.judesioTrukme:1,this.veiksmas&&this.veiksmas!==t&&t.crossFadeFrom(this.veiksmas,.15,!1),t.play(),this.veiksmas=t}seselioRyskumas(e){this.seselis.ryskumas=e>.01?e:0}isvalyk(){for(const e of[...this.kunas.children])this.kunas.remove(e);this.maisytuvas?.stopAllAction(),this.maisytuvas=null,this.modelis=null,this.ziotys=null,this.veiksmas=null}sunaikink(){this.sunaikinta=!0,this.isvalyk();for(const e of this.modeliai.values())Mt(e.scene);this.modeliai.clear()}}const $r=.7,fS=1.05,pS=Ss+500,mS=250,gS=720;function _S(s){return s==="skrenda"?"meta":s==="kimba"||s==="kova"?"traukia":s==="istraukia"?"laiko":"ramus"}function qs(s,e,t,i){return s+(e-s)*Math.min(1,t*i)}const vS=new L(0,-1,0),xS=.16;class MS{constructor(e,t,i,n){this.id=e,this.scena=t,this.vieta={...n},this.valtis.visible=!1,this.valas.mesh.visible=!1,this.plude.grupe.visible=!1,this.stovas=new aS(this.valtis,t),t.add(this.valtis,this.valas.mesh,this.plude.grupe,this.zuvis.kunas),this.zyme.className="z3-draugas",this.zymesDydis.observe(this.zyme),this.vardas.className="z3-draugo-vardas",this.zinute.className="z3-draugo-zinute",this.zyme.append(this.zinute,this.vardas),i.appendChild(this.zyme),Ii("valtis").then(a=>{if(this.sunaikinta)return Mt(a.scene);this.valtis.add(a.scene),this.yraValtis=!0},()=>{})}id;scena;valtis=new pt;meskere=new Po;valas=new Lo;plude=new No;zuvis=new wc;zyme=document.createElement("div");vardas=document.createElement("div");zinute=document.createElement("div");stovas;zmogus=null;zmogausLytis="";isvaizda="";ranka=null;zuviesVieta=null;maisytuvas=null;klipai=[];klipas="";veiksmas=null;yraValtis=!1;sunaikinta=!1;vieta;zymesPlotis=0;zymesDydis=new ResizeObserver(([e])=>{this.zymesPlotis=e.contentRect.width});faze="";kovosAtstumas=10;pludesAtstumas=12;lenkimas=.04;graibstas=null;kelione=null;kelionesTikslas={x:0,z:0,pasukta:0};semta=0;semiaNuo=-1e9;purslaiLaukia=[];kitaBanga=0;trauka=0;buvo={x:0,z:0};nukrito=!0;kitasRatilas=0;fazesPoslinkis=Math.random()*10;a=new L;b=new L;virsune=new L;galas=new L;lankas=new L;q=new Kt;lankoVieta(e){return!this.kelione||!this.graibstas?.yra?!1:(this.graibstas.lankoVieta(e),!0)}plauk(e,t,i){if(t){this.kelionesTikslas=t;const n=this.kelione;if(!n)this.kelione={nuo:i,griztaNuo:null,trukme:sp(e.valtis)};else if(n.griztaNuo!==null){const a=Math.max(0,Math.min(n.trukme,n.griztaNuo-n.nuo)-(i-n.griztaNuo));this.kelione={nuo:i-a,griztaNuo:null,trukme:n.trukme}}}else this.kelione?.griztaNuo===null&&i-this.semiaNuo>pS&&(this.kelione.griztaNuo=i);return this.kelione&&_p(this.kelione,i)&&(this.kelione=null),this.kelione?kd(this.vieta,this.kelionesTikslas,this.kelione,i):this.vieta}bangok(e,t,i){const[n,a]=[t-this.buvo.x,i-this.buvo.z];this.buvo.x=t,this.buvo.z=i;const r=Math.hypot(n,a)/Math.max(e.dt,.001);if(r<.25||r>30)return;const o=Math.atan2(n,-a),l=this.valtis.position;e.pedsakas.padek(l.x+Math.sin(o)*1.5,l.z-Math.cos(o)*1.5,o,5.5,2.2),e.pedsakas.atnaujink(e.dt,Math.min(.7,r*.35)),!(e.dabar<this.kitaBanga)&&(this.kitaBanga=e.dabar+260,e.ratilai.ismesk(l.x+Math.sin(o)*1.2,l.z-Math.cos(o)*1.2,1.6,1.5,.35))}atnaujink(e,t,i,n,a,r){const{dabar:o,dt:l,laikas:c}=i;this.aprenk(e.personazas),this.meskere.naudok(e.meskere,e.isvaizda),this.vieta.x=qs(this.vieta.x,t.x,2,l),this.vieta.z=qs(this.vieta.z,t.z,2,l),this.vieta.pasukta=t.pasukta;const u=c+this.fazesPoslinkis,h=this.plauk(e,n,o);this.valtis.position.set(h.x-i.as.x,Math.sin(u*1.1)*.02,h.z-i.as.z),this.valtis.rotation.set(Math.sin(u*.9)*.015,-h.pasukta+Math.sin(u*.23)*.06,Math.sin(u*1.3)*.025),this.bangok(i,h.x,h.z),e.semta!==this.semta&&(e.semta>this.semta&&this.kelione&&(this.semiaNuo=o,this.purslaiLaukia=[o+mS,o+gS]),this.semta=e.semta);const d=(o-e.fazesPradzia)/1e3;e.faze!==this.faze&&this.naujaFaze(e,i);const f=e.faze==="istraukia"&&e.semejas!==null&&d*1e3<Ss;this.grok(this.kelione?o-this.semiaNuo<ap?"semia":"graibstas":f?"ramus":_S(e.faze)),this.maisytuvas?.update(l);const g=this.yraValtis&&this.ranka!==null;this.valtis.visible=g;const x=e.faze==="kova"||e.faze==="kimba",p=e.faze==="kova"?.75+Math.sin(u*3)*.2:e.faze==="kimba"?.25:.05;this.lenkimas=qs(this.lenkimas,p,6,l),this.meskere.nustatykRankoje(this.lenkimas,0),this.imkGraibsta(),this.klipas==="traukia"&&this.veiksmas&&this.meskere.sukRite(this.veiksmas.time*Math.PI*2),this.ranka?(this.valtis.updateWorldMatrix(!0,!0),this.a.copy(vS).applyQuaternion(this.ranka.getWorldQuaternion(this.q).invert()),this.meskere.grupe.rotation.y=Math.atan2(-this.a.x,-this.a.z),this.meskere.grupe.updateWorldMatrix(!1,!0),this.meskere.virsunesVieta(this.virsune)):this.virsune.set(this.valtis.position.x,1.6,this.valtis.position.z),this.valas.mesh.visible=!1,this.plude.grupe.visible=!1,this.zuvis.kunas.visible=!1,this.zuvis.atnaujink(l),this.graibstas?.atnaujink(),this.taskykis(i);const m=t.meta+(e.pludesVieta?.kampas??0)*.15,y=(E,_,b)=>b.set(this.valtis.position.x+Math.sin(m+_)*E,0,this.valtis.position.z-Math.cos(m+_)*E);e.antra&&y(Math.max(1.5,e.antra.atstumas*$r),e.antra.kampas*.15-(e.pludesVieta?.kampas??0)*.15-xS,this.b),this.stovas.atnaujink(this.kelione?null:e.antra,g,this.b,i);let A=.1,S=!0,T=!0;switch(e.faze){case"laukia":case"nutruko":{this.galas.copy(this.virsune),this.galas.y=Math.max(.05,this.galas.y-.7),this.galas.x+=Math.sin(u*1.3)*.04,A=0,T=g&&e.faze==="laukia";break}case"skrenda":{const E=e.pludesVieta?.atstumas??12,_=Math.min(1,d/wd(E));y(E*$r,0,this.b),this.galas.lerpVectors(this.virsune,this.b,_),this.galas.y+=(1.6+E*.09)*4*_*(1-_),A=.1+_*.3,_>=1&&!this.nukrito&&(this.nukrito=!0,i.ratilai.ismesk(this.b.x,this.b.z,1.3,1.6,.5),i.purslai.pliumpt(this.b.x,.02,this.b.z,8,.6));break}case"plaukia":case"kimba":case"paleido":{this.pludesAtstumas=qs(this.pludesAtstumas,e.kova??e.pludesVieta?.atstumas??12,1.6,l);const E=this.pludesAtstumas*$r;y(Math.max(1.5,E),0,this.galas),this.galas.y=Math.sin(u*2.1)*.012-pn*ji(this.galas.distanceTo(i.kamera.position)),e.faze==="kimba"&&(this.galas.y=-.4-Math.abs(Math.sin(d*13))*.06,this.bangele(i,.6,280)),A=.08+E*.015;break}case"kova":{this.kovosAtstumas=qs(this.kovosAtstumas,e.kova??this.kovosAtstumas,1.6,l);const E=Math.sin(u*.8)*.1+Math.sin(u*2.1)*.04;if(y(Math.max(1.4,this.kovosAtstumas*$r),E,this.galas),this.galas.y=-.1+Math.sin(u*11)*.02,A=.03,this.trauka=qs(this.trauka,a?e.semti?1:e.bega||this.kovosAtstumas>Ad+1?.25:.8:0,3,l),a&&(this.galas.x+=(a.x-this.galas.x)*this.trauka,this.galas.z+=(a.z-this.galas.z)*this.trauka),a&&e.zuvis&&(a.graibste||e.semti&&this.trauka>.85)){const _=Math.atan2(this.valtis.position.x-this.galas.x,this.galas.z-this.valtis.position.z);this.zuvis.pasiruosk(e.zuvis.rusis,e.zuvis.kg),this.zuvis.kunas.scale.setScalar(1),a.graibste&&r("man",this.lankas)?this.zuvis.gulekGraibste(this.lankas,_,c):this.zuvis.gulekVandenyje(this.galas,_,c),this.zuvis.ziociuVieta(this.galas),T=!1,this.bangele(i,.6,700);break}this.bangele(i,.9,320);break}case"istraukia":{if(T=!1,!e.zuvis||!g){S=!1;break}if(this.zuvis.pasiruosk(e.zuvis.rusis,e.zuvis.kg),A=0,f&&r(e.semejas,this.lankas)){this.zuvis.kunas.scale.setScalar(1),this.zuvis.gulekGraibste(this.lankas,Math.atan2(this.valtis.position.x-this.lankas.x,this.lankas.z-this.valtis.position.z),c),this.zuvis.ziociuVieta(this.galas);break}const E=Math.min(1,fS/Math.max(.01,this.zuvis.ilgis)),_=this.zuvis.kunas;_.scale.setScalar(E),(this.zuviesVieta??this.ranka).getWorldPosition(this.a),_.position.copy(this.a),_.position.y-=this.zuvis.ilgis*E*.5,_.rotation.set(Math.sin(u*6)*.12,Math.sin(u*1.9)*.4,Math.PI/2-.1),_.visible=!0,this.zuvis.judek("kovoja"),this.zuvis.kabok(!0),this.zuvis.ziociuVieta(this.galas);break}}this.kelione&&(T=S=!1),this.plude.grupe.visible=T,this.plude.padek(this.galas,i.kamera.position,i.kamera.fov,i.naktis,i.ekranoAukstis),this.plude.grupe.rotation.z=Math.sin(u*1.7)*.06,this.valas.mesh.visible=g&&S,this.valas.mesh.visible&&this.valas.atnaujink(this.virsune,this.galas,A,i.kamera,i.naktis,i.ekranoAukstis),x||(this.kitasRatilas=0),this.rodykZyme(e,i.kamera,g)}imkGraibsta(){this.meskere.grupe.visible=!this.kelione,this.kelione&&(this.graibstas??=new Hf,this.graibstas.krauk(),this.ranka&&this.graibstas.grupe.parent!==this.ranka&&this.ranka.add(this.graibstas.grupe)),this.graibstas&&(this.graibstas.grupe.visible=this.kelione!==null)}taskykis(e){if(this.purslaiLaukia.length===0||e.dabar<this.purslaiLaukia[0])return;const t=this.purslaiLaukia.length===1;this.purslaiLaukia.shift(),this.lankoVieta(this.lankas)&&(e.purslai.pliumpt(this.lankas.x,.05,this.lankas.z,t?26:12,t?.9:.6),e.ratilai.ismesk(this.lankas.x,this.lankas.z,t?1.7:1.1,1.5,.6))}bangele(e,t,i){e.dabar<this.kitasRatilas||(this.kitasRatilas=e.dabar+i,e.ratilai.ismesk(this.galas.x,this.galas.z,t,1,.4))}naujaFaze(e,t){const i=this.faze;this.faze=e.faze,this.nukrito=e.faze!=="skrenda",i!=="plaukia"&&i!=="kimba"&&(this.pludesAtstumas=e.kova??e.pludesVieta?.atstumas??12),e.faze==="kova"&&(this.kovosAtstumas=e.kova??e.pludesVieta?.atstumas??10),e.faze!=="kova"&&e.faze!=="istraukia"&&(this.trauka=0),e.faze==="istraukia"&&i&&e.semejas===null&&(t.purslai.pliumpt(this.galas.x,.05,this.galas.z,24,1),t.ratilai.ismesk(this.galas.x,this.galas.z,1.8,1.5,.6))}aprenk(e){if(e.lytis!==this.zmogausLytis&&(this.zmogausLytis=e.lytis,this.isvaizda="",Ii(`zvejys-${e.lytis}`).then(n=>{if(this.sunaikinta||e.lytis!==this.zmogausLytis)return Mt(n.scene);this.pasalinkZmogu(),this.zmogus=n.scene,n.scene.traverse(a=>{a.frustumCulled=!1}),this.klipai=n.animations,this.maisytuvas=new au(n.scene),this.klipas="",this.ranka=n.scene.getObjectByName("meskeres-vieta")??null,this.zuviesVieta=n.scene.getObjectByName("zuvies-vieta")??null,this.ranka?.add(this.meskere.grupe),this.valtis.add(n.scene)},()=>{})),!this.zmogus)return;const t=JSON.stringify(e);if(t===this.isvaizda)return;this.isvaizda=t;const i={oda:e.oda,plaukai:e.plauku,marskiniai:e.marskiniu,kelnes:e.kelniu,kepure:e.kepures};this.zmogus.traverse(n=>{const a=/^(plaukai|kepure)-([1-3])$/.exec(n.name);a&&(n.visible=Number(a[2])===(a[1]==="plaukai"?e.plaukai:e.kepure));const r=n;if(r.isMesh){r.morphTargetInfluences&&(r.morphTargetInfluences[0]=e.kepure>0?1:0);for(const o of Array.isArray(r.material)?r.material:[r.material]){const l=i[o.name];l&&o.color?.set(l)}}})}pasalinkZmogu(){this.zmogus&&(this.meskere.grupe.removeFromParent(),this.graibstas?.grupe.removeFromParent(),this.maisytuvas?.stopAllAction(),this.zmogus.removeFromParent(),Mt(this.zmogus),this.zmogus=this.ranka=this.zuviesVieta=null,this.maisytuvas=null,this.veiksmas=null)}grok(e){if(!this.maisytuvas||e===this.klipas)return;this.klipas=e;const t=ua.findByName(this.klipai,e)??ua.findByName(this.klipai,"ramus");if(!t)return;const i=this.maisytuvas.clipAction(t);i!==this.veiksmas&&(i.reset(),e==="meta"||e==="semia"?(i.setLoop(zc,1),i.clampWhenFinished=!0):i.setLoop(Bc,1/0),this.veiksmas&&i.crossFadeFrom(this.veiksmas,.25,!1),i.play(),this.veiksmas=i)}rodykZyme(e,t,i){const n=`${e.kalba}|${e.toli}|${e.vardas}`;this.vardas.dataset.parasas!==n&&(this.vardas.dataset.parasas=n,this.vardas.replaceChildren(...e.kalba?[rp("mikrofonas")," "]:[],e.toli?`${e.vardas} (ūkyje)`:e.vardas)),op(this.zinute,e.zinute),this.zinute.hidden=e.zinute==="",this.zyme.classList.toggle("kalba",e.kalba),this.zyme.dataset.ikelta=String(i),this.zyme.dataset.faze=e.faze,this.a.set(this.valtis.position.x,1.75,this.valtis.position.z).project(t);const a=this.a.z>1;if(this.zyme.hidden=a,a)return;const r=Math.min(50,Math.max(9,(this.zymesPlotis/2+6)/window.innerWidth*100)),o=Math.max(r,Math.min(100-r,(this.a.x+1)/2*100)),l=Math.max(16,Math.min(80,(1-this.a.y)/2*100));this.zyme.style.left=`${o.toFixed(2)}%`,this.zyme.style.top=`${l.toFixed(2)}%`}sunaikink(){this.sunaikinta=!0,this.pasalinkZmogu(),this.scena.remove(this.valtis,this.valas.mesh,this.plude.grupe,this.zuvis.kunas),Mt(this.valtis),this.stovas.sunaikink(),this.meskere.sunaikink(),this.graibstas?.sunaikink(),this.valas.sunaikink(),this.plude.sunaikink(),this.zuvis.sunaikink(),this.zymesDydis.disconnect(),this.zyme.remove()}}class yS{constructor(e){this.virsus=e}virsus;grupe=new pt;draugai=new Map;atnaujink(e,t){for(const[l,c]of this.draugai)e.some(u=>u.id===l)||(c.sunaikink(),this.draugai.delete(l));if(e.length===0)return;const i=new Map(e.map(l=>[l.id,Nl(l.valtis,t.pusePlocio)])),n=new Map,a=new Map;for(const l of e){const c=i.get(l.id),u=l.padeda===null?void 0:i.get(l.padeda),h=l.padeda==="man"?Rd(c,t.pusePlocio):u?gp(c,{...u,pasukta:u.meta},3.8,.6):null;h&&(n.set(l.id,h),a.set(l.padeda,{x:h.semia.x-t.as.x,z:h.semia.z-t.as.z,graibste:!1}))}const{padedu:r}=t;r&&a.set(r.kam,{x:r.semia.x,z:r.semia.z,graibste:r.graibste});const o=(l,c)=>l!=="man"?this.lankoVieta(l,c):(r&&c.copy(r.lankas),r!==null);for(const l of e){const c=i.get(l.id),u=r?.kam===l.id?{...c,pasukta:r.vieta.pasukta}:c;let h=this.draugai.get(l.id);h||(h=new MS(l.id,this.grupe,this.virsus,u),this.draugai.set(l.id,h)),h.atnaujink(l,u,t,n.get(l.id)?.valtis??null,a.get(l.id)??null,o)}}lankoVieta(e,t){return this.draugai.get(e)?.lankoVieta(t)??!1}sunaikink(){for(const e of this.draugai.values())e.sunaikink();this.draugai.clear()}}const SS=.35;function bS(s){return Math.max(1,s*.65)}const ES=.65;class TS{grupe=new pt;modeliai=new Map;prasyta=new Set;medziagos=[];uodega=null;rodoma=null;sunaikinta=!1;constructor(){this.grupe.name="blizge",this.grupe.visible=!1}get modelis(){return this.grupe.visible&&this.rodoma&&this.modeliai.has(this.rodoma)?this.rodoma:null}rodyk(e){if(e&&!this.prasyta.has(e)&&(this.prasyta.add(e),Ii(e).then(t=>{if(this.sunaikinta)return Mt(t.scene);this.modeliai.set(e,t.scene),t.scene.traverse(i=>{!(i instanceof ot)||!(i.material instanceof Vi)||(i.material.emissiveMap=i.material.map,i.material.emissive=i.material.map?new Ee(16777215):i.material.color.clone(),i.material.emissiveIntensity=0,this.medziagos.push(i.material))}),this.grupe.add(t.scene),this.rodoma=null},()=>{})),this.grupe.visible=e!==null,e!==this.rodoma){this.rodoma=e;for(const[t,i]of this.modeliai)i.visible=t===e;this.uodega=(e&&this.modeliai.get(e)?.getObjectByName("uodega"))??null}}padek(e,t,i,n,a,r,o){const l=this.grupe;l.position.copy(e),l.scale.setScalar(bS(e.distanceTo(t)));for(const c of this.medziagos)c.emissiveIntensity=SS*o;l.rotation.set(0,i+ES,0),this.rodoma==="blizge"?l.rotation.z=r*15*n:this.rodoma==="vobleris"?l.rotation.y+=Math.sin(r*24)*.22*n+a*.9:l.rotation.x=-.5*a,this.uodega&&(this.uodega.rotation.y=Math.sin(r*20)*.6*n)}sunaikink(){this.sunaikinta=!0;for(const e of this.modeliai.values())Mt(e)}}const AS=`
  attribute float aukstis;
  uniform float uLinkis;
  uniform float uSlinktis;
  varying vec2 vUv;
  void main() {
    vUv = vec2(uv.x + uSlinktis, uv.y);
    // Nendrė linguoja: šaknis vietoje, viršūnė nukrypsta labiausiai.
    float k = uLinkis * aukstis * aukstis;
    vec3 p = vec3(position.x * cos(k) - position.z * sin(k), position.y, position.x * sin(k) + position.z * cos(k));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,wS=`
  uniform sampler2D uPaveikslas;
  uniform vec3 uSpalva;
  uniform vec3 uRukoSpalva;
  uniform float uRukas;
  uniform float uMatomumas;
  uniform float uSviesa;
  uniform vec2 uPanire;
  uniform float uPoVandeniu;
  varying vec2 vUv;
  void main() {
    vec4 t = texture2D(uPaveikslas, vUv);
    if (t.a < 0.004) discard;
    // Paveikslėlis įkeltas padaugintas iš permatomumo — kitaip aplink lapus
    // liktų tamsus apvadas.
    vec3 s = min(t.rgb / t.a, 1.0);
    vec3 spalva = mix(pow((s + 0.055) / 1.055, vec3(2.4)), s / 12.92, vec3(lessThanEqual(s, vec3(0.04045))));
    spalva = spalva * uSpalva * (1.0 + 0.35 * uSviesa) + vec3(0.09, 0.06, 0.02) * uSviesa;
    vec3 rukas = uRukoSpalva;
    #ifdef TONE_MAPPING
      rukas = toneMapping(rukas);
    #endif
    spalva = mix(spalva, rukas, uRukas);
    // Kas žemiau vandens linijos — vos matosi (ar visai nesimato).
    float virs = smoothstep(uPanire.x, uPanire.y, vUv.y);
    gl_FragColor = vec4(spalva, t.a * uMatomumas * mix(uPoVandeniu, 1.0, virs));
    #include <colorspace_fragment>
  }
`;function bo(s){return new tn({vertexShader:AS,fragmentShader:wS,transparent:!0,depthWrite:!1,side:2,uniforms:{uPaveikslas:{value:s},uLinkis:{value:0},uSlinktis:{value:0},uSpalva:{value:new Ee(16777215)},uRukoSpalva:{value:new Ee(16777215)},uRukas:{value:0},uMatomumas:{value:0},uSviesa:{value:0},uPanire:{value:[-2,-1]},uPoVandeniu:{value:.12}}})}async function Oi(s,e,t){for(let i=1500;t();i=Math.min(3e4,i*2))try{const n=new Image;if(n.src=kc(`../zvejyba/${s}.png`),await n.decode(),!e)return n;const a=document.createElement("canvas");return a.width=Math.max(1,Math.round(n.naturalWidth/2)),a.height=Math.max(1,Math.round(n.naturalHeight/2)),a.getContext("2d").drawImage(n,0,0,a.width,a.height),a}catch{await new Promise(n=>setTimeout(n,i))}return null}function ha(s){const e=new Yt(s);return e.colorSpace=Un,e.premultiplyAlpha=!0,e.minFilter=Zi,e.magFilter=oi,e.anisotropy=4,e.needsUpdate=!0,e}function Yi(s,e,t=s.apacia){const i=Math.max(1,Math.ceil(Math.abs(s.desine-s.kaire)/3)),n=Math.max(1,Math.ceil((s.virsus-s.apacia)/3)),a=new Float32Array((i+1)*(n+1)*3),r=new Float32Array((i+1)*(n+1)*2),o=new Float32Array((i+1)*(n+1)),l=[],c=new L;for(let h=0,d=0;h<=n;h+=1)for(let f=0;f<=i;f+=1,d+=1){const g=s.virsus+(s.apacia-s.virsus)*(h/n);e(s.kaire+(s.desine-s.kaire)*(f/i),g,c),c.toArray(a,d*3),r.set([f/i,1-h/n],d*2),o[d]=Math.max(0,(g-t)/Math.max(.001,s.virsus-t)),f<i&&h<n&&l.push(d,d+i+1,d+1,d+1,d+i+1,d+i+2)}const u=new $t;return u.setAttribute("position",new Qt(a,3)),u.setAttribute("uv",new Qt(r,2)),u.setAttribute("aukstis",new Qt(o,1)),u.setIndex(l),u}const ys=s=>(e,t,i)=>{const n=Ai(e),a=Ai(t),r=t<0?Math.min(s,(yn-.3)/Math.sin(-a)):s;return i.set(Math.sin(n)*Math.cos(a)*r,yn+Math.sin(a)*r,-Math.cos(n)*Math.cos(a)*r)},ja=s=>(e,t,i)=>{const n=Ai(e);return i.set(Math.sin(n)*s,yn+Math.tan(Ai(t))*s,-Math.cos(n)*s)};function RS(s,e){const t=Math.max(0,Math.min(1,(e-s.rukasNuo)/(s.rukasIki-s.rukasNuo)));return t*t*(3-2*t)}function cu(s,e,t){s.uniforms.uSpalva.value.copy(e.vaizdoSpalva),s.uniforms.uRukoSpalva.value.copy(e.rukoSpalva),s.uniforms.uRukas.value=RS(e,t)}function Eo(s){const e=s.material;e.uniforms.uPaveikslas.value.dispose(),e.dispose(),s.geometry.dispose(),s.removeFromParent()}const St=s=>new Ee(s);function qt(s,e,t){return s.clone().lerp(e,Math.max(0,Math.min(1,t)))}function md(s){const e=Math.max(0,Math.min(1,s.naktis)),t=4*e*(1-e);let i=qt(St(5214166),St(330525),e),n=qt(St(13625075),St(1451068),e);i=qt(i,St(4939674),t*.6),n=qt(n,St(15769703),t*.85);let a=qt(St(16774108),St(9414360),e);a=qt(a,St(16751181),t*.8);const r=e<.6?.42-t*.34:.2,o=new L(-.32,r,-1).normalize();let l=qt(St(4616282),St(859940),e),c=qt(St(1195093),St(266780),e),u=n.clone(),h=110,d=460,f=1,g=e<.6?1:.45,x=0,p=.25,m=1,y=0,A=St(10135473);switch(s.oras){case"debesuota":y=.55,g*=.25,p=.85;break;case"lietus":y=.75,A=St(8227476),h=40,d=230,f=1.35,g*=.08,x=.75*s.krituliai,p=1,m=1.4;break;case"audra":y=.85,A=St(5002848),h=30,d=180,f=2.3,g=0,x=s.krituliai,p=1,m=2.6;break;case"rukas":y=.5,A=St(12634316),h=4,d=95,g*=.1,p=.8,m=.5;break;case"sausra":n=qt(n,St(15983296),.45*(1-e)),g*=1.2,p=.08,m=.6;break;case"salna":n=qt(n,St(14543346),.5*(1-e)),c=qt(c,St(1915471),.4),h=40,d=300,p=.3;break;case"vejas":f=1.8,p=.5,m=2.2;break}if(y>0){const E=qt(A,St(790808),e);i=qt(i,E,y),n=qt(n,E,y*.9),a=qt(a,E,y*.6)}u=n.clone(),l=qt(l,n,.12);const S=1-e*.8;let T=qt(St(16777215),St(4017536),e);return T=qt(T,St(15772796),t*.55),T=qt(T,T.clone().multiply(A),y*.75),{dangusVirsus:i,dangusHorizontas:n,rukoSpalva:u,rukasNuo:h,rukasIki:d,saulesKryptis:o,saulesSpalva:a,saulesStiprumas:(e<.6?2.2:.35)*(1-y*.6),saulesDiskas:e<.6?1-y:0,vaizdoSpalva:T,lempos:Math.max(0,Math.min(1,(e-.2)/.5)),dangausSviesa:qt(St(14675967),St(2767452),e),zemesSviesa:qt(St(5991226),St(725520),e),aplinkosStiprumas:1.15*S,sekluma:l,gelme:c,bangos:f,blizgesys:g,lietus:x,zvaigzdes:Math.max(0,(e-.5)*2)*(1-y),menulis:Math.max(0,(e-.45)*1.8)*(1-y*.8),debesys:p,vejas:m}}const kS=`
  varying vec3 vKryptis;
  void main() {
    vKryptis = position;
    vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = p.xyww;
  }
`,CS=`
  uniform vec3 uVirsus;
  uniform vec3 uHorizontas;
  uniform vec3 uSaulesKryptis;
  uniform vec3 uSaulesSpalva;
  uniform float uDiskas;
  varying vec3 vKryptis;
  void main() {
    vec3 d = normalize(vKryptis);
    float h = max(d.y, 0.0);
    vec3 spalva = mix(uHorizontas, uVirsus, pow(h, 0.5));
    float s = max(dot(d, uSaulesKryptis), 0.0);
    spalva += uSaulesSpalva * (pow(s, 1400.0) * 6.0 * uDiskas + pow(s, 10.0) * 0.22);
    gl_FragColor = vec4(spalva, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,IS=`
  varying vec2 vUv;
  void main() {
    vUv = uv * 2.0 - 1.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,PS=`
  uniform float uFaze;
  uniform float uRyskumas;
  uniform sampler2D uPaveikslas;
  uniform float uYra;
  varying vec2 vUv;
  void main() {
    float r = length(vUv);
    if (r > 1.0) discard;
    vec3 n = vec3(vUv, sqrt(max(0.0, 1.0 - r * r)));
    float a = uFaze / 8.0 * 6.2831853;
    float sviesa = smoothstep(-0.04, 0.18, dot(n, vec3(sin(a), 0.0, -cos(a))));
    vec3 pavirsius = mix(vec3(1.0, 0.97, 0.88), pow(texture2D(uPaveikslas, vUv * 0.5 + 0.5).rgb, vec3(2.2)) * 1.25, uYra);
    vec3 spalva = pavirsius * (0.05 + 0.95 * sviesa);
    float krastas = 1.0 - smoothstep(0.96, 1.0, r);
    gl_FragColor = vec4(spalva, krastas * uRyskumas * (0.25 + 0.75 * sviesa));
    #include <colorspace_fragment>
  }
`;function LS(s,e,t=.45){const i=document.createElement("canvas");i.width=i.height=128;const n=i.getContext("2d"),a=n.createRadialGradient(64,64,0,64,64,64);return a.addColorStop(0,s),a.addColorStop(t,s),a.addColorStop(1,e),n.fillStyle=a,n.fillRect(0,0,128,128),new Qm(i)}const NS=120,DS=1/1500;class US{grupe=new pt;kupolas;kupoloMedziaga;zvaigzdes;menulis;menulioMedziaga;menulioSvytejimas;menulioRyskumas=0;debesys=[];uzNugaros=[];placiai=!1;teksturos=[];aplinka=null;debesuSlinktis=0;sunaikinta=!1;constructor(e){this.kupoloMedziaga=new tn({vertexShader:kS,fragmentShader:CS,side:vi,depthWrite:!1,uniforms:{uVirsus:{value:new Ee},uHorizontas:{value:new Ee},uSaulesKryptis:{value:new L(0,1,0)},uSaulesSpalva:{value:new Ee},uDiskas:{value:1}}}),this.kupolas=new ot(new la(350,32,16),this.kupoloMedziaga),this.kupolas.renderOrder=-10,this.grupe.add(this.kupolas);const t=700,i=new Float32Array(t*3);let n=12345;const a=()=>(n=n*16807%2147483647)/2147483647;for(let l=0;l<t;l+=1){const c=a()*Math.PI*2,u=.04+a()*.96,h=Math.sqrt(1-u*u);i.set([Math.cos(c)*h*330,u*330,Math.sin(c)*h*330],l*3)}const r=new $t;r.setAttribute("position",new Qt(i,3)),this.zvaigzdes=new Jc(r,new Ro({color:16777215,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.zvaigzdes.renderOrder=-9.5,this.grupe.add(this.zvaigzdes);const o=LS("rgba(255,250,232,1)","rgba(255,250,232,0)");this.teksturos.push(o),this.menulioSvytejimas=new Wm(new of({map:o,transparent:!0,depthWrite:!1,fog:!1,blending:Ja})),this.menulioSvytejimas.scale.set(44,44,1),this.menulioMedziaga=new tn({vertexShader:IS,fragmentShader:PS,transparent:!0,depthWrite:!1,uniforms:{uFaze:{value:4},uRyskumas:{value:0},uPaveikslas:{value:null},uYra:{value:0}}}),this.menulis=new ot(new da(17,17),this.menulioMedziaga),this.menulis.renderOrder=-8,this.menulioSvytejimas.renderOrder=-9,this.grupe.add(this.menulioSvytejimas,this.menulis),this.kraukDaile(e)}async kraukDaile(e){const t=()=>!this.sunaikinta,[i,n,a]=await Promise.all([Oi("debesys-giedra",e,t),Oi("debesys-pilka",e,t),Oi("menulis",!1,t)]);if(!this.sunaikinta){if(a){const r=ha(a);this.teksturos.push(r),this.menulioMedziaga.uniforms.uPaveikslas.value=r,this.menulioMedziaga.uniforms.uYra.value=1}for(const r of[i,n]){if(!r)return;const o=ha(r);o.wrapS=ns;const l={kaire:-Kr,desine:Kr,virsus:XM,apacia:0},c=new ot(Yi(l,ys(300)),bo(o));c.renderOrder=-7,this.debesys.push(c);const u=new ot(Yi({...l,kaire:Kr,desine:360-Kr},ys(300)),c.material);u.renderOrder=c.renderOrder,u.visible=this.placiai,this.uzNugaros.push(u),this.grupe.add(c,u)}this.aplinka&&this.nustatyk(this.aplinka)}}nustatyk(e){this.aplinka=e;const t=this.kupoloMedziaga.uniforms;t.uVirsus.value.copy(e.dangusVirsus),t.uHorizontas.value.copy(e.dangusHorizontas),t.uSaulesKryptis.value.copy(e.saulesKryptis),t.uSaulesSpalva.value.copy(e.saulesSpalva),t.uDiskas.value=e.saulesDiskas,this.zvaigzdes.material.opacity=e.zvaigzdes,this.zvaigzdes.visible=e.zvaigzdes>.01,this.menulioMedziaga.uniforms.uRyskumas.value=Math.min(1,e.menulis),this.menulis.visible=e.menulis>.01,this.menulis.position.copy(e.saulesKryptis).multiplyScalar(300),this.menulis.lookAt(this.grupe.position),this.menulioSvytejimas.visible=this.menulis.visible,this.menulioSvytejimas.position.copy(this.menulis.position),this.menulioRyskumas=e.menulis,this.nustatykSvytejima();const i=Math.max(0,Math.min(1,(e.debesys-.5)/.3));this.debesys.forEach((n,a)=>{const r=n.material;cu(r,e,NS);const o=a===1?i:Math.min(1,e.debesys*4)*(1-i);r.uniforms.uMatomumas.value=o,n.visible=o>.02})}menulioFaze(e){this.menulioMedziaga.uniforms.uFaze.value!==e&&(this.menulioMedziaga.uniforms.uFaze.value=e,this.nustatykSvytejima())}nustatykSvytejima(){const e=(1-Math.cos(this.menulioMedziaga.uniforms.uFaze.value/8*Math.PI*2))/2;this.menulioSvytejimas.material.opacity=this.menulioRyskumas*(.04+.3*e)}apsuk(e){this.placiai=e;for(const t of this.uzNugaros)t.visible=e}atnaujink(e,t,i){this.grupe.position.copy(e),this.debesuSlinktis=(this.debesuSlinktis-t*i*DS)%1;for(const n of this.debesys)n.material.uniforms.uSlinktis.value=this.debesuSlinktis}sunaikink(){this.sunaikinta=!0,this.kupolas.geometry.dispose(),this.kupoloMedziaga.dispose(),this.zvaigzdes.geometry.dispose(),this.zvaigzdes.material.dispose(),this.menulis.geometry.dispose(),this.menulioMedziaga.dispose(),this.menulioSvytejimas.material.dispose(),this.debesys.splice(0).forEach(Eo),this.uzNugaros.splice(0).forEach(e=>e.geometry.dispose());for(const e of this.teksturos)e.dispose()}}const ts=20,Za=3;class FS{ratilai=Array.from({length:ts},()=>({x:0,z:0,amzius:1,trukme:1,dydis:1,stiprumas:0,banga:1}));vietos=this.ratilai.map(()=>new rt);bangos=new Float32Array(ts);kiek=0;kitas=0;ismesk(e,t,i,n=1.6,a=.5){const r=this.ratilai[this.kitas];this.kitas=(this.kitas+1)%ts;const o=1+Math.max(0,Math.hypot(e,t)-12)*.035;r.x=e,r.z=t,r.amzius=0,r.trukme=n*Math.min(1.6,Math.sqrt(o)),r.dydis=i*o,r.stiprumas=a,r.banga=Math.min(r.dydis*.6,Math.max(.12,r.dydis*.28,.0022*(e*e+t*t)))}pastumk(e,t){for(const i of this.ratilai)i.x+=e,i.z+=t}atnaujink(e){this.kiek=0;for(const t of this.ratilai){if(t.amzius>=t.trukme)continue;t.amzius+=e;const i=t.amzius/t.trukme;if(i>=1)continue;const n=t.stiprumas*Math.min(1,i*9)*(1-i)**1.4;this.vietos[this.kiek].set(t.x,t.z,t.dydis*(.06+Math.sqrt(i)*.94),n),this.bangos[this.kiek]=t.banga*(.75+.4*i),this.kiek+=1}}}class jr{vieta=new rt(0,0,0,1);dydis=new L(1,1,0);stiprumas=0;padek(e,t,i,n,a){this.vieta.set(e,t,-Math.sin(i),Math.cos(i)),this.dydis.x=n,this.dydis.y=a}get ramu(){return this.dydis.z===0}atnaujink(e,t){this.stiprumas+=(t-this.stiprumas)*Math.min(1,e*(t>this.stiprumas?6:2.5)),this.dydis.z=this.stiprumas<.01?0:this.stiprumas}}const Ks=260;class OS{taskai;poz=new Float32Array(Ks*3);greitis=new Float32Array(Ks*3);gyvas=new Float32Array(Ks);kitas=0;medziaga;constructor(){const e=new $t;e.setAttribute("position",new Qt(this.poz,3)),this.medziaga=new Ro({color:16054527,size:.07,transparent:!0,opacity:.9,depthWrite:!1}),this.taskai=new Jc(e,this.medziaga),this.taskai.frustumCulled=!1;for(let t=0;t<Ks;t+=1)this.poz[t*3+1]=-100}pliumpt(e,t,i,n,a){for(let r=0;r<n;r+=1){const o=this.kitas;this.kitas=(this.kitas+1)%Ks;const l=Math.random()*Math.PI*2,c=(.3+Math.random())*a*.9;this.poz.set([e,t,i],o*3),this.greitis.set([Math.cos(l)*c,(1.2+Math.random()*1.6)*a,Math.sin(l)*c],o*3),this.gyvas[o]=1}}atnaujink(e){for(let t=0;t<Ks;t+=1){if(!this.gyvas[t])continue;const i=t*3;this.greitis[i+1]-=9.8*e,this.poz[i]+=this.greitis[i]*e,this.poz[i+1]+=this.greitis[i+1]*e,this.poz[i+2]+=this.greitis[i+2]*e,this.poz[i+1]<0&&(this.gyvas[t]=0,this.poz[i+1]=-100)}this.taskai.geometry.getAttribute("position").needsUpdate=!0}sunaikink(){this.taskai.geometry.dispose(),this.medziaga.dispose()}}const Zr=900;class zS{linijos;poz=new Float32Array(Zr*6);medziaga;stiprumas=0;constructor(){const e=new $t;e.setAttribute("position",new Qt(this.poz,3)),this.medziaga=new jc({color:new Ee(12174543),transparent:!0,opacity:0,depthWrite:!1,blending:Ja}),this.linijos=new uf(e,this.medziaga),this.linijos.frustumCulled=!1;for(let t=0;t<Zr;t+=1)this.naujasLasas(t,Math.random()*14)}naujasLasas(e,t){const i=(Math.random()-.5)*50,n=2-Math.random()*45;this.poz.set([i,t,n,i,t+.45,n],e*6)}nustatyk(e){this.stiprumas=e,this.medziaga.opacity=.45*e,this.linijos.visible=e>.01,this.linijos.geometry.setDrawRange(0,Math.round(Zr*e)*2)}atnaujink(e,t){if(this.stiprumas<=.01)return;const i=Math.round(Zr*this.stiprumas),n=13*e,a=t*1.1*e;for(let r=0;r<i;r+=1){const o=r*6;this.poz[o+1]-=n,this.poz[o+4]-=n,this.poz[o]+=a,this.poz[o+3]+=a*1.04,this.poz[o+1]<0&&this.naujasLasas(r,12+Math.random()*3)}this.linijos.geometry.getAttribute("position").needsUpdate=!0}sunaikink(){this.linijos.geometry.dispose(),this.medziaga.dispose()}}const BS=4096,VS=2611,GS={x:0,y:781},HS={valtis:{x:417,y:819,atspindys:{x:770,y:915}},deze:{x:132,y:194,failas:"lieptas"},masalai:{x:989,y:1380,failas:"lieptas"},saltkrepsis:{x:414,y:1173,failas:"lieptas"},kibiras:{x:2982,y:1295,failas:"lieptas"},kedute:{x:3496,y:1056,failas:"lieptas"},knyga:{x:1334,y:1346,failas:"lieptas"}},WS=[{x:0,y:358,saknis:989,atspindys:{x:0,y:942},failas:"lieptas"},{x:756,y:541,saknis:814,atspindys:{x:752,y:797},failas:"lieptas"},{x:1124,y:569,saknis:735,atspindys:{x:1127,y:727},failas:"lieptas"},{x:2830,y:637,saknis:895,atspindys:{x:2840,y:881},failas:"lieptas"},{x:3072,y:387,saknis:791,atspindys:{x:3070,y:767},failas:"lieptas"},{x:3655,y:721,saknis:983,atspindys:{x:3655,y:962},failas:"lieptas"}],XS=1.6500000000000001,qS={saltkrepsis:{x:415,y:971,failas:"lieptas"}},KS={plotis:BS,aukstis:VS,fonas:GS,daiktai:HS,nendres:WS,priekis:XS,atviri:qS},YS=4096,$S=2611,jS={x:0,y:359},ZS={valtis:{x:885,y:814,atspindys:{x:876,y:908}},deze:{x:132,y:194,failas:"lieptas"},masalai:{x:989,y:1380,failas:"lieptas"},saltkrepsis:{x:414,y:1173,failas:"lieptas"},kibiras:{x:2982,y:1295,failas:"lieptas"},kedute:{x:3496,y:1056,failas:"lieptas"},knyga:{x:1334,y:1346,failas:"lieptas"}},JS=[{x:0,y:358,saknis:989,atspindys:{x:0,y:942},failas:"lieptas"},{x:756,y:541,saknis:814,atspindys:{x:752,y:797},failas:"lieptas"},{x:1124,y:569,saknis:735,atspindys:{x:1127,y:727},failas:"lieptas"},{x:2830,y:637,saknis:895,atspindys:{x:2840,y:881},failas:"lieptas"},{x:3072,y:387,saknis:791,atspindys:{x:3070,y:767},failas:"lieptas"},{x:3655,y:721,saknis:983,atspindys:{x:3655,y:962},failas:"lieptas"}],QS=1.6500000000000001,eb={saltkrepsis:{x:415,y:971,failas:"lieptas"}},tb={x:0,y:280,mastelis:2},ib={plotis:YS,aukstis:$S,fonas:jS,daiktai:ZS,nendres:JS,priekis:QS,atviri:eb,sviesa:tb},nb=4096,sb=2611,ab={x:0,y:217},rb={valtis:{x:637,y:808,atspindys:{x:860,y:900}},deze:{x:132,y:194,failas:"lieptas"},masalai:{x:989,y:1380,failas:"lieptas"},saltkrepsis:{x:414,y:1173,failas:"lieptas"},kibiras:{x:2982,y:1295,failas:"lieptas"},kedute:{x:3496,y:1056,failas:"lieptas"},knyga:{x:1334,y:1346,failas:"lieptas"}},ob=[{x:0,y:358,saknis:989,atspindys:{x:0,y:942},failas:"lieptas"},{x:756,y:541,saknis:814,atspindys:{x:752,y:797},failas:"lieptas"},{x:1124,y:569,saknis:735,atspindys:{x:1127,y:727},failas:"lieptas"},{x:2830,y:637,saknis:895,atspindys:{x:2840,y:881},failas:"lieptas"},{x:3072,y:387,saknis:791,atspindys:{x:3070,y:767},failas:"lieptas"},{x:3655,y:721,saknis:983,atspindys:{x:3655,y:962},failas:"lieptas"}],lb=1.6500000000000001,cb={saltkrepsis:{x:415,y:971,failas:"lieptas"}},ub={x:0,y:134,mastelis:2},hb={plotis:nb,aukstis:sb,fonas:ab,daiktai:rb,nendres:ob,priekis:lb,atviri:cb,sviesa:ub},db=4096,fb=2611,pb={x:0,y:0},mb={valtis:{x:3012,y:803,atspindys:{x:3008,y:893}},deze:{x:132,y:194,failas:"lieptas"},masalai:{x:989,y:1380,failas:"lieptas"},saltkrepsis:{x:414,y:1173,failas:"lieptas"},kibiras:{x:2982,y:1295,failas:"lieptas"},kedute:{x:3496,y:1056,failas:"lieptas"},knyga:{x:1334,y:1346,failas:"lieptas"}},gb=[{x:0,y:358,saknis:989,atspindys:{x:0,y:942},failas:"lieptas"},{x:756,y:541,saknis:814,atspindys:{x:752,y:797},failas:"lieptas"},{x:1124,y:569,saknis:735,atspindys:{x:1127,y:727},failas:"lieptas"},{x:2830,y:637,saknis:895,atspindys:{x:2840,y:881},failas:"lieptas"},{x:3072,y:387,saknis:791,atspindys:{x:3070,y:767},failas:"lieptas"},{x:3655,y:721,saknis:983,atspindys:{x:3655,y:962},failas:"lieptas"}],_b=1.6500000000000001,vb={saltkrepsis:{x:415,y:971,failas:"lieptas"}},xb={x:0,y:0,mastelis:2},Mb={plotis:db,aukstis:fb,fonas:pb,daiktai:mb,nendres:gb,priekis:_b,atviri:vb,sviesa:xb},yb=4096,Sb=2611,bb={x:0,y:782},Eb={valtis:{x:404,y:817,atspindys:{x:789,y:912}},deze:{x:132,y:194},masalai:{x:989,y:1380},saltkrepsis:{x:414,y:1173},kibiras:{x:2982,y:1295},kedute:{x:3496,y:1056},knyga:{x:1334,y:1346}},Tb=[{x:0,y:358,saknis:989,atspindys:{x:0,y:942}},{x:756,y:541,saknis:814,atspindys:{x:752,y:797}},{x:1124,y:569,saknis:735,atspindys:{x:1127,y:727}},{x:2830,y:637,saknis:895,atspindys:{x:2840,y:881}},{x:3072,y:387,saknis:791,atspindys:{x:3070,y:767}},{x:3655,y:721,saknis:983,atspindys:{x:3655,y:962}}],Ab=1.6500000000000001,wb={saltkrepsis:{x:415,y:971}},Rb={plotis:yb,aukstis:Sb,fonas:bb,daiktai:Eb,nendres:Tb,priekis:Ab,atviri:wb},kb=4096,Cb=2611,Ib={x:0,y:1036},Pb={deze:{x:0,y:201},saltkrepsis:{x:1303,y:1296},kibiras:{x:2362,y:1311},masalai:{x:2788,y:1490},kedute:{x:3061,y:1623},knyga:{x:1855,y:1354}},Lb=[],Nb=2.2,Db=1.35,Ub={saltkrepsis:{x:1306,y:1073}},Fb={plotis:kb,aukstis:Cb,fonas:Ib,daiktai:Pb,nendres:Lb,priekis:Nb,akys:Db,atviri:Ub},Ob=Object.assign({"/public/assets/zvejyba/lieptas-l1.json":KS,"/public/assets/zvejyba/lieptas-l3.json":ib,"/public/assets/zvejyba/lieptas-l4.json":hb,"/public/assets/zvejyba/lieptas-l5.json":Mb,"/public/assets/zvejyba/lieptas.json":Rb,"/public/assets/zvejyba/valtyje.json":Fb}),kl=s=>qM(Ob[`/public/assets/zvejyba/${s}.json`]),Zn=5,zb=26,gd=4,Rc=.5,Bb=.9,xs={atspindys:3,valtis:4,nendres:5,fonas:6,lempos:6.5,daiktai:7};function _d(s){return yn/Math.tan(Ai(Math.max(1,-s)))}class Vb{grupe=new pt;dalys=[];uzKrasto=[];placiai=!1;aplinka=null;matomumas=0;sunaikinta=!1;constructor(e){Promise.all([0,1].map(t=>Oi(`tolis-${t}`,e,()=>!this.sunaikinta))).then(t=>{this.sunaikinta||(t.forEach((i,n)=>{if(!i)return;const a=n===0?-di:0,r=Yi({kaire:a,desine:a+di,virsus:Mo,apacia:yo},ja(ia)),o=new ot(r,bo(ha(i)));o.renderOrder=-5,this.dalys.push(o);const l=n===0?{kaire:-di,desine:-180}:{kaire:180,desine:di},c=new ot(Yi({...l,virsus:Mo,apacia:yo},ja(ia)),o.material);c.renderOrder=o.renderOrder,c.visible=this.placiai,this.uzKrasto.push(c),this.grupe.add(o,c)}),this.aplinka&&this.nustatyk(this.aplinka))})}get ikeltas(){return this.dalys.length===2}get atspindziui(){if(!this.ikeltas)return null;const e=this.dalys.map(t=>t.material.uniforms.uPaveikslas.value);return{teksturos:[e[0],e[1]],matomumas:this.matomumas}}nustatyk(e){this.aplinka=e;for(const t of this.dalys)cu(t.material,e,ia)}apsuk(e){this.placiai=e;for(const t of this.uzKrasto)t.visible=e}atnaujink(e){if(!(!this.ikeltas||this.matomumas>=1)){this.matomumas=Math.min(1,this.matomumas+e/Rc);for(const t of this.dalys)t.material.uniforms.uMatomumas.value=this.matomumas}}sunaikink(){this.sunaikinta=!0,this.dalys.splice(0).forEach(Eo),this.uzKrasto.splice(0).forEach(e=>e.geometry.dispose())}}function Ys(s,e){const t=e?2:1;return s instanceof HTMLImageElement?{w:s.naturalWidth*t,h:s.naturalHeight*t}:{w:s.width*t,h:s.height*t}}function Gb(s,e,t){const i=Math.max(1,Math.round(e/gd)),n=Math.max(1,Math.round(t/gd)),a=document.createElement("canvas");a.width=i,a.height=n;const r=a.getContext("2d",{willReadFrequently:!0});return r.drawImage(s,0,0,i,n),{kauke:r.getImageData(0,0,i,n).data,kw:i,kh:n}}function vd(s,e,t,i,n){const r=document.createElement("canvas");r.width=r.height=8;const o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(s,e,t,Math.max(1,i),Math.max(1,n),0,0,8,8);const{data:l}=o.getImageData(0,0,8,8);let[c,u,h,d]=[0,0,0,0];for(let g=0;g<l.length;g+=4){const x=l[g+3]/255;c+=l[g]*x,u+=l[g+1]*x,h+=l[g+2]*x,d+=x}const f=255*Math.max(d,1e-6);return{spalva:new Ee(c/f,u/f,h/f).convertSRGBToLinear(),pilna:d/64}}class Hb{constructor(e){this.perpus=e}perpus;grupe=new pt;vaizdas=null;prasyta="";daile=null;ikelta_=!1;dalys=[];linguoja=[];daiktai=new Map;atviri=new Map;lempos=null;lempuSpalva=new Ee;atidarytas=null;paryskintas=null;paslepta=null;aplinka=null;matomumas=0;tmp=new L;posvyris=new Kt;sunaikinta=!1;get rodoma(){return this.ikelta_?this.vaizdas:null}get priekis(){return this.daile?.priekis??Df}get akys(){return this.daile?.akys??yn}get valtyje(){return this.rodoma===Sl}get yra(){return[...this.daiktai.keys()]}naudok(e,t){const i=`${e}|${t}`;if(i===this.prasyta)return;this.prasyta=i;const n=t&&kl(Sl)?Sl:lp(e,r=>kl(r)!==null);if(n===this.vaizdas||this.sunaikinta)return;this.pasalink(),this.vaizdas=n;const a=kl(n);this.daile=a,a&&this.krauk(n,a)}async krauk(e,t){const i=()=>!this.sunaikinta&&this.vaizdas===e,n=Object.keys(t.daiktai),a=Object.keys(t.atviri),[r,o,l,c,u,h]=await Promise.all([Oi(e,this.perpus,i),Promise.all(n.map(P=>Oi(Oa(e,t.daiktai[P],P),!1,i))),Promise.all(t.nendres.map((P,w)=>Oi(Oa(e,P,`nendre-${w}`),this.perpus,i))),Promise.all(a.map(P=>Oi(Oa(e,t.atviri[P],`${P}-atviras`),!1,i))),Promise.all(t.nendres.map((P,w)=>P.atspindys?Oi(Oa(e,P,`nendre-${w}-atspindys`),this.perpus,i):null)),t.daiktai.valtis?.atspindys?Oi(Oa(e,t.daiktai.valtis,"valtis-atspindys"),this.perpus,i):null]);if(!i())return;const d=(P,w,N,U)=>{const V=za(t,P,w),I=za(t,P+N,w+U);return{kaire:V.ilguma,desine:I.ilguma,virsus:V.platuma,apacia:I.platuma}};if(r){const{w:P,h:w}=Ys(r,this.perpus);this.pridek(Yi(d(t.fonas.x,t.fonas.y,P,w),ys(Zn)),r,xs.fonas,Zn)}if(n.forEach((P,w)=>{const N=o[w],{x:U,y:V}=t.daiktai[P];if(!N)return;const{w:I,h:G}=Ys(N,!1),q=d(U,V,I,G);let H;if(P==="valtis"){const Q=_d(q.apacia);H=this.pridek(Yi(q,ja(Q)),N,xs.valtis,Q),H.material.uniforms.uPanire.value=[0,.3],this.atspindek(h,t.daiktai.valtis.atspindys,d,Q)}else H=this.pridek(Yi(q,ys(Zn)),N,xs.daiktai,Zn);this.daiktai.set(P,{mesh:H,x:U,y:V,w:I,h:G,...Gb(N,I,G)})}),a.forEach((P,w)=>{const N=c[w],{x:U,y:V}=t.atviri[P];if(!N)return;const{w:I,h:G}=Ys(N,!1),q=this.pridek(Yi(d(U,V,I,G),ys(Zn)),N,xs.daiktai,Zn);q.visible=!1,this.atviri.set(P,q)}),t.nendres.forEach((P,w)=>{const N=l[w];if(!N)return;const{w:U,h:V}=Ys(N,this.perpus),I=d(P.x,P.y,U,V),G=za(t,P.x,P.saknis).platuma,q=_d(G),H=Yi(I,ja(q),G),Q=this.pridek(H,N,xs.nendres-q/1e3,q),$=this.atspindek(u[w],P.atspindys,d,q),ie=[Q,$].flatMap(ae=>ae?[ae.material]:[]);this.linguoja.push({medziagos:ie,faze:w*2.39996%(Math.PI*2),atstumas:q})}),this.grupe.scale.setScalar(this.akys/yn),this.ikelta_=!0,this.matomumas=0,this.aplinka&&this.nustatyk(this.aplinka),!t.sviesa)return;const f=await Oi(`${e}-sviesa`,!1,i);if(!f||!i())return;const{x:g,y:x,mastelis:p}=t.sviesa,{w:m,h:y}=Ys(f,!1),A=bo(ha(f));A.blending=Ja;const S=new ot(Yi(d(g,x,m*p,y*p),ys(Zn)),A);S.renderOrder=xs.lempos,this.grupe.add(S);const T=this.perpus?2:1,E=(P,w,N,U)=>{const V=r?vd(r,(P-t.fonas.x)/T,(w-t.fonas.y)/T,N/T,U/T):null;if(!V||V.pilna<.05)return new Ee(0,0,0);const I=vd(f,(P-g)/p,(w-x)/p,N/p,U/p).spalva,G=(q,H)=>Math.min(Bb,q/Math.max(.02,H*V.pilna));return new Ee(G(I.r,V.spalva.r),G(I.g,V.spalva.g),G(I.b,V.spalva.b))},_=new Map;for(const[P,w]of this.daiktai){if(P==="valtis")continue;const N=E(w.x,w.y+w.h*.6,w.w,w.h*.5);_.set(w.mesh,N);const U=this.atviri.get(P);U&&_.set(U,N)}const b=Yh(t,{ilguma:0,platuma:-50});this.lempos={mesh:S,matomumas:0,daiktai:_,zvejys:E(b.x-250,b.y-60,500,260)},this.aplinka&&this.nustatyk(this.aplinka)}atspindek(e,t,i,n){if(!e||!t)return null;const{w:a,h:r}=Ys(e,this.perpus),o=Yi(i(t.x,t.y,a,r),ja(n)),l=o.getAttribute("aukstis").array;l.forEach((u,h)=>l[h]=1-u);const c=this.pridek(o,e,xs.atspindys-n/1e3,n);return c.material.depthTest=!1,c}pridek(e,t,i,n){const a=new ot(e,bo(ha(t)));return a.renderOrder=i,this.dalys.push({mesh:a,atstumas:n,matomumas:1}),this.grupe.add(a),a}nustatyk(e){this.aplinka=e;for(const t of this.dalys)cu(t.mesh.material,e,t.atstumas);if(this.lempos){const{mesh:t}=this.lempos;t.material.uniforms.uSpalva.value.setScalar(e.lempos),t.visible=e.lempos>0;for(const[i,n]of this.lempos.daiktai)i.material.uniforms.uSpalva.value.add(this.lempuSpalva.copy(n).multiplyScalar(e.lempos))}}get dega(){return this.lempos?.mesh.visible??!1}lempuSviesa(e){const t=this.lempos;return t&&this.aplinka?e.copy(t.zvejys).multiplyScalar(this.aplinka.lempos*t.matomumas):e.setRGB(0,0,0)}rask(e,t,i,n,a){const r=this.daile;if(!r||!this.ikelta_)return null;const o=this.tmp.set(e/i*2-1,1-t/n*2,.5).unproject(a).sub(a.position).normalize();o.applyQuaternion(this.posvyris.copy(this.grupe.quaternion).invert());const l=Yh(r,{ilguma:ur(Math.atan2(o.x,-o.z)),platuma:ur(Math.asin(o.y))});let c=null,u=-1/0;for(const[d,f]of this.daiktai){if(d===this.paslepta)continue;const g=Math.floor((l.x-f.x)/f.w*f.kw),x=Math.floor((l.y-f.y)/f.h*f.kh);g<0||x<0||g>=f.kw||x>=f.kh||f.kauke[(x*f.kw+g)*4+3]<90||f.mesh.renderOrder<u||(u=f.mesh.renderOrder,c=d)}if(c)return c;let h=zb;for(const[d,f]of this.daiktai){if(d===this.paslepta)continue;const g=this.kur(f.x+f.w/2,f.y+f.h/2,this.tmp).project(a);if(g.z>1)continue;const x=Math.hypot((g.x+1)/2*i-e,(1-g.y)/2*n-t);x<h&&(h=x,c=d)}return c}kur(e,t,i){const n=za(this.daile,e,t);return this.grupe.updateMatrixWorld(),this.grupe.localToWorld(ys(Zn)(n.ilguma,n.platuma,i))}paryskink(e){if(e!==this.paryskintas){this.paryskintas=e;for(const[t,i]of this.daiktai)i.mesh.material.uniforms.uSviesa.value=t===e?1:0}}atidaryk(e){if(e!==this.atidarytas){this.atidarytas=e;for(const[t,i]of this.atviri){i.visible=t===e;const n=this.daiktai.get(t);n&&(n.mesh.visible=t!==e&&t!==this.paslepta)}}}slepk(e){if(!(e===this.paslepta||!this.ikelta_)){this.paslepta=e;for(const[t,i]of this.daiktai)t!==this.atidarytas&&(i.mesh.visible=t!==e)}}kryptis(e){const t=this.daiktai.get(e);return t&&this.daile?za(this.daile,t.x+t.w/2,t.y+t.h/2):null}virsus(e,t){const i=this.daiktai.get(e);return i?this.kur(i.x+i.w/2,i.y-6,t):null}atnaujink(e,t,i){if(this.ikelta_){if(this.matomumas<1){this.matomumas=Math.min(1,this.matomumas+i/Rc);for(const n of this.dalys)n.mesh.material.uniforms.uMatomumas.value=this.matomumas*n.matomumas}this.lempos&&this.lempos.matomumas<1&&(this.lempos.matomumas=Math.min(1,this.lempos.matomumas+i/Rc),this.lempos.mesh.material.uniforms.uMatomumas.value=this.lempos.matomumas);for(const n of this.linguoja){const a=(Math.sin(e*1.4+n.faze)*.05+Math.sin(e*.6+n.faze*1.7)*.03)*t/n.atstumas;for(const r of n.medziagos)r.uniforms.uLinkis.value=a*1.6}}}pasalink(){this.dalys.splice(0).forEach(e=>Eo(e.mesh)),this.lempos&&Eo(this.lempos.mesh),this.lempos=null,this.linguoja=[],this.daiktai.clear(),this.atviri.clear(),this.atidarytas=null,this.paryskintas=null,this.paslepta=null,this.ikelta_=!1}sunaikink(){this.sunaikinta=!0,this.pasalink()}}const Ki=new L(.15,yn,.6),Wb={modelis:"stovas",vieta:new L(-.08,.75,-.42),kryptis:.36},Xb={modelis:"stovas-valtis",vieta:new L(Ki.x-.403,.578,Ki.z-1.565),kryptis:.42},qb=40,Kb=1.1;class Yb{constructor(e){this.sluoksnis=e,this.meskere=new Po(e),this.meskere.grupe.rotation.x=-Math.PI/2,this.grupe.visible=!1,this.pagrindas.add(this.grupe)}sluoksnis;pagrindas=new pt;grupe=new pt;meskere;valas=new Lo;plude=new No;modeliai=new Map;kur=null;lenkimas=0;kimbaNuo=0;kitasRatilas=0;sunaikinta=!1;virsune=new L;galas=new L;a=new L;b=new L;statyk(e){if(e!==this.kur){this.kur=e,this.grupe.position.copy(e.vieta),this.grupe.rotation.y=e.kryptis;for(const[t,i]of this.modeliai)i&&(i.modelis.visible=t===e);if(this.modeliai.has(e))return this.idekMeskere();this.modeliai.set(e,null),this.meskere.grupe.removeFromParent(),Ii(e.modelis).then(t=>{if(this.sunaikinta)return Mt(t.scene);t.scene.traverse(i=>i.layers.set(this.sluoksnis)),t.scene.visible=e===this.kur,this.grupe.add(t.scene),this.modeliai.set(e,{modelis:t.scene,lizdas:t.scene.getObjectByName("lizdas")??t.scene}),this.idekMeskere()},()=>{})}}get lizdas(){return(this.kur&&this.modeliai.get(this.kur)?.lizdas)??null}idekMeskere(){this.lizdas?.add(this.meskere.grupe)}get vandenyje(){return[this.valas.mesh,this.plude.grupe]}get yra(){return this.lizdas!==null&&this.grupe.visible}virsus(e){return this.grupe.localToWorld(e.set(0,.27,0))}arPataike(e,t,i,n,a){if(!this.yra)return!1;const r=[this.a.set(0,0,0),this.b.set(0,.45,0)].map(o=>this.ekrane(this.grupe.localToWorld(o),i,n,a));if(this.meskere.grupe.visible){this.meskere.virsunesVieta(this.a);const o=this.lizdas.getWorldPosition(this.b),l=Math.max(.01,this.a.distanceTo(o));r.push(this.ekrane(this.a.lerp(o,1-Math.min(1,Kb/l)),i,n,a))}return r.some((o,l)=>{const c=r[l-1];if(!c||!o)return!1;const[u,h]=[o.x-c.x,o.y-c.y],d=Math.max(0,Math.min(1,((e-c.x)*u+(t-c.y)*h)/Math.max(1,u*u+h*h)));return Math.hypot(e-c.x-u*d,t-c.y-h*d)<qb})}atnaujink(e,t){this.statyk(t.valtyje?Xb:Wb),this.pagrindas.quaternion.copy(t.siubavimas),this.grupe.visible=!0;const i=e.turi&&this.lizdas!==null?e.pludesVieta:null;if(this.meskere.grupe.visible=this.valas.mesh.visible=i!==null&&!t.laimikis,this.plude.grupe.visible=i!==null,!i)return void this.pagrindas.updateMatrixWorld(!0);this.meskere.naudok(e.meskere,e.isvaizda);const n=e.faze==="kimba",a=(t.dabar-e.kimbaNuo)/1e3,r=n?.32+Math.abs(Math.sin(a*9))*.3:.05;this.lenkimas+=(r-this.lenkimas)*Math.min(1,t.dt*9),this.meskere.nustatykRankoje(this.lenkimas,0),this.meskere.varpelis(t.varpelis,n?1:0,t.laikas),this.pagrindas.updateMatrixWorld(!0),this.meskere.virsunesVieta(this.virsune);const o=i.atstumas;t.vandenyje(o,i.kampas,this.galas);const l=ji(t.priekis+o);this.galas.y=(Math.sin(t.laikas*2+2)*.012-(e.guli?.03:pn))*l;let c=.1+o*.012,u=e.guli?1.35:Math.sin(t.laikas*1.5+1)*.06;n&&(this.kimbaNuo!==e.kimbaNuo&&(this.kimbaNuo=e.kimbaNuo,t.ratilai.ismesk(this.galas.x,this.galas.z,1.4,1.4,.7),t.purslai.pliumpt(this.galas.x,.02,this.galas.z,10,.6)),e.kibimas?.budas==="guldo"?u=-1.4:this.galas.y=-.5-Math.abs(Math.sin(a*13))*.06,this.galas.x+=Math.sin(a*2.3)*.3,c=.03,t.dabar>this.kitasRatilas&&(this.kitasRatilas=t.dabar+280,t.ratilai.ismesk(this.galas.x,this.galas.z,.7,1,.5))),this.plude.padek(this.galas,t.kamera.position,t.kamera.fov,t.naktis,t.ekranoAukstis),this.plude.grupe.rotation.z=u,this.valas.atnaujink(this.virsune,this.galas,c,t.kamera,t.naktis,t.ekranoAukstis)}ekrane(e,t,i,n){return e.project(n),e.z>1?null:{x:(e.x+1)/2*t,y:(1-e.y)/2*i}}sunaikink(){this.sunaikinta=!0,this.meskere.sunaikink(),this.valas.sunaikink(),this.plude.sunaikink(),Mt(this.pagrindas)}}const $b=`
  uniform float uLaikas;
  uniform float uBangos;
  uniform vec2 uSlinktis;
  varying vec3 vPasaulis;
  void main() {
    vec4 p = modelMatrix * vec4(position, 1.0);
    // Didžiosios bangos šiek tiek kilnoja ir patį paviršių (toli — mažiau).
    float toli = clamp(length(p.xz - cameraPosition.xz) / 60.0, 0.0, 1.0);
    p.y += (sin((p.x + uSlinktis.x) * 0.35 + uLaikas * 1.1) * 0.5 + sin((p.z + uSlinktis.y) * 0.27 - uLaikas * 0.9) * 0.5) * 0.05 * uBangos * (1.0 - toli);
    vPasaulis = p.xyz;
    gl_Position = projectionMatrix * viewMatrix * p;
  }
`,jb=`
  uniform float uLaikas;
  uniform float uBangos;
  uniform vec2 uSlinktis;
  uniform float uBlizgesys;
  uniform vec3 uSekluma;
  uniform vec3 uGelme;
  uniform vec3 uDangusVirsus;
  uniform vec3 uDangusHorizontas;
  uniform vec3 uSaulesKryptis;
  uniform vec3 uSaulesSpalva;
  uniform vec3 uRukoSpalva;
  uniform float uRukasNuo;
  uniform float uRukasIki;
  uniform sampler2D uNormales;
  uniform float uYraNormales;
  uniform sampler2D uMiskas0;
  uniform sampler2D uMiskas1;
  uniform float uMiskoMatomumas;
  uniform vec3 uMiskoSpalva;
  // Duobės: vidurys (x, z), spindulys ir kiek ji matoma.
  uniform vec4 uDuobes[3];
  // Ratilai: vidurys (x, z), spindulys, šlaito statumas; ir bangos ilgis.
  uniform int uRatiluKiek;
  uniform vec4 uRatilai[${ts}];
  uniform float uRatiluBangos[${ts}];
  // Pėdsakai: smaigalys (x, z), kryptis atgal; ir ilgis, plotis, statumas.
  uniform vec4 uPedsakai[${Za}];
  uniform vec3 uPedsakuDydis[${Za}];
  uniform float uLietus;
  // Žuvis po vandeniu: vieta (x, z), kryptis; ir pusilgis, puspločio dalis, ryškumas.
  uniform vec4 uZuvis;
  uniform vec3 uZuviesDydis;
  varying vec3 vPasaulis;

  const float RAIBULIAI = 0.2;
  /** Nuo kurios vietos tolimo kranto paveikslas jau nebe permatomas (0 — apačia). */
  const float KRANTO_APACIA = 0.14;

  // Kiek metrų vandens telpa viename ekrano taške — toli jų daug.
  float taske = 0.0;

  // Viena banga: aukščio išvestinė (gradientas) kryptimi d. Kai bangos ilgio
  // nebeužtenka dviem taškams, matytųsi ne ji, o greitai lekiantys brūkšniai
  // (žaidėjas, 2026-12-26: „vandens linija važinėja labai greitai“) — tokia dingsta.
  vec2 banga(vec2 p, vec2 d, float daznis, float aukstis, float greitis) {
    aukstis *= 1.0 - smoothstep(0.12, 0.4, taske * daznis / 6.2832);
    float f = dot(normalize(d), p) * daznis + uLaikas * greitis;
    return normalize(d) * (cos(f) * daznis * aukstis);
  }

  // RATILAI: priekyje aukščiausia ketera, paskui ją — dar pora vis žemesnių.
  vec2 ratilai(vec2 p) {
    vec2 g = vec2(0.0);
    for (int i = 0; i < ${ts}; i++) {
      if (i >= uRatiluKiek) break;
      vec2 d = p - uRatilai[i].xy;
      float ilgis = uRatiluBangos[i];
      float riba = uRatilai[i].z + ilgis * 1.3;
      float r2 = dot(d, d);
      if (r2 > riba * riba) continue;
      float r = sqrt(r2);
      float s = (r - uRatilai[i].z) / ilgis;
      float gaubtas = s > 0.0 ? exp(-s * s * 3.5) : exp(-s * s * 0.4);
      g += d / max(r, 0.001) * cos(s * 6.2832) * gaubtas * smoothstep(0.0, ilgis * 0.6, r) * uRatilai[i].w;
    }
    return g;
  }

  // PĖDSAKAS: dvi šakos į šonus ir suraibęs vanduo tarp jų.
  vec2 pedsakai(vec2 p) {
    vec2 g = vec2(0.0);
    for (int i = 0; i < ${Za}; i++) {
      vec3 dydis = uPedsakuDydis[i];
      if (dydis.z <= 0.0) continue;
      vec2 atgal = uPedsakai[i].zw;
      vec2 skersai = vec2(-atgal.y, atgal.x);
      vec2 d = p - uPedsakai[i].xy;
      float t = dot(d, atgal) / dydis.x;
      float s = dot(d, skersai);
      if (t < -0.12 || t > 1.0 || abs(s) > dydis.y) continue;
      float pusis = s < 0.0 ? -1.0 : 1.0;
      float saka = 0.5 * dydis.y * pow(max(t, 0.0), 0.8);
      float storis = dydis.y * (0.07 + 0.11 * max(t, 0.0));
      float nuo = (abs(s) - saka) / storis;
      float gesta = smoothstep(-0.12, 0.03, t) * pow(1.0 - max(t, 0.0), 1.2) * dydis.z;
      vec2 slaitas = normalize(skersai * pusis * dydis.x - atgal * dydis.y * 0.5);
      g += slaitas * cos(nuo * 2.6) * exp(-nuo * nuo * 0.9) * gesta;
      float viduje = 1.0 - smoothstep(saka * 0.6, saka + 0.02, abs(s));
      g += atgal * sin(t * dydis.x * 6.2832 / (0.22 + dydis.y * 0.25) - uLaikas * 7.0) * viduje * gesta * 0.45;
    }
    return g;
  }

  // LIETAUS LAŠAI: kiekviename langelyje vis kitoje vietoje pliumpteli lašas.
  vec2 lasai(vec2 p, float langelis, float greitis) {
    vec2 q = p / langelis;
    vec2 kuris = floor(q);
    float h = fract(sin(dot(kuris, vec2(127.1, 311.7))) * 43758.5453);
    float t = uLaikas * greitis + h * 9.0;
    float karta = floor(t);
    t -= karta;
    vec2 vieta = vec2(fract(h * 13.7 + karta * 0.618), fract(h * 71.3 + karta * 0.381)) * 0.5 + 0.25;
    vec2 d = q - kuris - vieta;
    float r = length(d);
    float s = (r - t * 0.22) / 0.055;
    return d / max(r, 0.001) * cos(s * 2.6) * exp(-s * s * 0.8) * (1.0 - t) * (1.0 - t);
  }

  // ŽUVIS PO VANDENIU: 1 — viduryje, kraštai minkšti. Uodega lėtai mojuoja.
  float zuvis(vec2 p) {
    if (uZuviesDydis.z <= 0.0) return 0.0;
    vec2 d = p - uZuvis.xy;
    if (dot(d, d) > uZuviesDydis.x * uZuviesDydis.x * 2.6) return 0.0;
    float a = dot(d, uZuvis.zw) / uZuviesDydis.x;
    float c = dot(d, vec2(-uZuvis.w, uZuvis.z)) / uZuviesDydis.x;
    float uodega = smoothstep(0.3, -1.0, a);
    c += sin(a * 2.6 + uLaikas * 7.0) * 0.16 * uodega;
    float kunas = uZuviesDydis.y * sqrt(max(0.0, 1.0 - pow((a - 0.12) / (a > 0.12 ? 0.86 : 0.95), 2.0)));
    float pelekas = uZuviesDydis.y * 0.9 * smoothstep(-0.72, -1.0, a) * step(-1.02, a);
    float plotis = max(kunas, pelekas);
    return plotis <= 0.0 ? 0.0 : 1.0 - smoothstep(plotis * 0.45, plotis * 1.25, abs(c));
  }

  // TOLIMO KRANTO ATSPINDYS. Nuo vandens atšokęs žvilgsnis eina iki kranto už
  // ${ia} m — koks medis ten auga, toks ir atsispindi.
  vec4 miskas(vec3 r) {
    vec2 kur = normalize(r.xz);
    float liko = max(${ia.toFixed(1)} - length(vPasaulis.xz), 0.0);
    vec2 krante = vPasaulis.xz + kur * liko;
    float aukstis = liko * max(r.y, 0.0) / max(length(r.xz), 0.001);
    float platuma = degrees(atan((aukstis - ${yn.toFixed(1)}) / ${ia.toFixed(1)}));
    float ilguma = degrees(atan(krante.x, -krante.y));
    // Už nupiešto krašto krantas — veidrodinis (žr. Tolis3D \`uzKrasto\`).
    float uz = max(abs(ilguma) - ${di.toFixed(1)}, 0.0) * ${(di/(180-di)).toFixed(4)};
    ilguma = clamp(ilguma, ${(-di).toFixed(1)}, ${di.toFixed(1)}) - sign(ilguma) * uz;
    float x = (ilguma + ${di.toFixed(1)}) / ${di.toFixed(1)};
    float y = (platuma - (${yo.toFixed(4)})) / ${(Mo-yo).toFixed(4)};
    if (y > 1.0) return vec4(0.0);
    // Po krantu paveiksle tuščia: ten atspindima pati pakrantė, o ne dangus —
    // kitaip palei visą tolimą krantą driekiasi ir virpa pilka linija.
    y = max(y, KRANTO_APACIA);
    vec4 t = x < 1.0 ? textureLod(uMiskas0, vec2(x, y), 3.2) : textureLod(uMiskas1, vec2(x - 1.0, y), 3.2);
    // Medžių viršūnės vandenyje išsilieja į dangų, o ne nukerpamos.
    float virsune = 1.0 - smoothstep(0.7, 1.0, y);
    return vec4(pow(t.rgb / max(t.a, 0.01), vec3(2.2)) * uMiskoSpalva, t.a * uMiskoMatomumas * virsune);
  }

  void main() {
    vec2 p = vPasaulis.xz;
    float atstumas = length(cameraPosition - vPasaulis);
    // BANGELIŲ DYDIS — tai, iš ko akis sprendžia atstumą. Ežere jos 0,3–2 m
    // ilgio; iki 2026-12-24 buvo iki 11 m, tad vanduo atrodė kaip bala iš arti.
    // Kiekviena, vos tapusi per smulki akiai, suliejama — kitaip mirguliuotų.
    // Kai pats plaukiu (žr. PagalbaDraugui.ts), bangos lieka ten, kur buvo.
    vec2 w = p + uSlinktis;
    vec2 q = w + 0.35 * vec2(sin(w.y * 0.37 + uLaikas * 0.2), sin(w.x * 0.31 - uLaikas * 0.17));
    taske = max(length(dFdx(w)), length(dFdy(w)));
    vec2 g = vec2(0.0);
    g += banga(w, vec2(0.9, 0.4), 0.9, 0.024, 1.4);
    g += banga(q, vec2(-0.5, 0.8), 1.9, 0.018 * exp(-atstumas / 130.0), 2.2);
    g += banga(q, vec2(0.2, -1.0), 3.4, 0.0125 * exp(-atstumas / 75.0), 3.0);
    // SMULKŪS RAIBULIAI — dailininko bangelių paveikslėlis, dviem dydžiais ir
    // į skirtingas puses, kad nesimatytų, jog kartojasi.
    if (uYraNormales > 0.5) {
      vec2 r1 = texture2D(uNormales, w / 7.0 + uLaikas * vec2(0.013, 0.009)).xy * 2.0 - 1.0;
      vec2 r2 = texture2D(uNormales, w.yx / 2.9 - uLaikas * vec2(0.021, 0.016)).yx * 2.0 - 1.0;
      g += (r1 + r2 * exp(-atstumas / 45.0)) * RAIBULIAI;
    }
    g *= uBangos;
    // Bangos nuo to, kas vandenyje vyksta: plūdės, žuvies, lašų.
    vec2 gyva = ratilai(p) + pedsakai(p);
    if (uLietus > 0.0) gyva += (lasai(w, 0.9, 1.5) + lasai(w + 7.3, 1.5, 1.1)) * uLietus * 1.5 * exp(-atstumas / 18.0);
    vec3 n = normalize(vec3(-g.x - gyva.x, 1.0, -g.y - gyva.y));

    vec3 v = normalize(cameraPosition - vPasaulis);
    float fresnel = 0.06 + 0.94 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
    // ATSPINDYS — RAMESNIO PAVIRŠIAUS (2026-12-24, žaidėjas: „vanduo per daug
    // blizga“). Toliau viename ekrano taške telpa daug bangelių, tad matomas jų
    // vidurkis: kiekvienai atskirai mėtant atspindį tai į mišką, tai į dangų,
    // vanduo tolumoje mirguliavo baltais brūkšneliais.
    float ramu = mix(0.62, 0.16, smoothstep(6.0, 55.0, atstumas));
    vec2 gr = g * ramu + gyva * max(ramu, 0.45);
    vec3 r = reflect(-v, normalize(vec3(-gr.x, 1.0, -gr.y)));
    vec3 dangus = mix(uDangusHorizontas, uDangusVirsus, clamp(r.y * 1.8, 0.0, 1.0));

    vec4 m = uMiskoMatomumas > 0.0 ? miskas(r) : vec4(0.0);
    dangus = mix(dangus, m.rgb, m.a);

    // Gylis — pagal atstumą nuo žvejo (jis stovi koordinačių pradžioje):
    // tolygiai gilyn iki tolimiausio metimo, be ribų (2026-12-23).
    float d = length(vPasaulis.xz);
    float gylis = 0.1 + 0.9 * smoothstep(3.0, 60.0, d);
    vec3 vanduo = mix(uSekluma, uGelme, gylis);
    // DUOBĖS — tamsesnis vanduo. Iš arti matosi gerai, tolyn vis menkiau: pro
    // atspindžius dugno nebepamatysi, tolimą duobę tenka rasti matuojant gylį.
    float duobe = 0.0;
    for (int i = 0; i < 3; i++) {
      vec2 nuo = (p - uDuobes[i].xy) / max(uDuobes[i].z, 0.1);
      duobe = max(duobe, exp(-dot(nuo, nuo) * 1.2) * uDuobes[i].w);
    }
    vanduo = mix(vanduo, uGelme * 0.45, duobe * 0.85);
    // Žuvies šešėlis — PO paviršiumi: pro bangeles jo kraštai virpa.
    float seselis = zuvis(p + (g + gyva) * 0.35) * uZuviesDydis.z;
    vanduo *= 1.0 - 0.75 * seselis;

    vec3 spalva = mix(vanduo, dangus, fresnel) * (1.0 - 0.7 * duobe * exp(-atstumas / 60.0)) * (1.0 - 0.45 * seselis);
    // Švelnus takas, o ne kibirkštys: aštrus ir ryškus (160; 3,0) kas kadrą
    // įsižiebdavo vis kitoje bangelėje ir vanduo mirguliavo (žaidėjas, 2026-12-24).
    float sauleje = max(dot(reflect(-v, n), uSaulesKryptis), 0.0);
    float takas = pow(sauleje, 70.0) * 0.7 * exp(-atstumas / 160.0) + pow(sauleje, 14.0) * 0.14;
    // Saulės takas — tik kur vandenyje dangus, o ne miškas.
    spalva += uSaulesSpalva * takas * uBlizgesys * (1.0 - m.a);

    float rukas = smoothstep(uRukasNuo, uRukasIki, atstumas);
    spalva = mix(spalva, uRukoSpalva, rukas);
    gl_FragColor = vec4(spalva, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;class Zb{mesh;medziaga;sunaikinta=!1;constructor(){const e=new da(420,260,180,120);e.rotateX(-Math.PI/2),e.translate(0,0,-120),this.medziaga=new tn({vertexShader:$b,fragmentShader:jb,uniforms:{uLaikas:{value:0},uBangos:{value:1},uSlinktis:{value:new Ge},uBlizgesys:{value:1},uSekluma:{value:new Ee},uGelme:{value:new Ee},uDangusVirsus:{value:new Ee},uDangusHorizontas:{value:new Ee},uSaulesKryptis:{value:new L(0,1,0)},uSaulesSpalva:{value:new Ee},uRukoSpalva:{value:new Ee},uRukasNuo:{value:60},uRukasIki:{value:260},uNormales:{value:null},uYraNormales:{value:0},uMiskas0:{value:null},uMiskas1:{value:null},uMiskoMatomumas:{value:0},uMiskoSpalva:{value:new Ee(16777215)},uDuobes:{value:[new rt,new rt,new rt]},uRatiluKiek:{value:0},uRatilai:{value:Array.from({length:ts},()=>new rt)},uRatiluBangos:{value:new Float32Array(ts)},uPedsakai:{value:Array.from({length:Za},()=>new rt)},uPedsakuDydis:{value:Array.from({length:Za},()=>new L)},uLietus:{value:0},uZuvis:{value:new rt(0,0,1,0)},uZuviesDydis:{value:new L(1,1,0)}}}),this.mesh=new ot(e,this.medziaga),Oi("vanduo-normales",!1,()=>!this.sunaikinta).then(t=>{if(!t||this.sunaikinta)return;const i=ha(t);i.wrapS=i.wrapT=ns,this.medziaga.uniforms.uNormales.value=i,this.medziaga.uniforms.uYraNormales.value=1})}nustatyk(e){const t=this.medziaga.uniforms;t.uSekluma.value.copy(e.sekluma),t.uGelme.value.copy(e.gelme),t.uDangusVirsus.value.copy(e.dangusVirsus),t.uDangusHorizontas.value.copy(e.dangusHorizontas),t.uSaulesKryptis.value.copy(e.saulesKryptis),t.uSaulesSpalva.value.copy(e.saulesSpalva),t.uRukoSpalva.value.copy(e.rukoSpalva),t.uMiskoSpalva.value.copy(e.vaizdoSpalva),t.uRukasNuo.value=e.rukasNuo,t.uRukasIki.value=e.rukasIki,t.uBangos.value=e.bangos,t.uBlizgesys.value=e.blizgesys}duobe(e,t,i,n){this.medziaga.uniforms.uDuobes.value[e]?.set(t,i,n,1)}judink(e,t,i){const n=this.medziaga.uniforms;n.uRatiluKiek.value=e.kiek,n.uRatilai.value=e.vietos,n.uRatiluBangos.value=e.bangos,t.forEach((a,r)=>{n.uPedsakai.value[r]?.copy(a.vieta),n.uPedsakuDydis.value[r]?.copy(a.dydis)}),n.uLietus.value=i}zuvis(e){const t=this.medziaga.uniforms;t.uZuvis.value.set(e.x,e.z,Math.sin(e.kursas),-Math.cos(e.kursas)),t.uZuviesDydis.value.set(e.ilgis/2,e.plotis/Math.max(.01,e.ilgis),e.ryskumas)}slinktis(e,t,i){this.medziaga.uniforms.uSlinktis.value.set(e,t),this.mesh.rotation.y=-i}atspindek(e){const t=this.medziaga.uniforms;t.uMiskoMatomumas.value=e?.matomumas??0,t.uMiskas0.value=e?.teksturos[0]??null,t.uMiskas1.value=e?.teksturos[1]??null}atnaujink(e){this.medziaga.uniforms.uLaikas.value=e}aukstis(e,t){const i=this.medziaga.uniforms,n=i.uLaikas.value,a=Math.min(1,Math.hypot(e,t)/60),r=i.uSlinktis.value;return(Math.sin((e+r.x)*.35+n*1.1)*.5+Math.sin((t+r.y)*.27-n*.9)*.5)*.05*i.uBangos.value*(1-a)}sunaikink(){this.sunaikinta=!0,this.medziaga.uniforms.uNormales.value?.dispose(),this.mesh.geometry.dispose(),this.medziaga.dispose()}}const Jb=6e3,xd=220,Qb=new L(1,1,1),eE=new L(0,1,0),tE=$a.seda*.5,iE={r:new L(.75,-.95,.1),l:new L(-.7,-1,.1)},nE=.62,Md=s=>({kaulas:s,vieta:s.position.clone(),posukis:s.quaternion.clone(),mastelis:s.scale.clone()});class sE{constructor(e){this.sluoksnis=e}sluoksnis;grupe=new pt;lytis=null;spalvos="";modelis=null;dabar=null;paskutinisNr=0;valtyje=!1;sunaikinta=!1;a=new L;b=new L;c=new L;kryptis=new L;polius=new L;alkune=new L;t=new L;q1=new Kt;q2=new Kt;q3=new Kt;m1=new We;m2=new We;tikslas=new We;mastelis=new L;get yra(){return this.modelis!==null}get rodoma(){return this.dabar?.nuo!=null?this.dabar.rusis:null}naudok(e,t){this.valtyje=t,e.lytis!==this.lytis&&(this.lytis=e.lytis,Ii(e.lytis==="moteris"?"zvejys-as-moteris":"zvejys-as").then(a=>{if(this.sunaikinta||e.lytis!==this.lytis||(this.pasalink(),this.modelis=this.paruosk(a),!this.modelis))return Mt(a.scene);this.grupe.add(a.scene)},()=>{}));const i=`${e.oda}|${e.marskiniu}|${e.kelniu}`;if(!this.modelis||i===this.spalvos)return;this.spalvos=i;const n={oda:e.oda,marskiniai:e.marskiniu,kelnes:e.kelniu};this.modelis.scena.traverse(a=>{const r=a.material;r&&n[r.name]&&r.color.set(n[r.name])})}paruosk({scene:e,animations:t}){const i=[];e.traverse(h=>{h.frustumCulled=!1,h.layers.set(this.sluoksnis),h.isSkinnedMesh&&i.push(h);const d=h.material;d?.name==="seselis"&&(d.depthWrite=!1)});const n=h=>{for(const{skeleton:d}of i){const f=d.bones.findIndex(g=>g.name===h);if(f>=0)return d.boneInverses[f].clone().invert()}return null},a=(h,d)=>{const[f,g,x,p]=[`upperarm_${h}`,`lowerarm_${h}`,`hand_${h}`,d].map(A=>e.getObjectByName(A)),[m,y]=[n(`lowerarm_${h}`),n(`hand_${h}`)];return!f||!g||!x||!p||!m||!y?null:(p.updateMatrix(),{petys:f,dilbis:g,plastaka:x,laikymas:p.matrix.clone().invert(),ramybe:new Kt().setFromRotationMatrix(m.invert().multiply(y)),klipo:[f,g,x].map(Md)})},r=a("r","meskeres-vieta"),o=a("l","rankeneles-vieta"),l=e.getObjectByName("d_kedute");if(!r||!o||!l||!["ramus",...ZM].every(h=>t.some(d=>d.name===h)))return console.warn("Žvejo modelis be reikiamų kaulų ar judesių"),null;const c=new au(e),u=new Map(t.map(h=>[h.name,c.clipAction(h).play()]));return this.spalvos="",{scena:e,maisytuvas:c,klipai:u,kedute:Md(l),rankos:{r,l:o}}}zingsnis(e,t,i){this.dabar&&this.dabar.nr!==e?.nr&&(this.dabar=null),e&&e.nr!==this.paskutinisNr&&(this.paskutinisNr=e.nr,this.dabar={...e,praso:i,nuo:null});const n=this.dabar;if(!n||n.nuo===null&&(this.modelis&&t?n.nuo=i-(this.valtyje&&n.rusis==="seda"?tE:0):i-n.praso>Jb&&(this.dabar=null),n.nuo===null))return null;const a=ny(n.rusis,i-n.nuo);return a||(this.dabar=null),a}atnaujink(e,t,i,n=0,a=null){const r=this.modelis;if(!r)return;const o=t?.klipas!=null?this.rodoma:null,l=o==="seda"?1:(t?.klipoMs??0)/xd,c=o?Math.max(0,Math.min(1,l,(t.klipoLiko??0)/xd)):0;for(const[f,g]of r.klipai){const x=f===o,p=g.getClip().duration;g.setEffectiveWeight(f==="ramus"?1-c:x?c:0),f==="ramus"?g.time=e%p:x&&(g.time=Math.min(p-1e-4,t.klipas*p))}const u=[...r.rankos.r.klipo,...r.rankos.l.klipo,r.kedute];for(const f of u)f.kaulas.position.copy(f.vieta),f.kaulas.quaternion.copy(f.posukis),f.kaulas.scale.copy(f.mastelis);r.maisytuvas.update(0);for(const f of u)f.vieta.copy(f.kaulas.position),f.posukis.copy(f.kaulas.quaternion),f.mastelis.copy(f.kaulas.scale);if(this.valtyje&&r.kedute.kaulas.scale.setScalar(0),this.grupe.updateMatrixWorld(!0),a&&a.paimta>0&&a.graibstas.kairesMatrica){const f=Math.min(1,a.paimta*2.5);this.istiesk("r",this.tikslas.multiplyMatrices(a.graibstas.grupe.matrixWorld,r.rankos.r.laikymas),f),this.istiesk("l",this.tikslas.multiplyMatrices(a.graibstas.kairesMatrica,r.rankos.l.laikymas),f);return}const h=1-Math.max(t?.meskereNuleista??0,a?.padeta??0);if(h<=.001)return;const d=i.rankenosMatrica;this.istiesk("r",this.tikslas.multiplyMatrices(d,r.rankos.r.laikymas),h),i.galvutesVieta(this.t),n>0&&this.t.lerp(i.galoVieta(this.c),Math.min(1,n*3)),this.tikslas.copy(d).setPosition(this.t),this.istiesk("l",this.tikslas.multiply(r.rankos.l.laikymas),h)}uzdek(e,t,i){this.m2.compose(t,i,Qb),this.m1.copy(e.parent.matrixWorld).invert().multiply(this.m2).decompose(e.position,e.quaternion,this.mastelis),e.updateMatrixWorld(!0)}nukreipk(e,t,i){this.c.setFromMatrixColumn(e.matrixWorld,1).normalize(),this.q1.setFromUnitVectors(this.c,this.kryptis.subVectors(i,t).normalize()),this.uzdek(e,t,this.q1.multiply(this.q2.setFromRotationMatrix(e.matrixWorld)))}istiesk(e,t,i){const{petys:n,dilbis:a,plastaka:r,ramybe:o,klipo:l}=this.modelis.rankos[e],{a:c,b:u,t:h,polius:d,alkune:f}=this;c.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(a.matrixWorld),this.c.setFromMatrixPosition(r.matrixWorld);const g=c.distanceTo(u),x=u.distanceTo(this.c);h.setFromMatrixPosition(t);const p=this.b.subVectors(h,c),m=p.length()-(g+x)*.97;m>0&&(c.addScaledVector(p.normalize(),m),p.subVectors(h,c));const y=p.length();p.normalize(),d.copy(iE[e]).applyMatrix4(this.grupe.matrixWorld).sub(c),d.addScaledVector(p,-d.dot(p)).normalize();const A=Math.max(-1,Math.min(1,(g*g+y*y-x*x)/(2*g*y)));f.copy(c).addScaledVector(p,g*A).addScaledVector(d,g*Math.sqrt(1-A*A)),this.nukreipk(n,c,f),this.nukreipk(a,f,h);const S=this.q3.setFromRotationMatrix(t);this.q1.copy(S).multiply(this.q2.copy(o).invert()),this.q2.setFromRotationMatrix(a.matrixWorld).invert().multiply(this.q1);const T=Math.atan2(Math.sin(2*Math.atan2(this.q2.y,this.q2.w)),Math.cos(2*Math.atan2(this.q2.y,this.q2.w)));if(a.quaternion.multiply(this.q1.setFromAxisAngle(eE,Math.max(-1.75,Math.min(1.75,T))*nE)),a.updateMatrixWorld(!0),this.uzdek(r,h,S),!(i>=1)){for(const{kaulas:E,vieta:_,posukis:b}of l)E.position.lerpVectors(_,E.position,i),E.quaternion.copy(this.q1.slerpQuaternions(b,E.quaternion,i));n.updateMatrixWorld(!0)}}pasalink(){this.modelis&&(this.modelis.maisytuvas.stopAllAction(),this.modelis.scena.removeFromParent(),Mt(this.modelis.scena),this.modelis=null)}sunaikink(){this.sunaikinta=!0,this.dabar=null,this.pasalink()}}const Cl=[{atstumas:11,kampas:-.5},{atstumas:18,kampas:-.72},{atstumas:25,kampas:-.42},{atstumas:13,kampas:.6},{atstumas:20,kampas:.4},{atstumas:27,kampas:.66}],Il={x:1.5,z:-.7,dydis:.7},aE=2.6,rE=.1,yd=s=>Math.pow(Math.max(1,s/10),.65);class oE{grupe=new pt;modelis=null;sunaikinta=!1;constructor(){this.grupe.name="zoles",Ii("zoles").then(e=>{if(this.sunaikinta)return Mt(e.scene);this.modelis=e.scene,Cl.forEach((t,i)=>{const n=new pt;n.position.set(Math.sin(t.kampas)*t.atstumas,0,-Math.cos(t.kampas)*t.atstumas),n.rotation.y=i*2.4,n.scale.setScalar(yd(t.atstumas));const a=e.scene.clone();a.position.set(Il.x,0,Il.z),a.rotation.y=2,a.scale.setScalar(Il.dydis),n.add(e.scene.clone(),a),this.grupe.add(n)})},()=>{})}get yra(){return this.modelis!==null}atnaujink(e){for(const t of this.grupe.children)t.position.y=e.aukstis(t.position.x,t.position.z)}prie(e,t){return this.yra&&Cl.some(i=>Math.hypot(Math.sin(i.kampas)*i.atstumas-e,Math.cos(i.kampas)*i.atstumas+t)<aE*yd(i.atstumas))}arciausios(e,t,i){const n=Math.atan2(e.x,-e.z),a=Math.hypot(e.x,e.z);let r=1/0;i.set(Math.sin(n+t*.2)*a,0,-Math.cos(n+t*.2)*a);for(const o of Cl){if((o.kampas-n)*t<rE)continue;const l=Math.sin(o.kampas)*o.atstumas,c=-Math.cos(o.kampas)*o.atstumas,u=Math.hypot(l-e.x,c-e.z);u>=r||(r=u,i.set(l,0,c))}}sunaikink(){this.sunaikinta=!0,this.modelis&&Mt(this.modelis)}}const lE=.15;class cE{constructor(e){this.sluoksnis=e,this.grupe.name="radinys",this.grupe.visible=!1}sluoksnis;grupe=new pt;modeliai=new Map;prasyta=new Set;medziagos=[];sunaikinta=!1;get modelis(){if(!this.grupe.visible)return null;for(const[e,t]of this.modeliai)if(t.visible)return e;return null}krauk(e){this.prasyta.has(e)||(this.prasyta.add(e),Ii(`radinys-${e}`).then(t=>{if(this.sunaikinta)return Mt(t.scene);t.scene.visible=!1,t.scene.traverse(i=>{i.layers.set(this.sluoksnis),!(!(i instanceof ot)||!(i.material instanceof Vi))&&i.material.map&&(i.material.emissiveMap=i.material.map,i.material.emissive=new Ee(16777215),i.material.emissiveIntensity=0,this.medziagos.push(i.material))}),this.modeliai.set(e,t.scene),this.grupe.add(t.scene)},()=>this.prasyta.delete(e)))}kabink(e,t,i,n){this.grupe.visible=!0,this.grupe.position.copy(t),this.grupe.rotation.set(Math.sin(i*1.9)*.05,.5+Math.sin(i*.8)*.7,Math.sin(i*2.3)*.05);for(const[a,r]of this.modeliai)r.visible=a===e;for(const a of this.medziagos)a.emissiveIntensity=lE*n}slepk(){this.grupe.visible=!1}sunaikink(){this.sunaikinta=!0;for(const e of this.modeliai.values())Mt(e)}}const Wf=0;function uE(s,e,t){return t.set(Math.sin(e)*s,Wf,-Math.cos(e)*s)}function Jr(s){return s<=0||s>=1?0:Math.sin(s*Math.PI)}function hE(s){return Math.atan2(Math.sin(s),Math.cos(s))}function Di(s,e,t,i){return s+(e-s)*Math.min(1,t*i)}const dE=1.1,fE=14,$s={x:0,z:0,pasukta:0},pE=1.1,Sd=.88,mE=new L(.1,-.4,-.36),gE=9,_E=1500,vE=new L(.05,.2,.16),xE=45,ME=48,yE=.35,dn=1,bd=11569756,Pl=new Ee(16770764),SE=11124735,Ed=4500,bE=2500,Xf=new L(-1.4,1.3,.5),EE=Xf.lengthSq()*Math.PI,TE=4.5,AE=230,wE=1.7;function NE(s,e){const t=window.matchMedia?.("(pointer: coarse)").matches??!1,i=new LM({antialias:!0,powerPreference:"high-performance"}),n=Math.min(window.devicePixelRatio||1,2),a=new FM;i.setPixelRatio(n),i.localClippingEnabled=!0,i.outputColorSpace=ri,i.toneMapping=Ic,i.toneMappingExposure=1.05;const r=i.domElement;r.className="z3-drobe",s.appendChild(r);const o=document.createElement("div");o.className="z3-virsus",o.innerHTML=`
    <div class="z3-taikinys" hidden></div>
    <div class="z3-juosta" hidden>
      <div class="z3-juosta-vidus"><div class="z3-juosta-pilna"></div><div class="z3-juosta-ruozas"></div><div class="z3-juosta-riba"></div></div>
      <div class="z3-atstumas"></div>
    </div>
    <div class="z3-kryptis z3-kryptis-kaire" hidden>‹</div>
    <div class="z3-kryptis z3-kryptis-desine" hidden>›</div>
    ${Ec.map(X=>`<div class="z3-daiktas" data-daiktas="${X}" hidden><b></b><span></span></div>`).join("")}
    <div class="z3-stabdis" hidden>
      <button type="button" data-stabdis="1" aria-label="Priveržti ritės stabdį">+</button>
      <div class="z3-stabdis-taskai">${"<i></i>".repeat(gr*2+1)}</div>
      <button type="button" data-stabdis="-1" aria-label="Atleisti ritės stabdį">−</button>
      <span>Stabdis</span>
    </div>
    <div class="z3-gylis" hidden>
      <button type="button" data-gylis="-1" aria-label="Masalą sekliau">▲</button>
      <button type="button" data-gylis="0" class="z3-gylis-kiek" aria-label="Masalo gylis. Paspaudus — vėl auto"></button>
      <button type="button" data-gylis="1" aria-label="Masalą giliau">▼</button>
      <span>Gylis</span>
    </div>
    <div class="z3-patarimas"></div>`,s.appendChild(o);const l=o.querySelector(".z3-taikinys"),c=o.querySelector(".z3-juosta"),u=o.querySelector(".z3-juosta-pilna"),h=o.querySelector(".z3-atstumas"),d=o.querySelector(".z3-patarimas"),f=o.querySelector(".z3-stabdis"),g=o.querySelector(".z3-gylis"),x=g.querySelector(".z3-gylis-kiek"),p=[...f.querySelectorAll("i")].reverse(),m=o.querySelector(".z3-juosta-ruozas");m.style.bottom=`${Ms.nuo/1.2*100}%`,m.style.height=`${(Ms.iki-Ms.nuo)/1.2*100}%`;const y=new Map(Ec.map(X=>{const be=o.querySelector(`.z3-daiktas[data-daiktas="${X}"]`);return[X,{e:be,vardas:be.querySelector("b"),kiek:be.querySelector("span"),parasas:"",w:0,h:0}]}));let A=[],S=null,T=null,E=null;const _=o.querySelector(".z3-kryptis-kaire"),b=o.querySelector(".z3-kryptis-desine"),P=new Fm;P.fog=new qc(13625075,110,460);const w=new Ti(55,16/9,.05,900);w.position.copy(Ki),P.add(w);const N=new mh(14675967,5991226,1.1),U=new ao(16774108,2.2),V=new ao(16777215,.7);V.position.set(.4,.6,1),w.add(V);const I=new pt;P.add(I),P.add(N,U,U.target);const G=new US(t),q=new Zb,H=new Vb(t),Q=new Hb(t);for(const X of[H.grupe,Q.grupe])X.position.set(Ki.x,Wf,Ki.z);let $=yn;const ie=new Kt,ae=new Li(0,0,0,"YXZ");let Ae=0;const Fe={...yp},J=(X,be,we)=>uE(Ae+X,Ho(be,Fe),we),ce=new FS,Me=new OS,Pe=new zS,de=new Po(dn),ze=new Lo,bt=new No,re=new wc,Ye=new wc,lt=new cE(dn),Xe=new oE,Lt=new TS,Nt=new jr,ni=new jr,Et=new jr,xi=[Nt,ni,Et],Dt=new jr,jt=new Yb(dn);P.add(jt.pagrindas,...jt.vandenyje),P.add(Xe.grupe,Lt.grupe);const li=new yS(o);let ut={x:0,z:0,pasukta:0},D=null;const Wt=new Hf(dn,new Dn(new L(0,1,0),0)),mt=new L,Tt=new L;let _e=0,kt=0;const De=new pt;De.add(de.grupe),I.add(De,Wt.grupe);const Ie=new sE(dn);P.add(Ie.grupe),U.layers.enable(dn);const R=new mh(16777215,bd,1),M=new ao(Pl,1);M.position.copy(V.position),w.add(M),P.add(R);for(const X of[R,M])X.layers.set(dn);const z=new Mf(16777215,EE,0,2);z.position.copy(Ki).add(Xf),z.layers.enable(dn),P.add(z);let oe=0,te=0;Pe.linijos.renderOrder=8,ze.mesh.renderOrder=9,P.add(G.grupe,q.mesh,H.grupe,Q.grupe,Me.taskai,Pe.linijos,ze.mesh,bt.grupe,re.kunas,Ye.kunas,lt.grupe,li.grupe);const fe=new Fn({color:16765770,transparent:!0,opacity:.9,depthWrite:!1}),ve=new Qc(.42,.8,36);ve.rotateX(-Math.PI/2);const Z=new ot(ve,fe);Z.renderOrder=3,Z.visible=!1,P.add(Z);let W=null,me=null,C=null,ee=0,j=!1,ge=-1e9;const he=X=>{performance.now()-X>AE||Oe?.faze!=="veda"||(j=!0,ge=performance.now())},se={suka:!1,puse:0,stabdis:0},Ce=X=>{se.stabdis=Math.max(-gr,Math.min(gr,se.stabdis+X))},qe=()=>Oe?.faze==="kova"&&(Oe.kova?.sunkumas??0)>=Ll,ne={suka:!1,kaire:!1,desine:!1,zemyn:!1};let Le=-1e9,Oe=null,ue={sonu:0,aukstyn:0};const je={sonu:0,aukstyn:0};let Ct=null,fi=0;const Es=X=>{const be=r.getBoundingClientRect(),[we,F]=[X.clientX-be.left,X.clientY-be.top],Vt=A.find(_t=>Math.abs(we-_t.x)<=_t.w/2&&F<=_t.y&&F>=_t.y-_t.h);return Vt?Vt.daiktas:jt.arPataike(we,F,be.width,be.height,w)?"stovas":Q.rask(we,F,be.width,be.height,w)},Gn=()=>{Le=performance.now(),e.onKirtis()},Do=X=>{const be=Oe;if(!(!be||be.blokuota||X.pointerType==="mouse"&&X.button!==0))if(X.preventDefault(),be.stovas.faze==="kimba"&&(be.faze==="laukia"||be.faze==="plaukia"||be.faze==="veda")&&Es(X)==="stovas")e.onDaiktas("stovas");else if(be.faze==="kimba")Gn();else if(be.faze==="laukia"||be.faze==="plaukia"){if(W)return;W={id:X.pointerId,x0:X.clientX,y0:X.clientY,rusis:null,metimas:null,daiktas:Es(X),zvilgsnis:ue},r.setPointerCapture?.(X.pointerId)}else(be.faze==="kova"||be.faze==="veda")&&(C={id:X.pointerId,x0:X.clientX,puse0:se.puse,nuo:performance.now()},r.setPointerCapture?.(X.pointerId))},fr=X=>{if(Ct=X.pointerType==="mouse"?{x:X.clientX,y:X.clientY}:null,W&&X.pointerId===W.id){const be=X.clientX-W.x0,we=X.clientY-W.y0;W.rusis??=Zh(be,we)&&(Oe?.faze==="laukia"?Zh(be,we):"dairosi"),W.rusis==="meta"?W.metimas=dp(be,we,window.innerWidth,window.innerHeight):W.rusis==="dairosi"&&(ue=El(jM(W.zvilgsnis,be,we,w.fov,r.clientHeight),je,w.fov,w.aspect))}else C&&X.pointerId===C.id&&(se.puse=Math.max(-1,Math.min(1,C.puse0+(X.clientX-C.x0)/(window.innerWidth*.22))))},pr=X=>{if(W&&X.pointerId===W.id){const{metimas:be,daiktas:we,rusis:F}=W;W=null;const Vt=Oe;if(!Vt||Vt.blokuota||F==="dairosi")return;Vt.faze==="laukia"?be?(me=be,e.onMetimas(be)):we&&!F&&e.onDaiktas(we):Vt.faze==="kimba"?Gn():Vt.faze==="plaukia"&&(we?e.onDaiktas(we):Gn())}else C&&X.pointerId===C.id&&(he(C.nuo),C=null)},En=X=>{W&&X.pointerId===W.id&&(W=null),C&&X.pointerId===C.id&&(C=null)},va=()=>{Ct=null};r.addEventListener("pointerdown",Do),r.addEventListener("pointermove",fr),r.addEventListener("pointerup",pr),r.addEventListener("pointercancel",En),r.addEventListener("pointerleave",va),r.addEventListener("contextmenu",X=>X.preventDefault());for(const X of f.querySelectorAll("button"))X.addEventListener("pointerdown",be=>{be.preventDefault(),Ce(Number(X.dataset.stabdis)),ds.click()});const rs=()=>{const X=Oe;return!!X&&X.faze==="laukia"&&!X.spiningas&&!X.blokuota};for(const X of g.querySelectorAll("button"))X.addEventListener("pointerdown",be=>{be.preventDefault(),rs()&&(e.onGylis(Number(X.dataset.gylis)),ds.click())});r.addEventListener("wheel",X=>{if(rs()){X.preventDefault(),e.onGylis(X.deltaY<0?-1:1);return}qe()&&(X.preventDefault(),Ce(X.deltaY<0?1:-1))},{passive:!1});const xa=(X,be)=>{if(!zt||hp(X))return;const we=Oe;if(!we||we.blokuota)return;const F=X.key;F===" "||F==="ArrowUp"||F==="w"||F==="W"?(X.preventDefault(),be&&!X.repeat&&(we.faze==="plaukia"||we.faze==="kimba")&&Gn(),be&&!X.repeat?ee=performance.now():be||he(ee),ne.suka=be):F==="ArrowLeft"||F==="a"||F==="A"?(X.preventDefault(),ne.kaire=be):F==="ArrowRight"||F==="d"||F==="D"?(X.preventDefault(),ne.desine=be):F==="ArrowDown"||F==="s"||F==="S"?(X.preventDefault(),ne.zemyn=be):be&&!X.repeat&&(F==="f"||F==="F")?e.onDaiktas("stovas"):be&&rs()&&(F==="e"||F==="E"||F==="q"||F==="Q")?e.onGylis(F==="e"||F==="E"?1:-1):be&&qe()&&(F==="+"||F==="="||F==="e"||F==="E")?Ce(1):be&&qe()&&(F==="-"||F==="q"||F==="Q")&&Ce(-1)},os=X=>xa(X,!0),Ma=X=>xa(X,!1);window.addEventListener("keydown",os),window.addEventListener("keyup",Ma);let ls=55;const an={plotis:1,aukstis:1},cs=()=>{const X=an.plotis=Math.max(1,s.clientWidth||window.innerWidth),be=an.aukstis=Math.max(1,s.clientHeight||window.innerHeight);i.setSize(X,be,!1),w.aspect=X/be;const we=2*Math.atan(Math.tan(55*Math.PI/360)*(16/9)),F=2*Math.atan(Math.tan(we/2)/w.aspect)*180/Math.PI;ls=Math.max(55,Math.min(88,F)),w.updateProjectionMatrix(),de.pastatyk(w.fov,w.aspect);const Vt=document.querySelector(".mu-wd-handle"),_t=Vt&&getComputedStyle(Vt).opacity!=="0"?Vt.getBoundingClientRect():null;S=null,T=null,E=_t?.width?{desine:_t.right+6,virsus:_t.top,apacia:_t.bottom}:null};cs(),window.addEventListener("resize",cs);let ya="",ht=md({naktis:0,oras:"sauleta",krituliai:0});const Uo=X=>{const be=`${X.oras}|${X.naktis.toFixed(2)}|${X.krituliai.toFixed(2)}`;if(be===ya)return;ya=be,ht=md(X);const we=P.fog;we.color.copy(ht.rukoSpalva),we.near=ht.rukasNuo,we.far=ht.rukasIki,P.background=ht.dangusHorizontas.clone(),N.color.copy(ht.dangausSviesa),N.groundColor.copy(ht.zemesSviesa),N.intensity=ht.aplinkosStiprumas,V.intensity=.75*ht.aplinkosStiprumas;const F=Math.min(1,ht.aplinkosStiprumas);M.color.set(SE).lerp(Pl,F),R.color.copy(ht.dangausSviesa).lerp(Pl,.6*F*F),R.groundColor.set(bd).multiplyScalar(F),R.intensity=1.3*ht.aplinkosStiprumas,M.intensity=.9*ht.aplinkosStiprumas,U.color.copy(ht.saulesSpalva),U.intensity=ht.saulesStiprumas,U.position.copy(ht.saulesKryptis).multiplyScalar(100),q.nustatyk(ht),G.nustatyk(ht),H.nustatyk(ht),Q.nustatyk(ht),Pe.nustatyk(ht.lietus)},ct=new L,wt=new L,rn=new L,v=new L,k=new L,K=new L(0,0,-14),O=new L,B=new Li;let pe=55,le=0,xe="";const ye=()=>{const be=[de.modelioLygis!==null?`meskere-${de.modelioLygis}`:"",de.uzdetaIsvaizda?`isvaizda-${de.uzdetaIsvaizda}`:"",bt.ikelta?"plude":"",Q.rodoma?`vieta-${Q.rodoma}`:"",H.ikeltas?"tolis":"",Ie.yra?"zvejys":"",Xe.yra?"zoles":"",lt.modelis?`radinys-${lt.modelis}`:"",jt.yra?"stovas":"",Lt.modelis??"",Q.dega?"lempos":""].filter(Boolean).join(" ");be!==xe&&(xe=be,s.dataset.modeliai=be)};let Re=performance.now(),Be=0,Ze=0,Te=0,Ke=0,It=0,gt=0;const dt=new L;let Ot=0,ke="",Zt=0,Je=0,on=0,Xt=0,Hn=!1,wi=0,ci=0,it=160,Pt=0;const Mi=new L;let Rt="",zt=!1;const Bt=(X,be=!1)=>{X!==Rt&&(Rt=X,d.textContent=X,d.classList.toggle("skubu",be),d.hidden=X==="",S=null,T=null)},Wn=()=>Math.min(r.height,an.aukstis),qf=(X,be)=>{(Ie.rodoma||Q.rodoma===null)&&(fi=Math.max(fi,be+Ed));const we=!X.blokuota&&(X.faze==="laukia"||X.faze==="plaukia")&&!W?.metimas&&!Ie.rodoma,F=W?.rusis==="dairosi";we&&(F||ne.kaire||ne.desine||ne.zemyn)&&(fi=Math.max(fi,be+bE));const Vt=we&&Ct&&!C&&!F?Es({clientX:Ct.x,clientY:Ct.y}):null;Q.paryskink(Vt),r.style.cursor=F?"grabbing":Vt?"pointer":"";const _t=we&&be<fi,us=Q.yra.includes("valtis")?"kedute":null,{plotis:nt,aukstis:hs}=an,pi=[];for(const[Ue,vt]of y){const{vardas:Gt,kiek:Ht}=X.daiktai[Ue],yi=Ue==="stovas"&&X.stovas.faze==="kimba"&&!X.blokuota,Gi=Ue==="stovas"&&X.stovas.galima&&we&&!W?.rusis&&(X.faze==="plaukia"||X.stovas.faze==="plaukia"),Tn=yi||Gi||Vt===Ue||_t&&Ue!==us,Ts=yi||we&&(Tn||Ht!==null)?Ue==="stovas"?jt.virsus(ct):Q.virsus(Ue,ct):null;vt.e.classList.toggle("kimba",yi),vt.e.classList.toggle("siulo",Gi&&!yi);const Si=Ts?.project(w),An=Si!==void 0&&Si.z<1&&(Tn||Math.max(Math.abs(Si.x),Math.abs(Si.y))<dE);if(vt.e.hidden=!An,!An)continue;const bi=`${Tn?Gt:""}|${Ht??""}|${nt}|${yi||Gi}`;bi!==vt.parasas&&(vt.parasas=bi,vt.vardas.textContent=Tn?Gt:"",vt.vardas.hidden=!Tn,vt.kiek.textContent=Ht===null?"":String(Ht),vt.kiek.hidden=Ht===null,vt.e.classList.toggle("tuscia",Ht===0),vt.w=vt.e.offsetWidth,vt.h=vt.e.offsetHeight);const Ei=vt.w/2+6;pi.push({daiktas:Ue,e:vt.e,x:Math.min(Math.max((Si.x+1)/2*nt+(Ue==="stovas"?Ei-16:0),Ei),nt-Ei),y:Math.min(Math.max((1-Si.y)/2*hs,hs*.45),hs-6),w:vt.w,h:vt.h})}if(S??={plotis:d.offsetWidth,virsus:d.offsetTop,apacia:d.offsetTop+d.offsetHeight},!T&&!g.hidden){const Ue=g.getBoundingClientRect(),vt=s.getBoundingClientRect();T={kaire:Ue.left-vt.left,virsus:Ue.top-vt.top,apacia:Ue.bottom-vt.top}}const mi=S;for(const Ue of pi)Math.abs(Ue.x-nt/2)>=(Ue.w+mi.plotis)/2+3||Ue.y<=mi.virsus-3||Ue.y-Ue.h>=mi.apacia+3||(Ue.y=mi.virsus>hs/2?mi.virsus-3:mi.apacia+3+Ue.h);pi.sort((Ue,vt)=>vt.y-Ue.y),pi.forEach((Ue,vt)=>{for(const Gt of pi.slice(0,vt))Math.abs(Ue.x-Gt.x)<(Ue.w+Gt.w)/2+3&&Ue.y>Gt.y-Gt.h-3&&Ue.y-Ue.h<Gt.y&&(Ue.y=Gt.y-Gt.h-3);E&&Ue.y>E.virsus&&Ue.y-Ue.h<E.apacia&&(Ue.x=Math.max(Ue.x,E.desine+Ue.w/2)),T&&Ue.y>T.virsus&&Ue.y-Ue.h<T.apacia&&(Ue.x=Math.min(Ue.x,T.kaire-Ue.w/2-4)),Ue.e.style.left=`${Ue.x}px`,Ue.e.style.top=`${Ue.y}px`}),A=pi},Kf=(X,be,we)=>{B.setFromQuaternion(w.quaternion,"YXZ"),je.sonu=ur(-B.y),je.aukstyn=ur(B.x);const F=!X.blokuota&&(X.faze==="laukia"||X.faze==="plaukia")&&W?.rusis!=="meta";if(!F&&!X.blokuota)ue={sonu:Di(ue.sonu,0,7,be),aukstyn:Di(ue.aukstyn,0,7,be)};else if(F&&(ne.kaire||ne.desine||ne.zemyn)){const _t=xE*be;ue={sonu:ue.sonu+(Number(ne.desine)-Number(ne.kaire))*_t,aukstyn:ue.aukstyn-Number(ne.zemyn)*_t}}ue=El(ue,je,w.fov,w.aspect);let Vt=ue;if(we){const _t=Q.kryptis("saltkrepsis"),us=_t?we.zvilgsnis:0,nt={sonu:(_t?.ilguma??0)-je.sonu,aukstyn:(_t?.platuma??0)*.7-je.aukstyn};Vt=El({sonu:ue.sonu+(nt.sonu-ue.sonu)*us,aukstyn:ue.aukstyn+(nt.aukstyn-ue.aukstyn)*us-ME*we.zemyn},je,w.fov,w.aspect)}B.set(Ai(je.aukstyn+Vt.aukstyn),-Ai(je.sonu+Vt.sonu),0,"YXZ"),w.quaternion.setFromEuler(B)},pu=X=>{Ye.kunas.visible=!0,Ye.kabok(!0),Ye.judek("guli"),re.ziociuVieta(Ye.kunas.position),Ye.kunas.rotation.set(0,X,0)},Yf=X=>{const be=cp();if(X-Be<up(be))return;Be=X,a.kadras(X-Re,be)&&(i.setPixelRatio(n*a.dalis),cs());const we=Math.min(.1,Math.max(0,(X-Re)/1e3));Re=X,le+=we;const F=e.busena();de.naudok(F.meskere,F.isvaizda),Q.naudok(F.lieptas,F.valtyje),Ae=Q.priekis,$=Di($,Q.akys,4,we),Ie.naudok(F.personazas,Q.valtyje),Q.slepk(Ie.yra&&Q.yra.includes("valtis")?"kedute":null),ye(),Oe=F,Uo(F.aplinka),F.blokuota&&(W=null,C=null);const Vt=!F.blokuota&&(F.faze==="laukia"||F.faze==="plaukia")&&!W?.metimas,_t=Ie.zingsnis(Vt?F.veiksmas:null,Q.rodoma!==null,X);Q.atidaryk(_t?.atviras?"saltkrepsis":null);const us=Ie.rodoma??"";s.dataset.veiksmas!==us&&(s.dataset.veiksmas=us);const nt=(X-F.fazesPradzia)/1e3;if(F.faze!==ke){if(F.faze==="kova"&&(se.puse=0,se.stabdis=0,Zt=0,Pt=0),F.faze==="skrenda"&&(Hn=!1,gt=Ke),F.faze==="veda"&&(se.puse=0,j=!1),F.faze==="kimba"){const Y=F.kibimas?.budas??"neria";if(wi=Math.random()*Math.PI*2,Y==="neria"||Y==="griebia"){const $e=Y==="griebia"?1.6:1;ce.ismesk(v.x,v.z,1.4*$e,1.4,.7),Me.pliumpt(v.x,.02,v.z,10*$e,.6*$e)}else ce.ismesk(v.x,v.z,.7,1.2,.5)}F.faze==="istraukia"&&F.semejas===null&&(Me.pliumpt(k.x,.05,k.z,40,1.2),ce.ismesk(k.x,k.z,2.2,1.6,.7)),F.faze==="nutruko"&&ce.ismesk(k.x,k.z,1.6,1.4,.5),F.faze!=="laukia"&&F.faze!=="plaukia"&&W&&(W=null),ke=F.faze}const hs=F.faze==="kova"||F.faze==="veda";if(se.suka=hs&&(C!==null||ne.suka),hs&&(ne.kaire||ne.desine)){const Y=ne.kaire&&!ne.desine?-1:ne.desine&&!ne.kaire?1:se.puse;se.puse=Di(se.puse,Y,4,we)}let pi=0,mi=.04,Ue=0,vt=0,Gt=.3,Ht=null,yi=!0;const Gi=Math.atan(Math.tan(Ai(ls)/2)*w.aspect),Tn=F.draugai.find(Y=>Y.padeda==="man"),ln=Tn?Rd(Nl(Tn.valtis,Gi),Gi):null,Ts=vp(F.draugai.filter(Y=>Y!==Tn).map(Y=>Y.valtis),Gi);if(ln){const Y=ln.valtis.x<0?"kaire":"desine";Ts[Y]=Math.min(Ts[Y],xp(ln.valtis))}Fe.kaire=Di(Fe.kaire,Ts.kaire,2,we),Fe.desine=Di(Fe.desine,Ts.desine,2,we);const Si=F.pludesVieta?.kampas??0,An=Ho(Si,Fe);de.virsunesVieta(rn),Z.visible=!1,l.hidden=!0,c.hidden=!0,_.hidden=!0,b.hidden=!0,re.atnaujink(we),re.kunas.visible=!1,re.seselioRyskumas(0),Ye.kunas.visible=!1,lt.slepk(),F.ruosk&&re.krauk(F.ruosk),F.radinys&&lt.krauk(F.radinys),F.grobis&&Ye.pasiruosk(F.grobis.rusis,F.grobis.kg);for(const Y of[re,Ye])Y.kunas.scale.setScalar(1),Y.naktis(F.aplinka.naktis);const{pagalba:bi}=F,Ei=bi&&F.draugai.find(Y=>Y.id===bi.kam);Ei&&(D=Mp(Nl(Ei.valtis,Gi),Gi)),F.draugai.length>0&&Wt.krauk();const Fo=ut;ut=bi&&D?kd($s,D.as,bi.kelione,X,!0):$s,ce.pastumk(Fo.x-ut.x,Fo.z-ut.z),q.slinktis(ut.x,ut.z,ut.pasukta),Xe.grupe.position.set(-ut.x,0,-ut.z),Fo===$s!=(ut===$s)&&(H.apsuk(ut!==$s),G.apsuk(ut!==$s));const jf=bi?.kelione.griztaNuo!=null?(X-bi.kelione.griztaNuo)/bi.kelione.trukme:0;_e=Math.max(0,Math.min(1,_e+(bi&&jf<.55?we:-we)/pE)),f.hidden=!0;const mu=rs()&&!Ie.rodoma;g.hidden===mu&&(g.hidden=!mu,T=null);const gu=F.gylis.masalas===null?"auto":`${F.gylis.masalas.toFixed(1).replace(".",",")} m`;x.textContent!==gu&&(x.textContent=gu),F.gylis.duobes.forEach((Y,$e)=>{J(Y.atstumas,Y.kampas,ct),q.duobe($e,ct.x-ut.x,ct.z-ut.z,Y.spindulys)}),ci=Math.sin(le*1.7)*.06,d.classList.toggle("taikosi",F.faze==="laukia"&&!!W?.metimas);let mr=0;Lt.rodyk(F.spiningas&&F.faze!=="istraukia"&&F.faze!=="nutruko"&&F.faze!=="kova"?F.spiningas.raktas:null);let Oo=0,_u=0,vu=0,zo=0;switch(F.faze){case"laukia":{const Y=W?.metimas??null;if(pi=Y?Lf(Y.jega):0,Ue=Y?-Y.kampas*.8:0,v.copy(rn).add(ct.set(Math.sin(le*1.3)*.05,-.75,Math.cos(le*1.1)*.03)),Ht=v,Gt=0,Y){const $e=mp(Y,F.zvejybosLygis);J($e.atstumas,$e.kampas,wt),Z.position.set(wt.x,.09,wt.z);const tt=.6+$e.atstumas*.03+Math.sin(le*6)*.03;Z.scale.set(tt,1,tt),Z.visible=!0;const yt=ct.copy(wt).setY(.6).project(w);l.hidden=!1,l.style.left=`${(yt.x+1)/2*100}%`,l.style.top=`${(1-yt.y)/2*100}%`;const si=`${Math.round($e.atstumas)} m`;l.textContent!==si&&(l.textContent=si),Bt("Toliau tempi — toliau numesi. Į šoną — kryptis. Paleisk!")}else Bt(F.blokuota||_t?"":`Patempk ${t?"pirštu":"pele"} žemyn ir paleisk — užmesi. Į šoną — apsidairysi.`);break}case"skrenda":{const Y=F.pludesVieta?.atstumas??10,$e=wd(Y),tt=HM(nt,me?.jega??.3,gt);Ke=pi=tt.pakelimas,Te=mi=tt.lenkimas,Ue=An*.5,J(Y,Si,wt);let yt=0;tt.skrenda===null?(v.copy(rn).add(ct.set(0,-.6,.15)),dt.copy(v)):(yt=Math.min(1,tt.skrenda/($e-(nt-tt.skrenda))),v.lerpVectors(dt,wt,yt),v.y+=(2+Y*.13)*4*yt*(1-yt)),Ht=v,Gt=.1+yt*.4,yt>=1&&!Hn&&(Hn=!0,ce.ismesk(wt.x,wt.z,1.6,1.8,.6),Me.pliumpt(wt.x,.02,wt.z,14,.7)),Bt("");break}case"veda":{const Y=F.spiningas?.vedimas;if(!Y)break;J(Y.atstumas,Si,v);const $e=ji(Ae+Y.atstumas);if(v.y=.03-Y.gylis*.9*$e,Oo=se.suka?1:Math.max(0,1-Y.nuoTruktelejimo*3),pi=.06,Ue=An*.5+se.puse*.45,mi=.07+(se.suka?.06+Math.sin(le*23)*.015:0)+.3*Jr(Y.nuoTruktelejimo/.35),se.suka&&(Ze+=we*9),X>Je&&(se.suka||Y.nuoTruktelejimo<.2)&&(Je=X+170,ce.ismesk(v.x,v.z,(Y.gylis<.3?.4:.22)*$e,.9,.42)),Nt.padek(v.x,v.z,An+Math.PI,.9+Y.atstumas*.09,.3+Y.atstumas*.025),_u=.5*Oo*(1-Y.gylis*.8),F.spiningas?.sekejas&&Y.susidomejimas!==null){re.pasiruosk(F.spiningas.sekejas.rusis,F.spiningas.sekejas.kg);const tt=.5+re.ilgis*.6+(1-Y.susidomejimas)*2.6;J(Y.atstumas+tt,Si+Math.sin(Y.seka*1.7)*.35*(1-Y.susidomejimas)/Math.max(1,Y.atstumas*.15),ct),re.seselis.x=ct.x,re.seselis.z=ct.z,re.seselis.kursas=An+Math.PI-Math.sin(Y.seka*5)*.12,re.seselioRyskumas((.2+.3*Y.susidomejimas)*Math.min(1,Y.seka*1.5)),ni.padek(ct.x,ct.z,re.seselis.kursas,2+re.ilgis*1.6+Y.atstumas*.12,.8+re.ilgis*.5+Y.atstumas*.04),vu=.35+.4*Y.susidomejimas}Ht=v,Gt=se.suka?.03:.1+Y.atstumas*.008,yi=!1,Bt(pp(Y,t));break}case"plaukia":case"kimba":{const Y=F.pludesVieta?.atstumas??10;J(Y,Si,v);const $e=ji(Ae+Y);if(v.y=(Math.sin(le*2.1)*.012+Math.sin(le*3.3+1)*.006-pn)*$e,Ue=An*.5,F.faze==="plaukia"){const tt=F.kibimas,yt=F.kibimoLaikas===null?1/0:F.kibimoLaikas-X;if(tt&&yt<tt.apuostinejaMs&&yt>250&&X>on&&(it=tt.atsargi?380:160,on=X+(tt.atsargi?800+Math.random()*1300:350+Math.random()*700),Xt=X+it,ce.ismesk(v.x,v.z,.45,.9,.45),tt.atsargi&&ds.pludeSujuda()),tt&&X<Xt){const Hi=Jr(1-(Xt-X)/it)*(tt.atsargi?1:.4);tt.budas==="guldo"?(v.y+=pn*$e*Hi,ci=.7*Hi):tt.budas==="tempia"?(v.x+=.16*$e*Hi,ci=-.4*Hi):v.y-=.17*$e*Hi}F.gylis.vieta?.guli&&(ci=1.35+ci*.2,v.y+=pn*$e);const si=Eu(tt,-yt),As=nt<TE&&yt>0&&F.gylis.vieta?fp(F.gylis.vieta):null;Bt(As??si.tekstas,As===null&&si.skubu)}else{const tt=F.kibimas?.budas??"neria",yt=Math.cos(wi)<0?-1:1;let si=!0;if(tt==="guldo"){const wn=Math.min(1,nt/.5);si=!1,v.y+=pn*$e*wn,v.x+=yt*Math.max(0,nt-.9)*.12*$e,ci=-yt*(wn*1.42+Math.sin(nt*7)*.05*wn)}else if(tt==="tempia")si=nt>1.2,v.x+=yt*(.18*nt+.16*nt*nt)*$e,si&&(v.y-=Math.min(1,(nt-1.2)*1.4)*.45*$e),ci=-yt*.5*Math.min(1,nt/.35);else{const wn=tt==="griebia"?1.1:.35;v.y=-Math.max(.5,sS(Ae+Y,w.fov,Wn())+.05)-Math.abs(Math.sin(nt*13))*.06,v.x+=Math.cos(wi)*nt*wn,v.z+=Math.sin(wi)*nt*wn,ci=Math.sin(nt*11)*.3}const As=tt==="griebia"?2:si?1:.4;mi=.04+(.14+Math.abs(Math.sin(nt*9))*.1)*As,X>Je&&(Je=X+(si?260:480),ce.ismesk(v.x,v.z,si?.7:.4,1,si?.55:.4));const Hi=Eu(F.kibimas,nt*1e3);Bt(Hi.tekstas,Hi.skubu)}Ht=v,Gt=.08+Y*.012;break}case"kova":{const Y=F.kova;if(!Y)break;const $e=Si+Y.soninis*.45,tt=Ho($e,Fe);J(Y.atstumas,$e,k),Y.iZoles&&Pt<.02&&Xe.arciausios(k,Y.kryptis,Mi),Pt=Di(Pt,Y.kliutis==="zoles"?1:Y.iZoles?Y.zoliuArtumas*.9:0,Y.iZoles||Y.kliutis?5:1.5,we),Pt>.02&&k.lerp(Mi,Pt),kt=Di(kt,ln?Y.semti?1:Y.bega||Y.atstumas>Ad+1?.2*+(Y.atstumas<12):.8:0,3,we),ln&&k.lerp(wt.set(ln.semia.x,0,ln.semia.z),kt),v.copy(k),v.y=(-pn-.05+Math.sin(le*11)*.03*Y.itempimas)*ji(Ae+Y.atstumas),pi=se.suka?.18:.08,Ue=se.puse*.7,mi=.15+Y.itempimas*.95,vt=Math.max(-.6,Math.min(.6,(tt-se.puse*.5)*1.2))*Y.itempimas,Ht=k,Gt=Math.max(0,.6-Y.itempimas)*Y.atstumas*.03,se.suka&&(Ze+=we*(6+(1-Y.itempimas)*10)),F.zuvis&&re.pasiruosk(F.zuvis.rusis,F.zuvis.kg),re.seselis.x=k.x,re.seselis.z=k.z;const yt=Y.renkasi!==null&&Y.suolis>0,si=yt?tt+(Y.kryptis||1)*1.35:Y.bega?tt+Y.kryptis*1.2:tt+Math.PI;if(Ot=nt<.05?si:Ot+hE(si-Ot)*Math.min(1,we*5),re.seselis.kursas=Ot,Et.padek(k.x,k.z,Ot,1.8+re.ilgis*2.5+Y.atstumas*.15,.7+re.ilgis+Y.atstumas*.06),zo=Y.suolis>0||Y.kliutis!==null?0:Y.bega?.85:se.suka?Y.negyvas?.4:.62:.15,re.seselioRyskumas(Y.negyvas?0:.18+.3*Math.max(0,1-Y.atstumas/40)),se.suka&&!Y.bega&&Y.suolis<=0&&X>Je&&(Je=X+420,ce.ismesk(k.x,k.z,Y.negyvas?.9:.8+re.ilgis,1.4,.4)),Y.bega&&X>Je&&(Je=X+190,ce.ismesk(k.x,k.z,.7+re.ilgis*1.3,1.2,.5),Math.random()<re.ilgis*.5&&Me.pliumpt(k.x,.02,k.z,5,.55)),ln&&Y.semti&&kt>.85&&(re.gulekVandenyje(k,tt+.5*Math.sign(ln.valtis.x)+Math.PI,le),yi=!1,zo=0),Y.suolis>0){const Ta=1-Y.suolis/.9,Go=.4+(F.zuvis?Math.min(.7,F.zuvis.kg*.06):.3)+(yt?.5:0);if(yt){yi=!1;for(const tp of[re,Ye])tp.kunas.scale.setScalar(wE)}re.kunas.visible=!0,re.kunas.position.set(k.x,4*Go*Ta*(1-Ta)-.1,k.z),re.kunas.rotation.set(0,Math.PI/2-si,(.5-Ta)*2.4),re.kabok(!1),re.seselioRyskumas(0),F.grobis&&pu(Math.PI/2-si+.9),Zt===0&&(re.judek("sokteli",!0,.9),Me.pliumpt(k.x,.05,k.z,yt?60:26,yt?1.6:1),ce.ismesk(k.x,k.z,1.6,1.3,.6),ds.zuviesSuolis())}else Zt>0&&(Me.pliumpt(k.x,.05,k.z,34,1.1),ce.ismesk(k.x,k.z,2,1.5,.7),ds.zuviesSuolis());Zt=Y.suolis,c.hidden=!1;const As=Math.max(0,Math.min(1.2,Y.itempimas));u.style.height=`${As/1.2*100}%`,c.classList.toggle("itempta",Y.itempimas>.65),c.classList.toggle("pavojus",Y.itempimas>.9),c.classList.toggle("laisvas",Y.itempimas<.12),h.textContent=`${Math.max(0,Math.round(Y.atstumas))} m`;const Hi=ou(Y);Hi!==0&&((Hi<0?_:b).hidden=bc(Y,se)),m.hidden=Y.kliutis===null,c.classList.toggle("ruoze",Y.kliutis!==null&&Y.itempimas>=Ms.nuo&&Y.itempimas<=Ms.iki),f.hidden=Y.sunkumas<Ll,p.forEach((Ta,Go)=>Ta.classList.toggle("cia",Go===se.stabdis+gr)),mr=Y.renkasi??Y.kliutiesEiga;const wn=BM(Y,se,t);Bt(wn.tekstas,wn.skubu);break}case"istraukia":{const Y=F.semejas===null?nt:nt-Ss/1e3;if(Y<0&&F.zuvis){mi=.2,yi=!1,Gt=.02,Bt(""),re.pasiruosk(F.zuvis.rusis,F.zuvis.kg),nt*1e3>oo*.8&&li.lankoVieta(F.semejas,ct)?(re.gulekGraibste(ct,.9,le),k.copy(re.kunas.position)):re.gulekVandenyje(k,.9,le),v.copy(k),Ht=re.ziociuVieta(wt);break}const $e=Math.min(1,Y/.9);if(pi=.3,mi=.25+(F.zuvis?Math.min(.5,F.zuvis.kg*.05):.2),yi=!1,Gt=0,Bt(""),F.radinys){ct.set(w.aspect>1?-.3:-.04,w.aspect>1?.2:.38,-1.05),w.localToWorld(ct),wt.lerpVectors(k,ct,$e*$e*(3-2*$e)),lt.kabink(F.radinys,wt,le,F.aplinka.naktis),Ht=wt;break}F.zuvis&&re.pasiruosk(F.zuvis.rusis,F.zuvis.kg);const tt=F.zuvis!==null&&So(F.zuvis.rusis)!==F.zuvis.rusis,yt=.85+re.ilgis*(tt?.95:1.3);ct.set(tt&&w.aspect>1?-.17*yt:-.08,-.05,-yt),w.localToWorld(ct),re.kunas.visible=!0,re.kunas.position.lerpVectors(k,ct,$e*$e*(3-2*$e)),re.kunas.rotation.set(Math.sin(le*7)*.2,Math.sin(le*2.3)*.5,Math.PI/2-.15),re.judek("kovoja"),re.kabok(!0),F.grobis&&pu(Math.sin(le*2.3)*.5+.35),Ht=re.ziociuVieta(wt);break}case"nutruko":{mi=0,Te=Te*Math.exp(-we*3)+Math.sin(nt*28)*.05*Math.exp(-nt*4),wt.copy(rn).add(ct.set(.05,-1.6*Math.min(1,nt*2),.2)),Ht=wt,Gt=.15,v.copy(k).setY((Math.sin(le*2)*.01-pn)*ji(k.length())),Bt("");break}case"padeda":{v.copy(rn).add(ct.set(0,-.75,0)),yi=_e<.2,Ht=yi?v:null,Gt=0,Bt("");break}case"paleido":{const Y=F.kova?.atstumas??F.pludesVieta?.atstumas??10;nt<.05&&F.kova?v.copy(k):F.kova||J(Y,Si,v),v.y=(Math.sin(le*2.1)*.012-pn)*ji(Ae+Y),pi=nt<.3?.45:.1,Ht=v,Gt=.25+Y*.03,Bt("");break}}if(d.classList.toggle("eiga",mr>0),mr>0&&d.style.setProperty("--eiga",`${Math.round(mr*100)}%`),_t){_t.krinta&&X>oe&&(oe=X+45,J(1.5+Math.random()*2.5,(Math.random()-.5)*.5,wt),ce.ismesk(wt.x,wt.z,.25,.9,.5),Me.pliumpt(wt.x,.02,wt.z,2,.35),ds.jaukasPazyra());const Y=_t.klipas??0;Ie.rodoma==="alus"&&te<ed&&Y>=ed&&ds.butelioKamstelis(),te=Y}else te=0;F.faze!=="kova"&&(kt=0);const Bo=Math.min(1,_e*2),Sa=Math.max(0,_e*2-1);De.rotation.y=-1.35*Math.max(_t?.meskereNuleista??0,Bo),de.grupe.visible=Bo<1;const xu=(X-Le)/1e3;xu<.35&&(pi+=.45*Jr(xu/.35)),Ke=Di(Ke,pi,9,we);const Vo=WM(Ke);De.position.copy(vE).multiplyScalar(Vo),It=Di(It,Ue,6,we),F.faze!=="nutruko"&&(Te=Di(Te,mi,8,we));const Zf=F.faze==="kova"&&F.kova&&F.kova.itempimas>.85?Math.sin(le*60)*.012:0;if(de.nustatyk(Ke+Zf,It,Te,vt),de.sukRite(Ze),de.varpelis(F.varpelis,F.faze==="kimba"?1:F.faze==="kova"?.35:X<Xt?.4:0,le),de.virsunesVieta(rn),bt.grupe.visible=yi&&!F.spiningas,F.spiningas&&Lt.padek(v,w.position,-An,Oo,Jr((X-ge)/300),le,F.aplinka.naktis),bt.padek(v,w.position,w.fov,F.aplinka.naktis,Wn()),bt.grupe.rotation.z=ci,ze.mesh.visible=Ht!==null,Ht&&ze.atnaujink(rn,Ht,Gt,w,F.aplinka.naktis,Wn()),F.faze==="laukia")O.set(0,0,Ki.z-$/Math.tan(Ai(fE)));else if(F.faze==="padeda"){const Y=Ei&&(Ei.semejas==="man"||Ei.faze==="kova"&&(Ei.kova??99)<gE),$e=Sd-Gi*(Y?.3:.6),tt=$/Math.tan(Ai(Y?25:14));O.set(Ki.x+Math.sin($e)*tt,0,Ki.z-Math.cos($e)*tt)}else F.faze==="istraukia"&&F.semejas!==null&&nt*1e3<Ss?O.set(k.x,.3,k.z):F.faze==="istraukia"?O.set(.1,.8,-6):O.set(v.x*.7,0,Math.min(-8,v.z*.8));K.lerp(O,Math.min(1,we*2.2)),w.position.set(Ki.x+Math.sin(le*.6)*.015,$+Math.sin(le*.9)*.01+yE*(_t?.posvyris??0),Ki.z),w.lookAt(K),w.rotateX(.07*Vo+.12*Math.min(0,Ke)),I.position.copy(w.position),I.quaternion.copy(w.quaternion),Kf(F,we,_t);const Mu=Q.valtyje?.6+ht.bangos*.4:0;ae.set(Math.sin(le*.83)*.006*Mu,-ut.pasukta,(Math.sin(le*.71)*.012+Math.sin(le*1.13)*.005)*Mu),ie.setFromEuler(ae),w.quaternion.premultiply(ie),I.quaternion.premultiply(ie),Q.grupe.quaternion.copy(ie),ct.set(0,$,0).applyQuaternion(ie).setY(0),w.position.add(ct),I.position.add(ct),Math.abs(ls-pe)>.01&&(pe=Di(pe,ls,2,we),w.fov=pe,w.updateProjectionMatrix(),de.pastatyk(pe,w.aspect)),w.updateMatrixWorld(),I.updateMatrixWorld(),Ie.grupe.position.copy(I.position),Ie.grupe.quaternion.setFromEuler(B.set(0,-Ai(je.sonu),0)).premultiply(ie);const ba=bi?.semiaNuo==null?null:X-bi.semiaNuo,yu=ba!==null&&bi.pataike&&(Ei?.faze==="kova"?ba<_E:Ei?.semejas==="man"),[Jf,Su,Qf]=lS(ba,yu),Ea=Sd+ut.pasukta;Wt.grupe.visible=Sa>0,I.localToWorld(ct.copy(mE)).add(wt.set(Math.sin(Ea)*Su,Qf-.8*(1-Sa)**2,-Math.cos(Ea)*Su)),Wt.nukreipk(I,ct,Ea,Jf+Math.sin(le*1.1)*.015-.8*(1-Sa)**2),Wt.atnaujink(),Wt.lankoVieta(mt),Sa===1&&ba===null&&Tt.set(mt.x+Math.sin(Ea)*pd,0,mt.z-Math.cos(Ea)*pd),Ie.atnaujink(le,_t,de,Vo,_e>0?{graibstas:Wt,padeta:Bo,paimta:Sa}:null),jt.atnaujink(F.stovas,{dabar:X,dt:we,laikas:le,kamera:w,varpelis:F.varpelis,valtyje:Q.valtyje,siubavimas:ie,naktis:F.aplinka.naktis,laimikis:F.faze==="istraukia",ekranoAukstis:Wn(),vandenyje:J,priekis:Ae,ratilai:ce,purslai:Me}),qf(F,X),li.atnaujink(F.draugai,{dabar:X,dt:we,laikas:le,kamera:w,pusePlocio:Gi,naktis:F.aplinka.naktis,ekranoAukstis:Wn(),ratilai:ce,purslai:Me,as:ut,padedu:Ei&&D?{kam:Ei.id,vieta:D.draugas,semia:Tt,graibste:yu&&ba>oo,lankas:mt}:null,pedsakas:Dt}),G.menulioFaze(F.menulioFaze),G.atnaujink(w.position,we,ht.vejas),q.atnaujink(le*(.8+ht.bangos*.2)),Xe.atnaujink(q),H.atnaujink(we),q.atspindek(H.atspindziui),Q.atnaujink(le,ht.vejas,we),Q.lempuSviesa(z.color),ce.atnaujink(we),Nt.atnaujink(we,_u),ni.atnaujink(we,vu),Et.atnaujink(we,zo),Dt.atnaujink(we,0);const bu=Dt.ramu?-1:xi.findIndex(Y=>Y.ramu);q.judink(ce,bu<0?xi:xi.map((Y,$e)=>$e===bu?Dt:Y),ht.lietus),q.zuvis(re.seselis),Me.atnaujink(we),Pe.atnaujink(we,ht.vejas);const ep=F.faze==="istraukia"&&(F.semejas===null||nt*1e3>=Ss)?dn:0;for(const Y of[re,Ye])Y.kunas.traverse($e=>$e.layers.set(ep));$f()},$f=()=>{w.layers.set(0),i.autoClear=!0,i.render(P,w);const X=P.background;P.background=null,w.layers.set(dn),i.autoClear=!1,i.clearDepth(),i.render(P,w),P.background=X};return{ivestis:()=>({...se}),yraZuvis:X=>re.yra(X),prieZoliu:(X,be)=>(J(X,be,ct),Xe.prie(ct.x,ct.z)),truktelejo:()=>{const X=j;return j=!1,X},rodyk(X){X!==zt&&(zt=X,s.hidden=!X,W=null,C=null,Ct=null,ue={sonu:0,aukstyn:0},ne.suka=ne.kaire=ne.desine=ne.zemyn=!1,X?(Re=performance.now(),fi=Re+Ed,cs(),i.setAnimationLoop(Yf)):i.setAnimationLoop(null))},sunaikink(){i.setAnimationLoop(null),window.removeEventListener("keydown",os),window.removeEventListener("keyup",Ma),window.removeEventListener("resize",cs),G.sunaikink(),q.sunaikink(),H.sunaikink(),Q.sunaikink(),Me.sunaikink(),Pe.sunaikink(),Xe.sunaikink(),Lt.sunaikink(),jt.sunaikink(),de.sunaikink(),Ie.sunaikink(),ze.sunaikink(),bt.sunaikink(),re.sunaikink(),Ye.sunaikink(),lt.sunaikink(),li.sunaikink(),Wt.sunaikink(),ve.dispose(),fe.dispose(),i.dispose(),r.remove(),o.remove()}}}export{NE as sukurkZvejybosScena};
