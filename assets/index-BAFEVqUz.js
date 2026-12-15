(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();const Cc="187",Nd=0,dh=1,Ud=2,Na=1,kd=2,Da=3,li=0,Dn=1,mn=2,ta=0,ea=1,ki=2,fh=3,ph=4,Bd=5,Ks=100,Od=101,zd=102,Gd=103,Hd=104,Vd=200,Wd=201,Xd=202,qd=203,f0=204,p0=205,Yd=206,Zd=207,$d=208,Kd=209,Jd=210,Qd=211,jd=212,tf=213,ef=214,Rl=0,Cl=1,Pl=2,Oa=3,Ll=4,Dl=5,Il=6,Fl=7,m0=0,nf=1,sf=2,Oi=0,g0=1,_0=2,x0=3,Pc=4,v0=5,b0=6,M0=7,y0=300,oa=301,za=302,Lo=303,Do=304,Ga=1e3,ai=1001,Nl=1002,gn=1003,af=1004,nr=1005,Un=1006,Io=1007,Bi=1008,Hn=1009,S0=1010,w0=1011,Ha=1012,Lc=1013,Si=1014,ri=1015,wi=1016,Dc=1017,Ic=1018,la=1020,E0=35902,T0=35899,A0=1021,R0=1022,vi=1023,as=1026,is=1027,Fc=1028,Nc=1029,ys=1030,Uc=1031,kc=1033,Jr=33776,Qr=33777,jr=33778,to=33779,Ul=35840,kl=35841,Bl=35842,Ol=35843,zl=36196,Gl=37492,Hl=37496,Vl=37488,Wl=37489,so=37490,Xl=37491,ql=37808,Yl=37809,Zl=37810,$l=37811,Kl=37812,Jl=37813,Ql=37814,jl=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,ac=37821,rc=36492,oc=36494,lc=36495,cc=36283,hc=36284,ao=36285,uc=36286,rf=3200,dc=0,of=1,es="",$e="srgb",ro="srgb-linear",oo="linear",Pe="srgb",Fo=7680,lf=519,cf=512,hf=513,uf=514,C0=515,df=516,ff=517,P0=518,L0=519,D0=35044,zi=35048,mh="300 es",oi=2e3,Va=2001;function pf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mf(){const i=lo("canvas");return i.style.display="block",i}const gh={};function co(...i){const t="THREE."+i.shift();console.log(t,...i)}function I0(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=I0(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function we(...i){i=I0(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function eo(...i){const t=i.join(" ");t in gh||(gh[t]=!0,Kt(...i))}function gf(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const _f={[Rl]:Rl,[Pl]:Il,[Ll]:Ll,[Oa]:Dl,[Cl]:Cl,[Il]:Pl,[Fl]:Fl,[Dl]:Oa};class ws{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],No=Math.PI/180,fc=180/Math.PI;function ls(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function xf(i,t){return(i%t+t)%t}function Uo(i,t,e){return(1-e)*i+e*t}function vf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function F0(i,t){if(t.constructor===Float32Array)return i;const e=wo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function N0(i,t){if(t.constructor===Float32Array)return i;const e=wo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}class _t{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=a[r+0],d=a[r+1],p=a[r+2],_=a[r+3];if(u!==_||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*_;g<0&&(f=-f,d=-d,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){const v=Math.acos(g),w=Math.sin(v);m=Math.sin(m*v)/w,o=Math.sin(o*v)/w,l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+_*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+_*o;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=a[r],f=a[r+1],d=a[r+2],p=a[r+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(a/2),f=l(n/2),d=l(s/2),p=l(a/2);switch(r){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-s*o,this._w=r*h-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_h.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_h.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),h=2*(o*e-a*s),u=2*(a*n-r*e);return this.x=e+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=s+l*u+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ko.copy(this).projectOnVector(t),this.sub(ko)}reflect(t){return this.sub(ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ko=new N,_h=new Kn;class se{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],g=s[3],m=s[6],v=s[1],w=s[4],M=s[7],T=s[2],A=s[5],x=s[8];return a[0]=r*_+o*v+l*T,a[3]=r*g+o*w+l*A,a[6]=r*m+o*M+l*x,a[1]=c*_+h*v+u*T,a[4]=c*g+h*w+u*A,a[7]=c*m+h*M+u*x,a[2]=f*_+d*v+p*T,a[5]=f*g+d*w+p*A,a[8]=f*m+d*M+p*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,f=o*l-h*a,d=c*a-r*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*r)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*a-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*a)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return eo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bo.makeScale(t,e)),this}rotate(t){return eo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bo.makeRotation(-t)),this}translate(t,e){return eo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Bo=new se,xh=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vh=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bf(){const i={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Pe&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Pe&&(s.r=na(s.r),s.g=na(s.g),s.b=na(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ro]:{primaries:t,whitePoint:n,transfer:oo,toXYZ:xh,fromXYZ:vh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:xh,fromXYZ:vh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}const be=bf();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function na(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Cs;class Mf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cs===void 0&&(Cs=lo("canvas")),Cs.width=t.width,Cs.height=t.height;const s=Cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=lo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Gi(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yf=0;class Bc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Oo(s[r].image)):a.push(Oo(s[r]))}else a=Oo(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function Oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}let Sf=0;const zo=new N;class Sn extends ws{constructor(t=Sn.DEFAULT_IMAGE,e=Sn.DEFAULT_MAPPING,n=ai,s=ai,a=Un,r=Bi,o=vi,l=Hn,c=Sn.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=ls(),this.name="",this.source=new Bc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zo).x}get height(){return this.source.getSize(zo).y}get depth(){return this.source.getSize(zo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==y0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ga:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case Nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ga:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case Nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=y0;Sn.DEFAULT_ANISOTROPY=1;class Ke{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,M=(d+1)/2,T=(m+1)/2,A=(h+f)/4,x=(u+_)/4,b=(p+g)/4;return w>M&&w>T?w<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(w),s=A/n,a=x/n):M>T?M<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),n=A/s,a=b/s):T<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(T),n=x/a,s=b/a),this.set(n,s,a,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wf extends ws{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new Sn({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Bc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends wf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class U0 extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ef extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Me{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,a,r,o,l,c,h,u,f,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,h,u,f,d,p,_,g)}set(t,e,n,s,a,r,o,l,c,h,u,f,d,p,_,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),a=1/Ps.setFromMatrixColumn(t,1).length(),r=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const f=r*h,d=r*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=p+d*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f+_*o,e[4]=p*o-d,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=d*o-p,e[6]=_+f*o,e[10]=r*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f-_*o,e[4]=-r*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=r*h,e[9]=_-f*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const f=r*h,d=r*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){const f=r*l,d=r*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=r*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tf,t,Af)}lookAt(t,e,n){const s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),qi.crossVectors(n,On),qi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),qi.crossVectors(n,On)),qi.normalize(),ir.crossVectors(On,qi),s[0]=qi.x,s[4]=ir.x,s[8]=On.x,s[1]=qi.y,s[5]=ir.y,s[9]=On.y,s[2]=qi.z,s[6]=ir.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],v=n[3],w=n[7],M=n[11],T=n[15],A=s[0],x=s[4],b=s[8],D=s[12],R=s[1],F=s[5],B=s[9],W=s[13],U=s[2],H=s[6],tt=s[10],G=s[14],Y=s[3],k=s[7],et=s[11],K=s[15];return a[0]=r*A+o*R+l*U+c*Y,a[4]=r*x+o*F+l*H+c*k,a[8]=r*b+o*B+l*tt+c*et,a[12]=r*D+o*W+l*G+c*K,a[1]=h*A+u*R+f*U+d*Y,a[5]=h*x+u*F+f*H+d*k,a[9]=h*b+u*B+f*tt+d*et,a[13]=h*D+u*W+f*G+d*K,a[2]=p*A+_*R+g*U+m*Y,a[6]=p*x+_*F+g*H+m*k,a[10]=p*b+_*B+g*tt+m*et,a[14]=p*D+_*W+g*G+m*K,a[3]=v*A+w*R+M*U+T*Y,a[7]=v*x+w*F+M*H+T*k,a[11]=v*b+w*B+M*tt+T*et,a[15]=v*D+w*W+M*G+T*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],g=t[11],m=t[15],v=l*d-c*f,w=o*d-c*u,M=o*f-l*u,T=r*d-c*h,A=r*f-l*h,x=r*u-o*h;return e*(_*v-g*w+m*M)-n*(p*v-g*T+m*A)+s*(p*w-_*T+m*x)-a*(p*M-_*A+g*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-o*c)-n*(a*h-o*l)+s*(a*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],g=t[14],m=t[15],v=e*o-n*r,w=e*l-s*r,M=e*c-a*r,T=n*l-s*o,A=n*c-a*o,x=s*c-a*l,b=h*_-u*p,D=h*g-f*p,R=h*m-d*p,F=u*g-f*_,B=u*m-d*_,W=f*m-d*g,U=v*W-w*B+M*F+T*R-A*D+x*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/U;return t[0]=(o*W-l*B+c*F)*H,t[1]=(s*B-n*W-a*F)*H,t[2]=(_*x-g*A+m*T)*H,t[3]=(f*A-u*x-d*T)*H,t[4]=(l*R-r*W-c*D)*H,t[5]=(e*W-s*R+a*D)*H,t[6]=(g*M-p*x-m*w)*H,t[7]=(h*x-f*M+d*w)*H,t[8]=(r*B-o*R+c*b)*H,t[9]=(n*R-e*B-a*b)*H,t[10]=(p*A-_*M+m*v)*H,t[11]=(u*M-h*A-d*v)*H,t[12]=(o*D-r*F-l*b)*H,t[13]=(e*F-n*D+s*b)*H,t[14]=(_*w-p*T-g*v)*H,t[15]=(h*T-u*w+f*v)*H,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,u=o+o,f=a*c,d=a*h,p=a*u,_=r*h,g=r*u,m=o*u,v=l*c,w=l*h,M=l*u,T=n.x,A=n.y,x=n.z;return s[0]=(1-(_+m))*T,s[1]=(d+M)*T,s[2]=(p-w)*T,s[3]=0,s[4]=(d-M)*A,s[5]=(1-(f+m))*A,s[6]=(g+v)*A,s[7]=0,s[8]=(p+w)*x,s[9]=(g-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=Ps.set(s[0],s[1],s[2]).length();const o=Ps.set(s[4],s[5],s[6]).length(),l=Ps.set(s[8],s[9],s[10]).length();a<0&&(r=-r),jn.copy(this);const c=1/r,h=1/o,u=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,a,r,o=oi,l=!1){const c=this.elements,h=2*a/(e-t),u=2*a/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let p,_;if(l)p=a/(r-a),_=r*a/(r-a);else if(o===oi)p=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===Va)p=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=oi,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,_;if(l)p=1/(r-a),_=r/(r-a);else if(o===oi)p=-2/(r-a),_=-(r+a)/(r-a);else if(o===Va)p=-1/(r-a),_=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ps=new N,jn=new Me,Tf=new N(0,0,0),Af=new N(1,1,1),qi=new N,ir=new N,On=new N,bh=new Me,Mh=new Kn;class hi{constructor(t=0,e=0,n=0,s=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ge(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class k0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rf=0;const yh=new N,Ls=new Kn,Ai=new Me,sr=new N,va=new N,Cf=new N,Pf=new Kn,Sh=new N(1,0,0),wh=new N(0,1,0),Eh=new N(0,0,1),Th={type:"added"},Lf={type:"removed"},Ds={type:"childadded",child:null},Go={type:"childremoved",child:null};class nn extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const t=new N,e=new hi,n=new Kn,s=new N(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new se}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new k0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(Sh,t)}rotateY(t){return this.rotateOnAxis(wh,t)}rotateZ(t){return this.rotateOnAxis(Eh,t)}translateOnAxis(t,e){return yh.copy(t).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sh,t)}translateY(t){return this.translateOnAxis(wh,t)}translateZ(t){return this.translateOnAxis(Eh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sr.copy(t):sr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(va,sr,this.up):Ai.lookAt(sr,va,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(Ai),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(we("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Th),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):we("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lf),Go.child=t,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Th),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,t,Cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,Pf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),p=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}nn.DEFAULT_UP=new N(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ie extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Df={type:"move"};class Ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Df)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const B0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},ar={h:0,s:0,l:0};function Vo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=xf(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Vo(r,a,t+1/3),this.g=Vo(r,a,t),this.b=Vo(r,a,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function n(a){a!==void 0&&parseFloat(a)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=B0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=na(t.r),this.g=na(t.g),this.b=na(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return be.workingToColorSpace(bn.copy(this),t),Math.round(ge(bn.r*255,0,255))*65536+Math.round(ge(bn.g*255,0,255))*256+Math.round(ge(bn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(bn.copy(this),e);const n=bn.r,s=bn.g,a=bn.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-n)/u+2;break;case a:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=$e){be.workingToColorSpace(bn.copy(this),t);const e=bn.r,n=bn.g,s=bn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(ar);const n=Uo(Yi.h,ar.h,e),s=Uo(Yi.s,ar.s,e),a=Uo(Yi.l,ar.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bn=new Ht;Ht.NAMES=B0;class Oc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new Oc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new zc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class If extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ti=new N,Ri=new N,Wo=new N,Ci=new N,Is=new N,Fs=new N,Ah=new N,Xo=new N,qo=new N,Yo=new N,Zo=new Ke,$o=new Ke,Ko=new Ke;class Yn{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){ti.subVectors(s,e),Ri.subVectors(n,e),Wo.subVectors(t,e);const r=ti.dot(ti),o=ti.dot(Ri),l=ti.dot(Wo),c=Ri.dot(Ri),h=Ri.dot(Wo),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,p=(r*h-o*l)*f;return a.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ci.x),l.addScaledVector(r,Ci.y),l.addScaledVector(o,Ci.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return Zo.setScalar(0),$o.setScalar(0),Ko.setScalar(0),Zo.fromBufferAttribute(t,e),$o.fromBufferAttribute(t,n),Ko.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Zo,a.x),r.addScaledVector($o,a.y),r.addScaledVector(Ko,a.z),r}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),Ri.subVectors(t,e),ti.cross(Ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ti.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return Yn.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return Yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;Is.subVectors(s,n),Fs.subVectors(a,n),Xo.subVectors(t,n);const l=Is.dot(Xo),c=Fs.dot(Xo);if(l<=0&&c<=0)return e.copy(n);qo.subVectors(t,s);const h=Is.dot(qo),u=Fs.dot(qo);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(n).addScaledVector(Is,r);Yo.subVectors(t,a);const d=Is.dot(Yo),p=Fs.dot(Yo);if(p>=0&&d<=p)return e.copy(a);const _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Fs,o);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Ah.subVectors(a,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Ah,o);const m=1/(g+_+f);return r=_*m,o=f*m,e.copy(n).addScaledVector(Is,r).addScaledVector(Fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Es{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ei):ei.fromBufferAttribute(a,r),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)),rr.applyMatrix4(t.matrixWorld),this.union(rr)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ba),or.subVectors(this.max,ba),Ns.subVectors(t.a,ba),Us.subVectors(t.b,ba),ks.subVectors(t.c,ba),Zi.subVectors(Us,Ns),$i.subVectors(ks,Us),fs.subVectors(Ns,ks);let e=[0,-Zi.z,Zi.y,0,-$i.z,$i.y,0,-fs.z,fs.y,Zi.z,0,-Zi.x,$i.z,0,-$i.x,fs.z,0,-fs.x,-Zi.y,Zi.x,0,-$i.y,$i.x,0,-fs.y,fs.x,0];return!Jo(e,Ns,Us,ks,or)||(e=[1,0,0,0,1,0,0,0,1],!Jo(e,Ns,Us,ks,or))?!1:(lr.crossVectors(Zi,$i),e=[lr.x,lr.y,lr.z],Jo(e,Ns,Us,ks,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Pi=[new N,new N,new N,new N,new N,new N,new N,new N],ei=new N,rr=new Es,Ns=new N,Us=new N,ks=new N,Zi=new N,$i=new N,fs=new N,ba=new N,or=new N,lr=new N,ps=new N;function Jo(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){ps.fromArray(i,a);const o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const je=new N,cr=new _t;let Ff=0;class Je extends ws{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ff++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=D0,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=t!==void 0?wo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):F0(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):N0(t,this.array)}}class O0 extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class z0 extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Nf=new Es,Ma=new N,Qo=new N;class Ts{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Nf.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ma.subVectors(t,this.center);const e=Ma.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ma,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ma.copy(t.center).add(Qo)),this.expandByPoint(Ma.copy(t.center).sub(Qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Uf=0;const Wn=new Me,jo=new nn,Bs=new N,zn=new Es,ya=new Es,on=new N;class Be extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pf(t)?z0:O0)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new se().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return jo.lookAt(t),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new fe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){we("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];zn.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&we('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){we("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];ya.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(zn.min,ya.min),zn.expandByPoint(on),on.addVectors(zn.max,ya.max),zn.expandByPoint(on)):(zn.expandByPoint(ya.min),zn.expandByPoint(ya.max))}zn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)on.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(on));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)on.fromBufferAttribute(o,c),l&&(Bs.fromBufferAttribute(t,c),on.add(Bs)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&we('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){we("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Je(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new N,l[D]=new N;const h=new N,u=new N,f=new N,d=new _t,p=new _t,_=new _t,g=new N,m=new N;function v(D,R,F){c[D]=c[R]=c[F]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,F),d.fromBufferAttribute(a,D),p.fromBufferAttribute(a,R),_.fromBufferAttribute(a,F),u.sub(h),f.sub(h),p.sub(d),_.sub(d);const B=1/(p.x*_.y-_.x*p.y);isFinite(B)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(B),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(B),o[D].add(g),o[R].add(g),o[F].add(g),l[D].add(m),l[R].add(m),l[F].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,R=w.length;D<R;++D){const F=w[D],B=F.start,W=F.count;for(let U=B,H=B+W;U<H;U+=3)v(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new N,T=new N,A=new N,x=new N;function b(D){A.fromBufferAttribute(s,D),x.copy(A);const R=o[D];M.copy(R),M.sub(A.multiplyScalar(A.dot(R))).normalize(),T.crossVectors(x,R);const B=T.dot(l[D])<0?-1:1;r.setXYZW(D,M.x,M.y,M.z,B)}for(let D=0,R=n.count;D<R;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new N,a=new N,r=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),a.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Je(f,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],u=a[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=D0,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Rh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Rh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Rh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ls()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Tn=new N;class ho{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?wo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){co("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ho(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){co("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):F0(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):N0(t,this.data.array)}}const tl=new N,Bf=new N,Of=new se;class ts{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=tl.subVectors(n,e).cross(Bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(tl),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Of.getNormalMatrix(t),s=this.coplanarPoint(tl).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let zf=0;class cs extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=ea,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=f0,this.blendDst=p0,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ts().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Gc extends cs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Os;const Sa=new N,zs=new N,Gs=new N,Hs=new _t,wa=new _t,G0=new Me,hr=new N,Ea=new N,ur=new N,Ch=new _t,el=new _t,Ph=new _t;class H0 extends nn{constructor(t=new Gc){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new Be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new kf(e,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new ho(n,3,0,!1)),Os.setAttribute("uv",new ho(n,2,3,!1))}this.geometry=Os,this.material=t,this.center=new _t(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&we('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zs.setFromMatrixScale(this.matrixWorld),G0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zs.multiplyScalar(-Gs.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const r=this.center;dr(hr.set(-.5,-.5,0),Gs,r,zs,s,a),dr(Ea.set(.5,-.5,0),Gs,r,zs,s,a),dr(ur.set(.5,.5,0),Gs,r,zs,s,a),Ch.set(0,0),el.set(1,0),Ph.set(1,1);let o=t.ray.intersectTriangle(hr,Ea,ur,!1,Sa);if(o===null&&(dr(Ea.set(-.5,.5,0),Gs,r,zs,s,a),el.set(0,1),o=t.ray.intersectTriangle(hr,ur,Ea,!1,Sa),o===null))return;const l=t.ray.origin.distanceTo(Sa);l<t.near||l>t.far||e.push({distance:l,point:Sa.clone(),uv:Yn.getInterpolation(Sa,hr,Ea,ur,Ch,el,Ph,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function dr(i,t,e,n,s,a){Hs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(wa.x=a*Hs.x-s*Hs.y,wa.y=s*Hs.x+a*Hs.y):wa.copy(Hs),i.copy(t),i.x+=wa.x,i.y+=wa.y,i.applyMatrix4(G0)}const Li=new N,nl=new N,fr=new N,pr=new N;class Hc{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nl.copy(t).add(e).multiplyScalar(.5),fr.copy(e).sub(t).normalize(),pr.copy(this.origin).sub(nl);const a=t.distanceTo(e)*.5,r=-this.direction.dot(fr),o=pr.dot(this.direction),l=-pr.dot(fr),c=pr.lengthSq(),h=Math.abs(1-r*r);let u,f,d,p;if(h>0)if(u=r*l-o,f=r*o-l,p=a*h,u>=0)if(f>=-p)if(f<=p){const _=1/h;u*=_,f*=_,d=u*(u+r*f+2*o)+f*(r*u+f+2*l)+c}else f=a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;else f=-a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-a,-l),a),d=f*(f+2*l)+c):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+c);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nl).addScaledVector(fr,f),d}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);const n=Li.dot(this.direction),s=Li.dot(Li)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-r.x,f=t.y-r.y,d=t.z-r.z,p=e.x-r.x,_=e.y-r.y,g=e.z-r.z,m=n.x-r.x,v=n.y-r.y,w=n.z-r.z,M=Math.abs(l),T=Math.abs(c),A=Math.abs(h);let x,b,D,R,F,B,W,U,H,tt,G,Y;if(M>=T&&M>=A?(D=l,B=u,H=p,Y=m,l>=0?(x=c,b=h,R=f,F=d,W=_,U=g,tt=v,G=w):(x=h,b=c,R=d,F=f,W=g,U=_,tt=w,G=v)):T>=A?(D=c,B=f,H=_,Y=v,c>=0?(x=h,b=l,R=d,F=u,W=g,U=p,tt=w,G=m):(x=l,b=h,R=u,F=d,W=p,U=g,tt=m,G=w)):(D=h,B=d,H=g,Y=w,h>=0?(x=l,b=c,R=u,F=f,W=p,U=_,tt=m,G=v):(x=c,b=l,R=f,F=u,W=_,U=p,tt=v,G=m)),D===0)return null;const k=x/D,et=b/D,K=1/D,rt=R-k*B,Ft=F-et*B,it=W-k*H,xt=U-et*H,Dt=tt-k*Y,Tt=G-et*Y,mt=Dt*xt-Tt*it,It=rt*Tt-Ft*Dt,me=it*Ft-xt*rt;if(s){if(mt<0||It<0||me<0)return null}else if((mt<0||It<0||me<0)&&(mt>0||It>0||me>0))return null;const Pt=mt+It+me;if(Pt===0)return null;const kt=K*(mt*B+It*H+me*Y);return(Pt>0?kt<0:kt>0)?null:this.at(kt/Pt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kn extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=m0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Lh=new Me,ms=new Hc,mr=new Ts,Dh=new N,gr=new N,_r=new N,xr=new N,il=new N,vr=new N,Ih=new N,br=new N;class De extends nn{constructor(t=new Be,e=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){vr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],u=a[l];h!==0&&(il.fromBufferAttribute(u,t),r?vr.addScaledVector(il,h):vr.addScaledVector(il.sub(e),h))}e.add(vr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(a),ms.copy(t.ray).recast(t.near),!(mr.containsPoint(ms.origin)===!1&&(ms.intersectSphere(mr,Dh)===null||ms.origin.distanceToSquared(Dh)>(t.far-t.near)**2))&&(Lh.copy(a).invert(),ms.copy(t.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,_=f.length;p<_;p++){const g=f[p],m=r[g.materialIndex],v=Math.max(g.start,d.start),w=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,T=w;M<T;M+=3){const A=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=Mr(this,m,t,n,c,h,u,A,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const v=o.getX(g),w=o.getX(g+1),M=o.getX(g+2);s=Mr(this,r,t,n,c,h,u,v,w,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,_=f.length;p<_;p++){const g=f[p],m=r[g.materialIndex],v=Math.max(g.start,d.start),w=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,T=w;M<T;M+=3){const A=M,x=M+1,b=M+2;s=Mr(this,m,t,n,c,h,u,A,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const v=g,w=g+1,M=g+2;s=Mr(this,r,t,n,c,h,u,v,w,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Gf(i,t,e,n,s,a,r,o){let l;if(t.side===Dn?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===li,o),l===null)return null;br.copy(o),br.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(br);return c<e.near||c>e.far?null:{distance:c,point:br.clone(),object:i}}function Mr(i,t,e,n,s,a,r,o,l,c){i.getVertexPosition(o,gr),i.getVertexPosition(l,_r),i.getVertexPosition(c,xr);const h=Gf(i,t,e,n,gr,_r,xr,Ih);if(h){const u=new N;Yn.getBarycoord(Ih,gr,_r,xr,u),s&&(h.uv=Yn.getInterpolatedAttribute(s,o,l,c,u,new _t)),a&&(h.uv1=Yn.getInterpolatedAttribute(a,o,l,c,u,new _t)),r&&(h.normal=Yn.getInterpolatedAttribute(r,o,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new N,materialIndex:0};Yn.getNormal(gr,_r,xr,f.normal),h.face=f,h.barycoord=u}return h}class V0 extends Sn{constructor(t=null,e=1,n=1,s,a,r,o,l,c=gn,h=gn,u,f){super(null,r,o,l,c,h,s,a,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pc extends Je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Vs=new Me,Fh=new Me,yr=[],Nh=new Es,Hf=new Me,Ta=new De,Aa=new Ts;class Mi extends De{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Es),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Nh.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Nh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Aa.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(n),t.ray.intersectsSphere(Aa)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Vs),Fh.multiplyMatrices(n,Vs),Ta.matrixWorld=Fh,Ta.raycast(t,yr);for(let r=0,o=yr.length;r<o;r++){const l=yr[r];l.instanceId=a,l.object=this,e.push(l)}yr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new pc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new V0(new Float32Array(s*this.count),s,this.count,Fc,ri));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const gs=new Ts,Vf=new _t(.5,.5),Sr=new N;class Wa{constructor(t=new ts,e=new ts,n=new ts,s=new ts,a=new ts,r=new ts){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi,n=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],f=a[6],d=a[7],p=a[8],_=a[9],g=a[10],m=a[11],v=a[12],w=a[13],M=a[14],T=a[15];if(s[0].setComponents(c-r,d-h,m-p,T-v).normalize(),s[1].setComponents(c+r,d+h,m+p,T+v).normalize(),s[2].setComponents(c+o,d+u,m+_,T+w).normalize(),s[3].setComponents(c-o,d-u,m-_,T-w).normalize(),n)s[4].setComponents(l,f,g,M).normalize(),s[5].setComponents(c-l,d-f,m-g,T-M).normalize();else if(s[4].setComponents(c-l,d-f,m-g,T-M).normalize(),e===oi)s[5].setComponents(c+l,d+f,m+g,T+M).normalize();else if(e===Va)s[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);const e=Vf.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Sr.x=s.normal.x>0?t.max.x:t.min.x,Sr.y=s.normal.y>0?t.max.y:t.min.y,Sr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Uh=new Me;class Vc{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const a=e[s];Uh.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wa),n[s].setFromProjectionMatrix(Uh,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Wa),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Vc().copy(this)}}class W0 extends cs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const uo=new N,fo=new N,kh=new Me,Ra=new Hc,wr=new Ts,sl=new N,Bh=new N;class Wf extends nn{constructor(t=new Be,e=new W0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,a=e.count;s<a;s++)uo.fromBufferAttribute(e,s-1),fo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=uo.distanceTo(fo);t.setAttribute("lineDistance",new fe(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(s),wr.radius+=a,t.ray.intersectsSphere(wr)===!1)return;kh.copy(s).invert(),Ra.copy(t.ray).applyMatrix4(kh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let _=d,g=p-1;_<g;_+=c){const m=h.getX(_),v=h.getX(_+1),w=Er(this,t,Ra,l,m,v,_);w&&e.push(w)}if(this.isLineLoop){const _=h.getX(p-1),g=h.getX(d),m=Er(this,t,Ra,l,_,g,p-1);m&&e.push(m)}}else{const d=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let _=d,g=p-1;_<g;_+=c){const m=Er(this,t,Ra,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=Er(this,t,Ra,l,p-1,d,p-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Er(i,t,e,n,s,a,r){const o=i.geometry.attributes.position;if(uo.fromBufferAttribute(o,s),fo.fromBufferAttribute(o,a),e.distanceSqToSegment(uo,fo,sl,Bh)>n)return;sl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(sl);if(!(c<t.near||c>t.far))return{distance:c,point:Bh.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const Oh=new N,zh=new N;class Xf extends Wf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,a=e.count;s<a;s+=2)Oh.fromBufferAttribute(e,s),zh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Oh.distanceTo(zh);t.setAttribute("lineDistance",new fe(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class X0 extends cs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Gh=new Me,mc=new Hc,Tr=new Ts,Ar=new N;class qf extends nn{constructor(t=new Be,e=new X0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(s),Tr.radius+=a,t.ray.intersectsSphere(Tr)===!1)return;Gh.copy(s).invert(),mc.copy(t.ray).applyMatrix4(Gh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let p=f,_=d;p<_;p++){const g=c.getX(p);Ar.fromBufferAttribute(u,g),Hh(Ar,g,l,s,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let p=f,_=d;p<_;p++)Ar.fromBufferAttribute(u,p),Hh(Ar,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Hh(i,t,e,n,s,a,r){const o=mc.distanceSqToPoint(i);if(o<e){const l=new N;mc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class q0 extends Sn{constructor(t=[],e=oa,n,s,a,r,o,l,c,h){super(t,e,n,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ja extends Sn{constructor(t,e,n,s,a,r,o,l,c){super(t,e,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ca extends Sn{constructor(t,e,n=Si,s,a,r,o=gn,l=gn,c,h=as,u=1){if(h!==as&&h!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Y0 extends ca{constructor(t,e=Si,n=oa,s,a,r=gn,o=gn,l,c=as){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Z0 extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Zn extends Be{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,r,a,0),p("z","y","x",1,-1,n,e,-t,r,a,1),p("x","z","y",1,1,t,n,e,s,r,2),p("x","z","y",1,-1,t,n,-e,s,r,3),p("x","y","z",1,-1,t,e,n,s,a,4),p("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function p(_,g,m,v,w,M,T,A,x,b,D){const R=M/x,F=T/b,B=M/2,W=T/2,U=A/2,H=x+1,tt=b+1;let G=0,Y=0;const k=new N;for(let et=0;et<tt;et++){const K=et*F-W;for(let rt=0;rt<H;rt++){const Ft=rt*R-B;k[_]=Ft*v,k[g]=K*w,k[m]=U,c.push(k.x,k.y,k.z),k[_]=0,k[g]=0,k[m]=A>0?1:-1,h.push(k.x,k.y,k.z),u.push(rt/x),u.push(1-et/b),G+=1}}for(let et=0;et<b;et++)for(let K=0;K<x;K++){const rt=f+K+H*et,Ft=f+K+H*(et+1),it=f+(K+1)+H*(et+1),xt=f+(K+1)+H*et;l.push(rt,Ft,xt),l.push(Ft,it,xt),Y+=6}o.addGroup(d,Y,D),d+=Y,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Eo extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new N,h=new _t;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Eo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class wn extends Be{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],f=[],d=[];let p=0;const _=[],g=n/2;let m=0;v(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(d,2));function v(){const M=new N,T=new N;let A=0;const x=(e-t)/n;for(let b=0;b<=a;b++){const D=[],R=b/a,F=R*(e-t)+t;for(let B=0;B<=s;B++){const W=B/s,U=W*l+o,H=Math.sin(U),tt=Math.cos(U);T.x=F*H,T.y=-R*n+g,T.z=F*tt,u.push(T.x,T.y,T.z),M.set(H,x,tt).normalize(),f.push(M.x,M.y,M.z),d.push(W,1-R),D.push(p++)}_.push(D)}for(let b=0;b<s;b++)for(let D=0;D<a;D++){const R=_[D][b],F=_[D+1][b],B=_[D+1][b+1],W=_[D][b+1];(t>0||D!==0)&&(h.push(R,F,W),A+=3),(e>0||D!==a-1)&&(h.push(F,B,W),A+=3)}c.addGroup(m,A,0),m+=A}function w(M){const T=p,A=new _t,x=new N;let b=0;const D=M===!0?t:e,R=M===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,g*R,0),f.push(0,R,0),d.push(.5,.5),p++;const F=p;for(let B=0;B<=s;B++){const U=B/s*l+o,H=Math.cos(U),tt=Math.sin(U);x.x=D*tt,x.y=g*R,x.z=D*H,u.push(x.x,x.y,x.z),f.push(0,R,0),A.x=H*.5+.5,A.y=tt*.5*R+.5,d.push(A.x,A.y),p++}for(let B=0;B<s;B++){const W=T+B,U=F+B;M===!0?h.push(U,U+1,W):h.push(U+1,U,W),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $n extends wn{constructor(t=1,e=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new $n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class To extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const a=[],r=[];o(s),c(n),h(),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(a.slice(),3)),this.setAttribute("uv",new fe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const w=new N,M=new N,T=new N;for(let A=0;A<e.length;A+=3)d(e[A+0],w),d(e[A+1],M),d(e[A+2],T),l(w,M,T,v)}function l(v,w,M,T){const A=T+1,x=[];for(let b=0;b<=A;b++){x[b]=[];const D=v.clone().lerp(M,b/A),R=w.clone().lerp(M,b/A),F=A-b;for(let B=0;B<=F;B++)B===0&&b===A?x[b][B]=D:x[b][B]=D.clone().lerp(R,B/F)}for(let b=0;b<A;b++)for(let D=0;D<2*(A-b)-1;D++){const R=Math.floor(D/2);D%2===0?(f(x[b][R+1]),f(x[b+1][R]),f(x[b][R])):(f(x[b][R+1]),f(x[b+1][R+1]),f(x[b+1][R]))}}function c(v){const w=new N;for(let M=0;M<a.length;M+=3)w.x=a[M+0],w.y=a[M+1],w.z=a[M+2],w.normalize().multiplyScalar(v),a[M+0]=w.x,a[M+1]=w.y,a[M+2]=w.z}function h(){const v=new N;for(let w=0;w<a.length;w+=3){v.x=a[w+0],v.y=a[w+1],v.z=a[w+2];const M=g(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;r.push(M,1-T)}p(),u()}function u(){for(let v=0;v<r.length;v+=6){const w=r[v+0],M=r[v+2],T=r[v+4],A=Math.max(w,M,T),x=Math.min(w,M,T);A>.9&&x<.1&&(w<.2&&(r[v+0]+=1),M<.2&&(r[v+2]+=1),T<.2&&(r[v+4]+=1))}}function f(v){a.push(v.x,v.y,v.z)}function d(v,w){const M=v*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function p(){const v=new N,w=new N,M=new N,T=new N,A=new _t,x=new _t,b=new _t;for(let D=0,R=0;D<a.length;D+=9,R+=6){v.set(a[D+0],a[D+1],a[D+2]),w.set(a[D+3],a[D+4],a[D+5]),M.set(a[D+6],a[D+7],a[D+8]),A.set(r[R+0],r[R+1]),x.set(r[R+2],r[R+3]),b.set(r[R+4],r[R+5]),T.copy(v).add(w).add(M).divideScalar(3);const F=g(T);_(A,R+0,v,F),_(x,R+2,w,F),_(b,R+4,M,F)}}function _(v,w,M,T){T<0&&v.x===1&&(r[w]=v.x-1),M.x===0&&M.z===0&&(r[w]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new To(t.vertices,t.indices,t.radius,t.detail)}}class Ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(s),e.push(a),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(a-1);const h=n[s],f=n[s+1]-h,d=(r-h)/f;return(s+d)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=e||(r.isVector2?new _t:new N);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,s=[],a=[],r=[],o=new N,l=new Me;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new N)}a[0]=new N,r[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let d=1;d<=t;d++){if(a[d]=a[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ge(s[d-1].dot(s[d]),-1,1));a[d].applyMatrix4(l.makeRotationAxis(o,p))}r[d].crossVectors(s[d],a[d])}if(e===!0){let d=Math.acos(ge(a[0].dot(a[t]),-1,1));d/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(d=-d);for(let p=1;p<=t;p++)a[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),r[p].crossVectors(s[p],a[p])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Wc extends Ei{constructor(t=0,e=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new _t){const n=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Yf extends Wc{constructor(t,e,n,s,a,r){super(t,e,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Xc(){let i=0,t=0,e=0,n=0;function s(a,r,o,l){i=a,t=o,e=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,u){let f=(r-a)/c-(o-a)/(c+h)+(o-r)/h,d=(o-r)/h-(l-r)/(h+u)+(l-o)/u;f*=h,d*=h,s(r,o,f,d)},calc:function(a){const r=a*a,o=r*a;return i+t*a+e*r+n*o}}}const Vh=new N,Wh=new N,al=new Xc,rl=new Xc,ol=new Xc;class Zf extends Ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){const n=e,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%a]:(Wh.subVectors(s[0],s[1]).add(s[0]),c=Wh);const u=s[o%a],f=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(Vh.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=Vh),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),al.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,_,g),rl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,_,g),ol.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(al.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),rl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ol.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(al.calc(l),rl.calc(l),ol.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Xh(i,t,e,n,s){const a=(n-t)*.5,r=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+a+r)*l+(-3*e+3*n-2*a-r)*o+a*i+e}function $f(i,t){const e=1-i;return e*e*t}function Kf(i,t){return 2*(1-i)*i*t}function Jf(i,t){return i*i*t}function Ua(i,t,e,n){return $f(i,t)+Kf(i,e)+Jf(i,n)}function Qf(i,t){const e=1-i;return e*e*e*t}function jf(i,t){const e=1-i;return 3*e*e*i*t}function tp(i,t){return 3*(1-i)*i*i*t}function ep(i,t){return i*i*i*t}function ka(i,t,e,n,s){return Qf(i,t)+jf(i,e)+tp(i,n)+ep(i,s)}class $0 extends Ei{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(ka(t,s.x,a.x,r.x,o.x),ka(t,s.y,a.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class np extends Ei{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(ka(t,s.x,a.x,r.x,o.x),ka(t,s.y,a.y,r.y,o.y),ka(t,s.z,a.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class K0 extends Ei{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ip extends Ei{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class J0 extends Ei{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(Ua(t,s.x,a.x,r.x),Ua(t,s.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sp extends Ei{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(Ua(t,s.x,a.x,r.x),Ua(t,s.y,a.y,r.y),Ua(t,s.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Q0 extends Ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){const n=e,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(Xh(o,l.x,c.x,h.x,u.x),Xh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new _t().fromArray(s))}return this}}var gc=Object.freeze({__proto__:null,ArcCurve:Yf,CatmullRomCurve3:Zf,CubicBezierCurve:$0,CubicBezierCurve3:np,EllipseCurve:Wc,LineCurve:K0,LineCurve3:ip,QuadraticBezierCurve:J0,QuadraticBezierCurve3:sp,SplineCurve:Q0});class ap extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=n){const r=s[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,a=this.curves;s<a.length;s++){const r=a[s],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new gc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class qh extends ap{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new K0(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const a=new J0(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(a),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,a,r){const o=new $0(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Q0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,a,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,a,r),this}absarc(t,e,n,s,a,r){return this.absellipse(t,e,n,n,s,a,r),this}ellipse(t,e,n,s,a,r,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,a,r,o,l),this}absellipse(t,e,n,s,a,r,o,l){const c=new Wc(t,e,n,s,a,r,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class j0 extends qh{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new qh().fromJSON(s))}return this}}function rp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let a=td(i,0,s,e,!0);const r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(n&&(a=up(i,t,a,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){const d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Xa(a,r,e,o,l,c,0),r}function td(i,t,e,n,s){let a;if(s===yp(i,t,e,n)>0)for(let r=t;r<e;r+=n)a=Yh(r/n|0,i[r],i[r+1],a);else for(let r=e-n;r>=t;r-=n)a=Yh(r/n|0,i[r],i[r+1],a);return a&&ha(a,a.next)&&(Ya(a),a=a.next),a}function Ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ha(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Ya(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xa(i,t,e,n,s,a,r){if(!i)return;!r&&a&&gp(i,n,s,a);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(a?lp(i,n,s,a):op(i)){t.push(l.i,i.i,c.i),Ya(i),i=c.next,o=c.next;continue}if(i=c,i===o){r?r===1?(i=cp(Ss(i),t),Xa(i,t,e,n,s,a,2)):r===2&&hp(i,t,e,n,s,a):Xa(Ss(i),t,e,n,s,a,1);break}}}function op(i){const t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;const s=t.x,a=e.x,r=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,a,r),u=Math.min(o,l,c),f=Math.max(s,a,r),d=Math.max(o,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ia(s,o,a,l,r,c,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function lp(i,t,e,n){const s=i.prev,a=i,r=i.next;if(Ve(s,a,r)>=0)return!1;const o=s.x,l=a.x,c=r.x,h=s.y,u=a.y,f=r.y,d=Math.min(o,l,c),p=Math.min(h,u,f),_=Math.max(o,l,c),g=Math.max(h,u,f),m=_c(d,p,t,e,n),v=_c(_,g,t,e,n);let w=i.prevZ,M=i.nextZ;for(;w&&w.z>=m&&M&&M.z<=v;){if(w.x>=d&&w.x<=_&&w.y>=p&&w.y<=g&&w!==s&&w!==r&&Ia(o,h,l,u,c,f,w.x,w.y)&&Ve(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=d&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==r&&Ia(o,h,l,u,c,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=m;){if(w.x>=d&&w.x<=_&&w.y>=p&&w.y<=g&&w!==s&&w!==r&&Ia(o,h,l,u,c,f,w.x,w.y)&&Ve(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==r&&Ia(o,h,l,u,c,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function cp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!ha(n,s)&&nd(n,e,e.next,s)&&qa(n,s)&&qa(s,n)&&(t.push(n.i,e.i,s.i),Ya(e),Ya(e.next),e=i=s),e=e.next}while(e!==i);return Ss(e)}function hp(i,t,e,n,s,a){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&vp(r,o)){let l=id(r,o);r=Ss(r,r.next),l=Ss(l,l.next),Xa(r,t,e,n,s,a,0),Xa(l,t,e,n,s,a,0);return}o=o.next}r=r.next}while(r!==i)}function up(i,t,e,n){const s=[];for(let a=0,r=t.length;a<r;a++){const o=t[a]*n,l=a<r-1?t[a+1]*n:i.length,c=td(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(xp(c))}s.sort(dp);for(let a=0;a<s.length;a++)e=fp(s[a],e);return e}function dp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function fp(i,t){const e=pp(i,t);if(!e)return t;const n=id(e,i);return Ss(n,n.next),Ss(e,e.next)}function pp(i,t){let e=t;const n=i.x,s=i.y;let a=-1/0,r;if(ha(i,e))return e;do{if(ha(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>a&&(a=u,r=e.x<e.next.x?e:e.next,u===n))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,l=r.x,c=r.y;let h=1/0;e=r;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ed(s<c?n:a,s,l,c,s<c?a:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);qa(e,i)&&(u<h||u===h&&(e.x>r.x||e.x===r.x&&mp(r,e)))&&(r=e,h=u)}e=e.next}while(e!==o);return r}function mp(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function gp(i,t,e,n){let s=i;do s.z===0&&(s.z=_c(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_p(s)}function _p(i){let t,e=1;do{let n=i,s;i=null;let a=null;for(t=0;n;){t++;let r=n,o=0;for(let c=0;c<e&&(o++,r=r.nextZ,!!r);c++);let l=e;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:i=s,s.prevZ=a,a=s;n=r}a.nextZ=null,e*=2}while(t>1);return i}function _c(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function xp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ed(i,t,e,n,s,a,r,o){return(s-r)*(t-o)>=(i-r)*(a-o)&&(i-r)*(n-o)>=(e-r)*(t-o)&&(e-r)*(a-o)>=(s-r)*(n-o)}function Ia(i,t,e,n,s,a,r,o){return!(i===r&&t===o)&&ed(i,t,e,n,s,a,r,o)}function vp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bp(i,t)&&(qa(i,t)&&qa(t,i)&&Mp(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||ha(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ha(i,t){return i.x===t.x&&i.y===t.y}function nd(i,t,e,n){const s=Cr(Ve(i,t,e)),a=Cr(Ve(i,t,n)),r=Cr(Ve(e,n,i)),o=Cr(Ve(e,n,t));return!!(s!==a&&r!==o||s===0&&Rr(i,e,t)||a===0&&Rr(i,n,t)||r===0&&Rr(e,i,n)||o===0&&Rr(e,t,n))}function Rr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Cr(i){return i>0?1:i<0?-1:0}function bp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&nd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qa(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function Mp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,a=(i.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&s<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function id(i,t){const e=xc(i.i,i.x,i.y),n=xc(t.i,t.x,t.y),s=i.next,a=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,a.next=n,n.prev=a,n}function Yh(i,t,e,n){const s=xc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ya(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yp(i,t,e,n){let s=0;for(let a=t,r=e-n;a<e;a+=n)s+=(i[r]-i[a])*(i[a+1]+i[r+1]),r=a;return s}class Sp{static triangulate(t,e,n=2){return rp(t,e,n)}}class Qs{static area(t){const e=t.length;let n=0;for(let s=e-1,a=0;a<e;s=a++)n+=t[s].x*t[a].y-t[a].x*t[s].y;return n*.5}static isClockWise(t){return Qs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],a=[];Zh(t),$h(n,t);let r=t.length;e.forEach(Zh);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,$h(n,e[l]);const o=Sp.triangulate(n,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function Zh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $h(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class qc extends Be{constructor(t=new j0([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],a=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];r(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(a,2)),this.computeVertexNormals();function r(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:wp;let w,M=!1,T,A,x,b;if(m){w=m.getSpacedPoints(h),M=!0,f=!1;const st=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,st),A=new N,x=new N,b=new N}f||(g=0,d=0,p=0,_=0);const D=o.extractPoints(c);let R=D.shape;const F=D.holes;if(!Qs.isClockWise(R)){R=R.reverse();for(let st=0,pt=F.length;st<pt;st++){const ft=F[st];Qs.isClockWise(ft)&&(F[st]=ft.reverse())}}function W(st){const ft=10000000000000001e-36;let bt=st[0];for(let dt=1;dt<=st.length;dt++){const Xt=dt%st.length,Nt=st[Xt],ae=Nt.x-bt.x,re=Nt.y-bt.y,pe=ae*ae+re*re,z=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(bt.x),Math.abs(bt.y)),We=ft*z*z;if(pe<=We){st.splice(Xt,1),dt--;continue}bt=Nt}}W(R),F.forEach(W);const U=F.length,H=R;for(let st=0;st<U;st++){const pt=F[st];R=R.concat(pt)}function tt(st,pt,ft){return pt||we("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(pt,ft)}const G=R.length;function Y(st,pt,ft){let bt,dt,Xt;const Nt=st.x-pt.x,ae=st.y-pt.y,re=ft.x-st.x,pe=ft.y-st.y,z=Nt*Nt+ae*ae,We=Nt*pe-ae*re;if(Math.abs(We)>Number.EPSILON){const oe=Math.sqrt(z),Re=Math.sqrt(re*re+pe*pe),yt=pt.x-ae/oe,ze=pt.y+Nt/oe,Wt=ft.x-pe/Re,Zt=ft.y+re/Re,I=((Wt-yt)*pe-(Zt-ze)*re)/(Nt*pe-ae*re);bt=yt+Nt*I-st.x,dt=ze+ae*I-st.y;const y=bt*bt+dt*dt;if(y<=2)return new _t(bt,dt);Xt=Math.sqrt(y/2)}else{let oe=!1;Nt>Number.EPSILON?re>Number.EPSILON&&(oe=!0):Nt<-Number.EPSILON?re<-Number.EPSILON&&(oe=!0):Math.sign(ae)===Math.sign(pe)&&(oe=!0),oe?(bt=-ae,dt=Nt,Xt=Math.sqrt(z)):(bt=Nt,dt=ae,Xt=Math.sqrt(z/2))}return new _t(bt/Xt,dt/Xt)}const k=[];for(let st=0,pt=H.length,ft=pt-1,bt=st+1;st<pt;st++,ft++,bt++)ft===pt&&(ft=0),bt===pt&&(bt=0),k[st]=Y(H[st],H[ft],H[bt]);const et=[];let K,rt=k.concat();for(let st=0,pt=U;st<pt;st++){const ft=F[st];K=[];for(let bt=0,dt=ft.length,Xt=dt-1,Nt=bt+1;bt<dt;bt++,Xt++,Nt++)Xt===dt&&(Xt=0),Nt===dt&&(Nt=0),K[bt]=Y(ft[bt],ft[Xt],ft[Nt]);et.push(K),rt=rt.concat(K)}let Ft;if(g===0)Ft=Qs.triangulateShape(H,F);else{const st=[],pt=[];for(let ft=0;ft<g;ft++){const bt=ft/g,dt=d*Math.cos(bt*Math.PI/2),Xt=p*Math.sin(bt*Math.PI/2)+_;for(let Nt=0,ae=H.length;Nt<ae;Nt++){const re=tt(H[Nt],k[Nt],Xt);It(re.x,re.y,-dt),bt===0&&st.push(re)}for(let Nt=0,ae=U;Nt<ae;Nt++){const re=F[Nt];K=et[Nt];const pe=[];for(let z=0,We=re.length;z<We;z++){const oe=tt(re[z],K[z],Xt);It(oe.x,oe.y,-dt),bt===0&&pe.push(oe)}bt===0&&pt.push(pe)}}Ft=Qs.triangulateShape(st,pt)}const it=Ft.length,xt=p+_;for(let st=0;st<G;st++){const pt=f?tt(R[st],rt[st],xt):R[st];M?(x.copy(T.normals[0]).multiplyScalar(pt.x),A.copy(T.binormals[0]).multiplyScalar(pt.y),b.copy(w[0]).add(x).add(A),It(b.x,b.y,b.z)):It(pt.x,pt.y,0)}for(let st=1;st<=h;st++)for(let pt=0;pt<G;pt++){const ft=f?tt(R[pt],rt[pt],xt):R[pt];M?(x.copy(T.normals[st]).multiplyScalar(ft.x),A.copy(T.binormals[st]).multiplyScalar(ft.y),b.copy(w[st]).add(x).add(A),It(b.x,b.y,b.z)):It(ft.x,ft.y,u/h*st)}for(let st=g-1;st>=0;st--){const pt=st/g,ft=d*Math.cos(pt*Math.PI/2),bt=p*Math.sin(pt*Math.PI/2)+_;for(let dt=0,Xt=H.length;dt<Xt;dt++){const Nt=tt(H[dt],k[dt],bt);It(Nt.x,Nt.y,u+ft)}for(let dt=0,Xt=F.length;dt<Xt;dt++){const Nt=F[dt];K=et[dt];for(let ae=0,re=Nt.length;ae<re;ae++){const pe=tt(Nt[ae],K[ae],bt);M?It(pe.x,pe.y+w[h-1].y,w[h-1].x+ft):It(pe.x,pe.y,u+ft)}}}Dt(),Tt();function Dt(){const st=s.length/3;if(f){let pt=0,ft=G*pt;for(let bt=0;bt<it;bt++){const dt=Ft[bt];me(dt[2]+ft,dt[1]+ft,dt[0]+ft)}pt=h+g*2,ft=G*pt;for(let bt=0;bt<it;bt++){const dt=Ft[bt];me(dt[0]+ft,dt[1]+ft,dt[2]+ft)}}else{for(let pt=0;pt<it;pt++){const ft=Ft[pt];me(ft[2],ft[1],ft[0])}for(let pt=0;pt<it;pt++){const ft=Ft[pt];me(ft[0]+G*h,ft[1]+G*h,ft[2]+G*h)}}n.addGroup(st,s.length/3-st,0)}function Tt(){const st=s.length/3;let pt=0;mt(H,pt),pt+=H.length;for(let ft=0,bt=F.length;ft<bt;ft++){const dt=F[ft];mt(dt,pt),pt+=dt.length}n.addGroup(st,s.length/3-st,1)}function mt(st,pt){let ft=st.length;for(;--ft>=0;){const bt=ft;let dt=ft-1;dt<0&&(dt=st.length-1);for(let Xt=0,Nt=h+g*2;Xt<Nt;Xt++){const ae=G*Xt,re=G*(Xt+1),pe=pt+bt+ae,z=pt+dt+ae,We=pt+dt+re,oe=pt+bt+re;Pt(pe,z,We,oe)}}}function It(st,pt,ft){l.push(st),l.push(pt),l.push(ft)}function me(st,pt,ft){kt(st),kt(pt),kt(ft);const bt=s.length/3,dt=v.generateTopUV(n,s,bt-3,bt-2,bt-1);Jt(dt[0]),Jt(dt[1]),Jt(dt[2])}function Pt(st,pt,ft,bt){kt(st),kt(pt),kt(bt),kt(pt),kt(ft),kt(bt);const dt=s.length/3,Xt=v.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);Jt(Xt[0]),Jt(Xt[1]),Jt(Xt[3]),Jt(Xt[1]),Jt(Xt[2]),Jt(Xt[3])}function kt(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function Jt(st){a.push(st.x),a.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ep(e,n,t)}static fromJSON(t,e){const n=[];for(let a=0,r=t.shapes.length;a<r;a++){const o=e[t.shapes[a]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gc[s.type]().fromJSON(s)),new qc(n,t.options)}}const wp={generateTopUV:function(i,t,e,n,s){const a=t[e*3],r=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new _t(a,r),new _t(o,l),new _t(c,h)]},generateSideWallUV:function(i,t,e,n,s,a){const r=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[a*3],g=t[a*3+1],m=t[a*3+2];return Math.abs(o-h)<Math.abs(r-c)?[new _t(r,1-l),new _t(c,1-u),new _t(f,1-p),new _t(_,1-m)]:[new _t(o,1-l),new _t(h,1-u),new _t(d,1-p),new _t(g,1-m)]}};function Ep(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const a=i[n];e.shapes.push(a.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ia extends To{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ia(t.radius,t.detail)}}class ua extends To{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ua(t.radius,t.detail)}}class Vn extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],_=[],g=[];for(let m=0;m<h;m++){const v=m*f-r;for(let w=0;w<c;w++){const M=w*u-a;p.push(M,-v,0),_.push(0,0,1),g.push(w/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const w=v+c*m,M=v+c*(m+1),T=v+1+c*(m+1),A=v+1+c*m;d.push(w,M,A),d.push(M,T,A)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Yc extends Be{constructor(t=.5,e=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,d=new N,p=new _t;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const m=a+g/n*r;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let _=0;_<s;_++){const g=_*(n+1);for(let m=0;m<n;m++){const v=m+g,w=v,M=v+n+1,T=v+n+2,A=v+1;o.push(w,M,A),o.push(M,T,A)}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Mn extends Be{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new N,f=new N,d=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){const v=[],w=m/n,M=r+w*o,T=t*Math.cos(M),A=Math.sqrt(t*t-T*T);let x=0;m===0&&r===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){const D=b/e,R=s+D*a;u.x=-A*Math.cos(R),u.y=T,u.z=A*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(D+x,1-w),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const w=h[m][v+1],M=h[m][v],T=h[m+1][v],A=h[m+1][v+1];(m!==0||r>0)&&d.push(w,M,A),(m!==n-1||l<Math.PI)&&d.push(M,T,A)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class rs extends Be{constructor(t=1,e=.4,n=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],u=[],f=new N,d=new N,p=new N;for(let _=0;_<=n;_++){const g=r+_/n*o;for(let m=0;m<=s;m++){const v=m/s*a;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){const m=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,w=(s+1)*(_-1)+g,M=(s+1)*_+g;l.push(m,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function da(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Kh(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Kh(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){const t={};for(let e=0;e<i.length;e++){const n=da(i[e]);for(const s in n)t[s]=n[s]}return t}function Kh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}const Ap={clone:da,merge:An};var Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hi extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=da(t.uniforms),this.uniformsGroups=Tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new _t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Pp extends Hi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pn extends cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Lp extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Dp extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ad extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Zc extends ad{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const ll=new Me,Jh=new N,Qh=new N;class Ip{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wa,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jh),Qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ll,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===Va||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Pr=new N,Lr=new Kn,di=new N;class rd extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pr,Lr,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pr,Lr,di.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Pr,Lr,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pr,Lr,di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ki=new N,jh=new _t,tu=new _t;class si extends rd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fc*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,jh,tu),e.subVectors(tu,jh)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(No*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class od extends rd{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Fp extends Ip{constructor(){super(new od(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class po extends ad{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Fp}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ws=-90,Xs=1;class vc extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new si(Ws,Xs,t,e);s.layers=this.layers,this.add(s);const a=new si(Ws,Xs,t,e);a.layers=this.layers,this.add(a);const r=new si(Ws,Xs,t,e);r.layers=this.layers,this.add(r);const o=new si(Ws,Xs,t,e);o.layers=this.layers,this.add(o);const l=new si(Ws,Xs,t,e);l.layers=this.layers,this.add(l);const c=new si(Ws,Xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Va)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Np extends si{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function eu(i,t,e,n){const s=Up(n);switch(e){case A0:return i*t;case Fc:return i*t/s.components*s.byteLength;case Nc:return i*t/s.components*s.byteLength;case ys:return i*t*2/s.components*s.byteLength;case Uc:return i*t*2/s.components*s.byteLength;case R0:return i*t*3/s.components*s.byteLength;case vi:return i*t*4/s.components*s.byteLength;case kc:return i*t*4/s.components*s.byteLength;case Jr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jr:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:case Ol:return Math.max(i,16)*Math.max(t,8)/4;case Ul:case Bl:return Math.max(i,8)*Math.max(t,8)/2;case zl:case Gl:case Vl:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hl:case so:case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rc:case oc:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ao:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Up(i){switch(i){case Hn:case S0:return{byteLength:1,components:1};case Ha:case w0:case wi:return{byteLength:2,components:1};case Dc:case Ic:return{byteLength:2,components:4};case Si:case Lc:case ri:return{byteLength:4,components:1};case E0:case T0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cc}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cc);function ld(){let i=null,t=!1,e=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function kp(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var Bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Op=`#ifdef USE_ALPHAHASH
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
#endif`,zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wp=`#ifdef USE_AOMAP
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
#endif`,Xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,Yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jp=`#ifdef USE_IRIDESCENCE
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
#endif`,Qp=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,om=`#define PI 3.141592653589793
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
} // validated`,lm=`vec3 transformedNormal = objectNormal;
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
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wm=`#ifdef USE_GRADIENTMAP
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
}`,Em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fm=`PhysicalMaterial material;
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
#endif`,Nm=`uniform sampler2D dfgLUT;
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
}`,Um=`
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Om=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ym=`#if defined( USE_POINTS_UV )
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
#endif`,Zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rg=`#ifdef USE_NORMALMAP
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
#endif`,og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yg=`float getShadowMask() {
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
}`,Sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bg=`uniform sampler2D t2D;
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform float backgroundBlurriness;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`#include <common>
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
}`,Wg=`#if DEPTH_PACKING == 3200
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
}`,Xg=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`uniform float scale;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,Qg=`uniform vec3 diffuse;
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
}`,jg=`#define LAMBERT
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
}`,t1=`#define LAMBERT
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
}`,e1=`#define MATCAP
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
}`,n1=`#define MATCAP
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
}`,i1=`#define NORMAL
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
}`,s1=`#define NORMAL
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
}`,a1=`#define PHONG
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
}`,r1=`#define PHONG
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
}`,o1=`#define STANDARD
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
}`,l1=`#define STANDARD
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
}`,c1=`#define TOON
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
}`,h1=`#define TOON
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
}`,u1=`uniform float size;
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
}`,d1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,p1=`uniform vec3 color;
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
}`,m1=`uniform float rotation;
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
}`,g1=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Bp,alphahash_pars_fragment:Op,alphamap_fragment:zp,alphamap_pars_fragment:Gp,alphatest_fragment:Hp,alphatest_pars_fragment:Vp,aomap_fragment:Wp,aomap_pars_fragment:Xp,batching_pars_vertex:qp,batching_vertex:Yp,begin_vertex:Zp,beginnormal_vertex:$p,bsdfs:Kp,iridescence_fragment:Jp,bumpmap_pars_fragment:Qp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:tm,clipping_planes_pars_vertex:em,clipping_planes_vertex:nm,color_fragment:im,color_pars_fragment:sm,color_pars_vertex:am,color_vertex:rm,common:om,defaultnormal_vertex:lm,displacementmap_pars_vertex:cm,displacementmap_vertex:hm,emissivemap_fragment:um,emissivemap_pars_fragment:dm,colorspace_fragment:fm,colorspace_pars_fragment:pm,envmap_fragment:mm,envmap_common_pars_fragment:gm,envmap_pars_fragment:_m,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Cm,envmap_vertex:vm,fog_vertex:bm,fog_pars_vertex:Mm,fog_fragment:ym,fog_pars_fragment:Sm,gradientmap_pars_fragment:wm,lightmap_pars_fragment:Em,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:Am,lights_pars_begin:Rm,lights_toon_fragment:Pm,lights_toon_pars_fragment:Lm,lights_phong_fragment:Dm,lights_phong_pars_fragment:Im,lights_physical_fragment:Fm,lights_physical_pars_fragment:Nm,lights_fragment_begin:Um,lights_fragment_maps:km,lights_fragment_end:Bm,lightprobes_pars_fragment:Om,logdepthbuf_fragment:zm,logdepthbuf_pars_fragment:Gm,logdepthbuf_pars_vertex:Hm,logdepthbuf_vertex:Vm,map_fragment:Wm,map_pars_fragment:Xm,map_particle_fragment:qm,map_particle_pars_fragment:Ym,metalnessmap_fragment:Zm,metalnessmap_pars_fragment:$m,morphinstance_vertex:Km,morphcolor_vertex:Jm,morphnormal_vertex:Qm,morphtarget_pars_vertex:jm,morphtarget_vertex:tg,normal_fragment_begin:eg,normal_fragment_maps:ng,normal_pars_fragment:ig,normal_pars_vertex:sg,normal_vertex:ag,normalmap_pars_fragment:rg,clearcoat_normal_fragment_begin:og,clearcoat_normal_fragment_maps:lg,clearcoat_pars_fragment:cg,iridescence_pars_fragment:hg,opaque_fragment:ug,packing:dg,premultiplied_alpha_fragment:fg,project_vertex:pg,dithering_fragment:mg,dithering_pars_fragment:gg,roughnessmap_fragment:_g,roughnessmap_pars_fragment:xg,shadowmap_pars_fragment:vg,shadowmap_pars_vertex:bg,shadowmap_vertex:Mg,shadowmask_pars_fragment:yg,skinbase_vertex:Sg,skinning_pars_vertex:wg,skinning_vertex:Eg,skinnormal_vertex:Tg,specularmap_fragment:Ag,specularmap_pars_fragment:Rg,tonemapping_fragment:Cg,tonemapping_pars_fragment:Pg,transmission_fragment:Lg,transmission_pars_fragment:Dg,uv_pars_fragment:Ig,uv_pars_vertex:Fg,uv_vertex:Ng,worldpos_vertex:Ug,background_vert:kg,background_frag:Bg,backgroundCube_vert:Og,backgroundCube_frag:zg,cube_vert:Gg,cube_frag:Hg,depth_vert:Vg,depth_frag:Wg,distance_vert:Xg,distance_frag:qg,equirect_vert:Yg,equirect_frag:Zg,linedashed_vert:$g,linedashed_frag:Kg,meshbasic_vert:Jg,meshbasic_frag:Qg,meshlambert_vert:jg,meshlambert_frag:t1,meshmatcap_vert:e1,meshmatcap_frag:n1,meshnormal_vert:i1,meshnormal_frag:s1,meshphong_vert:a1,meshphong_frag:r1,meshphysical_vert:o1,meshphysical_frag:l1,meshtoon_vert:c1,meshtoon_frag:h1,points_vert:u1,points_frag:d1,shadow_vert:f1,shadow_frag:p1,sprite_vert:m1,sprite_frag:g1},Rt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},gi={basic:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:An([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:An([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:An([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:An([Rt.points,Rt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:An([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:An([Rt.common,Rt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:An([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:An([Rt.sprite,Rt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:An([Rt.common,Rt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:An([Rt.lights,Rt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};gi.physical={uniforms:An([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Dr={r:0,b:0,g:0},_1=new Me,cd=new se;cd.set(-1,0,0,0,1,0,0,0,1);function x1(i,t,e,n,s,a){const r=new Ht(0);let o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){const M=v.backgroundBlurriness>0;w=t.get(w,M)}return w}function p(v){let w=!1;const M=d(v);M===null?g(r,o):M&&M.isColor&&(g(M,1),w=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,w){const M=d(w);M&&M.isCubeTexture?(c===void 0&&(c=new De(new Zn(1,1,1),new Hi({name:"BackgroundCubeMaterial",uniforms:da(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_1.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cd),c.material.toneMapped=be.getTransfer(M.colorSpace)!==Pe,(h!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new De(new Vn(2,2),new Hi({name:"BackgroundMaterial",uniforms:da(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=be.getTransfer(M.colorSpace)!==Pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,w){v.getRGB(Dr,sd(i)),e.buffers.color.setClear(Dr.r,Dr.g,Dr.b,w,a)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,w=1){r.set(v),o=w,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(r,o)},render:p,addToRenderList:_,dispose:m}}function v1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let a=s,r=!1;function o(F,B,W,U,H){let tt=!1;const G=u(F,U,W,B);a!==G&&(a=G,c(a.object)),tt=d(F,U,W,H),tt&&p(F,U,W,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(tt||r)&&(r=!1,M(F,B,W,U),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,B,W,U){const H=U.wireframe===!0;let tt=n[B.id];tt===void 0&&(tt={},n[B.id]=tt);const G=F.isInstancedMesh===!0?F.id:0;let Y=tt[G];Y===void 0&&(Y={},tt[G]=Y);let k=Y[W.id];k===void 0&&(k={},Y[W.id]=k);let et=k[H];return et===void 0&&(et=f(l()),k[H]=et),et}function f(F){const B=[],W=[],U=[];for(let H=0;H<e;H++)B[H]=0,W[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:W,attributeDivisors:U,object:F,attributes:{},index:null}}function d(F,B,W,U){const H=a.attributes,tt=B.attributes;let G=0;const Y=W.getAttributes();for(const k in Y)if(Y[k].location>=0){const K=H[k];let rt=tt[k];if(rt===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(rt=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(rt=F.instanceColor)),K===void 0||K.attribute!==rt||rt&&K.data!==rt.data)return!0;G++}return a.attributesNum!==G||a.index!==U}function p(F,B,W,U){const H={},tt=B.attributes;let G=0;const Y=W.getAttributes();for(const k in Y)if(Y[k].location>=0){let K=tt[k];K===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(K=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(K=F.instanceColor));const rt={};rt.attribute=K,K&&K.data&&(rt.data=K.data),H[k]=rt,G++}a.attributes=H,a.attributesNum=G,a.index=U}function _(){const F=a.newAttributes;for(let B=0,W=F.length;B<W;B++)F[B]=0}function g(F){m(F,0)}function m(F,B){const W=a.newAttributes,U=a.enabledAttributes,H=a.attributeDivisors;W[F]=1,U[F]===0&&(i.enableVertexAttribArray(F),U[F]=1),H[F]!==B&&(i.vertexAttribDivisor(F,B),H[F]=B)}function v(){const F=a.newAttributes,B=a.enabledAttributes;for(let W=0,U=B.length;W<U;W++)B[W]!==F[W]&&(i.disableVertexAttribArray(W),B[W]=0)}function w(F,B,W,U,H,tt,G){G===!0?i.vertexAttribIPointer(F,B,W,H,tt):i.vertexAttribPointer(F,B,W,U,H,tt)}function M(F,B,W,U){_();const H=U.attributes,tt=W.getAttributes(),G=B.defaultAttributeValues;for(const Y in tt){const k=tt[Y];if(k.location>=0){let et=H[Y];if(et===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(et=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(et=F.instanceColor)),et!==void 0){const K=et.normalized,rt=et.itemSize,Ft=t.get(et);if(Ft===void 0)continue;const it=Ft.buffer,xt=Ft.type,Dt=Ft.bytesPerElement,Tt=xt===i.INT||xt===i.UNSIGNED_INT||et.gpuType===Lc;if(et.isInterleavedBufferAttribute){const mt=et.data,It=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,me=et.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Pt=0;Pt<k.locationSize;Pt++)m(k.location+Pt,mt.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Pt=0;Pt<k.locationSize;Pt++)g(k.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Pt=0;Pt<k.locationSize;Pt++)w(k.location+Pt,rt/k.locationSize,xt,K,It*Dt,(me+rt/k.locationSize*Pt)*Dt,Tt)}else{if(et.isInstancedBufferAttribute){for(let mt=0;mt<k.locationSize;mt++)m(k.location+mt,et.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let mt=0;mt<k.locationSize;mt++)g(k.location+mt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let mt=0;mt<k.locationSize;mt++)w(k.location+mt,rt/k.locationSize,xt,K,rt*Dt,rt/k.locationSize*mt*Dt,Tt)}}else if(G!==void 0){const K=G[Y];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(k.location,K);break;case 3:i.vertexAttrib3fv(k.location,K);break;case 4:i.vertexAttrib4fv(k.location,K);break;default:i.vertexAttrib1fv(k.location,K)}}}}v()}function T(){D();for(const F in n){const B=n[F];for(const W in B){const U=B[W];for(const H in U){const tt=U[H];for(const G in tt)h(tt[G].object),delete tt[G];delete U[H]}}delete n[F]}}function A(F){if(n[F.id]===void 0)return;const B=n[F.id];for(const W in B){const U=B[W];for(const H in U){const tt=U[H];for(const G in tt)h(tt[G].object),delete tt[G];delete U[H]}}delete n[F.id]}function x(F){for(const B in n){const W=n[B];for(const U in W){const H=W[U];if(H[F.id]===void 0)continue;const tt=H[F.id];for(const G in tt)h(tt[G].object),delete tt[G];delete H[F.id]}}}function b(F){for(const B in n){const W=n[B],U=F.isInstancedMesh===!0?F.id:0,H=W[U];if(H!==void 0){for(const tt in H){const G=H[tt];for(const Y in G)h(G[Y].object),delete G[Y];delete H[tt]}delete W[U],Object.keys(W).length===0&&delete n[B]}}}function D(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function b1(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function M1(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(x){return!(x!==vi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const b=x===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Hn&&x!==ri&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:T,samples:A}}function y1(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new ts,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||a&&!g)a?h(null):c();else{const v=a?0:n,w=v*4;let M=m.clippingState||null;l.value=M,M=h(p,f,w,d);for(let T=0;T!==w;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,p!==!0||g===null){const m=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,M=d;w!==_;++w,M+=4)r.copy(u[w]).applyMatrix4(v,o),r.normal.toArray(g,M),g[M+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}class $c extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new q0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zn(5,5,5),a=new Hi({name:"CubemapFromEquirect",uniforms:da(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:ta});a.uniforms.tEquirect.value=e;const r=new De(s,a),o=e.minFilter;return e.minFilter===Bi&&(e.minFilter=Un),new vc(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}const nu=256,S1=3,w1=20,hd=256,ud=16,E1=3,T1=new N,A1=new Ht;class mo{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vc(1,10,null),this._boxMesh=new De(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=T1}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(A1));const g=new vc(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nu,vf(t))}_fromTexture(t,e){t.mapping===oa||t.mapping===za?this._setSize(t.image.length===0?nu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=iu(t,!1,!1),n=Math.log2(t)-S1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=iu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===oa||t.mapping===za?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=su()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=R1(),this._integrationMaterial=C1());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/ud);for(let r=0;r<=n;r++){const o=mo.lodToRoughness(r,n);if(r>n-E1)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(hd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=P1());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(a,0,n)}}function iu(i,t,e){return new $c(i,{minFilter:Bi,generateMipmaps:t,type:wi,colorSpace:ro,depthBuffer:e})}function Qa(i,t,e){return new Hi({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Dn,blending:ta,depthTest:!1,depthWrite:!1})}function R1(){return Qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hd}u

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
	`)}function C1(){return Qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ud}},`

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
	`)}function P1(){return Qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w1}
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
	`)}function su(){return Qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function au(){return Qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function L1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?r(f):a(f)}function a(f){if(f&&f.isTexture){const d=f.mapping;if(d===Lo||d===Do)if(t.has(f)){const p=t.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const _=new $c(p.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===Lo||d===Do,_=d===oa||d===za;if(p||_){let g=e.get(f);const m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new mo(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{const v=f.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new mo(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===Lo?f.mapping=oa:d===Do&&(f.mapping=za),f}function l(f){let d=0;const p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function D1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&eo("WebGLRenderer: "+n+" extension not supported."),s}}}function I1(i,t,e,n){const s={},a=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],r.unregister(p);const _=a.get(p);_&&(t.remove(_),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),r.register(_,_.id,_),e.memory.geometries++),_}function h(p){const _=p.attributes;for(const g in _)t.update(_[g],i.ARRAY_BUFFER)}function u(p){const _=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const v=_!==null?_.array.length:g.array.length/3-1,w=g.count>=65535?z0:O0,M=new w(Math.ceil(v/3)*6,1),T=M.array;if(_!==null){const x=_.array;m=_.version;for(let b=0,D=0;b<v;b+=3){const R=x[b+0],F=x[b+1],B=x[b+2];T[D++]=R,T[D++]=F,T[D++]=F,T[D++]=B,T[D++]=B,T[D++]=R}}else{m=g.version;for(let x=0,b=0;x<v;x+=3){const D=x+0,R=x+1,F=x+2;T[b++]=D,T[b++]=R,T[b++]=R,T[b++]=F,T[b++]=F,T[b++]=D}}M.version=m;const A=a.get(p);A&&t.remove(A),a.set(p,M)}function f(p){const _=a.get(p);if(_){const g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return a.get(p)}function d(){for(const p in s){const _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function F1(i,t,e){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,f){i.drawElements(n,f,a,u*r),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,a,u*r,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,d);let _=0;for(let g=0;g<d;g++)_+=f[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function N1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:we("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U1(i,t,e){const n=new WeakMap,s=new Ke;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let R=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var d=R;f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let M=0;p===!0&&(M=1),_===!0&&(M=2),g===!0&&(M=3);let T=o.attributes.position.count*M,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const x=new Float32Array(T*A*4*u),b=new U0(x,T,A,u);b.type=ri,b.needsUpdate=!0;const D=M*4;for(let F=0;F<u;F++){const B=m[F],W=v[F],U=w[F],H=T*A*4*F;for(let tt=0;tt<B.count;tt++){const G=tt*D;p===!0&&(s.fromBufferAttribute(B,tt),x[H+G+0]=s.x,x[H+G+1]=s.y,x[H+G+2]=s.z,x[H+G+3]=0),_===!0&&(s.fromBufferAttribute(W,tt),x[H+G+4]=s.x,x[H+G+5]=s.y,x[H+G+6]=s.z,x[H+G+7]=0),g===!0&&(s.fromBufferAttribute(U,tt),x[H+G+8]=s.x,x[H+G+9]=s.y,x[H+G+10]=s.z,x[H+G+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:b,size:new _t(T,A)},n.set(o,f),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:a}}function k1(i,t,e,n,s){let a=new WeakMap;function r(c){const h=s.render.frame,u=c.geometry,f=t.get(c,u);if(a.get(f)!==h&&(t.update(f),a.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return f}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const B1={[g0]:"LINEAR_TONE_MAPPING",[_0]:"REINHARD_TONE_MAPPING",[x0]:"CINEON_TONE_MAPPING",[Pc]:"ACES_FILMIC_TONE_MAPPING",[b0]:"AGX_TONE_MAPPING",[M0]:"NEUTRAL_TONE_MAPPING",[v0]:"CUSTOM_TONE_MAPPING"};function O1(i,t,e,n,s,a){const r=new bi(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Be;h.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new fe([0,2,0,0,2,0],2));const u=new Pp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new De(h,u),d=new od(-1,1,1,-1,0,1);let p=null,_=null,g=!1,m,v=null,w=[],M=!1;this.setSize=function(T,A){r.setSize(T,A),o!==null&&o.setSize(T,A),l!==null&&l.setSize(T,A);for(let x=0;x<w.length;x++){const b=w[x];b.setSize&&b.setSize(T,A)}},this.setEffects=function(T){w=T,M=w.length>0&&w[0].isRenderPass===!0;const A=r.width,x=r.height;w.length>0&&o===null&&(o=new bi(A,x,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new bi(A,x,{type:wi,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&w.some(D=>D.needsDepthTexture===!0);b!==(r.depthTexture!==null)&&(b===!0&&c===null&&(c=new ca(A,x),a===!0&&(c.format=is,c.type=la)),r.dispose(),r.depthTexture=b?c:null,r.resolveDepthBuffer=b,r.storeMultisampledDepthBuffer=b);for(let D=0;D<w.length;D++){const R=w[D];R.setSize&&R.setSize(A,x),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,A){if(g||T.toneMapping===Oi&&w.length===0)return!1;if(v=A,A!==null){const x=A.width,b=A.height;(r.width!==x||r.height!==b)&&this.setSize(x,b)}return M===!1&&T.setRenderTarget(r),m=T.toneMapping,T.toneMapping=Oi,!0},this.hasRenderPass=function(){return M},this.end=function(T,A){T.toneMapping=m,g=!0;let x=r,b=o;for(let D=0;D<w.length;D++){const R=w[D];R.enabled!==!1&&(R.render(T,b,x,A),R.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,u.defines={},be.getTransfer(p)===Pe&&(u.defines.SRGB_TRANSFER="");const D=B1[_];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(v),T.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const dd=new Sn,fd=new ca(1,1),pd=new Y0(1),md=new U0,gd=new Ef,_d=new q0,ru=[],ou=[],lu=new Float32Array(16),cu=new Float32Array(9),hu=new Float32Array(4);function ga(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=ru[s];if(a===void 0&&(a=new Float32Array(s),ru[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ao(i,t){let e=ou[t];e===void 0&&(e=new Int32Array(t),ou[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function z1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function G1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function H1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function V1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function W1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(sn(e,n))return;hu.set(n),i.uniformMatrix2fv(this.addr,!1,hu),an(e,n)}}function X1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(sn(e,n))return;cu.set(n),i.uniformMatrix3fv(this.addr,!1,cu),an(e,n)}}function q1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(sn(e,n))return;lu.set(n),i.uniformMatrix4fv(this.addr,!1,lu),an(e,n)}}function Y1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Z1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function $1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function K1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function J1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Q1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function j1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function t_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function Ro(i){return i.version===0&&(i.compareFunction=L0,i.needsUpdate=!0),i}function e_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Ro(fd):a=dd,e.setTexture2D(t||a,s)}function n_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gd,s)}function i_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ro(pd):a=_d,e.setTextureCube(t||a,s)}function s_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||md,s)}function a_(i){switch(i){case 5126:return z1;case 35664:return G1;case 35665:return H1;case 35666:return V1;case 35674:return W1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return Z1;case 35668:case 35672:return $1;case 35669:case 35673:return K1;case 5125:return J1;case 36294:return Q1;case 36295:return j1;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}function r_(i,t){i.uniform1fv(this.addr,t)}function o_(i,t){const e=ga(t,this.size,2);i.uniform2fv(this.addr,e)}function l_(i,t){const e=ga(t,this.size,3);i.uniform3fv(this.addr,e)}function c_(i,t){const e=ga(t,this.size,4);i.uniform4fv(this.addr,e)}function h_(i,t){const e=ga(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function u_(i,t){const e=ga(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function d_(i,t){const e=ga(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function f_(i,t){i.uniform1iv(this.addr,t)}function p_(i,t){i.uniform2iv(this.addr,t)}function m_(i,t){i.uniform3iv(this.addr,t)}function g_(i,t){i.uniform4iv(this.addr,t)}function __(i,t){i.uniform1uiv(this.addr,t)}function x_(i,t){i.uniform2uiv(this.addr,t)}function v_(i,t){i.uniform3uiv(this.addr,t)}function b_(i,t){i.uniform4uiv(this.addr,t)}function M_(i,t,e){const n=this.cache,s=t.length,a=Ao(e,s);sn(n,a)||(i.uniform1iv(this.addr,a),an(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Ro(fd):r=dd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function y_(i,t,e){const n=this.cache,s=t.length,a=Ao(e,s);sn(n,a)||(i.uniform1iv(this.addr,a),an(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||gd,a[r])}function S_(i,t,e){const n=this.cache,s=t.length,a=Ao(e,s);sn(n,a)||(i.uniform1iv(this.addr,a),an(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ro(pd):r=_d;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||r,a[o])}function w_(i,t,e){const n=this.cache,s=t.length,a=Ao(e,s);sn(n,a)||(i.uniform1iv(this.addr,a),an(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||md,a[r])}function E_(i){switch(i){case 5126:return r_;case 35664:return o_;case 35665:return l_;case 35666:return c_;case 35674:return h_;case 35675:return u_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return __;case 36294:return x_;case 36295:return v_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return w_}}class T_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=a_(e.type)}}class A_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E_(e.type)}}class R_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const cl=/(\w+)(\])?(\[|\.)?/g;function uu(i,t){i.seq.push(t),i.map[t.id]=t}function C_(i,t,e){const n=i.name,s=n.length;for(cl.lastIndex=0;;){const a=cl.exec(n),r=cl.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){uu(e,c===void 0?new T_(o,i,t):new A_(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new R_(o),uu(e,u)),e=u}}}class no{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);C_(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function du(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const P_=37297;let L_=0;function D_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const fu=new se;function I_(i){be._getMatrix(fu,be.workingColorSpace,i);const t=`mat3( ${fu.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case oo:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+D_(i.getShaderSource(t),o)}else return a}function F_(i,t){const e=I_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const N_={[g0]:"Linear",[_0]:"Reinhard",[x0]:"Cineon",[Pc]:"ACESFilmic",[b0]:"AgX",[M0]:"Neutral",[v0]:"Custom"};function U_(i,t){const e=N_[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ir=new N;function k_(){be.getLuminanceCoefficients(Ir);const i=Ir.x.toFixed(4),t=Ir.y.toFixed(4),e=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function O_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function z_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Fa(i){return i!==""}function mu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(i){return i.replace(G_,H_)}function H_(i,t){const e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bc(e)}const V_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _u(i){return i.replace(V_,W_)}function W_(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function xu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const X_={[Na]:"SHADOWMAP_TYPE_PCF",[Da]:"SHADOWMAP_TYPE_VSM"};function q_(i){return X_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Y_={[za]:"ENVMAP_MODE_REFRACTION"};function Z_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Y_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const $_={[m0]:"ENVMAP_BLENDING_MULTIPLY",[nf]:"ENVMAP_BLENDING_MIX",[sf]:"ENVMAP_BLENDING_ADD"};function K_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$_[i.combine]||"ENVMAP_BLENDING_NONE"}function J_(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=q_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Z_(e),u=K_(e),f=B_(e),d=O_(a),p=s.createProgram();let _,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Fa).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Fa).join(`
`),g.length>0&&(g+=`
`)):(_=[xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),g=[xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?he.tonemapping_pars_fragment:"",e.toneMapping!==Oi?U_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,F_("linearToOutputTexel",e.outputColorSpace),k_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fa).join(`
`)),r=bc(r),r=mu(r,e),r=gu(r,e),o=bc(o),o=mu(o,e),o=gu(o,e),r=_u(r),o=_u(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=m+_+r,w=m+g+o,M=du(s,s.VERTEX_SHADER,v),T=du(s,s.FRAGMENT_SHADER,w);s.attachShader(p,M),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(R){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(M)||"",W=s.getShaderInfoLog(T)||"",U=F.trim(),H=B.trim(),tt=W.trim();let G=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,T);else{const k=pu(s,M,"vertex"),et=pu(s,T,"fragment");we("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+k+`
`+et)}else U!==""?Kt("WebGLProgram: Program Info Log:",U):(H===""||tt==="")&&(Y=!1);Y&&(R.diagnostics={runnable:G,programLog:U,vertexShader:{log:H,prefix:_},fragmentShader:{log:tt,prefix:g}})}s.deleteShader(M),s.deleteShader(T),x=new no(s,p),b=z_(s,p)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,P_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}let Q_=0;class j_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new tx(t),e.set(t,n)),n}}class tx{constructor(t){this.id=Q_++,this.code=t,this.usedTimes=0}}function ex(i){return i===ys||i===so||i===ao}function nx(i,t,e,n,s,a){const r=new k0,o=new j_,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,D,R,F,B){const W=R.fog,U=F.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,tt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||H,tt),Y=f[x.type];let k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&Kt("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));const et=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,K=et!==void 0?et.length:0;let rt=0;U.morphAttributes.position!==void 0&&(rt=1),U.morphAttributes.normal!==void 0&&(rt=2),U.morphAttributes.color!==void 0&&(rt=3);let Ft,it,xt,Dt;if(Y){const At=gi[Y];Ft=At.vertexShader,it=At.fragmentShader}else{Ft=x.vertexShader,it=x.fragmentShader;const At=o.getVertexShaderStage(x),le=o.getFragmentShaderStage(x);o.update(x,At,le),xt=At.id,Dt=le.id}const Tt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),It=F.isInstancedMesh===!0,me=F.isBatchedMesh===!0,Pt=!!x.map,kt=!!x.matcap,Jt=!!G,st=Jt&&G.isPMREMTexture===!0,pt=!!x.aoMap,ft=!!x.lightMap,bt=!!x.bumpMap&&x.wireframe===!1,dt=!!x.normalMap,Xt=!!x.displacementMap,Nt=!!x.emissiveMap,ae=!!x.metalnessMap,re=!!x.roughnessMap,pe=x.anisotropy>0,z=x.clearcoat>0,We=x.diffuseRoughness>0,oe=x.dispersion>0,Re=x.retroreflectivity>0,yt=x.iridescence>0,ze=x.sheen>0,Wt=x.transmission>0,Zt=pe&&!!x.anisotropyMap,I=z&&!!x.clearcoatMap,y=z&&!!x.clearcoatNormalMap,Z=z&&!!x.clearcoatRoughnessMap,ht=We&&!!x.diffuseRoughnessMap,at=yt&&!!x.iridescenceMap,gt=yt&&!!x.iridescenceThicknessMap,vt=ze&&!!x.sheenColorMap,C=ze&&!!x.sheenRoughnessMap,P=!!x.specularMap,Q=!!x.specularColorMap,L=!!x.specularIntensityMap,$=Wt&&!!x.transmissionMap,X=Wt&&!!x.thicknessMap,ct=!!x.gradientMap,ot=!!x.alphaMap,lt=x.alphaTest>0,Ut=!!x.alphaHash,$t=!!x.extensions;let ut=Oi;x.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(ut=i.toneMapping);const Yt=st?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ee={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:Ft,fragmentShader:it,defines:x.defines,customVertexShaderID:xt,customFragmentShaderID:Dt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:me,batchingColor:me&&F._colorsTexture!==null,instancing:It,instancingColor:It&&F.instanceColor!==null,instancingMorph:It&&F.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pt,matcap:kt,envMap:Jt,envMapMode:Jt&&G.mapping,envMapPMREM:st,envMapMaxLod:st?Yt.length-1:null,envMapSize:st?Yt[0].width:null,aoMap:pt,lightMap:ft,bumpMap:bt,normalMap:dt,displacementMap:Xt,emissiveMap:Nt,normalMapObjectSpace:dt&&x.normalMapType===of,normalMapTangentSpace:dt&&x.normalMapType===dc,packedNormalMap:dt&&x.normalMapType===dc&&ex(x.normalMap.format),metalnessMap:ae,roughnessMap:re,anisotropy:pe,anisotropyMap:Zt,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:y,clearcoatRoughnessMap:Z,diffuseRoughness:We,diffuseRoughnessMap:ht,dispersion:oe,retroreflection:Re,iridescence:yt,iridescenceMap:at,iridescenceThicknessMap:gt,sheen:ze,sheenColorMap:vt,sheenRoughnessMap:C,specularMap:P,specularColorMap:Q,specularIntensityMap:L,transmission:Wt,transmissionMap:$,thicknessMap:X,gradientMap:ct,opaque:x.transparent===!1&&x.blending===ea&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:lt,alphaHash:Ut,combine:x.combine,mapUv:Pt&&d(x.map.channel),aoMapUv:pt&&d(x.aoMap.channel),lightMapUv:ft&&d(x.lightMap.channel),bumpMapUv:bt&&d(x.bumpMap.channel),normalMapUv:dt&&d(x.normalMap.channel),displacementMapUv:Xt&&d(x.displacementMap.channel),emissiveMapUv:Nt&&d(x.emissiveMap.channel),metalnessMapUv:ae&&d(x.metalnessMap.channel),roughnessMapUv:re&&d(x.roughnessMap.channel),anisotropyMapUv:Zt&&d(x.anisotropyMap.channel),clearcoatMapUv:I&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:at&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:C&&d(x.sheenRoughnessMap.channel),specularMapUv:P&&d(x.specularMap.channel),specularColorMapUv:Q&&d(x.specularColorMap.channel),specularIntensityMapUv:L&&d(x.specularIntensityMap.channel),transmissionMapUv:$&&d(x.transmissionMap.channel),thicknessMapUv:X&&d(x.thicknessMap.channel),alphaMapUv:ot&&d(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(dt||pe),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(Pt||ot),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&dt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:rt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:B.filter(At=>At.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Pt&&x.map.isVideoTexture===!0&&be.getTransfer(x.map.colorSpace)===Pe,decodeVideoTextureEmissive:Nt&&x.emissiveMap.isVideoTexture===!0&&be.getTransfer(x.emissiveMap.colorSpace)===Pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===mn,flipSided:x.side===Dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function _(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const D in x.defines)b.push(D),b.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function v(x){const b=f[x.type];let D;if(b){const R=gi[b];D=Ap.clone(R.uniforms)}else D=x.uniforms;return D}function w(x,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new J_(i,b,x,s),c.push(D),h.set(b,D)),D}function M(x){if(--x.usedTimes===0){const b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:A}}function ix(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function sx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bu(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,_,g,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:r(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=r(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=g,v.group=m),t++,v}function l(f,d,p,_,g,m,v){v.reversedDepth===!0&&(g=-g);const w=o(f,d,p,_,g,m);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(f,d,p,_,g,m){const v=o(f,d,p,_,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||sx),n.length>1&&n.sort(d||vu),s.length>1&&s.sort(d||vu)}function u(){for(let f=t,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:u,sort:h}}function ax(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new bu,i.set(n,[r])):s>=a.length?(r=new bu,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function rx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Ht};break;case"SpotLight":e={position:new N,direction:new N,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function ox(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let lx=0;function cx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hx(i){const t=new rx,e=ox(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const s=new N,a=new Me,r=new Me;function o(c){let h=0,u=0,f=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let d=0,p=0,_=0,g=0,m=0,v=0,w=0,M=0,T=0,A=0,x=0,b=0,D=0,R=0;c.sort(cx);for(let B=0,W=c.length;B<W;B++){const U=c[B],H=U.color,tt=U.intensity,G=U.distance;let Y=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ys?Y=U.shadow.map.texture:Y=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=H.r*tt,u+=H.g*tt,f+=H.b*tt;else if(U.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(U.sh.coefficients[k],tt);R++}else if(U.isSunLight){const k=t.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const et=U.shadow,K=e.get(U);K.shadowIntensity=et.intensity,K.shadowBias=et.bias,K.shadowNormalBias=et.normalBias,K.shadowRadius=et.radius,K.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=Y;const rt=et.getViewportCount();for(let Ft=0;Ft<rt;Ft++)n.sunShadowMatrix[_+Ft]=et.getMatrix(Ft),n.sunShadowCascade[_+Ft]=et._cascadeData[Ft];_+=rt,p++}n.sun[d]=k,d++}else if(U.isDirectionalLight){const k=t.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const et=U.shadow,K=e.get(U);K.shadowIntensity=et.intensity,K.shadowBias=et.bias,K.shadowNormalBias=et.normalBias,K.shadowRadius=et.radius,K.shadowMapSize=et.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=Y,n.directionalShadowMatrix[g]=U.shadow.matrix,T++}n.directional[g]=k,g++}else if(U.isSpotLight){const k=t.get(U);k.position.setFromMatrixPosition(U.matrixWorld),k.color.copy(H).multiplyScalar(tt),k.distance=G,k.coneCos=Math.cos(U.angle),k.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),k.decay=U.decay,n.spot[v]=k;const et=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,et.updateMatrices(U),U.castShadow&&D++),n.spotLightMatrix[v]=et.matrix,U.castShadow){const K=e.get(U);K.shadowIntensity=et.intensity,K.shadowBias=et.bias,K.shadowNormalBias=et.normalBias,K.shadowRadius=et.radius,K.shadowMapSize=et.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=Y,x++}v++}else if(U.isRectAreaLight){const k=t.get(U);k.color.copy(H).multiplyScalar(tt),k.halfWidth.set(U.width*.5,0,0),k.halfHeight.set(0,U.height*.5,0),n.rectArea[w]=k,w++}else if(U.isPointLight){const k=t.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),k.distance=U.distance,k.decay=U.decay,U.castShadow){const et=U.shadow,K=e.get(U);K.shadowIntensity=et.intensity,K.shadowBias=et.bias,K.shadowNormalBias=et.normalBias,K.shadowRadius=et.radius,K.shadowMapSize=et.mapSize,K.shadowCameraNear=et.camera.near,K.shadowCameraFar=et.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=U.shadow.matrix,A++}n.point[m]=k,m++}else if(U.isHemisphereLight){const k=t.get(U);k.skyColor.copy(U.color).multiplyScalar(tt),k.groundColor.copy(U.groundColor).multiplyScalar(tt),n.hemi[M]=k,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const F=n.hash;(F.sunLength!==d||F.directionalLength!==g||F.pointLength!==m||F.spotLength!==v||F.rectAreaLength!==w||F.hemiLength!==M||F.numSunShadows!==p||F.numDirectionalShadows!==T||F.numPointShadows!==A||F.numSpotShadows!==x||F.numSpotMaps!==b||F.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=w,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=R,F.sunLength=d,F.directionalLength=g,F.pointLength=m,F.spotLength=v,F.rectAreaLength=w,F.hemiLength=M,F.numSunShadows=p,F.numDirectionalShadows=T,F.numPointShadows=A,F.numSpotShadows=x,F.numSpotMaps=b,F.numLightProbes=R,n.version=lx++)}function l(c,h){let u=0,f=0,d=0,p=0,_=0,g=0;const m=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){const M=c[v];if(M.isSunLight){const T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),u++}else if(M.isDirectionalLight){const T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(M.isSpotLight){const T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const T=n.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),r.identity(),a.copy(M.matrixWorld),a.premultiply(m),r.extractRotation(a),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),_++}else if(M.isPointLight){const T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const T=n.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Mu(i){const t=new hx(i),e=[],n=[],s=[];function a(u){h.camera=u,e.length=0,n.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function ux(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Mu(i),t.set(s,[o])):a>=r.length?(o=new Mu(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fx=`uniform sampler2D shadow_pass;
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
}`,px=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],mx=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],yu=new Me,Ca=new N,hl=new N;function gx(i,t,e){let n=new Wa;const s=new _t,a=new _t,r=new Ke,o=new Lp,l=new Dp,c={},h=e.maxTextureSize,u={[li]:Dn,[Dn]:li,[mn]:mn},f=new Hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:dx,fragmentShader:fx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Be;p.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new De(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Na;let m=this.type;this.render=function(A,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===kd&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Na);const D=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ta),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const W=m!==this.type;W&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(H=>H.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,H=A.length;U<H;U++){const tt=A[U],G=tt.shadow;if(G===void 0){Kt("WebGLShadowMap:",tt,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const Y=G.getFrameExtents();s.multiply(Y),a.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/Y.x),s.x=a.x*Y.x,G.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/Y.y),s.y=a.y*Y.y,G.mapSize.y=a.y));const k=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=k,G.map===null||W===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Da){if(tt.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new bi(s.x,s.y,{format:ys,type:wi,minFilter:Un,magFilter:Un,generateMipmaps:!1}),G.map.texture.name=tt.name+".shadowMap",G.map.depthTexture=new ca(s.x,s.y,ri),G.map.depthTexture.name=tt.name+".shadowMapDepth",G.map.depthTexture.format=as,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn}else tt.isPointLight?(G.map=new $c(s.x),G.map.depthTexture=new Y0(s.x,Si)):(G.map=new bi(s.x,s.y),G.map.depthTexture=new ca(s.x,s.y,Si)),G.map.depthTexture.name=tt.name+".shadowMap",G.map.depthTexture.format=as,this.type===Na?(G.map.depthTexture.compareFunction=k?P0:C0,G.map.depthTexture.minFilter=Un,G.map.depthTexture.magFilter=Un):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const et=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();tt.isPointLight!==!0&&G.updateMatrices(tt,b);const K=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let rt=0;rt<et;rt++){const Ft=G.getCamera(rt);if(tt.isPointLight){const it=G.camera,xt=G.matrix,Dt=tt.distance||it.far;Dt!==it.far&&(it.far=Dt,it.updateProjectionMatrix()),Ca.setFromMatrixPosition(tt.matrixWorld),it.position.copy(Ca),hl.copy(it.position),hl.add(px[rt]),it.up.copy(mx[rt]),it.lookAt(hl),it.updateMatrixWorld(),xt.makeTranslation(-Ca.x,-Ca.y,-Ca.z),yu.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),G._frustum.setFromProjectionMatrix(yu,it.coordinateSystem,it.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,rt),i.clear();else{rt===0&&(i.setRenderTarget(G.map),i.clear());const it=G.getViewport(rt);r.set(a.x*it.x,a.y*it.y,a.x*it.z,a.y*it.w),B.viewport(r)}n=G.getFrustum(rt),M(x,b,Ft,tt,K,this.type)}G.isPointLightShadow!==!0&&this.type===Da&&v(G,b),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(D,R,F)};function v(A,x){const b=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new bi(s.x,s.y,{format:ys,type:wi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(x,null,b,f,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(x,null,b,d,_,null)}function w(A,x,b,D){let R=null;const F=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)R=F;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const B=R.uuid,W=x.uuid;let U=c[B];U===void 0&&(U={},c[B]=U);let H=U[W];H===void 0&&(H=R.clone(),U[W]=H,x.addEventListener("dispose",T)),R=H}if(R.visible=x.visible,R.wireframe=x.wireframe,D===Da?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const B=i.properties.get(R);B.light=b}return R}function M(A,x,b,D,R,F){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&F===Da)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);const U=t.update(A),H=A.material;if(Array.isArray(H)){const tt=U.groups;for(let G=0,Y=tt.length;G<Y;G++){const k=tt[G],et=H[k.materialIndex];if(et&&et.visible){const K=w(A,et,D,F);A.onBeforeShadow(i,A,x,b,U,K,k),i.renderBufferDirect(b,null,U,K,A,k),A.onAfterShadow(i,A,x,b,U,K,k)}}}else if(H.visible){const tt=w(A,H,D,F);A.onBeforeShadow(i,A,x,b,U,tt,null),i.renderBufferDirect(b,null,U,tt,A,null),A.onAfterShadow(i,A,x,b,U,tt,null)}}const W=A.children;for(let U=0,H=W.length;U<H;U++)M(W[U],x,b,D,R,F)}function T(A){A.target.removeEventListener("dispose",T);for(const b in c){const D=c[b],R=A.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function _x(i,t){function e(){let L=!1;const $=new Ke;let X=null;const ct=new Ke(0,0,0,0);return{setMask:function(ot){X!==ot&&!L&&(i.colorMask(ot,ot,ot,ot),X=ot)},setLocked:function(ot){L=ot},setClear:function(ot,lt,Ut,$t,ut){ut===!0&&(ot*=$t,lt*=$t,Ut*=$t),$.set(ot,lt,Ut,$t),ct.equals($)===!1&&(i.clearColor(ot,lt,Ut,$t),ct.copy($))},reset:function(){L=!1,X=null,ct.set(-1,0,0,0)}}}function n(){let L=!1,$=!1,X=null,ct=null,ot=null;return{setReversed:function(lt){if($!==lt){const Ut=t.get("EXT_clip_control");lt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),$=lt;const $t=ot;ot=null,this.setClear($t)}},getReversed:function(){return $},setTest:function(lt){lt?mt(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(lt){X!==lt&&!L&&(i.depthMask(lt),X=lt)},setFunc:function(lt){if($&&(lt=_f[lt]),ct!==lt){switch(lt){case Rl:i.depthFunc(i.NEVER);break;case Cl:i.depthFunc(i.ALWAYS);break;case Pl:i.depthFunc(i.LESS);break;case Oa:i.depthFunc(i.LEQUAL);break;case Ll:i.depthFunc(i.EQUAL);break;case Dl:i.depthFunc(i.GEQUAL);break;case Il:i.depthFunc(i.GREATER);break;case Fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=lt}},setLocked:function(lt){L=lt},setClear:function(lt){ot!==lt&&(ot=lt,$&&(lt=1-lt),i.clearDepth(lt))},reset:function(){L=!1,X=null,ct=null,ot=null,$=!1}}}function s(){let L=!1,$=null,X=null,ct=null,ot=null,lt=null,Ut=null,$t=null,ut=null;return{setTest:function(Yt){L||(Yt?mt(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(Yt){$!==Yt&&!L&&(i.stencilMask(Yt),$=Yt)},setFunc:function(Yt,ee,At){(X!==Yt||ct!==ee||ot!==At)&&(i.stencilFunc(Yt,ee,At),X=Yt,ct=ee,ot=At)},setOp:function(Yt,ee,At){(lt!==Yt||Ut!==ee||$t!==At)&&(i.stencilOp(Yt,ee,At),lt=Yt,Ut=ee,$t=At)},setLocked:function(Yt){L=Yt},setClear:function(Yt){ut!==Yt&&(i.clearStencil(Yt),ut=Yt)},reset:function(){L=!1,$=null,X=null,ct=null,ot=null,lt=null,Ut=null,$t=null,ut=null}}}const a=new e,r=new n,o=new s;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],_=null,g=!1,m=null,v=null,w=null,M=null,T=null,A=null,x=null,b=new Ht(0,0,0),D=0,R=!1,F=null,B=null,W=null,U=null,H=null;const tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Y=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=Y>=1):k.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=Y>=2);let et=null,K={};const rt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),it=new Ke().fromArray(rt),xt=new Ke().fromArray(Ft);function Dt(L,$,X,ct){const ot=new Uint8Array(4),lt=i.createTexture();i.bindTexture(L,lt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<X;Ut++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D($+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return lt}const Tt={};Tt[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),r.setFunc(Oa),bt(!1),dt(dh),mt(i.CULL_FACE),pt(ta);function mt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function It(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function me(L,$){return f[L]!==$?(i.bindFramebuffer(L,$),f[L]=$,L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=$),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Pt(L,$){let X=p,ct=!1;if(L){X=d.get($),X===void 0&&(X=[],d.set($,X));const ot=L.textures;if(X.length!==ot.length||X[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Ut=ot.length;lt<Ut;lt++)X[lt]=i.COLOR_ATTACHMENT0+lt;X.length=ot.length,ct=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,ct=!0);ct&&i.drawBuffers(X)}function kt(L){return _!==L?(i.useProgram(L),_=L,!0):!1}const Jt={[Ks]:i.FUNC_ADD,[Od]:i.FUNC_SUBTRACT,[zd]:i.FUNC_REVERSE_SUBTRACT};Jt[Gd]=i.MIN,Jt[Hd]=i.MAX;const st={[Vd]:i.ZERO,[Wd]:i.ONE,[Xd]:i.SRC_COLOR,[f0]:i.SRC_ALPHA,[Jd]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[Yd]:i.DST_ALPHA,[qd]:i.ONE_MINUS_SRC_COLOR,[p0]:i.ONE_MINUS_SRC_ALPHA,[Kd]:i.ONE_MINUS_DST_COLOR,[Zd]:i.ONE_MINUS_DST_ALPHA,[Qd]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[tf]:i.CONSTANT_ALPHA,[ef]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(L,$,X,ct,ot,lt,Ut,$t,ut,Yt){if(L===ta){g===!0&&(It(i.BLEND),g=!1);return}if(g===!1&&(mt(i.BLEND),g=!0),L!==Bd){if(L!==m||Yt!==R){if((v!==Ks||T!==Ks)&&(i.blendEquation(i.FUNC_ADD),v=Ks,T=Ks),Yt)switch(L){case ea:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:we("WebGLState: Invalid blending: ",L);break}else switch(L){case ea:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fh:we("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:we("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:we("WebGLState: Invalid blending: ",L);break}w=null,M=null,A=null,x=null,b.set(0,0,0),D=0,m=L,R=Yt}return}ot=ot||$,lt=lt||X,Ut=Ut||ct,($!==v||ot!==T)&&(i.blendEquationSeparate(Jt[$],Jt[ot]),v=$,T=ot),(X!==w||ct!==M||lt!==A||Ut!==x)&&(i.blendFuncSeparate(st[X],st[ct],st[lt],st[Ut]),w=X,M=ct,A=lt,x=Ut),($t.equals(b)===!1||ut!==D)&&(i.blendColor($t.r,$t.g,$t.b,ut),b.copy($t),D=ut),m=L,R=!1}function ft(L,$){L.side===mn?It(i.CULL_FACE):mt(i.CULL_FACE);let X=L.side===Dn;$&&(X=!X),bt(X),L.blending===ea&&L.transparent===!1?pt(ta):pt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),a.setMask(L.colorWrite);const ct=L.stencilWrite;o.setTest(ct),ct&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Nt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(L){F!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),F=L)}function dt(L){L!==Nd?(mt(i.CULL_FACE),L!==B&&(L===dh?i.cullFace(i.BACK):L===Ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),B=L}function Xt(L){L!==W&&(G&&i.lineWidth(L),W=L)}function Nt(L,$,X){L?(mt(i.POLYGON_OFFSET_FILL),(U!==$||H!==X)&&(U=$,H=X,r.getReversed()&&($=-$,X=-X),i.polygonOffset($,X))):It(i.POLYGON_OFFSET_FILL)}function ae(L){L?mt(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function re(L){L===void 0&&(L=i.TEXTURE0+tt-1),et!==L&&(i.activeTexture(L),et=L)}function pe(L,$,X){X===void 0&&(et===null?X=i.TEXTURE0+tt-1:X=et);let ct=K[X];ct===void 0&&(ct={type:void 0,texture:void 0},K[X]=ct),(ct.type!==L||ct.texture!==$)&&(et!==X&&(i.activeTexture(X),et=X),i.bindTexture(L,$||Tt[L]),ct.type=L,ct.texture=$)}function z(){const L=K[et];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function We(){try{i.compressedTexImage2D(...arguments)}catch(L){we("WebGLState:",L)}}function oe(){try{i.compressedTexImage3D(...arguments)}catch(L){we("WebGLState:",L)}}function Re(){try{i.texSubImage2D(...arguments)}catch(L){we("WebGLState:",L)}}function yt(){try{i.texSubImage3D(...arguments)}catch(L){we("WebGLState:",L)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(L){we("WebGLState:",L)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){we("WebGLState:",L)}}function Zt(){try{i.texStorage2D(...arguments)}catch(L){we("WebGLState:",L)}}function I(){try{i.texStorage3D(...arguments)}catch(L){we("WebGLState:",L)}}function y(){try{i.texImage2D(...arguments)}catch(L){we("WebGLState:",L)}}function Z(){try{i.texImage3D(...arguments)}catch(L){we("WebGLState:",L)}}function ht(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function at(L,$){u[L]!==$&&(i.pixelStorei(L,$),u[L]=$)}function gt(L){it.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),it.copy(L))}function vt(L){xt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),xt.copy(L))}function C(L,$){let X=c.get($);X===void 0&&(X=new WeakMap,c.set($,X));let ct=X.get(L);ct===void 0&&(ct=i.getUniformBlockIndex($,L.name),i.uniformBlockBinding($,ct,ct),X.set(L,ct))}function P(L,$,X){const ot=c.get($).get(L);l[ot]!==X&&(i.bindBufferBase(i.UNIFORM_BUFFER,ot,X),l[ot]=X)}function Q(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},et=null,K={},f={},l={},d=new WeakMap,p=[],_=null,g=!1,m=null,v=null,w=null,M=null,T=null,A=null,x=null,b=new Ht(0,0,0),D=0,R=!1,F=null,B=null,W=null,U=null,H=null,it.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:mt,disable:It,bindFramebuffer:me,drawBuffers:Pt,useProgram:kt,setBlending:pt,setMaterial:ft,setFlipSided:bt,setCullFace:dt,setLineWidth:Xt,setPolygonOffset:Nt,setScissorTest:ae,activeTexture:re,bindTexture:pe,unbindTexture:z,compressedTexImage2D:We,compressedTexImage3D:oe,texImage2D:y,texImage3D:Z,pixelStorei:at,getParameter:ht,updateUBOMapping:C,uniformBlockBinding:P,texStorage2D:Zt,texStorage3D:I,texSubImage2D:Re,texSubImage3D:yt,compressedTexSubImage2D:ze,compressedTexSubImage3D:Wt,scissor:gt,viewport:vt,reset:Q}}function xx(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,y){return g?new OffscreenCanvas(I,y):lo("canvas")}function v(I,y,Z){let ht=1;const at=Zt(I);if((at.width>Z||at.height>Z)&&(ht=Z/Math.max(at.width,at.height)),ht<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const gt=Math.floor(ht*at.width),vt=Math.floor(ht*at.height);f===void 0&&(f=m(gt,vt));const C=y?m(gt,vt):f;return C.width=gt,C.height=vt,C.getContext("2d").drawImage(I,0,0,gt,vt),Kt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+gt+"x"+vt+")."),C}else return"data"in I&&Kt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),I;return I}function w(I){return I.generateMipmaps}function M(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(I,y,Z,ht,at,gt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let vt;ht&&(vt=t.get("EXT_texture_norm16"),vt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let C=y;if(y===i.RED&&(Z===i.FLOAT&&(C=i.R32F),Z===i.HALF_FLOAT&&(C=i.R16F),Z===i.UNSIGNED_BYTE&&(C=i.R8),Z===i.UNSIGNED_SHORT&&vt&&(C=vt.R16_EXT),Z===i.SHORT&&vt&&(C=vt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(C=i.R8UI),Z===i.UNSIGNED_SHORT&&(C=i.R16UI),Z===i.UNSIGNED_INT&&(C=i.R32UI),Z===i.BYTE&&(C=i.R8I),Z===i.SHORT&&(C=i.R16I),Z===i.INT&&(C=i.R32I)),y===i.RG&&(Z===i.FLOAT&&(C=i.RG32F),Z===i.HALF_FLOAT&&(C=i.RG16F),Z===i.UNSIGNED_BYTE&&(C=i.RG8),Z===i.UNSIGNED_SHORT&&vt&&(C=vt.RG16_EXT),Z===i.SHORT&&vt&&(C=vt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(C=i.RG8UI),Z===i.UNSIGNED_SHORT&&(C=i.RG16UI),Z===i.UNSIGNED_INT&&(C=i.RG32UI),Z===i.BYTE&&(C=i.RG8I),Z===i.SHORT&&(C=i.RG16I),Z===i.INT&&(C=i.RG32I)),y===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(C=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(C=i.RGB16UI),Z===i.UNSIGNED_INT&&(C=i.RGB32UI),Z===i.BYTE&&(C=i.RGB8I),Z===i.SHORT&&(C=i.RGB16I),Z===i.INT&&(C=i.RGB32I)),y===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(C=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(C=i.RGBA16UI),Z===i.UNSIGNED_INT&&(C=i.RGBA32UI),Z===i.BYTE&&(C=i.RGBA8I),Z===i.SHORT&&(C=i.RGBA16I),Z===i.INT&&(C=i.RGBA32I)),y===i.RGB&&(Z===i.UNSIGNED_SHORT&&vt&&(C=vt.RGB16_EXT),Z===i.SHORT&&vt&&(C=vt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(C=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(C=i.R11F_G11F_B10F)),y===i.RGBA){const P=gt?oo:be.getTransfer(at);Z===i.FLOAT&&(C=i.RGBA32F),Z===i.HALF_FLOAT&&(C=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(C=P===Pe?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&vt&&(C=vt.RGBA16_EXT),Z===i.SHORT&&vt&&(C=vt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(C=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(C=i.RGB5_A1)}return(C===i.R16F||C===i.R32F||C===i.RG16F||C===i.RG32F||C===i.RGBA16F||C===i.RGBA32F)&&t.get("EXT_color_buffer_float"),C}function x(I,y){let Z;return I?y===null||y===Si||y===la?Z=i.DEPTH24_STENCIL8:y===ri?Z=i.DEPTH32F_STENCIL8:y===Ha&&(Z=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Si||y===la?Z=i.DEPTH_COMPONENT24:y===ri?Z=i.DEPTH_COMPONENT32F:y===Ha&&(Z=i.DEPTH_COMPONENT16),Z}function b(I,y){return w(I)===!0||I.isFramebufferTexture&&I.minFilter!==gn&&I.minFilter!==Un?Math.log2(Math.max(y.width,y.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?y.mipmaps.length:1}function D(I){const y=new WeakRef(I);n.get(I).__ref=y,p.add(y),_.register(I,y,y)}function R(I){const y=n.get(I).__ref;y!==void 0&&(p.delete(y),_.unregister(y))}function F(I){W(I.target)}function B(I){U(I.target)}function W(I){I.removeEventListener("dispose",F),R(I),tt(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function U(I){I.removeEventListener("dispose",B),R(I),Y(I)}function H(){for(const I of p){const y=I.deref();y!==void 0&&(y.isRenderTarget===!0?U(y):W(y))}p.clear(),u.clear()}function tt(I){const y=n.get(I);if(y.__webglInit===void 0)return;const Z=I.source,ht=d.get(Z);if(ht){const at=ht[y.__cacheKey];at.usedTimes--,at.usedTimes===0&&G(I),Object.keys(ht).length===0&&d.delete(Z)}n.remove(I)}function G(I){const y=n.get(I);i.deleteTexture(y.__webglTexture);const Z=I.source,ht=d.get(Z);delete ht[y.__cacheKey],r.memory.textures--}function Y(I){const y=n.get(I);y.__depthDisposeCallback&&y.__depthDisposeCallback();const Z=I.depthTexture;if(Z&&Z.renderTarget===I&&W(Z),I.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(y.__webglFramebuffer[at]))for(let gt=0;gt<y.__webglFramebuffer[at].length;gt++)i.deleteFramebuffer(y.__webglFramebuffer[at][gt]);else i.deleteFramebuffer(y.__webglFramebuffer[at]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[at])}else{if(Array.isArray(y.__webglFramebuffer))for(let at=0;at<y.__webglFramebuffer.length;at++)i.deleteFramebuffer(y.__webglFramebuffer[at]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let at=0;at<y.__webglColorRenderbuffer.length;at++)y.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[at]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const ht=I.textures;for(let at=0,gt=ht.length;at<gt;at++){const vt=n.get(ht[at]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),r.memory.textures--),n.remove(ht[at])}n.remove(I)}let k=0;function et(){k=0}function K(){return k}function rt(I){k=I}function Ft(){const I=k;return I>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,I}function it(I){const y=[];return y.push(I.wrapS),y.push(I.wrapT),y.push(I.wrapR||0),y.push(I.magFilter),y.push(I.minFilter),y.push(I.anisotropy),y.push(I.internalFormat),y.push(I.format),y.push(I.type),y.push(I.generateMipmaps),y.push(I.mipmapsAutoUpdate),y.push(I.premultiplyAlpha),y.push(I.flipY),y.push(I.unpackAlignment),y.push(I.colorSpace),y.join()}function xt(I,y){const Z=n.get(I);if(I.isVideoTexture&&ze(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){const ht=I.image;if(ht===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(Z,I,y);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+y)}function Dt(I,y){const Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){ft(Z,I,y);return}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+y)}function Tt(I,y){const Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){ft(Z,I,y);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+y)}function mt(I,y){const Z=n.get(I);if(I.version>0&&Z.__version!==I.version){bt(Z,I,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+y)}const It={[Ga]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[Nl]:i.MIRRORED_REPEAT},me={[gn]:i.NEAREST,[af]:i.NEAREST_MIPMAP_NEAREST,[nr]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Io]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},Pt={[cf]:i.NEVER,[L0]:i.ALWAYS,[hf]:i.LESS,[C0]:i.LEQUAL,[uf]:i.EQUAL,[P0]:i.GEQUAL,[df]:i.GREATER,[ff]:i.NOTEQUAL};function kt(I,y){if(y.type===ri&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Un||y.magFilter===Io||y.magFilter===nr||y.magFilter===Bi||y.minFilter===Un||y.minFilter===Io||y.minFilter===nr||y.minFilter===Bi)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,It[y.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,It[y.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,It[y.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,me[y.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,me[y.minFilter]),y.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Pt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===gn||y.minFilter!==nr&&y.minFilter!==Bi||y.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Jt(I,y){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,y.addEventListener("dispose",F),D(y));const ht=y.source;let at=d.get(ht);at===void 0&&(at={},d.set(ht,at));const gt=it(y);if(gt!==I.__cacheKey){at[gt]===void 0&&(at[gt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),at[gt].usedTimes++;const vt=at[I.__cacheKey];vt!==void 0&&(at[I.__cacheKey].usedTimes--,vt.usedTimes===0&&G(y)),I.__cacheKey=gt,I.__webglTexture=at[gt].texture}return Z}function st(I,y,Z){return Math.floor(Math.floor(I/Z)/y)}function pt(I,y,Z,ht){const gt=I.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,Z,ht,y.data);else{gt.sort((L,$)=>L.start-$.start);let vt=0;for(let L=1;L<gt.length;L++){const $=gt[vt],X=gt[L],ct=$.start+$.count,ot=st(X.start,y.width,4),lt=st($.start,y.width,4);X.start<=ct+1&&ot===lt&&st(X.start+X.count-1,y.width,4)===ot?$.count=Math.max($.count,X.start+X.count-$.start):(++vt,gt[vt]=X)}gt.length=vt+1;const C=e.getParameter(i.UNPACK_ROW_LENGTH),P=e.getParameter(i.UNPACK_SKIP_PIXELS),Q=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let L=0,$=gt.length;L<$;L++){const X=gt[L],ct=Math.floor(X.start/4),ot=Math.ceil(X.count/4),lt=ct%y.width,Ut=Math.floor(ct/y.width),$t=ot,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,lt,Ut,$t,ut,Z,ht,y.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,C),e.pixelStorei(i.UNPACK_SKIP_PIXELS,P),e.pixelStorei(i.UNPACK_SKIP_ROWS,Q)}}function ft(I,y,Z){let ht=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ht=i.TEXTURE_3D);const at=Jt(I,y),gt=y.source;e.bindTexture(ht,I.__webglTexture,i.TEXTURE0+Z);const vt=n.get(gt);if(gt.version!==vt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const ut=be.getPrimaries(be.workingColorSpace),Yt=y.colorSpace===es?null:be.getPrimaries(y.colorSpace),ee=y.colorSpace===es||ut===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let P=v(y.image,!1,s.maxTextureSize);P=Wt(y,P);const Q=a.convert(y.format,y.colorSpace),L=a.convert(y.type);let $=A(y.internalFormat,Q,L,y.normalized,y.colorSpace,y.isVideoTexture);kt(ht,y);let X;const ct=y.mipmaps,ot=y.isVideoTexture!==!0,lt=vt.__version===void 0||at===!0,Ut=gt.dataReady,$t=b(y,P);if(y.isDepthTexture)$=x(y.format===is,y.type),lt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,$,P.width,P.height):e.texImage2D(i.TEXTURE_2D,0,$,P.width,P.height,0,Q,L,null));else if(y.isDataTexture)if(ct.length>0){ot&&lt&&e.texStorage2D(i.TEXTURE_2D,$t,$,ct[0].width,ct[0].height);for(let ut=0,Yt=ct.length;ut<Yt;ut++)X=ct[ut],ot?Ut&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,X.width,X.height,Q,L,X.data):e.texImage2D(i.TEXTURE_2D,ut,$,X.width,X.height,0,Q,L,X.data);y.generateMipmaps=!1}else ot?(lt&&e.texStorage2D(i.TEXTURE_2D,$t,$,P.width,P.height),Ut&&pt(y,P,Q,L)):e.texImage2D(i.TEXTURE_2D,0,$,P.width,P.height,0,Q,L,P.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ot&&lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,$,ct[0].width,ct[0].height,P.depth);for(let ut=0,Yt=ct.length;ut<Yt;ut++)if(X=ct[ut],y.format!==vi)if(Q!==null)if(ot){if(Ut)if(y.layerUpdates.size>0){const ee=eu(X.width,X.height,y.format,y.type);for(const At of y.layerUpdates){const le=X.data.subarray(At*ee/X.data.BYTES_PER_ELEMENT,(At+1)*ee/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,At,X.width,X.height,1,Q,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,X.width,X.height,P.depth,Q,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,$,X.width,X.height,P.depth,0,X.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,X.width,X.height,P.depth,Q,L,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,$,X.width,X.height,P.depth,0,Q,L,X.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ot&&lt&&e.texStorage2D(i.TEXTURE_2D,$t,$,ct[0].width,ct[0].height);for(let ut=0,Yt=ct.length;ut<Yt;ut++)X=ct[ut],y.format!==vi?Q!==null?ot?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,X.width,X.height,Q,X.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,$,X.width,X.height,0,X.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Ut&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,X.width,X.height,Q,L,X.data):e.texImage2D(i.TEXTURE_2D,ut,$,X.width,X.height,0,Q,L,X.data)}else if(y.isDataArrayTexture)if(ot){if(lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,$,P.width,P.height,P.depth),Ut)if(y.layerUpdates.size>0){const ut=eu(P.width,P.height,y.format,y.type);for(const Yt of y.layerUpdates){const ee=P.data.subarray(Yt*ut/P.data.BYTES_PER_ELEMENT,(Yt+1)*ut/P.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,P.width,P.height,1,Q,L,ee)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,P.width,P.height,P.depth,Q,L,P.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,P.width,P.height,P.depth,0,Q,L,P.data);else if(y.isData3DTexture)ot?(lt&&e.texStorage3D(i.TEXTURE_3D,$t,$,P.width,P.height,P.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,P.width,P.height,P.depth,Q,L,P.data)):e.texImage3D(i.TEXTURE_3D,0,$,P.width,P.height,P.depth,0,Q,L,P.data);else if(y.isFramebufferTexture){if(lt)if(ot)e.texStorage2D(i.TEXTURE_2D,$t,$,P.width,P.height);else{let ut=P.width,Yt=P.height;for(let ee=0;ee<$t;ee++)e.texImage2D(i.TEXTURE_2D,ee,$,ut,Yt,0,Q,L,null),ut>>=1,Yt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){const ut=i.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),P.parentNode!==ut){ut.appendChild(P),u.add(y),ut.onpaint=Yt=>{const ee=Yt.changedElements;for(const At of u)ee.includes(At.image)&&(At.needsUpdate=!0)},ut.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,P);else{const ee=i.RGBA,At=i.RGBA,le=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ee,At,le,P)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ot&&lt){const ut=Zt(ct[0]);e.texStorage2D(i.TEXTURE_2D,$t,$,ut.width,ut.height)}for(let ut=0,Yt=ct.length;ut<Yt;ut++)X=ct[ut],ot?Ut&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Q,L,X):e.texImage2D(i.TEXTURE_2D,ut,$,Q,L,X);y.generateMipmaps=!1}else if(ot){if(lt){const ut=Zt(P);e.texStorage2D(i.TEXTURE_2D,$t,$,ut.width,ut.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,L,P)}else e.texImage2D(i.TEXTURE_2D,0,$,Q,L,P);w(y)&&y.mipmapsAutoUpdate===!0&&M(ht),vt.__version=gt.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function bt(I,y,Z){if(y.image.length!==6)return;const ht=Jt(I,y),at=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Z);const gt=n.get(at);if(at.version!==gt.__version||ht===!0){e.activeTexture(i.TEXTURE0+Z);const vt=be.getPrimaries(be.workingColorSpace),C=y.colorSpace===es?null:be.getPrimaries(y.colorSpace),P=y.colorSpace===es||vt===C?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,P);const Q=y.isCompressedTexture||y.image[0].isCompressedTexture,L=y.image[0]&&y.image[0].isDataTexture,$=[];for(let At=0;At<6;At++)!Q&&!L?$[At]=v(y.image[At],!0,s.maxCubemapSize):$[At]=L?y.image[At].image:y.image[At],$[At]=Wt(y,$[At]);const X=$[0],ct=a.convert(y.format,y.colorSpace),ot=a.convert(y.type);let lt=A(y.internalFormat,ct,ot,y.normalized,y.colorSpace);const Ut=y.isVideoTexture!==!0,$t=gt.__version===void 0||ht===!0,ut=at.dataReady;let Yt=b(y,X);kt(i.TEXTURE_CUBE_MAP,y);let ee;if(y.isDepthTexture){if(lt=x(y.format===is,y.type),$t)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,lt,X.width,X.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,lt,X.width,X.height,0,ct,ot,null)}else if(Q){Ut&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,lt,X.width,X.height);for(let At=0;At<6;At++){ee=$[At].mipmaps;for(let le=0;le<ee.length;le++){const Ge=ee[le];y.format!==vi?ct!==null?Ut?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,le,0,0,Ge.width,Ge.height,ct,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,le,lt,Ge.width,Ge.height,0,Ge.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,le,0,0,Ge.width,Ge.height,ct,ot,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,le,lt,Ge.width,Ge.height,0,ct,ot,Ge.data)}}}else{if(ee=y.mipmaps,Ut&&$t){ee.length>0&&Yt++;const At=Zt($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,lt,At.width,At.height)}for(let At=0;At<6;At++)if(L){Ut?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,$[At].width,$[At].height,ct,ot,$[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,lt,$[At].width,$[At].height,0,ct,ot,$[At].data);for(let le=0;le<ee.length;le++){const Jn=ee[le].image[At].image;Ut?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,le+1,0,0,Jn.width,Jn.height,ct,ot,Jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,le+1,lt,Jn.width,Jn.height,0,ct,ot,Jn.data)}}else{Ut?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ct,ot,$[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,lt,ct,ot,$[At]);for(let le=0;le<ee.length;le++){const Ge=ee[le];Ut?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,le+1,0,0,ct,ot,Ge.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,le+1,lt,ct,ot,Ge.image[At])}}}w(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),gt.__version=at.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function dt(I,y,Z,ht,at,gt){const vt=a.convert(Z.format,Z.colorSpace),C=a.convert(Z.type),P=A(Z.internalFormat,vt,C,Z.normalized,Z.colorSpace),Q=n.get(y),L=n.get(Z);if(L.__renderTarget=y,!Q.__hasExternalTextures){const $=Math.max(1,y.width>>gt),X=Math.max(1,y.height>>gt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,gt,P,$,X,y.depth,0,vt,C,null):e.texImage2D(at,gt,P,$,X,0,vt,C,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),yt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,at,L.__webglTexture,0,Re(y)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,at,L.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(I,y,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),y.depthBuffer){const ht=y.depthTexture,at=ht&&ht.isDepthTexture?ht.type:null,gt=x(y.stencilBuffer,at),vt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(y),gt,y.width,y.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(y),gt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,gt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,I)}else{const ht=y.textures;for(let at=0;at<ht.length;at++){const gt=ht[at],vt=a.convert(gt.format,gt.colorSpace),C=a.convert(gt.type),P=A(gt.internalFormat,vt,C,gt.normalized,gt.colorSpace);yt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(y),P,y.width,y.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(y),P,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,P,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(I,y,Z){const ht=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const at=n.get(y.depthTexture);at.__renderTarget=y;const gt=ht?y.depthTexture.image[0]:y.depthTexture.image;(!at.__webglTexture||gt.width!==y.width||gt.height!==y.height)&&(gt.width=y.width,gt.height=y.height,y.depthTexture.needsUpdate=!0),ht?mt(y.depthTexture,0):xt(y.depthTexture,0);const vt=at.__webglTexture,C=Re(y),P=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Q=y.depthTexture.format===is?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===as)yt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,P,vt,0,C):i.framebufferTexture2D(i.FRAMEBUFFER,Q,P,vt,0);else if(y.depthTexture.format===is)yt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,P,vt,0,C):i.framebufferTexture2D(i.FRAMEBUFFER,Q,P,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(I){const y=n.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==I.depthTexture){const ht=I.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ht){const at=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ht.removeEventListener("dispose",at)};ht.addEventListener("dispose",at),y.__depthDisposeCallback=at}y.__boundDepthTexture=ht}if(I.depthTexture&&!y.__autoAllocateDepthBuffer)if(Z)for(let ht=0;ht<6;ht++)Nt(y.__webglFramebuffer[ht],I,ht);else I.texture.mipmaps.length>0?Nt(y.__webglFramebuffer[0],I,0):Nt(y.__webglFramebuffer,I,0);else if(Z){y.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ht]),y.__webglDepthbuffer[ht]===void 0)y.__webglDepthbuffer[ht]=i.createRenderbuffer(),Xt(y.__webglDepthbuffer[ht],I,!1);else{const at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=y.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,gt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Xt(y.__webglDepthbuffer,I,!1);else{const at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(I,y,Z){const ht=n.get(I);y!==void 0&&dt(ht.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&ae(I)}function pe(I){const y=I.texture,Z=n.get(I),ht=n.get(y);I.addEventListener("dispose",B),D(I);const at=I.textures,gt=I.isWebGLCubeRenderTarget===!0,vt=at.length>1;if(vt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=y.version,r.memory.textures++),gt){Z.__webglFramebuffer=[];for(let C=0;C<6;C++)if(y.mipmaps.length>0){Z.__webglFramebuffer[C]=[];for(let P=0;P<y.mipmaps.length;P++)Z.__webglFramebuffer[C][P]=i.createFramebuffer()}else Z.__webglFramebuffer[C]=i.createFramebuffer()}else{if(y.mipmaps.length>0){Z.__webglFramebuffer=[];for(let C=0;C<y.mipmaps.length;C++)Z.__webglFramebuffer[C]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(vt)for(let C=0,P=at.length;C<P;C++){const Q=n.get(at[C]);Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&yt(I)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let C=0;C<at.length;C++){const P=at[C];Z.__webglColorRenderbuffer[C]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[C]);const Q=a.convert(P.format,P.colorSpace),L=a.convert(P.type),$=A(P.internalFormat,Q,L,P.normalized,P.colorSpace,I.isXRRenderTarget===!0),X=Re(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,$,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+C,i.RENDERBUFFER,Z.__webglColorRenderbuffer[C])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(Z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),kt(i.TEXTURE_CUBE_MAP,y);for(let C=0;C<6;C++)if(y.mipmaps.length>0)for(let P=0;P<y.mipmaps.length;P++)dt(Z.__webglFramebuffer[C][P],I,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+C,P);else dt(Z.__webglFramebuffer[C],I,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0);w(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let C=0,P=at.length;C<P;C++){const Q=at[C],L=n.get(Q);let $=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&($=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,L.__webglTexture),kt($,Q),dt(Z.__webglFramebuffer,I,Q,i.COLOR_ATTACHMENT0+C,$,0),w(Q)&&M($)}e.unbindTexture()}else{let C=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(C=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,ht.__webglTexture),kt(C,y),y.mipmaps.length>0)for(let P=0;P<y.mipmaps.length;P++)dt(Z.__webglFramebuffer[P],I,y,i.COLOR_ATTACHMENT0,C,P);else dt(Z.__webglFramebuffer,I,y,i.COLOR_ATTACHMENT0,C,0);w(y)?M(C):y.mipmaps.length>0&&i.texParameteri(C,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ae(I)}function z(I){const y=I.textures;for(let Z=0,ht=y.length;Z<ht;Z++){const at=y[Z];if(w(at)&&at.mipmapsAutoUpdate===!0){const gt=T(I),vt=n.get(at).__webglTexture;e.bindTexture(gt,vt),M(gt),e.unbindTexture()}}}const We=[];function oe(I){if(I.samples>0){if(yt(I)===!1){const y=I.textures,Z=I.width,ht=I.height;let at=i.COLOR_BUFFER_BIT;const gt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(I),C=y.length>1;if(C)for(let Q=0;Q<y.length;Q++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Q=0;Q<y.length;Q++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),C){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Q]);const L=n.get(y[Q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,Z,ht,0,0,Z,ht,at,i.NEAREST),l===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+Q),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&We.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),C)for(let Q=0;Q<y.length;Q++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Q]);const L=n.get(y[Q]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Re(I){return Math.min(s.maxSamples,I.samples)}function yt(I){const y=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ze(I){const y=r.render.frame;h.get(I)!==y&&(h.set(I,y),I.update())}function Wt(I,y){const Z=I.colorSpace,ht=I.format,at=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==ro&&Z!==es&&(be.getTransfer(Z)===Pe?(ht!==vi||at!==Hn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):we("WebGLTextures: Unsupported texture color space:",Z)),y}function Zt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=et,this.getTextureUnits=K,this.setTextureUnits=rt,this.setTexture2D=xt,this.setTexture2DArray=Dt,this.setTexture3D=Tt,this.setTextureCube=mt,this.rebindTextures=re,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=yt,this.dispose=H}function vx(i,t){function e(n,s=es){let a;const r=be.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===Dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===E0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===T0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===S0)return i.BYTE;if(n===w0)return i.SHORT;if(n===Ha)return i.UNSIGNED_SHORT;if(n===Lc)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===wi)return i.HALF_FLOAT;if(n===A0)return i.ALPHA;if(n===R0)return i.RGB;if(n===vi)return i.RGBA;if(n===as)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===Fc)return i.RED;if(n===Nc)return i.RED_INTEGER;if(n===ys)return i.RG;if(n===Uc)return i.RG_INTEGER;if(n===kc)return i.RGBA_INTEGER;if(n===Jr||n===Qr||n===jr||n===to)if(r===Pe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Jr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Jr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===kl||n===Bl||n===Ol)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Ul)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zl||n===Gl||n===Hl||n===Vl||n===Wl||n===so||n===Xl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===zl||n===Gl)return r===Pe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Hl)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vl)return a.COMPRESSED_R11_EAC;if(n===Wl)return a.COMPRESSED_SIGNED_R11_EAC;if(n===so)return a.COMPRESSED_RG11_EAC;if(n===Xl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ql||n===Yl||n===Zl||n===$l||n===Kl||n===Jl||n===Ql||n===jl||n===tc||n===ec||n===nc||n===ic||n===sc||n===ac)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===ql)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$l)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jl)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ql)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return r===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===oc||n===lc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===rc)return r===Pe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===hc||n===ao||n===uc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===cc)return a.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===la?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mx=`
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

}`;class yx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Z0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Hi({vertexShader:bx,fragmentShader:Mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sx extends ws{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",g=new yx,m={},v=e.getContextAttributes();let w=null,M=null;const T=[],A=[],x=new _t;let b=null,D=null;const R=new si;R.viewport=new Ke;const F=new si;F.viewport=new Ke;const B=[R,F],W=new Np;let U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let xt=T[it];return xt===void 0&&(xt=new Ho,T[it]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(it){let xt=T[it];return xt===void 0&&(xt=new Ho,T[it]=xt),xt.getGripSpace()},this.getHand=function(it){let xt=T[it];return xt===void 0&&(xt=new Ho,T[it]=xt),xt.getHandSpace()};function tt(it){const xt=A.indexOf(it.inputSource);if(xt===-1)return;const Dt=T[xt];Dt!==void 0&&(Dt.update(it.inputSource,it.frame,c||r),Dt.dispatchEvent({type:it.type,data:it.inputSource}))}function G(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Y);for(let it=0;it<T.length;it++){const xt=A[it];xt!==null&&(A[it]=null,T[it].disconnect(xt))}U=null,H=null,g.reset();for(const it in m)delete m[it];if(t.setRenderTarget(w),d=null,f=null,u=null,s=null,M=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),D!==null){const it=D.camera;it.fov=D.fov,it.zoom=D.zoom,it.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){a=it,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Tt=null,mt=null;v.depth&&(mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=v.stencil?is:as,Tt=v.stencil?la:Si);const It={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(It),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new bi(f.textureWidth,f.textureHeight,{format:vi,type:Hn,depthTexture:new ca(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Dt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new bi(d.framebufferWidth,d.framebufferHeight,{format:vi,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(it){for(let xt=0;xt<it.removed.length;xt++){const Dt=it.removed[xt],Tt=A.indexOf(Dt);Tt>=0&&(A[Tt]=null,T[Tt].disconnect(Dt))}for(let xt=0;xt<it.added.length;xt++){const Dt=it.added[xt];let Tt=A.indexOf(Dt);if(Tt===-1){for(let It=0;It<T.length;It++)if(It>=A.length){A.push(Dt),Tt=It;break}else if(A[It]===null){A[It]=Dt,Tt=It;break}if(Tt===-1)break}const mt=T[Tt];mt&&mt.connect(Dt)}}function k(it,xt){xt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(xt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let xt=it.near,Dt=it.far;g.texture!==null&&(g.depthNear>0&&(xt=g.depthNear),g.depthFar>0&&(Dt=g.depthFar)),W.near=F.near=R.near=xt,W.far=F.far=R.far=Dt,(U!==W.near||H!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),U=W.near,H=W.far),W.layers.mask=it.layers.mask|6,R.layers.mask=W.layers.mask&-5,F.layers.mask=W.layers.mask&-3;const Tt=it.parent,mt=W.cameras;k(W,Tt);for(let It=0;It<mt.length;It++)k(mt[It],Tt);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&it.isPerspectiveCamera&&(D={camera:it,fov:it.fov,zoom:it.zoom}),et(it,W,Tt)};function et(it,xt,Dt){Dt===null?it.matrix.copy(xt.matrixWorld):(it.matrix.copy(Dt.matrixWorld),it.matrix.invert(),it.matrix.multiply(xt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(xt.projectionMatrix),it.projectionMatrixInverse.copy(xt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=fc*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(it){l=it,f!==null&&(f.fixedFoveation=it),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=it)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(it){return m[it]};let K=null;function rt(it,xt){if(h=xt.getViewerPose(c||r),p=xt,h!==null){const Dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Tt=!1;Dt.length!==W.cameras.length&&(W.cameras.length=0,Tt=!0);for(let Pt=0;Pt<Dt.length;Pt++){const kt=Dt[Pt];let Jt=null;if(d!==null)Jt=d.getViewport(kt);else{const pt=u.getViewSubImage(f,kt);Jt=pt.viewport,Pt===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let st=B[Pt];st===void 0&&(st=new si,st.layers.enable(Pt),st.viewport=new Ke,B[Pt]=st),st.matrix.fromArray(kt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(kt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Pt===0&&(W.matrix.copy(st.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Tt===!0&&W.cameras.push(st)}const mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const Pt=u.getDepthInformation(Dt[0]);Pt&&Pt.isValid&&Pt.texture&&g.init(Pt,s.renderState)}if(mt&&mt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Pt=0;Pt<Dt.length;Pt++){const kt=Dt[Pt].camera;if(kt){let Jt=m[kt];Jt||(Jt=new Z0,m[kt]=Jt);const st=u.getCameraImage(kt);Jt.sourceTexture=st}}}}for(let Dt=0;Dt<T.length;Dt++){const Tt=A[Dt],mt=T[Dt];Tt!==null&&mt!==void 0&&mt.update(Tt,xt,c||r)}K&&K(it,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),p=null}const Ft=new ld;Ft.setAnimationLoop(rt),this.setAnimationLoop=function(it){K=it},this.dispose=function(){}}}const wx=new Me,xd=new se;xd.set(-1,0,0,0,1,0,0,0,1);function Ex(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,sd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),u(g,m)):m.isMeshPhongMaterial?(a(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),_(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Dn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Dn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const v=t.get(m),w=v.envMap,M=v.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(wx.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(xd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Dn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tx(i,t,e,n){let s={},a={};function r(v,w){const M=w.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,w){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));const T=w.program;n.updateUBOMapping(v,T);const A=t.render.frame;a[v.id]!==A&&(c(v),a[v.id]=A)}function l(v){const w=i.createBuffer(),M=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){const w=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,x=M.length;A<x;A++){const b=M[A];if(Array.isArray(b))for(let D=0,R=b.length;D<R;D++)h(b[D],A,D,T);else h(b,A,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,M,T){if(f(v,w,M,T)===!0){const A=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let D=0;D<x.length;D++){const R=x[D],F=_(R,!0);u(R,v.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,v.__data)}}function u(v,w,M){typeof v=="number"||typeof v=="boolean"?w[M]=v:v.isMatrix3?(w[M]=v.elements[0],w[M+1]=v.elements[1],w[M+2]=v.elements[2],w[M+3]=0,w[M+4]=v.elements[3],w[M+5]=v.elements[4],w[M+6]=v.elements[5],w[M+7]=0,w[M+8]=v.elements[6],w[M+9]=v.elements[7],w[M+10]=v.elements[8],w[M+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-M),M):v.toArray(w,M)}function f(v,w,M,T){const A=v.value,x=w+"_"+M;if(Array.isArray(A)){T[x]===void 0&&(T[x]=[]);const b=T[x];let D=!1;for(let R=0;R<A.length;R++)d(A[R],b,R)===!0&&(D=!0);return D}return d(A,T,x)}function d(v,w,M){if(w[M]===void 0)return typeof v=="number"||typeof v=="boolean"?w[M]=v:ArrayBuffer.isView(v)?w[M]=v.slice():w[M]=v.clone(),!0;{const T=w[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return w[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){const w=v.uniforms;let M=0;const T=16;for(let x=0,b=w.length;x<b;x++){const D=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,F=D.length;R<F;R++){const B=D[R],W=Array.isArray(B.value)?B.value:[B.value],U=Array.isArray(w[x])||Array.isArray(B.value);let H=M;for(let G=0,Y=W.length;G<Y;G++){const k=W[G],et=_(k,U),K=M%T,rt=K%et.boundary,Ft=K+rt;M+=rt,Ft!==0&&T-Ft<et.storage&&(M+=T-Ft),G===0&&(H=M),M+=et.storage}const tt=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new tt((M-H)/Float32Array.BYTES_PER_ELEMENT),B.__offset=H}}const A=M%T;return A>0&&(M+=T-A),v.__size=M,v.__cache={},this}function _(v,w){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){const w=v.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete a[w.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);s={},a={}}return{bind:r,update:o,dispose:m}}const Ax=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let fi=null;function Rx(){return fi===null&&(fi=new V0(Ax,16,16,ys,wi),fi.name="DFG_LUT",fi.minFilter=Un,fi.magFilter=Un,fi.wrapS=ai,fi.wrapT=ai,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}class Cx{constructor(t={}){const{canvas:e=mf(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Hn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const _=d,g=new Set([kc,Uc,Nc]),m=new Set([Hn,Si,Ha,la,Dc,Ic]),v=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let T=null,A=null;const x=[],b=[];let D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let F=!1,B=null,W=null,U=null,H=null;this._outputColorSpace=$e;let tt=0,G=0,Y=null,k=-1,et=null;const K=new Ke,rt=new Ke;let Ft=null;const it=new Ht(0);let xt=0,Dt=e.width,Tt=e.height,mt=1,It=null,me=null;const Pt=new Ke(0,0,Dt,Tt),kt=new Ke(0,0,Dt,Tt);let Jt=!1;const st=new Wa,pt=new Vc;let ft=!1,bt=!1;const dt=new Me,Xt=new N,Nt=new Ke,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let re=!1;function pe(){return Y===null?mt:1}let z=n;function We(E,O){return e.getContext(E,O)}let oe,Re,yt,ze,Wt,Zt,I,y,Z,ht,at,gt,vt,C,P,Q,L,$,X,ct,ot,lt,Ut;try{const E={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Cc}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",At,!1),z===null){const O="webgl2";if(z=We(O,E),z===null)throw We(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(E){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",At,!1),we("WebGLRenderer: "+E.message),E}function $t(){oe=new D1(z),oe.init(),ot=new vx(z,oe),Re=new M1(z,oe,t,ot),yt=new _x(z,oe),Re.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),W=z.createFramebuffer(),U=z.createFramebuffer(),H=z.createFramebuffer(),ze=new N1(z),Wt=new ix,Zt=new xx(z,oe,yt,Wt,Re,ot,ze),I=new L1(R),y=new kp(z),lt=new v1(z,y),Z=new I1(z,y,ze,lt),ht=new k1(z,Z,y,lt,ze),$=new U1(z,Re,Zt),P=new y1(Wt),at=new nx(R,I,oe,Re,lt,P),gt=new Ex(R,Wt),vt=new ax,C=new ux(oe),L=new x1(R,I,yt,ht,p,l),Q=new gx(R,ht,Re),Ut=new Tx(z,ze,Re,yt),X=new b1(z,oe,ze),ct=new F1(z,oe,ze),ze.programs=at.programs,R.capabilities=Re,R.extensions=oe,R.properties=Wt,R.renderLists=vt,R.shadowMap=Q,R.state=yt,R.info=ze}_!==Hn&&(D=new O1(_,e.width,e.height,o,s,a));const ut=new Sx(R,z);this.xr=ut,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const E=oe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=oe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(E){E!==void 0&&(mt=E,this.setSize(Dt,Tt,!1))},this.getSize=function(E){return E.set(Dt,Tt)},this.setSize=function(E,O,nt=!0){if(ut.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=E,Tt=O,e.width=Math.floor(E*mt),e.height=Math.floor(O*mt),nt===!0&&(e.style.width=E+"px",e.style.height=O+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(Dt*mt,Tt*mt).floor()},this.setDrawingBufferSize=function(E,O,nt){Dt=E,Tt=O,mt=nt,e.width=Math.floor(E*nt),e.height=Math.floor(O*nt),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(_===Hn){we("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(K)},this.getViewport=function(E){return E.copy(Pt)},this.setViewport=function(E,O,nt,J){E.isVector4?Pt.set(E.x,E.y,E.z,E.w):Pt.set(E,O,nt,J),yt.viewport(K.copy(Pt).multiplyScalar(pe()).round())},this.getScissor=function(E){return E.copy(kt)},this.setScissor=function(E,O,nt,J){E.isVector4?kt.set(E.x,E.y,E.z,E.w):kt.set(E,O,nt,J),yt.scissor(rt.copy(kt).multiplyScalar(pe()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(E){yt.setScissorTest(Jt=E)},this.setOpaqueSort=function(E){It=E},this.setTransparentSort=function(E){me=E},this.getClearColor=function(E){return E.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,nt=!0){let J=0;if(E){let j=!1;if(Y!==null){const Et=Y.texture.format;j=g.has(Et)}if(j){const Et=Y.texture.type,Bt=m.has(Et),St=L.getClearColor(),Ct=L.getClearAlpha(),Vt=St.r,ne=St.g,_e=St.b;Bt?(v[0]=Vt,v[1]=ne,v[2]=_e,v[3]=Ct,z.clearBufferuiv(z.COLOR,0,v)):(w[0]=Vt,w[1]=ne,w[2]=_e,w[3]=Ct,z.clearBufferiv(z.COLOR,0,w))}else J|=z.COLOR_BUFFER_BIT}O&&(J|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(J|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&z.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",At,!1),L.dispose(),vt.dispose(),C.dispose(),Zt.dispose(),Wt.dispose(),I.dispose(),ht.dispose(),Z.dispose(),lt.dispose(),Ut.dispose(),at.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",nh),ut.removeEventListener("sessionend",ih),hs.stop()};function Yt(E){E.preventDefault(),co("WebGLRenderer: Context Lost."),F=!0}function ee(){co("WebGLRenderer: Context Restored."),F=!1;const E=ze.autoReset,O=Q.enabled,nt=Q.autoUpdate,J=Q.needsUpdate,j=Q.type;$t(),ze.autoReset=E,Q.enabled=O,Q.autoUpdate=nt,Q.needsUpdate=J,Q.type=j}function At(E){we("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function le(E){const O=E.target;O.removeEventListener("dispose",le),Ge(O)}function Ge(E){Jn(E),Wt.remove(E)}function Jn(E){const O=Wt.get(E).programs;O!==void 0&&(O.forEach(function(nt){at.releaseProgram(nt)}),E.isShaderMaterial&&at.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,nt,J,j,Et){O===null&&(O=ae);const Bt=j.isMesh&&j.matrixWorld.determinantAffine()<0,St=Dd(E,O,nt,J,j);yt.setMaterial(J,Bt);let Ct=nt.index,Vt=1;if(J.wireframe===!0){if(Ct=Z.getWireframeAttribute(nt),Ct===void 0)return;Vt=2}const ne=nt.drawRange,_e=nt.attributes.position;let zt=ne.start*Vt,xe=(ne.start+ne.count)*Vt;Et!==null&&(zt=Math.max(zt,Et.start*Vt),xe=Math.min(xe,(Et.start+Et.count)*Vt)),Ct!==null?(zt=Math.max(zt,0),xe=Math.min(xe,Ct.count)):_e!=null&&(zt=Math.max(zt,0),xe=Math.min(xe,_e.count));const Qe=xe-zt;if(Qe<0||Qe===1/0)return;lt.setup(j,J,St,nt,Ct);let Ie,Le=X;if(Ct!==null&&(Ie=y.get(Ct),Le=ct,Le.setIndex(Ie)),j.isMesh)J.wireframe===!0?(yt.setLineWidth(J.wireframeLinewidth*pe()),Le.setMode(z.LINES)):Le.setMode(z.TRIANGLES);else if(j.isLine){let _n=J.linewidth;_n===void 0&&(_n=1),yt.setLineWidth(_n*pe()),j.isLineSegments?Le.setMode(z.LINES):j.isLineLoop?Le.setMode(z.LINE_LOOP):Le.setMode(z.LINE_STRIP)}else j.isPoints?Le.setMode(z.POINTS):j.isSprite&&Le.setMode(z.TRIANGLES);if(j.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Le.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const _n=j._multiDrawStarts,Gt=j._multiDrawCounts,En=j._multiDrawCount,Te=Ct?y.get(Ct).bytesPerElement:1,us=Wt.get(J).currentProgram.getUniforms();for(let xn=0;xn<En;xn++)us.setValue(z,"_gl_DrawID",xn),Le.render(_n[xn]/Te,Gt[xn])}else if(j.isInstancedMesh)Le.renderInstances(zt,Qe,j.count);else if(nt.isInstancedBufferGeometry){const _n=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Gt=Math.min(nt.instanceCount,_n);Le.renderInstances(zt,Qe,Gt)}else Le.render(zt,Qe)};function eh(E,O,nt,J){B!==null&&E.isNodeMaterial&&B.setObject(J,E),ft===!0&&P.setState(E,nt,!1),E.transparent===!0&&E.side===mn&&E.forceSinglePass===!1?(E.side=Dn,E.needsUpdate=!0,xa(E,O,J),E.side=li,E.needsUpdate=!0,xa(E,O,J),E.side=mn):xa(E,O,J)}this.compile=function(E,O,nt=null){nt===null&&(nt=E),B!==null&&B.renderStart(E,O,nt),A=C.get(nt),A.init(O),b.push(A),nt.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(A.pushLight(j),j.castShadow&&A.pushShadow(j))}),E!==nt&&E.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(A.pushLight(j),j.castShadow&&A.pushShadow(j))}),A.setupLights(),B!==null&&B.updateLights(A.state.lightsArray),bt=this.localClippingEnabled,ft=P.init(this.clippingPlanes,bt),ft===!0&&P.setGlobalState(this.clippingPlanes,O),B!==null&&Q.render(A.state.shadowsArray,nt,O);const J=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Et=j.material;if(Et)if(Array.isArray(Et))for(let Bt=0;Bt<Et.length;Bt++){const St=Et[Bt];eh(St,nt,O,j),J.add(St)}else eh(Et,nt,O,j),J.add(Et)}),A=b.pop(),B!==null&&B.renderEnd(),J},this.compileAsync=function(E,O,nt=null){const J=this.compile(E,O,nt);return new Promise(j=>{function Et(){if(J.forEach(function(Bt){const Ct=Wt.get(Bt).currentProgram;(Ct===void 0||Ct.isReady())&&J.delete(Bt)}),J.size===0){j(E);return}setTimeout(Et,10)}oe.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Co=null;function Pd(E){Co&&Co(E)}function nh(){hs.stop()}function ih(){hs.start()}const hs=new ld;hs.setAnimationLoop(Pd),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(E){Co=E,ut.setAnimationLoop(E),E===null?hs.stop():hs.start()},ut.addEventListener("sessionstart",nh),ut.addEventListener("sessionend",ih),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){we("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(E,O);const nt=ut.enabled===!0&&ut.isPresenting===!0,J=D!==null&&(Y===null||nt)&&D.begin(R,Y);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(O),O=ut.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,O,Y),A=C.get(E,b.length),A.init(O),A.state.textureUnits=Zt.getTextureUnits(),b.push(A),dt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?pt.setFromArrayCamera(O):st.setFromProjectionMatrix(dt,oi,O.reversedDepth),bt=this.localClippingEnabled,ft=P.init(this.clippingPlanes,bt),T=vt.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){const Bt=R.xr.getDepthSensingMesh();Bt!==null&&Po(Bt,O,-1/0,R.sortObjects)}Po(E,O,0,R.sortObjects),T.finish(),B!==null&&B.updateLights(A.state.lightsArray),R.sortObjects===!0&&T.sort(It,me),re=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,re&&L.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),ft===!0&&P.beginShadows();const j=A.state.shadowsArray;if(Q.render(j,E,O),ft===!0&&P.endShadows(),(J&&D.hasRenderPass())===!1){const Bt=T.opaque,St=T.transmissive;if(A.setupLights(),O.isArrayCamera){const Ct=O.cameras;if(St.length>0)for(let Vt=0,ne=Ct.length;Vt<ne;Vt++){const _e=Ct[Vt];ah(Bt,St,E,_e)}re&&L.render(E);for(let Vt=0,ne=Ct.length;Vt<ne;Vt++){const _e=Ct[Vt];sh(T,E,_e,_e.viewport)}}else St.length>0&&ah(Bt,St,E,O),re&&L.render(E),sh(T,E,O)}Y!==null&&G===0&&(Zt.updateMultisampleRenderTarget(Y),Zt.updateRenderTargetMipmap(Y)),J&&D.end(R),E.isScene===!0&&E.onAfterRender(R,E,O),lt.resetDefaultState(),k=-1,et=null,b.pop(),b.length>0?(A=b[b.length-1],Zt.setTextureUnits(A.state.textureUnits),ft===!0&&P.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,B!==null&&B.renderEnd()};function Po(E,O,nt,J){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)nt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){const Bt=O.isArrayCamera?pt:st;if(!E.frustumCulled||E.intersectsFrustum(Bt)){J&&Nt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(dt);const St=ht.update(E),Ct=E.material;Ct.visible&&T.push(E,St,Ct,nt,Nt.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){const Bt=O.isArrayCamera?pt:st;if(!E.frustumCulled||E.intersectsFrustum(Bt)){const St=ht.update(E),Ct=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Nt.copy(E.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Nt.copy(St.boundingSphere.center)),Nt.applyMatrix4(E.matrixWorld).applyMatrix4(dt)),Array.isArray(Ct)){const Vt=St.groups;for(let ne=0,_e=Vt.length;ne<_e;ne++){const zt=Vt[ne],xe=Ct[zt.materialIndex];xe&&xe.visible&&T.push(E,St,xe,nt,Nt.z,zt,O)}}else Ct.visible&&T.push(E,St,Ct,nt,Nt.z,null,O)}}}const Et=E.children;for(let Bt=0,St=Et.length;Bt<St;Bt++)Po(Et[Bt],O,nt,J)}function sh(E,O,nt,J){const{opaque:j,transmissive:Et,transparent:Bt}=E;A.setupLightsView(nt),ft===!0&&P.setGlobalState(R.clippingPlanes,nt),J&&yt.viewport(K.copy(J)),j.length>0&&tr(j,O,nt),Et.length>0&&tr(Et,O,nt),Bt.length>0&&tr(Bt,O,nt),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function ah(E,O,nt,J){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[J.id]===void 0){const zt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[J.id]=new bi(1,1,{generateMipmaps:!0,type:zt?wi:Hn,minFilter:Bi,samples:Math.max(4,Re.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}const Et=A.state.transmissionRenderTarget[J.id],Bt=J.viewport||K;Et.setSize(Bt.z*R.transmissionResolutionScale,Bt.w*R.transmissionResolutionScale);const St=R.getRenderTarget(),Ct=R.getActiveCubeFace(),Vt=R.getActiveMipmapLevel();R.setRenderTarget(Et),R.getClearColor(it),xt=R.getClearAlpha(),xt<1&&R.setClearColor(16777215,.5),R.clear(),re&&L.render(nt);const ne=R.toneMapping;R.toneMapping=Oi;const _e=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),A.setupLightsView(J),ft===!0&&P.setGlobalState(R.clippingPlanes,J),tr(E,nt,J),Zt.updateMultisampleRenderTarget(Et),Zt.updateRenderTargetMipmap(Et),oe.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let xe=0,Qe=O.length;xe<Qe;xe++){const Ie=O[xe],{object:Le,geometry:_n,material:Gt,group:En}=Ie;if(Gt.side===mn&&Le.layers.test(J.layers)){const Te=Gt.side;Gt.side=Dn,Gt.needsUpdate=!0,rh(Le,nt,J,_n,Gt,En),Gt.side=Te,Gt.needsUpdate=!0,zt=!0}}zt===!0&&(Zt.updateMultisampleRenderTarget(Et),Zt.updateRenderTargetMipmap(Et))}R.setRenderTarget(St,Ct,Vt),R.setClearColor(it,xt),_e!==void 0&&(J.viewport=_e),R.toneMapping=ne}function tr(E,O,nt){const J=O.isScene===!0?O.overrideMaterial:null;for(let j=0,Et=E.length;j<Et;j++){const Bt=E[j],{object:St,geometry:Ct,group:Vt}=Bt;let ne=Bt.material;ne.allowOverride===!0&&J!==null&&(ne=J),St.layers.test(nt.layers)&&rh(St,O,nt,Ct,ne,Vt)}}function rh(E,O,nt,J,j,Et){B!==null&&j.isNodeMaterial&&B.setObject(E,j),E.onBeforeRender(R,O,nt,J,j,Et),E.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(R,O,nt,J,E,Et),j.transparent===!0&&j.side===mn&&j.forceSinglePass===!1?(j.side=Dn,j.needsUpdate=!0,R.renderBufferDirect(nt,O,J,j,E,Et),j.side=li,j.needsUpdate=!0,R.renderBufferDirect(nt,O,J,j,E,Et),j.side=mn):R.renderBufferDirect(nt,O,J,j,E,Et),E.onAfterRender(R,O,nt,J,j,Et)}function oh(E){let O=0;for(const nt of E)nt.texture!==null&&O++;return O}function xa(E,O,nt){O.isScene!==!0&&(O=ae);const J=Wt.get(E),j=A.state.lights,Et=A.state.shadowsArray,Bt=j.state.version,St=at.getParameters(E,j.state,Et,O,nt,A.state.lightProbeGridArray),Ct=at.getProgramCacheKey(St);let Vt=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,J.fog=O.fog;const ne=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=I.get(E.envMap||J.environment,ne),J.envMapRotation=J.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Vt===void 0&&(E.addEventListener("dispose",le),Vt=new Map,J.programs=Vt,J.programVariants=new Map);let _e=Vt.get(Ct);if(_e!==void 0){if(J.currentProgram===_e&&J.lightsStateVersion===Bt)return ch(E,St),_e}else St.uniforms=at.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,nt,St),E.onBeforeCompile(St,R),_e=at.acquireProgram(St,Ct),Vt.set(Ct,_e),J.uniforms=St.uniforms;const zt=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(zt.clippingPlanes=P.uniform),ch(E,St),J.needsLights=Fd(E),J.lightsStateVersion=Bt,J.needsLights&&(zt.ambientLightColor.value=j.state.ambient,zt.lightProbe.value=j.state.probe,zt.sunLights.value=j.state.sun,zt.sunLightShadows.value=j.state.sunShadow,zt.directionalLights.value=j.state.directional,zt.directionalLightShadows.value=j.state.directionalShadow,zt.spotLights.value=j.state.spot,zt.spotLightShadows.value=j.state.spotShadow,zt.rectAreaLights.value=j.state.rectArea,zt.ltc_1.value=j.state.rectAreaLTC1,zt.ltc_2.value=j.state.rectAreaLTC2,zt.pointLights.value=j.state.point,zt.pointLightShadows.value=j.state.pointShadow,zt.hemisphereLights.value=j.state.hemi,zt.sunShadowMatrix.value=j.state.sunShadowMatrix,zt.sunShadowCascade.value=j.state.sunShadowCascade,zt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,zt.spotLightMatrix.value=j.state.spotLightMatrix,zt.spotLightMap.value=j.state.spotLightMap,zt.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=oh(A.state.lightProbeGridArray),J.currentProgram=_e,J.uniformsList=null,_e}function Ld(E,O,nt,J,j){const Et=Wt.get(E),Bt=Et.currentProgram.id+","+J+","+j;let St=Et.programVariants.get(Bt);return St===void 0?(St=xa(E,O,nt),Et.programVariants.set(Bt,St)):(Et.currentProgram=St,Et.uniformsList=null,Et.outputColorSpace=J,Et.toneMapping=j),St}function lh(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=no.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function ch(E,O){const nt=Wt.get(E);nt.outputColorSpace=O.outputColorSpace,nt.batching=O.batching,nt.batchingColor=O.batchingColor,nt.instancing=O.instancing,nt.instancingColor=O.instancingColor,nt.instancingMorph=O.instancingMorph,nt.skinning=O.skinning,nt.morphTargets=O.morphTargets,nt.morphNormals=O.morphNormals,nt.morphColors=O.morphColors,nt.morphTargetsCount=O.morphTargetsCount,nt.numClippingPlanes=O.numClippingPlanes,nt.numIntersection=O.numClipIntersection,nt.vertexAlphas=O.vertexAlphas,nt.vertexTangents=O.vertexTangents,nt.toneMapping=O.toneMapping}function Dd(E,O,nt,J,j){O.isScene!==!0&&(O=ae),Zt.resetTextureUnits();const Et=O.fog,Bt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?O.environment:null,St=Y===null?R.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:be.workingColorSpace,Ct=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Vt=I.get(J.envMap||Bt,Ct),ne=J.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,_e=!!nt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),zt=!!nt.morphAttributes.position,xe=!!nt.morphAttributes.normal,Qe=!!nt.morphAttributes.color;let Ie=Oi;J.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ie=R.toneMapping);const Le=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,_n=Le!==void 0?Le.length:0,Gt=Wt.get(J),En=A.state.lights;if(ft===!0&&(bt===!0||E!==et)){const He=E===et&&J.id===k;P.setState(J,E,He)}let Te=!1,us=!1;J.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==En.state.version||j.isBatchedMesh&&Gt.batching===!1||!j.isBatchedMesh&&Gt.batching===!0||j.isBatchedMesh&&Gt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Gt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Gt.instancing===!1||!j.isInstancedMesh&&Gt.instancing===!0||j.isSkinnedMesh&&Gt.skinning===!1||!j.isSkinnedMesh&&Gt.skinning===!0||j.isInstancedMesh&&Gt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Gt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Gt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Gt.instancingMorph===!1&&j.morphTexture!==null||Gt.envMap!==Vt||J.fog===!0&&Gt.fog!==Et||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==P.numPlanes||Gt.numIntersection!==P.numIntersection)||Gt.vertexAlphas!==ne||Gt.vertexTangents!==_e||Gt.morphTargets!==zt||Gt.morphNormals!==xe||Gt.morphColors!==Qe||Gt.morphTargetsCount!==_n||Gt.numLightProbeGrids!==oh(A.state.lightProbeGridArray)?Te=!0:(Gt.outputColorSpace!==St||Gt.toneMapping!==Ie)&&(us=!0):(Te=!0,Gt.__version=J.version);let xn=Gt.currentProgram;(Te===!0||us===!0)&&(xn=us===!0?Ld(J,O,j,St,Ie):xa(J,O,j),B&&J.isNodeMaterial&&B.onUpdateProgram(J,xn,Gt));let er=!1,Xi=!1,ds=!1;const ye=xn.getUniforms(),dn=Gt.uniforms;if(yt.useProgram(xn.program)&&(er=!0,Xi=!0,ds=!0),J.id!==k&&(k=J.id,Xi=!0),er||et!==E){yt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ye.setValue(z,"projectionMatrix",E.projectionMatrix),ye.setValue(z,"viewMatrix",E.matrixWorldInverse);const rn=ye.map.cameraPosition;rn!==void 0&&rn.setValue(z,Xt.setFromMatrixPosition(E.matrixWorld)),Re.logarithmicDepthBuffer&&ye.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ye.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),et!==E&&(et=E,Xi=!0,ds=!0)}if(Gt.needsLights&&(En.state.sunShadowMap.length>0&&ye.setValue(z,"sunShadowMap",En.state.sunShadowMap,Zt),En.state.directionalShadowMap.length>0&&ye.setValue(z,"directionalShadowMap",En.state.directionalShadowMap,Zt),En.state.spotShadowMap.length>0&&ye.setValue(z,"spotShadowMap",En.state.spotShadowMap,Zt),En.state.pointShadowMap.length>0&&ye.setValue(z,"pointShadowMap",En.state.pointShadowMap,Zt)),j.isSkinnedMesh){ye.setOptional(z,j,"bindMatrix"),ye.setOptional(z,j,"bindMatrixInverse");const He=j.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),ye.setValue(z,"boneTexture",He.boneTexture,Zt))}j.isBatchedMesh&&(ye.setOptional(z,j,"batchingTexture"),ye.setValue(z,"batchingTexture",j._matricesTexture,Zt),ye.setOptional(z,j,"batchingIdTexture"),ye.setValue(z,"batchingIdTexture",j._indirectTexture,Zt),ye.setOptional(z,j,"batchingColorTexture"),j._colorsTexture!==null&&ye.setValue(z,"batchingColorTexture",j._colorsTexture,Zt));const Qn=nt.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&$.update(j,nt,xn),(Xi||Gt.receiveShadow!==j.receiveShadow)&&(Gt.receiveShadow=j.receiveShadow,ye.setValue(z,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&O.environment!==null&&(dn.envMapIntensity.value=O.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=Rx()),Xi){if(ye.setValue(z,"toneMappingExposure",R.toneMappingExposure),Gt.needsLights&&Id(dn,ds),Et&&J.fog===!0&&gt.refreshFogUniforms(dn,Et),gt.refreshMaterialUniforms(dn,J,mt,Tt,A.state.transmissionRenderTarget[E.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){const He=M;let rn=0;for(const Ti of A.state.lightProbeGridArray)Ti.texture!==null&&(He.textures[rn]=Ti.texture,He.min[rn]=Ti.boundingBox.min,He.max[rn]=Ti.boundingBox.max,He.resolution[rn]=Ti.resolution,rn++);for(const Ti in He)He[Ti].length=rn;dn.probesSH.value=He.textures,dn.probesMin.value=He.min,dn.probesMax.value=He.max,dn.probesResolution.value=He.resolution}no.upload(z,lh(Gt),dn,Zt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(no.upload(z,lh(Gt),dn,Zt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ye.setValue(z,"center",j.center),ye.setValue(z,"modelViewMatrix",j.modelViewMatrix),ye.setValue(z,"normalMatrix",j.normalMatrix),ye.setValue(z,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){const He=J.uniformsGroups;for(let rn=0,Ti=He.length;rn<Ti;rn++){const uh=He[rn];Ut.update(uh,xn),Ut.bind(uh,xn)}}return xn}function Id(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Fd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(E,O,nt){const J=Wt.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Wt.get(E.texture).__webglTexture=O,Wt.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:nt,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){const nt=Wt.get(E);nt.__webglFramebuffer=O,nt.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,nt=0){Y=E,tt=O,G=nt;let J=null,j=!1,Et=!1;if(E){const St=Wt.get(E);if(St.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(z.FRAMEBUFFER,St.__webglFramebuffer),K.copy(E.viewport),rt.copy(E.scissor),Ft=E.scissorTest,yt.viewport(K),yt.scissor(rt),yt.setScissorTest(Ft),k=-1;return}else if(St.__webglFramebuffer===void 0)Zt.setupRenderTarget(E);else if(St.__hasExternalTextures)Zt.rebindTextures(E,Wt.get(E.texture).__webglTexture,Wt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const ne=E.depthTexture;if(St.__boundDepthTexture!==ne){if(ne!==null&&Wt.has(ne)&&(E.width!==ne.image.width||E.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(E)}}const Ct=E.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Et=!0);const Vt=Wt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Vt[O])?J=Vt[O][nt]:J=Vt[O],j=!0):E.samples>0&&Zt.useMultisampledRTT(E)===!1?J=Wt.get(E).__webglMultisampledFramebuffer:Array.isArray(Vt)?J=Vt[nt]:J=Vt,K.copy(E.viewport),rt.copy(E.scissor),Ft=E.scissorTest}else K.copy(Pt).multiplyScalar(mt).floor(),rt.copy(kt).multiplyScalar(mt).floor(),Ft=Jt;if(nt!==0&&(J=W),yt.bindFramebuffer(z.FRAMEBUFFER,J)&&yt.drawBuffers(E,J),yt.viewport(K),yt.scissor(rt),yt.setScissorTest(Ft),j){const St=Wt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,St.__webglTexture,nt)}else if(Et){const St=O;for(let Ct=0;Ct<E.textures.length;Ct++){const Vt=Wt.get(E.textures[Ct]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ct,Vt.__webglTexture,nt,St)}}else if(E!==null&&nt!==0){const St=Wt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,St.__webglTexture,nt)}k=-1};function hh(E){const O=Wt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=Re.textureFormatReadable(E.format),O.__typeReadable=Re.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,nt,J,j,Et,Bt,St=0){if(!(E&&E.isWebGLRenderTarget)){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ct=Ct[Bt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){yt.bindFramebuffer(z.FRAMEBUFFER,Ct);try{const Vt=E.textures[St],ne=Vt.format,_e=Vt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+St);const zt=hh(Vt);if(zt.__formatReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-J&&nt>=0&&nt<=E.height-j&&z.readPixels(O,nt,J,j,ot.convert(ne),ot.convert(_e),Et)}finally{const Vt=Y!==null?Wt.get(Y).__webglFramebuffer:null;yt.bindFramebuffer(z.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(E,O,nt,J,j,Et,Bt,St=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ct=Ct[Bt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(O>=0&&O<=E.width-J&&nt>=0&&nt<=E.height-j){yt.bindFramebuffer(z.FRAMEBUFFER,Ct);const Vt=E.textures[St],ne=Vt.format,_e=Vt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+St);const zt=hh(Vt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,xe),z.bufferData(z.PIXEL_PACK_BUFFER,Et.byteLength,z.STREAM_READ),z.readPixels(O,nt,J,j,ot.convert(ne),ot.convert(_e),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Qe=Y!==null?Wt.get(Y).__webglFramebuffer:null;yt.bindFramebuffer(z.FRAMEBUFFER,Qe);const Ie=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await gf(z,Ie,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,xe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Et),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(xe),z.deleteSync(Ie),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,nt=0){const J=Math.pow(2,-nt),j=Math.floor(E.image.width*J),Et=Math.floor(E.image.height*J),Bt=O!==null?O.x:0,St=O!==null?O.y:0;Zt.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,nt,0,0,Bt,St,j,Et),yt.unbindTexture()},this.copyTextureToTexture=function(E,O,nt=null,J=null,j=0,Et=0){let Bt,St,Ct,Vt,ne,_e,zt,xe,Qe;const Ie=E.isCompressedTexture?E.mipmaps[Et]:E.image;if(nt!==null)Bt=nt.max.x-nt.min.x,St=nt.max.y-nt.min.y,Ct=nt.isBox3?nt.max.z-nt.min.z:1,Vt=nt.min.x,ne=nt.min.y,_e=nt.isBox3?nt.min.z:0;else{const ye=Math.pow(2,-j);Bt=Math.floor(Ie.width*ye),St=Math.floor(Ie.height*ye),E.isDataArrayTexture?Ct=Ie.depth:E.isData3DTexture?Ct=Math.floor(Ie.depth*ye):Ct=1,Vt=0,ne=0,_e=0}J!==null?(zt=J.x,xe=J.y,Qe=J.z):(zt=0,xe=0,Qe=0);const Le=ot.convert(O.format),_n=ot.convert(O.type);let Gt;O.isData3DTexture?(Zt.setTexture3D(O,0),Gt=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Zt.setTexture2DArray(O,0),Gt=z.TEXTURE_2D_ARRAY):(Zt.setTexture2D(O,0),Gt=z.TEXTURE_2D),yt.activeTexture(z.TEXTURE0),yt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),yt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),yt.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);const En=yt.getParameter(z.UNPACK_ROW_LENGTH),Te=yt.getParameter(z.UNPACK_IMAGE_HEIGHT),us=yt.getParameter(z.UNPACK_SKIP_PIXELS),xn=yt.getParameter(z.UNPACK_SKIP_ROWS),er=yt.getParameter(z.UNPACK_SKIP_IMAGES);yt.pixelStorei(z.UNPACK_ROW_LENGTH,Ie.width),yt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ie.height),yt.pixelStorei(z.UNPACK_SKIP_PIXELS,Vt),yt.pixelStorei(z.UNPACK_SKIP_ROWS,ne),yt.pixelStorei(z.UNPACK_SKIP_IMAGES,_e);const Xi=E.isDataArrayTexture||E.isData3DTexture,ds=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const ye=Wt.get(E),dn=Wt.get(O),Qn=Wt.get(ye.__renderTarget),He=Wt.get(dn.__renderTarget);yt.bindFramebuffer(z.READ_FRAMEBUFFER,Qn.__webglFramebuffer),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let rn=0;rn<Ct;rn++)Xi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.get(E).__webglTexture,j,_e+rn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.get(O).__webglTexture,Et,Qe+rn)),z.blitFramebuffer(Vt,ne,Vt+Bt,ne+St,zt,xe,zt+Bt,xe+St,z.DEPTH_BUFFER_BIT,z.NEAREST);yt.bindFramebuffer(z.READ_FRAMEBUFFER,null),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||Wt.has(E)){const ye=Wt.get(E),dn=Wt.get(O);yt.bindFramebuffer(z.READ_FRAMEBUFFER,U),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let Qn=0;Qn<Ct;Qn++)Xi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ye.__webglTexture,j,_e+Qn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ye.__webglTexture,j),ds?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,dn.__webglTexture,Et,Qe+Qn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,dn.__webglTexture,Et),j!==0?z.blitFramebuffer(Vt,ne,Vt+Bt,ne+St,zt,xe,zt+Bt,xe+St,z.COLOR_BUFFER_BIT,z.NEAREST):ds?z.copyTexSubImage3D(Gt,Et,zt,xe,Qe+Qn,Vt,ne,Bt,St):z.copyTexSubImage2D(Gt,Et,zt,xe,Vt,ne,Bt,St);yt.bindFramebuffer(z.READ_FRAMEBUFFER,null),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ds?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Gt,Et,zt,xe,Qe,Bt,St,Ct,Le,_n,Ie.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Gt,Et,zt,xe,Qe,Bt,St,Ct,Le,Ie.data):z.texSubImage3D(Gt,Et,zt,xe,Qe,Bt,St,Ct,Le,_n,Ie):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Et,zt,xe,Bt,St,Le,_n,Ie.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Et,zt,xe,Ie.width,Ie.height,Le,Ie.data):z.texSubImage2D(z.TEXTURE_2D,Et,zt,xe,Bt,St,Le,_n,Ie);yt.pixelStorei(z.UNPACK_ROW_LENGTH,En),yt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Te),yt.pixelStorei(z.UNPACK_SKIP_PIXELS,us),yt.pixelStorei(z.UNPACK_SKIP_ROWS,xn),yt.pixelStorei(z.UNPACK_SKIP_IMAGES,er),Et===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Gt),yt.unbindTexture()},this.initRenderTarget=function(E){Wt.get(E).__webglFramebuffer===void 0&&Zt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Zt.setTextureCube(E,0):E.isData3DTexture?Zt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Zt.setTexture2DArray(E,0):Zt.setTexture2D(E,0),yt.unbindTexture()},this.resetState=function(){tt=0,G=0,Y=null,yt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}}function Px(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),a={},r={},o=i[0].morphTargetsRelative,l=new Be;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in a){const u=Su(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<r[h].length;++_)d.push(r[h][_][f]);const p=Su(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Su(i){let t,e,n,s=-1,a=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const r=new t(a),o=new Je(r,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const _=h.getComponent(f,p);o.setComponent(f+u,p,_)}}else r.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const Ee=Math.PI,Oe=Ee*2,Lx=typeof document<"u"&&typeof document.createElement=="function",S={sun:16763755,coral:16739162,flamingo:16732058,aqua:3070152,mint:10217668,cream:16774108,sand:15979426,navy:1319741,asphalt:4871528,lilac:13215723,sandHot:16375732,sandWet:13213032,foam:16775404,white:16775920,trunk:10120778,trunkDark:8148024,trunkLight:11568215,coco:6111016,leaf:5226383,leafLight:10217668,leafDark:2916195,wetRoad:3949909,glassDark:1981023,glassBlue:5211821,metal:9411240,wood:11041615,woodDark:8213813,neonPink:16732058,neonAqua:3070152,neonGold:16763755};function Vi(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,1|e),e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function wu(i,t,e){return i<t?t:i>e?e:i}const Fr=new Ht,Nr={h:0,s:0,l:0};function Qt(i,t=0,e=0,n=0){return Fr.setHex(i),Fr.getHSL(Nr,$e),Fr.setHSL((Nr.h+t+1)%1,wu(Nr.s+e,0,1),wu(Nr.l+n,0,1),$e),Fr.getHex($e)}const Eu=new Map;function Dx(i){let t=Eu.get(i);return t===void 0&&(t=new Ht().setHex(i),Eu.set(i,t)),t}const Tu=[S.cream,Qt(S.cream,.015,.08,.015),Qt(S.coral,0,-.34,.15),Qt(S.coral,.02,-.42,.21),Qt(S.mint,0,-.3,.1),Qt(S.mint,-.02,-.38,.19),Qt(S.lilac,0,-.2,.06),Qt(S.aqua,0,-.36,.17),Qt(S.sun,0,-.32,.09),Qt(S.flamingo,0,-.44,.19),Qt(S.sand,0,-.12,.05),Qt(S.navy,0,-.58,.56),Qt(S.aqua,.03,-.28,.08),Qt(S.lilac,.03,-.1,.12)],go=[S.navy,S.coral,S.aqua,S.flamingo,S.cream,S.sun,S.mint,S.lilac],Au=[S.coral,S.mint,S.cream,S.aqua,S.flamingo,S.sun,S.lilac,S.navy],ss=[Qt(S.lilac,0,-.24,.02),Qt(S.aqua,.02,-.4,.12),Qt(S.cream,0,-.05,-.04),Qt(S.coral,.01,-.5,.16),Qt(S.navy,0,-.42,.42)],_o=[S.coral,S.mint,S.cream,S.aqua,S.flamingo,S.sun,Qt(S.lilac,0,0,.04)],Ru=[S.coral,S.aqua,S.flamingo,S.sun,S.mint,S.cream,S.lilac];function As(i,t){if(!Lx)return null;const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return n?{canvas:e,ctx:n}:null}function Rs(i){if(!i)return null;const t=new Ja(i);return t.colorSpace=$e,t.wrapS=Ga,t.wrapT=Ga,t.anisotropy=4,t.generateMipmaps=!0,t.minFilter=Bi,t}function fa(i,t,e,n,s,a,r){for(let o=0;o<s;o++){const l=n()*t,c=n()*e,h=1+n()*2,u=r?255:0;i.fillStyle=`rgba(${u},${u},${u},${(n()*a).toFixed(3)})`,i.fillRect(l,c,h,h)}}function Ix(){const i=As(256,256);if(!i)return null;const{canvas:t,ctx:e}=i,n=Vi(7);e.fillStyle="#fff3dc",e.fillRect(0,0,256,256);const s=e.createLinearGradient(28,22,228,236);return s.addColorStop(0,"#4f86ad"),s.addColorStop(.42,"#22405f"),s.addColorStop(1,"#152b44"),e.fillStyle=s,e.fillRect(22,22,212,212),e.save(),e.beginPath(),e.rect(22,22,212,212),e.clip(),e.fillStyle="rgba(240,252,255,0.22)",e.beginPath(),e.moveTo(44,22),e.lineTo(120,22),e.lineTo(40,234),e.lineTo(-20,234),e.closePath(),e.fill(),e.fillStyle="rgba(255,243,220,0.10)",e.beginPath(),e.moveTo(150,22),e.lineTo(196,22),e.lineTo(150,234),e.lineTo(104,234),e.closePath(),e.fill(),e.restore(),e.fillStyle="#fff3dc",e.fillRect(122,22,12,212),e.fillRect(22,118,212,12),e.strokeStyle="rgba(20,35,61,0.55)",e.lineWidth=3,e.strokeRect(22,22,212,212),e.strokeStyle="rgba(20,35,61,0.35)",e.lineWidth=2,e.strokeRect(8,8,240,240),fa(e,256,256,n,240,.05,!1),Rs(t)}const Fx=16,Nx=[{text:"TIKI TIKI",sub:"COCKTAILS",bg:"#ff6b5a",fg:"#fff3dc",edge:"#ffcb6b",glow:"#ff9a72"},{text:"PELICAN ARMS",sub:"ROOMS & GIN",bg:"#14233d",fg:"#ffcb6b",edge:"#2ed8c8",glow:"#2ed8c8"},{text:"SUNNYSIDE",sub:"CAFE 24H",bg:"#9be8c4",fg:"#14233d",edge:"#14233d",glow:"#fff3dc"},{text:"BEAK FM 88.8",sub:"ALL VICE, ALL DAY",bg:"#ff4f9a",fg:"#fff3dc",edge:"#ffcb6b",glow:"#ff8ec2"},{text:"MARLIN ROW",sub:"SEAFOOD",bg:"#2ed8c8",fg:"#14233d",edge:"#14233d",glow:"#9be8c4"},{text:"THE PERCH",sub:"SAFEHOUSE",bg:"#14233d",fg:"#ff6b5a",edge:"#ffcb6b",glow:"#ff6b5a"},{text:"PIER 9",sub:"CARNIVAL",bg:"#ffcb6b",fg:"#ff6b5a",edge:"#14233d",glow:"#fff3dc"},{text:"CASA CORAL",sub:"MOTEL · VACANCY",bg:"#c9a7eb",fg:"#14233d",edge:"#fff3dc",glow:"#fff3dc"},{text:"SURF SHACK",sub:"BOARDS & BIKES",bg:"#fff3dc",fg:"#2ed8c8",edge:"#ff6b5a",glow:"#9be8c4"},{text:"TACOS PELICANO",sub:"OPEN LATE",bg:"#ff6b5a",fg:"#fff3dc",edge:"#14233d",glow:"#ffcb6b"},{text:"PELICAN MOTEL",sub:"SWIM · EAT · NAP",bg:"#14233d",fg:"#ffcb6b",edge:"#ff4f9a",glow:"#ffcb6b"},{text:"BAIT & TACKLE",sub:"ICE · BEER",bg:"#2ed8c8",fg:"#fff3dc",edge:"#14233d",glow:"#9be8c4"},{text:"SEA BREEZE",sub:"HOTEL",bg:"#9be8c4",fg:"#14233d",edge:"#ff4f9a",glow:"#fff3dc"},{text:"FERRIS",sub:"RIDE THE WHEEL",bg:"#ff4f9a",fg:"#ffcb6b",edge:"#fff3dc",glow:"#ffcb6b"},{text:"BIKES 4 RENT",sub:"NO DEPOSIT",bg:"#c9a7eb",fg:"#fff3dc",edge:"#14233d",glow:"#ff4f9a"},{text:"GULLS DINER",sub:"FRIES · SHAKES",bg:"#ffcb6b",fg:"#14233d",edge:"#ff6b5a",glow:"#fff3dc"}];function Ux(){const i=As(2048,1024);if(!i)return null;const{canvas:t,ctx:e}=i,n=512,s=256,a=Vi(31);for(let r=0;r<Fx;r++){const o=Nx[r],l=r%4*n,c=Math.floor(r/4)*s;e.save(),e.beginPath(),e.rect(l,c,n,s),e.clip(),e.fillStyle=o.bg,e.fillRect(l,c,n,s);const h=e.createLinearGradient(l,c,l,c+s);h.addColorStop(0,"rgba(255,255,255,0.14)"),h.addColorStop(1,"rgba(0,0,0,0.20)"),e.fillStyle=h,e.fillRect(l,c,n,s),e.strokeStyle=o.edge,e.lineWidth=12,e.strokeRect(l+16,c+16,n-32,s-32),e.strokeStyle="rgba(20,35,61,0.35)",e.lineWidth=3,e.strokeRect(l+30,c+30,n-60,s-60),e.textAlign="center",e.textBaseline="middle";let u=108;for(e.font=`bold ${u}px Impact, 'Arial Black', 'Helvetica Neue', sans-serif`;e.measureText(o.text).width>n-84&&u>34;)u-=4,e.font=`bold ${u}px Impact, 'Arial Black', 'Helvetica Neue', sans-serif`;e.shadowColor=o.glow,e.shadowBlur=26,e.fillStyle=o.fg,e.fillText(o.text,l+n/2,c+s/2-22),e.shadowBlur=10,e.fillText(o.text,l+n/2,c+s/2-22),e.shadowBlur=0,e.font="bold 30px 'Helvetica Neue', sans-serif",e.fillStyle=o.edge,e.shadowColor="rgba(0,0,0,0.5)",e.shadowBlur=6,e.fillText(o.sub,l+n/2,c+s-58),e.shadowBlur=0;for(let f=0;f<26;f++){const d=f/26,p=l+16+d*(n-32);e.fillStyle=f%2?o.edge:o.glow,e.beginPath(),e.arc(p,c+16,4,0,Oe),e.arc(l+16,c+16+d*(s-32),4,0,Oe),e.arc(l+n-16,c+16+d*(s-32),4,0,Oe),e.arc(p,c+s-16,4,0,Oe),e.fill()}fa(e,n,s,a,120,.05,!1),e.restore()}return Rs(t)}function kx(){const i=As(256,256);if(!i)return null;const{canvas:t,ctx:e}=i,n=Vi(77);e.fillStyle="#e9d8bd",e.fillRect(0,0,256,256);for(let s=0;s<2;s++)for(let a=0;a<2;a++){const r=.9+n()*.16;e.fillStyle=`rgba(255,250,240,${(.05+(r-.9)*.6).toFixed(3)})`,e.fillRect(a*128+4,s*128+4,120,120)}e.strokeStyle="rgba(120,108,92,0.55)",e.lineWidth=4;for(let s=0;s<=2;s++)e.beginPath(),e.moveTo(s*128,0),e.lineTo(s*128,256),e.moveTo(0,s*128),e.lineTo(256,s*128),e.stroke();e.strokeStyle="rgba(255,255,255,0.20)",e.lineWidth=2;for(let s=0;s<=2;s++)e.beginPath(),e.moveTo(s*128+4,0),e.lineTo(s*128+4,256),e.moveTo(0,s*128+4),e.lineTo(256,s*128+4),e.stroke();return fa(e,256,256,n,1600,.07,!1),fa(e,256,256,n,700,.06,!0),Rs(t)}function Bx(){const i=As(512,256);if(!i)return null;const{canvas:t,ctx:e}=i,n=Vi(1234);e.fillStyle="#9c7247",e.fillRect(0,0,512,256);const s=8,a=256/s;for(let r=0;r<s;r++){const o=.86+n()*.3;e.fillStyle=`rgba(${Math.round(196*o)},${Math.round(146*o)},${Math.round(92*o)},1)`,e.fillRect(0,r*a+1,512,a-2);for(let l=0;l<26;l++){const c=r*a+2+n()*(a-4),h=n()*512,u=18+n()*90;e.fillStyle=`rgba(90,62,36,${(.04+n()*.09).toFixed(3)})`,e.fillRect(h,c,u,1+n()*1.5)}e.fillStyle="rgba(58,38,20,0.55)",e.fillRect(0,r*a,512,2)}e.fillStyle="rgba(58,38,20,0.4)";for(let r=0;r<9;r++){const o=12+n()*488;e.fillRect(o,n()*256,2,a)}return Rs(t)}function Ox(){const i=As(256,512);if(!i)return null;const{canvas:t,ctx:e}=i,n=Vi(2024);e.fillStyle="#4a5568",e.fillRect(0,0,256,512);for(let r=0;r<22;r++)e.fillStyle=`rgba(${r%2?"30,36,48":"110,122,138"},${(.04+n()*.06).toFixed(3)})`,e.fillRect(n()*256,n()*512,10+n()*120,8+n()*90);fa(e,256,512,n,9e3,.16,!1),fa(e,256,512,n,3500,.1,!0);const s=r=>(r+9)/18*512;e.fillStyle="rgba(255,243,220,0.82)",e.fillRect(0,s(-8.55)-3,256,6),e.fillRect(0,s(8.55)-3,256,6),e.fillStyle="rgba(255,203,107,0.9)",e.fillRect(0,s(-.28)-2,256,5),e.fillRect(0,s(.28)-2,256,5),e.fillStyle="rgba(255,248,236,0.7)";const a=48;for(let r=8;r<256;r+=128)e.fillRect(r,s(-4.5)-2,a,5),e.fillRect(r,s(4.5)-2,a,5);for(const r of[-6.4,-2.4,2.4,6.4])e.fillStyle="rgba(24,30,40,0.12)",e.fillRect(0,s(r)-16,256,32);return Rs(t)}function zx(){const i=As(256,128);if(!i)return null;const{canvas:t,ctx:e}=i,n=Vi(99);e.clearRect(0,0,256,128);for(let a=0;a<22;a++){const r=30+n()*196,o=42+n()*46,l=14+n()*40,c=e.createRadialGradient(r,o,0,r,o,l);c.addColorStop(0,"rgba(255,250,242,0.55)"),c.addColorStop(.55,"rgba(255,240,225,0.26)"),c.addColorStop(1,"rgba(255,235,220,0)"),e.fillStyle=c,e.beginPath(),e.arc(r,o,l,0,Oe),e.fill()}const s=Rs(t);return s&&(s.wrapS=s.wrapT=ai),s}function Gx(){const i=As(128,128);if(!i)return null;const{canvas:t,ctx:e}=i,n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(255,255,250,1)"),n.addColorStop(.25,"rgba(255,236,200,0.75)"),n.addColorStop(.55,"rgba(255,190,140,0.22)"),n.addColorStop(1,"rgba(255,170,120,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=Rs(t);return s&&(s.wrapS=s.wrapT=ai),s}function Hx(i){const t=new pn({vertexColors:!0,roughness:.78,metalness:.06});t.name="env.static";const e=new pn({vertexColors:!0,roughness:.86,metalness:.02,side:mn});e.name="env.double";const n=new kn({vertexColors:!0,toneMapped:!1});n.name="env.glow";const s=new pn({map:i.window,color:16777215,roughness:.18,metalness:.5,side:li});s.name="env.window";const a=new kn({map:i.window,color:16777215,toneMapped:!1,side:li});a.name="env.windowLit";const r=new kn({map:i.signs,color:16777215,toneMapped:!1,side:li});r.name="env.sign",i.signs||r.color.setHex(16763755);const o=new pn({map:i.road,color:16777215,roughness:.94,metalness:0});o.name="env.road",i.road||o.color.setHex(S.asphalt);const l=new pn({map:i.tile,color:16777215,roughness:.9,metalness:0});l.name="env.tile",i.tile||l.color.setHex(15325373);const c=new pn({map:i.plank,color:16777215,roughness:.88,metalness:0});c.name="env.plank",i.plank||c.color.setHex(11041615);const h=new kn({map:i.cloud,transparent:!0,depthWrite:!1,opacity:.92,toneMapped:!1,side:mn,fog:!1});return h.name="env.cloud",i.cloud||(h.opacity=0),{matStatic:t,matDouble:e,matGlow:n,matWindow:s,matWindowLit:a,matSign:r,matRoad:o,matTile:l,matPlank:c,matCloud:h}}const Gn=new Me,Ne=new Kn,Xe=new hi,Ue=new N,ke=new N,xo=new N,vd=new N(0,1,0);function bd(i,t,e,n,s,a,r,o,l){return Xe.set(n,s,a),Ne.setFromEuler(Xe),Ue.set(i,t,e),ke.set(r,o,l),Gn.compose(Ue,Ne,ke)}function Mc(i,t,e){const n=Object.keys(i.attributes);for(let a=0;a<n.length;a++){const r=n[a];r!=="position"&&r!=="normal"&&r!=="uv"&&i.deleteAttribute(r)}i.attributes.normal||i.computeVertexNormals();const s=i.attributes.position.count;if(i.attributes.uv||i.setAttribute("uv",new fe(new Float32Array(s*2),2)),e){const a=Dx(t),r=new Float32Array(s*3);for(let o=0;o<s;o++)r[o*3]=a.r,r[o*3+1]=a.g,r[o*3+2]=a.b;i.setAttribute("color",new fe(r,3))}if(!i.index){const a=new Uint32Array(s);for(let r=0;r<s;r++)a[r]=r;i.setIndex(new Je(a,1))}return i.clearGroups(),i}class Ye{constructor(t,e,n={}){this.name=t,this.material=e,this.paint=n.paint!==!1,this.castShadow=!!n.cast,this.receiveShadow=n.receive!==!1,this.parts=[]}add(t,e,n=0,s=0,a=0,r=0,o=0,l=0,c=1,h=1,u=1){const f=Mc(t,e,this.paint);return(n!==0||s!==0||a!==0||r!==0||o!==0||l!==0||c!==1||h!==1||u!==1)&&f.applyMatrix4(bd(n,s,a,r,o,l,c,h,u)),this.parts.push(f),f}box(t,e,n,s,a=0,r=0,o=0,l=0,c=0,h=0){return this.add(new Zn(e,n,s),t,a,r,o,l,c,h)}cyl(t,e,n,s,a,r=0,o=0,l=0,c=0,h=0,u=0,f=!1){return this.add(new wn(e,n,s,a,1,f),t,r,o,l,c,h,u)}cone(t,e,n,s,a=0,r=0,o=0,l=0,c=0,h=0){return this.add(new $n(e,n,s),t,a,r,o,l,c,h)}sphere(t,e,n=0,s=0,a=0,r=7,o=5){return this.add(new Mn(e,r,o),t,n,s,a)}beam(t,e,n,s,a,r,o,l,c=6){const h=a-e,u=r-n,f=o-s,d=Math.sqrt(h*h+u*u+f*f);if(d<.001)return null;const p=new wn(l,l,d,c,1,!0);xo.set(h,u,f).normalize(),Ne.setFromUnitVectors(vd,xo),Ue.set((e+a)*.5,(n+r)*.5,(s+o)*.5),ke.set(1,1,1);const _=Mc(p,t,this.paint);return _.applyMatrix4(Gn.compose(Ue,Ne,ke)),this.parts.push(_),_}merge(){if(this.parts.length===0)return null;const t=Px(this.parts,!1);for(let e=0;e<this.parts.length;e++)this.parts[e].dispose();return this.parts.length=0,t?(t.computeBoundingSphere(),t):null}build(){const t=this.merge();if(!t)return null;const e=new De(t,this.material);return e.name="env."+this.name,e.castShadow=this.castShadow,e.receiveShadow=this.receiveShadow,e.matrixAutoUpdate=!1,e.updateMatrix(),e}}function _i(i,t,e=1,n=1){const s=new Vn(i,t);if(s.rotateX(-Ee/2),e!==1||n!==1){const a=s.attributes.uv;for(let r=0;r<a.count;r++)a.setXY(r,a.getX(r)*e,a.getY(r)*n)}return s}function sa(i,t,e,n,s,a,r,o,l){const c=new Be;return c.setAttribute("position",new fe([i,t,e,n,s,a,r,o,l],3)),c.setAttribute("uv",new fe([0,0,1,0,.5,1],2)),c.computeVertexNormals(),c}function Vx(i,t,e,n,s,a,r,o,l,c,h,u){const f=new Be;return f.setAttribute("position",new fe([i,t,e,n,s,a,r,o,l,c,h,u],3)),f.setAttribute("uv",new fe([0,0,1,0,1,1,0,1],2)),f.setIndex([0,1,2,0,2,3]),f.computeVertexNormals(),f}function Wx(i,t,e,n,s,a,r,o){const l=r+1,c=new Float32Array(l*2*3),h=new Float32Array(l*2*2),u=[];for(let d=0;d<l;d++){const p=d/r,_=p*e,g=(s*p-a*p*p)*e,m=n*(.32+Math.sin(Math.min(1,p*1.08)*Ee*.82)*.95)*(1-p*.35);for(let v=0;v<2;v++){const w=v===0?-1:1,M=(d*2+v)*3;c[M]=w*m*.5,c[M+1]=g+.02+Math.abs(w)*0,c[M+2]=_;const T=(d*2+v)*2;h[T]=v,h[T+1]=p}if(d<r){const v=d*2;u.push(v,v+1,v+2,v+1,v+3,v+2)}}const f=new Be;return f.setAttribute("position",new Je(c,3)),f.setAttribute("uv",new Je(h,2)),f.setIndex(u),f.computeVertexNormals(),i.add(f,t,0,0,0,o,0,0)}function Xx(i,t){const e=Vi(t),n=new Ye("palmPart",null,{paint:!0}),s=i==="fan",a=s?5:8,r=s?3.7:8.8,o=s?.45:1.75,l=s?.26:.36,c=s?.17:.2;for(let _=0;_<a;_++){const g=_/a,m=(_+1)/a,v=o*g*g,w=r*g,M=o*m*m,T=r*m,A=M-v,x=T-w,b=Math.sqrt(A*A+x*x)+.05,D=l+(c-l)*g,R=l+(c-l)*m;xo.set(A,x,0).normalize(),Ne.setFromUnitVectors(vd,xo),Ue.set((v+M)*.5,(w+T)*.5,0),ke.set(1,1,1);const F=new wn(R,D,b,7,1,!0),B=Mc(F,_%2?S.trunk:S.trunkLight,!0);B.applyMatrix4(Gn.compose(Ue,Ne,ke)),n.parts.push(B),_<a-1&&n.add(new wn(R*1.28,R*1.28,.12,7,1,!0),S.trunkDark,M,T,0,0,0,0)}const h=o,u=r;n.sphere(S.leafDark,s?.34:.4,h,u,0,6,4);const f=s?2:3;for(let _=0;_<f;_++){const g=_/f*Oe+.7;n.sphere(S.coco,.19,h+Math.cos(g)*.34,u-.22,Math.sin(g)*.34,6,4)}const d=s?11:13;for(let _=0;_<d;_++){const g=_/d*Oe+e()*.12,m=_%3===0?S.leafLight:_%3===1?S.leaf:S.leafDark,v=(s?2.5:3.4)*(.82+e()*.36),A=Wx(n,m,v,s?.62:.46,s?.26:.34,s?.72:1.15,5,0);if(A){const x=bd(h,u,0,0,g,0,1,1,1);A.applyMatrix4(x)}}return n.merge()}function qx(){const i=new Ye("gullPart",null,{paint:!0});return i.add(new ua(.34,0),S.white,0,0,0,0,0,0,1,.7,1.9),i.add(new ua(.17,0),S.cream,0,.06,.52),i.add(new $n(.07,.3,4),S.sun,0,.02,.86,Ee/2,0,0),i.add(sa(0,0,.12,.95,.06,-.18,0,0,-.28),S.white),i.add(sa(0,0,.12,-.95,.06,-.18,0,0,-.28),S.white),i.add(sa(0,.02,-.3,.24,.02,-.78,-.24,.02,-.78),S.cream),i.merge()}function Yx(){const i=new Ye("gondolaPart",null,{paint:!0});return i.beam(S.metal,0,0,0,0,-.62,0,.05,4),i.box(S.coral,1.5,.14,1.25,0,-.7,0),i.box(S.cream,1.24,.62,.98,0,-1,0),i.box(S.navy,.9,.34,.9,0,-.92,0),i.add(new $n(1.02,.42,4),S.flamingo,0,-.5,0,0,Ee/4,0),i.sphere(S.sun,.13,0,-.6,.66,5,3),i.sphere(S.sun,.13,0,-.6,-.66,5,3),i.merge()}function Zx(i){const t=Vi(i),e=new Ye("boatPart",null,{paint:!0}),n=t()>.5?S.cream:S.white,s=t()>.5?S.coral:S.aqua;return e.add(new Zn(1.9,.72,5.4),n,0,.1,0),e.add(new Zn(2,.2,5.5),s,0,.42,0),e.add(sa(0,.44,3.5,-.98,.44,2.4,.98,.44,2.4),n),e.add(sa(0,-.2,2.4,-.98,-.2,2.4,0,.1,3.5),S.navy),e.box(S.navy,.24,.26,1.5,0,-.2,0),e.box(S.cream,1.2,.9,1.6,0,.85,-1.1),e.box(S.aqua,1.24,.28,1.64,0,1.06,-1.1),e.beam(S.wood,0,.5,.4,0,5.2,.4,.07,5),e.add(sa(0,5,.42,0,1.6,.42,1.9,1.3,.42),t()>.5?S.cream:S.coral),e.add(new wn(.02,.02,.9,4),S.metal,0,5.4,.4),e.merge()}function $x(){const i=new Ye("buoyPart",null,{paint:!0});return i.add(new ua(.6,0),S.coral,0,0,0,0,0,0,1,.8,1),i.add(new wn(.5,.5,.16,8),S.cream,0,.18,0),i.beam(S.metal,0,.4,0,0,1.3,0,.04,4),i.sphere(S.sun,.13,0,1.36,0,5,3),i.merge()}function Kx(i){const t=new Ye("flagPart",null,{paint:!0});return t.add(Vx(0,0,0,1.9,0,0,1.9,1.15,0,0,1.15,0),i),t.merge()}const ce={xMin:-560,xMax:560,cityFrontZ:-13,boardwalkZ0:13,waterY:-.36,pierX:310,pierZMin:18,pierZMax:78,pierHalfW:4.6,pierDeckY:.19},Nn=[-420,-300,-180,-60,60,180,300,420],Cu=7;function yn(i,t,e,n,s){const a=Math.round(Math.min(t,e)*100)/100,r=Math.round(Math.max(t,e)*100)/100,o=Math.round(Math.min(n,s)*100)/100,l=Math.round(Math.max(n,s)*100)/100;r-a<.04||l-o<.04||i.colliders.push({minX:a,maxX:r,minZ:o,maxZ:l})}function Md(i,t,e,n){i.circles.push({x:Math.round(t*100)/100,z:Math.round(e*100)/100,r:Math.round(n*100)/100})}function os(i,t,e,n,s,a,r,o,l){i.windows.push({x:t,y:e,z:n,ry:s,w:a,h:r,lit:!!o,tint:l})}function Bn(i,t,e,n,s,a,r=0){i.signs.push({x:t,y:e,z:n,w:s,h:s*.5,cell:a,ry:r})}function Ur(i,t,e,n,s,a,r,o=1,l=1){i.add(_i(e,n,o,l),t,s,a,r)}function ul(i,t,e,n,s,a,r,o){const l=e*.5,c=new Be;c.setAttribute("position",new fe([n-l,r,s,n+l,r,s,n+l,o,a,n-l,o,a],3)),c.setAttribute("uv",new fe([0,0,e,0,e,1,0,1],2)),c.setIndex([0,2,1,0,3,2]),c.computeVertexNormals(),i.add(c,t)}function Kc(i,t){return t<-190?i.B.city0:t<180?i.B.city1:i.B.city2}function Jx(i){const t=i.B,e=i.rng,n=i.group,s=new De(_i(1160,18,1160/16,1),i.mats.matRoad);s.position.set(0,0,0),s.name="env.roadSurface",s.receiveShadow=!0,s.matrixAutoUpdate=!1,s.updateMatrix(),n.add(s),i.roadMesh=s;for(const u of Nn){Ur(t.ground,S.asphalt,14,53,u,.004,-35.5);for(const d of[-1,1])i.B.tile.add(_i(1.6,49,.8,24.5),16777215,u+d*6.2,.1,-37.5),t.ground.box(S.cream,.22,.16,49,u+d*5.32,.08,-37.5);for(let d=-16;d>-60;d-=5.5)t.ground.box(S.cream,.16,.02,2.4,u,.014,d);const f=6;for(let d=0;d<f;d++){const p=(d-(f-1)/2)*1.35;t.ground.box(S.foam,.72,.022,15.4,u+p,.014,0)}t.ground.box(S.foam,.45,.022,7.6,u-6.2,.014,-4.7),t.ground.box(S.foam,.45,.022,7.6,u+6.2,.014,4.7);for(let d=0;d<4;d++)t.ground.box(S.foam,11.6,.022,.62,u,.014,-14.4-d*1.35)}for(let u=0;u<6;u++){const f=(u-2.5)*1.35;t.ground.box(S.foam,.72,.022,15.4,ce.pierX+f,.014,0)}const a=Nn.map(u=>[u-6.5,u+6.5]),r=[];let o=ce.xMin-10;for(const[u,f]of a)u>o&&r.push([o,u]),o=f;r.push([o,ce.xMax+10]);for(const[u,f]of r){const d=f-u,p=(u+f)*.5;t.ground.box(S.cream,d,.18,.44,p,.09,-9),t.ground.box(S.cream,d,.18,.44,p,.09,9)}t.ground.box(S.woodDark,1140,.16,.3,0,.06,ce.boardwalkZ0+.1);const l=[];let c=ce.xMin;for(const[u,f]of a)u>c&&l.push([c,u]),c=f;l.push([c,ce.xMax]);for(const[u,f]of l){const d=f-u;d<.5||i.B.tile.add(_i(d,4,d/2,2),16777215,(u+f)*.5,.12,-11)}i.B.tile.add(_i(1140,4,570,2),16777215,0,.12,11);for(const u of[-330,-150,60,240,470])i.B.tile.add(_i(2.6,5.4,1.3,2.7),16777215,u,.03,15.8);for(let u=0;u<16;u++){const f=-520+e()*1040,d=(e()*2-1)*7.4;t.ground.add(new Eo(.46,10),S.wetRoad,f,.012,d,-Ee/2,0,0)}for(let u=0;u<4;u++)t.ground.box(S.cream,.14,.02,4.6,-84+u*3,.012,11.2);Ur(t.ground,S.sand,1160,14.5,0,-.02,25.25),Ur(t.ground,S.sandHot,1160,9.9,0,-.005,37.45),Ur(t.ground,S.sand,1160,3.2,0,-.03,16.6),ul(t.ground,S.sandWet,1160,0,42.4,45.6,-.03,-.4),ul(t.ground,S.foam,1160,0,43.1,43.75,-.055,-.1),ul(t.ground,Qt(S.foam,0,-.1,-.05),1160,0,44.4,44.9,-.16,-.24);const h=new De(_i(1160,5,1160/4,5/4),i.mats.matPlank);h.position.set(0,.13,15.5),h.receiveShadow=!0,h.name="env.boardwalk",h.matrixAutoUpdate=!1,h.updateMatrix(),n.add(h)}function Xn(i,t,e,n,s=0){const a=i.rng,r=t==="fan"?.82+a()*.4:.82+a()*.5,o={x:e,z:n,y:s,ry:a()*Oe,sx:r*(.9+a()*.2),sy:r,phase:a()*Oe,amp:(t==="fan"?.01:.016)+a()*.026};t==="fan"?i.palmsFan.push(o):i.palmsTall.push(o),Md(i,e,n,.3*r+.08)}function Qx(i){const t=i.rng,e=(n,s=9)=>Nn.some(a=>Math.abs(n-a)<s);for(let n=-548;n<=548;n+=24){const s=n+(t()-.5)*3;e(s,10)||s>-86&&s<-56||Xn(i,t()<.16?"fan":"tall",s,-12.55)}for(let n=-536;n<=548;n+=27){const s=n+(t()-.5)*4;e(s,8)||Math.abs(s-ce.pierX)<7||Xn(i,t()<.2?"fan":"tall",s,12.55)}for(let n=-540;n<=540;n+=33){const s=n+(t()-.5)*6;Math.abs(s-ce.pierX)<8||Xn(i,t()<.3?"fan":"tall",s,17.1+t()*.8)}for(let n=0;n<34;n++){const s=-540+t()*1080,a=21+t()*17;Math.abs(s-ce.pierX)<8&&a<46||Math.abs(s+70)<12&&a<26||Xn(i,t()<.45?"fan":"tall",s,a)}Xn(i,"tall",ce.pierX-6.4,19.6),Xn(i,"tall",ce.pierX+6.4,19.6),Xn(i,"fan",ce.pierX-7.2,24.6),Xn(i,"fan",ce.pierX+7.2,24.6),Xn(i,"tall",-84.5,-15.2),Xn(i,"fan",-68.5,-25.2),Xn(i,"tall",-85.5,-25.5);for(let n=0;n<16;n++){const s=-520+t()*1040;e(s,11)||Xn(i,"fan",s,-12.1)}}function jx(i,t,e){const n=i.rng,s=i.B.props,a=_o[n()*_o.length|0],r=-.1+n()*.2,o=-.1+n()*.2;s.cyl(S.cream,.045,.055,2.2,5,t,1.05,e,o,0,r),s.add(new $n(1.75,.8,8,1,!1),a,t,2.35,e,o+.3,n()*Oe,r),s.add(new $n(1.78,.12,8,1,!0),Qt(a,0,0,.18),t,2.72,e,o+.3,0,r);const l=Ru[n()*Ru.length|0];if(s.box(l,1,.03,1.9,t+1.4,.02,e+1.1,0,n()*Oe,0),n()<.55){const c=n()>.5?S.coral:S.aqua;s.box(c,.62,.09,.7,t-1.7,.42,e-.4,0,0,0),s.box(c,.62,.62,.09,t-1.7,.72,e-.78,-.3,0,0),s.box(S.metal,.06,.42,.06,t-1.95,.21,e-.1),s.box(S.metal,.06,.42,.06,t-1.45,.21,e-.1)}}function t2(i,t,e){const n=i.B.structure,s=i.rng,a=s()>.5?S.coral:S.aqua;for(const r of[-1.3,1.3])for(const o of[-1.3,1.3])n.beam(S.cream,t+r*1.15,0,e+o*1.15,t+r*1.05,2.4,e+o*1.05,.12,5);n.box(S.cream,3.5,.22,3.5,t,2.5,e),n.box(a,2.4,1.5,2.2,t,3.35,e),n.box(S.navy,2.46,.5,2.26,t,3.1,e),os(i,t+0,3.5,e+1.13,0,1,.9,!1,Qt(S.glassBlue,0,0,.1)),n.add(new $n(1.95,.7,4),S.mint,t,4.45,e,0,Ee/4,0);for(const[r,o]of[[-1.7,0],[1.7,0],[0,-1.7],[0,1.7]])n.beam(S.cream,t+r,2.6,e+o,t+r,3.3,e+o,.05,4);n.box(S.cream,3.5,.08,3.5,t,3.25,e),n.box(S.wood,1.3,.14,3.2,t-1.6,1.35,e+2.4,.33,0,0),n.beam(S.wood,t-2.6,.2,e+3.6,t-1.6,2.2,e+1.2,.05,4),yn(i,t-1.9,t+1.9,e-1.9,e+1.9)}function e2(i,t,e,n,s){const a=i.B.structure,r=i.rng;a.box(n,6.2,2.5,2.4,t,1.85,e),a.box(Qt(n,0,-.1,-.12),2,1.9,2.35,t+4,1.35,e),a.box(S.navy,2.06,.5,2.4,t+4,2,e),a.box(Qt(S.glassBlue,0,0,.24),1.6,.8,.06,t+4,1.85,e-1.2),a.box(S.navy,3,1.15,.1,t-.4,1.9,e-1.24),a.box(S.sun,2.7,.85,.08,t-.4,1.9,e-1.3),a.box(_o[r()*_o.length|0],3.6,.12,1.5,t-.4,2.75,e-1.85,.24,0,0);for(const o of[-2.1,2.3])for(const l of[-1.15,1.15])a.cyl(S.navy,.42,.42,.24,8,t+o,.42,e+l,0,0,Ee/2),a.cyl(S.metal,.2,.2,.28,6,t+o,.42,e+l,0,0,Ee/2);a.box(S.navy,5.6,.24,.3,t,.42,e-1.28),a.box(S.navy,5.6,.24,.3,t,.42,e+1.28),a.box(S.metal,1.2,.4,1,t-2,3.3,e),a.box(S.metal,.6,.6,.6,t+1.6,3.4,e+.3),a.box(S.cream,3.6,1.8,.16,t-.4,4.1,e-.2),Bn(i,t-.4,4.1,e-.09,3.3,s,0),yn(i,t-3.3,t+5.1,e-1.4,e+1.4)}function n2(i,t,e){const n=i.B.fine;n.cyl(S.wood,.1,.12,2.6,6,t-4.2,1.3,e),n.cyl(S.wood,.1,.12,2.6,6,t+4.2,1.3,e);for(let s=0;s<7;s++)n.box(S.cream,8.4,.035,.035,t,2.05+s*.16,e);for(let s=0;s<11;s++)n.box(S.cream,.035,1.05,.035,t-4+s*.8,2.5,e);n.box(S.coral,8.5,.09,.05,t,3.12,e),yn(i,t-4.4,t-4,e-.2,e+.2),yn(i,t+4,t+4.4,e-.2,e+.2)}function i2(i){const t=i.rng,e=i.B.props,n=i.B.fine;let s=0,a=0;for(;s<30&&a++<400;){const o=-535+t()*1070,l=20.5+t()*18;Math.abs(o-ce.pierX)<10||Math.abs(o+70)<9&&l<27||Math.abs(o-70)<6.5&&l<28||Math.abs(o-55)<9||Math.abs(o+215)<9||Math.abs(o-455)<9||(jx(i,o,l),s++)}for(const o of[-330,-120,150,440])t2(i,o,30.5);const r=[{x:-215,z:20.4,color:Qt(S.cream,0,-.02,0),cell:9},{x:55,z:20.8,color:Qt(S.coral,0,-.2,.12),cell:15},{x:455,z:20.2,color:Qt(S.aqua,0,-.25,.15),cell:2}];for(const o of r)e2(i,o.x,o.z,o.color,o.cell);for(const o of[-140,260])n2(i,o,31);for(let o=0;o<24;o++){const l=-530+t()*1060,c=18.6+t()*2.2;if(Math.abs(l-ce.pierX)<8)continue;const h=.5+t()*.7;n.add(new ia(h,0),t()<.5?S.leaf:S.leafDark,l,h*.7,c,0,t()*Oe,0),n.add(new ia(h*.7,0),S.leafLight,l+.7,h*.5,c+.4,0,0,0)}for(let o=0;o<20;o++){const l=-520+t()*1040;Nn.some(c=>Math.abs(l-c)<10)||n.add(new ia(.45+t()*.4,0),t()<.5?S.flamingo:S.lilac,l,1.4+t()*2.4,-13.4,0,t()*Oe,0)}for(const[o,l]of[[-300,12],[-100,6],[130,2],[380,0]])e.box(S.wood,.16,2.4,.16,o-.9,1.2,15.9),e.box(S.wood,.16,2.4,.16,o+.9,1.2,15.9),e.box(S.navy,2.4,1.35,.14,o,1.85,15.9),Bn(i,o,1.85,15.95,2.2,l,0);for(let o=0;o<7;o++){const l=-460+t()*920;if(Math.abs(l-ce.pierX)<10)continue;const c=16.4,h=t()<.5?S.coral:S.aqua;e.box(h,.5,.12,1.15,l,.52,c,0,t()*.5,0),e.cyl(S.navy,.22,.22,.1,7,l,.24,c-.5,0,0,Ee/2),e.cyl(S.navy,.22,.22,.1,7,l,.24,c+.5,0,0,Ee/2),e.beam(S.metal,l,.55,c-.5,l,1.1,c-.62,.04,4),e.box(S.navy,.5,.07,.09,l,1.1,c-.62,0,.2,0)}}function s2(i){const t=i.rng,e=i.B,n=e.ground,s=e.fine,a=e.glow,r=o=>Nn.some(l=>Math.abs(o-l)<9);for(let o=-528;o<=528;o+=32){r(o)||(n.cyl(S.navy,.075,.13,7.4,6,o,3.7,-11.2),n.beam(S.navy,o,7.1,-11.2,o,7.35,-11.2+1.7,.055,5),n.box(S.navy,.5,.16,.34,o,7.32,-11.2+1.78),a.box(S.sun,.42,.1,.26,o,7.24,-11.2+1.78));const l=o+16;!r(l)&&Math.abs(l-ce.pierX)>6&&(n.cyl(S.navy,.075,.13,7.4,6,l,3.7,11.2),n.beam(S.navy,l,7.1,11.2,l,7.35,11.2-1.7,.055,5),n.box(S.navy,.5,.16,.34,l,7.32,11.2-1.78),a.box(S.sun,.42,.1,.26,l,7.24,11.2-1.78))}for(let o=22;o<=76;o+=9)for(const l of[-1,1]){const c=ce.pierX+l*(ce.pierHalfW-.4);n.cyl(S.navy,.06,.09,3.4,5,c,1.9,o),a.box(S.sun,.22,.34,.22,c,3.75,o)}for(let o=0;o<22;o++){const l=-510+t()*1020;if(Nn.some(f=>Math.abs(l-f)<10))continue;const c=o%2===0,h=c?-12.1:12.1,u=t()<.5?S.wood:S.coral;s.box(u,1.9,.1,.55,l,.62,h),s.box(u,1.9,.55,.1,l,.92,h+(c?.25:-.25),c?.12:-.12,0,0),s.box(S.navy,.09,.5,.42,l-.75,.35,h),s.box(S.navy,.09,.5,.42,l+.75,.35,h)}for(let o=0;o<12;o++){const l=-500+t()*1e3;if(Nn.some(h=>Math.abs(l-h)<10))continue;const c=o%2===0?-11.9:11.9;s.cyl(S.coral,.17,.21,.62,7,l,.43,c),s.add(new Mn(.18,6,4),S.coral,l,.78,c),s.box(S.coral,.5,.1,.14,l,.6,c),s.box(S.sun,.12,.12,.12,l,.9,c)}for(let o=0;o<16;o++){const l=-500+t()*1e3;if(Nn.some(h=>Math.abs(l-h)<10))continue;const c=o%2===0?-11.6:11.6;s.cyl(t()<.5?S.navy:S.mint,.36,.3,.95,8,l,.6,c),s.cyl(S.cream,.38,.38,.08,8,l,1.1,c)}for(const[o,l]of[[-262,12],[-40,15],[204,8],[468,3]]){for(const h of[-2,2])s.box(S.aqua,.12,2.6,.12,o+h,1.3,10.7+.7);s.box(S.aqua,4.5,.14,1.9,o,2.66,10.7+.2),s.box(S.cream,4.5,1.5,.1,o,1.85,10.7+.95),s.box(S.navy,2,.12,.5,o,.7,10.7+.2),s.box(S.navy,.08,.5,.42,o-.9,.35,10.7+.2),s.box(S.navy,.08,.5,.42,o+.9,.35,10.7+.2),e.props.box(S.navy,.16,2.8,.16,o+2.4,1.4,10.7+.8),e.props.box(S.cream,1.5,.75,.12,o+2.4,2.9,10.7+.8),Bn(i,o+2.4,2.9,10.7+.87,1.35,l,0)}for(let o=0;o<26;o++){const l=-520+t()*1040;Nn.some(c=>Math.abs(l-c)<11)||(s.box(t()<.5?S.cream:S.lilac,1.7,.55,1.1,l,.4,-12.4),s.add(new ia(.62,0),t()<.5?S.leaf:S.leafLight,l,1,-12.4,0,t()*Oe,0))}for(let o=0;o<18;o++){const l=-500+t()*1e3;Nn.some(c=>Math.abs(l-c)<10)||s.box(S.metal,.9,.6,.5,l,2.4+t()*6,-12.75)}}function Pa(i,t,e,n,s){const a=i.B.structure,r=Math.cos(n),o=Math.sin(n),l=(g,m,v)=>[t+g*r+v*o,m,e-g*o+v*r];for(const[g,m]of[[-.86,1.35],[.86,1.35],[-.86,-1.35],[.86,-1.35]]){const v=l(g,.34,m);a.cyl(S.navy,.34,.34,.24,8,v[0],v[1],v[2],0,n,Ee/2),a.cyl(S.metal,.17,.17,.27,6,v[0],v[1],v[2],0,n,Ee/2)}const c=l(0,.62,0);a.box(s,1.9,.56,4.4,c[0],c[1],c[2],0,n,0);const h=l(0,1.02,-.35);a.box(Qt(s,0,-.05,-.18),1.7,.62,2.1,h[0],h[1],h[2],0,n,0);const u=l(0,1.06,.7);a.box(Qt(S.glassBlue,0,0,.1),1.5,.42,1.1,u[0],u[1],u[2],-.18,n,0);const f=l(0,.52,2.22);a.box(S.metal,1.8,.24,.16,f[0],f[1],f[2],0,n,0);const d=l(0,.58,-2.2);a.box(S.metal,1.8,.22,.16,d[0],d[1],d[2],0,n,0);const p=i.B.glow;for(const g of[-.66,.66]){const m=l(g,.7,-2.26);p.box(S.coral,.34,.14,.06,m[0],m[1],m[2],0,n,0)}const _=l(0,1.02,.2);a.box(S.cream,1.44,.1,.04,_[0],_[1],_[2],0,n,0),yn(i,t-1.2,t+1.2,e-2.5,e+2.5)}function a2(i){const t=i.rng,e=[S.coral,S.aqua,S.cream,S.flamingo,S.sun,S.lilac,S.mint];Pa(i,-80.4,-16.2,.04,S.flamingo),Pa(i,-80.4,-22.4,.02,S.aqua);for(const n of Nn)t()<.75&&Pa(i,n-3.2,-28-t()*6,0,e[t()*e.length|0]),t()<.6&&Pa(i,n+3.2,-46-t()*8,Ee,e[t()*e.length|0]);Pa(i,176,-16.4,.03,S.lilac)}const vo=[0,1,2,3,4,8,9,11,12,15],Pu=[S.glassDark,S.glassBlue,Qt(S.glassBlue,0,-.1,.12),2903920],Lu=[S.sun,S.cream,S.white,Qt(S.sun,0,0,.1),S.coral];function yc(i){return Lu[i()*Lu.length|0]}function Za(i){return Pu[i()*Pu.length|0]}function r2(i,t,e,n={}){const s=i.rng,a=e-t,r=(t+e)*.5,o=Kc(i,r),l=n.storeys||[2,2,3,3,3,4,4,5][s()*8|0],c=3.45+s()*.55,h=3.15,u=n.depth||14+s()*8,f=n.wall||Tu[s()*Tu.length|0],d=go[s()*go.length|0],p=n.frontZ!==void 0?n.frontZ:ce.cityFrontZ,_=c+(l-1)*h,g=p-u*.5;o.box(f,a,_,u,r,_*.5,g),o.box(d,a+.18,.55,u+.18,r,.27,g);const m=c-.85;o.box(Qt(f,0,-.04,-.17),a-.38,m,.3,r,.5+m*.5,p+.15);const v=Math.max(2,Math.min(6,Math.floor((a-2.2)/2.6))),w=a-2;for(let b=1;b<l;b++){const D=c+(b-1)*h+1.62;for(let R=0;R<v;R++){const F=t+1+w*(R+.5)/v,B=s()<.16;os(i,F,D,p+.04,0,1.06,1.55,B,B?yc(s):Za(s))}}const M=Math.max(2,Math.floor(a/3.4));for(let b=0;b<M;b++){const D=t+a*(b+.5)/M,R=s()<.6;os(i,D,1.85,p+.32,0,1.5,2,R,R?yc(s):Za(s))}const T=t+a*(.18+s()*.64);if(o.box(S.navy,1.15,2.35,.16,T,1.18,p+.34),o.box(S.cream,1.45,2.55,.1,T,1.28,p+.28),o.box(S.sun,.1,.1,.1,T+.4,1.2,p+.44),s()<.74){const b=a-1,D=Au[s()*Au.length|0];o.box(D,b,.14,1.75,r,c-.5,p+.95,.24,0,0),o.box(Qt(D,0,-.05,.16),b,.09,.3,r,c-.79,p+1.78,.24,0,0);const R=Math.max(2,Math.floor(b/1.1));for(let F=0;F<R;F++){const B=t+.5+b*(F+.5)/R;o.box(Qt(D,0,0,.24),b/R-.16,.16,1.7,B,c-.48,p+.95,.24,0,0)}s()<.4&&i.B.glow.box(s()<.5?S.neonPink:S.neonAqua,b-.4,.06,.06,r,c-.62,p+1.8)}const A=vo[s()*vo.length|0],x=s();if(x<.36){const b=Math.min(a-1.4,9.5),D=b*.5,R=_+1.1+D*.5,F=p-1.9;o.box(S.navy,b+.45,D+.45,.34,r,R,F);for(const W of[-b*.35,b*.35])o.box(S.navy,.26,1.9,.26,r+W,_+.95,F+.05);Bn(i,r,R,F+.23,b,A,0);const B=s()<.5?S.neonGold:S.neonPink;i.B.glow.box(B,b,.08,.08,r,R+D*.5+.1,F+.22),i.B.glow.box(B,b,.08,.08,r,R-D*.5-.1,F+.22)}else if(x<.74){const b=Math.min(a-1.8,3.3),D=b*.5,R=c+.18;o.box(S.navy,b+.3,D+.3,.18,r,R,p+.09),Bn(i,r,R,p+.2,b,A,0),i.B.glow.box(S.neonAqua,b,.07,.07,r,R+D*.5+.07,p+.19)}else{const R=s()<.5?t+1:e-1;o.box(S.navy,.22,1.4+.3,2.8+.3,R,4.4,p+1),Bn(i,R,4.4,p+1,2.8,A,Ee/2),o.beam(S.navy,R,5.15,p,R,5.15,p+.5,.05,4),o.beam(S.navy,R,3.7,p,R,3.7,p+.5,.05,4),i.B.glow.box(S.neonGold,.08,.08,2.8,R,4.4+1.4*.5+.12,p+1)}if(o.box(d,.3,_,.3,t+.15,_*.5,p+.08),o.box(d,.3,_,.24,e-.15,_*.5,p+.08),o.box(d,a+.1,.42,.22,r,_-.62,p+.02),o.box(d,a+.34,.38,u+.34,r,_+.19,g),s()<.36&&l>2){const b=c+h+.25,D=a*(.5+s()*.25);o.box(d,D,.14,1.2,r,b,p+.6),o.box(S.cream,D,.09,.09,r,b+.85,p+1.14);for(const R of[-D*.45,0,D*.45])o.box(S.cream,.07,.85,.07,r+R,b+.45,p+1.14)}if(s()<.62){const b=r+(s()-.5)*(a*.35),D=g+(s()-.5)*(u*.4);o.cyl(S.woodDark,1.15,1.15,2.1,8,b,_+1.5,D),o.cyl(S.wood,1.18,1.18,.16,8,b,_+2.6,D);for(const R of[-.7,.7])for(const F of[-.7,.7])o.box(S.woodDark,.14,.9,.14,b+R,_+.45,D+F)}if(s()<.5)for(let b=0;b<2;b++)o.box(S.metal,1.1,.7,.9,r+(s()-.5)*a*.6,_+.42,g+(s()-.5)*u*.5);s()<.42&&(o.box(Qt(d,0,-.1,.1),2.2,2.1,2.2,r+(s()-.5)*a*.5,_+1.1,g+u*.2),o.box(S.navy,1,1.7,.1,r+(s()-.5)*a*.5,_+.95,g+u*.2-1.12)),s()<.24&&(o.cyl(S.navy,.06,.1,3.2+s()*3,4,r+(s()-.5)*a*.6,_+2.6,g),i.B.glow.sphere(S.coral,.14,r,_+4.2+s()*1.4,g,5,3)),yn(i,t+.03,e-.03,g-u*.5,p)}function o2(i,t,e,n){const s=i.rng,a=e-t,r=(t+e)*.5,o=Kc(i,r),l=ce.cityFrontZ,c=l-15;o.add(_i(a,16,1,1),S.wetRoad,r,.008,l-8),o.box(s()<.5?S.navy:Qt(S.cream,0,-.1,-.14),a+.3,3.6,.5,r,1.8,c),o.box(S.coral,a+.34,.22,.54,r,3.7,c),yn(i,t,e,c-.3,c+.25);const h=l-6-s()*5,u=s()<.5?S.mint:S.coral;o.box(u,2.2,1.25,1.35,r,.65,h),o.box(Qt(u,0,-.1,-.1),2.3,.14,1.45,r,1.36,h,0,0,0),yn(i,r-1.15,r+1.15,h-.72,h+.72),o.box(S.wood,.8,.8,.8,t+.6,.4,h-2.2),o.box(S.woodDark,.65,.65,.65,t+1.3,.33,h-1.6),o.cyl(S.metal,.08,.08,3.4,4,e-.35,3.4,c-.4);const f=vo[s()*vo.length|0];o.box(S.navy,2.6,1.4,.14,r,3.1,c+.35),Bn(i,r,3.1,c+.42,2.4,f,0),o.add(new Eo(1.1,8),Qt(S.aqua,0,-.2,-.15),r+.4,.011,l-3.2,-Ee/2,0,0)}function l2(i,t,e){const n=i.rng,s=[[-160,-140],[-82,-62]];let a=t,r=0;for(;a<e-7&&r++<80;){let o=!1;for(const[u,f]of s)if(a>=u-.05&&a<f-.05){a=f,o=!0;break}if(o)continue;let l=e-a;for(const[u]of s)a<u&&u-a<l&&(l=u-a);if(l<8){a+=Math.max(1,l);continue}const c=[2,2,3,3,3,4,4,5][n()*8|0];let h=9+c*1.7+n()*7;if(h=Math.min(h,l,26),h<8){a+=Math.max(1,l);continue}if(r2(i,a,a+h,{storeys:c}),a+=h,a<e-9){const u=n()<.3,f=u?2.7+n()*1.7:.5+n()*1.1;u&&o2(i,a,a+f),a+=f}}}function c2(i,t,e){const n=i.rng,s=e-t,a=(t+e)*.5,r=i.B.back,o=[3,4,5,5,6,7,8][n()*7|0],l=9+o*3.05,c=15+n()*9,h=-42,u=h-c*.5,f=ss[n()*ss.length|0],d=go[n()*go.length|0];r.box(f,s,l,c,a,l*.5,u),r.box(d,s+.24,.45,c+.24,a,l+.22,u);const p=Math.max(2,Math.min(5,Math.floor((s-2.4)/3)));for(let _=0;_<Math.min(4,o);_++){const g=2.2+_*3.05;for(let m=0;m<p;m++){const v=t+1.2+(s-2.4)*(m+.5)/p;n()<.86&&os(i,v,g,h+.04,0,1,1.4,n()<.18,Za(n))}}if(n()<.7){const _=a+(n()-.5)*s*.4;r.cyl(S.woodDark,1.2,1.2,2.2,8,_,l+1.6,u+(n()-.5)*c*.4);for(const g of[-.75,.75])for(const m of[-.75,.75])r.box(S.woodDark,.15,.9,.15,_+g,l+.45,u+m)}if(n()<.5&&r.box(S.metal,3.2,1.2,2.4,a+(n()-.5)*s*.5,l+.6,u),n()<.35&&r.cyl(S.navy,.07,.12,4+n()*6,4,a+(n()-.5)*s*.6,l+3,u),n()<.16){const _=Math.min(s-2,10),g=_*.5;r.box(S.navy,_+.4,g+.4,.4,a,l+2.6+g*.5,h-1.5),Bn(i,a,l+2.6+g*.5,h-1.28,_,[1,12,10,13,6][n()*5|0],0);for(const m of[-_*.35,_*.35])r.box(S.navy,.24,2.4,.24,a+m,l+1.4,h-1.4)}yn(i,t+.05,e-.05,u-c*.5,h)}function h2(i,t,e){const n=i.rng;let s=t,a=0;for(;s<e-11&&a++<40;){const r=Math.min(14+n()*16,e-s);if(r<11)break;c2(i,s,s+r),s+=r+(n()<.35?2.4:.8)}}function u2(i,t,e){const n=i.rng,s=Kc(i,(t+e)*.5),a=e-t,r=(t+e)*.5,o=ce.cityFrontZ,l=21,c=o-l*.5,h=3.9,u=3.35,f=3,d=h+(f-1)*u,p=Qt(S.cream,0,.02,.02),_=S.coral,g=S.aqua;s.box(p,a,d,l,r,d*.5,c),s.box(_,a+.2,.6,l+.2,r,.3,c),s.box(g,a+.1,.5,.3,r,d-.7,o+.06),s.box(_,a+.4,.4,l+.4,r,d+.2,c);const m=6;for(let x=1;x<f;x++){const b=h+(x-1)*u+1.75;for(let D=0;D<m;D++){const R=t+1.4+(a-2.8)*(D+.5)/m;os(i,R,b,o+.04,0,1.15,1.6,n()<.22,n()<.22?yc(n):Za(n))}s.box(S.cream,a-1.6,.1,.1,r,b+1.1,o+.55);for(let D=0;D<=m;D++){const R=t+.9+(a-1.8)*D/m;s.box(S.cream,.06,.95,.06,R,b+.65,o+.55)}s.box(Qt(_,0,0,.06),a-1.4,.12,1.3,r,b-.85,o+.62)}for(let x=0;x<4;x++){const b=t+2+(a-4)*(x+.5)/4;s.box(S.navy,2.4,2.9,.2,b,1.45,o+.34),os(i,b,1.55,o+.45,0,2,2.4,!1,S.glassDark)}const v=9;s.box(S.cream,a-2,.35,8.5,r,d+.35,c),s.box(S.aqua,v+.7,.5,5.2,r,d+.5,c),s.box(Qt(S.aqua,0,0,.2),v,.16,4.5,r,d+.62,c);for(let x=0;x<3;x++)s.box(S.coral,.7,.14,1.6,r-v*.5-1.4,d+.7,c-2.4+x*2.4),s.box(S.coral,.7,.14,1.6,r+v*.5+1.4,d+.7,c-2.4+x*2.4);const w=17,M=w*.5,T=d+6.2,A=o-4.2;for(const x of[-w*.36,w*.36])s.box(S.navy,.7,8.5,.7,r+x,d+4.2,A);s.box(S.navy,w+1,M+1,.6,r,T,A),Bn(i,r,T,A+.34,w,10,0),i.B.glow.box(S.neonGold,w,.16,.16,r,T+M*.5+.5,A+.3),i.B.glow.box(S.neonPink,w,.16,.16,r,T-M*.5-.5,A+.3);for(const x of[-a*.42,a*.42])s.box(S.navy,.3,3.4,.3,r+x,1.7,o+.7),i.B.glow.sphere(S.sun,.34,r+x,3.55,o+.7,6,4);yn(i,t+.05,e-.05,c-l*.5,o)}function d2(i){const t=i.rng,e=[ce.xMin];for(const n of Nn)e.push(n-Cu,n+Cu);e.push(ce.xMax);for(let n=0;n<e.length;n+=2)l2(i,e[n],e[n+1]),h2(i,e[n],e[n+1]);u2(i,-160,-140);for(const n of Nn){const s=5.2+t()*3.4;i.B.back.box(ss[t()*ss.length|0],16.4,s,5.2,n,s*.5,-64.6),i.B.back.box(S.cream,16.5,.4,5.3,n,s+.2,-64.6),yn(i,n-8.2,n+8.2,-67.2,-62)}for(const[n,s]of[[-470,32],[505,38]])i.B.back.box(Qt(S.cream,0,-.04,-.02),20,s,24,n,s*.5,-38),i.B.back.box(S.coral,20.4,.6,24.4,n,s+.3,-38),os(i,n,s-4,-25.96,0,1.4,2,!0,S.sun),yn(i,n-10,n+10,-50,-26)}function f2(i){const t=i.B.structure,e=i.B.glow,n=i.rng,s=ce.pierX,a=ce.pierHalfW,r=ce.pierDeckY,o=ce.pierZMin,l=ce.pierZMax;i.B.plank.add(_i(a*2,l-o,a*2/4,(l-o)/4),16777215,s,r,(o+l)*.5);for(let u=o+2;u<=l;u+=5.5){for(const f of[-1,1])t.cyl(S.woodDark,.24,.3,4.6,6,s+f*(a-.4),r-2.2,u);t.box(S.woodDark,a*2+.3,.26,.3,s,r-.18,u),t.box(S.woodDark,a*2+.9,.2,.22,s,r-1.1,u)}for(const u of[-1,1])t.box(S.woodDark,.18,.34,l-o,s+u*a,r-.05,(o+l)*.5);for(const u of[-1,1]){const f=s+u*(a-.16);for(let d=o+1.4;d<=l-.4;d+=2.6)t.box(S.cream,.14,1.12,.14,f,r+.56,d),e.sphere(S.sun,.075,f,r+1.14,d,5,3);t.box(S.cream,.11,.1,l-o-1.2,f,r+1.08,(o+l)*.5),t.box(S.cream,.08,.08,l-o-1.2,f,r+.54,(o+l)*.5),yn(i,f-.22,f+.22,o+1,l)}for(const u of[-1,1])t.cyl(S.cream,.4,.55,6.2,7,s+u*a,r+3.1,o+1.2),t.sphere(S.cream,.5,s+u*a,r+6.25,o+1.2,6,4),yn(i,s+u*a-.6,s+u*a+.6,o+.6,o+1.8);t.box(S.navy,a*2+1.6,1,.4,s,r+6,o+1.2),t.box(S.navy,7.2,3.4,.4,s,r+7.3,o+1.2),Bn(i,s,r+7.3,o+1.42,6.6,6,0),Bn(i,s,r+7.3,o+.98,6.6,6,Ee),e.box(S.neonGold,7.4,.12,.12,s,r+9.05,o+1.2);for(let u=0;u<=14;u++){const f=u/14,d=s-a+f*a*2,p=r+5.6-Math.sin(f*Ee)*1.1;e.add(new Mn(.1,4,3),u%2?S.flamingo:S.sun,d,p,o+1.42)}for(const u of[-1,1]){const f=s+u*(a-.5);for(let d=o+2;d<l-2;d+=8){const p=d+8;for(let _=0;_<=6;_++){const g=_/6,m=d+g*8,v=r+3.1-Math.sin(g*Ee)*.75;e.sphere(_%2?S.sun:S.cream,.075,f,v,m,4,3)}e.beam(3811866,f,r+3.1,d,f,r+3.12,p,.015,3)}}const c=s+a-1.9;t.box(S.cream,2.4,2.7,2.4,c,r+1.35,o+7.4),t.box(S.navy,2.5,.4,2.5,c,r+2.85,o+7.4),t.box(S.coral,2.42,.5,2.42,c,r+.25,o+7.4),t.box(S.glassDark,1.6,1,.06,c,r+1.9,o+6.18),t.add(new $n(2,.8,4),S.coral,c,r+3.45,o+7.4,0,Ee/4,0),Bn(i,c,r+1.9,o+6.1,1.5,7,0),yn(i,c-1.25,c+1.25,o+6.15,o+8.65);for(let u=o+11;u<l-6;u+=11)for(const f of[-1,1]){const d=s+f*(a-1);t.box(S.wood,1.7,.1,.5,d,r+.55,u),t.box(S.wood,1.7,.5,.1,d,r+.82,u+.22),t.box(S.metal,.08,.5,.4,d-.7,r+.28,u),t.box(S.metal,.08,.5,.4,d+.7,r+.28,u)}const h=l-12;for(const u of[-1,1])t.box(S.navy,.28,4.6,.28,s+u*(a-.5),r+2.3,h);t.box(S.navy,a*2,.3,.3,s,r+4.55,h),t.box(S.navy,8,3.8,.35,s,r+3.1,h),Bn(i,s,r+3.1,h+.2,7.4,13,0),e.box(S.neonPink,8.2,.1,.1,s,r+5.05,h+.18),yn(i,s-.4,s+.4,h-.35,h+.35);for(const[u,f,d]of[[s-a,o+3.2,S.coral],[s+a,o+3.2,S.aqua],[s-a,l-2,S.sun],[s+a,l-2,S.flamingo]])t.cyl(S.navy,.07,.09,5.4,5,u,r+2.7,f),i.flags.push({x:u,y:r+5.1,z:f,ry:n()*Oe,phase:n()*Oe,scale:1.2,color:d})}function p2(i){const t=i.B.structure,e=ce.pierX,n=ce.pierZMax-10,s=ce.pierDeckY,a=9,r=s+11.4;for(const g of[-1,1]){for(const m of[-4,4])t.beam(S.cream,e+g*2.4,s,n+m,e+g*1.5,r,n,.26,6),t.beam(S.navy,e+g*2.4,s+.2,n+m,e+g*2,s+5.5,n+m*.45,.09,4);t.box(S.navy,1.2,.5,9.4,e+g*2.4,s+.2,n)}t.beam(S.navy,e-2.2,s+5.5,n-4,e+2.2,s+5.5,n+4,.1,4),t.beam(S.navy,e+2.2,s+5.5,n-4,e-2.2,s+5.5,n+4,.1,4),t.add(new wn(.62,.62,3.2,10),S.metal,e,r,n,0,0,Ee/2);const o=new Ye("ferrisWheel",null,{paint:!0});for(const g of[-1,1]){const m=new rs(a,.17,4,44);m.rotateY(Ee/2),o.add(m,S.cream,g*1.15,0,0);const v=new rs(a*.62,.12,4,34);v.rotateY(Ee/2),o.add(v,S.coral,g*1.15,0,0);for(let w=0;w<18;w++){const M=w/18*Oe;o.beam(S.cream,g*1.15,Math.cos(M)*a*.12,Math.sin(M)*a*.12,g*1.15,Math.cos(M)*a,Math.sin(M)*a,.075,4)}}for(let g=0;g<12;g++){const m=g/12*Oe;o.beam(S.navy,-1.15,Math.cos(m)*a,Math.sin(m)*a,1.15,Math.cos(m)*a,Math.sin(m)*a,.06,4)}const l=o.merge(),c=new ie;c.position.set(e,r,n),c.name="env.ferris";const h=new De(l,i.mats.matStatic);h.castShadow=!0,h.name="env.ferrisWheel",c.add(h),i.group.add(c);const u=new Ye("ferrisBulbs",null,{paint:!0});for(let g=0;g<44;g++){const m=g/44*Oe;for(const v of[-1,1])u.add(new Mn(.16,4,3),g%3===0?S.flamingo:g%3===1?S.sun:S.aqua,v*1.22,Math.cos(m)*a,Math.sin(m)*a)}const f=u.merge(),d=new De(f,i.mats.matGlow);d.name="env.ferrisBulbs",c.add(d);const p=Yx(),_=new Mi(p,i.mats.matStatic,12);_.name="env.gondolas",_.frustumCulled=!1,_.castShadow=!0,_.instanceMatrix.setUsage(zi),i.group.add(_),i.anim.wheel=c,i.anim.gondolas=_,i.anim.gondolaCenter={x:e,y:r,z:n},i.anim.gondolaRadius=a,i.anim.wheelAngle=0}function m2(i){const t=i.B.structure,e=i.B.glow,n=i.rng,s=ce.cityFrontZ;i.B.tile.add(_i(15,13,7.5,6.5),16777215,-74.5,.05,-19.5);const a=Qt(S.cream,0,0,-.02);t.box(a,22,6.4,8.5,-77,3.2,-30.25),t.box(S.coral,22.3,.55,8.8,-77,6.35,-30.25);for(let l=0;l<3;l++){const c=-84.5+l*6.2;t.box(S.navy,4.6,4.3,.22,c,2.15,-26.02);for(let h=0;h<6;h++)t.box(Qt(S.navy,0,0,.1),4.5,.1,.24,c,.6+h*.7,-26);e.box(S.neonAqua,4.7,.07,.07,c,4.36,-25.92)}t.box(S.navy,8.4,3.2,.4,-77,5.2,-26.1),Bn(i,-77,5.2,-25.87,7.8,5,0),e.box(S.neonPink,8.6,.12,.12,-77,6.9,-25.9),e.box(S.neonGold,8.6,.12,.12,-77,3.5,-25.9),t.box(Qt(S.cream,0,.01,.01),6,4.5,12,-85,2.25,-20),t.box(S.coral,6.2,.45,12.2,-85,4.6,-20);for(let l=0;l<3;l++)os(i,-81.96,2.7,-16.4-l*3.1,Ee/2,1.15,1.35,l===1,l===1?S.sun:Za(n)),t.box(S.navy,.14,2.3,1.05,-81.94,1.15,-16.4-l*3.1);e.box(S.neonPink,.1,.1,11.4,-81.88,4.15,-20);for(const l of[-82.6,-66.4])t.box(S.cream,.9,1.5,.9,l,.75,s+.7),e.sphere(S.sun,.2,l,1.72,s+.7,5,4);t.box(S.wood,.85,.85,.85,-80.6,.43,-24.6),t.cyl(S.coral,.34,.34,1,8,-79.4,.5,-25.2);const r=-70,o=-20.4;t.cyl(S.navy,2.5,2.7,.22,16,r,.14,o),t.cyl(S.cream,2.1,2.3,.16,16,r,.32,o),e.add(new rs(1.75,.11,6,34),S.sun,r,.42,o,-Ee/2,0,0),t.cyl(S.metal,.14,.2,1.5,6,r,1.2,o),i.anim.beacon={x:r,y:.42,z:o},t.box(S.navy,.12,2.7,.12,-73,7.5,-27.5),t.box(S.navy,.12,2.7,.12,-81,7.5,-27.5),i.flags.push({x:-73,y:7.35,z:-27.5,ry:.4,phase:.7,scale:1.5,color:S.coral}),i.flags.push({x:-81,y:7.35,z:-27.5,ry:2.1,phase:2.2,scale:1.5,color:S.aqua})}function g2(i){const t=i.B.skyline,e=i.rng,n=s=>Qt(s,0,-.1,-.02);for(let s=0;s<52;s++){const a=-820+e()*1640,r=14+e()*36,o=14+e()*28,l=14+e()*88,c=-150-e()*190;t.box(n(ss[e()*ss.length|0]),r,l,o,a,l*.5,c),e()<.4&&t.cyl(S.navy,.2,.4,6+e()*18,4,a,l+6,c),e()<.22&&t.box(n(S.coral),r*.6,2.4,.4,a,l-3,c+o*.5)}for(const s of[-1,1])for(let a=0;a<16;a++){const r=s*(640+e()*320),o=-110+e()*260,l=16+e()*30,c=16+e()*26,h=12+e()*70;t.box(n(ss[e()*ss.length|0]),l,h,c,r,h*.5,o)}for(let s=0;s<26;s++){const a=-1e3+e()*2e3;t.box(Qt(S.lilac,0,-.3,-.06),30+e()*50,8+e()*20,20,a,6,-380-e()*120)}}function _2(i){const t=i.B.structure,e=70,n=22.6;t.cyl(S.cream,4.2,4.5,.3,16,e,.15,n),t.cyl(S.sandHot,3.6,3.8,.22,16,e,.4,n),t.box(S.navy,3,.35,3,e,.66,n),t.box(S.cream,2.5,1.2,2.5,e,1.44,n),t.box(S.navy,2.7,.16,2.7,e,2.1,n),t.add(new Mn(1,12,9),S.white,e,4.2,n,0,0,0,1.45,1.9,1.25),t.add(new Mn(.7,9,7),S.cream,e,4.5,n+.4,0,0,0,1.2,1.5,1),t.add(new $n(.7,1.5,6),S.cream,e,3.9,n+1.7,-Ee/2.1,0,0),t.add(new wn(.34,.55,2.5,8),S.white,e,6.15,n-.25,-.22,0,.06),t.add(new Mn(.66,10,8),S.white,e,7.45,n-.5),t.add(new Zn(.62,.34,2.1),S.sun,e,7.35,n-1.75,.1,0,0),t.add(new Mn(.62,9,7),S.coral,e,7,n-1.6,0,0,0,.8,.7,1.5),t.add(new $n(.14,.4,5),S.sun,e,7.25,n-2.85,Ee/2,0,0),t.add(new Mn(.11,5,4),S.navy,e-.44,7.62,n-.86),t.add(new Mn(.11,5,4),S.navy,e+.44,7.62,n-.86),t.add(new Zn(.34,2.4,1.5),S.cream,e-1.45,4.3,n-.1,0,0,.18),t.add(new Zn(.34,2.4,1.5),S.cream,e+1.45,4.3,n-.1,0,0,-.18),t.beam(S.sun,e-.45,2.15,n,e-.4,3.6,n,.11,5),t.beam(S.sun,e+.45,2.15,n,e+.4,3.6,n,.11,5),Md(i,e,n,2.4)}function x2(i){const t=[],e=[];for(let a=0;a<i.windows.length;a++)(i.windows[a].lit?e:t).push(i.windows[a]);const n=new Vn(1,1),s=(a,r,o)=>{const l=new Mi(n,r,Math.max(1,a.length));l.name=o,l.count=a.length,l.frustumCulled=!1,l.castShadow=!1,l.receiveShadow=!1;const c=new Ht;for(let h=0;h<a.length;h++){const u=a[h];Xe.set(0,u.ry,0),Ne.setFromEuler(Xe),Ue.set(u.x,u.y,u.z),ke.set(u.w,u.h,1),l.setMatrixAt(h,Gn.compose(Ue,Ne,ke)),c.setHex(u.tint===void 0||u.tint===null?16777215:u.tint),l.setColorAt(h,c)}return l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),l};i.windowDark=s(t,i.mats.matWindow,"env.windowsDark"),i.windowLit=s(e,i.mats.matWindowLit,"env.windowsLit"),i.group.add(i.windowDark,i.windowLit)}function v2(i){const t=new Ye("signs",i.mats.matSign,{paint:!1,receive:!1}),e=1/4,n=1/4;for(let a=0;a<i.signs.length;a++){const r=i.signs[a],o=new Vn(r.w,r.h),l=o.attributes.uv,c=r.cell%4,h=Math.floor(r.cell/4),u=c*e+.0035,f=(c+1)*e-.0035,d=1-(h+1)*n+.006,p=1-h*n-.006;for(let _=0;_<l.count;_++)l.setXY(_,u+l.getX(_)*(f-u),d+l.getY(_)*(p-d));t.add(o,16777215,r.x,r.y,r.z,0,r.ry,0)}const s=t.build();s&&(s.receiveShadow=!1,i.group.add(s))}const bs=new N(.4,.46,.79).normalize(),b2=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
}
`,M2=`
uniform vec3 uZenith;
uniform vec3 uMid;
uniform vec3 uHorizon;
uniform vec3 uSunColor;
uniform vec3 uSunDir;
uniform vec3 uFogColor;
uniform float uTime;
varying vec3 vDir;

void main() {
  vec3 dir = normalize(vDir);
  float h = clamp(dir.y, 0.0, 1.0);
  float t = pow(h, 0.62);
  vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.36, t));
  col = mix(col, uZenith, smoothstep(0.22, 1.0, t));
  // warm haze below the horizon so the sea meets the sky softly
  col = mix(uFogColor, col, smoothstep(-0.07, 0.05, dir.y));

  float sd = max(dot(dir, uSunDir), 0.0);
  // broad sun-side warmth
  col += uSunColor * pow(sd, 5.0) * 0.16;
  // sun disc + halo
  float ang = acos(clamp(dot(dir, uSunDir), -1.0, 1.0));
  float disc = 1.0 - smoothstep(0.020, 0.030, ang);
  float halo = pow(sd, 420.0) * 1.5;
  float halo2 = pow(sd, 14.0) * 0.2;
  col += uSunColor * (disc * 2.4 + halo + halo2);

  // soft atmospheric banding near the horizon
  float bands = 0.5 + 0.5 * sin(dir.y * 42.0 + uTime * 0.04);
  col += vec3(0.020, 0.010, 0.0) * bands * smoothstep(0.0, 0.2, dir.y) * (1.0 - smoothstep(0.2, 0.45, dir.y));

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,y2=`
uniform float uTime;
varying vec3 vWorld;
varying vec3 vNormalW;
varying float vFogDepth;
void main() {
  vec3 p = position;
  // swell fades out at the shoreline
  float shore = smoothstep(42.0, 64.0, p.z);
  float amp = 0.62 * shore;
  float w1 = sin(p.x * 0.075 + uTime * 0.85) * 0.55;
  float w2 = sin(p.z * 0.11 - uTime * 1.05 + p.x * 0.02) * 0.35;
  float w3 = sin((p.x + p.z) * 0.035 + uTime * 0.5) * 0.55;
  p.y += (w1 + w2 + w3) * amp;
  float dx = (0.075 * cos(p.x * 0.075 + uTime * 0.85) * 0.55
            + 0.02 * cos(p.z * 0.11 - uTime * 1.05 + p.x * 0.02) * 0.35
            + 0.035 * cos((p.x + p.z) * 0.035 + uTime * 0.5) * 0.55) * amp;
  float dz = (0.11 * cos(p.z * 0.11 - uTime * 1.05 + p.x * 0.02) * 0.35
            + 0.035 * cos((p.x + p.z) * 0.035 + uTime * 0.5) * 0.55) * amp;
  vNormalW = normalize(vec3(-dx, 1.0, -dz));
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorld = wp.xyz;
  vec4 mv = viewMatrix * wp;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,S2=`
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform vec3 uFar;
uniform vec3 uFoam;
uniform vec3 uSky;
uniform vec3 uFog;
uniform float uTime;
uniform float uFogDensity;
uniform float uSparkle;
varying vec3 vWorld;
varying vec3 vNormalW;
varying float vFogDepth;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

void main() {
  vec3 N = normalize(vNormalW);
  // high-frequency ripples so the surface reads as water, not glass
  float r1 = sin(vWorld.x * 0.85 + uTime * 2.1) * 0.5 + sin(vWorld.z * 1.15 - uTime * 1.7) * 0.5;
  float r2 = vnoise(vec2(vWorld.x * 0.5, vWorld.z * 0.5 + uTime * 0.35)) - 0.5;
  N.x += r1 * 0.035 + r2 * 0.05;
  N.z += cos(vWorld.x * 0.7 - uTime * 1.9) * 0.03 + r2 * 0.04;
  N = normalize(N);

  vec3 V = normalize(cameraPosition - vWorld);
  float depthT = smoothstep(45.0, 260.0, vWorld.z);
  vec3 col = mix(uShallow, uDeep, depthT);
  // sky reflection, stronger at grazing angles
  float fres = pow(1.0 - max(dot(N, V), 0.0), 4.0);
  col = mix(col, uSky, clamp(fres * 0.9 + 0.08, 0.0, 0.92));

  // sun glitter
  vec3 H = normalize(uSunDir + V);
  float ndh = max(dot(N, H), 0.0);
  float sp1 = pow(ndh, 300.0);
  float sp2 = pow(ndh, 24.0) * 0.22;
  float sparkle = smoothstep(0.55, 1.0, vnoise(vec2(vWorld.x * 1.6 + uTime * 0.6, vWorld.z * 1.6 - uTime * 0.4)));
  col += uSunColor * (sp1 * (0.45 + 1.5 * sparkle) * uSparkle + sp2);

  // foam: a wash line plus rolling bands near the shore
  float shoreFoam = smoothstep(48.0, 43.2, vWorld.z);
  float bands = 0.5 + 0.5 * sin(vWorld.z * 1.9 - uTime * 2.3 + sin(vWorld.x * 0.05) * 2.2);
  float foam = smoothstep(0.62, 0.95, bands) * shoreFoam;
  foam += smoothstep(45.8, 43.2, vWorld.z) * 0.85;
  foam *= 0.55 + 0.45 * vnoise(vec2(vWorld.x * 0.3, vWorld.z * 0.55 + uTime * 0.7));
  col = mix(col, uFoam, clamp(foam, 0.0, 1.0) * 0.9);

  // warm haze toward the horizon
  col = mix(col, uFar, smoothstep(180.0, 700.0, vWorld.z) * 0.5);
  float fogF = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  col = mix(col, uFog, clamp(fogF, 0.0, 1.0));

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function w2(i){const t={uZenith:{value:new Ht(4165316)},uMid:{value:new Ht(10214640)},uHorizon:{value:new Ht(16771524)},uSunColor:{value:new Ht(16767392)},uSunDir:{value:bs.clone()},uFogColor:{value:new Ht(15913907)},uTime:{value:0}},e=new Hi({uniforms:t,vertexShader:b2,fragmentShader:M2,side:Dn,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!0});e.name="env.sky";const n=new De(new Mn(100,32,16),e);if(n.name="env.skyDome",n.frustumCulled=!1,n.renderOrder=-1e3,i.group.add(n),i.anim.sky=n,i.anim.skyUniforms=t,i.tex.glow){const s=new Gc({map:i.tex.glow,color:16769200,blending:ki,depthWrite:!1,depthTest:!1,transparent:!0,opacity:.85,toneMapped:!1,fog:!1}),a=new H0(s);a.name="env.sunGlow",a.scale.setScalar(16),a.position.copy(bs).multiplyScalar(70),a.renderOrder=900,i.group.add(a),i.anim.sunSprite=a}}function E2(i){const t={uTime:{value:0},uSunDir:{value:bs.clone()},uSunColor:{value:new Ht(16769976)},uShallow:{value:new Ht(5826260)},uDeep:{value:new Ht(884644)},uFar:{value:new Ht(3116974)},uFoam:{value:new Ht(16775404)},uSky:{value:new Ht(12576498)},uFog:{value:new Ht(15913907)},uFogDensity:{value:.0024},uSparkle:{value:1}},e=new Hi({uniforms:t,vertexShader:y2,fragmentShader:S2,side:li,fog:!1,toneMapped:!0});e.name="env.ocean";const n=new Vn(2200,1500,110,56);n.rotateX(-Ee/2);const s=new De(n,e);s.name="env.ocean",s.position.set(0,ce.waterY,45.6+750),s.frustumCulled=!1,s.receiveShadow=!1,s.matrixAutoUpdate=!1,s.updateMatrix(),i.group.add(s),i.anim.ocean=s,i.anim.oceanUniforms=t}function T2(i){if(!i.tex.cloud)return;const t=i.rng,e=16,n=new Mi(new Vn(1,1),i.mats.matCloud,e);n.name="env.clouds",n.frustumCulled=!1,n.castShadow=!1,n.receiveShadow=!1,n.instanceMatrix.setUsage(zi),n.renderOrder=5;const s=[];for(let a=0;a<e;a++)s.push({x:-700+t()*1400,y:78+t()*90,z:-320+t()*720,w:90+t()*130,h:34+t()*46,phase:t()*Oe});n.count=e,i.group.add(n),i.anim.clouds=n,i.anim.cloudData=s,i.anim.cloudFull=e}function A2(i){const t=i.rng,e=Zx(777),n=new Mi(e,i.mats.matStatic,8);n.name="env.boats",n.frustumCulled=!1,n.castShadow=!1,n.receiveShadow=!1,n.instanceMatrix.setUsage(zi);const s=[{x:-180,z:78,ry:.5,s:1,phase:.4},{x:40,z:112,ry:-.8,s:1.3,phase:1.9},{x:240,z:62,ry:2.2,s:.9,phase:3.1},{x:470,z:130,ry:1.1,s:1.5,phase:.9},{x:-400,z:150,ry:2.7,s:1.2,phase:2.4},{x:-60,z:200,ry:.2,s:1.6,phase:4},{x:620,z:190,ry:-1.4,s:1.4,phase:5.2},{x:-640,z:120,ry:1.9,s:1.1,phase:1.2}];for(let f=0;f<s.length;f++)s[f].baseY=-.02;n.count=s.length,i.group.add(n),i.anim.boats=n,i.anim.boatData=s,i.anim.boatFull=s.length;const a=$x(),r=new Mi(a,i.mats.matStatic,14);r.name="env.buoys",r.frustumCulled=!1,r.castShadow=!1;const o=[];for(let f=0;f<14;f++){const d=f/14*Oe;o.push({x:Math.cos(d)*(26+t()*60)+ce.pierX,z:54+t()*22,phase:t()*Oe,s:.85+t()*.4})}r.instanceMatrix.setUsage(zi),r.count=o.length,i.group.add(r),i.anim.buoys=r,i.anim.buoyData=o,i.anim.buoyFull=o.length;const l=qx(),c=new Mi(l,i.mats.matStatic,14);c.name="env.gulls",c.frustumCulled=!1,c.castShadow=!1,c.instanceMatrix.setUsage(zi);const h=[],u=[{cx:ce.pierX,cz:62,y:26,r:22},{cx:-220,cz:34,y:20,r:26},{cx:60,cz:46,y:30,r:20}];for(let f=0;f<14;f++){const d=u[f%u.length];h.push({cx:d.cx+(t()-.5)*26,cz:d.cz+(t()-.5)*26,y:d.y+t()*8,r:d.r*(.7+t()*.6),speed:.16+t()*.14,phase:t()*Oe,s:.75+t()*.5})}c.count=h.length,i.group.add(c),i.anim.gulls=c,i.anim.gullData=h,i.anim.gullFull=h.length}function R2(i){if(i.flags.length===0)return;const t=Kx(S.white),e=new Mi(t,i.mats.matDouble,i.flags.length);e.name="env.flags",e.frustumCulled=!1,e.castShadow=!1,e.receiveShadow=!1,e.instanceMatrix.setUsage(zi);const n=new Ht;for(let s=0;s<i.flags.length;s++){const a=i.flags[s];Xe.set(0,a.ry,0),Ne.setFromEuler(Xe),Ue.set(a.x,a.y,a.z),ke.set(a.scale,a.scale,a.scale),e.setMatrixAt(s,Gn.compose(Ue,Ne,ke)),n.setHex(a.color),e.setColorAt(s,n)}e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.count=i.flags.length,i.group.add(e),i.anim.flags=e,i.anim.flagData=i.flags,i.anim.flagFull=i.flags.length}function C2(i,t,e,n){for(let s=0;s<e;s++){const a=t[s],r=Math.sin(n*.9+a.phase)*a.amp*.6,o=Math.sin(n*1.25+a.phase*1.4)*a.amp;Xe.set(r,a.ry,o,"YXZ"),Ne.setFromEuler(Xe),Ue.set(a.x,a.y,a.z),ke.set(a.sx,a.sy,a.sx),i.setMatrixAt(s,Gn.compose(Ue,Ne,ke))}i.instanceMatrix.needsUpdate=!0}function P2(i){const t=(s,a,r)=>{if(a.length===0)return null;const o=Xx(s,r),l=new Mi(o,i.mats.matDouble,Math.max(1,a.length));return l.name="env.palms."+s,l.count=a.length,l.frustumCulled=!1,l.receiveShadow=!1,l.castShadow=!0,l.instanceMatrix.setUsage(zi),C2(l,a,a.length,0),i.group.add(l),l},e=t("tall",i.palmsTall,101),n=t("fan",i.palmsFan,202);i.anim.palmTall={mesh:e,data:i.palmsTall,full:i.palmsTall.length},i.anim.palmFan={mesh:n,data:i.palmsFan,full:i.palmsFan.length}}function L2(i){const t=i.anim.beacon;if(!t)return;const e=new ie;e.name="env.beacon",e.position.set(t.x,0,t.z);const n=new kn({color:S.aqua,transparent:!0,opacity:.16,blending:ki,depthWrite:!1,side:mn,toneMapped:!1,fog:!1}),s=new De(new wn(1,2.1,18,14,1,!0),n);s.position.y=9.4,s.name="env.beaconBeam",e.add(s);const a=new kn({color:S.sun,transparent:!0,opacity:.22,blending:ki,depthWrite:!1,side:mn,toneMapped:!1,fog:!1}),r=new De(new wn(.28,.7,16,10,1,!0),a);r.position.y=8.4,e.add(r);const o=new kn({color:S.sun,transparent:!0,opacity:.9,blending:ki,depthWrite:!1,toneMapped:!1,fog:!1}),l=new De(new Mn(.5,10,8),o);l.position.y=2.6,e.add(l);const c=new kn({color:S.sun,transparent:!0,opacity:.8,blending:ki,depthWrite:!1,side:mn,toneMapped:!1,fog:!1}),h=new rs(1.95,.09,6,40);h.rotateX(-Ee/2);const u=new De(h,c);u.position.y=.46,e.add(u),i.group.add(e),i.anim.beaconParts={group:e,beam:s,inner:r,core:l,ring:u,beamMat:n,innerMat:a,coreMat:o,ringMat:c}}function D2(i){const t=new Zc(12577279,15979426,1.15);t.name="env.hemi",i.group.add(t);const e=new po(16769984,2.7);e.name="env.sun",e.position.set(bs.x*130,bs.y*130,bs.z*130),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.camera.left=-28,e.shadow.camera.right=28,e.shadow.camera.top=28,e.shadow.camera.bottom=-28,e.shadow.camera.near=10,e.shadow.camera.far=330,e.shadow.bias=-5e-4,e.shadow.normalBias=.45,e.shadow.camera.updateProjectionMatrix(),e.target.position.set(0,0,0),i.group.add(e.target),i.group.add(e);const n=new po(9427199,.55);n.name="env.fill",n.position.set(-40,24,-70),n.castShadow=!1,i.group.add(n),i.group.add(n.target),i.sun=e,i.hemi=t}const I2={xMin:-540,xMax:540,centerZ:0,halfWidth:9,sidewalk:4};function F2(){return[new N(-12,.13,16.4),new N(24,0,28),new N(-150,0,30),new N(-300,.13,15.8),new N(118,0,24.5),new N(ce.pierX,.19,58),new N(ce.pierX,.19,75),new N(-70,.06,-20.6),new N(-60,0,-44),new N(60,0,-40),new N(180,.13,12.7),new N(420,0,-34)]}function N2(i){const t=[],e=[-6.6,-2.4],n=[2.4,6.6];let s=0;for(let a=-500;a<=500;a+=38){const r=e[s%2],o=n[(s+1)%2];t.push({x:a+(i()-.5)*6,z:r,heading:Ee/2}),t.push({x:a+14+(i()-.5)*6,z:o,heading:-Ee/2}),s++}return t}function U2(i,{quality:t="high",seed:e=9}={}){const n=t!=="low",s=e>>>0||9,a=Vi(s),r=(b,D)=>b===void 0?a():b+(D-b)*a();r.rand=a,r.range=(b,D)=>b+(D-b)*a(),r.pick=b=>b[a()*b.length|0],r.chance=b=>a()<b,r.int=(b,D)=>b+Math.floor(a()*(D-b+1));const o=new ie;o.name="environment",i.add(o),i.fog||(i.fog=new Oc(15913907,.0017));const l=i.fog,c={window:Ix(),signs:Ux(),tile:kx(),plank:Bx(),road:Ox(),cloud:zx(),glow:Gx()},h=Hx(c),u={city0:new Ye("cityW",h.matStatic,{cast:!0}),city1:new Ye("cityM",h.matStatic,{cast:!0}),city2:new Ye("cityE",h.matStatic,{cast:!0}),back:new Ye("backRow",h.matStatic,{cast:!0}),ground:new Ye("ground",h.matStatic,{cast:!1}),structure:new Ye("structure",h.matStatic,{cast:!0}),props:new Ye("props",h.matStatic,{cast:!0}),fine:new Ye("propsFine",h.matStatic,{cast:!1}),glow:new Ye("glow",h.matGlow,{cast:!1,receive:!1}),skyline:new Ye("skyline",h.matStatic,{cast:!1,receive:!1}),tile:new Ye("sidewalk",h.matTile,{paint:!1}),plank:new Ye("planks",h.matPlank,{paint:!1})},f={group:o,mats:h,tex:c,rng:r,B:u,colliders:[],circles:[],windows:[],signs:[],flags:[],palmsTall:[],palmsFan:[],anim:{}};Jx(f),Qx(f),i2(f),s2(f),a2(f),d2(f),f2(f),p2(f),m2(f),g2(f),_2(f),R2(f),x2(f),v2(f);const d=(b,D,R)=>{const F=b.build();return F?(F.name="env."+D,R!==void 0&&(F.receiveShadow=R),f.group.add(F),F):null},p={city0:d(u.city0,"cityW"),city1:d(u.city1,"cityM"),city2:d(u.city2,"cityE"),back:d(u.back,"backRow"),ground:d(u.ground,"ground"),structure:d(u.structure,"structure"),props:d(u.props,"props"),fine:d(u.fine,"propsFine"),glow:d(u.glow,"glow"),skyline:d(u.skyline,"skyline",!1)},_=d(u.tile,"sidewalk");_&&(_.receiveShadow=!0,_.castShadow=!1);const g=d(u.plank,"planks");g&&(g.receiveShadow=!0,g.castShadow=!1),D2(f),w2(f),E2(f),T2(f),P2(f),A2(f),L2(f),l&&l.isFogExp2&&(f.anim.oceanUniforms.uFogDensity.value=Math.max(l.density*1.35,.0016),f.anim.oceanUniforms.uFog.value.copy(l.color),f.anim.skyUniforms&&f.anim.skyUniforms.uFogColor.value.copy(l.color));const m=f.anim;let v=0;function w(b,D){if(!b||!b.mesh)return;const R=b.mesh.count;if(R<=0)return;const F=b.data;for(let B=0;B<R;B++){const W=F[B],U=Math.sin(D*.9+W.phase)*W.amp*.6,H=Math.sin(D*1.25+W.phase*1.4)*W.amp;Xe.set(U,W.ry,H,"YXZ"),Ne.setFromEuler(Xe),Ue.set(W.x,W.y,W.z),ke.set(W.sx,W.sy,W.sx),b.mesh.setMatrixAt(B,Gn.compose(Ue,Ne,ke))}b.mesh.instanceMatrix.needsUpdate=!0}function M(b,D,R){let F=b;F>0?F>.1&&(F=.1):F=0,v+=F;const B=v;m.oceanUniforms.uTime.value=B,m.skyUniforms&&(m.skyUniforms.uTime.value=B,l&&l.isFogExp2&&(m.skyUniforms.uFogColor.value.copy(l.color),m.oceanUniforms.uFog.value.copy(l.color),m.oceanUniforms.uFogDensity.value=Math.max(l.density*1.35,.0016))),D&&(m.sky.position.copy(D.position),m.sunSprite&&m.sunSprite.position.copy(D.position).addScaledVector(bs,80)),w(m.palmTall,B),w(m.palmFan,B);const W=m.wheel;if(W){m.wheelAngle=(m.wheelAngle+F*.13)%Oe,W.rotation.x=m.wheelAngle;const H=m.gondolas;if(H){const tt=m.gondolaCenter,G=m.gondolaRadius,Y=H.count;for(let k=0;k<Y;k++){const et=m.wheelAngle+k/Y*Oe,K=Math.sin(B*1.3+k*.9)*.045;Xe.set(K,0,0,"YXZ"),Ne.setFromEuler(Xe),Ue.set(tt.x,tt.y+Math.cos(et)*G,tt.z+Math.sin(et)*G),ke.set(1,1,1),H.setMatrixAt(k,Gn.compose(Ue,Ne,ke))}H.instanceMatrix.needsUpdate=!0}}if(m.clouds){const H=m.clouds,tt=H.count,G=D?D.position.x:0,Y=D?D.position.z:0,k=m.cloudData;for(let et=0;et<tt;et++){const K=k[et],rt=K.x+Math.sin(B*.035+K.phase)*26,Ft=Math.atan2(G-rt,Y-K.z);Xe.set(0,Ft,0),Ne.setFromEuler(Xe),Ue.set(rt,K.y,K.z),ke.set(K.w,K.h,1),H.setMatrixAt(et,Gn.compose(Ue,Ne,ke))}H.instanceMatrix.needsUpdate=!0}if(m.gulls){const H=m.gulls,tt=H.count,G=m.gullData;for(let Y=0;Y<tt;Y++){const k=G[Y],et=B*k.speed+k.phase,K=k.cx+Math.cos(et)*k.r,rt=k.cz+Math.sin(et)*k.r,Ft=k.y+Math.sin(B*.8+k.phase)*1.5;Xe.set(Math.sin(et*1.7)*.2,-et,Math.sin(B*1.1+k.phase)*.3,"YXZ"),Ne.setFromEuler(Xe),Ue.set(K,Ft,rt);const it=1+Math.sin(B*6.5+k.phase)*.14;ke.set(k.s,k.s*it,k.s),H.setMatrixAt(Y,Gn.compose(Ue,Ne,ke))}H.instanceMatrix.needsUpdate=!0}if(m.boats){const H=m.boats,tt=H.count,G=m.boatData;for(let Y=0;Y<tt;Y++){const k=G[Y];Xe.set(Math.sin(B*.7+k.phase)*.05,k.ry,Math.cos(B*.55+k.phase)*.04,"YXZ"),Ne.setFromEuler(Xe),Ue.set(k.x,k.baseY+Math.sin(B*.85+k.phase)*.1,k.z),ke.set(k.s,k.s,k.s),H.setMatrixAt(Y,Gn.compose(Ue,Ne,ke))}H.instanceMatrix.needsUpdate=!0}if(m.buoys){const H=m.buoys,tt=H.count,G=m.buoyData;for(let Y=0;Y<tt;Y++){const k=G[Y];Xe.set(Math.sin(B*1.1+k.phase)*.14,k.phase,Math.cos(B*.9+k.phase)*.12,"YXZ"),Ne.setFromEuler(Xe),Ue.set(k.x,-.16+Math.sin(B*1.05+k.phase)*.14,k.z),ke.set(k.s,k.s,k.s),H.setMatrixAt(Y,Gn.compose(Ue,Ne,ke))}H.instanceMatrix.needsUpdate=!0}if(m.flags){const H=m.flags,tt=H.count,G=m.flagData;for(let Y=0;Y<tt;Y++){const k=G[Y];Xe.set(Math.sin(B*2.4+k.phase)*.18,k.ry+Math.sin(B*1.6+k.phase)*.22,0,"YXZ"),Ne.setFromEuler(Xe),Ue.set(k.x,k.y+Math.sin(B*2.1+k.phase)*.06,k.z),ke.set(k.scale,k.scale,k.scale),H.setMatrixAt(Y,Gn.compose(Ue,Ne,ke))}H.instanceMatrix.needsUpdate=!0}const U=m.beaconParts;if(U){const H=.5+.5*Math.sin(B*2);U.beamMat.opacity=.12+H*.08,U.innerMat.opacity=.18+H*.12,U.coreMat.opacity=.7+H*.3;const tt=1+Math.sin(B*2)*.14;U.core.scale.setScalar(tt),U.core.position.y=2.6+Math.sin(B*1.4)*.18,U.ringMat.opacity=.5+H*.4,U.ring.scale.setScalar(1+Math.sin(B*2+.6)*.09),U.ring.rotation.y=B*.7}}let T=n?"high":"low";function A(b){const D=b!=="low";T=D?"high":"low",p.fine&&(p.fine.visible=D);for(const F of["city0","city1","city2","back","structure"])p[F]&&(p[F].castShadow=D);if(p.props&&(p.props.castShadow=D),m.palmTall&&m.palmTall.mesh&&(m.palmTall.mesh.castShadow=D),m.palmFan&&m.palmFan.mesh&&(m.palmFan.mesh.castShadow=D),m.gondolas&&(m.gondolas.castShadow=D),m.sunSprite&&(m.sunSprite.visible=D),f.sun){f.sun.castShadow=D;const F=D?2048:1024;f.sun.shadow.mapSize.x!==F&&(f.sun.shadow.mapSize.set(F,F),f.sun.shadow.map&&(f.sun.shadow.map.dispose(),f.sun.shadow.map=null))}const R=(F,B,W)=>{F&&(F.count=D?B:Math.max(1,Math.floor(B*W)))};m.palmTall&&(m.palmTall.mesh.count=D?m.palmTall.full:Math.floor(m.palmTall.full*.7)),m.palmFan&&(m.palmFan.mesh.count=D?m.palmFan.full:Math.floor(m.palmFan.full*.7)),R(m.gulls,m.gullFull,.45),R(m.boats,m.boatFull,.6),R(m.buoys,m.buoyFull,.55),R(m.clouds,m.cloudFull,.55),R(m.flags,m.flagFull,.6),m.oceanUniforms&&(m.oceanUniforms.uSparkle.value=D?1:.55)}return A(T),{group:o,colliders:f.colliders,circles:f.circles,bounds:{xMin:-540,xMax:540,zMin:-68,zMax:44},road:I2,sideStreets:Nn.map(b=>({x:b,width:14,zMin:-62,zMax:-13})),start:{x:-12,z:3.6,heading:Ee/2},safehouse:{x:-70,z:-20,radius:9},pier:{x:ce.pierX,zMin:ce.pierZMin,zMax:ce.pierZMax},featherSpots:F2(),npcSpawns:N2(r),sun:f.sun,hemi:f.hemi,update:M,setQuality:A}}const qs=new Me,kr=new Kn,dl=new hi,fl=new N,Br=new N,Ji=new Ht;function k2(){const i=document.createElement("canvas");i.width=64,i.height=128;const t=i.getContext("2d");t.clearRect(0,0,64,128),t.translate(32,64),t.strokeStyle="rgba(255,255,255,0.95)",t.lineWidth=4,t.beginPath(),t.moveTo(0,60),t.lineTo(0,-36),t.stroke(),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(0,-40),t.bezierCurveTo(26,-24,31,8,8,36),t.bezierCurveTo(5,46,3,55,0,61),t.bezierCurveTo(-4,50,-9,42,-13,34),t.bezierCurveTo(-32,12,-25,-21,0,-40),t.fill(),t.globalCompositeOperation="destination-out",t.lineWidth=2;for(let n=0;n<7;n++){const s=-26+n*10;t.beginPath(),t.moveTo(4,s),t.lineTo(20,s+5),t.stroke(),t.beginPath(),t.moveTo(-4,s+3),t.lineTo(-18,s+8),t.stroke()}t.globalCompositeOperation="source-over";const e=new Ja(i);return e.colorSpace=$e,e}function B2(i=64,t=.1){const e=document.createElement("canvas");e.width=i,e.height=i;const n=e.getContext("2d"),s=n.createRadialGradient(i/2,i/2,i*t,i/2,i/2,i/2);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.55,"rgba(255,255,255,0.55)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,i,i);const a=new Ja(e);return a.colorSpace=$e,a}class O2{constructor(t,{quality:e="high"}={}){this.scene=t,this.quality=e,this.maxFeathers=e==="low"?70:150,this.time=0;const n=new Vn(.17,.44);n.translate(0,.12,0);const s=new kn({map:k2(),transparent:!0,alphaTest:.28,side:mn,depthWrite:!1,vertexColors:!0,toneMapped:!1});this.feathers=new Mi(n,s,this.maxFeathers),this.feathers.instanceMatrix.setUsage(zi),this.feathers.frustumCulled=!1,this.feathers.count=0,this.feathers.castShadow=!1,t.add(this.feathers),this.fp=[];for(let l=0;l<this.maxFeathers;l++)this.fp.push({life:0,max:1,pos:new N,vel:new N,rot:new N,rv:new N,scale:1,tint:new Ht});this.fi=0,this.pointTex=B2(64,.05);const a=new Be;this.pMax=e==="low"?220:480,this.ppos=new Float32Array(this.pMax*3),this.pcol=new Float32Array(this.pMax*3),a.setAttribute("position",new Je(this.ppos,3)),a.setAttribute("color",new Je(this.pcol,3)),this.points=new qf(a,new X0({size:.32,map:this.pointTex,transparent:!0,depthWrite:!1,vertexColors:!0,opacity:.9,sizeAttenuation:!0,blending:ea,toneMapped:!1,alphaTest:.02})),this.points.frustumCulled=!1,t.add(this.points),this.pp=[];for(let l=0;l<this.pMax;l++)this.pp.push({life:0,max:1,pos:new N,vel:new N,drag:1,grav:0,size:1,kind:0});this.pi=0,this.pGeo=a,this.skidMax=e==="low"?36:80;const r=new Vn(.24,1.05);r.rotateX(-Math.PI/2);const o=new kn({color:1711398,transparent:!0,opacity:.24,depthWrite:!1});this.skids=new Mi(r,o,this.skidMax),this.skids.instanceMatrix.setUsage(zi),this.skids.frustumCulled=!1,this.skids.count=0,t.add(this.skids),this.ski=0,this.skidLife=new Float32Array(this.skidMax),this.speedGeo=new Be,this.speedPos=new Float32Array(180),this.speedGeo.setAttribute("position",new Je(this.speedPos,3)),this.speedLines=new Xf(this.speedGeo,new W0({color:16774108,transparent:!0,opacity:0,depthWrite:!1,blending:ki})),this.speedLines.frustumCulled=!1,t.add(this.speedLines),this.speedPhase=new Float32Array(120);for(let l=0;l<30;l++)this.speedPhase[l*4]=(Math.random()-.5)*14,this.speedPhase[l*4+1]=Math.random()*6,this.speedPhase[l*4+2]=Math.random()*2+.6,this.speedPhase[l*4+3]=Math.random();this._skidSpawn=0}setQuality(t){this.quality=t,this.points.material.size=t==="low"?.26:.32,this.speedLines.visible=t!=="low"}spawnFeathers(t,e=14,n=16774108,s=1){const a=Math.min(this.quality==="low"?Math.ceil(e*.55):e,this.maxFeathers);for(let r=0;r<a;r++){const o=this.fp[this.fi];this.fi=(this.fi+1)%this.maxFeathers,o.life=0,o.max=1.8+Math.random()*2.4,o.pos.copy(t),o.pos.x+=(Math.random()-.5)*.7,o.pos.y+=.35+Math.random()*1.5,o.pos.z+=(Math.random()-.5)*.7,o.vel.set((Math.random()-.5)*7*s,3.4+Math.random()*5.2*s,(Math.random()-.5)*7*s),o.rot.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),o.rv.set((Math.random()-.5)*9,(Math.random()-.5)*9,(Math.random()-.5)*9),o.scale=.75+Math.random()*.9,Ji.set((n instanceof Ht,n)),o.tint.copy(Ji),Math.random()<.25&&o.tint.set(16777215)}this.feathers.count=this.maxFeathers,this._syncFeatherColors()}spawnDust(t,e=8,n=15979426,s=1){const a=this.quality==="low"?Math.ceil(e*.6):e;for(let r=0;r<a;r++){const o=this.pp[this.pi];this.pi=(this.pi+1)%this.pMax,o.life=0,o.max=.5+Math.random()*.7,o.pos.copy(t),o.pos.y+=.1,o.vel.set((Math.random()-.5)*3.4*s,.5+Math.random()*1.8*s,(Math.random()-.5)*3.4*s),o.drag=2.4,o.grav=-.4,o.size=1,o.kind=0,Ji.set(n),this._setPoint(o,Ji)}}spawnSplash(t,e=18,n=1){for(let s=0;s<e;s++){const a=this.pp[this.pi];this.pi=(this.pi+1)%this.pMax,a.life=0,a.max=.55+Math.random()*.8,a.pos.copy(t),a.vel.set((Math.random()-.5)*4*n,2.6+Math.random()*4.6*n,(Math.random()-.5)*4*n),a.drag=1.1,a.grav=-10,a.size=1.4,a.kind=1,Ji.set(Math.random()<.5?11465967:16777215),this._setPoint(a,Ji)}}spawnSparks(t,e=10,n=16763755,s=null){for(let a=0;a<e;a++){const r=this.pp[this.pi];this.pi=(this.pi+1)%this.pMax,r.life=0,r.max=.28+Math.random()*.45,r.pos.copy(t),r.vel.set((Math.random()-.5)*5,Math.random()*3.5,(Math.random()-.5)*5),s&&r.vel.addScaledVector(s,2.5),r.drag=1.8,r.grav=-6,r.size=.75,r.kind=2,Ji.set(n),this._setPoint(r,Ji)}}spawnConfetti(t,e=18){this.spawnFeathers(t,e,16763755,1.1),this.spawnFeathers(t,Math.ceil(e*.4),3070152,.9)}_setPoint(t,e){this.pp.indexOf(t)<0||(t.tint=t.tint||new Ht,t.tint.copy(e))}_syncFeatherColors(){this.feathers.instanceColor||(this.feathers.instanceColor=new pc(new Float32Array(this.maxFeathers*3),3));for(let t=0;t<this.maxFeathers;t++)this.feathers.instanceColor.setXYZ(t,1,1,1);this.feathers.instanceColor.needsUpdate=!0}addSkid(t,e,n,s=1){const a=this.ski;this.ski=(this.ski+1)%this.skidMax,dl.set(0,n,0),kr.setFromEuler(dl),fl.set(t,.016+a%7*7e-4,e),Br.set(1,1,.8+Math.min(1.4,s)),qs.compose(fl,kr,Br),this.skids.setMatrixAt(a,qs),this.skids.instanceMatrix.needsUpdate=!0,this.skids.count=Math.max(this.skids.count,Math.min(this.skidMax,this.ski+1))}update(t,e,n){this.time+=t;let s=!1;for(let r=0;r<this.feathers.count;r++){const o=this.fp[r];if(o.life>=o.max){qs.makeScale(0,0,0),this.feathers.setMatrixAt(r,qs);continue}o.life+=t,s=!0,o.vel.y-=7.6*t,o.vel.multiplyScalar(1-1.55*t),o.pos.y<.04&&(o.vel.y*=-.2,o.vel.x*=.7,o.vel.z*=.7,o.pos.y=.04),o.pos.addScaledVector(o.vel,t),o.pos.x+=Math.sin(this.time*2.1+r)*t*.5,o.rot.addScaledVector(o.rv,t);const l=Math.min(1,(o.max-o.life)/.5);kr.setFromEuler(dl.set(o.rot.x,o.rot.y,o.rot.z)),Br.setScalar(o.scale*Math.max(.01,l)),qs.compose(o.pos,kr,Br),this.feathers.setMatrixAt(r,qs),this.feathers.instanceColor&&this.feathers.instanceColor.setXYZ(r,o.tint.r,o.tint.g,o.tint.b)}this.feathers.instanceColor&&(this.feathers.instanceColor.needsUpdate=!0),this.feathers.instanceMatrix.needsUpdate=!0,s||(this.feathers.count=0);for(let r=0;r<this.pMax;r++){const o=this.pp[r],l=r*3;if(o.life>=o.max){this.ppos[l+1]=-999;continue}if(o.life+=t,o.vel.y+=o.grav*t,o.vel.multiplyScalar(1-o.drag*t),o.pos.addScaledVector(o.vel,t),o.kind===1&&o.pos.y<0){this.ppos[l+1]=-999,o.life=o.max;continue}this.ppos[l]=o.pos.x,this.ppos[l+1]=o.pos.y,this.ppos[l+2]=o.pos.z;const c=Math.max(0,1-o.life/o.max)*o.size;this.pcol[l]=(o.tint?.r??1)*c,this.pcol[l+1]=(o.tint?.g??1)*c,this.pcol[l+2]=(o.tint?.b??1)*c}this.pGeo.attributes.position.needsUpdate=!0,this.pGeo.attributes.color.needsUpdate=!0;const a=n?Math.min(1,Math.max(0,(n.speed-13)/15)):0;if(this.speedLines.material.opacity=a*.22,a>.02&&e){const r=e.position,o=fl.set(0,0,-1).applyQuaternion(e.quaternion),l=new N().crossVectors(o,e.up).normalize(),c=new N().crossVectors(l,o).normalize(),h=this.speedPos;for(let u=0;u<30;u++){const f=u*6,d=this.speedPhase[u*4],p=this.speedPhase[u*4+1],_=this.speedPhase[u*4+2],g=5+(this.time*(12+_*8)+this.speedPhase[u*4+3]*40)%26,m=r.x+l.x*d+c.x*p*.3+o.x*g,v=r.y+l.y*d+c.y*p*.3+o.y*g,w=r.z+l.z*d+c.z*p*.3+o.z*g;h[f]=m,h[f+1]=v,h[f+2]=w,h[f+3]=m-o.x*(1.2+a*2.8),h[f+4]=v-o.y*(1.2+a*2.8),h[f+5]=w-o.z*(1.2+a*2.8)}this.speedGeo.attributes.position.needsUpdate=!0}}}const Ys=[{name:"跟随",dist:7.4,height:3.2,look:5.2,side:.1,fov:62,rate:7.5},{name:"近景",dist:4.7,height:2.15,look:4.2,side:.05,fov:68,rate:10},{name:"远景",dist:11.5,height:5.2,look:8.5,side:.2,fov:58,rate:4.6}],Du=new N,z2=new N,pl=new N,Di=new N,Or=new N,Ii=new N;class G2{constructor(t,e){this.camera=t,this.env=e,this.mode=0,this.trauma=0,this.t=0,this.fov=Ys[0].fov,this.punch=0,this.shakeScale=1,this._lookInit=!1,this._posInit=!1,this._colliders=e?.colliders||[],this._groundY=.9,this._roll=0,this._lastMode=-1}reset(t){this._lookInit=!1,this._posInit=!1,this.trauma=0,this.punch=0,this.fov=Ys[this.mode].fov,this._roll=0,this._lookInit=!1,t&&this.snap(t)}snap(t){const e=Ys[this.mode],n=Du.set(Math.sin(t.heading),0,Math.cos(t.heading));Ii.copy(t.pos).addScaledVector(n,-e.dist),Ii.y+=e.height,this.camera.position.copy(Ii),this.fov=e.fov,this.camera.fov=e.fov,this.camera.updateProjectionMatrix(),Di.copy(t.pos).addScaledVector(n,e.look),Di.y+=1.35,this.camera.lookAt(Di),Or.copy(Di),this._lookInit=!0,this._posInit=!0}cycle(){return this.mode=(this.mode+1)%Ys.length,Ys[this.mode].name}addTrauma(t){this.trauma=Math.min(1,this.trauma+t)}punchFov(t){this.punch=Math.max(this.punch,t)}update(t,e){const n=Ys[this.mode];this._lastMode!==this.mode&&(this._lastMode=this.mode,this.mode===2&&(this._posInit=!1)),this.t+=t;const s=Math.min(1,Math.abs(e.speed)/26),a=Du.set(Math.sin(e.heading),0,Math.cos(e.heading)),r=z2.set(-Math.cos(e.heading),0,Math.sin(e.heading)),o=n.dist+s*.9+(e.boosting?.7:0),l=n.height+s*.25,c=n.look+s*3.4;Ii.copy(e.pos).addScaledVector(a,-o).addScaledVector(r,-e.lean*n.side*4),Ii.y=Math.max(this._groundY,e.pos.y+l),Di.copy(e.pos).addScaledVector(a,c).addScaledVector(r,e.lean*1.6),Di.y=e.pos.y+1.35;const h=this._resolve(Di,Ii);if(Ii.copy(h),!this._posInit)this.camera.position.copy(Ii),this._posInit=!0;else{const p=1-Math.exp(-n.rate*t);this.camera.position.lerp(Ii,p)}if(!this._lookInit)Or.copy(Di),this._lookInit=!0;else{const p=1-Math.exp(-(n.rate+3.5)*t);Or.lerp(Di,p)}this.punch=Math.max(0,this.punch-t*10);const u=this.camera.aspect<.82?(.82-this.camera.aspect)*38:0,f=n.fov+u+s*8.5+(e.boosting?6:0)-this.punch;this.fov+=(f-this.fov)*Math.min(1,t*4.5),Math.abs(this.camera.fov-this.fov)>.01&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix());const d=-e.lean*(.06+s*.05);if(this._roll+=(d-this._roll)*Math.min(1,t*6),this.camera.up.set(0,1,0),this.camera.lookAt(Or),this.camera.rotateZ(this._roll),this.trauma=Math.max(0,this.trauma-t*1.5),this.trauma>.001&&this.shakeScale>0){const p=this.trauma*this.trauma*this.shakeScale,_=this.t,g=(Math.sin(_*41.3)*.55+Math.sin(_*27.7)*.45)*.22*p,m=(Math.sin(_*37.1)*.5+Math.sin(_*23.3)*.5)*.18*p;this.camera.translateX(g),this.camera.translateY(m),this.camera.rotateZ(Math.sin(_*29.1)*.012*p)}}_resolve(t,e){const n=e.x-t.x,s=e.z-t.z;if(n*n+s*s<1e-4)return e;let r=1;for(let o=0;o<this._colliders.length;o++){const l=this._colliders[o],c=H2(t.x,t.z,e.x,e.z,l.minX-.35,l.maxX+.35,l.minZ-.35,l.maxZ+.35);c!==null&&c<r&&(r=c)}return r<1?(pl.copy(t).lerp(e,Math.max(.08,r-.06)),pl.y=Math.max(this._groundY,t.y+(e.y-t.y)*Math.max(.08,r-.06)),pl):e}}function H2(i,t,e,n,s,a,r,o){const l=e-i,c=n-t;let h=0,u=1;if(Math.abs(l)<1e-6){if(i<s||i>a)return null}else{let f=(s-i)/l,d=(a-i)/l;if(f>d){const p=f;f=d,d=p}if(h=Math.max(h,f),u=Math.min(u,d),h>u)return null}if(Math.abs(c)<1e-6){if(t<r||t>o)return null}else{let f=(r-t)/c,d=(o-t)/c;if(f>d){const p=f;f=d,d=p}if(h=Math.max(h,f),u=Math.min(u,d),h>u)return null}return h}const Ln={bomber:{id:"bomber",name:"海滨轰炸机",short:"轰炸机",value:0,heat:0,maxSpeed:18.5,accel:8.2,brake:15,handling:2.55,boostMax:1,boostForce:8.5,color:3070152,accent:16739162,desc:"你最靠谱的海滩巡洋舰，闻起来像防晒霜。"},fixie:{id:"fixie",name:"火烈鸟死飞",short:"死飞",value:480,heat:.85,maxSpeed:23.5,accel:10.2,brake:13,handling:3.25,boostMax:1,boostForce:9.5,color:16732058,accent:16774108,desc:"没有刹车，没有变速，没有恐惧。主要是没有刹车。"},tank:{id:"tank",name:"提基坦克",short:"坦克",value:760,heat:1.15,maxSpeed:25.5,accel:6.8,brake:17,handling:2.05,boostMax:1,boostForce:10,color:16763755,accent:10217668,desc:"焊了个提基酒吧的货运自行车。快得离谱。"},tandem:{id:"tandem",name:"火箭双人车",short:"双人",value:980,heat:1.25,maxSpeed:22,accel:8.8,brake:14,handling:2.35,boostMax:1.55,boostForce:11.5,color:13215723,accent:3070152,desc:"两个座位，一枚偷来的火箭绑在后座。"},goldwing:{id:"goldwing",name:"镀金海鸥",short:"海鸥",value:1650,heat:1.8,maxSpeed:27,accel:9.6,brake:16,handling:2.9,boostMax:1.2,boostForce:12,color:16763755,accent:16774108,desc:"纯金打造。馊主意。海岸线上的皇冠明珠。"},cop:{id:"cop",name:"圣鹈鹕巡逻车",short:"巡逻",value:1250,heat:2.2,maxSpeed:25,accel:9.2,brake:16,handling:2.75,boostMax:1,boostForce:10.5,color:1319741,accent:16732058,desc:"从圣鹈鹕自行车巡逻队顺来的。非常缺德。"}},Iu={player:{label:"马龙·“大嘴”·维加",jacket:3070152,beak:16753215,accent:16732058,hat:"cap"},gus:{label:"大块头格斯·古拉",jacket:16739162,beak:16751165,accent:16763755,hat:"chain"},pouchette:{label:"波谢特·拉包",jacket:16732058,beak:16757854,accent:16774108,hat:"sunhat"},steve:{label:"邋遢史蒂夫",jacket:10217668,beak:14252590,accent:1319741,hat:"fanny"},mimi:{label:"咪咪·拉芙",jacket:13215723,beak:16755021,accent:16774108,hat:"pearls"},cop:{label:"圣鹈鹕自行车巡警",jacket:1319741,beak:16753215,accent:3070152,hat:"patrol"},racer:{label:"阳光桑尼",jacket:16763755,beak:16748334,accent:3070152,hat:"headband"},tourist:{label:"海滩游客",jacket:9426943,beak:16757854,accent:16739162,hat:"visor"}},Js=[{style:"gus",bikeId:"tank",speed:8.2,quip:"喂！那是我的提基坦克，你这只长毛的贼！"},{style:"pouchette",bikeId:"goldwing",speed:10.5,quip:"你知不知道这车多贵？叫我的律师来。再叫我的另一个律师！"},{style:"steve",bikeId:"fixie",speed:9.5,quip:"那车是我捡的！在垃圾箱里捡的！一个非常贵的垃圾箱！"},{style:"mimi",bikeId:"tandem",speed:8.8,quip:"这是双人车，你这个彻头彻尾的祸害！"},{style:"racer",bikeId:"fixie",speed:12.2,quip:"想比赛？行啊。你已经输了！"},{style:"tourist",bikeId:"bomber",speed:6.5,quip:"有人告诉我这是家庭海滩！"}],bo=["克莱图斯警官","迪娜副警长","比克斯利警长","普卢姆学员"],Fu=["靠边停车！你晃得太危险了！","那辆车有车牌号的，你知道吗！","以圣鹈鹕自行车巡逻队的名义，立刻停车！","我得看看你这张鸟嘴的驾照！","你不能像捡贝壳一样到处捡车！","立刻离开犯罪现场，用脚蹬的！","我追了你六个街区，头盔里全是沙子！"],ml=["重大自行车盗窃罪，外加鸟嘴过于嚣张。","巡警扣了你的车，也扣了你的尊严。","你被宣读权利了。鹈鹕版基本就是一顿乱叫。","翅膀被铐，车没了，防晒霜也被没收。","日落前你就能出去。车可出不去。","你被控“骑得太好，形迹可疑”。"],Nu=["拿来吧你！","现在是我的了！","一嘴叼走！","谢谢，下一位！","不好意思，不不好意思！","白嫖成功！","车不错。归我了。","被鹈鹕了！"],Uu=["羽毛漫天！","再见，小鸟！","一脚送走！","滚出我的鸟群！","鞋底执法！"],ku=["赃款落袋","干净撤离","栖木认证","尾羽换现金"],Bu=["KPEL 88.8——阳光全天候，音乐不打烊。","你在珊瑚海岸，和桑迪·肖一起吹海风。保持松弛。","天气：100% 有鹈鹕。交通：也全是鹈鹕。","刚才那首《木板路晒伤》还在你脑子里循环。不用谢。","记住：自行车，就是一辆你可以偷走的友谊。"],zr={steal:"偷一辆车",stealMore:"再偷一辆",escape:"甩掉巡警",bank:"去栖木存赃款"},gl=7.5,Ou=3.6,_l=5,V2={gus:"大块头格斯会记住这件事。大块头格斯什么都记得。",pouchette:"波谢特正在给律师打电话。还有她的心理医生。",steve:"史蒂夫已经去找下一个垃圾箱自行车了。",mimi:"咪咪的帽子没事。咪咪的尊严有事。",racer:"桑尼下次会赢你。大概吧。也许吧。",tourist:"这位游客准备写一条措辞非常严厉的差评。",cop:"巡逻队会记住这一脚。"},zu={KeyW:"throttle",ArrowUp:"throttle",KeyS:"brake",ArrowDown:"brake",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"boost",ShiftRight:"boost",Space:"kick",KeyE:"grab",KeyQ:"swap",KeyP:"pause",Escape:"pause",KeyC:"camera",KeyH:"bell",KeyR:"reset",KeyM:"mute",Enter:"enter"};class W2{constructor({onEvent:t}={}){this.held=new Set,this.pressed=new Set,this.released=new Set,this.onEvent=t||(()=>{}),this.enabled=!0,this.touch={steer:0,throttle:0,brake:0,boost:!1,active:!1},this.lastDevice="keyboard",this._bind()}_bind(){window.addEventListener("keydown",e=>{const n=zu[e.code];n&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&e.preventDefault(),!e.repeat&&(this.lastDevice="keyboard",this.held.add(n),this.pressed.add(n),this.onEvent(n,!0)))}),window.addEventListener("keyup",e=>{const n=zu[e.code];n&&(this.held.delete(n),this.released.add(n),this.onEvent(n,!1))}),window.addEventListener("blur",()=>this.clear());const t=document.getElementById("game");t&&(t.addEventListener("mousedown",e=>{this.lastDevice="mouse",e.button===0&&(this.pressed.add("grab"),this.held.add("grab")),e.button===2&&(this.pressed.add("kick"),this.held.add("kick"))}),window.addEventListener("mouseup",e=>{e.button===0&&this.held.delete("grab"),e.button===2&&this.held.delete("kick")}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("wheel",e=>{e.preventDefault(),this.pressed.add("swap")},{passive:!1}))}setTouchState(t){t&&(this.touch.steer=Pn(t.steer||0,-1,1),this.touch.throttle=Pn(t.throttle||0,0,1),this.touch.brake=Pn(t.brake||0,0,1),this.touch.active=!!t.active)}setTouchBoost(t){this.touch.boost=!!t}get steer(){return Pn((this.held.has("left")?-1:0)+(this.held.has("right")?1:0)+this.touch.steer,-1,1)}get throttle(){return Pn((this.held.has("throttle")?1:0)+this.touch.throttle,0,1)}get brake(){return Pn((this.held.has("brake")?1:0)+this.touch.brake,0,1)}get boost(){return this.held.has("boost")||this.touch.boost}get kickHeld(){return this.held.has("kick")}get grabHeld(){return this.held.has("grab")}consume(t){return this.pressed.has(t)?(this.pressed.delete(t),!0):!1}wasReleased(t){return this.released.has(t)}endFrame(){this.pressed.clear(),this.released.clear()}clear(){this.held.clear(),this.pressed.clear(),this.released.clear(),this.touch.steer=0,this.touch.throttle=0,this.touch.brake=0,this.touch.boost=!1}}function Pn(i,t,e){return i<t?t:i>e?e:i}const Jc="pelican-vice.save.v1",xl={bestBanked:0,bestHaul:0,bestCombo:1,runs:0,busts:0,thefts:0,kicks:0,totalFeathers:0,feathers:[],settings:{music:.7,sfx:.85,quality:"auto",shake:1,reduceMotion:!1,touchControls:!1},seenIntro:!1};function yd(i,t){if(!t||typeof t!="object")return i;const e=Array.isArray(i)?i.slice():{...i};for(const n of Object.keys(i)){const s=i[n],a=t[n];Array.isArray(s)?e[n]=Array.isArray(a)?a.slice(0,64):s:s&&typeof s=="object"?e[n]=yd(s,a):typeof a==typeof s&&(typeof a!="number"||Number.isFinite(a))&&(e[n]=a)}return e}function X2(){try{const i=localStorage.getItem(Jc);return i?yd(xl,JSON.parse(i)):structuredClone(xl)}catch{return structuredClone(xl)}}let Gr=null,vl=0;function q2(i){Gr=i,!vl&&(vl=setTimeout(()=>{if(vl=0,!!Gr){try{localStorage.setItem(Jc,JSON.stringify(Gr))}catch{}Gr=null}},350))}function Y2(i){try{localStorage.setItem(Jc,JSON.stringify(i))}catch{}}const V={sun:16763755,coral:16739162,flamingo:16732058,aqua:3070152,mint:10217668,cream:16774108,sand:15979426,navy:1319741,lilac:13215723,white:16315367,ink:923170,chrome:14476266,gold:15251531,goldDeep:12159534,rubber:2369070,tireSide:16050383,lens:1190707,straw:15256972,wood:12157775,woodDark:9199157,pearl:16774877,steel:10135476},Qc={player:{label:"Marlon “The Beak” Vega",jacket:2074523,beak:16747069,accent:16763755,head:16774884,crest:15916474,pouch:16744018,pants:1780034,cap:1319741,capBrim:16739162,band:13215723,lens:993843,metal:15251531,feet:16753229,hat:"capBack",glasses:"aviator",chain:!0,brow:.3,bulk:1,belly:1,neckLen:1,headSize:1,legLen:1,armLen:1},gus:{label:"Gus Gullet",jacket:16739162,beak:15899466,accent:10217668,head:16181202,crest:15258542,pouch:16747100,pants:15979426,cap:15256972,capBrim:3070152,band:3070152,lens:3812943,metal:14476266,feet:15899466,hat:"sun",glasses:"shades",chain:!1,mustache:!0,pattern:!0,brow:.15,bulk:1.16,belly:1.22,neckLen:.88,headSize:1.04,legLen:1,armLen:1},pouchette:{label:"Pouchette La Rue",jacket:13215723,beak:16752235,accent:16732058,head:16773602,crest:15980996,pouch:16744079,pants:4928864,cap:13215723,capBrim:16732058,band:16732058,lens:5907264,metal:15251531,feet:16756874,hat:"none",glasses:"shades",fanny:!0,earrings:!0,lashes:!0,brow:.1,bulk:.92,belly:.94,neckLen:1.02,headSize:.95,legLen:1,armLen:.98},steve:{label:"Steve Skimmer",jacket:10217668,beak:16753229,accent:3070152,head:15919833,crest:14207144,pouch:16747103,pants:4871528,cap:10217668,capBrim:3070152,band:3070152,lens:1850181,metal:14476266,feet:16753229,hat:"headband",glasses:"round",chain:!1,brow:.25,crestSpike:!0,bulk:1,belly:.95,neckLen:1.12,headSize:.98,legLen:1.02,armLen:1.04},mimi:{label:"Mimi Marlin",jacket:16732058,beak:16756858,accent:16763755,head:16773606,crest:16177598,pouch:16748448,pants:13215723,cap:15256972,capBrim:16732058,band:16732058,lens:5907264,metal:15251531,feet:16756874,hat:"sun",glasses:"none",pearls:!0,earrings:!0,lashes:!0,brow:.05,bulk:.9,belly:.9,neckLen:1.06,headSize:.94,legLen:.99,armLen:.97},cop:{label:"Officer Beakley",jacket:1319741,beak:15769680,accent:3070152,head:16181202,crest:14995632,pouch:14715482,pants:1319741,cap:1319741,capBrim:923170,band:3070152,lens:993843,metal:15251531,feet:15769680,hat:"patrol",glasses:"aviator",badge:!0,radio:!0,mustache:!0,brow:.5,bulk:1.08,belly:1.04,neckLen:.96,headSize:1,legLen:1,armLen:1},racer:{label:"Rico Velo",jacket:3070152,beak:16757575,accent:16739162,head:16445660,crest:16767392,pouch:16754027,pants:1319741,cap:16739162,capBrim:16739162,band:16739162,lens:1715768,metal:14476266,feet:16757575,hat:"headband",glasses:"sport",chain:!1,stripe:!0,numberPlate:!0,brow:.55,bulk:.88,belly:.9,neckLen:1.12,headSize:.96,legLen:1.04,armLen:1.02},tourist:{label:"Brenda Sunhat",jacket:16763755,beak:16751181,accent:16732058,head:16182232,crest:15389876,pouch:16747115,pants:10217668,cap:15256972,capBrim:3070152,band:3070152,lens:4861532,metal:14476266,feet:16751181,hat:"sun",glasses:"shades",camera:!0,fanny:!0,socks:!0,mustache:!0,brow:.2,bulk:1.06,belly:1.12,neckLen:.94,headSize:1,legLen:1,armLen:1}},Sc={bomber:{id:"bomber",wheelR:.42,rearR:.42,wb:1.38,bb:{y:.35,z:-.04},crankR:.16,saddle:{y:.96,z:-.4},bar:{y:1.19,z:.42,w:.74,type:"swept"},head:{y:.58,z:.46},headTube:.34,torsoLean:.18,tireTube:.058,spokes:10,col:{frame:V.coral,frame2:V.cream,accent:V.aqua,rim:V.chrome,tire:V.rubber,tireAccent:V.cream,seat:V.cream,grip:V.navy,fender:V.chrome},fenders:!0,whitewall:!0,chainguard:!0,tailLight:!0},fixie:{id:"fixie",wheelR:.42,rearR:.42,wb:1.24,bb:{y:.36,z:-.02},crankR:.15,saddle:{y:.98,z:-.36},bar:{y:1.02,z:.48,w:.44,type:"drop"},head:{y:.58,z:.44},headTube:.3,torsoLean:.42,tireTube:.045,spokes:8,col:{frame:V.mint,frame2:V.cream,accent:V.aqua,rim:V.aqua,tire:V.rubber,tireAccent:V.aqua,seat:V.navy,grip:V.navy,fender:V.aqua},fenders:!1,whitewall:!1,chainguard:!1,discRear:!0,track:!0,tailLight:!0},tank:{id:"tank",wheelR:.44,rearR:.44,wb:1.55,bb:{y:.36,z:-.12},crankR:.17,saddle:{y:.92,z:-.44},bar:{y:1.22,z:.4,w:.88,type:"wide"},head:{y:.62,z:.5},headTube:.32,torsoLean:.1,tireTube:.085,spokes:12,col:{frame:V.mint,frame2:V.sand,accent:V.coral,rim:V.chrome,tire:V.rubber,tireAccent:V.cream,seat:V.wood,grip:V.coral,fender:V.sand},fenders:!0,whitewall:!0,chainguard:!0,tread:!0,frontBasket:!0,rearCrate:!0,tailLight:!0},tandem:{id:"tandem",wheelR:.42,rearR:.42,wb:1.95,bb:{y:.36,z:.04},crank2:{y:.36,z:-.58},crankR:.16,saddle:{y:.97,z:.1},saddle2:{y:.97,z:-.5},bar:{y:1.2,z:.64,w:.7,type:"upright"},head:{y:.6,z:.7},headTube:.32,torsoLean:.2,tireTube:.05,spokes:10,col:{frame:V.flamingo,frame2:V.cream,accent:V.sun,rim:V.chrome,tire:V.rubber,tireAccent:V.cream,seat:V.navy,grip:V.navy,fender:V.cream},fenders:!0,whitewall:!0,chainguard:!1,tandem:!0,tailLight:!0},goldwing:{id:"goldwing",wheelR:.34,rearR:.46,wb:1.62,bb:{y:.32,z:-.14},crankR:.15,saddle:{y:.84,z:-.56},bar:{y:1.46,z:.1,w:.76,type:"ape"},head:{y:.56,z:.42},headTube:.46,torsoLean:-.1,tireTube:.06,rearTube:.075,spokes:8,col:{frame:V.gold,frame2:V.goldDeep,accent:V.cream,rim:V.gold,tire:V.rubber,tireAccent:V.cream,seat:V.cream,grip:V.cream,fender:V.gold},fenders:!0,whitewall:!0,chainguard:!0,rakeFork:!0,sissyBar:!0,tailLight:!0},cop:{id:"cop",wheelR:.42,rearR:.42,wb:1.34,bb:{y:.36,z:-.05},crankR:.16,saddle:{y:1,z:-.38},bar:{y:1.22,z:.4,w:.7,type:"upright"},head:{y:.62,z:.44},headTube:.32,torsoLean:.14,tireTube:.055,spokes:10,col:{frame:V.white,frame2:V.navy,accent:V.aqua,rim:V.navy,tire:V.rubber,tireAccent:V.cream,seat:V.navy,grip:V.navy,fender:V.white},fenders:!0,whitewall:!0,chainguard:!0,lightbar:!0,panniers:!0,radioBox:!0,tailLight:!0}},Gu=new N(0,-1,0),Sd=new N(1,0,0),wd=new N(0,1,0),Z2=new N(0,0,1),$2=new Me,js=new N,Fn=new N,Qi=new N,Zs=new N,Hr=new N,$s=new N,Ms=new Kn,Ba=new Kn,Mo=new Kn,Rn=(i,t,e)=>i<t?t:i>e?e:i,cn=(i,t,e)=>i+(t-i)*e,Hu=i=>(i=Rn(i,0,1),i*i*(3-2*i)),ni=(i,t)=>typeof i=="number"&&Number.isFinite(i)?i:t,Vu=new Map;function Wi(i,t){let e=Vu.get(i);return e||(e=t(),Vu.set(i,e)),e}const wt=(i,t,e)=>Wi("b:"+i+":"+t+":"+e,()=>new Zn(i,t,e)),te=(i,t,e,n,s)=>Wi("c:"+i+":"+t+":"+e+":"+n+":false",()=>new wn(i,t,e,n||8,1,!1)),ue=(i,t,e,n,s)=>Wi("s:"+i+":"+t+":"+e+":"+6.283+":"+3.1416,()=>new Mn(i,t||12,e||8,0,Math.PI*2,0,Math.PI)),Wu=(i,t,e)=>Wi("h:"+i+":"+t+":"+e,()=>new Mn(i,t,e,0,Math.PI*2,0,Math.PI*.5)),hn=(i,t,e,n,s)=>Wi("t:"+i+":"+t+":"+e+":"+n+":"+6.2832,()=>new rs(i,t,e||6,n||16,Math.PI*2)),Ed=(i,t,e)=>Wi("n:"+i+":"+t+":"+e,()=>new $n(i,t,e)),K2=i=>Wi("uc:"+i,()=>new wn(1,1,1,i,1,!1));function ns(i,t,e){return Wi("sw:"+e,()=>{const n=i.length,s=t||8,a=new Float32Array(n*s*3),r=new N,o=new N,l=new N,c=new N;for(let f=0;f<n;f++){const d=i[f],p=i[f===0?0:f-1],_=i[f===n-1?n-1:f+1];r.set(_.x-p.x,_.y-p.y,_.z-p.z),r.lengthSq()<1e-9&&r.set(0,1,0),r.normalize(),Math.abs(r.y)>.9?o.set(0,0,1):o.set(0,1,0),l.crossVectors(o,r).normalize(),c.crossVectors(r,l).normalize();for(let g=0;g<s;g++){const m=g/s*Math.PI*2,v=Math.cos(m),w=Math.sin(m),M=(f*s+g)*3;a[M]=d.x+l.x*v*d.rx+c.x*w*d.ry,a[M+1]=d.y+l.y*v*d.rx+c.y*w*d.ry,a[M+2]=d.z+l.z*v*d.rx+c.z*w*d.ry}}const h=[];for(let f=0;f<n-1;f++)for(let d=0;d<s;d++){const p=(d+1)%s,_=f*s+d,g=f*s+p,m=(f+1)*s+d,v=(f+1)*s+p;h.push(_,g,m,g,v,m)}const u=new Be;return u.setAttribute("position",new Je(a,3)),u.setIndex(h),u.computeVertexNormals(),u.computeBoundingSphere(),u})}const Xu=new se,Vr=new Ht,Wr=new N,Xr=new N;function Td(i){let t=0,e=0;for(let h=0;h<i.length;h++){const u=i[h][0],f=u.attributes.position;t+=f.count;const d=u.index;e+=d?d.count:f.count}const n=new Float32Array(t*3),s=new Float32Array(t*3),a=new Float32Array(t*3),r=t>65535?new Uint32Array(e):new Uint16Array(e);let o=0,l=0;for(let h=0;h<i.length;h++){const u=i[h][0],f=i[h][1],d=i[h][2]||$2,p=u.attributes.position,_=u.attributes.normal;Xu.getNormalMatrix(d),Vr.setHex(f);const g=Vr.r,m=Vr.g,v=Vr.b;for(let M=0;M<p.count;M++){Wr.fromBufferAttribute(p,M).applyMatrix4(d);const T=(o+M)*3;n[T]=Wr.x,n[T+1]=Wr.y,n[T+2]=Wr.z,_?(Xr.fromBufferAttribute(_,M).applyMatrix3(Xu).normalize(),s[T]=Xr.x,s[T+1]=Xr.y,s[T+2]=Xr.z):(s[T]=0,s[T+1]=1,s[T+2]=0),a[T]=g,a[T+1]=m,a[T+2]=v}const w=d.determinant()<0;if(u.index){const M=u.index.array;for(let T=0;T<M.length;T+=3){const A=M[T]+o,x=M[T+1]+o,b=M[T+2]+o;w?(r[l++]=A,r[l++]=b,r[l++]=x):(r[l++]=A,r[l++]=x,r[l++]=b)}}else for(let M=0;M<p.count;M+=3){const T=M+o;w?(r[l++]=T,r[l++]=T+2,r[l++]=T+1):(r[l++]=T,r[l++]=T+1,r[l++]=T+2)}o+=p.count}const c=new Be;return c.setAttribute("position",new Je(n,3)),c.setAttribute("normal",new Je(s,3)),c.setAttribute("color",new Je(a,3)),c.setIndex(new Je(r,1)),c.computeBoundingSphere(),c}const qu=new Map;function tn(i,t){let e=qu.get(i);return e||(e=Td(t()),qu.set(i,e)),e}const jt={matte:new pn({vertexColors:!0,roughness:.72,metalness:.04}),shiny:new pn({vertexColors:!0,roughness:.3,metalness:.42}),rubber:new pn({vertexColors:!0,roughness:.92,metalness:.02}),glass:new pn({color:V.lens,roughness:.12,metalness:.3,emissive:1195076,emissiveIntensity:.35})},Yu=new Map;function bl(i,t){const e=i+":"+t;let n=Yu.get(e);return n||(n=new pn({color:1052688,roughness:.4,metalness:0,emissive:i,emissiveIntensity:t}),Yu.set(e,n)),n}function Ae(i,t,e,n){const s=new De(t,e);return n&&(s.name=n),s.castShadow=!0,s.receiveShadow=!1,i.add(s),s}function xi(i,t,e,n,s,a,r,o,l){const c=new Me;return Ms.setFromEuler(new hi(n||0,s||0,a||0,"XYZ")),c.compose(js.set(i||0,t||0,e||0),Ms,Fn.set(r===void 0?1:r,o===void 0?1:o,l===void 0?1:l)),c}function q(i,t,e,n,s,a,r,o,l,c,h,u){i.push([t,e,xi(n,s,a,r,o,l,c,h,u)])}const qr=new N,Zu=new N,$u=new Kn,Ku=new Me;function Ot(i,t,e,n,s,a,r,o,l,c){qr.set(a-e,r-n,o-s);const h=qr.length()||.001;qr.multiplyScalar(1/h),$u.setFromUnitVectors(wd,qr),Zu.set((e+a)*.5,(n+r)*.5,(s+o)*.5),Ku.compose(Zu,$u,js.set(l,h,l)),i.push([K2(c||6),t,Ku.clone()])}const Ju=new Ht;function ln(i,t){return Ju.setHex(i).multiplyScalar(t),Ju.getHex()}function La(i,t,e){return ns([{x:0,y:0,z:0,rx:t,ry:t*.3},{x:0,y:i*.35,z:0,rx:t*.92,ry:t*.27},{x:0,y:i*.72,z:0,rx:t*.6,ry:t*.18},{x:0,y:i,z:0,rx:t*.1,ry:t*.06}],6,"feather:"+e)}function J2(){return Wi("foot:v1",()=>{const i=new j0;i.moveTo(-.058,-.05),i.lineTo(-.095,.05),i.quadraticCurveTo(-.108,.16,-.088,.215),i.quadraticCurveTo(-.055,.19,-.045,.15),i.quadraticCurveTo(-.035,.2,0,.25),i.quadraticCurveTo(.035,.2,.045,.15),i.quadraticCurveTo(.055,.19,.088,.215),i.quadraticCurveTo(.108,.16,.095,.05),i.lineTo(.058,-.05),i.quadraticCurveTo(0,-.078,-.058,-.05);const t=new qc(i,{depth:.032,bevelEnabled:!1,curveSegments:3,steps:1});return t.rotateX(Math.PI/2),t.computeVertexNormals(),t.computeBoundingSphere(),t})}function Q2(i,t,e){const n=i.headSize,s=i.bulk,a=i.belly,r=ln(i.crest,.55),o=t+":beak",l=t+":pouch",c=[],h=[],u=[],f=[];q(c,ue(.22*n,14,10),i.head,0,.1*n,.03*n,0,0,0,.98,1,1.06),q(c,ue(.15*n,10,7),i.head,0,0,.1*n,0,0,0,1,.72,.92),q(c,ue(.1*n,10,6),ln(i.head,1.04),0,.21*n,-.03*n,0,0,0,1,.7,.95);const d=i.crestSpike?4:3;for(let Y=0;Y<d;Y++){const k=Y-(d-1)*.5;q(c,La(.2*n,.034*n,"crest"+d),i.crest,k*.058*n,.24*n,-.1*n,-.92-Math.abs(k)*.1,0,k*.3,1,1,1)}if(q(c,ue(.062*n,10,8),V.white,.135*n,.155*n,.185*n,0,0,0,1,1.06,.9),q(c,ue(.062*n,10,8),V.white,-.135*n,.155*n,.185*n,0,0,0,1,1.06,.9),q(f,ue(.027*n,8,6),V.ink,.142*n,.152*n,.238*n,0,0,0,1,1,.7),q(f,ue(.027*n,8,6),V.ink,-.142*n,.152*n,.238*n,0,0,0,1,1,.7),q(f,ue(.0085*n,6,4),V.white,.151*n,.166*n,.259*n,0,0,0,1,1,1),q(f,ue(.0085*n,6,4),V.white,-.151*n,.166*n,.259*n,0,0,0,1,1,1),q(c,wt(.115*n,.026*n,.05*n),r,.135*n,.218*n,.185*n,.14,0,i.brow),q(c,wt(.115*n,.026*n,.05*n),r,-.135*n,.218*n,.185*n,.14,0,-i.brow),i.lashes)for(let Y=0;Y<3;Y++)q(c,wt(.036*n,.008*n,.008*n),V.ink,(.185+Y*.012)*n,(.192-Y*.014)*n,.19*n,0,0,.5+Y*.12),q(c,wt(.036*n,.008*n,.008*n),V.ink,(-.185-Y*.012)*n,(.192-Y*.014)*n,.19*n,0,0,-.5-Y*.12);i.mustache&&(q(c,wt(.095*n,.022*n,.03*n),V.ink,.062*n,-.02*n,.2*n,0,-.22,.34),q(c,wt(.095*n,.022*n,.03*n),V.ink,-.062*n,-.02*n,.2*n,0,.22,-.34));const p=i.glasses;if(p==="aviator"||p==="round"||p==="shades"){const Y=p==="shades"?1.18:p==="round"?.9:1.05,k=.062*n*Y,et=.136*n,K=.153*n,rt=.225*n;q(u,ue(k,10,7),i.lens,et,K,rt,0,0,0,1.16,.88,.42),q(u,ue(k,10,7),i.lens,-et,K,rt,0,0,0,1.16,.88,.42),q(h,hn(k*.98,.008*n,5,14),i.metal,et,K,rt+.004,0,0,0,1.14,.86,1),q(h,hn(k*.98,.008*n,5,14),i.metal,-et,K,rt+.004,0,0,0,1.14,.86,1),q(h,wt(.05*n,.01*n,.012*n),i.metal,0,K+.03*n,rt+.002),Ot(h,i.metal,.195*n,K+.04*n,rt-.02,.205*n,K+.07*n,.08*n,.006*n,5),Ot(h,i.metal,-.195*n,K+.04*n,rt-.02,-.205*n,K+.07*n,.08*n,.006*n,5)}else p==="sport"&&(q(u,ue(.11*n,12,7),i.lens,0,.15*n,.212*n,0,0,0,1.86,.62,.38),q(h,wt(.38*n,.014*n,.02*n),i.metal,0,.196*n,.216*n),Ot(h,i.metal,.2*n,.19*n,.2*n,.205*n,.22*n,.06*n,.008*n,5),Ot(h,i.metal,-.2*n,.19*n,.2*n,-.205*n,.22*n,.06*n,.008*n,5));i.hat==="capBack"?(q(c,Wu(.226*n,14,6),i.cap,0,.158*n,-.005*n,-.12,0,0,1.04,.96,1.06),q(c,wt(.265*n,.024*n,.2*n),i.capBrim,0,.185*n,-.205*n,.34,0,0),q(c,wt(.13*n,.018*n,.022*n),V.cream,0,.168*n,.198*n,.16,0,0),q(h,ue(.014*n,6,4),V.gold,0,.34*n,-.01*n)):i.hat==="sun"?(q(c,te(.35*n,.35*n,.022*n,16),i.cap,0,.24*n,0),q(c,Wu(.185*n,14,6),i.cap,0,.235*n,0,0,0,0,1,1,1),q(c,te(.194*n,.198*n,.048*n,14),i.capBrim,0,.258*n,0),q(c,ue(.038*n,8,5),i.band,.15*n,.29*n,.06*n,0,0,0,1,.5,1),q(c,ue(.02*n,6,4),i.accent,.15*n,.3*n,.06*n)):i.hat==="patrol"?(q(c,te(.198*n,.206*n,.1*n,14),i.cap,0,.215*n,0),q(c,ue(.202*n,12,6),i.cap,0,.255*n,0,0,0,0,1,.34,1),q(c,wt(.27*n,.022*n,.15*n),i.capBrim,0,.182*n,.2*n,-.1,0,0),q(c,te(.205*n,.205*n,.026*n,14),i.band,0,.19*n,0),q(h,te(.034*n,.034*n,.01*n,7),i.metal,0,.205*n,.203*n,Math.PI/2,0,0)):i.hat==="headband"&&(q(c,hn(.206*n,.022*n,5,16),i.band,0,.16*n,0,Math.PI/2,0,0,1,1,1.04),q(c,wt(.06*n,.026*n,.03*n),ln(i.band,.8),0,.16*n,-.215*n)),i.earrings&&(q(h,hn(.034*n,.008*n,4,10),i.metal,.205*n,.03*n,.04*n,0,Math.PI/2,0),q(h,hn(.034*n,.008*n,4,10),i.metal,-.205*n,.03*n,.04*n,0,Math.PI/2,0));const _=[],g=[{x:0,y:.005,z:0,rx:.105,ry:.052},{x:0,y:.014,z:.09,rx:.112,ry:.055},{x:0,y:.006,z:.24,rx:.096,ry:.048},{x:0,y:-.006,z:.38,rx:.079,ry:.04},{x:0,y:-.02,z:.5,rx:.058,ry:.032},{x:0,y:-.042,z:.6,rx:.04,ry:.024},{x:0,y:-.078,z:.66,rx:.028,ry:.018},{x:0,y:-.112,z:.67,rx:.014,ry:.012}];_.push([ns(g,10,o+":upper"),i.beak,xi(0,0,0,0,0,0,n,n,n)]),q(_,wt(.024,.016,.36),ln(i.beak,.82),0,.053,.24,-.05,0,0),q(_,ue(.013,6,4),V.ink,.036,.045,.13),q(_,ue(.013,6,4),V.ink,-.036,.045,.13),q(_,wt(.012,.016,.44),ln(i.beak,.65),.089,-.028,.25,.01,0,0),q(_,wt(.012,.016,.44),ln(i.beak,.65),-.089,-.028,.25,.01,0,0);const m=[{x:0,y:-.02,z:0,rx:.1,ry:.075},{x:0,y:-.095,z:.1,rx:.106,ry:.115},{x:0,y:-.12,z:.22,rx:.1,ry:.13},{x:0,y:-.11,z:.34,rx:.084,ry:.112},{x:0,y:-.082,z:.46,rx:.06,ry:.082},{x:0,y:-.058,z:.56,rx:.036,ry:.048},{x:0,y:-.05,z:.62,rx:.015,ry:.02}],v=[],w=[],M=[{x:0,y:-.16,z:0,rx:.145,ry:.135},{x:0,y:-.02,z:.01,rx:.185,ry:.16},{x:0,y:.12,z:.02,rx:.235*s*a,ry:.2*s*a},{x:0,y:.28,z:.01,rx:.215*s,ry:.185*s},{x:0,y:.4,z:0,rx:.235*s,ry:.17*s},{x:0,y:.48,z:0,rx:.185*s,ry:.145},{x:0,y:.54,z:0,rx:.115,ry:.105}];v.push([ns(M,10,t+":jacket"),i.jacket,null]),q(v,ue(.16,12,8),i.head,0,.24,.105,0,0,0,.82*s,1.12,.5),q(v,te(.13,.14,.055,10),ln(i.jacket,1.12),0,.51,.01,.06,0,0),q(v,wt(.075,.2,.022),i.accent,.088,.345,.152,-.12,.1,.26),q(v,wt(.075,.2,.022),i.accent,-.088,.345,.152,-.12,-.1,-.26);const T=[{x:0,y:-.27,z:0,rx:.17,ry:.145},{x:0,y:-.14,z:0,rx:.185,ry:.155},{x:0,y:-.04,z:0,rx:.175,ry:.15}];if(v.push([ns(T,10,t+":pants"),i.pants,null]),q(v,hn(.182*s,.022,4,16),ln(i.pants,.7),0,-.055,0,Math.PI/2,0,0,1,1,.88),q(w,wt(.06,.045,.016),V.gold,0,-.055,.165,0,0,0),q(v,ue(.088*s,10,7),i.jacket,.205*s,.42,.01,0,0,0,1,.9,1),q(v,ue(.088*s,10,7),i.jacket,-.205*s,.42,.01,0,0,0,1,.9,1),i.pattern){const Y=[[.13,.14,.15,i.accent],[-.15,.22,.13,V.lilac],[.17,.31,.11,V.cream],[-.12,.34,.13,V.flamingo],[.06,.41,.115,V.aqua],[-.19,.1,.09,V.sun]];for(let k=0;k<Y.length;k++)q(v,ue(.032,6,4),Y[k][3],Y[k][0],Y[k][1],Y[k][2],0,0,k,1,1,.4)}if(i.stripe&&(q(v,wt(.31,.05,.02),V.cream,0,.3,.168,0,0,.45),q(v,wt(.31,.022,.02),V.coral,.01,.24,.178,0,0,.45)),i.numberPlate&&(q(v,wt(.2,.15,.02),V.navy,0,.31,-.185,.08,0,0),q(v,wt(.17,.12,.014),V.cream,0,.31,-.198,.08,0,0),q(v,wt(.03,.075,.008),V.navy,.01,.31,-.207),q(v,wt(.055,.022,.008),V.navy,.015,.345,-.207,0,0,-.6)),i.badge&&(q(w,te(.045,.045,.012,7),i.metal,.12,.36,.158,Math.PI/2,0,.2),q(v,ue(.016,6,4),V.aqua,.12,.36,.168)),i.radio&&(q(v,wt(.075,.13,.05),V.ink,-.175,.4,.02,0,0,.08),Ot(v,V.ink,-.175,.46,.02,-.2,.7,0,.007,5),q(v,ue(.012,5,4),V.coral,-.2,.7,0)),i.badge&&q(v,hn(.225*s,.016,4,18),V.cream,0,.32,.01,Math.PI/2,0,0,1,1,.78),i.fanny&&(q(v,wt(.18,.1,.085),i.accent,0,0,.185,.12,0,0,1,.85,1),q(v,wt(.16,.015,.02),ln(i.accent,.75),0,.03,.225,.12,0,0),q(w,wt(.03,.025,.012),V.gold,0,.012,.228,.12,0,0),q(v,hn(.21*s,.018,4,16),i.accent,0,0,0,Math.PI/2,0,0,1,1,.86)),i.camera&&(q(v,wt(.115,.075,.055),V.ink,.03,.2,.225,.1,-.12,0),q(v,te(.03,.032,.035,10),V.steel,.03,.2,.26,Math.PI/2,-.12,0),q(v,ue(.016,6,4),V.aqua,.03,.2,.28),Ot(v,V.cream,.1,.47,.02,.05,.23,.22,.008,5),Ot(v,V.cream,-.1,.47,.02,0,.23,.22,.008,5)),i.chain||i.pearls){const Y=[{x:-.1,y:.45,z:.06,rx:.012,ry:.012},{x:-.075,y:.33,z:.145,rx:.012,ry:.012},{x:-.035,y:.22,z:.19,rx:.012,ry:.012},{x:0,y:.18,z:.2,rx:.012,ry:.012},{x:.035,y:.22,z:.19,rx:.012,ry:.012},{x:.075,y:.33,z:.145,rx:.012,ry:.012},{x:.1,y:.45,z:.06,rx:.012,ry:.012}];if(i.pearls)for(let k=0;k<Y.length-1;k++){const et=Y[k],K=Y[k+1];for(let rt=0;rt<3;rt++){const Ft=rt/3;q(v,ue(.021,7,5),V.pearl,cn(et.x,K.x,Ft),cn(et.y,K.y,Ft),cn(et.z,K.z,Ft))}}else w.push([ns(Y,5,t+":chain"),V.gold,null]),q(w,te(.042,.042,.014,10),V.gold,0,.135,.212,Math.PI/2,0,0),q(w,ue(.018,6,4),V.aqua,0,.132,.222),e&&(q(w,wt(.014,.05,.012),V.gold,-.017,.098,.216,0,0,.35),q(w,wt(.014,.05,.012),V.gold,.017,.098,.216,0,0,-.35))}const A=[],x=4;for(let Y=0;Y<x;Y++){const k=Y-(x-1)*.5;q(A,La(.3-Math.abs(k)*.035,.055,"tail"),Y%2===0?i.head:ln(i.head,.93),k*.035,.01,-.02,-1.28,0,k*.3,1,1,1),q(A,La(.09,.028,"tailtip"),ln(i.crest,.75),k*.035,.01,-.02,-1.28,0,k*.3,1,1,1)}const b=.4*i.armLen,D=.46*i.armLen;function R(Y){const k=[],et=[];q(k,ue(.085*s,10,7),i.jacket,0,0,0,0,0,0,1,.92,.95),q(k,te(.075,.054,b,8),i.jacket,0,-b*.5,0,0,0,0,1,1,.82),q(k,te(.058,.058,.038,8),i.accent,0,-b+.02,0,0,0,0,1,1,.85),q(et,te(.058,.034,D,7),ln(i.head,1.01),0,-D*.5,0,0,0,0,1,1,.6),q(et,ue(.05,8,6),i.head,0,-D,0,0,0,0,1,.8,.65);for(let K=0;K<3;K++){const rt=(K-1)*.3*Y;q(et,La(.2,.038,"wing"+K),ln(i.head,1-K*.03),Y*(K-1)*.012,-D+.01,.005,Math.PI-.14,0,rt,1,1,1),q(et,La(.075,.022,"wingtip"+K),ln(i.crest,.8),Y*(K-1)*.012,-D+.01,.005,Math.PI-.14,0,rt,1,1,1)}return{up:k,lo:et}}const F=R(1),B=R(-1),W=.44*i.legLen,U=.46*i.legLen;function H(Y){const k=[],et=[],K=[];q(k,te(.088,.08,.2,8),i.pants,0,-.1,0,0,0,0,1,1,.92),q(k,te(.078,.06,.25,8),i.head,0,-.315,0,0,0,0,1,1,.86),q(k,ue(.072,9,6),ln(i.head,.96),0,-W,0,0,0,0,1,.85,.9),q(k,te(.09,.09,.03,8),ln(i.pants,1.18),0,-.205,0,0,0,0,1,1,.92),q(et,te(.055,.045,U,8),i.beak,0,-U*.5,0,0,0,0,1,1,1),q(et,ue(.05,8,6),ln(i.beak,1.05),0,-U,0,0,0,0,1,1,1);for(let rt=0;rt<3;rt++)q(et,wt(.045,.022,.02),ln(i.beak,.82),0,-.15-rt*.1,.045-rt*.004,.25,0,0);i.socks&&(q(et,te(.058,.052,.16,8),V.cream,0,-U*.5-.1,0,0,0,0,1,1,1),q(et,te(.059,.059,.022,8),i.accent,0,-U*.5-.03,0,0,0,0,1,1,1)),K.push([J2(),i.feet,null]);for(let rt=0;rt<3;rt++){const Ft=[0,-.085,.085][rt],it=[.235,.205,.205][rt];q(K,Ed(.013,.045,5),V.ink,Ft,.006,it,Math.PI/2,0,0)}return{thigh:k,shin:et,foot:K}}const tt=H(),G=H();return{head:{matte:tn("rh:"+t,()=>c),shiny:tn("rhs:"+t,()=>h),lens:tn("rhl:"+t,()=>u),pupil:tn("rhp:"+t,()=>f)},beak:tn("rb:"+t,()=>_),pouch:tn("rp:"+t,()=>[[ns(m,10,l),i.pouch,xi(0,0,0,0,0,0,n,n,n)]]),neck:tn("rn:"+t,()=>[[te(.075,.085,.24*i.neckLen,8),i.head,xi(0,.24*i.neckLen*.5,0)]]),neckLen:.24*i.neckLen,torso:{matte:tn("rt:"+t,()=>v),shiny:tn("rts:"+t,()=>w)},armL:{upper:tn("rauL:"+t,()=>F.up),lower:tn("ralL:"+t,()=>F.lo)},armR:{upper:tn("rauR:"+t,()=>B.up),lower:tn("ralR:"+t,()=>B.lo)},armA:b,armB:D,legL:{thigh:tn("rltL:"+t,()=>tt.thigh),shin:tn("rlsL:"+t,()=>tt.shin),foot:tn("rlfL:"+t,()=>tt.foot)},legR:{thigh:tn("rltR:"+t,()=>G.thigh),shin:tn("rlsR:"+t,()=>G.shin),foot:tn("rlfR:"+t,()=>G.foot)},thighLen:W,shinLen:U,tail:tn("rtail:"+t,()=>A)}}const Qu=new Map;function Ni(i,t){let e=Qu.get(i);if(!e){e=t();for(const n in e)Array.isArray(e[n])&&(e[n]=e[n].length?Td(e[n]):null);Qu.set(i,e)}return e}function qn(i,t,e){for(const n in t){const s=t[n];!s||!s.isBufferGeometry||Ae(i,s,e[n]||jt.matte,n)}}function Ad(i,t,e,n){const s=[];for(let r=0;r<=7;r++){const o=-.8+1.6*r/7;s.push({x:0,y:i+Math.cos(o)*e,z:t+Math.sin(o)*e,rx:n||.062,ry:.012})}return s}function ju(i,t,e,n){return Ni("bk:"+i.id+":wheel:"+t,()=>{const s=[],a=[],r=i.col,o=e-n,l=xi(0,0,0,0,Math.PI/2,0);if(s.push([hn(o,n,8,22),r.tire,l]),s.push([hn(o+n*.72,.014,5,22),r.tireAccent,xi(0,0,0,0,Math.PI/2,0)]),i.whitewall&&(s.push([hn(o,.028,5,20),V.tireSide,xi(n*.55,0,0,0,Math.PI/2,0,1,1,.3)]),s.push([hn(o,.028,5,20),V.tireSide,xi(-n*.55,0,0,0,Math.PI/2,0,1,1,.3)])),i.tread)for(let h=0;h<14;h++){const u=h/14*Math.PI*2;q(s,wt(n*2,.022,.05),r.tire,0,Math.cos(u)*(o+n*.8),Math.sin(u)*(o+n*.8),u,0,0)}if(a.push([hn(o-n*1.2,.017,5,22),r.rim,l]),t==="R"&&i.discRear)a.push([te(o-n*1.2,o-n*1.2,.016,20),r.rim,xi(0,0,0,0,0,Math.PI/2)]),a.push([te(.05,.05,.06,8),V.steel,xi(0,0,0,0,0,Math.PI/2)]);else{const c=i.spokes||10,h=o-n*1.6;for(let u=0;u<c;u++){const f=u/c*Math.PI*2,d=u%2===0?.026:-.026;q(a,wt(.006,h,.006),V.steel,d,Math.cos(f)*h*.5,Math.sin(f)*h*.5,f,0,0)}q(a,te(.035,.035,.11,8),r.rim,0,0,0,0,0,Math.PI/2),q(a,te(.012,.012,.15,6),V.steel,0,0,0,0,0,Math.PI/2)}return{rubber:s,metal:a}})}function j2(i){const t=[],e=[],n=i.col,s=i.wb*.5,a=i.bb,r=i.saddle,o={y:r.y-.075,z:r.z+.02},l={y:i.head.y,z:i.head.z},c={y:i.head.y+i.headTube*.82,z:i.head.z-i.headTube*.22},h={y:i.rearR,z:-s};Ot(e,n.frame,0,a.y,a.z,0,o.y,o.z,.029),Ot(e,n.frame,0,a.y,a.z,0,l.y+.03,l.z-.03,.031),Ot(e,n.frame,0,o.y,o.z,0,c.y,c.z,.026),Ot(e,n.frame,0,l.y,l.z,0,c.y,c.z,.033),Ot(e,V.steel,-.045,a.y,a.z,.045,a.y,a.z,.048,8);for(let u=-1;u<=1;u+=2)Ot(e,n.frame,u*.04,a.y,a.z,u*.055,h.y,h.z,.02),Ot(e,n.frame,u*.035,o.y-.01,o.z,u*.055,h.y+.02,h.z,.018),q(e,wt(.035,.1,.045),V.steel,u*.06,h.y,h.z);if(Ot(e,V.steel,0,o.y,o.z,0,r.y-.02,r.z,.021),Ot(t,V.steel,-.075,a.y+.11,a.z,-.075,h.y+.055,h.z+.01,.008,5),Ot(t,V.steel,-.075,a.y-.11,a.z,-.075,h.y-.055,h.z+.01,.008,5),q(e,te(.085,.085,.012,14),V.steel,-.075,h.y,h.z,0,0,Math.PI/2),i.fenders&&t.push([ns(Ad(h.y,h.z,i.rearR+.035,.065),6,i.id+":rfender"),n.fender,null]),i.chainguard&&!i.tandem&&q(t,wt(.055,.12,.46),n.frame2,.075,a.y+.07,(a.z+h.z)*.5+.02,.08,0,0),i.id==="bomber"&&(q(e,wt(.24,.018,.3),V.chrome,0,h.y+.3,h.z+.16),Ot(e,V.chrome,.09,h.y+.3,h.z+.02,.09,h.y+.02,h.z,.012,5),Ot(e,V.chrome,-.09,h.y+.3,h.z+.02,-.09,h.y+.02,h.z,.012,5),q(t,te(.062,.062,.36,8),V.flamingo,.02,h.y+.37,h.z+.16,0,0,Math.PI/2),q(t,te(.063,.063,.03,8),V.cream,.02,h.y+.37,h.z-.02,0,0,Math.PI/2)),i.id==="tank"){Ot(e,n.frame,.038,o.y-.01,o.z,.038,c.y+.02,c.z,.018),Ot(e,n.frame,-.038,o.y-.01,o.z,-.038,c.y+.02,c.z,.018),Ot(e,n.frame,0,o.y,o.z,0,c.y,c.z,.03);const u=h.y+.34;q(e,wt(.32,.02,.36),V.steel,0,u,h.z+.13);for(let p=-1;p<=1;p+=2)Ot(e,V.steel,p*.14,u,h.z+.28,p*.055,h.y+.02,h.z,.014,5),Ot(e,V.steel,p*.14,u,h.z+.02,p*.055,h.y+.02,h.z,.014,5);const f=u+.16,d=h.z+.14;q(t,wt(.34,.02,.3),V.woodDark,0,f-.15,d),q(t,wt(.34,.22,.02),V.wood,0,f-.035,d+.15),q(t,wt(.34,.22,.02),V.wood,0,f-.035,d-.15),q(t,wt(.02,.22,.3),V.wood,.17,f-.035,d),q(t,wt(.02,.22,.3),V.wood,-.17,f-.035,d),q(t,wt(.022,.026,.31),V.woodDark,.08,f-.11,d),q(t,wt(.022,.026,.31),V.woodDark,-.09,f-.11,d),q(t,te(.035,.035,.2,7),V.mint,.07,f+.02,d+.02),q(t,te(.012,.012,.06,6),V.woodDark,.07,f+.14,d+.02),q(t,te(.035,.035,.16,7),V.coral,-.03,f,d-.05),q(t,te(.012,.012,.06,6),V.woodDark,-.03,f+.1,d-.05),q(t,te(.035,.035,.22,7),V.aqua,-.1,f+.02,d+.04),q(t,te(.012,.012,.06,6),V.woodDark,-.1,f+.15,d+.04),Ot(t,V.straw,-.19,f-.02,d,.19,f+.06,d,.012,5)}if(i.id==="tandem"){const u=i.crank2,f=i.saddle2;Ot(e,n.frame,0,u.y,u.z,0,f.y-.075,f.z+.02,.027),Ot(e,n.frame,0,u.y,u.z,0,a.y,a.z,.026),Ot(e,n.frame,0,f.y-.075,f.z+.02,0,o.y,o.z,.024);for(let p=-1;p<=1;p+=2)Ot(e,n.frame,p*.04,u.y,u.z,p*.055,h.y,h.z,.019),Ot(e,n.frame,p*.035,f.y-.075,f.z+.02,p*.055,h.y+.02,h.z,.018);const d=f.y+.18;Ot(e,V.chrome,0,d-.06,f.z+.1,0,d,f.z+.16,.02),q(e,wt(.44,.022,.022),V.chrome,0,d,f.z+.16),q(e,wt(.12,.03,.03),V.chrome,0,d,f.z+.16);for(let p=-1;p<=1;p+=2)q(t,te(.032,.032,.11,8),n.grip,p*.19,d,f.z+.16,0,0,Math.PI/2);Ot(t,V.steel,.075,a.y+.11,a.z,.075,u.y+.11,u.z,.008,5),Ot(t,V.steel,-.075,u.y+.11,u.z,-.075,h.y+.055,h.z+.01,.008,5)}if(i.id==="goldwing"){const u={y:(o.y+c.y)*.5+.06,z:(o.z+c.z)*.5};q(e,ue(.09,10,8),V.gold,0,(o.y+c.y)*.5+.02,(o.z+c.z)*.5,0,0,0,1,1.5,2.6),q(e,ue(.045,8,6),V.cream,u.x,u.y+.03,u.z,0,0,0,.6,.4,1.6);const f=h.z-.02;Ot(e,V.chrome,.1,r.y-.06,r.z-.14,.09,r.y+.42,r.z-.3,.018),Ot(e,V.chrome,-.1,r.y-.06,r.z-.14,-.09,r.y+.42,r.z-.3,.018),Ot(e,V.chrome,-.09,r.y+.42,r.z-.3,.09,r.y+.42,r.z-.3,.018),q(t,wt(.22,.08,.07),V.coral,0,r.y+.44,r.z-.3,.1,0,0),Ot(e,V.chrome,.09,r.y+.42,r.z-.3,.07,h.y+.06,f,.014),Ot(e,V.chrome,-.09,r.y+.42,r.z-.3,-.07,h.y+.06,f,.014),q(e,wt(.06,.13,.48),V.gold,-.078,a.y+.07,(a.z+h.z)*.5+.02,.08,0,0),q(e,wt(.26,.02,.24),V.chrome,0,h.y+.28,h.z+.13)}if(i.id==="cop"){const u=h.y+.33;q(e,wt(.3,.02,.32),V.chrome,0,u,h.z+.12);for(let f=-1;f<=1;f+=2)Ot(e,V.chrome,f*.12,u,h.z+.26,f*.055,h.y+.02,h.z,.013,5),q(t,wt(.1,.26,.34),V.navy,f*.22,h.y+.22,h.z+.1,0,0,0),q(t,wt(.012,.05,.3),V.cream,f*.272,h.y+.22,h.z+.1);q(t,wt(.16,.18,.16),V.navy,0,u+.12,h.z+.1),q(t,wt(.02,.05,.1),V.aqua,0,u+.2,h.z+.1),Ot(t,V.ink,.07,u+.2,h.z+.06,.11,u+.52,h.z+.01,.006,5),q(t,wt(.02,.1,.52),n.accent,0,o.y-.03,(o.z+l.z)*.5,0,0,0)}return{matte:t,shiny:e}}function tv(i){const t=[],e=[],n=i.col,s=i.bar,a=i.head,r=s.y-a.y,o=s.z-a.z,l=s.w*.5;let c=null,h=null;const u=V.chrome,f=.034;Ot(e,u,-.07,r,o,.07,r,o,.022,6);for(let d=-1;d<=1;d+=2){let p;if(s.type==="swept"){const _=[d*.08,r+.01,o-.01],g=[d*.27,r+.035,o-.05];p=[d*l,r+.075,o-.17],Ot(e,u,_[0],_[1],_[2],g[0],g[1],g[2],.021,5),Ot(e,u,g[0],g[1],g[2],p[0],p[1],p[2],.021,5);const m=[d*.985,.03,-.17];Ot(t,n.grip,p[0]-m[0]*.1,p[1]-m[1]*.1,p[2]-m[2]*.1,p[0]+m[0]*.02,p[1]+m[1]*.02,p[2]+m[2]*.02,f,7)}else if(s.type==="drop"){const _=[d*.1,r,o+.01],g=[d*.2,r-.01,o+.08],m=[d*.205,r-.07,o+.14],v=[d*.205,r-.135,o+.09];Ot(e,u,_[0],_[1],_[2],g[0],g[1],g[2],.02,5),Ot(e,u,g[0],g[1],g[2],m[0],m[1],m[2],.02,5),Ot(e,u,m[0],m[1],m[2],v[0],v[1],v[2],.019,5),p=[d*.205,r-.012,o+.1],Ot(t,n.grip,m[0],m[1],m[2],v[0],v[1],v[2],.026,6),q(e,wt(.08,.014,.02),V.steel,d*.2,r-.03,o+.155,.4,0,0)}else if(s.type==="wide"){const _=[d*.12,r+.01,o-.005],g=[d*.32,r+.03,o-.03];p=[d*l,r+.045,o-.09],Ot(e,u,_[0],_[1],_[2],g[0],g[1],g[2],.023,5),Ot(e,u,g[0],g[1],g[2],p[0],p[1],p[2],.023,5),Ot(t,n.grip,d*(l-.1),p[1]-.004,p[2]+.02,d*(l+.02),p[1],p[2]-.01,f,7),q(e,ue(.032,8,5),V.chrome,d*.2,r+.06,o+0,0,0,0,1,.6,1)}else if(s.type==="ape"){const _=[d*.09,r+.02,o+.02],g=[d*.24,r+.12,o-.02];p=[d*l,r+.08,o-.16],Ot(e,u,_[0],_[1],_[2],g[0],g[1],g[2],.019,5),Ot(e,u,g[0],g[1],g[2],p[0],p[1],p[2],.019,5),Ot(t,n.grip,d*(l-.11),p[1]-.01,p[2]+.03,d*(l+.02),p[1],p[2]-.01,.036,7),q(t,Ed(.022,.1,5),V.gold,d*(l+.01),p[1]-.08,p[2]+0,0,0,Math.PI)}else{const _=[d*.11,r+.01,o-.005],g=[d*.22,r+.045,o-.03];p=[d*l,r+.06,o-.12],Ot(e,u,_[0],_[1],_[2],g[0],g[1],g[2],.022,5),Ot(e,u,g[0],g[1],g[2],p[0],p[1],p[2],.022,5),Ot(t,n.grip,d*(l-.11),p[1]-.005,p[2]+.03,d*(l+.02),p[1],p[2]-.01,f,7)}d>0?c={x:p[0],y:p[1],z:p[2]}:h={x:p[0],y:p[1],z:p[2]}}return q(e,ue(.036,8,5),V.gold,-l*.72,r+.075,o-.02,0,0,0,1,.75,1),q(e,te(.007,.007,.03,5),V.steel,-l*.72,r+.05,o-.02),{matte:t,shiny:e,handL:c,handR:h}}function ev(i){const t=[],e=[],n=i.col,s=i.head,a=i.wb*.5,r={y:i.wheelR-s.y,z:a-s.z},o={y:i.headTube*.82,z:-i.headTube*.22};for(let f=-1;f<=1;f+=2)Ot(e,V.chrome,f*.055,0,0,f*.055,r.y,r.z,.023,6),q(e,ue(.032,8,5),V.chrome,f*.055,r.y,r.z);q(e,wt(.17,.045,.07),V.chrome,0,.015,.015),q(e,te(.032,.032,.16,7),V.chrome,0,o.y*.55,o.z*.55);const l=i.bar,c=l.y-s.y,h=l.z-s.z;if(Ot(e,V.chrome,0,o.y,o.z,0,c-.02,h,.024,6),l.type==="ape"&&Ot(e,V.chrome,0,o.y*.6,o.z,0,c-.1,h+.01,.022,5),i.fenders&&t.push([ns(Ad(r.y,r.z,i.wheelR+.035,.06),6,i.id+":ffender"),n.fender,null]),i.frontBasket){const f=r.y+.4,d=r.z+.02;q(t,wt(.34,.02,.26),V.woodDark,0,f-.16,d),q(t,wt(.34,.2,.02),V.wood,0,f-.06,d+.13),q(t,wt(.34,.2,.02),V.wood,0,f-.06,d-.13),q(t,wt(.02,.2,.26),V.wood,.17,f-.06,d),q(t,wt(.02,.2,.26),V.wood,-.17,f-.06,d),q(t,wt(.3,.018,.24),V.straw,0,f+.02,d),Ot(e,V.chrome,0,o.y,o.z,.15,f-.14,d,.012,5),Ot(e,V.chrome,0,o.y,o.z,-.15,f-.14,d,.012,5),q(t,te(.032,.032,.44,7),V.sun,.07,f+.16,d+.04,.25,.18,.35),q(t,te(.026,.026,.1,7),V.coral,.02,f+.24,d+.1,.2,.3,-.2),q(t,ue(.045,7,5),V.mint,-.09,f+.06,d+.02)}const u=tv(i);return{matte:t,shiny:e,barMatte:u.matte,barShiny:u.shiny,handL:u.handL,handR:u.handR}}function nv(i){const t=[],e=[],n=i.col,s=i.saddle,a={y:s.y-.075,z:s.z+.02};if(i.id==="fixie"?(q(t,wt(.11,.05,.26),n.seat,0,.03,0,.06,0,0),q(t,wt(.08,.02,.1),n.seat,0,.065,-.1,.2,0,0)):i.id==="tank"||i.id==="cop"?(q(t,wt(.18,.07,.3),n.seat,0,.035,0),q(t,wt(.16,.02,.08),n.seat,0,.08,-.1,.15,0,0),q(e,hn(.06,.012,4,10),V.steel,.16,-.02,-.1,0,0,Math.PI/2),q(e,hn(.06,.012,4,10),V.steel,-.16,-.02,-.1,0,0,Math.PI/2)):i.id==="goldwing"?(q(t,wt(.18,.08,.46),n.seat,0,.05,.02),q(t,ue(.09,10,6),n.seat,0,.09,.22,0,0,0,1,.6,1),q(e,wt(.19,.02,.44),V.gold,0,-.005,.02),q(t,wt(.02,.02,.4),V.coral,0,.1,.02)):(q(t,wt(.2,.075,.42),n.seat,0,.04,.03),q(t,ue(.095,10,6),n.seat,0,.075,.24,0,0,0,1,.55,1),q(e,wt(.21,.02,.44),V.chrome,0,-.005,.02),q(e,hn(.055,.011,4,10),V.chrome,.15,-.03,-.12,0,0,Math.PI/2),q(e,hn(.055,.011,4,10),V.chrome,-.15,-.03,-.12,0,0,Math.PI/2)),Ot(e,V.steel,0,0,0,0,a.y-s.y-.01,a.z-s.z,.02,6),i.tandem){const r=i.saddle2.z-s.z,o=i.saddle2.y-s.y;q(t,wt(.18,.07,.28),n.seat,0,o+.02,r),q(t,wt(.15,.02,.07),n.seat,0,o+.065,r-.09,.18,0,0),Ot(e,V.steel,0,o,r,0,o-.18,r,.02,6)}return{matte:t,shiny:e}}function t0(i){const t=[],e=[],n=i.col,s=i.crankR;return q(e,te(.118,.118,.014,16),n.accent,-.078,0,0,0,0,Math.PI/2),q(e,hn(.118,.012,4,16),n.accent,-.078,0,0,0,Math.PI/2,0),q(e,te(.035,.035,.14,7),V.steel,-.078,0,0,0,0,Math.PI/2),q(e,wt(.028,s,.032),V.chrome,.148,s*.5,0),q(e,wt(.028,s,.032),V.chrome,-.148,-s*.5,0),q(e,te(.018,.018,.06,6),V.steel,.148,s,0,0,0,Math.PI/2),q(e,te(.018,.018,.06,6),V.steel,-.148,-s,0,0,0,Math.PI/2),{matte:t,shiny:e}}function iv(i){const t=[],e=[];return q(t,wt(.11,.024,.08),i.col.grip,0,0,0),q(e,te(.01,.01,.15,6),V.steel,0,0,0,0,0,Math.PI/2),{matte:t,shiny:e}}function sv(i,t,e){const n=new ie;n.name="bike",i.add(n);const s=Ni("bk:"+t.id+":frame",()=>j2(t));qn(n,s,{matte:jt.matte,shiny:jt.shiny});const a=t.wb*.5,r=Ni("bk:"+t.id+":wheelF",()=>ju(t,"F",t.wheelR,t.tireTube)),o=Ni("bk:"+t.id+":wheelR",()=>ju(t,"R",t.rearR,t.rearTube||t.tireTube)),l=new ie;l.name="rearWheel",l.position.set(0,t.rearR,-a),n.add(l),qn(l,o,{rubber:jt.rubber,metal:jt.shiny});const c=new ie;c.name="steer",c.position.set(0,t.head.y,t.head.z),n.add(c);const h=Ni("bk:"+t.id+":steer",()=>ev(t));qn(c,{matte:h.matte,shiny:h.shiny},{matte:jt.matte,shiny:jt.shiny});const u=new ie;u.name="frontWheel",u.position.set(0,t.wheelR-t.head.y,a-t.head.z),c.add(u),qn(u,r,{rubber:jt.rubber,metal:jt.shiny});const f=new ie;f.name="handlebar",c.add(f),qn(f,{matte:h.barMatte,shiny:h.barShiny},{matte:jt.matte,shiny:jt.shiny});const d={},p=h.handL,_=h.handR;d.l=new N(p.x,t.head.y+p.y,t.head.z+p.z),d.r=new N(_.x,t.head.y+_.y,t.head.z+_.z);const g=new ie;g.name="crank",g.position.set(0,t.bb.y,t.bb.z),n.add(g),qn(g,Ni("bk:"+t.id+":crank",()=>t0(t)),{matte:jt.matte,shiny:jt.shiny});const m=Ni("bk:"+t.id+":pedal",()=>iv(t)),v=new ie;v.position.set(.148,t.crankR,0),g.add(v),qn(v,m,{matte:jt.matte,shiny:jt.shiny});const w=new ie;w.position.set(-.148,-t.crankR,0),g.add(w),qn(w,m,{matte:jt.matte,shiny:jt.shiny});let M=null,T=null,A=null;t.crank2&&(M=new ie,M.name="crank2",M.position.set(0,t.crank2.y,t.crank2.z),n.add(M),qn(M,Ni("bk:"+t.id+":crank",()=>t0(t)),{matte:jt.matte,shiny:jt.shiny}),T=new ie,T.position.set(.148,t.crankR,0),M.add(T),qn(T,m,{matte:jt.matte,shiny:jt.shiny}),A=new ie,A.position.set(-.148,-t.crankR,0),M.add(A),qn(A,m,{matte:jt.matte,shiny:jt.shiny}));const x=new ie;x.name="seat",x.position.set(0,t.saddle.y,t.saddle.z),n.add(x),qn(x,Ni("bk:"+t.id+":seat",()=>nv(t)),{matte:jt.matte,shiny:jt.shiny});const b=t.bar.y-t.head.y-.06,D=t.bar.z-t.head.z+.13,R=Ae(c,te(.065,.07,.06,10),bl(V.sun,1.5),"headlight");R.position.set(0,b,D),R.rotation.x=Math.PI/2,Ae(c,te(.078,.078,.03,10),yl(V.chrome,.3,.45),"lampRim").position.set(0,b,D-.01);const F=Ae(n,wt(.075,.04,.02),bl(16723258,1.6),"tailLight");F.position.set(0,t.saddle.y-.14,t.saddle.z-.2);let B=null,W=null,U=null;if(t.lightbar){const H=t.bar.y-t.head.y+.1,tt=t.bar.z-t.head.z;Ae(c,wt(.3,.035,.09),yl(V.white,.4,.2),"lightbarBase").position.set(0,H,tt);const G=new pn({color:1705224,emissive:16719920,emissiveIntensity:2.2,roughness:.3}),Y=new pn({color:330266,emissive:3112447,emissiveIntensity:2.2,roughness:.3});B=Ae(c,wt(.1,.07,.075),G,"copRed"),B.position.set(.1,H+.05,tt),W=Ae(c,wt(.1,.07,.075),Y,"copBlue"),W.position.set(-.1,H+.05,tt),U=Ae(c,te(.05,.055,.09,10),bl(V.sun,1.2),"spotlight"),U.position.set(.12,.02,.16),U.rotation.x=Math.PI/2,Ae(c,te(.055,.055,.02,10),yl(V.chrome,.3,.45),"siren").position.set(0,H+.1,tt-.02)}return e.bike=n,e.frontWheel=u,e.rearWheel=l,e.steer=c,e.handlebar=f,e.crank=g,e.pedalL=v,e.pedalR=w,e.crank2=M,e.pedal2L=T,e.pedal2R=A,e.seat=x,e.headlight=R,e.tailLight=F,e.copRed=B,e.copBlue=W,e.spotlight=U,e.grips=d,n}function Ml(i){return i&&i.attributes&&i.attributes.position&&i.attributes.position.count>0}function av(i,t,e,n,s){const a=Qc[e],r=Q2(a,e,n),o=new ie;o.name="rider",i.add(o);const l=t.saddle.y+.12,c=t.saddle.z+.045,h=new ie;h.name="torso",h.position.set(0,l,c),o.add(h),Ae(h,r.torso.matte,jt.matte,"jacket"),Ml(r.torso.shiny)&&Ae(h,r.torso.shiny,jt.shiny,"torsoChrome");const u=new ie;u.name="neck",u.position.set(0,.5,.02),h.add(u),Ae(u,r.neck,jt.matte,"neckLower");const f=new ie;f.position.set(0,r.neckLen,0),u.add(f),Ae(f,r.neck,jt.matte,"neckUpper");const d=new ie;d.name="head",d.position.set(0,r.neckLen,0),f.add(d),Ae(d,r.head.matte,jt.matte,"skull"),Ml(r.head.shiny)&&Ae(d,r.head.shiny,jt.shiny,"headChrome"),Ml(r.head.lens)&&Ae(d,r.head.lens,jt.glass,"sunglasses");const p=Ae(d,r.head.pupil,jt.matte,"eyes"),_=new ie;_.name="beak",_.position.set(0,.06*a.headSize,.16*a.headSize),d.add(_),Ae(_,r.beak,jt.matte,"beakMesh");const g=new ie;g.name="pouch",g.position.set(0,.06*a.headSize,.16*a.headSize),d.add(g),Ae(g,r.pouch,jt.matte,"pouchMesh");const m=.205*a.bulk,v=.42,w=new ie;w.name="wingL",w.position.set(m,v,.01),h.add(w),Ae(w,r.armL.upper,jt.matte,"wingUpperL");const M=new ie;M.name="forearmL",M.position.set(0,-r.armA,0),w.add(M),Ae(M,r.armL.lower,jt.matte,"wingLowerL");const T=new ie;T.name="wingR",T.position.set(-m,v,.01),h.add(T),Ae(T,r.armR.upper,jt.matte,"wingUpperR");const A=new ie;A.name="forearmR",A.position.set(0,-r.armA,0),T.add(A),Ae(A,r.armR.lower,jt.matte,"wingLowerR");const x=.115*a.bulk,b=new ie;b.name="legL",b.position.set(x,l-.015,c+.02),i.add(b),Ae(b,r.legL.thigh,jt.matte,"thighL");const D=new ie;D.position.set(0,-r.thighLen,0),b.add(D),Ae(D,r.legL.shin,jt.matte,"shinL");const R=new ie;R.position.set(0,-r.shinLen,0),D.add(R),Ae(R,r.legL.foot,jt.matte,"footL");const F=new ie;F.name="legR",F.position.set(-x,l-.015,c+.02),i.add(F),Ae(F,r.legR.thigh,jt.matte,"thighR");const B=new ie;B.position.set(0,-r.thighLen,0),F.add(B),Ae(B,r.legR.shin,jt.matte,"shinR");const W=new ie;W.position.set(0,-r.shinLen,0),B.add(W),Ae(W,r.legR.foot,jt.matte,"footR");const U=new ie;return U.name="tail",U.position.set(0,-.02,-.13),h.add(U),Ae(U,r.tail,jt.matte,"tailFeathers"),s.rider=o,s.torso=h,s.neck=u,s.neckMid=f,s.head=d,s.beak=_,s.pouch=g,s.eyes=p,s.wingL=w,s.wingR=T,s.forearmL=M,s.forearmR=A,s.legL=b,s.legR=F,s.shinL=D,s.shinR=B,s.footL=R,s.footR=W,s.tail=U,{torsoRestY:l,torsoRestZ:c,shoulderL:new N(m,v,.01),shoulderR:new N(-m,v,.01),hipL:new N(x,l-.015,c+.02),hipR:new N(-x,l-.015,c+.02),armA:r.armA,armB:r.armB,legA:r.thighLen,legB:r.shinLen}}const e0=new Map;function yl(i,t,e){const n=i+":"+t+":"+e;let s=e0.get(n);return s||(s=new pn({color:i,roughness:t,metalness:e}),e0.set(n,s)),s}function rv(i,t,e){return{t:0,started:!1,wheelAngle:0,crankAngle:0,crank2Angle:0,lean:0,wheelie:0,tumble:0,bobPhase:0,pouchAngle:0,pouchVel:0,speedPrev:0,accel:0,yaw:0,wheelR:i.rearR,crankR:i.crankR,bbY:i.bb.y,bbZ:i.bb.z,steerY:i.head.y,steerZ:i.head.z,torsoRestY:e?e.torsoRestY:0,torsoRestZ:e?e.torsoRestZ:0,torsoLean:i.torsoLean,hipL:e?e.hipL:null,hipR:e?e.hipR:null,shoulderL:e?e.shoulderL:null,shoulderR:e?e.shoulderR:null,armA:e?e.armA:0,armB:e?e.armB:0,legA:e?e.legA:0,legB:e?e.legB:0,gripL:t.grips?t.grips.l:null,gripR:t.grips?t.grips.r:null}}function ov(i,t,e){const n=Sc[i]||Sc.bomber;i=n.id,Qc[t]||(t="player");const s=new ie;s.name="rig:"+i+":"+t;const a=new ie;a.name="lean",s.add(a);const r=new ie;r.name="wheelie",r.position.set(0,n.rearR,-n.wb*.5),a.add(r);const o=new ie;o.name="chassis",o.position.set(0,-n.rearR,n.wb*.5),r.add(o);const l={},c=sv(o,n,l);let h=null;return t&&(h=av(o,n,t,e,l)),l.group=s,{group:s,bike:c,rider:h?l.rider:null,parts:l,style:t,bikeId:i,isPlayer:!!e,cfg:n,_lean:a,_wheelie:r,_chassis:o,_anim:rv(n,l,h)}}function Rd(i={}){const t=i&&i.bikeId!==void 0?i.bikeId:"bomber",e=i&&i.style!==void 0?i.style:"player";return ov(Sc[t]?t:"bomber",Qc[e]?e:"player",!!(i&&i.isPlayer))}function n0(i,t,e,n,s,a,r,o,l,c,h,u,f){Fn.set(a-e,r-n,o-s);let d=Fn.length();if(d<1e-4){i.quaternion.identity(),t.quaternion.identity();return}const p=l+c-.004,_=Math.abs(l-c)+.01;d>p?d=p:d<_&&(d=_),Fn.multiplyScalar(1/Fn.length());const g=h*Fn.x+u*Fn.y+f*Fn.z;Qi.set(h-Fn.x*g,u-Fn.y*g,f-Fn.z*g),Qi.lengthSq()<1e-6&&(Qi.set(0,0,1),Qi.addScaledVector(Fn,-Fn.z),Qi.lengthSq()<1e-6&&Qi.set(0,1,0)),Qi.normalize();const m=Rn((l*l+d*d-c*c)/(2*l*d),-1,1),v=Math.sqrt(Math.max(0,1-m*m));Zs.copy(Fn).multiplyScalar(m).addScaledVector(Qi,v).normalize(),i.quaternion.setFromUnitVectors(Gu,Zs),Hr.set(e+Zs.x*l,n+Zs.y*l,s+Zs.z*l),$s.set(a-Hr.x,r-Hr.y,o-Hr.z),$s.lengthSq()<1e-9&&$s.copy(Zs),$s.normalize(),Ms.copy(i.quaternion).invert(),$s.applyQuaternion(Ms).normalize(),t.quaternion.setFromUnitVectors(Gu,$s)}function lv(i,t,e,n,s,a,r,o){const l=t,c=e-r,h=n-o,u=Math.cos(a),f=Math.sin(a),d=l*u+c*f,p=-l*f+c*u,_=h,g=Math.cos(s),m=Math.sin(s);return i.set(d,p*g+_*m,-p*m+_*g),i}function cv(i,t,e,n,s){Ms.copy(t.quaternion).multiply(e.quaternion).invert(),n>.001?(Ba.setFromAxisAngle(wd,-s*.7*n),Mo.setFromAxisAngle(Sd,.45*n),Ba.multiply(Mo),i.quaternion.copy(Ms).multiply(Ba)):i.quaternion.copy(Ms)}function yo(i,t){if(!i||!i._anim)return;const e=i._anim,n=i.parts;t||(t=hv);const s=ni(t.t,e.t+.016);let a=s-e.t;e.started?(!(a>0)||a>.12)&&(a=.016):(a=.016,e.started=!0),e.t=s;const r=Rn(ni(t.speed,0),-40,60),o=Rn(ni(t.speedNorm,Math.abs(r)*.1),0,1),l=Rn(ni(t.steer,0),-1,1),c=Rn(ni(t.brake,0),0,1),h=Rn(ni(t.boost,0),0,1),u=Rn(ni(t.kick,0),0,1),f=Rn(ni(t.grab,0),0,1),d=Rn(ni(t.wheelie,0),0,1),p=Rn(Math.max(ni(t.tumble,0),t.crash?1:0),0,1),_=ni(t.headYaw,0),g=Math.abs(_)>1.05?Rn(_,-.9,.9):_*.55,m=t.pedal===void 0?!0:!!t.pedal,v=1-Math.exp(-a*7),w=1-Math.exp(-a*8),M=1-Math.exp(-a*5),T=1-Math.exp(-a*10);e.lean+=(l*(.07+.4*o)-e.lean)*v,e.wheelie+=(d-e.wheelie)*w,e.tumble+=(p-e.tumble)*M,e.yaw+=(g-e.yaw)*T,e.accel=Rn((r-e.speedPrev)/Math.max(a,.001),-40,40),e.speedPrev=r;const A=r/e.wheelR*a;e.wheelAngle=(e.wheelAngle+A)%(Math.PI*2),n.frontWheel&&(n.frontWheel.rotation.x=e.wheelAngle),n.rearWheel&&(n.rearWheel.rotation.x=e.wheelAngle),m&&(e.crankAngle=(e.crankAngle+A*.55)%(Math.PI*2)),n.crank&&(n.crank.rotation.x=e.crankAngle),n.pedalL&&(n.pedalL.rotation.x=-e.crankAngle),n.pedalR&&(n.pedalR.rotation.x=-e.crankAngle),n.crank2&&(e.crank2Angle=(e.crank2Angle+A*.55)%(Math.PI*2),n.crank2.rotation.x=e.crank2Angle,n.pedal2L&&(n.pedal2L.rotation.x=-e.crank2Angle),n.pedal2R&&(n.pedal2R.rotation.x=-e.crank2Angle));const x=-l*(.42-.18*o);if(n.steer&&(n.steer.rotation.y=x),i._lean.rotation.z=e.lean+e.tumble*1.35,i._lean.rotation.x=e.tumble*.3,i._wheelie.rotation.x=-e.wheelie*.55,n.copRed&&n.copBlue){const mt=s*2.4%1<.5;n.copRed.material.emissiveIntensity=mt?3:.15,n.copBlue.material.emissiveIntensity=mt?.15:3}if(!i.rider)return;e.bobPhase+=a*(3.2+6*o);const b=Math.sin(e.bobPhase)*.013*(.3+o),D=Math.cos(e.bobPhase)*.022*(.3+o),R=e.tumble,F=e.lean,B=e.torsoLean+Rn(e.accel*.006,-.14,.14)-u*.18+c*.05-e.wheelie*.1+R*.35+D,W=-F*.55-l*.05*o+R*.4,U=n.torso;U.position.y=e.torsoRestY+b+R*.05,U.position.z=e.torsoRestZ-R*.1,Ba.setFromAxisAngle(Z2,W),Mo.setFromAxisAngle(Sd,B),U.quaternion.copy(Ba).multiply(Mo),n.neck&&(n.neck.rotation.x=-B*.55+.02+e.wheelie*.12,n.neck.rotation.y=e.yaw*.3,n.neck.rotation.z=-W*.55),n.neckMid&&(n.neckMid.rotation.x=-.1-D*.5,n.neckMid.rotation.y=e.yaw*.25,n.neckMid.rotation.z=-W*.25),n.head&&(n.head.rotation.x=.08+B*.25+Math.sin(e.bobPhase*.5)*.01,n.head.rotation.y=e.yaw*.55,n.head.rotation.z=W*.55+l*.04),n.tail&&(n.tail.rotation.x=.1+Math.sin(e.bobPhase*.7)*.06+o*.1,n.tail.rotation.y=-l*.25+Math.sin(e.bobPhase*.5)*.05);const tt=h*.3+u*.28+c*.05+R*.35+Math.max(e.accel,0)*.004+Math.sin(e.bobPhase*1.3)*.015*(.4+o);e.pouchVel+=((tt-e.pouchAngle)*140-e.pouchVel*16)*a,e.pouchAngle+=e.pouchVel*a,e.pouchAngle=Rn(e.pouchAngle,-.6,.9),n.pouch&&(n.pouch.rotation.x=e.pouchAngle+.04,n.pouch.rotation.z=Math.sin(e.bobPhase*1.7)*.02,n.pouch.scale.set(1+e.pouchAngle*.04,1+e.pouchAngle*.1,1)),n.beak&&(n.beak.rotation.x=-e.pouchAngle*.25+Math.sin(e.bobPhase*1.1)*.012),n.eyes&&(n.eyes.position.x=l*.01,n.eyes.position.z=.006+o*.004);const G=Math.cos(e.crankAngle),Y=Math.sin(e.crankAngle),k=e.crankR,et=Hu(u),K=R,rt=Math.sin(e.bobPhase*2.1);for(let Tt=0;Tt<2;Tt++){const mt=Tt===0?1:-1,It=Tt===0?e.hipL:e.hipR,me=Tt===0?n.legL:n.legR,Pt=Tt===0?n.shinL:n.shinR,kt=Tt===0?n.footL:n.footR;if(!It||!me||!Pt||!kt)continue;const Jt=mt*.148,st=e.bbY+(Tt===0?G:-G)*k,pt=e.bbZ+(Tt===0?Y:-Y)*k;let ft=Jt,bt=st+.065,dt=pt-.01,Xt=0;if(Tt===1&&et>.001){const Nt=It.x-.44,ae=It.y-.16+rt*.02,re=It.z+.52;ft=cn(ft,Nt,et),bt=cn(bt,ae,et),dt=cn(dt,re,et),Xt=et}if(K>.001){const Nt=It.x+mt*(.34+Math.abs(rt)*.14),ae=It.y-.34+rt*.2,re=It.z+.3+Math.sin(e.bobPhase*1.7+Tt)*.2;ft=cn(ft,Nt,K),bt=cn(bt,ae,K),dt=cn(dt,re,K),Xt=Math.max(Xt,K*.7)}n0(me,Pt,It.x,It.y,It.z,ft,bt,dt,e.legA,e.legB,mt*.25,0,1),cv(kt,me,Pt,Xt,mt)}if(!n.wingL||!n.wingR)return;const Ft=Math.cos(x),it=Math.sin(x),xt=U.position.y,Dt=U.position.z;for(let Tt=0;Tt<2;Tt++){const mt=Tt===0?1:-1,It=Tt===0?n.wingL:n.wingR,me=Tt===0?n.forearmL:n.forearmR,Pt=Tt===0?e.shoulderL:e.shoulderR,kt=Tt===0?e.gripL:e.gripR;if(!It||!me||!Pt||!kt)continue;const Jt=kt.x,st=kt.z-e.steerZ,pt=Jt*Ft+st*it,ft=e.steerZ+(-Jt*it+st*Ft);let bt=pt,dt=kt.y+Math.sin(e.bobPhase*1.4+Tt)*.004*o,Xt=ft;if(Tt===1){if(f>.001){const Nt=Hu(f);bt=cn(bt,Pt.x-.58,Nt),dt=cn(dt,Pt.y-.24-R*.1,Nt),Xt=cn(Xt,Pt.z+.52,Nt)}K>.001&&(bt=cn(bt,Pt.x-.42+rt*.18,K),dt=cn(dt,Pt.y+.18+rt*.22,K),Xt=cn(Xt,Pt.z+.16,K))}else K>.001&&(bt=cn(bt,Pt.x+.46+rt*.16,K),dt=cn(dt,Pt.y+.16-rt*.2,K),Xt=cn(Xt,Pt.z+.2,K));lv(js,bt,dt,Xt,B,W,xt,Dt),n0(It,me,Pt.x,Pt.y,Pt.z,js.x,js.y,js.z,e.armA,e.armB,mt*.9,-.25,-.35)}}const hv={t:0},wc=new N,i0=new N;let uv=0;function Cd(i,t,e){const n=Rd({bikeId:t,style:e});return n.group.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.receiveShadow=!1)}),i.add(n.group),n}class Yr{constructor({scene:t,env:e,particles:n,audio:s,kind:a="victim",template:r=null}){this.id=++uv,this.kind=a,this.env=e,this.particles=n,this.audio=s,this.template=r||Js[0],this.style=this.template.style,this.bikeId=this.template.bikeId,this.def=Ln[this.bikeId]||Ln.bomber,this.rig=Cd(t,this.bikeId,this.style),this.pos=new N(0,0,0),this.heading=Math.PI/2,this.speed=7,this.baseSpeed=this.template.speed||8,this.lane=4.3,this.dir=1,this.mode="ride",this.tumbleT=0,this.hitCooldown=0,this.wobble=Math.random()*6.28,this.turnCooldown=0,this.sideReturn=0,this.name=this.template.name||bo[this.id%bo.length],this.quip=this.template.quip||"",this.alive=!0,this.visible=!0,this.headingOffset=(Math.random()-.5)*.06,this.laneTarget=this.lane,this.cop=a==="cop",this.bust=0,this.chaseTime=0,this.reaction=0,this.rig.group.visible=!1}place(t,e,n=1){this.dir=n,this.lane=e,this.laneTarget=e,this.pos.set(t,0,e),this.heading=n>0?Math.PI/2:-Math.PI/2,this.rig.group.position.copy(this.pos),this.rig.group.rotation.set(0,this.heading,0),this.rig.group.visible=!0,this.alive=!0,this.mode="ride",this.speed=this.baseSpeed*(.8+Math.random()*.4),this.tumbleT=0,this.bust=0}tumble(t=0,e=0){return this.mode==="tumble"?!1:(this.mode="tumble",this.tumbleT=0,this.speed*=.55,this.tumbleDir=new N(t,0,e).normalize(),this.audio?.play("feathers"),this.particles?.spawnFeathers(i0.copy(this.pos).add(wc.set(0,1.1,0)),this.cop?22:18,this.style==="pouchette"?16732058:16774108,1.15),this.cameraShake=.25,!0)}update(t,e,n,s){if(this.alive){if(this.hitCooldown=Math.max(0,this.hitCooldown-t),this.wobble+=t*(3+this.speed*.3),this.mode==="tumble"){this.tumbleT+=t,this.speed*=Math.max(0,1-t*3.4),this.pos.x+=(this.tumbleDir?.x||0)*t*2.4,this.pos.z+=(this.tumbleDir?.z||0)*t*2.4;const a=this.tumbleT;this.rig.group.position.set(this.pos.x,.25+Math.sin(Math.min(1,a)*Math.PI)*.7,this.pos.z),this.rig.group.rotation.set(Math.sin(a*7.2)*.45*Math.max(0,1-a*.45),this.heading+a*2.4,Math.sin(a*9.1)*.55*Math.max(0,1-a*.35)),this.rig.rider.visible=!0,this.rig.bike.visible=!1,yo(this.rig,{t:n.time,speed:0,speedNorm:0,steer:0,brake:0,boost:0,kick:0,grab:0,wheelie:0,tumble:Math.min(1,a*1.5),crash:0,headYaw:0,pedal:!1}),a>.9&&Math.random()<t*3&&this.particles?.spawnFeathers(i0.copy(this.rig.group.position).add(wc.set(0,.8,0)),2,16774108,.5),a>2.6&&this.finishTumble(n);return}this.cop?this._updateCop(t,e,n,s):this._updateVictim(t,e,n),this._applyRig(t,e,n)}}_updateVictim(t,e,n){const s=this.env.road,a=s.xMin+8,r=s.xMax-8,o=e.pos.x-this.pos.x,l=e.pos.z-this.pos.z,c=Math.hypot(o,l);if(c<9&&this.mode==="ride"?(this.laneTarget=this.lane+(Math.sin(this.wobble*.7)>0?1.6:-1.6)*(this.lane>0?-1:1),this.speed+=(this.baseSpeed*1.1-this.speed)*t*.8):this.laneTarget+=(this.lane-this.laneTarget)*Math.min(1,t*.8),this.rig.bike.visible=!0,this.rig.rider.visible=!0,this.turnCooldown-=t,this.mode==="ride"&&this.turnCooldown<=0&&Math.random()<t*.035){const u=(this.env.sideStreets||[]).find(f=>Math.abs(f.x-this.pos.x)<3.2);u&&Math.abs(this.pos.z)<10&&(this.mode="toSide",this.turnCooldown=20,this.side=u)}if(this.mode==="toSide"){const u=this.side;this.pos.x+=(u.x-this.pos.x)*Math.min(1,t*2.4),this.pos.z+=(-48-this.pos.z)*Math.min(1,t*1.5),this.pos.z<-43&&(this.mode="fromSide",this.speed=this.baseSpeed*.8)}else this.mode==="fromSide"?(this.pos.z+=(this.lane-this.pos.z)*Math.min(1,t*1.6),this.pos.x+=(this.side?.x-this.pos.x)*Math.min(1,t*2.4),this.pos.z>this.lane-2&&(this.mode="ride",this.turnCooldown=25)):(this.pos.x+=this.dir*this.speed*t,this.pos.z+=(this.laneTarget-this.pos.z)*Math.min(1,t*1.9),this.pos.x>r&&(this.dir=-1,this.heading=-Math.PI/2),this.pos.x<a&&(this.dir=1,this.heading=Math.PI/2));const h=this._desiredHeading(t);this.heading=fv(this.heading,h,Math.min(1,t*3.2)),c<2.2&&(this.pos.x-=o*.5*t,this.pos.z-=l*.5*t)}_desiredHeading(t){return this.mode==="toSide"?Math.atan2(this.side.x-this.pos.x,-48-this.pos.z):this.mode==="fromSide"?Math.atan2(0,this.lane-this.pos.z):this.dir>0?Math.PI/2:-Math.PI/2}_updateCop(t,e,n,s){const a=e.pos.x-this.pos.x,r=e.pos.z-this.pos.z,o=Math.hypot(a,r);this.reaction=Math.min(1,this.reaction+t*1.4);const l=Math.min(1,o/20)*.35,c=e.pos.x+Math.sin(e.heading)*e.speed*l,h=e.pos.z+Math.cos(e.heading)*e.speed*l,u=Math.atan2(c-this.pos.x,h-this.pos.z),f=Ec(u,this.heading),d=(2.1+Math.min(1.4,o*.03))*this.reaction;this.heading+=Math.max(-d*t,Math.min(d*t,f));const p=Math.abs(e.speed);let _=Math.min(this.def.maxSpeed-1,Math.max(11,p+(o>18?4.2:-1.5)));n.heat<1&&(_=Math.max(10,p*.75)),(e.pos.z<-15||e.pos.z>18)&&(_*=.74),this.speed+=(_-this.speed)*Math.min(1,t*1.1),n.player.crashTimer>0&&(this.speed+=t*5),this.pos.x+=Math.sin(this.heading)*this.speed*t,this.pos.z+=Math.cos(this.heading)*this.speed*t;const g=this.env.bounds||{xMin:-534,xMax:534,zMin:-64,zMax:43};this.pos.x=Math.max(g.xMin+1,Math.min(g.xMax-1,this.pos.x)),this.pos.z=Math.max(g.zMin+1,Math.min(g.zMax-1,this.pos.z));const m=Math.abs(e.speed)<5.5||e.crashTimer>0;o<4.2&&m&&n.heat>0&&!n.busted?(this.bust=Math.min(1.4,this.bust+t*(o<3?1.15:.55)),n.bustPressure=Math.max(n.bustPressure||0,this.bust)):this.bust=Math.max(0,this.bust-t*1.2);for(const v of s){if(v===this||v.kind!=="cop"||v.mode!=="ride")continue;const w=this.pos.x-v.pos.x,M=this.pos.z-v.pos.z,T=Math.hypot(w,M);T<3&&T>.001&&(this.pos.x+=w/T*t*2.2,this.pos.z+=M/T*t*2.2)}}_applyRig(t,e,n){this.rig.group.position.set(this.pos.x,0,this.pos.z),this.rig.group.rotation.set(0,this.heading,0);const s=Math.min(1,this.speed/(this.def.maxSpeed||24)),a=this.cop?Pn(Ec(this.heading,this._desiredHeading(t))*1.6,-1,1):.12*Math.sin(this.wobble*.6);yo(this.rig,{t:n.time+this.id,speed:this.speed,speedNorm:s,steer:a,brake:0,boost:this.cop&&n.heat>2?.5:0,kick:0,grab:0,wheelie:0,tumble:0,crash:0,headYaw:this.cop?0:Math.sin(this.wobble*.5)*.15,pedal:!0})}finishTumble(t){this.alive=!1,this.rig.group.visible=!1,this.cop?t.onCopDown?.(this):t.onVictimDown?.(this)}dispose(t){t.remove(this.rig.group)}}class s0{constructor({scene:t,env:e,particles:n}){this.env=e,this.particles=n,this.rig=Cd(t,"bomber","tourist"),this.rig.rider.visible=!1,this.rig.group.visible=!1,this.pos=new N,this.heading=0,this.speed=0,this.alive=!1,this.bikeId="bomber",this.def=Ln.bomber,this.wobble=0,this.time=0,this.fade=1}spawn(t,e,n,s){this.bikeId=t,this.def=Ln[t]||Ln.bomber,this.pos.copy(e),this.heading=n,this.speed=s*.85,this.alive=!0,this.fade=1,this.time=0,this.rig.group.visible=!0,this.rig.rider.visible=!1,this.rig.bike.visible=!0,this.rig.group.position.copy(this.pos),this.rig.group.rotation.set(0,n,0)}update(t,e){this.alive&&(this.time+=t,this.speed=Math.max(0,this.speed-t*4.2),this.pos.x+=Math.sin(this.heading)*this.speed*t,this.pos.z+=Math.cos(this.heading)*this.speed*t,this.heading+=Math.sin(this.time*8)*t*.35*Math.min(1,this.speed/4),this.wobble=Math.min(1,this.wobble+t*(this.speed>3?2:4)),this.rig.group.position.copy(this.pos),this.rig.group.rotation.set(this.speed>2?0:Math.sin(this.time*5)*.08,this.heading,this.speed>2?Math.sin(this.time*7)*.12*Math.min(1,this.speed/6):Math.sign(this.heading)*1.35),yo(this.rig,{t:e.time,speed:this.speed,speedNorm:Math.min(1,this.speed/20),steer:0,brake:0,boost:0,kick:0,grab:0,wheelie:0,tumble:0,crash:0,headYaw:0,pedal:!1}),this.fade=Math.max(0,1-Math.max(0,this.time-24)/2),this.fade<=0&&(this.alive=!1),this.rig.group.visible=this.alive)}dispose(t){t.remove(this.rig.group)}}class dv{constructor({scene:t,env:e,particles:n,audio:s,game:a,maxVictims:r=8}){this.scene=t,this.env=e,this.particles=n,this.audio=s,this.game=a,this.victims=[],this.cops=[],this.loose=[],this.tombstones=[],this.spawnTimer=0,this.copSpawnTimer=0,this.initial=!0,this.maxVictims=Math.max(2,r|0)}spawnInitial(t){this.env.npcSpawns;const e=Js.find(a=>a.bikeId==="fixie")||Js[0],n=new Yr({scene:this.scene,env:this.env,particles:this.particles,audio:this.audio,template:e});n.place(18,4.1,1),n.baseSpeed=5.6,n.speed=5.4,n.name="邋遢史蒂夫",n.quip="那车是我捡的！在垃圾箱里捡的！一个非常贵的垃圾箱！",this.victims.push(n);const s=[["gus","tank",8,58,-4.2,-1],["pouchette","goldwing",9.8,86,4.4,1],["mimi","tandem",8.4,-34,-4,-1],["tourist","bomber",6.2,-62,4.6,1],["racer","fixie",12.4,120,4.2,1]];for(const[a,r,o,l,c,h]of s.slice(0,Math.max(0,this.maxVictims-1))){const u=Js.find(d=>d.style===a)||Js[0],f=new Yr({scene:this.scene,env:this.env,particles:this.particles,audio:this.audio,template:u});f.place(l,c,h),f.baseSpeed=o,this.victims.push(f)}this.initial=!1}get all(){return this.victims.concat(this.cops)}setBudget(t){for(this.maxVictims=Math.max(2,t|0);this.victims.length>this.maxVictims;){const e=this.victims.pop();e&&e.dispose(this.scene)}}update(t,e,n){this.spawnTimer-=t;const s=this.all;for(const a of this.victims)a.update(t,e,n,s);for(const a of this.cops)a.update(t,e,n,s);for(const a of this.loose)a.update(t,n);this._playerContact(e,n);for(let a=this.victims.length-1;a>=0;a--){const r=this.victims[a];if(!r.alive){const o=this.tombstones.find(l=>l.agent===r);o&&(o.life-=t),o||this.tombstones.push({agent:r,life:.2}),this.tombstones.find(l=>l.agent===r)?.life<=0&&(r.dispose(this.scene),this.victims.splice(a,1));continue}Math.abs(r.pos.x-e.pos.x)>220&&(r.dispose(this.scene),this.victims.splice(a,1))}if(this.tombstones=this.tombstones.filter(a=>a.life>0),this.spawnTimer<=0&&this.victims.length<this.maxVictims&&(this.spawnTimer=1.6+Math.random()*1.8,this.spawnAhead(e)),n.heat>=1&&!n.busted){this.copSpawnTimer-=t;const a=Math.min(3,1+Math.floor(n.heat/1.45));this.cops.filter(r=>r.alive).length<a&&this.copSpawnTimer<=0&&(this.copSpawnTimer=2.4,this.spawnCop(e,n))}else if(n.heat<.35)for(const a of this.cops)a.alive=!1;for(let a=this.cops.length-1;a>=0;a--)this.cops[a].alive||(this.cops[a].dispose(this.scene),this.cops.splice(a,1));for(let a=this.loose.length-1;a>=0;a--)(!this.loose[a].alive||Math.abs(this.loose[a].pos.x-e.pos.x)>200)&&(this.loose[a].dispose(this.scene),this.loose.splice(a,1))}_playerContact(t,e){const n=t.pos.x,s=t.pos.z;for(const a of this.all){if(!a.alive||a.mode!=="ride")continue;const r=a.pos.x-n,o=a.pos.z-s,l=r*r+o*o;if(l>2.2*2.2)continue;const c=Math.sqrt(Math.max(1e-4,l));if(a.hitCooldown>0)continue;if(t.speed-Math.abs(a.speed)*(a.dir>0,1)>8.5&&t.speed>10)a.hitCooldown=2.5,this.kick(a,t,e),e.kicks=(e.kicks||0)+1,e.heat=Math.min(5,(e.heat||0)+.35),t.speed*=.82,e.cameraRig?.addTrauma(.55),e.ui?.banner({title:"肩撞！",sub:"这条海岸是接触性运动",tone:"warn",ms:1700});else{const u=(1.7-c)*.4;a.pos.x+=r/c*u,a.pos.z+=o/c*u,t.speed*=.996}}}spawnAhead(t){const e=Js,n=e[Math.floor(Math.random()*e.length)],s=Math.random()<.5?1:-1,a=55+Math.random()*110;let r=t.pos.x+s*a;const o=this.env.road;if((r<o.xMin+25||r>o.xMax-25)&&(r=t.pos.x-s*(55+Math.random()*60)),r<o.xMin+25||r>o.xMax-25)return;const l=s>0?4.3:-4.3,c=new Yr({scene:this.scene,env:this.env,particles:this.particles,audio:this.audio,template:n});c.place(r,l+(Math.random()-.5)*1.4,s),c.baseSpeed=n.speed*(.85+Math.random()*.35),this.victims.push(c)}spawnCop(t,e){const n=Math.random()<.7?1:-1,s=t.pos.x-n*(30+Math.random()*30),a=new Yr({scene:this.scene,env:this.env,particles:this.particles,audio:this.audio,kind:"cop",template:{style:"cop",bikeId:"cop",speed:20,quip:"靠边停车！"}});a.place(Math.max(this.env.road.xMin+10,Math.min(this.env.road.xMax-10,s)),n>0?4.1:-4.1,n),a.baseSpeed=21,a.name=bo[this.cops.length%bo.length],a.reaction=.1,this.cops.push(a),this.audio?.play("warn")}findGrab(t){let e=null,n=1/0;const s=t.pos.x,a=t.pos.z,r=Math.sin(t.heading),o=Math.cos(t.heading),l=(c,h)=>{if(!c.alive)return;const u=c.pos.x-s,f=c.pos.z-a,d=Math.hypot(u,f);if(d>6.2)return;const p=(u*r+f*o)/Math.max(.001,d);p<-.35||d<n&&(n=d,e={obj:c,kind:h,d,fwd:p})};for(const c of this.victims)c.mode==="ride"&&l(c,"victim");for(const c of this.loose)l(c,"loose");return e}findKick(t){let e=null,n=1/0;const s=t.pos.x,a=t.pos.z,r=Math.sin(t.heading),o=Math.cos(t.heading);for(const l of this.all){if(!l.alive||l.mode!=="ride")continue;const c=l.pos.x-s,h=l.pos.z-a,u=Math.hypot(c,h);u>4||(c*r+h*o)/Math.max(.001,u)<-.2||u<n&&(n=u,e=l)}return e}kick(t,e,n){if(!t||!t.alive||t.mode!=="ride")return!1;const s=wc.set(t.pos.x-e.pos.x,0,t.pos.z-e.pos.z).normalize(),a=t.bikeId,r=t.heading,o=t.speed,l=t.pos.clone();return t.tumble(s.x,s.z),this.looseBike(a).spawn(a,l,r,o),this.audio?.play("crash"),t.cop&&(this.particles?.spawnSparks(l,12,16763755),n.onCopKicked?.(t)),this.audio?.play("kick"),this.particles?.spawnDust(l,8,15979426,1),!0}looseBike(t){let e=this.loose.find(n=>!n.alive)||null;if(e||(e=new s0({scene:this.scene,env:this.env,particles:this.particles}),this.loose.push(e)),e.bikeId!==t){e.dispose(this.scene);const n=this.loose.indexOf(e);e=new s0({scene:this.scene,env:this.env,particles:this.particles}),this.loose[n]=e}return e}removeLoose(t){t.alive=!1,t.rig.group.visible=!1}removeAgent(t){t.alive=!1,t.rig.group.visible=!1}}function Ec(i,t){let e=i-t;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function fv(i,t,e){return i+Ec(t,i)*e}const pv=new N,ii=new N,Sl=new N;class mv{constructor({env:t,audio:e,particles:n,cameraRig:s}={}){this.env=t,this.audio=e,this.particles=n,this.cameraRig=s,this.pos=new N(t?.start?.x??-12,0,t?.start?.z??3.6),this.heading=t?.start?.heading??Math.PI/2,this.speed=6.2,this.steer=0,this.lean=0,this.wheelie=0,this.kick=0,this.grab=0,this.tumble=0,this.crashTimer=0,this.drift=0,this.boost=1,this.boosting=!1,this.boostLock=0,this.bikeId="bomber",this.def=Ln.bomber,this.radius=.62,this.bumpCooldown=0,this.dustTimer=0,this.skidTimer=0,this.squealTimer=0,this.lastSafe=new N(this.pos.x,0,this.pos.z),this.lastSafeHeading=this.heading,this.throttleAnim=0,this.assist=0,this.odo=0}setBike(t){return Ln[t]?(this.bikeId=t,this.def=Ln[t],this.boost=Pn(this.boost,0,this.def.boostMax),!0):!1}respawn(){this.pos.copy(this.lastSafe),this.heading=this.lastSafeHeading,this.speed=0,this.steer=0,this.lean=0,this.tumble=0,this.crashTimer=0,this.boost=this.def.boostMax}get forward(){return pv.set(Math.sin(this.heading),0,Math.cos(this.heading))}update(t,e,{heat:n=0,frozen:s=!1}={}){if(s){this.speed*=Math.max(0,1-t*6);return}const a=this.def;if(this.bumpCooldown=Math.max(0,this.bumpCooldown-t),this.boostLock=Math.max(0,this.boostLock-t),this.crashTimer>0){this.crashTimer=Math.max(0,this.crashTimer-t),this.tumble=Math.min(1,this.tumble+t*2.4),this.speed*=Math.max(0,1-t*5),this.pos.addScaledVector(this.forward,this.speed*t),this.steer*=1-t*4,this.lean*=1-t*4,this._collide(t,!0),this.boost=Math.min(a.boostMax,this.boost+t*.08);return}this.tumble=Math.max(0,this.tumble-t*4);const r=Pn(e.steer||0,-1,1),o=9.5-Math.min(3.5,Math.abs(this.speed)*.16);this.steer+=(r-this.steer)*Math.min(1,t*o),Math.abs(this.steer)<.015&&(this.steer=0);const l=Math.min(1,Math.abs(this.speed)/a.maxSpeed),c=this.speed>=-.05?1:-1,h=Math.min(1,Math.abs(this.speed)/5.5),u=a.handling*(.22+h*.78)*(1-l*.42);this.heading-=this.steer*u*t*c;let f=Pn(e.throttle||0,0,1);const d=Pn(e.brake||0,0,1);this.assist>0&&(f>.2||d>.15?this.assist=0:(f=Math.max(f,.62),this.assist-=t)),this.throttleAnim+=(f-this.throttleAnim)*Math.min(1,t*8);const p=a.maxSpeed+(this.boosting?3.5:0);if(f>.01&&this.speed>=-.4){const v=a.accel*(1-Math.min(1,Math.max(0,this.speed)/p)*.72);this.speed+=v*f*t}d>.01&&(this.speed>.35?(this.speed-=a.brake*d*t,d>.55&&this.speed>0&&(this.speed-=2.4*t)):this.crashTimer<=0&&(this.speed-=4.6*d*t)),f<.02&&d<.02&&(this.speed-=this.speed*.28*t,this.speed-=Math.sign(this.speed)*.55*t,Math.abs(this.speed)<.12&&(this.speed=0));const _=!!e.boost&&this.boost>.03&&this.speed>2;if(_)this.boosting=!0,this.boost=Math.max(0,this.boost-t*(.24+l*.06)),this.speed+=a.boostForce*t*(.65+.35*(1-l)),this.boost<=0&&(this.boosting=!1),this.wheelie=Math.min(1,this.wheelie+t*3.5),this.particles?.spawnSparks(ii.copy(this.pos).addScaledVector(this.forward,-.8).add(Sl.set(0,.35,0)),1,16763755,this.forward);else{this.boosting=!1;const v=.055+(f>.2?.035:.015)+(this.drift>.4?.06:0);this.boost=Math.min(a.boostMax,this.boost+v*t)}this.wheelie=Math.max(0,this.wheelie-t*(_?.5:2.4));const g=d>.5&&Math.abs(this.steer)>.35&&Math.abs(this.speed)>8?1:0;this.drift+=(g-this.drift)*Math.min(1,t*5),this.drift>.15&&(this.speed-=this.drift*1.8*t,this.heading-=this.steer*this.drift*.7*t*c),this.speed=Pn(this.speed,-5.2,a.maxSpeed+6),this.pos.addScaledVector(this.forward,this.speed*t),this.odo+=Math.abs(this.speed)*t;const m=this.steer*Math.min(1,Math.abs(this.speed)/12)*.62;this.lean+=(m-this.lean)*Math.min(1,t*7),this._collide(t,!1),this._ground(t),this._effects(t,l,d),this.bumpCooldown<=0&&(this.lastSafe.copy(this.pos),this.lastSafeHeading=this.heading)}_ground(t){const e=this.pos.x,n=this.pos.z;let s=0;Math.abs(e-310)<4.6&&n>=18?s=.19:n>13&&n<18?s=.13:(n>=9&&n<=13||n>=-13&&n<=-9)&&(s=.12),this.pos.y+=(s-this.pos.y)*Math.min(1,t*12),Math.abs(this.pos.y-s)<.002&&(this.pos.y=s)}_effects(t,e,n){this.dustTimer-=t,this.skidTimer-=t,this.squealTimer-=t,this.dustTimer<=0&&Math.abs(this.speed)>2&&this.crashTimer<=0&&(this.dustTimer=.12,this.drift>.3&&(ii.copy(this.pos).addScaledVector(this.forward,-.65),this.particles?.spawnDust(ii,2,15979426,.7))),this.squealTimer<=0&&n>.7&&this.speed>6&&(this.squealTimer=.55,this.audio?.play("tire",{volume:.55})),this.skidTimer<=0&&(this.drift>.35||n>.7&&this.speed>11)&&(this.skidTimer=.055,ii.copy(this.pos).addScaledVector(this.forward,-.62),this.particles?.addSkid(ii.x,ii.z,this.heading,e),this.drift>.4&&this.particles?.spawnDust(ii,2,13616302,.9))}_collide(t,e){const n=this.env?.bounds||{xMin:-536,xMax:536,zMin:-66,zMax:43};let s=!1;this.pos.x<n.xMin+this.radius&&(this.pos.x=n.xMin+this.radius,s=!0),this.pos.x>n.xMax-this.radius&&(this.pos.x=n.xMax-this.radius,s=!0),this.pos.z<n.zMin+this.radius&&(this.pos.z=n.zMin+this.radius,s=!0),this.pos.z>n.zMax-this.radius&&(this.pos.z=n.zMax-this.radius,s=!0,this.speed>6&&(this.particles?.spawnSplash(ii.copy(this.pos).add(Sl.set(0,.2,0)),14,.9),this.audio?.play("splash")));for(let a=0;a<(this.env?.colliders?.length||0);a++){const r=this.env.colliders[a];if(this.pos.x+this.radius<r.minX||this.pos.x-this.radius>r.maxX||this.pos.z+this.radius<r.minZ||this.pos.z-this.radius>r.maxZ)continue;const o=Pn(this.pos.x,r.minX,r.maxX),l=Pn(this.pos.z,r.minZ,r.maxZ);let c=this.pos.x-o,h=this.pos.z-l,u=c*c+h*h;if(u>this.radius*this.radius)continue;const f=Math.sqrt(Math.max(1e-5,u));if(f<1e-4){const d=[[r.minX-this.radius-this.pos.x,0],[r.maxX+this.radius-this.pos.x,0],[0,r.minZ-this.radius-this.pos.z],[0,r.maxZ+this.radius-this.pos.z]].sort((p,_)=>Math.abs(p[0]+p[1])-Math.abs(_[0]+_[1]))[0];this.pos.x+=d[0],this.pos.z+=d[1],s=!0}else{const d=this.radius-f+.01;this.pos.x+=c/f*d,this.pos.z+=h/f*d;const p=c/f,_=h/f,g=this.forward.x*p+this.forward.z*_;Math.abs(this.speed)>1&&(this.speed*=Math.max(-.1,1-Math.abs(g)*.9)*.55),s=!0}}for(let a=0;a<(this.env?.circles?.length||0);a++){const r=this.env.circles[a];let o=this.pos.x-r.x,l=this.pos.z-r.z;const c=r.r+this.radius,h=o*o+l*l;if(h>c*c)continue;const u=Math.sqrt(Math.max(1e-5,h)),f=c-u+.02;this.pos.x+=o/u*f,this.pos.z+=l/u*f,this.speed*=.6,s=!0}if(s&&this.bumpCooldown<=0&&!e){this.bumpCooldown=.45;const a=Math.abs(this.speed)>13;this.audio?.play(a?"crash":"bump",{intensity:a?1:.5}),this.cameraRig?.addTrauma(a?.55:.22),ii.copy(this.pos).add(Sl.set(0,.4,0)),this.particles?.spawnDust(ii,a?14:5,15979426,a?1.4:.8),a&&this.speed>14&&this.crashTimer<=0&&(this.bumpCooldown=.8,this.crashTimer=1.05,this.tumble=.2,this.audio?.play("feathers"),this.particles?.spawnFeathers(ii,16,16774108,1.2),this.cameraRig?.addTrauma(.75))}}addBoost(t){this.boost=Pn(this.boost+t,0,this.def.boostMax)}}const Fi=new N,ji=new N;new Ht;function _s(i){return"$"+Math.round(i).toString().replace(/\B(?=(\d{3})+(?!\d))/g,",")}function gv(){const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d");t.clearRect(0,0,128,128),t.translate(64,64),t.rotate(Math.PI/4),t.fillStyle="#FF4F9A",t.strokeStyle="#14233D",t.lineWidth=9,t.beginPath(),t.roundRect(-28,-28,56,56,10),t.fill(),t.stroke(),t.rotate(-Math.PI/4),t.fillStyle="#FFF3DC",t.beginPath(),t.moveTo(-9,-14),t.lineTo(9,0),t.lineTo(-9,14),t.closePath(),t.fill();const e=new Ja(i);return e.colorSpace=$e,e}function _v(){const i=document.createElement("canvas");i.width=32,i.height=128;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,128);e.addColorStop(0,"rgba(255,243,220,0)"),e.addColorStop(.5,"rgba(46,216,200,0.45)"),e.addColorStop(1,"rgba(46,216,200,0.05)"),t.fillStyle=e,t.fillRect(0,0,32,128);const n=new Ja(i);return n.colorSpace=$e,n}class xv{constructor({scene:t,env:e,input:n,particles:s,cameraRig:a,save:r,audio:o}={}){this.scene=t,this.env=e,this.input=n,this.particles=s,this.cameraRig=a,this.save=r,this.audio=o,this.ui=null,this.screen="playing",this.mode="shift",this.time=0,this.runTime=0,this.slowmo=0,this.paused=!1,this.busted=!1,this.busting=!1,this.bustTimer=0,this.bustPressure=0,this.bustLine=ml[0],this.hudTimer=0,this.prompt=null,this.toastCooldown=0,this.tutorial=0,this.tutorialStage=0,this.heat=0,this.heatSight=0,this.heatLostTimer=0,this.haul=0,this.banked=0,this.combo=1,this.comboTimer=0,this.thefts=0,this.kicks=0,this.feathers=0,this.featherTotal=0,this.stable=["bomber"],this.bikeIndex=0,this.player=null,this.playerRig=null,this.traffic=null,this.target=null,this.marker=null,this.safeMarker=null,this.featherMeshes=[],this.collectedFeathers=new Set,this.bustData=null,this.lastQuip="",this.radioTimer=22,this.copBarkTimer=5,this.muted=!1,this.radioIndex=0,this.copDownCount=0,this.cameraPunch=0,this._tmp=new N,this._pedalCycle=0,this.maxTraffic=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches?5:8,this._buildMarkers(),this.featherTotal=this.env.featherSpots?.length||0}attachUI(t){this.ui=t}setTrafficBudget(t){this.maxTraffic=Math.max(2,t|0),this.traffic?.setBudget(this.maxTraffic)}_buildMarkers(){const t=gv();this.marker=new H0(new Gc({map:t,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1})),this.marker.scale.set(1.35,1.35,1),this.marker.visible=!1,this.marker.renderOrder=6,this.scene.add(this.marker);const e=new kn({map:_v(),transparent:!0,depthWrite:!1,side:mn,blending:ki,toneMapped:!1,opacity:.8}),n=new De(new wn(1.7,2.6,17,18,1,!0),e);n.position.y=8.5;const s=new De(new Yc(3.3,4.1,40),new kn({color:3070152,transparent:!0,opacity:.9,side:mn,depthWrite:!1,toneMapped:!1}));s.rotation.x=-Math.PI/2,s.position.y=.03,this.safeMarker=new ie,this.safeMarker.add(n,s);const a=this.env.safehouse||{x:-70,z:-20};this.safeMarker.position.set(a.x,0,a.z),this.scene.add(this.safeMarker);const r=new pn({color:16763755,emissive:16751150,emissiveIntensity:.75,metalness:.5,roughness:.25}),o=new kn({color:16770728,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1});for(let l=0;l<(this.env.featherSpots?.length||0);l++){const c=this.env.featherSpots[l],h=new ie,u=new De(new ua(.36,0),r);u.scale.set(.62,1.35,.62),u.castShadow=!0;const f=new De(new rs(.7,.035,8,28),o);f.rotation.x=Math.PI/2,h.add(u,f),h.position.set(c.x,c.y||.9,c.z),h.userData={baseY:c.y||.9,index:l,spin:Math.random()*6.28},this.scene.add(h),this.featherMeshes.push(h)}}startShift(t="shift"){this.input.clear(),this.mode=t,this.screen="playing",this.paused=!1,this.busted=!1,this.busting=!1,this.bustTimer=0,this.bustPressure=0,this.heat=0,this.heatSight=0,this.haul=0,this.banked=0,this.combo=1,this.comboTimer=0,this.thefts=0,this.kicks=0,this.feathers=0,this.runTime=0,this.time=0,this.stable=["bomber"],this.bikeIndex=0,this.collectedFeathers.clear();for(const e of this.featherMeshes)e.visible=!0;this.tutorialStage=0,this.radioTimer=20,this._rebuildPlayer("bomber"),this.player.pos.set(this.env.start.x,0,this.env.start.z),this.player.heading=this.env.start.heading,this.player.speed=this.mode==="cruise"?8.5:10.5,this.player.assist=2.4,this.player.boost=this.player.def.boostMax,this.player.crashTimer=0,this.player.tumble=0,this.cameraRig.reset(this.player),this._resetTraffic(),this.traffic.spawnInitial(this.player),this.ui?.showScreen("playing",{mode:this.mode}),this.ui?.setHUD(this.hudModel(),0),this.ui?.banner({title:this.mode==="cruise"?"珊瑚海岸":"圣鹈鹕城",sub:this.mode==="cruise"?"没有巡警。不用赶路。只有太阳。":"第一单 · 整条海岸都是你的",tone:"sun",ms:3200}),this.audio?.setMode((this.mode==="cruise","cruise")),this.audio?.startSiren?.(!1),this.save.runs=(this.save.runs||0)+1,this._queueSave(),this._showTutorial()}_resetTraffic(){if(this.traffic){for(const t of this.traffic.all)t.dispose(this.scene);for(const t of this.traffic.loose)t.dispose(this.scene);this.traffic.victims.length=0,this.traffic.cops.length=0,this.traffic.loose.length=0,this.traffic.tombstones.length=0}this.traffic=new dv({scene:this.scene,env:this.env,particles:this.particles,audio:this.audio,game:this,maxVictims:this.maxTraffic||8})}_rebuildPlayer(t){this.playerRig&&this.scene.remove(this.playerRig.group),this.playerRig=Rd({bikeId:t,style:"player",isPlayer:!0}),this.playerRig.group.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),this.scene.add(this.playerRig.group),this.player||(this.player=new mv({env:this.env,audio:this.audio,particles:this.particles,cameraRig:this.cameraRig})),this.player.setBike(t),this.playerRig.group.position.set(this.player.pos.x,0,this.player.pos.z),this.playerRig.group.rotation.set(0,this.player.heading,0),this.stable=this.stable.includes(t)?this.stable:[...this.stable,t],this.bikeIndex=this.stable.indexOf(t)}_showTutorial(){const e=(this.mode==="cruise"?[{title:"随便骑骑",body:"W / ↑ 油门 · S / ↓ 刹车 · A D 转向 · C 切换视角"}]:[{title:"第一个目标就在前面",body:"按 W / ↑ 蹬起来。贴到那辆粉色死飞旁边，按 E / 鼠标左键抢车。"}])[0];this.toast({eyebrow:"骑行提示",title:e.title,body:e.body,tone:"info",ms:5200})}update(t){if(this.screen!=="playing"||this.paused)return;if(t=Math.min(t,.05),this.time+=t,this.busting){this.bustTimer-=t,this.player.crashTimer=Math.max(this.player.crashTimer,.1),this.player.update(t,{steer:0,throttle:0,brake:1,boost:!1},{frozen:!0}),this.traffic?.update(t*.3,this.player,this),this.cameraRig.update(t,this.player),this._animatePlayerRig(t),this.particles.update(t,this.cameraRig.camera,this.player),this.bustTimer<=0&&this._finalizeBust();return}this.runTime+=t,this.slowmo=Math.max(0,this.slowmo-t),this.comboTimer>0&&(this.comboTimer=Math.max(0,this.comboTimer-t),this.comboTimer<=0&&this.combo>1&&(this.combo=1,this.ui?.showToast({eyebrow:"连击断了",title:"链条凉了",body:"再偷一辆车，把连击烧起来。",tone:"info",ms:2200})));const e=t*(this.slowmo>0?.34:1);this.toastCooldown=Math.max(0,this.toastCooldown-t),this._handleDiscrete();const n=this.busting;this.player.update(e,this.input,{heat:this.heat,frozen:n}),this._updateBikeSwitch(t),this._updateHeat(t),this.traffic?.update(e,this.player,this),this._updateCopBarks(t),this._checkTheftPrompt(),this._updateFeathers(t),this._updateSafehouse(),this._updateCameraAndRig(t,e),this.particles.update(t,this.cameraRig.camera,this.player),this._updateMarkers(t),this._updateRadio(t),this.bustPressure=Math.max(this.bustPressure-t*.65,0);for(const s of this.traffic?.cops||[])s.alive&&(this.bustPressure=Math.max(this.bustPressure,s.bust||0));this.bustPressure>=1&&!this.busting&&this._triggerBust(),this._updateAudio(t),this._updateHud(t),this.tutorialStage+=t}_handleDiscrete(){if(this.input.consume("pause")){this.pause();return}if(this.input.consume("camera")){const t=this.cameraRig.cycle();this.toast({eyebrow:"视角",title:t,tone:"info",ms:1200})}this.input.consume("mute")&&(this.muted=!this.muted,this.audio?.setMuted?.(this.muted),this.toast({eyebrow:"声音",title:this.muted?"静音":"声音开启",tone:"info",ms:1200})),this.input.consume("bell")&&(this.audio?.play("bell"),this.particles?.spawnSparks(ji.copy(this.player.pos).add(Fi.set(0,1.8,0)),4,16763755)),this.input.consume("reset")&&this._unstick(),this.input.consume("swap")&&this.switchBike(1),this.input.consume("kick")&&this.doKick(),this.input.consume("grab")&&(this._canBank()?this.bankHaul():this.doGrab())}doGrab(){if(this.player.crashTimer>0||this.busting)return;const t=this.traffic?.findGrab(this.player);if(!t){this.toastCooldown<=0&&(this.toastCooldown=1.4,this.toast({eyebrow:"够不着",title:"再靠近点",body:"贴到骑手或无人自行车旁边。",tone:"warn",ms:1500}));return}const e=t.d,n=t.obj;if(e>(t.kind==="loose"?4.4:Ou)){this.toastCooldown<=0&&(this.toastCooldown=1.2,this.toast({eyebrow:"失手",title:"太远了",body:"再往里靠一点。",tone:"warn",ms:1300})),this.audio?.play("fail");return}if(t.kind==="victim"&&Math.abs(this.player.speed-n.speed)>8.5){this.toastCooldown<=0&&(this.toastCooldown=1.4,this.toast({eyebrow:"太快了",title:"跟对方同速",body:"松点油门，保持并排再抢。",tone:"warn",ms:1600})),this.audio?.play("warn");return}this.player.grab=1,this._steal(t)}_steal(t){const e=t.obj,n=(t.kind==="loose",e.bikeId),s=Ln[n]||Ln.bomber;let a="";if(t.kind==="victim"){const o=e;a=o.name||Iu[o.style]?.label||"A pelican";const l=Fi.set(o.pos.x-this.player.pos.x,0,o.pos.z-this.player.pos.z).normalize();o.tumble(l.x,l.z),this.lastQuip=o.quip||V2[o.style]||"",this.heat+=.9,this.audio?.play("feathers"),this.particles?.spawnFeathers(ji.copy(o.pos).add(Fi.set(0,1.2,0)),26,o.style==="pouchette"?16732058:16774108,1.3)}else this.traffic.removeLoose(e),this.heat+=.55,this.particles?.spawnSparks(ji.copy(e.pos).add(Fi.set(0,.8,0)),12,16763755);this.stable=this.stable.includes(n)?this.stable:[...this.stable,n],this._rebuildPlayer(n),this.bikeIndex=this.stable.indexOf(n),this.player.speed=Math.max(this.player.speed,5.5),this.player.addBoost(.35),this.thefts+=1,this.save.thefts=(this.save.thefts||0)+1,this.combo=Math.min(5,this.combo+1),this.comboTimer=18;const r=Math.max(100,Math.round(s.value*this.combo));this.haul+=r,this.heat=Math.min(_l,this.heat+s.heat*.6+.2),this.slowmo=.22,this.cameraRig.addTrauma(.32),this.cameraRig.punchFov(7),this.audio?.play("theft"),this.audio?.play("grab"),this.audio?.duckMusic(.45),this.audio?.startSiren?.(!0),this.particles?.spawnConfetti(ji.copy(this.player.pos).add(Fi.set(0,1.5,0)),20),this.ui?.banner({title:Nu[Math.random()*Nu.length|0],sub:`${s.name.toUpperCase()} · +${_s(r)} · x${this.combo}`,tone:"steal",ms:2300}),this.ui?.flash("steal"),this.toast({eyebrow:s.id==="goldwing"?"中大奖":"新车入库",title:s.name,body:`+${_s(r)} · 从 ${a||"一只非常震惊的鹈鹕"} 手里顺的 · Q 换车`,tone:"steal",ms:3200}),this.lastQuip&&setTimeout(()=>{this.screen==="playing"&&this.ui?.showToast({eyebrow:"受害者",title:"“"+this.lastQuip+"”",body:"",tone:"info",ms:3600})},750),this.tutorialStage>10&&this.heat<1.9&&!this.save.seenIntro&&(this.save.seenIntro=!0,this._queueSave())}doKick(){if(this.player.crashTimer>0||this.busting)return;const t=this.traffic?.findKick(this.player);if(!t){this.player.kick=1,this.audio?.play("tire"),this.cameraRig.addTrauma(.08);return}const e=t.cop;this.traffic.kick(t,this.player,this),this.player.kick=1,this.kicks+=1,this.save.kicks=(this.save.kicks||0)+1,this.heat=Math.min(_l,this.heat+(e?1.4:.4)),this.comboTimer=Math.max(this.comboTimer,10),this.slowmo=.1,this.cameraRig.addTrauma(e?.6:.4),this.cameraRig.punchFov(4),this.particles?.spawnFeathers(ji.copy(t.pos).add(Fi.set(0,1.2,0)),e?26:20,16774108,1.25),this.audio?.play("kick"),this.ui?.banner({title:Uu[Math.random()*Uu.length|0],sub:e?"巡警很不高兴":"羽毛满天飞 · 去捡那辆无主车",tone:"warn",ms:2e3}),e?(this.toast({eyebrow:"踹了巡警",title:t.name||"巡警倒地",body:"通缉 +1，后悔 +0。",tone:"warn",ms:2400}),this.copDownCount+=1):this.toast({eyebrow:"踹飞了",title:"无主车！",body:"绕回去，按 E 抢走这辆没人骑的车。",tone:"warn",ms:2500})}_updateBikeSwitch(t){this.player&&this.player.kick>0&&(this.player.kick=Math.max(0,this.player.kick-t*6.5)),this.player&&this.player.grab>0&&(this.player.grab=Math.max(0,this.player.grab-t*6.5))}switchBike(t=1){if(!this.stable.length)return;const e=(this.bikeIndex+(t>0?1:this.stable.length-1))%this.stable.length;if(e===this.bikeIndex){this.toast({eyebrow:"车库",title:"只有一辆车",body:"再偷一辆，扩充你的车库。",tone:"info",ms:1400});return}const n=this.stable[e],s=this.player.speed;this._rebuildPlayer(n),this.bikeIndex=e,this.player.speed=s,this.player.wheelie=1,this.audio?.play("swap"),this.cameraRig.punchFov(4),this.particles?.spawnSparks(ji.copy(this.player.pos).add(Fi.set(0,.8,0)),10,Ln[n].color),this.toast({eyebrow:"已换车",title:Ln[n].name,body:Ln[n].desc,tone:"info",ms:2600})}_unstick(){if(this.player.crashTimer>0)return;let t=!1;const e=this.env.colliders||[];for(const n of e)if(this.player.pos.x>n.minX-1&&this.player.pos.x<n.maxX+1&&this.player.pos.z>n.minZ-1&&this.player.pos.z<n.maxZ+1){t=!0;break}t?(this.player.pos.set(this.env.start.x,0,this.env.start.z),this.player.heading=this.env.start.heading,this.player.speed=0,this.cameraRig.reset(this.player),this.toast({eyebrow:"复位",title:"回到大道",tone:"info",ms:1500})):(this.player.pos.copy(this.player.lastSafe),this.player.heading=this.player.lastSafeHeading,this.player.speed=0,this.toast({eyebrow:"复位",title:"回到正轨",tone:"info",ms:1200}))}_updateHeat(t){if(this.mode==="cruise"){this.heat=0;return}let e=999;for(const a of this.traffic?.cops||[])a.alive&&(e=Math.min(e,Math.hypot(a.pos.x-this.player.pos.x,a.pos.z-this.player.pos.z)));const n=this.player.pos.z<-15||this.player.pos.z>18,s=e>45||n&&e>19;if(this.heat>=1?(s?this.heatSight=Math.min(7,this.heatSight+t):this.heatSight=Math.max(0,this.heatSight-t*1.6),this.heatSight>3.2&&(this.heat=Math.max(0,this.heat-t*.42),this.heat===0&&(this.heatSight=0,this.audio?.stopSiren?.(),this.ui?.banner({title:"甩掉巡警",sub:"通缉解除 · 存钱还是继续冲？",tone:"good",ms:2600}),this.audio?.play("success")))):(this.heatSight=0,this.heat=Math.max(0,this.heat-t*.03)),this.heat<1&&this.traffic?.cops?.length){for(const a of this.traffic.cops)a.alive=!1;this.audio?.stopSiren?.()}this.audio?.setSirenLevel?.(this.heat>=1?Math.min(1,.35+this.heat/5):0)}_canBank(){const t=this.env.safehouse,e=Math.hypot(this.player.pos.x-t.x,this.player.pos.z-t.z);return this.mode!=="cruise"&&e<gl&&this.haul>0&&Math.abs(this.player.speed)<6}_checkTheftPrompt(){this.prompt=null;const t=this.env.safehouse;if(Math.hypot(this.player.pos.x-t.x,this.player.pos.z-t.z)<gl&&this.haul>0&&Math.abs(this.player.speed)<6){this.prompt={key:"E",label:"把赃款存了",sub:`${_s(this.haul)} → 栖木`,kind:"bank"},this.ui?.showPrompt(this.prompt);return}const s=this.traffic?.findGrab(this.player);if(s&&s.d<14){const a=s.obj,r=s.kind==="loose",o=Ln[a.bikeId]||Ln.bomber,l=s.d<(r?4.4:Ou),h=(s.kind==="victim"?Math.abs(this.player.speed-a.speed):0)>8.5;this.prompt={key:"E",label:l?h?"同速才能抢":`抢 — ${o.name}`:`追上 — ${o.name}`,sub:`${a.name||Iu[a.style]?.label||"骑手"} · ${_s(o.value)} · ${Math.round(s.d*10)/10}m${h?" · 松油门":""}`,kind:"grab",progress:l&&!h?1:0},this.ui?.showPrompt(this.prompt);return}this.ui?.hidePrompt()}_updateFeathers(t){for(const e of this.featherMeshes){if(!e.visible)continue;const n=e.userData;e.position.y=n.baseY+Math.sin(this.time*2+n.spin)*.18,e.rotation.y+=t*1.6,e.rotation.z=Math.sin(this.time*1.4+n.spin)*.15;const s=e.position.x-this.player.pos.x,a=e.position.z-this.player.pos.z;s*s+a*a<3.4*3.4&&this._collectFeather(e)}}_collectFeather(t){this.collectedFeathers.has(t.userData.index)||(this.collectedFeathers.add(t.userData.index),t.visible=!1,this.feathers+=1,this.save.totalFeathers=(this.save.totalFeathers||0)+1,this.haul+=150,this.player.addBoost(.25),this.particles?.spawnConfetti(t.position,14),this.audio?.play("pickup"),this.cameraRig.punchFov(2),this.ui?.showToast({eyebrow:"金色羽毛",title:`${this.feathers} / ${this.featherTotal}`,body:"+$150 · 涡轮加满",tone:"good",ms:2200}),this.feathers===this.featherTotal&&this.featherTotal>0&&(this.ui?.banner({title:"羽翼丰满",sub:"集齐所有金色羽毛 · +$1000",tone:"good",ms:3e3}),this.haul+=1e3,this.audio?.play("success")))}_updateSafehouse(){const t=this.env.safehouse,e=Math.hypot(this.player.pos.x-t.x,this.player.pos.z-t.z);this.atSafehouse=e<gl,this.safeMarker.visible=!0,this.safeMarker.children[0].material.opacity=this.haul>0?.55+Math.sin(this.time*3)*.15:.18;const n=this.safeMarker.children[1];n.rotation.z+=.005;const s=1+Math.sin(this.time*2.6)*.06;n.scale.set(s,s,s)}bankHaul(){if(this.haul<=0){this.toast({eyebrow:"栖木",title:"没东西可存",body:"去拿点不属于你的东西。",tone:"warn",ms:2e3});return}if(this.mode==="cruise"){this.toast({eyebrow:"巡航模式",title:"不计分，不着急",body:"想找刺激就开一单。",tone:"info",ms:2400});return}const t=this.haul;this.banked+=t,this.haul=0,this.combo=1,this.comboTimer=0,this.heat=0,this.heatSight=0,this.player.addBoost(this.player.def.boostMax),this.audio?.stopSiren?.(),this.audio?.play("bank"),this.audio?.duckMusic(.55),this.cameraRig.punchFov(6),this.particles?.spawnConfetti(ji.copy(this.player.pos).add(Fi.set(0,2.2,0)),34),this.ui?.banner({title:ku[Math.random()*ku.length|0],sub:`+${_s(t)} 已入账 · 总计 ${_s(this.banked)}`,tone:"good",ms:3200}),this.ui?.flash("good"),this.save.bestBanked=Math.max(this.save.bestBanked||0,this.banked),this.save.bestCombo=Math.max(this.save.bestCombo||1,this.combo),this._queueSave(),this.toast({eyebrow:"栖木",title:"赃款已存",body:`${_s(t)} 已安全。通缉清零。去搞票更大的。`,tone:"good",ms:3200})}_triggerBust(){this.busting||this.busted||(this.busting=!0,this.bustTimer=1.7,this.player.speed=0,this.player.crashTimer=1.6,this.player.tumble=.3,this.bustLine=ml[Math.random()*ml.length|0],this.cameraRig.addTrauma(.9),this.cameraRig.punchFov(10),this.audio?.play("bust"),this.audio?.stopSiren?.(),this.particles?.spawnFeathers(ji.copy(this.player.pos).add(Fi.set(0,1.2,0)),42,16774108,1.6),this.ui?.banner({title:"被抓了",sub:"巡警逮住你了",tone:"bad",ms:1800}),this.ui?.flash("bad"),this.save.busts=(this.save.busts||0)+1,this._queueSave())}_finalizeBust(){this.busting=!1,this.busted=!0,this.screen="busted",this.player.crashTimer=0,this.bustData={haul:this.haul,banked:this.banked,total:this.haul+this.banked,best:Math.max(this.save.bestBanked||0,this.banked),thefts:this.thefts,kicks:this.kicks,combo:this.combo,time:this.runTime,bikeName:this.player.def.name,bike:this.player.def.short,bustLine:this.bustLine,line:this.bustLine,charge:this.thefts>0?"重大自行车盗窃":"危险骑鹈鹕",feathers:this.feathers,mode:this.mode},this.save.bestBanked=Math.max(this.save.bestBanked||0,this.banked),this.save.bestHaul=Math.max(this.save.bestHaul||0,this.haul+this.banked),this.save.bestCombo=Math.max(this.save.bestCombo||1,this.combo),this._queueSave(),this.audio?.setMode("busted"),this.ui?.showScreen("busted",this.bustData)}pause(){this.screen!=="playing"||this.paused||this.busting||(this.paused=!0,this.input.clear(),this.ui?.showScreen("paused",this.runSummary()),this.audio?.setMode("paused"))}resume(){this.input.clear(),this.paused=!1,this.screen="playing",this.ui?.showScreen("playing",{mode:this.mode}),this.audio?.setMode(this.heat>=1?"chase":"cruise"),this.cameraRig.snap(this.player)}restart(){this.ui?.hidePrompt(),this.startShift(this.mode==="cruise"?"cruise":"shift"),this.audio?.setMode("cruise")}quitToTitle(){this.screen="title",this.paused=!1,this.busting=!1,this.input.clear(),this.ui?.showScreen("title",this.titleData()),this.audio?.setMode("title"),this.audio?.stopSiren?.()}runSummary(){return{haul:this.haul,banked:this.banked,thefts:this.thefts,kicks:this.kicks,combo:this.combo,time:this.runTime,feathers:this.feathers,heat:this.heat,bikeName:this.player?.def?.name||"Boardwalk Bomber",mode:this.mode}}titleData(){return{bestBanked:this.save.bestBanked||0,bestHaul:this.save.bestHaul||0,bestCombo:this.save.bestCombo||1,runs:this.save.runs||0,thefts:this.save.thefts||0,busts:this.save.busts||0,feathers:this.save.totalFeathers||0,lastRun:this.bustData}}hudModel(){const t=this.player,e=this.env.safehouse,n=Math.hypot(t.pos.x-e.x,t.pos.z-e.z);let s,a=0;return this.mode==="cruise"?(s=this.feathers<this.featherTotal?"寻找金色羽毛":"沿着珊瑚海岸兜风",a=n):this.heat>=1?s=zr.escape:this.haul>0?(s=zr.bank,a=n):this.thefts===0?(s=zr.steal,this.target&&(a=Math.hypot(this.target.pos.x-t.pos.x,this.target.pos.z-t.pos.z))):(s=zr.stealMore,this.target&&(a=Math.hypot(this.target.pos.x-t.pos.x,this.target.pos.z-t.pos.z))),{mode:this.mode,haul:this.haul,banked:this.banked,bestBanked:this.save.bestBanked||0,heat:this.heat,heatMax:_l,wanted:this.heat>=1,combo:this.combo,comboTimer:this.comboTimer/18,boost:t.boost/t.def.boostMax,boosting:t.boosting,bikeName:t.def.name,bikeColor:"#"+t.def.color.toString(16).padStart(6,"0"),speedKph:Math.round(Math.abs(t.speed)*3.6),feathers:this.feathers,feathersTotal:this.featherTotal,thefts:this.thefts,time:this.runTime,objective:s,objectiveDist:a,safehouseDist:n,atSafehouse:this.atSafehouse,canBank:this.atSafehouse&&this.haul>0,busting:this.bustPressure,paused:this.paused,topSpeed:Math.round(t.def.maxSpeed*3.6)}}_updateHud(t){this.hudTimer-=t,this.hudTimer<=0&&(this.hudTimer=.1,this.ui?.setHUD(this.hudModel(),t))}_updateCameraAndRig(t,e){this.cameraRig.update(t,this.player),this.cameraRig.camera.position.y<.6&&(this.cameraRig.camera.position.y=.6),this._animatePlayerRig(e)}_animatePlayerRig(t){if(!this.playerRig||!this.player)return;const e=this.player;this.playerRig.group.position.set(e.pos.x,e.pos.y+(e.crashTimer>0?.15:0),e.pos.z),this.playerRig.group.rotation.set(0,e.heading,0),e.crashTimer>0&&(this.playerRig.group.rotation.z=Math.sin(this.time*9)*.45*Math.min(1,e.tumble*1.6),this.playerRig.group.rotation.x=.35*Math.min(1,e.tumble*1.3)),yo(this.playerRig,{t:this.time,speed:e.speed,speedNorm:Math.min(1,Math.abs(e.speed)/e.def.maxSpeed),steer:e.steer,throttle:e.throttleAnim,brake:(Math.abs(e.speed)<.2,0),boost:e.boosting?1:0,kick:e.kick,grab:e.grab,wheelie:e.wheelie,tumble:e.crashTimer>0?Math.min(1,e.tumble):0,crash:e.crashTimer>0?1:0,headYaw:e.steer*.22,pedal:!0})}_updateMarkers(t){let e=null,n=999;if(this.mode!=="cruise"){for(const s of this.traffic?.victims||[]){if(!s.alive||s.mode!=="ride")continue;const a=Math.hypot(s.pos.x-this.player.pos.x,s.pos.z-this.player.pos.z);a<n&&a<75&&(n=a,e=s)}for(const s of this.traffic?.loose||[]){if(!s.alive)continue;const a=Math.hypot(s.pos.x-this.player.pos.x,s.pos.z-this.player.pos.z);a<n&&a<55&&(n=a,e=s)}}if(this.target=e,e){this.marker.visible=!0;const s=Math.sin(this.time*3.2)*.14;this.marker.position.set(e.pos.x,2.8+s,e.pos.z);const a=n<10?1.55:1.15;this.marker.scale.setScalar(a),this.marker.material.opacity=.85}else this.marker.visible=!1;this.safeMarker.visible=this.haul>0||this.mode==="cruise",this.haul<=0&&this.mode!=="cruise"&&(this.safeMarker.visible=!1)}_updateCopBarks(t){if(this.heat<1||this.mode==="cruise"||this.busting||(this.copBarkTimer-=t,this.copBarkTimer>0))return;this.copBarkTimer=9+Math.random()*7;const e=(this.traffic?.cops||[]).find(s=>s.alive),n=Fu[Math.random()*Fu.length|0];this.ui?.showToast({eyebrow:e?.name||"圣鹈鹕自行车巡警",title:"“"+n+"”",body:"",tone:"warn",ms:3600})}_updateRadio(t){if(this.radioTimer-=t,this.radioTimer<=0){this.radioTimer=38+Math.random()*30;const e=Bu[this.radioIndex%Bu.length];this.radioIndex+=1,this.ui?.showToast({eyebrow:"KPEL 88.8 · 大嘴调频",title:e,body:"",tone:"info",ms:4200})}}_updateAudio(t){const e=this.player,n=Math.min(1,Math.abs(e.speed)/e.def.maxSpeed);this.audio?.setSpeed?.({speed:Math.abs(e.speed),speedNorm:n,boost:e.boosting?1:0,surface:e.pos.z>16?"sand":"road",airborne:0}),this.heat>=1&&this.audio?.startSiren?.(),this.mode!=="cruise"&&(this.audio?.setMode?.(this.heat>=1?"chase":"cruise"),this.audio?.setIntensity?.(Math.min(1,this.heat/4)))}toast({eyebrow:t,title:e,body:n,tone:s="info",ms:a=2800}){this.ui?.showToast({eyebrow:t,title:e,body:n,tone:s,ms:a})}onVictimDown(t){}onCopDown(t){this.copDownCount+=1}onCopKicked(t){}_queueSave(){this.save.bestBanked=Math.max(this.save.bestBanked||0,this.banked),this.save.bestCombo=Math.max(this.save.bestCombo||1,this.combo),q2(this.save)}}const vv=(i,t,e)=>i<t?t:i>e?e:i,mi=i=>i<0?0:i>1?1:i,bv={C:0,D:2,E:4,F:5,G:7,A:9,B:11},a0=new Map;function Fe(i){let t=a0.get(i);if(t!==void 0)return t;const e=bv[i[0].toUpperCase()];let n=1,s=0;i[1]==="#"?(s=1,n=2):i[1]==="b"&&(s=-1,n=2);const a=parseInt(i.slice(n),10)||0;return t=e+s+(a+1)*12,a0.set(i,t),t}function qe(i){return 440*Math.pow(2,(i-69)/12)}const de=(...i)=>i.map(Fe);function In(i){const t=new Float32Array(16);for(let e=0;e<16;e++){const n=i[e]||".";t[e]=n==="X"?1:n==="x"?.78:n==="o"?.45:n==="+"?.28:0}return t}function Lt(i){const t=[];for(let e=0;e<i.length;e++){const n=i[e];t.push([n[0],Fe(n[1]),n[2]===void 0?.8:n[2],n[3]===void 0?1:n[3]])}return t}const Mv=new Set(["title","cruise","chase","paused","busted"]),yv=new Set(["title","cruise","chase"]),wl=.9;class Sv{constructor(){this.ctx=null,this._destroyed=!1,this._mode="title",this._pendingMode="title",this._appliedMode=null,this._musicVol=.8,this._sfxVol=.85,this._muted=!1,this._intensity=0,this._song=null,this._fadingSongs=new Set,this._schedTimer=0,this._timers=new Set,this._voices=0,this._voiceCap=240,this._noiseBuf=null,this._contSources=[],this._contNodes=[],this._tSpeedNorm=0,this._sSpeedNorm=0,this._appliedSn=-1,this._tBoost=0,this._sBoost=0,this._appliedBoost=-1,this._tAir=0,this._sAir=0,this._surface="road",this._surfaceDirty=!0,this._siren=null,this._sirenLevel=.7,this._lastBust=-99,this._lastBank=-99,this._gestureFn=null,this._bindGesture()}get ready(){return!!this.ctx&&this.ctx.state==="running"}get contextState(){return this.ctx?this.ctx.state:"uninitialized"}get mode(){return this._mode}_bindGesture(){if(typeof globalThis.addEventListener!="function"||this._gestureFn)return;const t=()=>{this._destroyed||(!this.ctx||this.ctx.state!=="running")&&this.unlock()};this._gestureFn=t;const e={passive:!0};globalThis.addEventListener("pointerdown",t,e),globalThis.addEventListener("keydown",t,e),globalThis.addEventListener("touchend",t,e)}_unbindGesture(){const t=this._gestureFn;t&&(this._gestureFn=null,typeof globalThis.removeEventListener=="function"&&(globalThis.removeEventListener("pointerdown",t),globalThis.removeEventListener("keydown",t),globalThis.removeEventListener("touchend",t)))}async unlock(){if(this._destroyed)return!1;const t=globalThis.AudioContext||globalThis.webkitAudioContext;if(!t)return!1;if(!this.ctx){try{this.ctx=new t({latencyHint:"interactive"})}catch{try{this.ctx=new t}catch{return this.ctx=null,!1}}this._build()}const e=this.ctx;if(e.state==="suspended"||e.state==="interrupted")try{await e.resume()}catch{}if(e.state!=="running")return!1;if(this._schedTimer||(this._schedTimer=setInterval(()=>this._tick(),25)),this._pendingMode){const n=this._pendingMode;this._pendingMode=null,this._applyMode(n)}return!0}dispose(){if(this._destroyed)return;this._destroyed=!0,this._schedTimer&&(clearInterval(this._schedTimer),this._schedTimer=0);for(const n of this._timers)clearTimeout(n);if(this._timers.clear(),this._song){try{this._song.teardown()}catch{}this._song=null}for(const n of this._fadingSongs)try{n.teardown()}catch{}this._fadingSongs.clear();const t=this._siren;if(this._siren=null,t){for(const n of t.nodes)try{n.stop&&n.stop()}catch{}for(const n of t.nodes)try{n.disconnect()}catch{}}for(const n of this._contSources)try{n.stop()}catch{}this._contSources.length=0;for(const n of this._contNodes)try{n.disconnect()}catch{}this._contNodes.length=0,this._unbindGesture();const e=this.ctx;if(this.ctx=null,this._master=null,this._comp=null,this._limiter=null,this._shaper=null,this._musicIn=null,this._muffle=null,this._pauseGain=null,this._duckGain=null,this._sfxIn=null,this._sfxRoom=null,this._bikeBus=null,this._bikeLP=null,this._ambBus=null,this._sirenBus=null,this._noiseBuf=null,e&&e.state!=="closed")try{const n=e.close();n&&typeof n.catch=="function"&&n.catch(()=>{})}catch{}}_build(){const t=this.ctx;this._master=t.createGain(),this._master.gain.value=this._muted?0:wl,this._comp=t.createDynamicsCompressor(),this._comp.threshold.value=-18,this._comp.knee.value=14,this._comp.ratio.value=3.5,this._comp.attack.value=.006,this._comp.release.value=.25,this._limiter=t.createDynamicsCompressor(),this._limiter.threshold.value=-5,this._limiter.knee.value=0,this._limiter.ratio.value=18,this._limiter.attack.value=.0015,this._limiter.release.value=.09;let e=this._limiter;if(typeof t.createWaveShaper=="function"){const o=new Float32Array(2048),l=.7;for(let c=0;c<2048;c++){const h=c/2047*2-1,u=Math.abs(h),f=u<=l?u:l+(1-l)*Math.tanh((u-l)/(1-l));o[c]=h<0?-f:f}this._shaper=t.createWaveShaper(),this._shaper.curve=o,this._shaper.oversample="2x",this._limiter.connect(this._shaper),e=this._shaper}this._master.connect(this._comp),this._comp.connect(this._limiter),e.connect(t.destination),this._musicIn=t.createGain(),this._musicIn.gain.value=this._musicVol,this._muffle=t.createBiquadFilter(),this._muffle.type="lowpass",this._muffle.frequency.value=19e3,this._muffle.Q.value=.4,this._pauseGain=t.createGain(),this._pauseGain.gain.value=1,this._duckGain=t.createGain(),this._duckGain.gain.value=1,this._musicIn.connect(this._muffle),this._muffle.connect(this._pauseGain),this._pauseGain.connect(this._duckGain),this._duckGain.connect(this._master),this._sfxIn=t.createGain(),this._sfxIn.gain.value=this._sfxVol,this._sfxIn.connect(this._master),this._sfxRoom=this._buildRoom(this._sfxIn),this._bikeBus=t.createGain(),this._bikeBus.gain.value=wl,this._bikeLP=t.createBiquadFilter(),this._bikeLP.type="lowpass",this._bikeLP.frequency.value=6e3,this._bikeLP.Q.value=.5,this._bikeBus.connect(this._bikeLP),this._bikeLP.connect(this._master),this._ambBus=t.createGain(),this._ambBus.gain.value=.62,this._ambBus.connect(this._master),this._sirenBus=t.createGain(),this._sirenBus.gain.value=1,this._sirenBus.connect(this._sfxIn);const n=Math.max(1024,Math.floor(t.sampleRate*2)),s=t.createBuffer(1,n,t.sampleRate),a=s.getChannelData(0);for(let r=0;r<n;r++)a[r]=Math.random()*2-1;this._noiseBuf=s,this._buildContinuous(),this._mode==="paused"&&this._setMuffle(!0)}_buildRoom(t){const e=this.ctx,n=e.createGain();n.gain.value=.6;const s=e.createBiquadFilter();s.type="highpass",s.frequency.value=160,s.Q.value=.5;const a=e.createGain();a.gain.value=.5,n.connect(s);const r=[n,s,a],o=[[.117,.52,2900],[.191,.44,2400]];for(let l=0;l<o.length;l++){const c=e.createDelay(.6);c.delayTime.value=o[l][0];const h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=o[l][2];const u=e.createGain();u.gain.value=o[l][1],s.connect(c),c.connect(h),h.connect(u),u.connect(c),h.connect(a),r.push(c,h,u)}return a.connect(t),{inp:n,out:a,nodes:r}}_loopNoise(){const t=this.ctx.createBufferSource();return t.buffer=this._noiseBuf,t.loop=!0,t.start(0),t.__pvStarted=!0,this._contSources.push(t),t}_gain(t){const e=this.ctx.createGain();return e.gain.value=t,this._contNodes.push(e),e}_filter(t,e,n){const s=this.ctx.createBiquadFilter();return s.type=t,s.frequency.value=e,s.Q.value=n,this._contNodes.push(s),s}_buildContinuous(){const t=this.ctx;this._tireFilter=this._filter("bandpass",1500,.8),this._tireG=this._gain(.006),this._loopNoise().connect(this._tireFilter),this._tireFilter.connect(this._tireG),this._tireG.connect(this._bikeBus),this._rumbleFilter=this._filter("lowpass",200,.7),this._rumbleG=this._gain(.01),this._loopNoise().connect(this._rumbleFilter),this._rumbleFilter.connect(this._rumbleG),this._rumbleG.connect(this._bikeBus),this._chainFilter=this._filter("bandpass",900,6),this._chainG=this._gain(.002),this._loopNoise().connect(this._chainFilter),this._chainFilter.connect(this._chainG),this._chainG.connect(this._bikeBus),this._chainOsc=t.createOscillator(),this._chainOsc.type="sawtooth",this._chainOsc.frequency.value=20;const e=this._filter("lowpass",1200,2);this._chainToneG=this._gain(.0015),this._chainOsc.connect(e),e.connect(this._chainToneG),this._chainToneG.connect(this._bikeBus),this._chainOsc.start(0),this._contSources.push(this._chainOsc),this._windFilter=this._filter("highpass",900,.5),this._windG=this._gain(.006),this._loopNoise().connect(this._windFilter),this._windFilter.connect(this._windG),this._windG.connect(this._bikeBus),this._boostFilter=this._filter("bandpass",900,.6),this._boostG=this._gain(0),this._loopNoise().connect(this._boostFilter),this._boostFilter.connect(this._boostG),this._boostG.connect(this._bikeBus),this._oceanG=this._gain(.058);const n=this._filter("lowpass",420,.6);this._loopNoise().connect(n),n.connect(this._oceanG),this._oceanG.connect(this._ambBus),this._foamG=this._gain(.013);const s=this._filter("bandpass",1300,1.4);this._loopNoise().connect(s),s.connect(this._foamG),this._foamG.connect(this._ambBus),this._surfLfo=t.createOscillator(),this._surfLfo.type="sine",this._surfLfo.frequency.value=.073;const a=this._gain(.031);this._surfLfo.connect(a),a.connect(this._oceanG.gain),this._surfLfo.start(0),this._contSources.push(this._surfLfo),this._foamLfo=t.createOscillator(),this._foamLfo.type="sine",this._foamLfo.frequency.value=.047;const r=this._gain(.008);this._foamLfo.connect(r),r.connect(this._foamG.gain),this._foamLfo.start(0),this._contSources.push(this._foamLfo),this._applySpeedParams(!0)}_later(t,e){const n=Math.max(0,t),s=setTimeout(()=>{this._timers.delete(s),this._destroyed||e()},n*1e3);return this._timers.add(s),s}setMusicVolume(t){this._musicVol=mi(typeof t=="number"?t:this._musicVol),this._musicIn&&this._rampGain(this._musicIn.gain,this._musicVol,.08)}setSfxVolume(t){this._sfxVol=mi(typeof t=="number"?t:this._sfxVol),this._sfxIn&&this._rampGain(this._sfxIn.gain,this._sfxVol,.08)}setMuted(t){this._muted=!!t,this._master&&this._rampGain(this._master.gain,this._muted?0:wl,.1)}duckMusic(t){if(!this.ctx||!this._duckGain)return;const e=mi(typeof t=="number"?t:0);if(e<=.001)return;const n=this.ctx.currentTime+.005,s=this._duckGain.gain;s.cancelScheduledValues(n),s.setValueAtTime(Math.max(1e-4,s.value),n),s.linearRampToValueAtTime(Math.max(.08,1-e*.78),n+.07),s.linearRampToValueAtTime(1,n+.07+.5+e*.55)}_rampGain(t,e,n){const s=this.ctx.currentTime;t.cancelScheduledValues(s),t.setValueAtTime(t.value,s),t.linearRampToValueAtTime(Math.max(0,e),s+Math.max(.01,n))}setIntensity(t){const e=mi(typeof t=="number"?t:0);Math.abs(e-this._intensity)<.001||(this._intensity=e,this._song&&this._song.applyIntensity(e))}setMode(t){if(Mv.has(t)){if(t===this._mode){this.ready&&t!==this._appliedMode&&this._applyMode(t);return}if(this._mode=t,!this.ready){this._pendingMode=t;return}this._applyMode(t)}}_applyMode(t){if(!(this._destroyed||!this.ctx)){if(t===this._appliedMode){t==="paused"&&this._setMuffle(!0);return}if(this._appliedMode=t,t==="paused"){this._setMuffle(!0);return}if(this._setMuffle(!1),t==="busted"){this._stopSong(.7),this._later(.12,()=>{this._destroyed||this.play("bust")});return}if(yv.has(t)){const e=this._song;if(e&&e.mode===t)return;this._switchSong(t)}}}_switchSong(t){this._song&&(this._fadingSongs.add(this._song),this._song.fadeOut(.8),this._song=null);const e=Hv[t];if(!e)return;const n=e(),s=n.startBar|0,a=new Av(this,n,s);this._song=a,a.fadeIn(.8)}_stopSong(t){this._song&&(this._fadingSongs.add(this._song),this._song.fadeOut(t),this._song=null)}_setMuffle(t){if(!this.ctx||!this._muffle)return;const e=this.ctx.currentTime;this._muffle.frequency.setTargetAtTime(t?480:19e3,e,.12),this._pauseGain.gain.setTargetAtTime(t?.55:1,e,.12)}setSpeed(t){if(!t||typeof t!="object")return;const e=typeof t.speedNorm=="number"?t.speedNorm:typeof t.speed=="number"?t.speed/28:this._tSpeedNorm;this._tSpeedNorm=mi(e),this._tBoost=typeof t.boost=="number"?mi(t.boost):t.boost?1:0,this._tAir=t.airborne?1:0,typeof t.surface=="string"&&t.surface!==this._surface&&(this._surface=t.surface,this._surfaceDirty=!0)}_applySpeedParams(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=this._sSpeedNorm,s=this._sBoost,a=this._sAir,r=this._surface,o=(f,d,p)=>{t?(f.cancelScheduledValues(e),f.setValueAtTime(d,e)):f.setTargetAtTime(d,e,.1)};let l=1500,c=.8,h=1,u=1;r==="sand"?(l=900,c=.5,h=.65,u=1.25):r==="wood"?(l=1100,c=2.4,h=.9,u=.85):r==="dirt"||r==="gravel"?(l=1900,c=.6,h=.85,u=1.4):r==="water"&&(l=700,c=.4,h=.5,u=.6),o(this._tireG.gain,(.004+n*.075*(1-a*.75))*h),o(this._tireFilter.frequency,l+n*1400),o(this._tireFilter.Q,c),o(this._rumbleG.gain,(.008+n*.085*(1-a*.9))*u),o(this._rumbleFilter.frequency,150+n*180),o(this._chainG.gain,.0025+n*.03),o(this._chainToneG.gain,.001+n*.022),o(this._chainOsc.frequency,11+n*86),o(this._chainFilter.frequency,620+n*900),o(this._windG.gain,.004+n*.05+a*.09+s*.015),o(this._windFilter.frequency,700+n*700+a*600),o(this._boostG.gain,s*.11),o(this._boostFilter.frequency,700+s*2400+n*800),o(this._bikeLP.frequency,700+n*5600+s*1800),o(this._bikeLP.Q,.5+n*.4),this._appliedSn=n,this._appliedBoost=s,this._surfaceDirty=!1}startSiren(){if(!this.ctx||this._siren||this._destroyed)return;const t=this.ctx,e=t.createGain();e.gain.value=1e-4;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=2800,n.Q.value=.9;const s=t.createOscillator();s.type="sawtooth",s.frequency.value=690;const a=t.createOscillator();a.type="sawtooth",a.frequency.value=697;const r=t.createOscillator();r.type="sine",r.frequency.value=.43;const o=t.createGain();o.gain.value=215,r.connect(o),o.connect(s.frequency),o.connect(a.frequency);const l=t.createOscillator();l.type="sine",l.frequency.value=6.1;const c=t.createGain();c.gain.value=9,l.connect(c),c.connect(s.frequency),c.connect(a.frequency),s.connect(n),a.connect(n),n.connect(e),e.connect(this._sirenBus);const h=t.currentTime;s.start(h),a.start(h),r.start(h),l.start(h),s.__pvStarted=!0,a.__pvStarted=!0,r.__pvStarted=!0,l.__pvStarted=!0,e.gain.setValueAtTime(1e-4,h),e.gain.linearRampToValueAtTime(Math.max(.001,this._sirenLevel*.4),h+.25),this._siren={g:e,nodes:[e,n,s,a,r,o,l,c]}}stopSiren(){const t=this._siren;if(!t||!this.ctx)return;this._siren=null;const e=this.ctx.currentTime;t.g.gain.cancelScheduledValues(e),t.g.gain.setValueAtTime(Math.max(1e-4,t.g.gain.value),e),t.g.gain.linearRampToValueAtTime(1e-4,e+.25);const n=[t.nodes[2],t.nodes[3],t.nodes[4],t.nodes[6]];this._finishMulti(n,t.nodes,e+.4,e)}setSirenLevel(t){const e=mi(typeof t=="number"?t:0);this._sirenLevel=e,this._siren&&this.ctx&&this._siren.g.gain.setTargetAtTime(Math.max(1e-4,e*.4),this.ctx.currentTime,.08)}play(t,e){if(!this.ctx||this.ctx.state!=="running"||this._destroyed)return!1;const n=wv[t];if(!n)return!1;const s=this.ctx.currentTime;if(t==="bust"){if(s-this._lastBust<.7)return!0;this._lastBust=s}else if(t==="bank"){if(s-this._lastBank<.6)return!0;this._lastBank=s}let a=1;return e&&typeof e=="object"&&typeof e.volume=="number"&&(a=mi(e.volume)),a<=.001||n(this,this.ctx.currentTime+.004,this._sfxIn,a),!0}update(t){const e=this.ctx;if(!e||e.state!=="running"||this._destroyed)return;this._tick();const n=typeof t=="number"&&t>0&&t<.25?t:.016;this._sSpeedNorm+=(this._tSpeedNorm-this._sSpeedNorm)*(1-Math.exp(-n*6.5)),this._sBoost+=(this._tBoost-this._sBoost)*(1-Math.exp(-n*11)),this._sAir+=(this._tAir-this._sAir)*(1-Math.exp(-n*5)),(this._surfaceDirty||Math.abs(this._sSpeedNorm-this._appliedSn)>.005||Math.abs(this._sBoost-this._appliedBoost)>.01)&&this._applySpeedParams(!1)}_tick(){const t=this.ctx;if(!t||t.state!=="running")return;const e=t.currentTime+.16,n=this._song;n&&n.scheduleUntil(e)}_can(){return this._voices<this._voiceCap}_finishMulti(t,e,n,s){const a=t.length;if(!a)return;const r=this;let o=a;const l=typeof s=="number"?s:this.ctx.currentTime;this._voices+=a;const c=function(){if(r._voices--,--o===0)for(let u=0;u<e.length;u++)try{e[u].disconnect()}catch{}},h=Math.max(n,this.ctx.currentTime+.002);for(let u=0;u<a;u++){const f=t[u];if(!f.__pvStarted){f.__pvStarted=!0;try{f.start(l)}catch{}}f.onended=c;try{f.stop(h)}catch{}}}_finish(t,e,n,s){this._finishMulti([t],e,n,s)}_noiseSrc(t,e){const n=this.ctx.createBufferSource();n.buffer=this._noiseBuf,n.loop=!0;const s=Math.max(.001,this._noiseBuf.duration-e-.02);return n.start(t,Math.random()*s,e),n.__pvStarted=!0,n}_noiseHit(t,e,n,s,a,r,o,l){if(!this._can())return;const c=this.ctx,h=this._noiseSrc(t,e);l&&l!==1&&(h.playbackRate.value=l);const u=c.createBiquadFilter();u.type=n,u.frequency.value=s,u.Q.value=a;const f=c.createGain();f.gain.setValueAtTime(1e-4,t),f.gain.linearRampToValueAtTime(Math.max(2e-4,r),t+Math.min(.003,e*.25)),f.gain.exponentialRampToValueAtTime(1e-4,t+e),h.connect(u),u.connect(f),f.connect(o),this._finish(h,[h,u,f],t+e+.02,t)}_adsr(t,e,n,s,a,r){const o=this.ctx.createGain(),l=o.gain,c=Math.max(.002,n),h=Math.max(.003,s),u=Math.max(0,a),f=Math.max(.01,r);return l.setValueAtTime(1e-4,t),l.linearRampToValueAtTime(e,t+c),l.linearRampToValueAtTime(Math.max(2e-4,e*.62),t+c+h),l.setValueAtTime(Math.max(2e-4,e*.62),t+c+h+u),l.exponentialRampToValueAtTime(1e-4,t+c+h+u+f),{g:o,end:t+c+h+u+f+.01}}_sendRoom(t,e,n){if(!this._sfxRoom||!(e>0))return;const s=this.ctx.createGain();s.gain.value=e,t.connect(s),s.connect(this._sfxRoom.inp),n.push(s)}_struck(t,e,n,s,a,r,o){if(!this._can())return;const l=this.ctx,c=l.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(Math.max(2e-4,r),t+.003),c.gain.exponentialRampToValueAtTime(1e-4,t+s),c.connect(a);const h=[c],u=[];for(let f=0;f<e.length;f++){const d=l.createOscillator();d.type="sine",d.frequency.value=e[f];const p=l.createGain();p.gain.value=n[f]===void 0?1:n[f],d.connect(p),p.connect(c),h.push(d,p),u.push(d)}o&&this._sendRoom(c,o,h),this._finishMulti(u,h,t+s+.03,t)}_kick(t,e,n,s){if(!this._can())return;const a=this.ctx,r=a.createOscillator();r.type="sine";const o=s||148;r.frequency.setValueAtTime(o,t),r.frequency.exponentialRampToValueAtTime(Math.max(36,o*.3),t+.08);const l=a.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(.7*e,t+.004),l.gain.exponentialRampToValueAtTime(1e-4,t+.4),r.connect(l),l.connect(n),this._finish(r,[r,l],t+.44,t),this._noiseHit(t,.008,"highpass",2800,.7,.14*e,n)}_snare(t,e,n){if(this._noiseHit(t,.155,"bandpass",1850,.9,.3*e,n),!this._can())return;const s=this.ctx,a=s.createOscillator();a.type="triangle",a.frequency.setValueAtTime(190,t),a.frequency.exponentialRampToValueAtTime(150,t+.07);const r=s.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.16*e,t+.003),r.gain.exponentialRampToValueAtTime(1e-4,t+.1),a.connect(r),r.connect(n),this._finish(a,[a,r],t+.13,t)}_clap(t,e,n){this._noiseHit(t,.05,"bandpass",1150,1.3,.22*e,n),this._noiseHit(t+.011,.05,"bandpass",1350,1.3,.2*e,n),this._noiseHit(t+.022,.18,"bandpass",1250,.9,.16*e,n)}_hat(t,e,n,s){this._noiseHit(t,s?.26:.048,"highpass",s?7200:8400,.7,(s?.1:.085)*e,n)}_shaker(t,e,n){this._noiseHit(t,.055,"bandpass",5900,1.7,.075*e,n),this._noiseHit(t+.013,.035,"bandpass",7400,2.2,.04*e,n)}_tamb(t,e,n){this._noiseHit(t,.09,"bandpass",8200,1.2,.055*e,n),this._noiseHit(t+.006,.14,"highpass",11e3,.6,.03*e,n)}_rim(t,e,n){if(this._noiseHit(t,.035,"bandpass",2500,3,.13*e,n),!this._can())return;const s=this.ctx,a=s.createOscillator();a.type="square",a.frequency.value=540;const r=s.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.05*e,t+.002),r.gain.exponentialRampToValueAtTime(1e-4,t+.04),a.connect(r),r.connect(n),this._finish(a,[a,r],t+.06,t)}_crash(t,e,n){this._noiseHit(t,1.5,"highpass",4600,.5,.16*e,n),this._noiseHit(t,.5,"bandpass",1100,.6,.07*e,n),this._struck(t,[317,486,613,1289],[.3,.22,.16,.1],1.3,n,.09*e,.18)}_tom(t,e,n,s){if(!this._can())return;const a=this.ctx,r=qe(s||Fe("A2")),o=a.createOscillator();o.type="sine",o.frequency.setValueAtTime(r*1.6,t),o.frequency.exponentialRampToValueAtTime(r,t+.06);const l=a.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(.3*e,t+.004),l.gain.exponentialRampToValueAtTime(1e-4,t+.28),o.connect(l),l.connect(n),this._finish(o,[o,l],t+.32,t),this._noiseHit(t,.02,"bandpass",1800,1.2,.05*e,n)}_conga(t,e,n,s){if(!this._can())return;const a=this.ctx,r=qe(s||Fe("D3")),o=a.createOscillator();o.type="sine",o.frequency.setValueAtTime(r*1.35,t),o.frequency.exponentialRampToValueAtTime(r,t+.04);const l=a.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(.24*e,t+.003),l.gain.exponentialRampToValueAtTime(1e-4,t+.17),o.connect(l),l.connect(n),this._finish(o,[o,l],t+.2,t),this._noiseHit(t,.012,"bandpass",2100,1.6,.045*e,n)}_woodblock(t,e,n,s){if(!this._can())return;const a=this.ctx,r=qe(s||Fe("A5")),o=a.createOscillator();o.type="sine",o.frequency.setValueAtTime(r*1.08,t),o.frequency.exponentialRampToValueAtTime(r,t+.012);const l=a.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(.12*e,t+.002),l.gain.exponentialRampToValueAtTime(1e-4,t+.075),o.connect(l),l.connect(n),this._finish(o,[o,l],t+.1,t),this._noiseHit(t,.012,"bandpass",3400,2.5,.05*e,n)}_bass(t,e,n,s,a,r){if(!this._can())return;const o=this.ctx,l=qe(e),c=Math.max(.07,n*s),h=mi((e-40)/26),u=o.createBiquadFilter();u.type="lowpass",u.frequency.value=650+h*1900+a*350,u.Q.value=1.2;const f=this.ctx.createGain(),d=.18*a;f.gain.setValueAtTime(1e-4,t),f.gain.linearRampToValueAtTime(d,t+.006),f.gain.exponentialRampToValueAtTime(Math.max(2e-4,d*.55),t+.12),f.gain.linearRampToValueAtTime(Math.max(2e-4,d*.5),t+.13+Math.max(.02,c*.55)),f.gain.exponentialRampToValueAtTime(1e-4,t+c+.07),u.connect(f),f.connect(r);const p=o.createOscillator();p.type="triangle",p.frequency.setValueAtTime(l*1.55,t),p.frequency.exponentialRampToValueAtTime(l,t+.032),p.connect(u);const _=o.createOscillator();_.type="sine",_.frequency.value=l,_.connect(u);const g=[p,_,u,f];this._noiseHit(t,.012,"bandpass",2500,1.2,.07*a,r),h>.28&&this._noiseHit(t,.02,"highpass",3200,.7,.035*a,r),this._finishMulti([p,_],g,t+c+.1,t)}_rhodes(t,e,n,s,a){if(!this._can())return;const r=this.ctx,o=r.createBiquadFilter();o.type="lowpass",o.frequency.value=3300,o.Q.value=.5;const l=this._adsr(t,.05*s,.014,.2,Math.max(.02,n-.24),.4);l.g.connect(o),o.connect(a);const c=[l.g,o],h=[];for(let u=0;u<e.length;u++){const f=qe(e[u]),d=r.createOscillator();d.type="sine",d.frequency.value=f,d.detune.value=u&1?3:-3;const p=r.createOscillator();p.type="sine",p.frequency.value=f*2;const _=r.createGain();_.gain.value=.14,d.connect(l.g),p.connect(_),_.connect(l.g),c.push(d,p,_),h.push(d,p)}this._finishMulti(h,c,l.end,t)}_pad(t,e,n,s,a){if(!this._can())return;const r=this.ctx,o=r.createBiquadFilter();o.type="lowpass",o.Q.value=.6,o.frequency.setValueAtTime(700,t),o.frequency.linearRampToValueAtTime(1500,t+n*.45),o.frequency.linearRampToValueAtTime(950,t+n);const l=this._adsr(t,.03*s,.4,.5,n*.5,.9);l.g.connect(o),o.connect(a);const c=[l.g,o],h=[];for(let u=0;u<e.length;u++){const f=qe(e[u]);for(let d=0;d<2;d++){const p=r.createOscillator();p.type="sawtooth",p.frequency.value=f,p.detune.value=d===0?-8:8,p.connect(l.g),c.push(p),h.push(p)}}this._finishMulti(h,c,l.end,t)}_guitar(t,e,n,s,a,r){if(!this._can())return;const o=this.ctx,l=o.createBiquadFilter();l.type="highpass",l.frequency.value=300;const c=o.createBiquadFilter();c.type="lowpass",c.frequency.value=2500,c.Q.value=.9;const h=this._adsr(t,.036*s,.003,.055,Math.max(.005,n-.08),.06);h.g.connect(l),l.connect(c),c.connect(a);const u=[h.g,l,c],f=[];for(let d=0;d<e.length;d++){const p=o.createOscillator();p.type="sawtooth",p.frequency.value=qe(e[d]),p.detune.value=d&1?5:-5,p.connect(h.g),u.push(p),f.push(p)}r&&this._noiseHit(t,.035,"bandpass",3300,1.5,.035*s,a),this._finishMulti(f,u,h.end,t)}_leadDream(t,e,n,s,a){if(!this._can())return;const r=this.ctx,o=qe(e),l=r.createBiquadFilter();l.type="lowpass",l.Q.value=.9,l.frequency.setValueAtTime(800,t),l.frequency.linearRampToValueAtTime(2600,t+.09),l.frequency.linearRampToValueAtTime(1300,t+Math.max(.2,n));const c=this._adsr(t,.095*s,.026,.18,Math.max(.03,n-.24),.55);c.g.connect(l),l.connect(a);const h=r.createOscillator();h.type="triangle",h.frequency.value=o;const u=r.createOscillator();u.type="sine",u.frequency.value=o*2;const f=r.createGain();f.gain.value=.2,h.connect(c.g),u.connect(f),f.connect(c.g),this._finishMulti([h,u],[h,u,f,c.g,l],c.end,t)}_leadSiren(t,e,n,s,a,r,o){if(!this._can())return;const l=this.ctx,c=qe(e),h=o?qe(o)*.99:c*.94,u=l.createBiquadFilter();u.type="lowpass",u.Q.value=3.2,u.frequency.setValueAtTime(900,t),u.frequency.linearRampToValueAtTime(4600,t+.055),u.frequency.exponentialRampToValueAtTime(1500,t+Math.max(.16,n*.9));const f=this._adsr(t,.078*s,.008,.12,Math.max(.03,n-.2),.24);f.g.connect(u),u.connect(a);const d=[],p=[f.g,u];for(let _=0;_<2;_++){const g=l.createOscillator();g.type="sawtooth",g.detune.value=_===0?-7:7,g.frequency.setValueAtTime(Math.max(30,h),t),g.frequency.exponentialRampToValueAtTime(Math.max(30,c),t+.04),r&&r.connect(g.frequency),g.connect(f.g),p.push(g),d.push(g)}this._finishMulti(d,p,f.end,t)}_bell(t,e,n,s,a){const r=qe(e);this._struck(t,[r,r*2.76,r*5.4],[1,.26,.09],n||1.2,a,.1*s,.22)}_arp(t,e,n,s,a){if(!this._can())return;const r=this.ctx,o=qe(e),l=r.createBiquadFilter();l.type="lowpass",l.Q.value=5,l.frequency.setValueAtTime(5200,t),l.frequency.exponentialRampToValueAtTime(1100,t+Math.max(.08,n));const c=this._adsr(t,.058*s,.004,.05,Math.max(.02,n-.06),.05);c.g.connect(l),l.connect(a);const h=r.createOscillator();h.type="square",h.frequency.value=o,h.connect(c.g),this._finishMulti([h],[h,c.g,l],c.end,t)}}function Ce(i,t,e,n,s,a,r,o,l){if(!i._can())return;const c=i.ctx,h=c.createOscillator();h.type=o||"sine",h.frequency.setValueAtTime(Math.max(20,e),t),n&&n!==e&&h.frequency.exponentialRampToValueAtTime(Math.max(20,n),t+s);const u=c.createGain();u.gain.setValueAtTime(1e-4,t),u.gain.linearRampToValueAtTime(Math.max(2e-4,a),t+Math.min(.01,s*.12)),u.gain.exponentialRampToValueAtTime(1e-4,t+s),h.connect(u),u.connect(r);const f=[h,u];l&&i._sendRoom(u,l,f),i._finishMulti([h],f,t+s+.02,t)}function xs(i,t,e,n,s,a,r,o,l,c){if(!i._can())return;const h=i.ctx,u=i._noiseSrc(t,e),f=h.createBiquadFilter();f.type=n,f.Q.value=r,f.frequency.setValueAtTime(Math.max(40,s),t),f.frequency.exponentialRampToValueAtTime(Math.max(40,a),t+e);const d=h.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.linearRampToValueAtTime(Math.max(2e-4,o),t+Math.min(.006,e*.2)),d.gain.exponentialRampToValueAtTime(1e-4,t+e),u.connect(f),f.connect(d),d.connect(l);const p=[u,f,d];c&&i._sendRoom(d,c,p),i._finishMulti([u],p,t+e+.02,t)}const wv={bell(i,t,e,n){i._struck(t,[2093,5640,8580],[1,.3,.1],.6,e,.16*n,.16),i._struck(t+.105,[2637,7110,9750],[1,.28,.09],.5,e,.13*n,.16)},kick(i,t,e,n){xs(i,t,.14,"bandpass",500,2200,1.1,.22*n,e),Ce(i,t+.005,180,70,.14,.2*n,e,"triangle"),i._noiseHit(t+.03,.07,"bandpass",1600,1.4,.12*n,e)},grab(i,t,e,n){Ce(i,t,420,980,.13,.14*n,e,"sine"),Ce(i,t,630,1470,.13,.05*n,e,"triangle"),i._noiseHit(t+.02,.09,"bandpass",2400,1.1,.07*n,e)},feathers(i,t,e,n){for(let a=0;a<6;a++){const r=a*.028+a%2*.01,o=(.075-a*.008)*n;i._noiseHit(t+r,.035,"bandpass",2800+a*700,2.4,o,e)}i._noiseHit(t,.26,"lowpass",700,.6,.07*n,e)},crash(i,t,e,n){i._noiseHit(t,.5,"lowpass",900,.7,.18*n,e),i._struck(t,[241,367,512,774,1187],[.34,.24,.18,.13,.08],.9,e,.1*n,.2),xs(i,t+.02,.3,"bandpass",1500,900,3.5,.09*n,e),Ce(i,t,120,55,.18,.22*n,e,"sine")},theft(i,t,e,n){xs(i,t,.3,"bandpass",400,2800,.8,.14*n,e,.1),Ce(i,t+.06,720,1080,.22,.1*n,e,"sawtooth"),Ce(i,t+.24,1080,820,.22,.09*n,e,"sawtooth"),i._struck(t+.1,[2350,3120,4700],[1,.5,.2],.4,e,.07*n,.15),Ce(i,t+.16,130,70,.2,.14*n,e,"triangle")},bust(i,t,e,n){const s=[Fe("Ab4"),Fe("G4"),Fe("Gb4"),Fe("F4")];for(let a=0;a<s.length;a++){const r=t+a*.21,o=a===3?.85:.2;Ce(i,r,qe(s[a])*.985,qe(s[a]),o,.14*n,e,"sawtooth",.22),Ce(i,r,qe(s[a])*.5,qe(s[a])*.5,o,.07*n,e,"square")}i._struck(t+.62,[174.6,207.7,261.6,329.6],[1,.7,.55,.35],1.4,e,.11*n,.2),i._struck(t+.02,[720,1130,1710],[1,.6,.3],.5,e,.09*n,.2),Ce(i,t,90,48,.3,.2*n,e,"sine"),i._noiseHit(t+.6,.09,"bandpass",1700,2.2,.13*n,e),Ce(i,t+.6,300,130,.16,.13*n,e,"triangle")},bank(i,t,e,n){xs(i,t,.09,"bandpass",900,2600,1.2,.05*n,e);const s=[Fe("F5"),Fe("A5"),Fe("C6"),Fe("F6")];for(let r=0;r<s.length;r++)i._struck(t+.1+r*.085,[qe(s[r]),qe(s[r])*2.76],[1,.28],r===3?1.3:.7,e,.085*n,.25);i._struck(t+.38,[3120,4180,5630,7400],[1,.6,.35,.2],.55,e,.07*n,.2);const a=[Fe("F2"),Fe("C3"),Fe("E3"),Fe("A3"),Fe("G4")];for(let r=0;r<a.length;r++)Ce(i,t+.44,qe(a[r]),qe(a[r]),1.5,.045*n,e,"triangle",.25);Ce(i,t+.44,87,87,1.6,.1*n,e,"sine"),i._noiseHit(t+.44,.5,"lowpass",700,.6,.04*n,e)},pickup(i,t,e,n){i._struck(t,[2637,3950,5260],[1,.4,.16],.32,e,.09*n,.12),i._struck(t+.075,[3520,5270,7040],[1,.36,.14],.45,e,.075*n,.12),Ce(i,t+.02,1760,1760,.2,.03*n,e,"sine")},boost(i,t,e,n){xs(i,t,.5,"bandpass",300,3400,.7,.19*n,e,.1),xs(i,t+.02,.45,"highpass",500,5200,.5,.1*n,e),Ce(i,t,110,330,.4,.1*n,e,"sawtooth"),Ce(i,t+.3,80,55,.25,.14*n,e,"sine")},ui(i,t,e,n){Ce(i,t,1180,880,.055,.075*n,e,"sine"),Ce(i,t,2360,1760,.04,.018*n,e,"triangle")},warn(i,t,e,n){Ce(i,t,760,760,.09,.13*n,e,"square"),Ce(i,t+.135,1010,1010,.1,.13*n,e,"square"),i._noiseHit(t,.02,"highpass",3e3,.7,.03*n,e)},tire(i,t,e,n){const s=i.ctx;if(i._can()){const a=s.createOscillator();a.type="sawtooth",a.frequency.setValueAtTime(920,t),a.frequency.linearRampToValueAtTime(840,t+.35);const r=s.createOscillator();r.type="sine",r.frequency.value=17;const o=s.createGain();o.gain.value=42,r.connect(o),o.connect(a.frequency);const l=s.createBiquadFilter();l.type="bandpass",l.frequency.value=1500,l.Q.value=2;const c=s.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(.055*n,t+.03),c.gain.exponentialRampToValueAtTime(1e-4,t+.4),a.connect(l),l.connect(c),c.connect(e),r.start(t),a.start(t),a.__pvStarted=!0,r.__pvStarted=!0,i._finishMulti([a,r],[a,r,o,l,c],t+.42,t)}xs(i,t,.4,"bandpass",2300,1500,5,.07*n,e)},splash(i,t,e,n){i._noiseHit(t,.5,"lowpass",1800,.8,.2*n,e,.7),i._noiseHit(t+.01,.3,"bandpass",900,.7,.12*n,e);for(let s=0;s<3;s++)Ce(i,t+.12+s*.07,1500-s*300,700-s*120,.09,.05*n,e,"sine");Ce(i,t,140,60,.22,.12*n,e,"sine")},horn(i,t,e,n){const s=i.ctx;if(!i._can())return;const a=s.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.1*n,t+.012),a.gain.setValueAtTime(.1*n,t+.26),a.gain.exponentialRampToValueAtTime(1e-4,t+.4);const r=s.createBiquadFilter();r.type="lowpass",r.frequency.value=2400,r.Q.value=1,r.connect(a),a.connect(e);const o=[392,494,784],l=[a,r],c=[];for(let h=0;h<o.length;h++){const u=s.createOscillator();u.type="square",u.frequency.value=o[h],u.detune.value=h===2?6:-4,u.connect(r),l.push(u),c.push(u)}i._finishMulti(c,l,t+.42,t)},swap(i,t,e,n){i._noiseHit(t,.03,"bandpass",3200,3,.1*n,e),i._noiseHit(t+.07,.035,"bandpass",2200,2.5,.09*n,e),Ce(i,t+.02,480,760,.1,.06*n,e,"triangle")},countdown(i,t,e,n){Ce(i,t,880,920,.12,.1*n,e,"sine"),Ce(i,t,1760,1840,.07,.02*n,e,"sine")},success(i,t,e,n){const s=[Fe("C5"),Fe("E5"),Fe("G5"),Fe("C6")];for(let a=0;a<s.length;a++)i._struck(t+a*.075,[qe(s[a]),qe(s[a])*2.76],[1,.25],.7,e,.085*n,.2);Ce(i,t+.24,262,262,.9,.06*n,e,"triangle",.2)},fail(i,t,e,n){Ce(i,t,330,300,.18,.11*n,e,"sawtooth"),Ce(i,t+.19,262,196,.32,.11*n,e,"sawtooth"),Ce(i,t+.19,98,82,.34,.08*n,e,"sine")},sirenTest(i,t,e,n){const s=i.ctx;if(!i._can())return;const a=s.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.07*n,t+.12),a.gain.setValueAtTime(.07*n,t+.85),a.gain.exponentialRampToValueAtTime(1e-4,t+1.15);const r=s.createBiquadFilter();r.type="lowpass",r.frequency.value=2600,r.Q.value=.8;const o=s.createOscillator();o.type="sawtooth",o.frequency.value=700;const l=s.createOscillator();l.type="sine",l.frequency.value=.95;const c=s.createGain();c.gain.value=260,l.connect(c),c.connect(o.frequency),o.connect(r),r.connect(a),a.connect(e),o.start(t),l.start(t),o.__pvStarted=!0,l.__pvStarted=!0;const h=[o,l,c,r,a];i._sendRoom(a,.12,h),i._finishMulti([o,l],h,t+1.2,t)}},r0=["drums","bass","chords","guitar","lead","pad","perc","arp"],Ev={drums:0,bass:0,chords:-.12,guitar:.3,lead:.05,pad:-.05,perc:.24,arp:-.3},Tv={drums:1,bass:1,chords:1,guitar:.9,lead:1,pad:.9,perc:1,arp:.9};class Av{constructor(t,e,n){this.engine=t,this.def=e,this.mode=e.mode,this.bpm=e.bpm,this.stepDur=60/e.bpm/4,this.step=Math.max(0,n|0)*16,this.nextTime=t.ctx.currentTime+.08,this.scheduling=!0,this.dead=!1,this._nodes=[],this._sources=[],this.layers={},this.vibGain=null,this._build(),this.applyIntensity(t._intensity)}_build(){const t=this.engine.ctx;this.gain=t.createGain(),this.gain.gain.value=1e-4,this.gain.connect(this.engine._musicIn),this._nodes.push(this.gain),this.room=this.engine._buildRoom(this.gain);for(let r=0;r<this.room.nodes.length;r++)this._nodes.push(this.room.nodes[r]);for(let r=0;r<r0.length;r++){const o=r0[r],l=t.createGain(),c=this.def.levels&&this.def.levels[o]!==void 0?this.def.levels[o]:Tv[o];l.gain.value=c;let h=l;if(typeof t.createStereoPanner=="function"){const u=t.createStereoPanner();u.pan.value=Ev[o],l.connect(u),u.connect(this.gain),h=u,this._nodes.push(u)}else l.connect(this.gain);if(this._nodes.push(l),this.layers[o]={gain:l,out:h,level:c},o!=="bass"&&o!=="arp"){const u=t.createGain(),f=o==="lead"?.24:o==="pad"?.2:o==="guitar"?.13:o==="drums"?.1:.16;u.gain.value=f,h.connect(u),u.connect(this.room.inp),this._nodes.push(u)}}this._delay=t.createDelay(1),this._delay.delayTime.value=Math.min(.72,60/this.bpm*.75);const e=t.createGain();e.gain.value=.3;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=2600,this._delay.connect(n),n.connect(e),e.connect(this._delay);const s=t.createGain();s.gain.value=.55,n.connect(s),s.connect(this.gain);const a=t.createGain();if(a.gain.value=.3,this.layers.lead.out.connect(a),a.connect(this._delay),this._nodes.push(this._delay,e,n,s,a),this.def.vibrato){const r=t.createOscillator();r.type="sine",r.frequency.value=this.def.vibratoRate||5.6,this.vibGain=t.createGain(),this.vibGain.gain.value=this.def.vibrato,r.connect(this.vibGain),r.start(t.currentTime),this._sources.push(r),this._nodes.push(r,this.vibGain)}if(this.def.tremolo){const r=t.createOscillator();r.type="sine",r.frequency.value=this.def.tremolo;const o=t.createGain();o.gain.value=this.def.tremDepth||.05,r.connect(o),o.connect(this.layers.chords.gain.gain),r.start(t.currentTime),this._sources.push(r),this._nodes.push(r,o)}}setLevel(t,e){const n=this.layers[t];if(!n)return;const s=vv(e,0,1.4);Math.abs(n.level-s)<.004||(n.level=s,n.gain.gain.setTargetAtTime(s,this.engine.ctx.currentTime,.07))}applyIntensity(t){const e=this.def.intensity;if(!e)return;const n=mi(t);for(const s in e){const a=e[s];this.setLevel(s,a[0]+(a[1]-a[0])*n)}}fadeIn(t){if(this.dead||!this.gain)return;const n=this.engine.ctx.currentTime,s=this.gain.gain;s.cancelScheduledValues(n),s.setValueAtTime(1e-4,n),s.linearRampToValueAtTime(1,n+Math.max(.05,t))}fadeOut(t){if(this.dead||!this.gain)return;this.scheduling=!1,this.engine._fadingSongs.add(this);const n=this.engine.ctx.currentTime,s=this.gain.gain;s.cancelScheduledValues(n),s.setValueAtTime(Math.max(1e-4,s.value),n),s.linearRampToValueAtTime(1e-4,n+Math.max(.05,t)),this.engine._later(t+.15,()=>this.teardown())}teardown(){if(this.dead)return;this.dead=!0,this.scheduling=!1,this.engine&&this.engine._fadingSongs&&this.engine._fadingSongs.delete(this);const t=this.engine.ctx,e=t?t.currentTime:0;for(let n=0;n<this._sources.length;n++)try{this._sources[n].stop(e+.01)}catch{}this._sources.length=0;for(let n=0;n<this._nodes.length;n++)try{this._nodes[n].disconnect()}catch{}this._nodes.length=0,this.layers={},this.room=null,this.gain=null}scheduleUntil(t){if(!this.scheduling||this.dead)return;const e=this.engine.ctx;if(!e||e.state!=="running")return;const n=e.currentTime;if(this.nextTime<n-.05){const a=Math.ceil((n-this.nextTime)/this.stepDur);this.step+=a,this.nextTime+=a*this.stepDur}let s=0;for(;this.scheduling&&this.nextTime<t&&s<256;)this.def.step(this,Math.floor(this.step/16),this.step&15,this.nextTime),this.nextTime+=this.stepDur,this.step++,s++}}const Rv=In("x.......x......."),Cv=In("x.......x...x..."),o0=In("....o.......o..."),l0=In("o.o.o.o.o.o.o.o.");function Pv(){const i={Fmaj9:{rh:de("F3","A3","C4","E4","G4"),pad:de("F2","C3","A3","E4")},Dm9:{rh:de("D3","F3","A3","C4","E4"),pad:de("D2","A2","F3","C4")},Bbmaj7:{rh:de("Bb2","D3","F3","A3"),pad:de("Bb1","F2","D3","A3")},C13sus4:{rh:de("C3","F3","G3","Bb3","D4"),pad:de("C2","G2","F3","Bb3")},Gm9:{rh:de("G3","Bb3","D4","F4","A4"),pad:de("G2","D3","Bb3","F4")},C13:{rh:de("C3","E3","G3","Bb3","D4"),pad:de("C2","G2","E3","Bb3")},Bbmaj9:{rh:de("Bb2","D3","F3","A3","C4"),pad:de("Bb1","F2","D3","A3")},Am7:{rh:de("A2","C3","E3","G3"),pad:de("A1","E2","C3","G3")}},t=["Fmaj9","Dm9","Bbmaj7","C13sus4","Fmaj9","Dm9","Gm9","C13","Bbmaj9","Am7","Dm9","C13sus4","Bbmaj7","Am7","Gm9","C13sus4"],e=t.map(r=>i[r]),n={Fmaj9:Lt([[0,"F2",.85,6],[8,"A2",.6,3],[12,"C3",.55,3]]),Dm9:Lt([[0,"D2",.85,6],[8,"F2",.6,3],[12,"A2",.55,3]]),Bbmaj7:Lt([[0,"Bb2",.85,6],[8,"D3",.58,3],[12,"F2",.52,3]]),C13sus4:Lt([[0,"C2",.85,6],[8,"G2",.6,3],[12,"Bb2",.52,3]]),Gm9:Lt([[0,"G2",.85,6],[8,"Bb2",.6,3],[12,"D3",.52,3]]),C13:Lt([[0,"C2",.85,6],[8,"G2",.6,3],[12,"E2",.52,3]]),Bbmaj9:Lt([[0,"Bb2",.85,6],[8,"F2",.6,3],[12,"D2",.52,3]]),Am7:Lt([[0,"A2",.85,6],[8,"E2",.6,3],[12,"C3",.52,3]])},s=t.map(r=>n[r]),a=[Lt([[0,"C5",.7,6],[6,"A4",.55,3],[10,"G4",.45,2],[13,"A4",.5,2]]),Lt([[0,"D5",.68,4],[4,"F5",.6,3],[8,"E5",.58,4],[13,"C5",.45,2]]),Lt([[0,"Bb4",.66,4],[4,"D5",.6,4],[8,"F5",.62,6],[14,"A4",.42,2]]),Lt([[0,"G5",.66,4],[4,"F5",.58,4],[8,"E5",.6,6],[14,"D5",.45,2]]),Lt([[0,"F5",.68,6],[7,"A5",.56,3],[11,"G5",.5,2],[13,"F5",.46,2]]),Lt([[0,"E5",.64,4],[4,"D5",.56,4],[8,"C5",.58,6],[14,"A4",.42,2]]),Lt([[0,"Bb4",.62,4],[4,"D5",.56,4],[8,"F5",.58,4],[12,"A4",.5,4]]),Lt([[0,"G4",.6,4],[4,"Bb4",.52,4],[8,"D5",.56,4],[12,"E5",.5,4]]),Lt([[0,"F5",.7,8],[8,"D5",.56,4],[12,"C5",.5,4]]),Lt([[0,"E5",.66,6],[6,"C5",.5,4],[10,"A4",.48,4],[14,"G4",.4,2]]),Lt([[0,"F5",.68,4],[4,"A5",.62,6],[10,"G5",.46,2],[12,"F5",.44,2],[14,"E5",.42,2]]),Lt([[0,"D5",.62,4],[4,"F5",.56,4],[8,"E5",.54,8]]),Lt([[0,"D5",.64,4],[4,"F5",.58,4],[8,"A5",.6,4],[12,"F5",.46,4]]),Lt([[0,"E5",.6,4],[4,"G5",.56,4],[8,"A5",.6,8]]),Lt([[0,"Bb5",.58,4],[4,"A5",.54,4],[8,"G5",.52,4],[12,"F5",.48,4]]),Lt([[0,"E5",.56,8],[8,"D5",.5,8]])];return{mode:"title",bpm:92,startBar:0,tremolo:4.8,tremDepth:.035,levels:{drums:.85,bass:.95,chords:.9,guitar:0,lead:1,pad:.9,perc:.75,arp:0},step(r,o,l,c){const h=r.engine,u=r.stepDur,f=r.layers,d=o&15,p=e[d];l===0&&h._pad(c,p.pad,u*15.5,.5,f.pad.out),l===0?h._rhodes(c,p.rh,u*6,.5,f.chords.out):l===6?h._rhodes(c,p.rh,u*3.5,.34,f.chords.out):l===10?h._rhodes(c,p.rh,u*4,.3,f.chords.out):l===14&&h._rhodes(c,p.rh,u*2,.24,f.chords.out);const _=s[d];for(let m=0;m<_.length;m++){const v=_[m];v[0]===l&&h._bass(c,v[1],v[3],u,v[2]*.92,f.bass.out)}if(d>=4){const m=d>=12?Cv:Rv;m[l]&&h._kick(c,m[l]*.4,f.drums.out,118),o0[l]&&h._rim(c,o0[l]*.3,f.drums.out),l0[l]&&h._hat(c,l0[l]*.24,f.drums.out,!1)}(l&1)===0&&h._shaker(c,(l&3)===0?.32:.18,f.perc.out);const g=a[d];for(let m=0;m<g.length;m++){const v=g[m];v[0]===l&&h._leadDream(c,v[1],v[3]*u,v[2],f.lead.out)}d>=8&&(l===0||l===8)&&h._bell(c,p.rh[p.rh.length-1]+12,u*6,.15,f.lead.out),d===0&&l===0&&o>0&&h._crash(c,.16,f.drums.out)}}}const Lv=In("x......x..x....."),Dv=In("x..x...x..x....."),c0=In("....x.......x...");In("o.o.o.o.o.o.o.o.");const Iv=In("..xo..xo..xo..xo"),Fv=In("..Xo..Xo..Xo..Xo"),Nv=In("...........o..o.");function Uv(){const i={Am9:{rh:de("A3","C4","E4","G4","B4"),pad:de("A2","E3","C4","G4"),gtr:de("C4","E4","G4","B4")},Dm9:{rh:de("D3","F3","A3","C4","E4"),pad:de("D2","A2","F3","C4"),gtr:de("F3","A3","C4","E4")},Fmaj9:{rh:de("F3","A3","C4","E4","G4"),pad:de("F2","C3","A3","E4"),gtr:de("A3","C4","E4","G4")},E7s9:{rh:de("E3","G#3","B3","D4","G4"),pad:de("E2","B2","D3","G3"),gtr:de("G#3","B3","D4","G4")},Bbmaj9:{rh:de("Bb2","D3","F3","A3","C4"),pad:de("Bb1","F2","D3","A3"),gtr:de("D3","F3","A3","C4")}},t=[i.Am9,i.Dm9,i.Fmaj9,i.E7s9,i.Am9,i.Dm9,i.Bbmaj9,i.E7s9],e=[Lt([[0,"A2",1,2],[2,"A2",.5,1],[3,"A2",.4,1],[5,"C3",.9,1],[6,"A2",.6,1],[8,"G2",.85,1],[10,"A2",.9,1],[11,"B2",.65,1],[13,"C3",.85,1],[14,"B2",.55,1],[15,"G2",.45,1]]),Lt([[0,"D2",1,2],[2,"D3",.8,1],[3,"D2",.45,1],[5,"F3",.9,1],[6,"D2",.6,1],[8,"C3",.85,1],[10,"A2",.9,1],[11,"D2",.55,1],[13,"F3",.85,1],[14,"E3",.55,1],[15,"D2",.45,1]]),Lt([[0,"F2",1,2],[2,"F2",.5,1],[3,"A2",.5,1],[5,"C3",.9,1],[6,"F2",.6,1],[8,"E3",.85,1],[10,"C3",.9,1],[11,"A2",.65,1],[13,"F3",.85,1],[14,"E3",.55,1],[15,"C3",.45,1]]),Lt([[0,"E2",1,2],[2,"E2",.5,1],[3,"G#2",.6,1],[5,"B2",.9,1],[6,"D3",.75,1],[8,"E2",.85,1],[10,"B2",.9,1],[11,"D3",.7,1],[13,"G#2",.85,1],[14,"B2",.55,1],[15,"E3",.5,1]]),Lt([[0,"A2",1,2],[2,"C3",.7,1],[4,"E3",.85,1],[6,"A2",.55,1],[7,"G2",.4,1],[8,"A2",.85,1],[10,"C3",.8,1],[12,"B2",.65,1],[14,"A2",.6,1],[15,"G2",.45,1]]),Lt([[0,"D2",1,2],[2,"F2",.7,1],[4,"A2",.85,1],[6,"D3",.6,1],[8,"C3",.85,1],[10,"A2",.8,1],[12,"F2",.7,1],[14,"E2",.55,1],[15,"D2",.5,1]]),Lt([[0,"Bb2",1,2],[2,"Bb2",.55,1],[3,"D3",.6,1],[5,"F3",.9,1],[6,"D3",.65,1],[8,"Bb2",.85,1],[10,"A2",.85,1],[11,"F2",.65,1],[13,"D3",.85,1],[14,"C3",.55,1],[15,"Bb2",.5,1]]),Lt([[0,"E2",1,2],[2,"G#2",.6,1],[3,"B2",.65,1],[5,"D3",.85,1],[6,"B2",.6,1],[8,"E2",.85,1],[10,"G#2",.8,1],[12,"B2",.85,1],[13,"D3",.7,1],[14,"C3",.55,1],[15,"B2",.5,1]])],n=[Lt([[0,"A2",.9,9],[10,"E3",.55,5]]),Lt([[0,"D2",.9,9],[10,"A2",.55,5]]),Lt([[0,"F2",.9,9],[10,"C3",.55,5]]),Lt([[0,"E2",.9,9],[10,"B2",.55,5]]),Lt([[0,"A2",.9,9],[10,"C3",.55,5]]),Lt([[0,"D2",.9,9],[10,"F2",.55,5]]),Lt([[0,"Bb2",.9,9],[10,"F2",.55,5]]),Lt([[0,"E2",.9,9],[10,"D3",.55,5]])],s=[Lt([[0,"E5",.8,2],[3,"G5",.6,1],[4,"A5",.85,6],[10,"G5",.55,2],[12,"E5",.6,2],[14,"D5",.5,2]]),Lt([[0,"E5",.75,4],[4,"D5",.6,4],[8,"C5",.55,2],[10,"D5",.55,2],[12,"E5",.7,3]]),Lt([[0,"F5",.75,2],[3,"A5",.6,1],[4,"C6",.8,6],[10,"A5",.55,2],[12,"G5",.55,2],[14,"F5",.5,2]]),Lt([[0,"E5",.75,4],[4,"G#5",.65,4],[8,"B5",.75,4],[12,"D6",.6,2],[14,"B5",.5,2]]),Lt([[0,"G5",.75,2],[3,"A5",.6,1],[4,"C6",.8,6],[10,"B5",.55,2],[12,"A5",.6,2],[14,"G5",.5,2]]),Lt([[0,"E5",.72,4],[4,"D5",.58,4],[8,"C5",.55,2],[10,"D5",.55,2],[12,"E5",.7,3]]),Lt([[0,"F5",.7,2],[3,"A5",.58,1],[4,"C6",.75,4],[8,"D6",.65,4],[12,"C6",.55,2],[14,"A5",.5,2]]),Lt([[0,"B5",.72,4],[4,"G#5",.62,4],[8,"E5",.7,4],[12,"D5",.5,2],[14,"B4",.45,2]]),Lt([[0,"C6",.75,3],[3,"D6",.6,1],[4,"E6",.8,6],[10,"C6",.55,2],[12,"A5",.55,2],[14,"G5",.5,2]]),Lt([[0,"A5",.75,4],[4,"G5",.6,4],[8,"F5",.6,2],[10,"G5",.55,2],[12,"A5",.7,3]]),Lt([[0,"C6",.75,4],[4,"A5",.6,4],[8,"F5",.55,2],[10,"A5",.55,2],[12,"C6",.65,3]]),Lt([[0,"B5",.75,4],[4,"D6",.6,4],[8,"C6",.6,2],[10,"B5",.55,2],[12,"G#5",.65,3]]),Lt([[0,"A5",.72,4],[4,"C6",.62,4],[8,"B5",.6,2],[10,"A5",.55,2],[12,"G5",.6,3]]),Lt([[0,"E5",.7,2],[3,"G5",.55,1],[4,"A5",.72,4],[8,"C6",.6,4],[12,"A5",.5,2],[14,"G5",.45,2]]),Lt([[0,"F5",.7,4],[4,"A5",.62,4],[8,"D6",.65,4],[12,"C6",.55,2],[14,"A5",.5,2]]),Lt([[0,"G#5",.7,4],[4,"B5",.65,4],[8,"D6",.6,3],[12,"B5",.55,2],[14,"E5",.45,2]])],a=Fe("B2"),r=Fe("A2");return{mode:"cruise",bpm:104,startBar:8,tremolo:5.1,tremDepth:.04,levels:{drums:1,bass:1,chords:.95,guitar:.85,lead:.95,pad:.85,perc:1,arp:0},step(o,l,c,h){const u=o.engine,f=o.stepDur,d=o.layers,p=l&7,_=t[p],g=l%64;let m;g<8?m=0:g<24?m=1:g<32?m=2:g<40?m=3:g<56?m=4:m=5;const v=m===3,w=m===5&&g>=60;c===0&&u._pad(h,_.pad,f*15.6,v?.75:.5,d.pad.out),c===0?u._rhodes(h,_.rh,f*(v?9:4),v?.55:.5,d.chords.out):c===6?u._rhodes(h,_.rh,f*2.5,.3,d.chords.out):c===10?u._rhodes(h,_.rh,f*3,v?.42:.3,d.chords.out):c===14&&u._rhodes(h,_.rh,f*2,.24,d.chords.out);const M=v?n[p]:e[p];for(let T=0;T<M.length;T++){const A=M[T];A[0]===c&&u._bass(h,A[1],A[3],f,A[2]*(m===0?.72:.95),d.bass.out)}if(m===2&&p===7&&(c===7||c===15)&&u._bass(h,a,1,f,.5,d.bass.out),m!==0&&!w){const T=v?Nv:m===2?Fv:Iv;T[c]&&u._guitar(h,_.gtr,.07,T[c]*.75,d.guitar.out,c===3||c===7||c===11||c===15)}if(v)c===0&&(l-32&1)===0&&u._leadDream(h,_.rh[_.rh.length-1]+12,f*12,.4,d.lead.out);else if(m===1||m===2||m===4||m===5&&!w){const T=m===4?l+8&15:l&15,A=s[T];for(let x=0;x<A.length;x++){const b=A[x];b[0]===c&&u._leadDream(h,b[1],b[3]*f,b[2],d.lead.out)}m===4&&l>=48&&(c===0||c===8)&&u._bell(h,_.rh[_.rh.length-1]+12,f*5,.12,d.lead.out)}if(m===0)(c===0||c===8)&&u._kick(h,.16,d.drums.out,116),(c===4||c===12)&&u._rim(h,.22,d.drums.out);else if(v)(c===0||c===8)&&u._kick(h,.2,d.drums.out,108),(c===4||c===12)&&u._rim(h,.34,d.drums.out);else if(w)(c===0||c===8)&&u._kick(h,.2,d.drums.out,116),c===12&&u._rim(h,.3,d.drums.out);else{const T=m===2?Dv:Lv;T[c]&&u._kick(h,T[c]*.5,d.drums.out,142),c0[c]&&u._snare(h,c0[c]*.55,d.drums.out),(c&1)===0&&u._hat(h,((c&3)===0?.42:.6)*.5,d.drums.out,!1),c===14&&(l&3)===3&&u._hat(h,.25,d.drums.out,!0),p===3&&c===15&&u._rim(h,.45,d.drums.out),(g===22||g===23)&&c>=12&&u._tom(h,.3,d.drums.out,r)}(c&1)===0&&u._shaker(h,((c&3)===0?.46:.28)*(v?.75:1),d.perc.out),m===4&&(c===2||c===6||c===10||c===14)&&u._tamb(h,.4,d.perc.out),m===2&&(c===7||c===11)&&u._woodblock(h,.32,d.perc.out),c===0&&(g===8||g===24||g===40||g===56)&&u._crash(h,.24,d.drums.out)}}}const kv=In("x...x...x...x..."),Bv=In("x...x...x...x..x"),Ov=In("....x.......x..."),zv=In(".......o.......o");function Zr(i){const t=[0,1,2,3,4,3,2,1,0,1,2,3,4,3,2,1],e=new Array(16);for(let n=0;n<16;n++)e[n]=i[t[n]]+(n>=8?12:0);return e}function Gv(){const i={Fm9:{arp:de("F#3","A3","C#4","E4","G#4"),pad:de("F#2","C#3","A3","E4")},Dmaj9:{arp:de("D3","F#3","A3","C#4","E4"),pad:de("D2","A2","F#3","C#4")},Aadd9:{arp:de("A3","C#4","E4","B4","C#5"),pad:de("A2","E3","C#4","B3")},E69:{arp:de("E3","G#3","B3","C#4","F#4"),pad:de("E2","B2","G#3","C#4")}},t=[i.Fm9,i.Dmaj9,i.Aadd9,i.E69],e=[Zr(i.Fm9.arp),Zr(i.Dmaj9.arp),Zr(i.Aadd9.arp),Zr(i.E69.arp)],n=[Lt([[0,"F#2",1,2],[1,"F#2",.7,1],[3,"F#2",.85,1],[5,"C#3",.75,1],[7,"F#2",.85,1],[9,"F#2",.7,1],[11,"A2",.8,1],[13,"F#2",.85,1],[14,"C#3",.6,1],[15,"F#2",.5,1]]),Lt([[0,"D2",1,2],[1,"D2",.7,1],[3,"D2",.85,1],[5,"A2",.75,1],[7,"D2",.85,1],[9,"D2",.7,1],[11,"F#2",.8,1],[13,"D2",.85,1],[14,"A2",.6,1],[15,"D2",.5,1]]),Lt([[0,"A2",1,2],[1,"A2",.7,1],[3,"A2",.85,1],[5,"E3",.75,1],[7,"A2",.85,1],[9,"A2",.7,1],[11,"C#3",.8,1],[13,"A2",.85,1],[14,"E3",.6,1],[15,"A2",.5,1]]),Lt([[0,"E2",1,2],[1,"E2",.7,1],[3,"E2",.85,1],[5,"B2",.75,1],[7,"E2",.85,1],[9,"E2",.7,1],[11,"G#2",.8,1],[13,"E2",.85,1],[14,"B2",.6,1],[15,"E2",.5,1]]),Lt([[0,"F#2",1,2],[1,"F#2",.7,1],[3,"F#2",.85,1],[5,"C#3",.75,1],[7,"F#2",.85,1],[9,"A2",.7,1],[11,"C#3",.8,1],[13,"E3",.75,1],[14,"C#3",.6,1],[15,"A2",.5,1]]),Lt([[0,"D2",1,2],[1,"D2",.7,1],[3,"D2",.85,1],[5,"A2",.75,1],[7,"D2",.85,1],[9,"F#2",.7,1],[11,"A2",.8,1],[13,"D3",.75,1],[14,"A2",.6,1],[15,"F#2",.5,1]]),Lt([[0,"A2",1,2],[1,"A2",.7,1],[3,"A2",.85,1],[5,"E3",.75,1],[7,"A2",.85,1],[9,"C#3",.7,1],[11,"E3",.8,1],[13,"A2",.8,1],[14,"B2",.6,1],[15,"C#3",.55,1]]),Lt([[0,"E2",1,2],[1,"E2",.7,1],[3,"E2",.85,1],[5,"B2",.75,1],[7,"E2",.85,1],[9,"G#2",.7,1],[11,"B2",.8,1],[13,"D3",.8,1],[14,"B2",.6,1],[15,"G#2",.55,1]])],s=[Lt([[0,"F#5",.85,6],[6,"A5",.66,3],[9,"G#5",.6,2],[11,"F#5",.6,2],[13,"E5",.7,3]]),Lt([[0,"D5",.8,4],[4,"F#5",.68,4],[8,"E5",.6,2],[10,"D5",.6,2],[12,"C#5",.7,4]]),Lt([[0,"E5",.8,6],[6,"C#5",.6,2],[8,"E5",.62,2],[10,"F#5",.7,4],[14,"A5",.6,2]]),Lt([[0,"G#5",.8,4],[4,"E5",.65,4],[8,"C#5",.6,4],[12,"B4",.55,2],[13,"C#5",.55,2],[14,"D5",.6,2],[15,"E5",.62,2]]),Lt([[0,"C#6",.78,4],[4,"A5",.6,2],[6,"F#5",.58,2],[8,"A5",.68,4],[12,"C#6",.7,4]]),Lt([[0,"D6",.78,4],[4,"C#6",.62,2],[6,"A5",.58,2],[8,"F#5",.66,4],[12,"A5",.62,4]]),Lt([[0,"B5",.75,4],[4,"A5",.6,2],[6,"F#5",.58,2],[8,"E5",.65,4],[12,"C#5",.6,4]]),Lt([[0,"E5",.66,2],[2,"F#5",.62,2],[4,"G#5",.64,2],[6,"A5",.68,2],[8,"B5",.72,4],[12,"C#6",.7,4]])],a=Fe("C#6"),r=Fe("F#2");return{mode:"chase",bpm:124,startBar:0,vibrato:8,vibratoRate:6.4,levels:{drums:1,bass:1,chords:0,guitar:0,lead:.85,pad:.85,perc:.9,arp:.8},intensity:{arp:[.32,1],lead:[.3,1.15],perc:[.5,1.05],pad:[.7,1]},step(o,l,c,h){const u=o.engine,f=o.stepDur,d=o.layers,p=l&3,_=t[p],g=l%32;let m;g<4?m=0:g<16?m=1:g<20?m=2:g<24?m=3:m=4;const v=m===2,w=m===3;c===0&&u._pad(h,_.pad,f*15.7,.55,d.pad.out),v?(c&3)===0&&u._arp(h,_.arp[(c>>2)%_.arp.length]+12,f*2,.5,d.arp.out):u._arp(h,e[p][c],f*.85,(c&3)===0?.9:.58,d.arp.out);const M=n[l&7];for(let T=0;T<M.length;T++){const A=M[T];A[0]===c&&u._bass(h,A[1],A[3],f,A[2]*.92,d.bass.out)}if(v)c===0&&u._kick(h,.24,d.drums.out,120);else{const T=w||m===4?Bv:kv;if(T[c]&&u._kick(h,T[c]*.62,d.drums.out,152),Ov[c]&&(u._snare(h,.58,d.drums.out),m!==0&&u._clap(h,.48,d.drums.out)),zv[c]&&m!==0&&u._snare(h,.13,d.drums.out),(c&1)===0&&(c===2||c===6||c===10||c===14?u._hat(h,.26,d.drums.out,!0):u._hat(h,(c&3)===0?.26:.16,d.drums.out,!1)),w&&((c&1)===0||g>=22)){const A=Math.min(.55,.18+(g-20)*.09+c/16*.12);u._snare(h,A,d.drums.out)}m!==0&&(c===0||c===8)&&u._tamb(h,.38,d.perc.out),m===4&&(c===7||c===11||c===15)&&u._woodblock(h,.26,d.perc.out,a),m===4&&c===0&&(l&1)===1&&u._conga(h,.4,d.perc.out,r)}if(c===0&&(g===4||g===16||g===24)&&u._crash(h,.28,d.drums.out),v)c===0&&(l&3)===0&&(u._leadSiren(h,_.arp[4]+12,f*14,.5,d.lead.out,o.vibGain,o._lastLead),o._lastLead=_.arp[4]+12);else if(w)c===0&&(u._leadSiren(h,_.arp[4]+12,f*14,.45,d.lead.out,o.vibGain,o._lastLead),o._lastLead=_.arp[4]+12);else{const T=s[l&7];for(let A=0;A<T.length;A++){const x=T[A];x[0]===c&&(u._leadSiren(h,x[1],x[3]*f,x[2],d.lead.out,o.vibGain,o._lastLead),o._lastLead=x[1])}}}}}const Hv={title:Pv,cruise:Uv,chase:Gv};function Vv(){return new Sv}const fn=(i,t,e)=>i<t?t:i>e?e:i,Se=(i,t=0)=>typeof i=="number"&&Number.isFinite(i)?i:t;function pi(i){return"$"+Math.max(0,Math.round(Se(i,0))).toLocaleString("en-US")}function El(i){const t=Math.max(0,Math.floor(Se(i,0))),e=Math.floor(t/60),n=t%60;return`${e}:${String(n).padStart(2,"0")}`}function Wv(i,t="#FF6B5A"){return typeof i=="string"&&i.trim()?i:typeof i=="number"&&Number.isFinite(i)?"#"+(i>>>0).toString(16).padStart(6,"0").slice(-6):t}const Xv={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Tl=i=>String(i??"").replace(/[&<>"']/g,t=>Xv[t]);function qv(){try{return(navigator.maxTouchPoints||0)>0||window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window}catch{return!1}}const ve=(i,t="i")=>`<svg class="${t}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#${i}"></use></svg>`,Yv=`
<defs>
  <!-- icons: 24x24 cartoon strokes -->
  <symbol id="i-play" viewBox="0 0 24 24"><path d="M8 4.8 19 12 8 19.2Z" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-pause" viewBox="0 0 24 24"><path d="M7 4.5h3.4v15H7zM13.6 4.5H17v15h-3.4z" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.4v3M12 18.6v3M2.4 12h3M18.6 12h3M5.2 5.2l2.1 2.1M16.7 16.7l2.1 2.1M18.8 5.2l-2.1 2.1M7.3 16.7l-2.1 2.1"/></symbol>
  <symbol id="i-dpad" viewBox="0 0 24 24"><path d="M12 3.4v17.2M3.4 12h17.2"/><path d="M9.2 6.2 12 3.4l2.8 2.8M9.2 17.8 12 20.6l2.8-2.8M6.2 9.2 3.4 12l2.8 2.8M17.8 9.2 20.6 12l-2.8 2.8"/></symbol>
  <symbol id="i-sliders" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="12" r="2.2" fill="currentColor" stroke="none"/><circle cx="7.5" cy="17" r="2.2" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-exit" viewBox="0 0 24 24"><path d="M14 4.5H6.5v15H14"/><path d="M11.5 12h9M17.5 8.5 21 12l-3.5 3.5"/></symbol>
  <symbol id="i-restart" viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20.6 3.4v4.8h-4.8"/></symbol>
  <symbol id="i-back" viewBox="0 0 24 24"><path d="M20 12H4.4M10 5.6 3.6 12l6.4 6.4"/></symbol>
  <symbol id="i-bolt" viewBox="0 0 24 24"><path d="M13.6 2.6 5.4 13.4h5.2l-1 8 8.2-10.8h-5.2z" fill="currentColor"/></symbol>
  <symbol id="i-kick" viewBox="0 0 24 24"><path d="M4 17.4c0-1.6.7-2.7 2-3.4l4.6-2.4V7.9c0-1.5 1-2.4 2.3-2.4 1.2 0 2.2.8 2.2 2.2v2l5.1.9c1.7.3 2.7 1.4 2.7 3v3.8c0 1.4-1 2.4-2.5 2.4H6.3C4.9 19.8 4 18.9 4 17.4Z"/><path d="M10.6 11.6v8.4"/></symbol>
  <symbol id="i-grab" viewBox="0 0 24 24"><path d="M8 12.6V6.4c0-1.1.7-1.9 1.6-1.9s1.6.8 1.6 1.9v5.1"/><path d="M11.2 11.4V4.9c0-1.1.7-1.9 1.6-1.9s1.6.8 1.6 1.9v6.2"/><path d="M14.4 11.2V6c0-1.1.7-1.9 1.6-1.9s1.6.8 1.6 1.9v7.4"/><path d="M17.6 13.3v-2.1c0-1.1.7-1.9 1.6-1.9s1.5.9 1.5 2v3.9c0 2.1-.9 3.6-2.4 4.4-1.3.7-2.7 1-4.3 1-2.5 0-4.4-.8-5.8-2.5l-3.4-4.1c-.7-.9-.5-2 .4-2.6.8-.5 1.8-.3 2.5.5l1.2 1.4"/></symbol>
  <symbol id="i-brake" viewBox="0 0 24 24"><path d="M6.6 10.4V8.6c0-1 .6-1.8 1.5-1.8s1.5.8 1.5 1.8v1.6"/><path d="M9.6 9.4V5.2c0-1 .6-1.8 1.5-1.8s1.5.8 1.5 1.8v4.4"/><path d="M12.6 9.2V6.4c0-1 .6-1.8 1.5-1.8s1.5.8 1.5 1.8v3"/><path d="M15.6 11.2V7.6c0-1 .6-1.8 1.5-1.8s1.5.8 1.5 1.8v3.6c0 2.4-.5 4.2-1.8 5.6-1.4 1.6-3.4 2.3-6.1 2.3H8.8c-2.2 0-3.8-1.2-4.4-3.2L3.2 12c-.3-1 .2-1.9 1.2-2.2.9-.2 1.7.3 2.1 1.2l.7 1.5"/></symbol>
  <symbol id="i-swap" viewBox="0 0 24 24"><path d="M4 8.2h13.4M14 4.6l3.6 3.6-3.6 3.6"/><path d="M20 15.8H6.6M10 12.2l-3.6 3.6L10 19.4"/></symbol>
  <symbol id="i-coin" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.2"/><path d="M14.6 8.6c-.6-.7-1.5-1-2.6-1-1.6 0-2.7.8-2.7 2s1.1 1.8 2.7 2.1c1.6.3 2.7.8 2.7 2.1s-1.2 2-2.7 2c-1.1 0-2-.4-2.6-1.1M12 5.6v12.8"/></symbol>
  <symbol id="i-feather" viewBox="0 0 24 24"><path d="M19.8 4.2C13.4 4.4 8.2 7.4 6.2 12.4c-.5 1.3-.7 3-.4 4.5l2.4-.1C9.9 16.4 13.5 14 16 11"/><path d="M5.4 19.4c.6-3.1 2-6 4.3-8.5"/><path d="m9.3 12.6 4.4.3M11.7 9.9l4 .4"/></symbol>
  <symbol id="i-flame" viewBox="0 0 24 24"><path d="M12 2.6c.6 3 2.2 4.2 3.7 5.9 1.5 1.7 2.5 3.3 2.5 5.4A6.2 6.2 0 0 1 12 20.1a6.2 6.2 0 0 1-6.2-6.2c0-2.5 1.3-4.1 2.8-5.4.6.9 1.2 1.4 2 1.7-.2-2.9.3-5.4 1.4-7.6Z" fill="currentColor"/></symbol>
  <symbol id="i-bike" viewBox="0 0 24 24"><circle cx="5.6" cy="16.4" r="3.5"/><circle cx="18.4" cy="16.4" r="3.5"/><path d="M5.6 16.4 9 8.6h4.6l4.8 7.8M9 8.6l3.4 7.8H5.6M13.6 8.6l-1.2-2.2h2.4M12 6.4h3.2"/></symbol>
  <symbol id="i-perch" viewBox="0 0 24 24"><path d="M3.6 11 12 4l8.4 7"/><path d="M5.6 9.8v9.9h12.8V9.8"/><path d="M10 19.7v-5.2h4v5.2"/></symbol>
  <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.2"/><path d="M12 7.4V12l3.2 2"/></symbol>
  <symbol id="i-camera" viewBox="0 0 24 24"><path d="M3.4 8.6h3.2l1.6-2.4h6.6l1.6 2.4h3.2v9.8H3.4z"/><circle cx="12" cy="13" r="3.2"/></symbol>
  <symbol id="i-bell" viewBox="0 0 24 24"><path d="M6.2 16.4V11a5.8 5.8 0 0 1 11.6 0v5.4l1.6 2H4.6z"/><path d="M10 20.4a2.4 2.4 0 0 0 4 0"/><path d="M12 3.2V5"/></symbol>
  <symbol id="i-sack" viewBox="0 0 24 24"><path d="M9.4 5.4 8 3.2h8l-1.4 2.2"/><path d="M9.4 5.4C5.8 7 3.4 10.2 3.4 14c0 4 3 6.8 8.6 6.8s8.6-2.8 8.6-6.8c0-3.8-2.4-7-6-8.6"/><path d="M14.6 12.4c-.5-.7-1.3-1-2.4-1-1.4 0-2.4.7-2.4 1.7s1 1.5 2.4 1.8c1.4.3 2.4.7 2.4 1.8s-1.1 1.7-2.4 1.7c-1.1 0-1.9-.4-2.4-1M12 9.8v8.4"/></symbol>
  <symbol id="i-star" viewBox="0 0 24 24"><path d="m12 2.4 2.3 7.3 7.3 2.3-7.3 2.3L12 21.6l-2.3-7.3L2.4 12l7.3-2.3z" fill="currentColor"/></symbol>
  <symbol id="i-warn" viewBox="0 0 24 24"><path d="M12 3.6 21.4 20H2.6z"/><path d="M12 9.4v4.8"/><circle cx="12" cy="17.2" r=".9" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="m4.4 12.6 4.8 4.8L19.6 7"/></symbol>
  <symbol id="i-x" viewBox="0 0 24 24"><path d="m5.6 5.6 12.8 12.8M18.4 5.6 5.6 18.4"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M3.6 12h16.8M14.8 5.6 21.2 12l-6.4 6.4"/></symbol>

  <!-- wordmark: Bungee, outlined by hand, hard navy offset -->
  <symbol id="logo-word" viewBox="0 0 660 330">
    <g font-family="Bungee, 'Arial Black', Impact, sans-serif" font-weight="400"
       letter-spacing="1" transform="translate(9,11)" fill="#14233D">
      <text x="6" y="140" font-size="118" textLength="628" lengthAdjust="spacingAndGlyphs">鹈鹕</text>
      <text x="30" y="306" font-size="150" textLength="470" lengthAdjust="spacingAndGlyphs">VICE</text>
    </g>
    <g font-family="Bungee, 'Arial Black', Impact, sans-serif" font-weight="400"
       letter-spacing="1" stroke="#14233D" stroke-width="9" paint-order="stroke" stroke-linejoin="round">
      <text x="6" y="140" font-size="118" textLength="628" lengthAdjust="spacingAndGlyphs" fill="#FF4F9A">鹈鹕</text>
      <text x="30" y="306" font-size="150" textLength="470" lengthAdjust="spacingAndGlyphs" fill="#2ED8C8">VICE</text>
    </g>
    <path d="m640 18 7 21 21 7-21 7-7 21-7-21-21-7 21-7z" fill="#FFCB6B" stroke="#14233D" stroke-width="4" stroke-linejoin="round"/>
  </symbol>

  <!-- hero: pelican on a stolen bike -->
  <symbol id="pv-pelican-bike" viewBox="0 0 420 320">
    <g stroke="#14233D" stroke-linejoin="round" stroke-linecap="round">
      <!-- rear wheel -->
      <circle cx="108" cy="250" r="53" fill="#FFF3DC" stroke-width="9"/>
      <path d="M108 197v106M55 250h106M71 213l74 74M145 213l-74 74" stroke-width="3.4" opacity=".65"/>
      <circle cx="108" cy="250" r="8" fill="#FF6B5A" stroke-width="5"/>
      <!-- front wheel -->
      <circle cx="308" cy="250" r="53" fill="#FFF3DC" stroke-width="9"/>
      <path d="M308 197v106M255 250h106M271 213l74 74M345 213l-74 74" stroke-width="3.4" opacity=".65"/>
      <circle cx="308" cy="250" r="8" fill="#FFCB6B" stroke-width="5"/>
      <!-- frame -->
      <path d="M108 250 168 152h96l44 58M308 250l-44-40M168 152l-28 66M236 250h72M236 250 196 172"
            fill="none" stroke="#14233D" stroke-width="16"/>
      <path d="M108 250 168 152h96l44 58M308 250l-44-40M168 152l-28 66M236 250h72M236 250 196 172"
            fill="none" stroke="#2ED8C8" stroke-width="8"/>
      <circle cx="236" cy="250" r="15" fill="#FFCB6B" stroke-width="6"/>
      <!-- seat + bars -->
      <path d="M158 147h34" stroke-width="9"/>
      <path d="M164 140c8-10 26-10 34 0-8 6-26 6-34 0Z" fill="#FF4F9A" stroke-width="5"/>
      <path d="M292 152v-22M278 128h30" fill="none" stroke-width="9"/>
      <path d="M278 128h30" fill="none" stroke="#FF6B5A" stroke-width="7"/>
      <!-- pedals -->
      <path d="M236 250 212 272M236 250 258 230" stroke-width="7"/>
      <path d="M204 270h20M250 226h20" stroke-width="7"/>
      <g fill="none" stroke-width="4" opacity=".9">
        <path d="M108 250 236 250M108 250 168 152"/>
        <path d="M236 250c20 2 40 2 72 0"/>
      </g>
      <!-- pelican -->
      <path d="M176 160c-14-38 8-80 46-84 42-5 66 26 62 62-3 30-22 50-48 54-18 3-44-1-60-32Z"
            fill="#FFF3DC" stroke-width="8"/>
      <!-- tail feathers -->
      <path d="M176 158c-16-2-28-12-32-24 12 2 26 8 34 16M178 170c-14 4-28 0-36-10 12-1 26 2 36 8"
            fill="#2ED8C8" stroke-width="6"/>
      <!-- neck + head -->
      <path d="M214 96c4-22 24-34 44-28 18 5 26 22 20 38-5 14-20 22-36 18-16-3-30-14-28-28Z"
            fill="#FFF3DC" stroke-width="8"/>
      <!-- upper mandible -->
      <path d="M272 78c32-4 66 4 84 18 5 4 6 9 1 12-24 10-58 8-82-2Z"
            fill="#FFCB6B" stroke-width="7"/>
      <path d="M352 96c5 3 8 8 6 12" fill="none" stroke-width="6"/>
      <!-- pouch -->
      <path d="M270 96c22 10 54 12 78 4-4 24-26 40-52 36-18-3-28-18-26-40Z"
            fill="#FF6B5A" stroke-width="7"/>
      <!-- eye + brow -->
      <circle cx="262" cy="72" r="6.4" fill="#14233D" stroke="none"/>
      <circle cx="264" cy="70" r="2" fill="#FFF3DC" stroke="none"/>
      <path d="M252 62c8-6 18-6 24 0" fill="none" stroke-width="5"/>
      <!-- cap -->
      <path d="M226 52c10-14 40-18 56-6 6 5 8 11 6 16-22 4-42 2-56-4Z"
            fill="#FF4F9A" stroke-width="6"/>
      <path d="M220 58c16 8 42 10 66 4" fill="none" stroke-width="6"/>
      <!-- aviators + chain -->
      <path d="M248 68h12m-6 0c0 4 8 4 12 0" fill="none" stroke-width="4"/>
      <path d="M208 128c16 16 44 22 66 14" fill="none" stroke="#FFCB6B" stroke-width="5" stroke-dasharray="1 8"/>
      <circle cx="232" cy="150" r="5" fill="#FFCB6B" stroke-width="3"/>
      <!-- wing on the bars -->
      <path d="M210 116c30-8 56 6 76 28l14 18c-22 8-50 0-68-14-14-11-24-22-22-32Z"
            fill="#9BE8C4" stroke-width="7"/>
      <path d="M268 138c8 4 16 10 22 18M254 132c7 4 13 9 18 16" fill="none" stroke-width="4"/>
      <!-- legs -->
      <path d="M210 164c-8 18-8 38 0 54 6 12 10 24 8 32" fill="none" stroke="#14233D" stroke-width="17"/>
      <path d="M210 164c-8 18-8 38 0 54 6 12 10 24 8 32" fill="none" stroke="#FFF3DC" stroke-width="9"/>
      <path d="M198 250c10-2 22 0 28 6-8 8-22 8-30 2Z" fill="#FFCB6B" stroke-width="5"/>
      <path d="M232 172c8 16 6 32-2 44" fill="none" stroke="#14233D" stroke-width="15"/>
      <path d="M232 172c8 16 6 32-2 44" fill="none" stroke="#F3D3A2" stroke-width="8"/>
      <!-- kickstand flourish -->
      <path d="M168 266c14 8 34 10 52 4" fill="none" stroke="#14233D" stroke-width="4" opacity=".4"/>
    </g>
  </symbol>

  <!-- mugshot: pelican patrol booking photo -->
  <symbol id="pv-mugshot" viewBox="0 0 240 300">
    <g stroke="#14233D" stroke-linejoin="round" stroke-linecap="round">
      <g stroke="#FFF3DC" stroke-width="1.6" opacity=".28">
        <path d="M0 44h240M0 84h240M0 124h240M0 164h240M0 204h240M0 244h240"/>
      </g>
      <g fill="#FFF3DC" opacity=".5" font-family="'Space Grotesk', sans-serif" font-size="11" font-weight="700">
        <text x="8" y="40">6'2"</text><text x="8" y="80">5'8"</text><text x="8" y="120">5'2"</text>
        <text x="8" y="160">4'8"</text><text x="8" y="200">4'2"</text><text x="8" y="240">3'8"</text>
      </g>
      <!-- shoulders -->
      <path d="M26 300c0-52 38-84 94-84s94 32 94 84Z" fill="#2ED8C8" stroke-width="7"/>
      <path d="M118 216v84" stroke-width="2.5" opacity=".5"/>
      <!-- neck + head -->
      <path d="M136 214c-4-24 2-40 18-44" fill="none" stroke="#FFF3DC" stroke-width="30"/>
      <path d="M136 214c-4-24 2-40 18-44" fill="none" stroke="#14233D" stroke-width="4" opacity=".25"/>
      <ellipse cx="120" cy="128" rx="56" ry="58" fill="#FFF3DC" stroke-width="8"/>
      <!-- beak -->
      <path d="M150 118c36-2 72 8 84 22 4 5 2 10-4 11-28 6-62 2-82-8Z"
            fill="#FFCB6B" stroke-width="7"/>
      <path d="M166 128c30 8 54 12 72 10" fill="none" stroke="#14233D" stroke-width="2.5" opacity=".35"/>
      <path d="M152 134c20 18 48 24 74 18-4 22-26 34-50 28-16-4-26-18-24-46Z"
            fill="#FF6B5A" stroke-width="7"/>
      <!-- eye: aviators -->
      <path d="M78 106h28c8 0 12 5 12 12v4c0 8-5 13-13 13h-4c-9 0-14-6-14-13v-5c0-6-2-9-9-11Z"
            fill="#14233D" stroke-width="4"/>
      <path d="M120 116h16" fill="none" stroke-width="5"/>
      <path d="M64 104c-6 4-10 10-10 18" fill="none" stroke-width="5"/>
      <path d="M84 116c4 5 12 5 16 0" fill="none" stroke="#2ED8C8" stroke-width="3"/>
      <!-- brow -->
      <path d="M72 94c14-6 28-4 38 3" fill="none" stroke-width="7"/>
      <!-- cap -->
      <path d="M62 76c8-24 44-36 76-22 14 6 22 16 24 26-32 8-72 6-100-4Z"
            fill="#FF4F9A" stroke-width="7"/>
      <path d="M54 80c34 12 78 14 108 4" fill="none" stroke-width="7"/>
      <circle cx="122" cy="58" r="6" fill="#FFCB6B" stroke-width="4"/>
      <!-- collar + chain -->
      <path d="M78 226c12 10 26 16 42 16s30-6 42-16" fill="none" stroke="#FFF3DC" stroke-width="10"/>
      <path d="M76 236c14 12 30 18 44 18s32-6 44-18" fill="none" stroke="#FFCB6B" stroke-width="5" stroke-dasharray="1 8"/>
      <!-- booking placard -->
      <rect x="30" y="258" width="180" height="34" rx="2" fill="#FFF3DC" stroke-width="6"/>
      <path d="M42 266h156M42 284h156" stroke-width="1.5" opacity=".35"/>
      <path d="M86 261v28" stroke-width="1.5" opacity=".35"/>
      <path d="M154 261v28" stroke-width="1.5" opacity=".35"/>
      <text x="70" y="281" text-anchor="middle" font-family="'Space Grotesk', sans-serif" font-size="15" font-weight="700" stroke="none" fill="#14233D">大嘴·维加</text>
      <text x="176" y="281" text-anchor="middle" font-family="'Space Grotesk', sans-serif" font-size="15" font-weight="700" stroke="none" fill="#FF4F9A">0867</text>
    </g>
  </symbol>

  <!-- title background silhouettes -->
  <symbol id="bg-skyline" viewBox="0 0 1440 220" preserveAspectRatio="none">
    <g fill="#14233D" opacity=".92">
      <path d="M0 220V150h44v-26h34v96Zm92 0V120h30v-30h26v130Zm70 0V158h56v-20h30v82Zm100 0V96h34v-24h30v24h22v124Zm100 0V130h48v-18h36v108Zm98 0V110h26v-26h40v26h18v110Zm100 0V154h62v-16h26v82Zm104 0V88h30v-26h36v26h24v132Zm104 0V140h58v-24h30v104Zm104 0V116h34v-28h26v132Zm76 0V150h60v-18h30v88Zm110 0V102h30v-26h30v26h20v118Zm96 0V132h44v-20h36v108Zm100 0V160h58v-14h28v74Z"/>
      <path d="M232 70v-24M498 46V22M906 60V36M1232 50V24" stroke="#14233D" stroke-width="4"/>
      <circle cx="232" cy="42" r="4" fill="#FF4F9A" stroke="none"/>
      <circle cx="906" cy="32" r="4" fill="#FFCB6B" stroke="none"/>
      <circle cx="1232" cy="20" r="4" fill="#2ED8C8" stroke="none"/>
    </g>
  </symbol>

  <symbol id="bg-waves" viewBox="0 0 1440 260" preserveAspectRatio="none">
    <path d="M0 42c80-18 160-18 240 0s160 18 240 0 160-18 240 0 160 18 240 0 160-18 240 0 160 18 240 0v218H0Z" fill="#2ED8C8"/>
    <path d="M0 42c80-18 160-18 240 0s160 18 240 0 160-18 240 0 160 18 240 0 160-18 240 0 160 18 240 0" fill="none" stroke="#14233D" stroke-width="5"/>
    <path d="M0 104c80-16 160-16 240 0s160 16 240 0 160-16 240 0 160 16 240 0 160-16 240 0 160 16 240 0v156H0Z" fill="#9BE8C4" opacity=".55"/>
    <path d="M0 104c80-16 160-16 240 0s160 16 240 0 160-16 240 0 160 16 240 0 160-16 240 0 160 16 240 0" fill="none" stroke="#FFF3DC" stroke-width="4" opacity=".8"/>
    <path d="M0 170c80-14 160-14 240 0s160 14 240 0 160-14 240 0 160 14 240 0 160-14 240 0 160 14 240 0v90H0Z" fill="#2ED8C8" opacity=".5"/>
    <g stroke="#FFF3DC" stroke-width="4" opacity=".85">
      <path d="M120 208h56M300 226h40M620 202h64M880 232h44M1180 210h58"/>
    </g>
  </symbol>

  <symbol id="bg-palms" viewBox="0 0 700 420" preserveAspectRatio="xMidYMax meet">
    <g fill="#14233D">
      <path d="M120 420c8-70 24-128 48-178l18 4c-22 52-32 112-34 174Z"/>
      <path d="M168 242c-30-30-64-40-96-36 22 20 44 34 70 44Zm2 12c-22 26-30 56-26 84 20-22 32-48 38-74Zm14-12c26-34 58-50 92-50-20 24-44 42-70 56Zm-10-18c-8-38 2-72 24-98 2 30 0 62-8 92Zm22 22c34-14 68-10 98 10-28 10-56 12-82 8Z"/>
      <path d="M470 420c10-64 26-116 50-160l18 4c-24 48-36 102-38 156Z"/>
      <path d="M520 260c-28-30-60-44-92-44 20 22 42 38 68 50Zm2 12c-18 28-24 58-18 86 18-24 28-50 32-76Zm16-12c28-30 60-42 92-38-22 20-46 34-72 44Zm-12-18c-4-38 8-70 32-92-2 30-8 60-16 88Zm22 24c36-10 70-2 98 20-30 6-58 6-84 0Z"/>
      <path d="M40 420c6-42 18-76 34-104l14 4c-16 30-26 64-30 100Z"/>
      <path d="M82 312c-20-20-42-28-62-26 14 16 30 26 48 32Zm2 10c-12 18-16 38-12 56 12-16 18-34 20-50Zm12-10c18-20 40-28 60-24-14 14-30 22-48 28Z"/>
    </g>
  </symbol>

  <!-- stickers -->
  <symbol id="stk-star" viewBox="0 0 100 100">
    <path d="m50 8 11 29 30 2-24 19 8 30-25-17-25 17 8-30L9 39l30-2z" fill="#FFCB6B" stroke="#14233D" stroke-width="5" stroke-linejoin="round"/>
  </symbol>
</defs>`,Zv=["冷静","留意","升温","烫手","焦香","爆表"],h0=["“骑得可疑地熟练。”——12 号巡逻鹈鹕","“嫌犯声称自行车是‘借’的。并不是。”","“以悠闲的 42 公里时速逃离现场。”","“翅膀举起来了，笔录没写。”","“没有鹈鹕受伤。有几只被踹了。”","“这片海滩会记住今天。”","“他没戴头盔。他戴的是魅力。”"],u0=["重大自行车盗窃","危险骑鹈鹕","未经许可借用","无证飞行","海岸魅力超标"];function $v(){return`
<div class="pv" data-screen="boot">
  <svg class="pv-defs" aria-hidden="true" focusable="false">${Yv}</svg>

  <!-- ============================================================ HUD -->
  <div class="hud" data-hud-root aria-label="骑行状态">
    <div class="hud__corner hud__corner--tl">
      <div class="haul panel">
        <div class="haul__head">
          <span class="tag"><span class="tag__dot"></span>赃款</span>
          <span class="combo" data-combo>${ve("i-feather")}<b data-hud="combo">&times;1</b></span>
        </div>
        <div class="haul__value" data-hud="haul">$0</div>
        <div class="haul__combo-bar" data-combo-bar><i data-hud="comboBar"></i></div>
        <div class="haul__rows">
          <span class="haul__row"><span>已存</span><b data-hud="banked">$0</b></span>
        </div>
        <div class="haul__foot">
          <span class="haul__stat">${ve("i-feather")}<b data-hud="feathers">0</b><span>/</span><span data-hud="feathersTotal">12</span></span>
          <span class="haul__stat">${ve("i-bike")}<b data-hud="thefts">0</b></span>
        </div>
      </div>
    </div>

    <div class="hud__corner hud__corner--tc">
      <div class="objective panel" data-objective>
        <span class="objective__k">下一步</span>
        <span class="objective__label" data-hud="objective">出发</span>
        <span class="objective__dist" data-hud="objectiveDist"></span>
        <span class="objective__perch" data-perch>${ve("i-perch")}<span data-hud="safehouseDist">栖木</span></span>
      </div>
    </div>

    <div class="hud__corner hud__corner--tr">
      <div class="hud__tools">
        <button class="iconbtn iconbtn--paper" type="button" data-cb="pause" aria-label="暂停游戏">
          ${ve("i-pause")}
        </button>
        <button class="iconbtn iconbtn--paper touch-only" type="button" data-act="camera" aria-label="切换视角">
          ${ve("i-camera")}
        </button>
        <button class="iconbtn iconbtn--paper touch-only" type="button" data-act="bell" aria-label="按铃">
          ${ve("i-bell")}
        </button>
      </div>
      <div class="heat panel" data-heat-panel>
        <div class="heat__head"><span>通缉</span><b class="heat__word" data-hud="heatWord">冷静</b></div>
        <div class="heat__pips" data-heat-pips>
          <i class="pip">${ve("i-flame")}</i>
          <i class="pip">${ve("i-flame")}</i>
          <i class="pip">${ve("i-flame")}</i>
          <i class="pip">${ve("i-flame")}</i>
          <i class="pip">${ve("i-flame")}</i>
        </div>
        <div class="heat__best"><span>纪录</span><b data-hud="best">$0</b></div>
      </div>
    </div>

    <div class="hud__corner hud__corner--bl">
      <div class="dash panel">
        <div class="dash__top">
          <span class="dash__dot" data-hud="bikeColor"></span>
          <span class="dash__bike"><span>座驾</span><b data-hud="bikeName">海滨轰炸机</b></span>
          <span class="dash__speed"><b data-hud="speed">0</b><span>KM/H</span></span>
        </div>
        <div class="boost">
          <div class="boost__head"><span>涡轮</span><b data-hud="boostPct">100%</b></div>
          <div class="boost__segs" data-boost-segs>
            <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
          </div>
        </div>
        <div class="dash__foot">
          <span>${ve("i-feather")}<b data-hud="feathers">0</b>/<span data-hud="feathersTotal">12</span></span>
          <span>${ve("i-clock")}<b data-hud="time">0:00</b></span>
        </div>
      </div>
    </div>

    <div class="hud__corner hud__corner--bc">
      <div class="prompt" data-prompt role="status">
        <span class="prompt__key" data-prompt-key>E</span>
        <span class="prompt__text"><b data-prompt-label>把赃款存了</b><span data-prompt-sub></span></span>
        <span class="prompt__progress" data-prompt-progress><i data-prompt-bar></i></span>
      </div>
    </div>

    <div class="toasts" data-toasts aria-live="polite" aria-relevant="additions"></div>
    <div class="banner" data-banner role="status" aria-live="polite">
      <span class="banner__tag" data-banner-tag></span>
      <b class="banner__title" data-banner-title></b>
      <span class="banner__sub" data-banner-sub></span>
    </div>
  </div>

  <div class="flash" data-flash aria-hidden="true"></div>

  <!-- ========================================================== TITLE -->
  <section class="screen screen--title" data-screen-el="title" aria-label="鹈鹕风云 — 标题">
    <div class="title-bg" aria-hidden="true">
      <div class="title-rays"></div>
      <div class="title-sun"></div>
      <div class="title-halftone title-halftone--a"></div>
      <div class="title-halftone title-halftone--b"></div>
      <svg class="title-skyline" viewBox="0 0 1440 220" preserveAspectRatio="none"><use href="#bg-skyline"></use></svg>
      <svg class="title-waves" viewBox="0 0 1440 260" preserveAspectRatio="none"><use href="#bg-waves"></use></svg>
      <svg class="title-palms" viewBox="0 0 700 420"><use href="#bg-palms"></use></svg>
      <div class="title-art">
        <div class="badge">
          <span class="badge__ring" aria-hidden="true"></span>
          <svg class="badge__art" viewBox="0 0 420 320" role="img" aria-label="一只骑着赃车的鹈鹕">
            <use href="#pv-pelican-bike"></use>
          </svg>
          <span class="badge__label">罪恶认证</span>
        </div>
        <span class="sticker sticker--cert">认证<br /><b>VICE</b></span>
        <span class="sticker sticker--kick">踹<br />鹈鹕</span>
        <span class="sticker sticker--refund">概不退换</span>
        <span class="price-tag">始于<b>1986</b></span>
      </div>
    </div>

    <div class="title-content">
      <div class="title-kicker"><span class="kicker-chip">圣鹈鹕城 · 佛罗里达</span><span class="kicker-line"></span></div>
      <h1 class="logo-wrap">
        <svg class="logo" viewBox="0 0 660 330" role="img" aria-label="鹈鹕风云 PELICAN VICE">
          <use href="#logo-word"></use>
        </svg>
        <span class="logo-zh" aria-hidden="true">鹈鹕风云</span>
      </h1>
      <p class="tagline">偷车。踹鹈鹕。<br /><b>称霸海岸。</b></p>
      <div class="title-actions">
        <button class="btn btn--coral btn--xl" type="button" data-cb="start-shift">
          ${ve("i-play","i btn__icon")}
          <span class="btn__stack"><b>开始一单</b><small>全副罪恶 · 通缉开启</small></span>
        </button>
        <button class="btn btn--aqua btn--xl" type="button" data-cb="start-cruise">
          ${ve("i-sun","i btn__icon")}
          <span class="btn__stack"><b>自由巡航</b><small>不招警察 · 不赶时间</small></span>
        </button>
        <button class="btn btn--ghost btn--sm" type="button" data-cb="open-help">
          ${ve("i-dpad","i btn__icon")}怎么玩
        </button>
      </div>
      <div class="best-ticket">
        <span class="best-ticket__eyebrow">你的纪录</span>
        <span class="best-ticket__row"><span>最高存款</span><b data-best="banked">$0</b></span>
        <span class="best-ticket__row"><span>最高连击</span><b data-best="combo">&times;1</b></span>
        <span class="best-ticket__row"><span>场次</span><b data-best="runs">0</b></span>
        <span class="best-ticket__row"><span>金羽</span><b data-best="feathers">0</b></span>
      </div>
    </div>

    <footer class="title-foot">
      <span>珊瑚海岸 // 9 号栈桥</span>
      <span class="title-foot__mid">一场阳光下的犯罪兜风</span>
      <span>&copy; 1986 圣鹈鹕城 罪恶管理局</span>
    </footer>
  </section>

  <!-- ========================================================== 暂停 -->
  <section class="screen screen--overlay screen--pause" data-screen-el="paused" aria-label="暂停">
    <div class="scrim" aria-hidden="true"></div>
    <div class="scrim-rays" aria-hidden="true"></div>
    <div class="pause-card">
      <span class="tape tape--tl" aria-hidden="true"></span>
      <span class="tape tape--br" aria-hidden="true"></span>
      <div class="pause-card__top">
        <span class="tag tag--navy">本单暂停</span>
        <span class="pause-card__run">模式 <b data-pause="mode">一单</b></span>
      </div>
      <div class="pause-card__head">
        <h2 class="display display--pause" data-pause-title>暂停</h2>
        <span class="pause-card__sun" aria-hidden="true">${ve("i-sun")}</span>
      </div>
      <div class="runstats">
        <div class="runstats__cell"><span>随身赃款</span><b data-pause="haul">$0</b></div>
        <div class="runstats__cell"><span>已存</span><b data-pause="banked">$0</b></div>
        <div class="runstats__cell"><span>连击</span><b data-pause="combo">&times;1</b></div>
        <div class="runstats__cell"><span>本单时长</span><b data-pause="time">0:00</b></div>
        <div class="runstats__cell"><span>金羽</span><b data-pause="feathers">0/12</b></div>
        <div class="runstats__cell"><span>偷车</span><b data-pause="thefts">0</b></div>
      </div>
      <div class="pause-card__actions">
        <button class="btn btn--coral btn--wide" type="button" data-cb="resume">
          ${ve("i-play","i btn__icon")}继续骑
        </button>
        <div class="btn-row">
          <button class="btn btn--paper" type="button" data-cb="restart">
            ${ve("i-restart","i btn__icon")}重开一单
          </button>
          <button class="btn btn--paper" type="button" data-cb="open-help">
            ${ve("i-dpad","i btn__icon")}操作
          </button>
        </div>
        <div class="btn-row">
          <button class="btn btn--paper" type="button" data-cb="open-settings">
            ${ve("i-sliders","i btn__icon")}设置
          </button>
          <button class="btn btn--ghost btn--danger" type="button" data-cb="quit">
            ${ve("i-exit","i btn__icon")}回主菜单
          </button>
        </div>
      </div>
      <div class="keyhint">
        <kbd>ESC</kbd> 继续骑 <span>·</span> <kbd>↑</kbd><kbd>↓</kbd> 切换 <span>·</span> <kbd>ENTER</kbd> 确认
      </div>
    </div>
  </section>

  <!-- ========================================================= 被抓了 -->
  <section class="screen screen--busted" data-screen-el="busted" aria-label="被抓了">
    <div class="busted-bg" aria-hidden="true">
      <div class="busted-stripes"></div>
      <div class="busted-halftone"></div>
      <span class="busted-glow"></span>
    </div>
    <div class="mug-card">
      <span class="tape tape--tl" aria-hidden="true"></span>
      <span class="tape tape--br" aria-hidden="true"></span>
      <div class="mug-card__shot">
        <span class="mug-card__pd">圣鹈鹕警察局 · 案件 #0867</span>
        <svg class="mug-svg" viewBox="0 0 240 300" role="img" aria-label="鹈鹕嫌犯照">
          <use href="#pv-mugshot"></use>
        </svg>
        <span class="mug-card__stamp">已立案</span>
      </div>
      <div class="mug-card__body">
        <div class="mug-card__head">
          <span class="tag tag--coral">鹈鹕巡逻报告</span>
          <h2 class="display display--busted" data-bust-title>被抓了</h2>
        </div>
        <div class="charge">
          <span class="charge__k">罪名</span>
          <p class="charge__v" data-bust="charge">重大自行车盗窃</p>
          <p class="charge__line" data-bust="line">&ldquo;骑得可疑地熟练。&rdquo;</p>
        </div>
        <div class="bust-stats">
          <div class="bust-stats__cell"><span>座驾</span><b data-bust="bike">海滨轰炸机</b></div>
          <div class="bust-stats__cell"><span>已存</span><b data-bust="banked">$0</b></div>
          <div class="bust-stats__cell"><span>损失赃款</span><b data-bust="haul">$0</b></div>
          <div class="bust-stats__cell"><span>撑了</span><b data-bust="time">0:00</b></div>
        </div>
        <div class="mug-card__actions">
          <button class="btn btn--coral" type="button" data-cb="restart">
            ${ve("i-restart","i btn__icon")}再骑一单
          </button>
          <button class="btn btn--ghost" type="button" data-cb="quit">
            ${ve("i-exit","i btn__icon")}回主菜单
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- ========================================================== HELP -->
  <section class="screen screen--overlay screen--help" data-screen-el="help" aria-label="操作">
    <div class="scrim" aria-hidden="true"></div>
    <div class="sheet sheet--help">
      <header class="sheet__head">
        <div>
          <span class="tag tag--navy">实战手册</span>
          <h2 class="display display--sheet">操作指南</h2>
        </div>
        <button class="iconbtn iconbtn--paper" type="button" data-cb="back" aria-label="返回">
          ${ve("i-back")}
        </button>
      </header>
      <div class="help-grid">
        <section class="help-col">
          <h3>骑车</h3>
          <ul class="keylist">
            <li><span class="keys"><kbd>W</kbd><kbd>↑</kbd></span><span class="keylist__label">油门</span></li>
            <li><span class="keys"><kbd>S</kbd><kbd>↓</kbd></span><span class="keylist__label">刹车 / 倒车</span></li>
            <li><span class="keys"><kbd>A</kbd><kbd>←</kbd></span><span class="keylist__label">左转</span></li>
            <li><span class="keys"><kbd>D</kbd><kbd>→</kbd></span><span class="keylist__label">右转</span></li>
            <li><span class="keys"><kbd>SHIFT</kbd></span><span class="keylist__label">涡轮</span></li>
            <li><span class="keys"><kbd>SPACE</kbd></span><span class="keylist__label">踹</span></li>
            <li><span class="keys"><kbd>E</kbd></span><span class="keylist__label">抢车</span></li>
            <li><span class="keys"><kbd>Q</kbd></span><span class="keylist__label">换车</span></li>
            <li><span class="keys"><kbd>C</kbd></span><span class="keylist__label">视角</span></li>
            <li><span class="keys"><kbd>H</kbd></span><span class="keylist__label">按铃</span></li>
            <li><span class="keys"><kbd>R</kbd></span><span class="keylist__label">复位</span></li>
            <li><span class="keys"><kbd>P</kbd><kbd>ESC</kbd></span><span class="keylist__label">暂停</span></li>
          </ul>
        </section>
        <div class="help-col help-col--right">
          <section>
            <h3>鼠标</h3>
            <ul class="keylist">
              <li><span class="keys"><kbd>LMB</kbd></span><span class="keylist__label">抢车</span></li>
              <li><span class="keys"><kbd>RMB</kbd></span><span class="keylist__label">踹</span></li>
              <li><span class="keys"><kbd>滚轮</kbd></span><span class="keylist__label">换车</span></li>
            </ul>
          </section>
          <section>
            <h3>触屏</h3>
            <ul class="keylist">
              <li><span class="keys"><kbd>摇杆</kbd></span><span class="keylist__label">转向 · 油门</span></li>
              <li><span class="keys"><kbd>下拉</kbd></span><span class="keylist__label">刹车</span></li>
              <li><span class="keys"><kbd>按钮</kbd></span><span class="keylist__label">踹 · 抢 · 涡轮</span></li>
              <li><span class="keys"><kbd>换车 / 存钱</kbd></span><span class="keylist__label">快捷操作</span></li>
            </ul>
          </section>
        </div>
      </div>
      <div class="help-notes">
        <span class="help-note">踹飞骑手 &rarr; 白捡一辆车</span>
        <span class="help-note">被巡警逮住之前，去栖木把赃款存了</span>
        <span class="help-note">转向跟着车头走，不跟镜头</span>
      </div>
      <footer class="sheet__foot">
        <span class="sheet__fine">海岸不在乎你帅不帅，但它都记着。</span>
        <button class="btn btn--coral btn--sm" type="button" data-cb="back">
          ${ve("i-back","i btn__icon")}返回
        </button>
      </footer>
    </div>
  </section>

  <!-- ====================================================== 设置 -->
  <section class="screen screen--overlay screen--settings" data-screen-el="settings" aria-label="设置">
    <div class="scrim" aria-hidden="true"></div>
    <div class="sheet sheet--settings">
      <header class="sheet__head">
        <div>
          <span class="tag tag--navy">调音台</span>
          <h2 class="display display--sheet">设置</h2>
        </div>
        <button class="iconbtn iconbtn--paper" type="button" data-cb="back" aria-label="返回">
          ${ve("i-back")}
        </button>
      </header>
      <div class="sheet__body">
        <section class="set-group">
          <h3>声音</h3>
          <label class="set-slider">
            <span class="set-slider__label">音乐</span>
            <input type="range" min="0" max="100" step="1" value="70" data-setting="music" aria-label="音乐音量" />
            <output class="set-slider__out" data-out="music">70%</output>
          </label>
          <label class="set-slider">
            <span class="set-slider__label">音效</span>
            <input type="range" min="0" max="100" step="1" value="80" data-setting="sfx" aria-label="音效音量" />
            <output class="set-slider__out" data-out="sfx">80%</output>
          </label>
        </section>
        <section class="set-group">
          <h3>画面</h3>
          <div class="set-seg">
            <span class="set-row__label">画质</span>
            <div class="seg" role="radiogroup" aria-label="画质">
              <button class="seg__btn" type="button" role="radio" data-quality="auto" aria-checked="true">自动</button>
              <button class="seg__btn" type="button" role="radio" data-quality="high" aria-checked="false">高</button>
              <button class="seg__btn" type="button" role="radio" data-quality="low" aria-checked="false">低</button>
            </div>
          </div>
          <div class="set-toggle">
            <span class="set-toggle__label">镜头晃动</span>
            <button class="switch" type="button" role="switch" data-toggle="shake" aria-checked="true">
              <i aria-hidden="true"></i><span data-toggle-label>开</span>
            </button>
          </div>
          <div class="set-toggle">
            <span class="set-toggle__label">减少动态</span>
            <button class="switch" type="button" role="switch" data-toggle="reduceMotion" aria-checked="false">
              <i aria-hidden="true"></i><span data-toggle-label>关</span>
            </button>
          </div>
        </section>
        <section class="set-group">
          <h3>操作</h3>
          <div class="set-toggle">
            <span class="set-toggle__label">触屏按键<small>任何设备都显示</small></span>
            <button class="switch" type="button" role="switch" data-toggle="touchControls" aria-checked="false">
              <i aria-hidden="true"></i><span data-toggle-label>关</span>
            </button>
          </div>
          <p class="set-note">设置立即生效。海岸什么都不会记得。</p>
        </section>
      </div>
      <footer class="sheet__foot">
        <span class="sheet__fine">1986 圣鹈鹕城 罪恶管理局</span>
        <button class="btn btn--coral btn--sm" type="button" data-cb="back">
          ${ve("i-check","i btn__icon")}完成
        </button>
      </footer>
    </div>
  </section>

  <!-- ========================================================= 触屏 -->
  <div class="touch" data-touch aria-hidden="true">
    <div class="touch__stick" data-stick aria-label="转向摇杆">
      <span class="touch__ring" aria-hidden="true"></span>
      <span class="touch__cross" aria-hidden="true"></span>
      <span class="touch__nub" data-nub>${ve("i-bike")}</span>
      <span class="touch__label">转向 · 油门</span>
    </div>
    <div class="touch__pad">
      <button class="tbtn tbtn--mini" type="button" data-act="swap" aria-label="换车">
        ${ve("i-swap","i tbtn__icon")}<span class="tbtn__label">换车</span>
      </button>
      <button class="tbtn tbtn--mini" type="button" data-act="grab" aria-label="抢车">
        ${ve("i-grab","i tbtn__icon")}<span class="tbtn__label">抢车</span>
      </button>
      <button class="tbtn tbtn--boost" type="button" data-act="boost" aria-label="按住加速">
        ${ve("i-bolt","i tbtn__icon")}<span class="tbtn__label">涡轮</span>
      </button>
      <button class="tbtn tbtn--mini" type="button" data-act="bank" aria-label="存赃款">
        ${ve("i-coin","i tbtn__icon")}<span class="tbtn__label">存钱</span>
      </button>
      <button class="tbtn tbtn--brake" type="button" data-act="brake" aria-label="按住刹车">
        ${ve("i-brake","i tbtn__icon")}<span class="tbtn__label">刹车</span>
      </button>
      <button class="tbtn tbtn--kick" type="button" data-act="kick" aria-label="踹人">
        ${ve("i-kick","i tbtn__icon")}<span class="tbtn__label">踹</span>
      </button>
    </div>
  </div>
</div>`}function Kv(i={}){const t=i||{},e=document.getElementById("ui-root");if(!e)throw new Error("[ui] #ui-root is missing from index.html");if(window.__PV_UI__)try{window.__PV_UI__.destroy()}catch{}const n=e.querySelector(".pv");n&&n.remove();const s=document.createElement("div");s.className="pv-host",s.innerHTML=$v();const a=s.firstElementChild;e.appendChild(a);const r=qv(),o=[],l=(C,P,Q,L)=>{C.addEventListener(P,Q,L),o.push(()=>C.removeEventListener(P,Q,L))},c=C=>a.querySelector(C),h=C=>Array.from(a.querySelectorAll(C)),u=h("[data-screen-el]"),f=document.getElementById("boot"),d={hud:c(".hud"),haul:c('[data-hud="haul"]'),banked:c('[data-hud="banked"]'),best:c('[data-hud="best"]'),combo:c('[data-hud="combo"]'),comboBarWrap:c("[data-combo-bar]"),comboBar:c('[data-hud="comboBar"]'),heatWord:c('[data-hud="heatWord"]'),heatPanel:c("[data-heat-panel]"),pips:h("[data-heat-pips] .pip"),objective:c("[data-objective]"),objectiveLabel:c('[data-hud="objective"]'),objectiveDist:c('[data-hud="objectiveDist"]'),perch:c("[data-perch]"),safehouseDist:c('[data-hud="safehouseDist"]'),speed:c('[data-hud="speed"]'),bikeName:c('[data-hud="bikeName"]'),bikeColor:c('[data-hud="bikeColor"]'),boostPct:c('[data-hud="boostPct"]'),boostSegs:h("[data-boost-segs] i"),feathers:h('[data-hud="feathers"]'),feathersTotal:h('[data-hud="feathersTotal"]'),thefts:h('[data-hud="thefts"]'),time:h('[data-hud="time"]'),dash:c(".dash"),prompt:c("[data-prompt]"),promptKey:c("[data-prompt-key]"),promptLabel:c("[data-prompt-label]"),promptSub:c("[data-prompt-sub]"),promptProg:c("[data-prompt-progress]"),promptBar:c("[data-prompt-bar]"),toasts:c("[data-toasts]"),banner:c("[data-banner]"),bannerTag:c("[data-banner-tag]"),bannerTitle:c("[data-banner-title]"),bannerSub:c("[data-banner-sub]"),flash:c("[data-flash]"),touch:c("[data-touch]"),stick:c("[data-stick]"),nub:c("[data-nub]")},p={music:.7,sfx:.8,quality:"auto",shake:!0,reduceMotion:!1,touchControls:r},_={bestBanked:0,bestCombo:0,runs:0,thefts:0,feathers:0};let g="boot",m="title",v=null,w=null,M=0,T={},A=0,x=0,b=0;const D=new Set,R={steer:0,throttle:0,brake:0},F={steer:0,throttle:0,brake:0,pointer:null};let B=!1,W=null,U=-1,H=-1,tt="";function G(C,...P){const Q=t[C];if(typeof Q=="function")try{Q(...P)}catch(L){console.error(`[ui] ${C} callback threw`,L)}}const Y={"start-shift":()=>G("onStart","shift"),"start-cruise":()=>G("onStart","cruise"),resume:()=>G("onResume"),restart:()=>G("onRestart"),quit:()=>G("onQuit"),"open-settings":()=>k("settings"),"open-help":()=>k("help"),back:()=>et(),pause:()=>G("onAction","pause")};function k(C,P){["playing","title","paused","settings","help","busted"].includes(C)||(console.warn(`[ui] unknown screen "${C}" — falling back to playing`),C="playing");const Q=g;(C==="settings"||C==="help")&&Q!=="settings"&&Q!=="help"&&Q!=="boot"&&(m=Q,v=document.activeElement instanceof HTMLElement?document.activeElement:null),g=C,a.dataset.screen=C,rt();for(const X of u)X.classList.toggle("is-active",X.dataset.screenEl===C);const L=C==="settings"||C==="help"?m:C,$=L==="playing"||L==="paused";a.classList.toggle("hud-on",$),C==="playing"?(Xt(),K()):C==="title"?(P&&typeof P=="object"&&(P.bestBanked!=null||P.bestCombo!=null||P.runs!=null||P.feathers!=null)&&oe({bestBanked:P.bestBanked,bestCombo:P.bestCombo,runs:P.runs,thefts:P.thefts,feathers:P.feathers}),Dt(),xt(null)):C==="paused"?(Tt(P),xt(w||null)):C==="busted"?(mt(P),xt(null)):C==="settings"?(me(),xt(null)):C==="help"&&xt(null),pe(),$&&st(!0)}function et(){if(g!=="settings"&&g!=="help")return;const C=["playing","paused","title","busted"].includes(m)?m:"paused";w=v,v=null,k(C)}function K(){const C=document.activeElement;C&&C instanceof HTMLElement&&a.contains(C)&&C.blur()}function rt(){clearTimeout(M),M=0}function Ft(){return u.find(C=>C.classList.contains("is-active"))||null}function it(C){return Array.from(C.querySelectorAll("button:not([disabled])")).filter(Q=>Q.offsetParent!==null)[0]||null}function xt(C){rt(),M=window.setTimeout(()=>{const P=Ft();if(!P)return;let Q=C;if(!Q&&w&&(Q=w),w=null,Q&&P.contains(Q)&&Q.offsetParent!==null)Q.focus({preventScroll:!0});else{const L=it(P);L&&L.focus({preventScroll:!0})}},90)}function Dt(){const C=(P,Q)=>{const L=c(`[data-best="${P}"]`);L&&(L.textContent=Q)};C("banked",pi(_.bestBanked)),C("combo","×"+Math.max(1,Math.round(Se(_.bestCombo,0)))),C("runs",String(Math.max(0,Math.round(Se(_.runs,0))))),C("feathers",String(Math.max(0,Math.round(Se(_.feathers,0))))),d.best&&(d.best.textContent=pi(_.bestBanked))}function Tt(C){const P=C&&typeof C=="object"?C:{},Q=T||{},L=(X,ct)=>{const ot=c(`[data-pause="${X}"]`);ot&&(ot.textContent=ct)},$=X=>P[X]!=null?P[X]:Q[X];L("mode",P.mode==="cruise"?"自由巡航":"一单"),L("haul",pi($("haul"))),L("banked",pi($("banked"))),L("combo","×"+Math.max(1,Math.round(Se($("combo"),1)))),L("time",El($("time"))),L("feathers",`${Math.max(0,Math.round(Se($("feathers"),0)))}/${Math.max(0,Math.round(Se($("feathersTotal"),0)))}`),L("thefts",String(Math.max(0,Math.round(Se($("thefts"),0)))))}function mt(C){const P=C&&typeof C=="object"?C:{},Q=T||{},L=P.model&&typeof P.model=="object"?P.model:P,$=(lt,Ut)=>{const $t=c(`[data-bust="${lt}"]`);$t&&($t.textContent=Ut)},X=lt=>L[lt]!=null?L[lt]:Q[lt],ct=typeof P.charge=="string"&&P.charge?P.charge:u0[Math.min(u0.length-1,Math.floor(Se(X("thefts"),0)/3))],ot=typeof P.line=="string"&&P.line?P.line:typeof P.bustLine=="string"&&P.bustLine?P.bustLine:h0[Math.floor(Math.random()*h0.length)];$("charge",ct),$("line","“"+String(ot).replace(/^["“']|["”']$/g,"")+"”"),$("bike",String(L.bike||X("bikeName")||"—")),$("banked",pi(X("banked"))),$("haul",pi(X("haul"))),$("time",El(X("time"))),(P.best!=null||P.bestBanked!=null)&&oe({bestBanked:P.best!=null?P.best:P.bestBanked})}const It=["music","sfx","quality","shake","reduceMotion","touchControls"];function me(){for(const C of["music","sfx"]){const P=c(`[data-setting="${C}"]`);P&&document.activeElement!==P&&(P.value=String(Math.round(fn(Se(p[C],0),0,1)*100)));const Q=c(`[data-out="${C}"]`);Q&&(Q.textContent=Math.round(fn(Se(p[C],0),0,1)*100)+"%")}for(const C of h("[data-quality]")){const P=C.dataset.quality===String(p.quality);C.setAttribute("aria-checked",String(P)),C.classList.toggle("is-on",P)}for(const C of h("[data-toggle]")){const P=C.dataset.toggle,Q=!!p[P];C.setAttribute("aria-checked",String(Q)),C.classList.toggle("is-on",Q);const L=C.querySelector("[data-toggle-label]");L&&(L.textContent=Q?"开":"关")}a.classList.toggle("reduce-motion",!!p.reduceMotion)}function Pt(){me(),pe(),G("onSettings",{music:p.music,sfx:p.sfx,quality:p.quality,shake:p.shake?1:0,reduceMotion:!!p.reduceMotion,touchControls:!!p.touchControls})}function kt(C,P){C&&C.textContent!==P&&(C.textContent=P)}function Jt(C,P){for(const Q of C)kt(Q,P)}function st(C){if(!a.classList.contains("hud-on")&&!C)return;const P=T||{};kt(d.haul,pi(P.haul)),kt(d.banked,pi(P.banked));const Q=Math.max(1,Math.round(Se(P.combo,1)));if(kt(d.combo,"×"+Q),d.comboBarWrap){const le=Se(P.comboTimer,0),Ge=fn(le>1?le/6:le,0,1);d.comboBarWrap.classList.toggle("is-on",Q>1),d.comboBar&&(d.comboBar.style.width=(Ge*100).toFixed(1)+"%");const Jn=d.combo&&d.combo.parentElement;Jn&&Jn.classList.toggle("is-hot",Q>1)}const L=Math.max(1,Se(P.heatMax,5)),$=fn(Se(P.heat,0)/L,0,1);let X=Math.round($*5);typeof P.wanted=="number"&&P.wanted>0&&(X=Math.max(X,Math.round(fn(P.wanted,0,5)))),X=fn(X,0,5),X!==U&&(U=X,d.pips.forEach((le,Ge)=>le.classList.toggle("is-on",Ge<X)),d.heatPanel&&(d.heatPanel.dataset.level=String(X))),d.heatPanel&&(d.heatPanel.dataset.wanted=P.wanted?"1":"0"),kt(d.heatWord,Zv[X]||"冷静"),kt(d.best,pi(Se(P.bestBanked,_.bestBanked)));const ct=typeof P.objective=="string"&&P.objective?P.objective:"";d.objective&&d.objective.classList.toggle("is-empty",!ct),ct&&kt(d.objectiveLabel,ct);const ot=Se(P.objectiveDist,NaN);d.objectiveDist&&(Number.isFinite(ot)&&ot>0?(d.objectiveDist.textContent=Math.round(ot)+" M",d.objectiveDist.hidden=!1):d.objectiveDist.hidden=!0);const lt=Se(P.safehouseDist,NaN);if(d.perch&&(d.perch.classList.toggle("is-near",!!P.atSafehouse||Number.isFinite(lt)&&lt<26),Number.isFinite(lt)?(kt(d.safehouseDist,P.atSafehouse?"AT 栖木":"栖木 "+Math.round(lt)+" M"),d.perch.hidden=!1):d.perch.hidden=!0),kt(d.speed,String(Math.round(Se(P.speedKph,0)))),typeof P.bikeName=="string"&&P.bikeName&&kt(d.bikeName,P.bikeName),d.bikeColor){const le=Wv(P.bikeColor,"");le!==tt&&(tt=le,d.bikeColor.style.background=le||"var(--coral)")}const Ut=fn(Se(P.boost,0),0,1);kt(d.boostPct,Math.round(Ut*100)+"%");const $t=Math.round(Ut*d.boostSegs.length);$t!==H&&(H=$t,d.boostSegs.forEach((le,Ge)=>le.classList.toggle("is-on",Ge<$t))),d.dash&&(d.dash.classList.toggle("is-boosting",!!P.boosting),d.dash.classList.toggle("is-low",Ut<.2));const ut=Math.max(0,Math.round(Se(P.feathers,0))),Yt=Math.max(0,Math.round(Se(P.feathersTotal,0)));Jt(d.feathers,String(ut)),Jt(d.feathersTotal,String(Yt)),Jt(d.thefts,String(Math.max(0,Math.round(Se(P.thefts,0))))),Jt(d.time,El(P.time));const ee=P.busting,At=typeof ee=="number"?ee>.06:!!ee;a.classList.toggle("is-busting",At),d.hud&&d.hud.setAttribute("aria-busy","false")}function pt(){f&&!f.classList.contains("is-done")&&(f.classList.add("is-done"),window.setTimeout(()=>{f&&f.parentNode&&f.remove()},900)),a.classList.add("is-ready")}function ft(C){const P=C&&typeof C=="object"?C:{};if(!d.toasts)return;const Q=P.tone||"info",L=document.createElement("div");L.className="toast toast--"+Q,L.dataset.toast=String(++A);const $=P.eyebrow?`<span class="toast__eyebrow">${Tl(P.eyebrow)}</span>`:"",X=P.title?`<b class="toast__title">${Tl(P.title)}</b>`:"",ct=P.body?`<span class="toast__text">${Tl(P.body)}</span>`:"";for(L.innerHTML=`<span class="toast__stripe" aria-hidden="true"></span><span class="toast__body">${$}${X}${ct}</span>`,d.toasts.appendChild(L);d.toasts.children.length>3;)d.toasts.firstElementChild.remove();requestAnimationFrame(()=>L.classList.add("is-in"));const ot=Math.max(900,Se(P.ms,P.body?4200:2800)),lt=window.setTimeout(()=>{L.classList.remove("is-in"),L.classList.add("is-out")},Math.max(500,ot-240)),Ut=window.setTimeout(()=>{D.delete(lt),D.delete(Ut),L.remove()},ot);D.add(lt),D.add(Ut)}function bt(C){const P=C&&typeof C=="object"?C:{};if(!d.prompt)return;const Q=P.key==null?"":String(P.key);if(d.promptKey.textContent=Q,d.promptKey.hidden=!Q,kt(d.promptLabel,P.label||""),kt(d.promptSub,P.sub||""),d.promptSub.hidden=!P.sub,d.prompt.classList.add("is-on"),d.promptProg){const L=typeof P.progress=="number"&&Number.isFinite(P.progress),$=P.progress===!0;d.prompt.classList.toggle("has-progress",L||$),d.prompt.classList.toggle("is-indeterminate",$),L&&d.promptBar?d.promptBar.style.width=(fn(P.progress,0,1)*100).toFixed(1)+"%":d.promptBar&&(d.promptBar.style.width=$?"":"0%")}d.prompt.setAttribute("aria-hidden","false")}function dt(){d.prompt&&(d.prompt.classList.remove("is-on"),d.prompt.setAttribute("aria-hidden","true"))}function Xt(){clearTimeout(x),d.banner&&d.banner.classList.remove("is-on")}function Nt(C){const P=C&&typeof C=="object"?C:{};if(!d.banner)return;clearTimeout(x),kt(d.bannerTag,P.eyebrow||""),d.bannerTag.hidden=!P.eyebrow,kt(d.bannerTitle,P.title||""),kt(d.bannerSub,P.sub||""),d.bannerSub.hidden=!P.sub;const Q={bad:"danger",danger:"danger",steal:"steal",good:"good",warn:"warn",sun:"sun",gold:"sun",info:"info"};d.banner.className="banner is-on tone--"+(Q[String(P.tone)]||"info"),d.bannerSub.hidden=!P.sub;const L=Math.max(700,Se(P.ms,2200));x=window.setTimeout(()=>d.banner.classList.remove("is-on"),L)}const ae={danger:"danger",bad:"danger",bust:"bust",coral:"coral",warn:"warn",sun:"gold",gold:"gold",good:"good",steal:"steal",info:"info",aqua:"aqua"};function re(C){if(!d.flash)return;const P=ae[String(C)]||"info";clearTimeout(b),d.flash.className="flash",d.flash.offsetWidth,d.flash.className="flash flash--"+P+" is-on",b=window.setTimeout(()=>{d.flash.className="flash"},520)}function pe(){const C=W!==null?!!W:r||!!p.touchControls;if(a.classList.toggle("has-touch",C),d.touch){const P=C&&g==="playing";d.touch.classList.toggle("is-on",P),d.touch.setAttribute("aria-hidden",String(!P))}}function z(C){W=!!C,pe()}function We(C){if(!(!C||typeof C!="object")){for(const P of It)if(P in C)if(P==="quality"){const Q=String(C.quality);p.quality=Q==="high"||Q==="low"?Q:"auto"}else if(P==="music"||P==="sfx")p[P]=fn(Se(C[P],p[P]),0,1);else if(P==="shake")p.shake=typeof C.shake=="number"?C.shake>.01:!!C.shake;else if(P==="touchControls"){const Q=C.touchControls;p.touchControls=Q===!0||Q==="on"||Q==="always"?!0:Q===!1||Q==="off"||Q==="never"?!1:r,W=null}else p[P]=!!C[P];me(),pe()}}function oe(C){!C||typeof C!="object"||("bestBanked"in C&&(_.bestBanked=Math.max(0,Se(C.bestBanked,_.bestBanked))),"bestCombo"in C&&(_.bestCombo=Math.max(0,Se(C.bestCombo,_.bestCombo))),"runs"in C&&(_.runs=Math.max(0,Se(C.runs,_.runs))),"thefts"in C&&(_.thefts=Math.max(0,Se(C.thefts,_.thefts))),"feathers"in C&&(_.feathers=Math.max(0,Se(C.feathers,_.feathers))),g==="title"&&Dt(),kt(d.best,pi(_.bestBanked)))}function Re(C){C&&typeof C=="object"&&(T=C),st(!1)}l(a,"click",C=>{const P=C.target instanceof Element?C.target:null;if(!P)return;const Q=P.closest("[data-cb]");if(Q&&a.contains(Q)){const X=Y[Q.dataset.cb];X&&X();return}const L=P.closest("[data-quality]");if(L&&a.contains(L)){p.quality=L.dataset.quality,Pt();return}const $=P.closest("[data-toggle]");if($&&a.contains($)){const X=$.dataset.toggle;p[X]=!p[X],Pt();return}}),l(a,"input",C=>{const P=C.target;if(!(P instanceof HTMLInputElement)||!P.dataset.setting)return;const Q=P.dataset.setting;if(Q!=="music"&&Q!=="sfx")return;p[Q]=fn(Se(P.valueAsNumber,0)/100,0,1);const L=c(`[data-out="${Q}"]`);L&&(L.textContent=Math.round(p[Q]*100)+"%"),G("onSettings",{...p})});function yt(C){return C instanceof HTMLElement&&(C.tagName==="INPUT"||C.tagName==="TEXTAREA"||C.isContentEditable)}function ze(C){if(C.defaultPrevented)return;if(C.key==="Escape"){g==="settings"||g==="help"?(C.preventDefault(),et()):g==="paused"&&(C.preventDefault(),G("onResume"));return}if(g==="playing"||g==="boot"||yt(C.target)||!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(C.key))return;const Q=Ft();if(!Q)return;const L=Array.from(Q.querySelectorAll("button:not([disabled]), input:not([disabled])")).filter(ot=>ot.offsetParent!==null);if(!L.length)return;C.preventDefault();const $=L.indexOf(document.activeElement),X=C.key==="ArrowDown"||C.key==="ArrowRight"?1:-1,ct=$<0?X>0?0:L.length-1:($+X+L.length)%L.length;L[ct].focus({preventScroll:!0}),typeof L[ct].scrollIntoView=="function"&&L[ct].scrollIntoView({block:"nearest"})}l(window,"keydown",ze);function Wt(){return R.steer=F.steer,R.throttle=F.throttle,R.brake=Math.max(F.brake,B?1:0),R}function Zt(C){if(!d.stick)return;const P=d.stick.getBoundingClientRect();if(!P.width)return;const Q=P.left+P.width/2,L=P.top+P.height/2,$=Math.max(26,P.width*.3);let X=(C.clientX-Q)/$,ct=(C.clientY-L)/$;const ot=Math.hypot(X,ct);ot>1&&(X/=ot,ct/=ot);const lt=.16,Ut=$t=>{const ut=Math.abs($t);return ut<lt?0:Math.sign($t)*((ut-lt)/(1-lt))};F.steer=fn(Ut(X),-1,1),F.throttle=fn(-ct,0,1)>0?fn((-ct-lt)/(1-lt),0,1):0,F.brake=fn(ct,0,1)>0?fn((ct-lt)/(1-lt),0,1):0,d.nub&&(d.nub.style.transform=`translate(${(fn(X,-1,1)*$*.86).toFixed(1)}px, ${(fn(ct,-1,1)*$*.86).toFixed(1)}px)`),d.stick&&(d.stick.classList.toggle("is-left",F.steer<-.15),d.stick.classList.toggle("is-right",F.steer>.15),d.stick.classList.toggle("is-throttle",F.throttle>.15),d.stick.classList.toggle("is-brake",F.brake>.15)),Wt()}function I(){F.steer=0,F.throttle=0,F.brake=0,F.pointer=null,d.nub&&(d.nub.style.transform="translate(0px, 0px)"),d.stick&&d.stick.classList.remove("is-left","is-right","is-throttle","is-brake"),Wt()}if(d.stick){l(d.stick,"pointerdown",P=>{if(F.pointer===null){F.pointer=P.pointerId;try{d.stick.setPointerCapture(P.pointerId)}catch{}d.stick.classList.add("is-active"),Zt(P),G("onTouch",{type:"start",steer:R.steer,throttle:R.throttle,brake:R.brake}),P.preventDefault()}}),l(d.stick,"pointermove",P=>{F.pointer===P.pointerId&&Zt(P)});const C=P=>{F.pointer===P.pointerId&&(d.stick.classList.remove("is-active"),I(),G("onTouch",{type:"end",steer:0,throttle:0,brake:0}))};l(d.stick,"pointerup",C),l(d.stick,"pointercancel",C),l(d.stick,"lostpointercapture",C)}function y(C,P){if(!C)return;C.addEventListener("pointerdown",L=>{if(!C.disabled){C.classList.add("is-pressed");try{C.setPointerCapture(L.pointerId)}catch{}L.preventDefault(),G("onAction",P)}});const Q=()=>C.classList.remove("is-pressed");C.addEventListener("pointerup",Q),C.addEventListener("pointercancel",Q),C.addEventListener("lostpointercapture",Q),C.addEventListener("click",L=>{L.detail===0&&G("onAction",P)})}function Z(C,P,Q){if(!C)return;let L=!1;const $=()=>{L&&(L=!1,C.classList.remove("is-held"),Q())};C.addEventListener("pointerdown",X=>{if(!L){L=!0,C.classList.add("is-held");try{C.setPointerCapture(X.pointerId)}catch{}X.preventDefault(),P()}}),C.addEventListener("pointerup",$),C.addEventListener("pointercancel",$),C.addEventListener("lostpointercapture",$),C.addEventListener("click",X=>{X.detail===0&&(P(),Q())})}const ht=C=>c(`[data-act="${C}"]`);y(ht("kick"),"kick"),y(ht("grab"),"grab"),y(ht("swap"),"swap"),y(ht("bank"),"bank"),y(ht("camera"),"camera"),y(ht("bell"),"bell"),Z(ht("boost"),()=>{G("onAction","boostStart")},()=>{G("onAction","boostEnd")}),Z(ht("brake"),()=>{B=!0,Wt()},()=>{B=!1,Wt()}),d.touch&&l(d.touch,"contextmenu",C=>C.preventDefault()),l(document,"gesturestart",C=>C.preventDefault(),{passive:!1}),l(document,"selectstart",C=>{const P=C.target;P instanceof Element&&P.closest(".pv")&&C.preventDefault()}),at();function at(){a.dataset.screen="boot",a.classList.remove("hud-on"),me(),Dt(),pe(),st(!0)}function gt(){rt(),clearTimeout(x),clearTimeout(b);for(const C of D)clearTimeout(C);D.clear();for(const C of o.splice(0))C();s.remove(),window.__PV_UI__===vt&&(window.__PV_UI__=null)}const vt={ready:pt,showScreen:k,setHUD:Re,showToast:ft,showPrompt:bt,hidePrompt:dt,banner:Nt,flash:re,setTouchVisible:z,getTouchState:()=>Wt(),setSettings:We,setBest:oe,isTouch:r,destroy:gt,get screen(){return g},get touchVisible(){return a.classList.contains("has-touch")}};return window.__PV_UI__=vt,vt}const _a=new URLSearchParams(window.location.search),Jv=document.getElementById("game")||(()=>{const i=document.createElement("canvas");return i.id="game",document.body.prepend(i),i})(),$a=X2(),pa=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1,jc=()=>Math.min(window.devicePixelRatio||1,pa?1.5:2),un=new Cx({canvas:Jv,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1});un.setPixelRatio(jc());un.setSize(window.innerWidth,window.innerHeight,!1);un.outputColorSpace=$e;un.toneMapping=Pc;un.toneMappingExposure=1.02;un.shadowMap.enabled=!_a.has("noshadow");un.shadowMap.type=Na;un.shadowMap.autoUpdate=!0;const en=new If;en.background=new Ht(9429998);en.fog=new zc(16767408,120,620);const Ze=new si(62,window.innerWidth/window.innerHeight,.1,1200);Ze.position.set(-20,6,12);function Qv(){const i=new ie;i.name="fallback-env";const t=new De(new Vn(1100,130),new pn({color:4871528,roughness:.9}));t.rotation.x=-Math.PI/2,i.add(t);const e=new De(new Vn(1100,120),new pn({color:3070152,roughness:.35,metalness:.1}));e.rotation.x=-Math.PI/2,e.position.set(0,-.2,80),i.add(e),en.add(i);const n=new po(16773584,2.7);n.position.set(52,92,34),n.castShadow=!1,en.add(n);const s=new Zc(12577023,15979426,1.1);return en.add(s),{group:i,colliders:[],circles:[],bounds:{xMin:-536,xMax:536,zMin:-66,zMax:43},road:{xMin:-540,xMax:540,centerZ:0,halfWidth:9,sidewalk:4},sideStreets:[],start:{x:-12,z:3.6,heading:Math.PI/2},safehouse:{x:-70,z:-20,radius:7.5},pier:{x:310,zMin:18,zMax:78},featherSpots:[],npcSpawns:[],sun:n,hemi:s,update(){},setQuality(){}}}const qt=_a.has("noenv")?Qv():U2(en,{quality:"high",seed:9});if(qt&&(qt.colliders=qt.colliders||[],qt.circles=qt.circles||[],qt.bounds=qt.bounds||{xMin:-536,xMax:536,zMin:-66,zMax:43},qt.road=qt.road||{xMin:-540,xMax:540,centerZ:0,halfWidth:9,sidewalk:4},qt.sideStreets=qt.sideStreets||[],qt.featherSpots=qt.featherSpots||[],qt.npcSpawns=qt.npcSpawns||[],qt.start=qt.start||{x:-12,z:3.6,heading:Math.PI/2},qt.safehouse=qt.safehouse||{x:-70,z:-20,radius:7.5},qt.sun||(qt.sun=new po(16773584,2.6),qt.sun.position.set(40,80,30),en.add(qt.sun)),qt.hemi||(qt.hemi=new Zc(12577023,15979426,1.1),en.add(qt.hemi)),en.userData.bounds=qt.bounds,qt.background&&(en.background=qt.background),qt.fog&&!en.fog&&(en.fog=qt.fog),qt.sun&&!qt.sun.parent&&en.add(qt.sun),qt.hemi&&!qt.hemi.parent&&en.add(qt.hemi),qt.sun)){qt.sun.castShadow=!0,qt.sun.shadow.mapSize.set(pa?1024:2048,pa?1024:2048);const i=qt.sun.shadow.camera;i.left=-30,i.right=30,i.top=30,i.bottom=-30,i.near=1,i.far=170,qt.sun.shadow.bias=-6e-4,qt.sun.shadow.normalBias=.035,en.add(qt.sun.target)}const So=new O2(en,{quality:_a.has("noparticles")?"low":"high"}),yi=new G2(Ze,qt),ci=_a.has("noaudio")?{unlock(){},setMode(){},setIntensity(){},setMusicVolume(){},setSfxVolume(){},setMuted(){},setSpeed(){},play(){return!1},startSiren(){},stopSiren(){},setSirenLevel(){},duckMusic(){},update(){}}:Vv(),ma=new W2;let ui=null;const Mt=new xv({scene:en,env:qt,input:ma,particles:So,cameraRig:yi,save:$a,audio:ci}),Cn={...$a.settings};function th(i={}){Object.assign(Cn,i),$a.settings={...Cn},ci?.setMusicVolume?.(Cn.music),ci?.setSfxVolume?.(Cn.sfx),ci?.setMuted?.(!1),yi.shakeScale=Cn.reduceMotion?.35:Cn.shake,So.setQuality(Cn.quality==="low"?"low":"high"),Mt.setTrafficBudget(Cn.quality==="low"?4:pa?5:8),qt?.setQuality?.(Cn.quality==="low"?"low":"high"),Tc(),Y2($a)}let io="auto",aa=jc(),Ui=aa,$r=0,Al=0;function Tc(){io=Cn.quality||"auto",aa=io==="low"?1:io==="high"?2:jc(),Ui=Math.min(Ui,aa),un.setPixelRatio(Math.max(.75,Math.min(Ui,aa)))}function jv(i){if(io!=="auto"||($r+=i,Al+=1,$r<2.4))return;const t=Al/$r;$r=0,Al=0,t<46&&Ui>.8?(Ui=Math.max(.8,Ui-.2),Tc()):t>58&&Ui<aa&&(Ui=Math.min(aa,Ui+.1),Tc())}ui=Kv({onStart:i=>{ci.unlock(),Mt.startShift(i==="cruise"?"cruise":"shift"),yi.snap(Mt.player)},onResume:()=>Mt.resume(),onRestart:()=>{Mt.restart(),yi.snap(Mt.player)},onQuit:()=>Mt.quitToTitle(),onSettings:i=>{th(i),ui?.setSettings?.(Cn)},onAction:i=>{switch(i){case"pause":Mt.pause();break;case"kick":Mt.doKick();break;case"grab":Mt.screen==="playing"&&!Mt.paused&&(Mt._canBank()?Mt.bankHaul():Mt.doGrab());break;case"bank":Mt.bankHaul();break;case"swap":Mt.switchBike(1);break;case"boostStart":ma.setTouchBoost(!0);break;case"boostEnd":ma.setTouchBoost(!1);break;case"camera":{const t=yi.cycle();Mt.toast({eyebrow:"CAMERA",title:t.toUpperCase(),tone:"info",ms:1100});break}case"bell":ci.play("bell");break}}});Mt.attachUI(ui);ui.setBest?.(Mt.titleData());ui.setSettings?.(Cn);ui.setTouchVisible?.(pa||Cn.touchControls===!0||Cn.touchControls==="on");th();const ra=()=>{ci.unlock(),window.removeEventListener("pointerdown",ra),window.removeEventListener("keydown",ra),window.removeEventListener("touchstart",ra)};window.addEventListener("pointerdown",ra,{passive:!0});window.addEventListener("keydown",ra);window.addEventListener("touchstart",ra,{passive:!0});ui.ready?.();Mt.startShift("shift");yi.snap(Mt.player);ui.setBest?.(Mt.titleData());setTimeout(()=>{Mt.screen==="playing"&&!Mt.paused&&ui.showToast({eyebrow:"KPEL 88.8 · 大嘴调频",title:"两个轮子，没有规则，一条望不到头的海岸线。",body:"第一个目标就在前面。让他们见识见识你的嘴。",tone:"info",ms:4200})},3400);let Kr=0,vs=null;const tb=_a.has("probe"),ja=_a.get("scenario");ja==="title"&&setTimeout(()=>Mt.quitToTitle(),1400);ja==="paused"&&setTimeout(()=>Mt.pause(),1400);ja==="bust"&&setTimeout(()=>{Mt.haul=2450,Mt.banked=1800,Mt.heat=3,Mt.player.speed=0,Mt._triggerBust()},1500);ja==="pier"&&setTimeout(()=>{Mt.teleport=null,Mt.player.pos.set(306,0,32),Mt.player.heading=Math.PI,Mt.player.speed=10,yi.snap(Mt.player)},1200);ja==="chase"&&setTimeout(()=>{Mt.heat=3,Mt.traffic?.spawnCop(Mt.player,Mt),Mt.traffic?.spawnCop(Mt.player,Mt)},1600);let d0=performance.now(),Ac=0,Rc=60,Ka=0;function eb(i){const t=qt.start||{x:-12,z:3.6};Kr+=i*.07;const e=21;Ze.position.set(t.x+Math.cos(Kr)*e,8.2+Math.sin(Kr*.7)*1.2,t.z+Math.sin(Kr)*e),Ze.lookAt(t.x+6,2.6,t.z-1);const n=Ze.aspect<.82?(.82-Ze.aspect)*30:0;Ze.fov+=(52+n-Ze.fov)*Math.min(1,i*2),Ze.updateProjectionMatrix(),Ze.up.set(0,1,0)}function nb(){if(!qt?.sun)return;const i=Mt.player?.pos||qt.start||{x:0,z:0};qt.sun.position.set(i.x+52,92,i.z+34),qt.sun.target.position.set(i.x,0,i.z),qt.sun.target.updateMatrixWorld()}function ib(i){const t=Math.min(.1,Math.max(0,(i-d0)/1e3));d0=i;const e=Math.min(.05,t);Ac+=1,Rc=Rc*.95+(t>0?1/t:60)*.05;const n=ui.getTouchState?.();if(n&&ma.setTouchState(n),Mt.screen==="playing"&&!Mt.paused?(Mt.update(e),qt.update?.(e,Ze,Mt.player?.pos)):Mt.screen==="title"?(eb(e),qt.update?.(e*.7,Ze,Mt.player?.pos),So.update(e*.5,Ze,Mt.player),ci.update?.(e)):(qt.update?.(e*.18,Ze,Mt.player?.pos),So.update(e*.35,Ze,Mt.player),ci.update?.(e),Mt.screen==="playing"&&Mt.paused&&yi.update(e*.1,Mt.player)),Mt.screen!=="title"&&Mt.screen!=="paused"&&ci.update?.(e),nb(),jv(e),ma.endFrame(),un.render(en,Ze),window.__PELICAN__&&(window.__PELICAN__.frame=Ac),tb){vs||(vs=new N);const s=Mt.player;if(s){vs.set(s.pos.x,1.35,s.pos.z).project(Ze);const a=Math.round((vs.x*.5+.5)*window.innerWidth),r=Math.round((-vs.y*.5+.5)*window.innerHeight);document.title=`PV|px=${a},${r}|ndc=${vs.x.toFixed(2)},${vs.y.toFixed(2)}|spd=${Math.round(Math.abs(s.speed)*3.6)}|calls=${un.info.render.calls}|tris=${un.info.render.triangles}|dpr=${un.getPixelRatio()}|lost=${un.getContext().isContextLost()}`}}}un.setAnimationLoop(ib);window.addEventListener("resize",()=>{const i=window.innerWidth,t=window.innerHeight;Ze.aspect=i/t,Ze.updateProjectionMatrix(),un.setSize(i,t,!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&Mt.screen==="playing"&&!Mt.paused&&Mt.pause()});window.addEventListener("error",i=>{Ka+=1,document.title="鹈鹕风云 — 出错了："+(i.message||"未知错误"),window.__PELICAN__&&(window.__PELICAN__.errors=Ka),console.error("[pelican-vice]",i.error||i.message)});window.addEventListener("unhandledrejection",i=>{Ka+=1,document.title="鹈鹕风云 — 出错了："+(i.reason?.message||"异步错误"),window.__PELICAN__&&(window.__PELICAN__.errors=Ka),console.error("[pelican-vice] unhandled",i.reason)});window.__PELICAN__={game:Mt,scene:en,camera:Ze,renderer:un,env:qt,audio:ci,ui,input:ma,save:$a,frame:Ac,fps:Rc,errors:Ka,startShift:(i="shift")=>{Mt.startShift(i),yi.snap(Mt.player)},teleport:(i,t,e)=>{Mt.player.pos.set(i,0,t),typeof e=="number"&&(Mt.player.heading=e),Mt.player.speed=8,yi.snap(Mt.player)},addHaul:(i=1e3)=>{Mt.haul+=i,Mt.ui?.setHUD(Mt.hudModel(),0)},addHeat:(i=1)=>{Mt.heat=Math.min(5,Mt.heat+i)},spawnCop:()=>Mt.traffic?.spawnCop(Mt.player,Mt),pause:()=>Mt.pause(),resume:()=>Mt.resume(),bust:()=>Mt._triggerBust(),bank:()=>Mt.bankHaul(),steal:()=>{const i=Mt.traffic?.findGrab(Mt.player);i&&Mt._steal(i)},setQuality:i=>{Cn.quality=i,th({quality:i})}};window.scene=en;window.renderer=un;window.camera=Ze;setTimeout(()=>{const i=document.getElementById("boot-splash")||document.querySelector(".boot-splash");i&&(i.style.opacity="0")},5e3);console.info("%c鹈鹕风云 PELICAN VICE%c — 骑得安全点，大概","font-weight:bold;color:#FF4F9A","color:#2ED8C8");
