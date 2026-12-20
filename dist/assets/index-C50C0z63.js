(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const io="174",wi={ROTATE:0,DOLLY:1,PAN:2},Ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ql=0,Oo=1,th=2,nl=1,eh=2,gn=3,Bn=0,Ne=1,tn=2,In=0,On=1,oa=2,Fo=3,Ho=4,nh=5,Zn=100,ih=101,sh=102,ah=103,rh=104,oh=200,ch=201,lh=202,hh=203,or=204,cr=205,uh=206,dh=207,fh=208,ph=209,mh=210,gh=211,_h=212,vh=213,Mh=214,lr=0,hr=1,ur=2,Pi=3,dr=4,fr=5,pr=6,mr=7,il=0,xh=1,Th=2,Fn=0,yh=1,Sh=2,Eh=3,sl=4,bh=5,Dh=6,Ah=7,al=300,Ii=301,Oi=302,gr=303,_r=304,va=306,vr=1e3,Qn=1001,Mr=1002,an=1003,Ch=1004,xs=1005,Oe=1006,ya=1007,_n=1008,yn=1009,rl=1010,ol=1011,ls=1012,so=1013,ti=1014,vn=1015,ds=1016,ao=1017,ro=1018,Fi=1020,cl=35902,ll=1021,hl=1022,nn=1023,ul=1024,dl=1025,Ri=1026,Hi=1027,fl=1028,oo=1029,pl=1030,co=1031,lo=1033,ta=33776,ea=33777,na=33778,ia=33779,xr=35840,Tr=35841,yr=35842,Sr=35843,Er=36196,br=37492,Dr=37496,Ar=37808,Cr=37809,wr=37810,Rr=37811,Nr=37812,Lr=37813,Ur=37814,Pr=37815,Ir=37816,Or=37817,Fr=37818,Hr=37819,Br=37820,Gr=37821,sa=36492,kr=36494,Vr=36495,ml=36283,zr=36284,Wr=36285,Xr=36286,wh=3200,Rh=3201,gl=0,Nh=1,Un="",ye="srgb",Bi="srgb-linear",ca="linear",Jt="srgb",ai=7680,Bo=519,Lh=512,Uh=513,Ph=514,_l=515,Ih=516,Oh=517,Fh=518,Hh=519,qr=35044,Go="300 es",Mn=2e3,la=2001;class ii{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ko=1234567;const Ni=Math.PI/180,hs=180/Math.PI;function xn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Nt(i,t,e){return Math.max(t,Math.min(e,i))}function ho(i,t){return(i%t+t)%t}function Bh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Gh(i,t,e){return i!==t?(e-i)/(t-i):0}function is(i,t,e){return(1-e)*i+e*t}function kh(i,t,e,n){return is(i,t,1-Math.exp(-e*n))}function Vh(i,t=1){return t-Math.abs(ho(i,t*2)-t)}function zh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Wh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Xh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function qh(i,t){return i+Math.random()*(t-i)}function $h(i){return i*(.5-Math.random())}function Yh(i){i!==void 0&&(ko=i);let t=ko+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kh(i){return i*Ni}function jh(i){return i*hs}function Zh(i){return(i&i-1)===0&&i!==0}function Jh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tu(i,t,e,n,s){const a=Math.cos,r=Math.sin,o=a(e/2),c=r(e/2),l=a((t+n)/2),h=r((t+n)/2),u=a((t-n)/2),p=r((t-n)/2),d=a((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*p,o*l);break;case"YZY":i.set(c*p,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*p,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function en(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Zt(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const bi={DEG2RAD:Ni,RAD2DEG:hs,generateUUID:xn,clamp:Nt,euclideanModulo:ho,mapLinear:Bh,inverseLerp:Gh,lerp:is,damp:kh,pingpong:Vh,smoothstep:zh,smootherstep:Wh,randInt:Xh,randFloat:qh,randFloatSpread:$h,seededRandom:Yh,degToRad:Kh,radToDeg:jh,isPowerOfTwo:Zh,ceilPowerOfTwo:Jh,floorPowerOfTwo:Qh,setQuaternionFromProperEuler:tu,normalize:Zt,denormalize:en};class j{constructor(t=0,e=0){j.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Nt(this.x,t.x,e.x),this.y=Nt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Nt(this.x,t,e),this.y=Nt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Nt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(t,e,n,s,a,r,o,c,l){Ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,c,l)}set(t,e,n,s,a,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],p=n[2],d=n[5],g=n[8],v=s[0],m=s[3],f=s[6],b=s[1],S=s[4],M=s[7],R=s[2],_=s[5],A=s[8];return a[0]=r*v+o*b+c*R,a[3]=r*m+o*S+c*_,a[6]=r*f+o*M+c*A,a[1]=l*v+h*b+u*R,a[4]=l*m+h*S+u*_,a[7]=l*f+h*M+u*A,a[2]=p*v+d*b+g*R,a[5]=p*m+d*S+g*_,a[8]=p*f+d*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-n*a*h+n*o*c+s*a*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*r-o*l,p=o*c-h*a,d=l*a-r*c,g=e*u+n*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*r)*v,t[3]=p*v,t[4]=(h*e-s*c)*v,t[5]=(s*a-o*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+t,-s*l,s*c,-s*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Sa.makeScale(t,e)),this}rotate(t){return this.premultiply(Sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Sa=new Ut;function vl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function eu(){const i=ha("canvas");return i.style.display="block",i}const Vo={};function Kn(i){i in Vo||(Vo[i]=!0,console.warn(i))}function nu(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function iu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function su(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const zo=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wo=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function au(){const i={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Jt&&(s.r=Tn(s.r),s.g=Tn(s.g),s.b=Tn(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Jt&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b))),s},fromWorkingColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},toWorkingColorSpace:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Un?ca:this.spaces[s].transfer},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bi]:{primaries:t,whitePoint:n,transfer:ca,toXYZ:zo,fromXYZ:Wo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:t,whitePoint:n,transfer:Jt,toXYZ:zo,fromXYZ:Wo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}}),i}const qt=au();function Tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Li(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ri;class ru{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ri===void 0&&(ri=ha("canvas")),ri.width=t.width,ri.height=t.height;const n=ri.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ri}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ha("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Tn(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Tn(e[n]/255)*255):e[n]=Tn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ou=0;class uo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=xn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Ea(s[r].image)):a.push(Ea(s[r]))}else a=Ea(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function Ea(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ru.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cu=0;class Le extends ii{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,n=Qn,s=Qn,a=Oe,r=_n,o=nn,c=yn,l=Le.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=xn(),this.name="",this.source=new uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new j(0,0),this.repeat=new j(1,1),this.center=new j(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vr:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case Mr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vr:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case Mr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=al;Le.DEFAULT_ANISOTROPY=1;class te{constructor(t=0,e=0,n=0,s=1){te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const c=t.elements,l=c[0],h=c[4],u=c[8],p=c[1],d=c[5],g=c[9],v=c[2],m=c[6],f=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,M=(d+1)/2,R=(f+1)/2,_=(h+p)/4,A=(u+v)/4,w=(g+m)/4;return S>M&&S>R?S<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(S),s=_/n,a=A/n):M>R?M<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),n=_/s,a=w/s):R<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(R),n=A/a,s=w/a),this.set(n,s,a,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-v)/b,this.z=(p-h)/b,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Nt(this.x,t.x,e.x),this.y=Nt(this.y,t.y,e.y),this.z=Nt(this.z,t.z,e.z),this.w=Nt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Nt(this.x,t,e),this.y=Nt(this.y,t,e),this.z=Nt(this.z,t,e),this.w=Nt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lu extends ii{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Le(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new uo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends lu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ml extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hu extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ni{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const p=a[r+0],d=a[r+1],g=a[r+2],v=a[r+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==p||l!==d||h!==g){let m=1-o;const f=c*p+l*d+h*g+u*v,b=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const R=Math.sqrt(S),_=Math.atan2(R,f*b);m=Math.sin(m*_)/R,o=Math.sin(o*_)/R}const M=o*b;if(c=c*m+p*M,l=l*m+d*M,h=h*m+g*M,u=u*m+v*M,m===1-o){const R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=a[r],p=a[r+1],d=a[r+2],g=a[r+3];return t[e]=o*g+h*u+c*d-l*p,t[e+1]=c*g+h*p+l*u-o*d,t[e+2]=l*g+h*d+o*p-c*u,t[e+3]=h*g-o*u-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(a/2),p=c(n/2),d=c(s/2),g=c(a/2);switch(r){case"XYZ":this._x=p*h*u+l*d*g,this._y=l*d*u-p*h*g,this._z=l*h*g+p*d*u,this._w=l*h*u-p*d*g;break;case"YXZ":this._x=p*h*u+l*d*g,this._y=l*d*u-p*h*g,this._z=l*h*g-p*d*u,this._w=l*h*u+p*d*g;break;case"ZXY":this._x=p*h*u-l*d*g,this._y=l*d*u+p*h*g,this._z=l*h*g+p*d*u,this._w=l*h*u-p*d*g;break;case"ZYX":this._x=p*h*u-l*d*g,this._y=l*d*u+p*h*g,this._z=l*h*g-p*d*u,this._w=l*h*u+p*d*g;break;case"YZX":this._x=p*h*u+l*d*g,this._y=l*d*u+p*h*g,this._z=l*h*g-p*d*u,this._w=l*h*u-p*d*g;break;case"XZY":this._x=p*h*u-l*d*g,this._y=l*d*u-p*h*g,this._z=l*h*g+p*d*u,this._w=l*h*u+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(a-l)*d,this._z=(r-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(a-l)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(r-s)/d,this._x=(a+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Nt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*o+s*l-a*c,this._y=s*h+r*c+a*o-n*l,this._z=a*h+r*l+n*c-s*o,this._w=r*h-n*o-s*c-a*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*a+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=r*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=a*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*s-o*n),h=2*(o*e-a*s),u=2*(a*n-r*e);return this.x=e+c*l+r*u-o*h,this.y=n+c*h+o*l-a*u,this.z=s+c*u+a*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Nt(this.x,t.x,e.x),this.y=Nt(this.y,t.y,e.y),this.z=Nt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Nt(this.x,t,e),this.y=Nt(this.y,t,e),this.z=Nt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=s*c-a*o,this.y=a*r-n*c,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ba.copy(this).projectOnVector(t),this.sub(ba)}reflect(t){return this.sub(ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Nt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ba=new D,Xo=new ni;class fs{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,je):je.fromBufferAttribute(a,r),je.applyMatrix4(t.matrixWorld),this.expandByPoint(je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ts.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ts.copy(n.boundingBox)),Ts.applyMatrix4(t.matrixWorld),this.union(Ts)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,je),je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xi),ys.subVectors(this.max,Xi),oi.subVectors(t.a,Xi),ci.subVectors(t.b,Xi),li.subVectors(t.c,Xi),En.subVectors(ci,oi),bn.subVectors(li,ci),zn.subVectors(oi,li);let e=[0,-En.z,En.y,0,-bn.z,bn.y,0,-zn.z,zn.y,En.z,0,-En.x,bn.z,0,-bn.x,zn.z,0,-zn.x,-En.y,En.x,0,-bn.y,bn.x,0,-zn.y,zn.x,0];return!Da(e,oi,ci,li,ys)||(e=[1,0,0,0,1,0,0,0,1],!Da(e,oi,ci,li,ys))?!1:(Ss.crossVectors(En,bn),e=[Ss.x,Ss.y,Ss.z],Da(e,oi,ci,li,ys))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const un=[new D,new D,new D,new D,new D,new D,new D,new D],je=new D,Ts=new fs,oi=new D,ci=new D,li=new D,En=new D,bn=new D,zn=new D,Xi=new D,ys=new D,Ss=new D,Wn=new D;function Da(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Wn.fromArray(i,a);const o=s.x*Math.abs(Wn.x)+s.y*Math.abs(Wn.y)+s.z*Math.abs(Wn.z),c=t.dot(Wn),l=e.dot(Wn),h=n.dot(Wn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const uu=new fs,qi=new D,Aa=new D;class ps{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):uu.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qi.subVectors(t,this.center);const e=qi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Aa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qi.copy(t.center).add(Aa)),this.expandByPoint(qi.copy(t.center).sub(Aa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const dn=new D,Ca=new D,Es=new D,Dn=new D,wa=new D,bs=new D,Ra=new D;class ms{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(dn.copy(this.origin).addScaledVector(this.direction,e),dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ca.copy(t).add(e).multiplyScalar(.5),Es.copy(e).sub(t).normalize(),Dn.copy(this.origin).sub(Ca);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Es),o=Dn.dot(this.direction),c=-Dn.dot(Es),l=Dn.lengthSq(),h=Math.abs(1-r*r);let u,p,d,g;if(h>0)if(u=r*c-o,p=r*o-c,g=a*h,u>=0)if(p>=-g)if(p<=g){const v=1/h;u*=v,p*=v,d=u*(u+r*p+2*o)+p*(r*u+p+2*c)+l}else p=a,u=Math.max(0,-(r*p+o)),d=-u*u+p*(p+2*c)+l;else p=-a,u=Math.max(0,-(r*p+o)),d=-u*u+p*(p+2*c)+l;else p<=-g?(u=Math.max(0,-(-r*a+o)),p=u>0?-a:Math.min(Math.max(-a,-c),a),d=-u*u+p*(p+2*c)+l):p<=g?(u=0,p=Math.min(Math.max(-a,-c),a),d=p*(p+2*c)+l):(u=Math.max(0,-(r*a+o)),p=u>0?a:Math.min(Math.max(-a,-c),a),d=-u*u+p*(p+2*c)+l);else p=r>0?-a:a,u=Math.max(0,-(r*p+o)),d=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ca).addScaledVector(Es,p),d}intersectSphere(t,e){dn.subVectors(t.center,this.origin);const n=dn.dot(this.direction),s=dn.dot(dn)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(a=(t.min.y-p.y)*h,r=(t.max.y-p.y)*h):(a=(t.max.y-p.y)*h,r=(t.min.y-p.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,dn)!==null}intersectTriangle(t,e,n,s,a){wa.subVectors(e,t),bs.subVectors(n,t),Ra.crossVectors(wa,bs);let r=this.direction.dot(Ra),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Dn.subVectors(this.origin,t);const c=o*this.direction.dot(bs.crossVectors(Dn,bs));if(c<0)return null;const l=o*this.direction.dot(wa.cross(Dn));if(l<0||c+l>r)return null;const h=-o*Dn.dot(Ra);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,n,s,a,r,o,c,l,h,u,p,d,g,v,m){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,c,l,h,u,p,d,g,v,m)}set(t,e,n,s,a,r,o,c,l,h,u,p,d,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=a,f[5]=r,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/hi.setFromMatrixColumn(t,0).length(),a=1/hi.setFromMatrixColumn(t,1).length(),r=1/hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const p=r*h,d=r*u,g=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=p-v*l,e[9]=-o*c,e[2]=v-p*l,e[6]=g+d*l,e[10]=r*c}else if(t.order==="YXZ"){const p=c*h,d=c*u,g=l*h,v=l*u;e[0]=p+v*o,e[4]=g*o-d,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=d*o-g,e[6]=v+p*o,e[10]=r*c}else if(t.order==="ZXY"){const p=c*h,d=c*u,g=l*h,v=l*u;e[0]=p-v*o,e[4]=-r*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=r*h,e[9]=v-p*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const p=r*h,d=r*u,g=o*h,v=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=p*l+v,e[1]=c*u,e[5]=v*l+p,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const p=r*c,d=r*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-p*u,e[8]=g*u+d,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=p-v*u}else if(t.order==="XZY"){const p=r*c,d=r*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=p*u+v,e[5]=r*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(du,t,fu)}lookAt(t,e,n){const s=this.elements;return He.subVectors(t,e),He.lengthSq()===0&&(He.z=1),He.normalize(),An.crossVectors(n,He),An.lengthSq()===0&&(Math.abs(n.z)===1?He.x+=1e-4:He.z+=1e-4,He.normalize(),An.crossVectors(n,He)),An.normalize(),Ds.crossVectors(He,An),s[0]=An.x,s[4]=Ds.x,s[8]=He.x,s[1]=An.y,s[5]=Ds.y,s[9]=He.y,s[2]=An.z,s[6]=Ds.z,s[10]=He.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],p=n[9],d=n[13],g=n[2],v=n[6],m=n[10],f=n[14],b=n[3],S=n[7],M=n[11],R=n[15],_=s[0],A=s[4],w=s[8],E=s[12],T=s[1],L=s[5],G=s[9],B=s[13],W=s[2],K=s[6],z=s[10],J=s[14],V=s[3],at=s[7],ut=s[11],Tt=s[15];return a[0]=r*_+o*T+c*W+l*V,a[4]=r*A+o*L+c*K+l*at,a[8]=r*w+o*G+c*z+l*ut,a[12]=r*E+o*B+c*J+l*Tt,a[1]=h*_+u*T+p*W+d*V,a[5]=h*A+u*L+p*K+d*at,a[9]=h*w+u*G+p*z+d*ut,a[13]=h*E+u*B+p*J+d*Tt,a[2]=g*_+v*T+m*W+f*V,a[6]=g*A+v*L+m*K+f*at,a[10]=g*w+v*G+m*z+f*ut,a[14]=g*E+v*B+m*J+f*Tt,a[3]=b*_+S*T+M*W+R*V,a[7]=b*A+S*L+M*K+R*at,a[11]=b*w+S*G+M*z+R*ut,a[15]=b*E+S*B+M*J+R*Tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],p=t[10],d=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+a*c*u-s*l*u-a*o*p+n*l*p+s*o*d-n*c*d)+v*(+e*c*d-e*l*p+a*r*p-s*r*d+s*l*h-a*c*h)+m*(+e*l*u-e*o*d-a*r*u+n*r*d+a*o*h-n*l*h)+f*(-s*o*h-e*c*u+e*o*p+s*r*u-n*r*p+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],p=t[10],d=t[11],g=t[12],v=t[13],m=t[14],f=t[15],b=u*m*l-v*p*l+v*c*d-o*m*d-u*c*f+o*p*f,S=g*p*l-h*m*l-g*c*d+r*m*d+h*c*f-r*p*f,M=h*v*l-g*u*l+g*o*d-r*v*d-h*o*f+r*u*f,R=g*u*c-h*v*c-g*o*p+r*v*p+h*o*m-r*u*m,_=e*b+n*S+s*M+a*R;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/_;return t[0]=b*A,t[1]=(v*p*a-u*m*a-v*s*d+n*m*d+u*s*f-n*p*f)*A,t[2]=(o*m*a-v*c*a+v*s*l-n*m*l-o*s*f+n*c*f)*A,t[3]=(u*c*a-o*p*a-u*s*l+n*p*l+o*s*d-n*c*d)*A,t[4]=S*A,t[5]=(h*m*a-g*p*a+g*s*d-e*m*d-h*s*f+e*p*f)*A,t[6]=(g*c*a-r*m*a-g*s*l+e*m*l+r*s*f-e*c*f)*A,t[7]=(r*p*a-h*c*a+h*s*l-e*p*l-r*s*d+e*c*d)*A,t[8]=M*A,t[9]=(g*u*a-h*v*a-g*n*d+e*v*d+h*n*f-e*u*f)*A,t[10]=(r*v*a-g*o*a+g*n*l-e*v*l-r*n*f+e*o*f)*A,t[11]=(h*o*a-r*u*a-h*n*l+e*u*l+r*n*d-e*o*d)*A,t[12]=R*A,t[13]=(h*v*s-g*u*s+g*n*p-e*v*p-h*n*m+e*u*m)*A,t[14]=(g*o*s-r*v*s-g*n*c+e*v*c+r*n*m-e*o*m)*A,t[15]=(r*u*s-h*o*s+h*n*c-e*u*c-r*n*p+e*o*p)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,c=t.z,l=a*r,h=a*o;return this.set(l*r+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*r,0,l*c-s*o,h*c+s*r,a*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,h=r+r,u=o+o,p=a*l,d=a*h,g=a*u,v=r*h,m=r*u,f=o*u,b=c*l,S=c*h,M=c*u,R=n.x,_=n.y,A=n.z;return s[0]=(1-(v+f))*R,s[1]=(d+M)*R,s[2]=(g-S)*R,s[3]=0,s[4]=(d-M)*_,s[5]=(1-(p+f))*_,s[6]=(m+b)*_,s[7]=0,s[8]=(g+S)*A,s[9]=(m-b)*A,s[10]=(1-(p+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let a=hi.set(s[0],s[1],s[2]).length();const r=hi.set(s[4],s[5],s[6]).length(),o=hi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],Ze.copy(this);const l=1/a,h=1/r,u=1/o;return Ze.elements[0]*=l,Ze.elements[1]*=l,Ze.elements[2]*=l,Ze.elements[4]*=h,Ze.elements[5]*=h,Ze.elements[6]*=h,Ze.elements[8]*=u,Ze.elements[9]*=u,Ze.elements[10]*=u,e.setFromRotationMatrix(Ze),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,s,a,r,o=Mn){const c=this.elements,l=2*a/(e-t),h=2*a/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s);let d,g;if(o===Mn)d=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===la)d=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Mn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(r-a),p=(e+t)*l,d=(n+s)*h;let g,v;if(o===Mn)g=(r+a)*u,v=-2*u;else if(o===la)g=a*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const hi=new D,Ze=new ee,du=new D(0,0,0),fu=new D(1,1,1),An=new D,Ds=new D,He=new D,qo=new ee,$o=new ni;class cn{constructor(t=0,e=0,n=0,s=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Nt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $o.setFromEuler(this),this.setFromQuaternion($o,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class fo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pu=0;const Yo=new D,ui=new ni,fn=new ee,As=new D,$i=new D,mu=new D,gu=new ni,Ko=new D(1,0,0),jo=new D(0,1,0),Zo=new D(0,0,1),Jo={type:"added"},_u={type:"removed"},di={type:"childadded",child:null},Na={type:"childremoved",child:null};class me extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=me.DEFAULT_UP.clone();const t=new D,e=new cn,n=new ni,s=new D(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Ut}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.multiply(ui),this}rotateOnWorldAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.premultiply(ui),this}rotateX(t){return this.rotateOnAxis(Ko,t)}rotateY(t){return this.rotateOnAxis(jo,t)}rotateZ(t){return this.rotateOnAxis(Zo,t)}translateOnAxis(t,e){return Yo.copy(t).applyQuaternion(this.quaternion),this.position.add(Yo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ko,t)}translateY(t){return this.translateOnAxis(jo,t)}translateZ(t){return this.translateOnAxis(Zo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?As.copy(t):As.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),$i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt($i,As,this.up):fn.lookAt(As,$i,this.up),this.quaternion.setFromRotationMatrix(fn),s&&(fn.extractRotation(s.matrixWorld),ui.setFromRotationMatrix(fn),this.quaternion.premultiply(ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jo),di.child=t,this.dispatchEvent(di),di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_u),Na.child=t,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jo),di.child=t,this.dispatchEvent(di),di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,t,mu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,gu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];a(t.shapes,u)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),p=r(t.skeletons),d=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}me.DEFAULT_UP=new D(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Je=new D,pn=new D,La=new D,mn=new D,fi=new D,pi=new D,Qo=new D,Ua=new D,Pa=new D,Ia=new D,Oa=new te,Fa=new te,Ha=new te;class Ve{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Je.subVectors(t,e),s.cross(Je);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){Je.subVectors(s,e),pn.subVectors(n,e),La.subVectors(t,e);const r=Je.dot(Je),o=Je.dot(pn),c=Je.dot(La),l=pn.dot(pn),h=pn.dot(La),u=r*l-o*o;if(u===0)return a.set(0,0,0),null;const p=1/u,d=(l*c-o*h)*p,g=(r*h-o*c)*p;return a.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(t,e,n,s,a,r,o,c){return this.getBarycoord(t,e,n,s,mn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,mn.x),c.addScaledVector(r,mn.y),c.addScaledVector(o,mn.z),c)}static getInterpolatedAttribute(t,e,n,s,a,r){return Oa.setScalar(0),Fa.setScalar(0),Ha.setScalar(0),Oa.fromBufferAttribute(t,e),Fa.fromBufferAttribute(t,n),Ha.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Oa,a.x),r.addScaledVector(Fa,a.y),r.addScaledVector(Ha,a.z),r}static isFrontFacing(t,e,n,s){return Je.subVectors(n,e),pn.subVectors(t,e),Je.cross(pn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Je.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),Je.cross(pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ve.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ve.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return Ve.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return Ve.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ve.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;fi.subVectors(s,n),pi.subVectors(a,n),Ua.subVectors(t,n);const c=fi.dot(Ua),l=pi.dot(Ua);if(c<=0&&l<=0)return e.copy(n);Pa.subVectors(t,s);const h=fi.dot(Pa),u=pi.dot(Pa);if(h>=0&&u<=h)return e.copy(s);const p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(fi,r);Ia.subVectors(t,a);const d=fi.dot(Ia),g=pi.dot(Ia);if(g>=0&&d<=g)return e.copy(a);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(pi,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Qo.subVectors(a,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Qo,o);const f=1/(m+v+p);return r=v*f,o=p*f,e.copy(n).addScaledVector(fi,r).addScaledVector(pi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const xl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function Ba(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=ho(t,1),e=Nt(e,0,1),n=Nt(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Ba(r,a,t+1/3),this.g=Ba(r,a,t),this.b=Ba(r,a,t-1/3)}return qt.toWorkingColorSpace(this,s),this}setStyle(t,e=ye){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){const n=xl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Tn(t.r),this.g=Tn(t.g),this.b=Tn(t.b),this}copyLinearToSRGB(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return qt.fromWorkingColorSpace(be.copy(this),t),Math.round(Nt(be.r*255,0,255))*65536+Math.round(Nt(be.g*255,0,255))*256+Math.round(Nt(be.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(be.copy(this),e);const n=be.r,s=be.g,a=be.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const u=r-o;switch(l=h<=.5?u/(r+o):u/(2-r-o),r){case n:c=(s-a)/u+(s<a?6:0);break;case s:c=(a-n)/u+2;break;case a:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(be.copy(this),e),t.r=be.r,t.g=be.g,t.b=be.b,t}getStyle(t=ye){qt.fromWorkingColorSpace(be.copy(this),t);const e=be.r,n=be.g,s=be.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(Cs);const n=is(Cn.h,Cs.h,e),s=is(Cn.s,Cs.s,e),a=is(Cn.l,Cs.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const be=new Ot;Ot.NAMES=xl;let vu=0;class Gn extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=xn(),this.name="",this.type="Material",this.blending=On,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=or,this.blendDst=cr,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ai,this.stencilZFail=ai,this.stencilZPass=ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==On&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==or&&(n.blendSrc=this.blendSrc),this.blendDst!==cr&&(n.blendDst=this.blendDst),this.blendEquation!==Zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class we extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const fe=new D,ws=new j;let Mu=0;class ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qr,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ws.fromBufferAttribute(this,e),ws.applyMatrix3(t),this.setXY(e,ws.x,ws.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix3(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix4(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyNormalMatrix(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.transformDirection(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=en(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Zt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=en(e,this.array)),e}setX(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=en(e,this.array)),e}setY(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=en(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=en(e,this.array)),e}setW(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array),s=Zt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array),s=Zt(s,this.array),a=Zt(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qr&&(t.usage=this.usage),t}}class Tl extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class yl extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Vt extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let xu=0;const $e=new ee,Ga=new me,mi=new D,Be=new fs,Yi=new fs,ve=new D;class ue extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vl(t)?yl:Tl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ut().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $e.makeRotationFromQuaternion(t),this.applyMatrix4($e),this}rotateX(t){return $e.makeRotationX(t),this.applyMatrix4($e),this}rotateY(t){return $e.makeRotationY(t),this.applyMatrix4($e),this}rotateZ(t){return $e.makeRotationZ(t),this.applyMatrix4($e),this}translate(t,e,n){return $e.makeTranslation(t,e,n),this.applyMatrix4($e),this}scale(t,e,n){return $e.makeScale(t,e,n),this.applyMatrix4($e),this}lookAt(t){return Ga.lookAt(t),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mi).negate(),this.translate(mi.x,mi.y,mi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Vt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];Be.setFromBufferAttribute(a),this.morphTargetsRelative?(ve.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(ve),ve.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(ve)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Yi.setFromBufferAttribute(o),this.morphTargetsRelative?(ve.addVectors(Be.min,Yi.min),Be.expandByPoint(ve),ve.addVectors(Be.max,Yi.max),Be.expandByPoint(ve)):(Be.expandByPoint(Yi.min),Be.expandByPoint(Yi.max))}Be.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)ve.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(ve));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ve.fromBufferAttribute(o,l),c&&(mi.fromBufferAttribute(t,l),ve.add(mi)),s=Math.max(s,n.distanceToSquared(ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let w=0;w<n.count;w++)o[w]=new D,c[w]=new D;const l=new D,h=new D,u=new D,p=new j,d=new j,g=new j,v=new D,m=new D;function f(w,E,T){l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,T),p.fromBufferAttribute(a,w),d.fromBufferAttribute(a,E),g.fromBufferAttribute(a,T),h.sub(l),u.sub(l),d.sub(p),g.sub(p);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),o[w].add(v),o[E].add(v),o[T].add(v),c[w].add(m),c[E].add(m),c[T].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let w=0,E=b.length;w<E;++w){const T=b[w],L=T.start,G=T.count;for(let B=L,W=L+G;B<W;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const S=new D,M=new D,R=new D,_=new D;function A(w){R.fromBufferAttribute(s,w),_.copy(R);const E=o[w];S.copy(E),S.sub(R.multiplyScalar(R.dot(E))).normalize(),M.crossVectors(_,E);const L=M.dot(c[w])<0?-1:1;r.setXYZW(w,S.x,S.y,S.z,L)}for(let w=0,E=b.length;w<E;++w){const T=b[w],L=T.start,G=T.count;for(let B=L,W=L+G;B<W;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);const s=new D,a=new D,r=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let p=0,d=t.count;p<d;p+=3){const g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),a.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ve.fromBufferAttribute(t,e),ve.normalize(),t.setXYZ(e,ve.x,ve.y,ve.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,p=new l.constructor(c.length*h);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let f=0;f<h;f++)p[g++]=l[d++]}return new ze(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ue,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){const p=l[h],d=t(p,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],u=a[l];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tc=new ee,Xn=new ms,Rs=new ps,ec=new D,Ns=new D,Ls=new D,Us=new D,ka=new D,Ps=new D,nc=new D,Is=new D;class xt extends me{constructor(t=new ue,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){Ps.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],u=a[c];h!==0&&(ka.fromBufferAttribute(u,t),r?Ps.addScaledVector(ka,h):Ps.addScaledVector(ka.sub(e),h))}e.add(Ps)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rs.copy(n.boundingSphere),Rs.applyMatrix4(a),Xn.copy(t.ray).recast(t.near),!(Rs.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(Rs,ec)===null||Xn.origin.distanceToSquared(ec)>(t.far-t.near)**2))&&(tc.copy(a).invert(),Xn.copy(t.ray).applyMatrix4(tc),!(n.boundingBox!==null&&Xn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xn)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,p=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=p.length;g<v;g++){const m=p[g],f=r[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=b,R=S;M<R;M+=3){const _=o.getX(M),A=o.getX(M+1),w=o.getX(M+2);s=Os(this,f,t,n,l,h,u,_,A,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,f=v;m<f;m+=3){const b=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=Os(this,r,t,n,l,h,u,b,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=p.length;g<v;g++){const m=p[g],f=r[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=b,R=S;M<R;M+=3){const _=M,A=M+1,w=M+2;s=Os(this,f,t,n,l,h,u,_,A,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,f=v;m<f;m+=3){const b=m,S=m+1,M=m+2;s=Os(this,r,t,n,l,h,u,b,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Tu(i,t,e,n,s,a,r,o){let c;if(t.side===Ne?c=n.intersectTriangle(r,a,s,!0,o):c=n.intersectTriangle(s,a,r,t.side===Bn,o),c===null)return null;Is.copy(o),Is.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Is);return l<e.near||l>e.far?null:{distance:l,point:Is.clone(),object:i}}function Os(i,t,e,n,s,a,r,o,c,l){i.getVertexPosition(o,Ns),i.getVertexPosition(c,Ls),i.getVertexPosition(l,Us);const h=Tu(i,t,e,n,Ns,Ls,Us,nc);if(h){const u=new D;Ve.getBarycoord(nc,Ns,Ls,Us,u),s&&(h.uv=Ve.getInterpolatedAttribute(s,o,c,l,u,new j)),a&&(h.uv1=Ve.getInterpolatedAttribute(a,o,c,l,u,new j)),r&&(h.normal=Ve.getInterpolatedAttribute(r,o,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a:o,b:c,c:l,normal:new D,materialIndex:0};Ve.getNormal(Ns,Ls,Us,p.normal),h.face=p,h.barycoord=u}return h}class on extends ue{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],u=[];let p=0,d=0;g("z","y","x",-1,-1,n,e,t,r,a,0),g("z","y","x",1,-1,n,e,-t,r,a,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,a,4),g("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function g(v,m,f,b,S,M,R,_,A,w,E){const T=M/A,L=R/w,G=M/2,B=R/2,W=_/2,K=A+1,z=w+1;let J=0,V=0;const at=new D;for(let ut=0;ut<z;ut++){const Tt=ut*L-B;for(let Ft=0;Ft<K;Ft++){const ne=Ft*T-G;at[v]=ne*b,at[m]=Tt*S,at[f]=W,l.push(at.x,at.y,at.z),at[v]=0,at[m]=0,at[f]=_>0?1:-1,h.push(at.x,at.y,at.z),u.push(Ft/A),u.push(1-ut/w),J+=1}}for(let ut=0;ut<w;ut++)for(let Tt=0;Tt<A;Tt++){const Ft=p+Tt+K*ut,ne=p+Tt+K*(ut+1),q=p+(Tt+1)+K*(ut+1),et=p+(Tt+1)+K*ut;c.push(Ft,ne,et),c.push(ne,q,et),V+=6}o.addGroup(d,V,E),d+=V,p+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ce(i){const t={};for(let e=0;e<i.length;e++){const n=Gi(i[e]);for(const s in n)t[s]=n[s]}return t}function yu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}const Su={clone:Gi,merge:Ce};var Eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ln extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eu,this.fragmentShader=bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=yu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class El extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Mn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const wn=new D,ic=new j,sc=new j;class ke extends El{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ni*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(Ni*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wn.x,wn.y).multiplyScalar(-t/wn.z),wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wn.x,wn.y).multiplyScalar(-t/wn.z)}getViewSize(t,e){return this.getViewBounds(t,ic,sc),e.subVectors(sc,ic)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ni*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const gi=-90,_i=1;class Du extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ke(gi,_i,t,e);s.layers=this.layers,this.add(s);const a=new ke(gi,_i,t,e);a.layers=this.layers,this.add(a);const r=new ke(gi,_i,t,e);r.layers=this.layers,this.add(r);const o=new ke(gi,_i,t,e);o.layers=this.layers,this.add(o);const c=new ke(gi,_i,t,e);c.layers=this.layers,this.add(c);const l=new ke(gi,_i,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===la)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,a),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class bl extends Le{constructor(t,e,n,s,a,r,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ii,super(t,e,n,s,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Au extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new bl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Oe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new on(5,5,5),a=new ln({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:In});a.uniforms.tEquirect.value=e;const r=new xt(s,a),o=e.minFilter;return e.minFilter===_n&&(e.minFilter=Oe),new Du(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}class Te extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cu={type:"move"};class Va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),f=this._getHandJoint(l,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&p>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class po{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new po(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Dl extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qr,this.updateRanges=[],this.version=0,this.uuid=xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ae=new D;class ua{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=en(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Zt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=en(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=en(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=en(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=en(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array),s=Zt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array),s=Zt(s,this.array),a=Zt(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ua(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Di extends Gn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let vi;const Ki=new D,Mi=new D,xi=new D,Ti=new j,ji=new j,Al=new ee,Fs=new D,Zi=new D,Hs=new D,ac=new j,za=new j,rc=new j;class Ji extends me{constructor(t=new Di){if(super(),this.isSprite=!0,this.type="Sprite",vi===void 0){vi=new ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wu(e,5);vi.setIndex([0,1,2,0,2,3]),vi.setAttribute("position",new ua(n,3,0,!1)),vi.setAttribute("uv",new ua(n,2,3,!1))}this.geometry=vi,this.material=t,this.center=new j(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mi.setFromMatrixScale(this.matrixWorld),Al.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mi.multiplyScalar(-xi.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const r=this.center;Bs(Fs.set(-.5,-.5,0),xi,r,Mi,s,a),Bs(Zi.set(.5,-.5,0),xi,r,Mi,s,a),Bs(Hs.set(.5,.5,0),xi,r,Mi,s,a),ac.set(0,0),za.set(1,0),rc.set(1,1);let o=t.ray.intersectTriangle(Fs,Zi,Hs,!1,Ki);if(o===null&&(Bs(Zi.set(-.5,.5,0),xi,r,Mi,s,a),za.set(0,1),o=t.ray.intersectTriangle(Fs,Hs,Zi,!1,Ki),o===null))return;const c=t.ray.origin.distanceTo(Ki);c<t.near||c>t.far||e.push({distance:c,point:Ki.clone(),uv:Ve.getInterpolation(Ki,Fs,Zi,Hs,ac,za,rc,new j),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Bs(i,t,e,n,s,a){Ti.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ji.x=a*Ti.x-s*Ti.y,ji.y=s*Ti.x+a*Ti.y):ji.copy(Ti),i.copy(t),i.x+=ji.x,i.y+=ji.y,i.applyMatrix4(Al)}const Wa=new D,Ru=new D,Nu=new Ut;class Nn{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Wa.subVectors(n,e).cross(Ru.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Wa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Nu.getNormalMatrix(t),s=this.coplanarPoint(Wa).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qn=new ps,Gs=new D;class mo{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,a=new Nn,r=new Nn){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn){const n=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],p=s[7],d=s[8],g=s[9],v=s[10],m=s[11],f=s[12],b=s[13],S=s[14],M=s[15];if(n[0].setComponents(c-a,p-l,m-d,M-f).normalize(),n[1].setComponents(c+a,p+l,m+d,M+f).normalize(),n[2].setComponents(c+r,p+h,m+g,M+b).normalize(),n[3].setComponents(c-r,p-h,m-g,M-b).normalize(),n[4].setComponents(c-o,p-u,m-v,M-S).normalize(),e===Mn)n[5].setComponents(c+o,p+u,m+v,M+S).normalize();else if(e===la)n[5].setComponents(o,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(t){return qn.center.set(0,0,0),qn.radius=.7071067811865476,qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Gs.x=s.normal.x>0?t.max.x:t.min.x,Gs.y=s.normal.y>0?t.max.y:t.min.y,Gs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class aa extends Gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const da=new D,fa=new D,oc=new ee,Qi=new ms,ks=new ps,Xa=new D,cc=new D;class Lu extends me{constructor(t=new ue,e=new aa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,a=e.count;s<a;s++)da.fromBufferAttribute(e,s-1),fa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=da.distanceTo(fa);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(s),ks.radius+=a,t.ray.intersectsSphere(ks)===!1)return;oc.copy(s).invert(),Qi.copy(t.ray).applyMatrix4(oc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){const d=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=d,m=g-1;v<m;v+=l){const f=h.getX(v),b=h.getX(v+1),S=Vs(this,t,Qi,c,f,b,v);S&&e.push(S)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(d),f=Vs(this,t,Qi,c,v,m,g-1);f&&e.push(f)}}else{const d=Math.max(0,r.start),g=Math.min(p.count,r.start+r.count);for(let v=d,m=g-1;v<m;v+=l){const f=Vs(this,t,Qi,c,v,v+1,v);f&&e.push(f)}if(this.isLineLoop){const v=Vs(this,t,Qi,c,g-1,d,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Vs(i,t,e,n,s,a,r){const o=i.geometry.attributes.position;if(da.fromBufferAttribute(o,s),fa.fromBufferAttribute(o,a),e.distanceSqToSegment(da,fa,Xa,cc)>n)return;Xa.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Xa);if(!(l<t.near||l>t.far))return{distance:l,point:cc.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const lc=new D,hc=new D;class qa extends Lu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,a=e.count;s<a;s+=2)lc.fromBufferAttribute(e,s),hc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+lc.distanceTo(hc);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $r extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const uc=new ee,Yr=new ms,zs=new ps,Ws=new D;class dc extends me{constructor(t=new ue,e=new $r){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(s),zs.radius+=a,t.ray.intersectsSphere(zs)===!1)return;uc.copy(s).invert(),Yr.copy(t.ray).applyMatrix4(uc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const p=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let g=p,v=d;g<v;g++){const m=l.getX(g);Ws.fromBufferAttribute(u,m),fc(Ws,m,c,s,t,e,this)}}else{const p=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let g=p,v=d;g<v;g++)Ws.fromBufferAttribute(u,g),fc(Ws,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function fc(i,t,e,n,s,a,r){const o=Yr.distanceSqToPoint(i);if(o<e){const c=new D;Yr.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class gs extends Le{constructor(t,e,n,s,a,r,o,c,l){super(t,e,n,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cl extends Le{constructor(t,e,n,s,a,r,o,c,l,h=Ri){if(h!==Ri&&h!==Hi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ri&&(n=ti),n===void 0&&h===Hi&&(n=Fi),super(null,s,a,r,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:an,this.minFilter=c!==void 0?c:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new uo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Sn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(s),e.push(a),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,c=a-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-r,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(a-1);const h=n[s],p=n[s+1]-h,d=(r-h)/p;return(s+d)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),c=e||(r.isVector2?new j:new D);return c.copy(o).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,s=[],a=[],r=[],o=new D,c=new ee;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new D)}a[0]=new D,r[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let d=1;d<=t;d++){if(a[d]=a[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Nt(s[d-1].dot(s[d]),-1,1));a[d].applyMatrix4(c.makeRotationAxis(o,g))}r[d].crossVectors(s[d],a[d])}if(e===!0){let d=Math.acos(Nt(a[0].dot(a[t]),-1,1));d/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(d=-d);for(let g=1;g<=t;g++)a[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class wl extends Sn{constructor(t=0,e=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new j){const n=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+t*a;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*h-d*u+this.aX,l=p*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Uu extends wl{constructor(t,e,n,s,a,r){super(t,e,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function go(){let i=0,t=0,e=0,n=0;function s(a,r,o,c){i=a,t=o,e=-3*a+3*r-2*o-c,n=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){s(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,h,u){let p=(r-a)/l-(o-a)/(l+h)+(o-r)/h,d=(o-r)/h-(c-r)/(h+u)+(c-o)/u;p*=h,d*=h,s(r,o,p,d)},calc:function(a){const r=a*a,o=r*a;return i+t*a+e*r+n*o}}}const Xs=new D,$a=new go,Ya=new go,Ka=new go;class Kr extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%a]:(Xs.subVectors(s[0],s[1]).add(s[0]),l=Xs);const u=s[o%a],p=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(Xs.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=Xs),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),$a.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,g,v,m),Ya.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,g,v,m),Ka.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&($a.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),Ya.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),Ka.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return n.set($a.calc(c),Ya.calc(c),Ka.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function pc(i,t,e,n,s){const a=(n-t)*.5,r=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+a+r)*c+(-3*e+3*n-2*a-r)*o+a*i+e}function Pu(i,t){const e=1-i;return e*e*t}function Iu(i,t){return 2*(1-i)*i*t}function Ou(i,t){return i*i*t}function ss(i,t,e,n){return Pu(i,t)+Iu(i,e)+Ou(i,n)}function Fu(i,t){const e=1-i;return e*e*e*t}function Hu(i,t){const e=1-i;return 3*e*e*i*t}function Bu(i,t){return 3*(1-i)*i*i*t}function Gu(i,t){return i*i*i*t}function as(i,t,e,n,s){return Fu(i,t)+Hu(i,e)+Bu(i,n)+Gu(i,s)}class ku extends Sn{constructor(t=new j,e=new j,n=new j,s=new j){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new j){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(as(t,s.x,a.x,r.x,o.x),as(t,s.y,a.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vu extends Sn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(as(t,s.x,a.x,r.x,o.x),as(t,s.y,a.y,r.y,o.y),as(t,s.z,a.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zu extends Sn{constructor(t=new j,e=new j){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new j){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rl extends Sn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wu extends Sn{constructor(t=new j,e=new j,n=new j){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new j){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(ss(t,s.x,a.x,r.x),ss(t,s.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rs extends Sn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(ss(t,s.x,a.x,r.x),ss(t,s.y,a.y,r.y),ss(t,s.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xu extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new j){const n=e,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(pc(o,c.x,l.x,h.x,u.x),pc(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new j().fromArray(s))}return this}}var qu=Object.freeze({__proto__:null,ArcCurve:Uu,CatmullRomCurve3:Kr,CubicBezierCurve:ku,CubicBezierCurve3:Vu,EllipseCurve:wl,LineCurve:zu,LineCurve3:Rl,QuadraticBezierCurve:Wu,QuadraticBezierCurve3:rs,SplineCurve:Xu});class pa extends ue{constructor(t=[new j(0,-.5),new j(.5,0),new j(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Nt(s,0,Math.PI*2);const a=[],r=[],o=[],c=[],l=[],h=1/e,u=new D,p=new j,d=new D,g=new D,v=new D;let m=0,f=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,f=t[b+1].y-t[b].y,d.x=f*1,d.y=-m,d.z=f*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[b+1].x-t[b].x,f=t[b+1].y-t[b].y,d.x=f*1,d.y=-m,d.z=f*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let b=0;b<=e;b++){const S=n+b*h*s,M=Math.sin(S),R=Math.cos(S);for(let _=0;_<=t.length-1;_++){u.x=t[_].x*M,u.y=t[_].y,u.z=t[_].x*R,r.push(u.x,u.y,u.z),p.x=b/e,p.y=_/(t.length-1),o.push(p.x,p.y);const A=c[3*_+0]*M,w=c[3*_+1],E=c[3*_+0]*R;l.push(A,w,E)}}for(let b=0;b<e;b++)for(let S=0;S<t.length-1;S++){const M=S+b*t.length,R=M,_=M+t.length,A=M+t.length+1,w=M+1;a.push(R,_,w),a.push(A,w,_)}this.setIndex(a),this.setAttribute("position",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2)),this.setAttribute("normal",new Vt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pa(t.points,t.segments,t.phiStart,t.phiLength)}}class _o extends ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],c=[],l=new D,h=new j;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[p]/t+1)/2,h.y=(r[p+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _o(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class vo extends ue{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],p=[],d=[];let g=0;const v=[],m=n/2;let f=0;b(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(p,3)),this.setAttribute("uv",new Vt(d,2));function b(){const M=new D,R=new D;let _=0;const A=(e-t)/n;for(let w=0;w<=a;w++){const E=[],T=w/a,L=T*(e-t)+t;for(let G=0;G<=s;G++){const B=G/s,W=B*c+o,K=Math.sin(W),z=Math.cos(W);R.x=L*K,R.y=-T*n+m,R.z=L*z,u.push(R.x,R.y,R.z),M.set(K,A,z).normalize(),p.push(M.x,M.y,M.z),d.push(B,1-T),E.push(g++)}v.push(E)}for(let w=0;w<s;w++)for(let E=0;E<a;E++){const T=v[E][w],L=v[E+1][w],G=v[E+1][w+1],B=v[E][w+1];(t>0||E!==0)&&(h.push(T,L,B),_+=3),(e>0||E!==a-1)&&(h.push(L,G,B),_+=3)}l.addGroup(f,_,0),f+=_}function S(M){const R=g,_=new j,A=new D;let w=0;const E=M===!0?t:e,T=M===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*T,0),p.push(0,T,0),d.push(.5,.5),g++;const L=g;for(let G=0;G<=s;G++){const W=G/s*c+o,K=Math.cos(W),z=Math.sin(W);A.x=E*z,A.y=m*T,A.z=E*K,u.push(A.x,A.y,A.z),p.push(0,T,0),_.x=K*.5+.5,_.y=z*.5*T+.5,d.push(_.x,_.y),g++}for(let G=0;G<s;G++){const B=R+G,W=L+G;M===!0?h.push(W,W+1,B):h.push(W+1,W,B),w+=3}l.addGroup(f,w,M===!0?1:2),f+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vo(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mo extends ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const a=[],r=[];o(s),l(n),h(),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(a.slice(),3)),this.setAttribute("uv",new Vt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const S=new D,M=new D,R=new D;for(let _=0;_<e.length;_+=3)d(e[_+0],S),d(e[_+1],M),d(e[_+2],R),c(S,M,R,b)}function c(b,S,M,R){const _=R+1,A=[];for(let w=0;w<=_;w++){A[w]=[];const E=b.clone().lerp(M,w/_),T=S.clone().lerp(M,w/_),L=_-w;for(let G=0;G<=L;G++)G===0&&w===_?A[w][G]=E:A[w][G]=E.clone().lerp(T,G/L)}for(let w=0;w<_;w++)for(let E=0;E<2*(_-w)-1;E++){const T=Math.floor(E/2);E%2===0?(p(A[w][T+1]),p(A[w+1][T]),p(A[w][T])):(p(A[w][T+1]),p(A[w+1][T+1]),p(A[w+1][T]))}}function l(b){const S=new D;for(let M=0;M<a.length;M+=3)S.x=a[M+0],S.y=a[M+1],S.z=a[M+2],S.normalize().multiplyScalar(b),a[M+0]=S.x,a[M+1]=S.y,a[M+2]=S.z}function h(){const b=new D;for(let S=0;S<a.length;S+=3){b.x=a[S+0],b.y=a[S+1],b.z=a[S+2];const M=m(b)/2/Math.PI+.5,R=f(b)/Math.PI+.5;r.push(M,1-R)}g(),u()}function u(){for(let b=0;b<r.length;b+=6){const S=r[b+0],M=r[b+2],R=r[b+4],_=Math.max(S,M,R),A=Math.min(S,M,R);_>.9&&A<.1&&(S<.2&&(r[b+0]+=1),M<.2&&(r[b+2]+=1),R<.2&&(r[b+4]+=1))}}function p(b){a.push(b.x,b.y,b.z)}function d(b,S){const M=b*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function g(){const b=new D,S=new D,M=new D,R=new D,_=new j,A=new j,w=new j;for(let E=0,T=0;E<a.length;E+=9,T+=6){b.set(a[E+0],a[E+1],a[E+2]),S.set(a[E+3],a[E+4],a[E+5]),M.set(a[E+6],a[E+7],a[E+8]),_.set(r[T+0],r[T+1]),A.set(r[T+2],r[T+3]),w.set(r[T+4],r[T+5]),R.copy(b).add(S).add(M).divideScalar(3);const L=m(R);v(_,T+0,b,L),v(A,T+2,S,L),v(w,T+4,M,L)}}function v(b,S,M,R){R<0&&b.x===1&&(r[S]=b.x-1),M.x===0&&M.z===0&&(r[S]=R/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mo(t.vertices,t.indices,t.radius,t.details)}}const qs=new D,$s=new D,ja=new D,Ys=new Ve;class Za extends ue{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),a=Math.cos(Ni*e),r=t.getIndex(),o=t.getAttribute("position"),c=r?r.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),p={},d=[];for(let g=0;g<c;g+=3){r?(l[0]=r.getX(g),l[1]=r.getX(g+1),l[2]=r.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:v,b:m,c:f}=Ys;if(v.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),f.fromBufferAttribute(o,l[2]),Ys.getNormal(ja),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){const S=(b+1)%3,M=u[b],R=u[S],_=Ys[h[b]],A=Ys[h[S]],w=`${M}_${R}`,E=`${R}_${M}`;E in p&&p[E]?(ja.dot(p[E].normal)<=a&&(d.push(_.x,_.y,_.z),d.push(A.x,A.y,A.z)),p[E]=null):w in p||(p[w]={index0:l[b],index1:l[S],normal:ja.clone()})}}for(const g in p)if(p[g]){const{index0:v,index1:m}=p[g];qs.fromBufferAttribute(o,v),$s.fromBufferAttribute(o,m),d.push(qs.x,qs.y,qs.z),d.push($s.x,$s.y,$s.z)}this.setAttribute("position",new Vt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class ma extends Mo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ma(t.radius,t.detail)}}class _s extends ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,p=e/c,d=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const b=f*p-r;for(let S=0;S<l;S++){const M=S*u-a;g.push(M,-b,0),v.push(0,0,1),m.push(S/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let b=0;b<o;b++){const S=b+l*f,M=b+l*(f+1),R=b+1+l*(f+1),_=b+1+l*f;d.push(S,M,_),d.push(M,R,_)}this.setIndex(d),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _s(t.width,t.height,t.widthSegments,t.heightSegments)}}class xo extends ue{constructor(t=.5,e=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const p=(e-t)/s,d=new D,g=new j;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const f=a+m/n*r;d.x=u*Math.cos(f),d.y=u*Math.sin(f),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=p}for(let v=0;v<s;v++){const m=v*(n+1);for(let f=0;f<n;f++){const b=f+m,S=b,M=b+n+1,R=b+n+2,_=b+1;o.push(S,M,_),o.push(M,R,_)}}this.setIndex(o),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ui extends ue{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const h=[],u=new D,p=new D,d=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){const b=[],S=f/n;let M=0;f===0&&r===0?M=.5/e:f===n&&c===Math.PI&&(M=-.5/e);for(let R=0;R<=e;R++){const _=R/e;u.x=-t*Math.cos(s+_*a)*Math.sin(r+S*o),u.y=t*Math.cos(r+S*o),u.z=t*Math.sin(s+_*a)*Math.sin(r+S*o),g.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(_+M,1-S),b.push(l++)}h.push(b)}for(let f=0;f<n;f++)for(let b=0;b<e;b++){const S=h[f][b+1],M=h[f][b],R=h[f+1][b],_=h[f+1][b+1];(f!==0||r>0)&&d.push(S,M,_),(f!==n-1||c<Math.PI)&&d.push(M,R,_)}this.setIndex(d),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Qe extends ue{constructor(t=1,e=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const r=[],o=[],c=[],l=[],h=new D,u=new D,p=new D;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*a,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,f=(s+1)*(d-1)+g,b=(s+1)*d+g;r.push(v,m,b),r.push(m,f,b)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ln extends ue{constructor(t=new rs(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:a};const r=t.computeFrenetFrames(e,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new D,c=new D,l=new j;let h=new D;const u=[],p=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(p,3)),this.setAttribute("uv",new Vt(d,2));function v(){for(let S=0;S<e;S++)m(S);m(a===!1?e:0),b(),f()}function m(S){h=t.getPointAt(S/e,h);const M=r.normals[S],R=r.binormals[S];for(let _=0;_<=s;_++){const A=_/s*Math.PI*2,w=Math.sin(A),E=-Math.cos(A);c.x=E*M.x+w*R.x,c.y=E*M.y+w*R.y,c.z=E*M.z+w*R.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function f(){for(let S=1;S<=e;S++)for(let M=1;M<=s;M++){const R=(s+1)*(S-1)+(M-1),_=(s+1)*S+(M-1),A=(s+1)*S+M,w=(s+1)*(S-1)+M;g.push(R,_,w),g.push(_,A,w)}}function b(){for(let S=0;S<=e;S++)for(let M=0;M<=s;M++)l.x=S/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ln(new qu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ge extends Gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ts extends Ge{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new j(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class $u extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yu extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class To extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const Ja=new ee,mc=new D,gc=new D;class Nl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new j(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mo,this._frameExtents=new j(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;mc.setFromMatrixPosition(t.matrixWorld),e.position.copy(mc),gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gc),e.updateMatrixWorld(),Ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const _c=new ee,es=new D,Qa=new D;class Ku extends Nl{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new j(4,2),this._viewportCount=6,this._viewports=[new te(2,1,1,1),new te(0,1,1,1),new te(3,1,1,1),new te(1,1,1,1),new te(3,0,1,1),new te(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),es.setFromMatrixPosition(t.matrixWorld),n.position.copy(es),Qa.copy(n.position),Qa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qa),n.updateMatrixWorld(),s.makeTranslation(-es.x,-es.y,-es.z),_c.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_c)}}class jr extends To{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ku}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ll extends El{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ju extends Nl{constructor(){super(new Ll(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zu extends To{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new ju}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ju extends To{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Qu extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class td{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=vc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function vc(){return performance.now()}const Mc=new ee;class ed{constructor(t,e,n=0,s=1/0){this.ray=new ms(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Mc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mc),this}intersectObject(t,e=!0,n=[]){return Zr(t,this,n,e),n.sort(xc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,a=t.length;s<a;s++)Zr(t[s],this,n,e);return n.sort(xc),n}}function xc(i,t){return i.distance-t.distance}function Zr(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)Zr(a[r],t,e,!0)}}class Tc{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Nt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Nt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class nd extends ii{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function yc(i,t,e,n){const s=id(n);switch(e){case ll:return i*t;case ul:return i*t;case dl:return i*t*2;case fl:return i*t/s.components*s.byteLength;case oo:return i*t/s.components*s.byteLength;case pl:return i*t*2/s.components*s.byteLength;case co:return i*t*2/s.components*s.byteLength;case hl:return i*t*3/s.components*s.byteLength;case nn:return i*t*4/s.components*s.byteLength;case lo:return i*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tr:case Sr:return Math.max(i,16)*Math.max(t,8)/4;case xr:case yr:return Math.max(i,8)*Math.max(t,8)/2;case Er:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ur:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ir:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Or:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Br:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case sa:case kr:case Vr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ml:case zr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wr:case Xr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function id(i){switch(i){case yn:case rl:return{byteLength:1,components:1};case ls:case ol:case ds:return{byteLength:2,components:1};case ao:case ro:return{byteLength:2,components:4};case ti:case so:case vn:return{byteLength:4,components:1};case cl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:io}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=io);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ul(){let i=null,t=!1,e=null,n=null;function s(a,r){e(a,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function sd(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<u.length;d++){const g=u[p],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,u[p]=v)}u.length=p+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}var ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rd=`#ifdef USE_ALPHAHASH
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
#endif`,od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ld=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ud=`#ifdef USE_AOMAP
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
#endif`,dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vd=`#ifdef USE_IRIDESCENCE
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
#endif`,Md=`#ifdef USE_BUMPMAP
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Cd=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,wd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rd=`vec3 transformedNormal = objectNormal;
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
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Id="gl_FragColor = linearToOutputTexel( gl_FragColor );",Od=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fd=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qd=`#ifdef USE_GRADIENTMAP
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
}`,$d=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jd=`uniform bool receiveShadow;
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
#endif`,Zd=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,Jd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,sf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,af=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,rf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,of=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mf=`#if defined( USE_POINTS_UV )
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
#endif`,gf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`#ifdef USE_MORPHTARGETS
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
#endif`,yf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ef=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Af=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cf=`#ifdef USE_NORMALMAP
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
#endif`,wf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,If=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ff=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,Wf=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Xf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qf=`#ifdef USE_SKINNING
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
#endif`,$f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yf=`#ifdef USE_SKINNING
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
#endif`,Kf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qf=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,tp=`#ifdef USE_TRANSMISSION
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rp=`uniform sampler2D t2D;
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`#include <common>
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
}`,dp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fp=`#define DISTANCE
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
}`,pp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`uniform float scale;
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
}`,vp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,xp=`uniform vec3 diffuse;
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
}`,Tp=`#define LAMBERT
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
}`,yp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Sp=`#define MATCAP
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
}`,Ep=`#define MATCAP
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
}`,bp=`#define NORMAL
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
}`,Dp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ap=`#define PHONG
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
}`,Cp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,wp=`#define STANDARD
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
}`,Rp=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Np=`#define TOON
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
}`,Lp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Up=`uniform float size;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Op=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Fp=`uniform float rotation;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:ad,alphahash_pars_fragment:rd,alphamap_fragment:od,alphamap_pars_fragment:cd,alphatest_fragment:ld,alphatest_pars_fragment:hd,aomap_fragment:ud,aomap_pars_fragment:dd,batching_pars_vertex:fd,batching_vertex:pd,begin_vertex:md,beginnormal_vertex:gd,bsdfs:_d,iridescence_fragment:vd,bumpmap_pars_fragment:Md,clipping_planes_fragment:xd,clipping_planes_pars_fragment:Td,clipping_planes_pars_vertex:yd,clipping_planes_vertex:Sd,color_fragment:Ed,color_pars_fragment:bd,color_pars_vertex:Dd,color_vertex:Ad,common:Cd,cube_uv_reflection_fragment:wd,defaultnormal_vertex:Rd,displacementmap_pars_vertex:Nd,displacementmap_vertex:Ld,emissivemap_fragment:Ud,emissivemap_pars_fragment:Pd,colorspace_fragment:Id,colorspace_pars_fragment:Od,envmap_fragment:Fd,envmap_common_pars_fragment:Hd,envmap_pars_fragment:Bd,envmap_pars_vertex:Gd,envmap_physical_pars_fragment:Zd,envmap_vertex:kd,fog_vertex:Vd,fog_pars_vertex:zd,fog_fragment:Wd,fog_pars_fragment:Xd,gradientmap_pars_fragment:qd,lightmap_pars_fragment:$d,lights_lambert_fragment:Yd,lights_lambert_pars_fragment:Kd,lights_pars_begin:jd,lights_toon_fragment:Jd,lights_toon_pars_fragment:Qd,lights_phong_fragment:tf,lights_phong_pars_fragment:ef,lights_physical_fragment:nf,lights_physical_pars_fragment:sf,lights_fragment_begin:af,lights_fragment_maps:rf,lights_fragment_end:of,logdepthbuf_fragment:cf,logdepthbuf_pars_fragment:lf,logdepthbuf_pars_vertex:hf,logdepthbuf_vertex:uf,map_fragment:df,map_pars_fragment:ff,map_particle_fragment:pf,map_particle_pars_fragment:mf,metalnessmap_fragment:gf,metalnessmap_pars_fragment:_f,morphinstance_vertex:vf,morphcolor_vertex:Mf,morphnormal_vertex:xf,morphtarget_pars_vertex:Tf,morphtarget_vertex:yf,normal_fragment_begin:Sf,normal_fragment_maps:Ef,normal_pars_fragment:bf,normal_pars_vertex:Df,normal_vertex:Af,normalmap_pars_fragment:Cf,clearcoat_normal_fragment_begin:wf,clearcoat_normal_fragment_maps:Rf,clearcoat_pars_fragment:Nf,iridescence_pars_fragment:Lf,opaque_fragment:Uf,packing:Pf,premultiplied_alpha_fragment:If,project_vertex:Of,dithering_fragment:Ff,dithering_pars_fragment:Hf,roughnessmap_fragment:Bf,roughnessmap_pars_fragment:Gf,shadowmap_pars_fragment:kf,shadowmap_pars_vertex:Vf,shadowmap_vertex:zf,shadowmask_pars_fragment:Wf,skinbase_vertex:Xf,skinning_pars_vertex:qf,skinning_vertex:$f,skinnormal_vertex:Yf,specularmap_fragment:Kf,specularmap_pars_fragment:jf,tonemapping_fragment:Zf,tonemapping_pars_fragment:Jf,transmission_fragment:Qf,transmission_pars_fragment:tp,uv_pars_fragment:ep,uv_pars_vertex:np,uv_vertex:ip,worldpos_vertex:sp,background_vert:ap,background_frag:rp,backgroundCube_vert:op,backgroundCube_frag:cp,cube_vert:lp,cube_frag:hp,depth_vert:up,depth_frag:dp,distanceRGBA_vert:fp,distanceRGBA_frag:pp,equirect_vert:mp,equirect_frag:gp,linedashed_vert:_p,linedashed_frag:vp,meshbasic_vert:Mp,meshbasic_frag:xp,meshlambert_vert:Tp,meshlambert_frag:yp,meshmatcap_vert:Sp,meshmatcap_frag:Ep,meshnormal_vert:bp,meshnormal_frag:Dp,meshphong_vert:Ap,meshphong_frag:Cp,meshphysical_vert:wp,meshphysical_frag:Rp,meshtoon_vert:Np,meshtoon_frag:Lp,points_vert:Up,points_frag:Pp,shadow_vert:Ip,shadow_frag:Op,sprite_vert:Fp,sprite_frag:Hp},nt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new j(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new j(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},rn={basic:{uniforms:Ce([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:Ce([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:Ce([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:Ce([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:Ce([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:Ce([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:Ce([nt.points,nt.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:Ce([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:Ce([nt.common,nt.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:Ce([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:Ce([nt.sprite,nt.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:Ce([nt.common,nt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:Ce([nt.lights,nt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};rn.physical={uniforms:Ce([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new j(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new j},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new j},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};const Ks={r:0,b:0,g:0},$n=new cn,Bp=new ee;function Gp(i,t,e,n,s,a,r){const o=new Ot(0);let c=a===!0?0:1,l,h,u=null,p=0,d=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function v(S){let M=!1;const R=g(S);R===null?f(o,c):R&&R.isColor&&(f(R,1),M=!0);const _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,M){const R=g(M);R&&(R.isCubeTexture||R.mapping===va)?(h===void 0&&(h=new xt(new on(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Gi(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),$n.copy(M.backgroundRotation),$n.x*=-1,$n.y*=-1,$n.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bp.makeRotationFromEuler($n)),h.material.toneMapped=qt.getTransfer(R.colorSpace)!==Jt,(u!==R||p!==R.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,p=R.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new xt(new _s(2,2),new ln({name:"BackgroundMaterial",uniforms:Gi(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=qt.getTransfer(R.colorSpace)!==Jt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||p!==R.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=R,p=R.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function f(S,M){S.getRGB(Ks,Sl(i)),n.buffers.color.setClear(Ks.r,Ks.g,Ks.b,M,r)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),c=M,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,f(o,c)},render:v,addToRenderList:m,dispose:b}}function kp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let a=s,r=!1;function o(T,L,G,B,W){let K=!1;const z=u(B,G,L);a!==z&&(a=z,l(a.object)),K=d(T,B,G,W),K&&g(T,B,G,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(K||r)&&(r=!1,M(T,L,G,B),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,L,G){const B=G.wireframe===!0;let W=n[T.id];W===void 0&&(W={},n[T.id]=W);let K=W[L.id];K===void 0&&(K={},W[L.id]=K);let z=K[B];return z===void 0&&(z=p(c()),K[B]=z),z}function p(T){const L=[],G=[],B=[];for(let W=0;W<e;W++)L[W]=0,G[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:B,object:T,attributes:{},index:null}}function d(T,L,G,B){const W=a.attributes,K=L.attributes;let z=0;const J=G.getAttributes();for(const V in J)if(J[V].location>=0){const ut=W[V];let Tt=K[V];if(Tt===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(Tt=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(Tt=T.instanceColor)),ut===void 0||ut.attribute!==Tt||Tt&&ut.data!==Tt.data)return!0;z++}return a.attributesNum!==z||a.index!==B}function g(T,L,G,B){const W={},K=L.attributes;let z=0;const J=G.getAttributes();for(const V in J)if(J[V].location>=0){let ut=K[V];ut===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(ut=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(ut=T.instanceColor));const Tt={};Tt.attribute=ut,ut&&ut.data&&(Tt.data=ut.data),W[V]=Tt,z++}a.attributes=W,a.attributesNum=z,a.index=B}function v(){const T=a.newAttributes;for(let L=0,G=T.length;L<G;L++)T[L]=0}function m(T){f(T,0)}function f(T,L){const G=a.newAttributes,B=a.enabledAttributes,W=a.attributeDivisors;G[T]=1,B[T]===0&&(i.enableVertexAttribArray(T),B[T]=1),W[T]!==L&&(i.vertexAttribDivisor(T,L),W[T]=L)}function b(){const T=a.newAttributes,L=a.enabledAttributes;for(let G=0,B=L.length;G<B;G++)L[G]!==T[G]&&(i.disableVertexAttribArray(G),L[G]=0)}function S(T,L,G,B,W,K,z){z===!0?i.vertexAttribIPointer(T,L,G,W,K):i.vertexAttribPointer(T,L,G,B,W,K)}function M(T,L,G,B){v();const W=B.attributes,K=G.getAttributes(),z=L.defaultAttributeValues;for(const J in K){const V=K[J];if(V.location>=0){let at=W[J];if(at===void 0&&(J==="instanceMatrix"&&T.instanceMatrix&&(at=T.instanceMatrix),J==="instanceColor"&&T.instanceColor&&(at=T.instanceColor)),at!==void 0){const ut=at.normalized,Tt=at.itemSize,Ft=t.get(at);if(Ft===void 0)continue;const ne=Ft.buffer,q=Ft.type,et=Ft.bytesPerElement,gt=q===i.INT||q===i.UNSIGNED_INT||at.gpuType===so;if(at.isInterleavedBufferAttribute){const rt=at.data,bt=rt.stride,$t=at.offset;if(rt.isInstancedInterleavedBuffer){for(let At=0;At<V.locationSize;At++)f(V.location+At,rt.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let At=0;At<V.locationSize;At++)m(V.location+At);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let At=0;At<V.locationSize;At++)S(V.location+At,Tt/V.locationSize,q,ut,bt*et,($t+Tt/V.locationSize*At)*et,gt)}else{if(at.isInstancedBufferAttribute){for(let rt=0;rt<V.locationSize;rt++)f(V.location+rt,at.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let rt=0;rt<V.locationSize;rt++)m(V.location+rt);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let rt=0;rt<V.locationSize;rt++)S(V.location+rt,Tt/V.locationSize,q,ut,Tt*et,Tt/V.locationSize*rt*et,gt)}}else if(z!==void 0){const ut=z[J];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(V.location,ut);break;case 3:i.vertexAttrib3fv(V.location,ut);break;case 4:i.vertexAttrib4fv(V.location,ut);break;default:i.vertexAttrib1fv(V.location,ut)}}}}b()}function R(){w();for(const T in n){const L=n[T];for(const G in L){const B=L[G];for(const W in B)h(B[W].object),delete B[W];delete L[G]}delete n[T]}}function _(T){if(n[T.id]===void 0)return;const L=n[T.id];for(const G in L){const B=L[G];for(const W in B)h(B[W].object),delete B[W];delete L[G]}delete n[T.id]}function A(T){for(const L in n){const G=n[L];if(G[T.id]===void 0)continue;const B=G[T.id];for(const W in B)h(B[W].object),delete B[W];delete G[T.id]}}function w(){E(),r=!0,a!==s&&(a=s,l(a.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:_,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Vp(i,t,e){let n;function s(l){n=l}function a(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,p){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)r(l[g],h[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*p[v];e.update(g,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function zp(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==nn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const w=A===ds&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==yn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==vn&&!w)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:R,maxSamples:_}}function Wp(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new Nn,o=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const d=u.length!==0||p||n!==0||s;return s=p,n=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||a&&!m)a?h(null):l();else{const b=a?0:n,S=b*4;let M=f.clippingState||null;c.value=M,M=h(g,p,S,d);for(let R=0;R!==S;++R)M[R]=e[R];f.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const f=d+v*4,b=p.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,M=d;S!==v;++S,M+=4)r.copy(u[S]).applyMatrix4(b,o),r.normal.toArray(m,M),m[M+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Xp(i){let t=new WeakMap;function e(r,o){return o===gr?r.mapping=Ii:o===_r&&(r.mapping=Oi),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===gr||o===_r)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Au(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}const Ci=4,Sc=[.125,.215,.35,.446,.526,.582],Jn=20,tr=new Ll,Ec=new Ot;let er=null,nr=0,ir=0,sr=!1;const jn=(1+Math.sqrt(5))/2,yi=1/jn,bc=[new D(-jn,yi,0),new D(jn,yi,0),new D(-yi,0,jn),new D(yi,0,jn),new D(0,jn,-yi),new D(0,jn,yi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],qp=new D;class Jr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=qp}=a;er=this._renderer.getRenderTarget(),nr=this._renderer.getActiveCubeFace(),ir=this._renderer.getActiveMipmapLevel(),sr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ac(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(er,nr,ir),this._renderer.xr.enabled=sr,t.scissorTest=!1,js(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ii||t.mapping===Oi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),er=this._renderer.getRenderTarget(),nr=this._renderer.getActiveCubeFace(),ir=this._renderer.getActiveMipmapLevel(),sr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Oe,minFilter:Oe,generateMipmaps:!1,type:ds,format:nn,colorSpace:Bi,depthBuffer:!1},s=Dc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dc(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$p(a)),this._blurMaterial=Yp(a,t,e)}return s}_compileMaterial(t){const e=new xt(this._lodPlanes[0],t);this._renderer.compile(e,tr)}_sceneToCubeUV(t,e,n,s,a){const c=new ke(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(Ec),u.toneMapping=Fn,u.autoClear=!1;const g=new we({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),v=new xt(new on,g);let m=!1;const f=t.background;f?f.isColor&&(g.color.copy(f),t.background=null,m=!0):(g.color.copy(Ec),m=!0);for(let b=0;b<6;b++){const S=b%3;S===0?(c.up.set(0,l[b],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+h[b],a.y,a.z)):S===1?(c.up.set(0,0,l[b]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+h[b],a.z)):(c.up.set(0,l[b],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+h[b]));const M=this._cubeSize;js(s,S*M,b>2?M:0,M,M),u.setRenderTarget(s),m&&u.render(v,c),u.render(t,c)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=p,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ii||t.mapping===Oi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ac());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new xt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const c=this._cubeSize;js(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,tr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=bc[(s-a-1)%bc.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",a),this._halfBlur(r,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new xt(this._lodPlanes[s],l),p=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*Jn-1),v=a/g,m=isFinite(a)?1+Math.floor(h*v):Jn;m>Jn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Jn}`);const f=[];let b=0;for(let A=0;A<Jn;++A){const w=A/v,E=Math.exp(-w*w/2);f.push(E),A===0?b+=E:A<m&&(b+=2*E)}for(let A=0;A<f.length;A++)f[A]=f[A]/b;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=r==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:S}=this;p.dTheta.value=g,p.mipInt.value=S-n;const M=this._sizeLods[s],R=3*M*(s>S-Ci?s-S+Ci:0),_=4*(this._cubeSize-M);js(e,R,_,3*M,2*M),c.setRenderTarget(e),c.render(u,tr)}}function $p(i){const t=[],e=[],n=[];let s=i;const a=i-Ci+1+Sc.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let c=1/o;r>i-Ci?c=Sc[r-i+Ci-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,f=1,b=new Float32Array(v*g*d),S=new Float32Array(m*g*d),M=new Float32Array(f*g*d);for(let _=0;_<d;_++){const A=_%3*2/3-1,w=_>2?0:-1,E=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];b.set(E,v*g*_),S.set(p,m*g*_);const T=[_,_,_,_,_,_];M.set(T,f*g*_)}const R=new ue;R.setAttribute("position",new ze(b,v)),R.setAttribute("uv",new ze(S,m)),R.setAttribute("faceIndex",new ze(M,f)),t.push(R),s>Ci&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Dc(i,t,e){const n=new ei(i,t,e);return n.texture.mapping=va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function js(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Yp(i,t,e){const n=new Float32Array(Jn),s=new D(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:Jn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yo(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Ac(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yo(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Cc(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function yo(){return`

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
	`}function Kp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===gr||c===_r,h=c===Ii||c===Oi;if(l||h){let u=t.get(o);const p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Jr(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Jr(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function jp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Kn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zp(i,t,e,n){const s={},a=new WeakMap;function r(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",r),delete s[p.id];const d=a.get(p);d&&(t.remove(d),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,e.memory.geometries++),p}function c(u){const p=u.attributes;for(const d in p)t.update(p[d],i.ARRAY_BUFFER)}function l(u){const p=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const b=d.array;v=d.version;for(let S=0,M=b.length;S<M;S+=3){const R=b[S+0],_=b[S+1],A=b[S+2];p.push(R,_,_,A,A,R)}}else if(g!==void 0){const b=g.array;v=g.version;for(let S=0,M=b.length/3-1;S<M;S+=3){const R=S+0,_=S+1,A=S+2;p.push(R,_,_,A,A,R)}}else return;const m=new(vl(p)?yl:Tl)(p,1);m.version=v;const f=a.get(u);f&&t.remove(f),a.set(u,m)}function h(u){const p=a.get(u);if(p){const d=u.index;d!==null&&p.version<d.version&&l(u)}else l(u);return a.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Jp(i,t,e){let n;function s(p){n=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function c(p,d){i.drawElements(n,d,a,p*r),e.update(d,n,1)}function l(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,a,p*r,g),e.update(d,n,g))}function h(p,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,p,0,g);let m=0;for(let f=0;f<g;f++)m+=d[f];e.update(m,n,1)}function u(p,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)l(p[f]/r,d[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,a,p,0,v,0,g);let f=0;for(let b=0;b<g;b++)f+=d[b]*v[b];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Qp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function tm(i,t,e){const n=new WeakMap,s=new te;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let p=n.get(o);if(p===void 0||p.count!==u){let T=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",T)};var d=T;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let R=o.attributes.position.count*M,_=1;R>t.maxTextureSize&&(_=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const A=new Float32Array(R*_*4*u),w=new Ml(A,R,_,u);w.type=vn,w.needsUpdate=!0;const E=M*4;for(let L=0;L<u;L++){const G=f[L],B=b[L],W=S[L],K=R*_*4*L;for(let z=0;z<G.count;z++){const J=z*E;g===!0&&(s.fromBufferAttribute(G,z),A[K+J+0]=s.x,A[K+J+1]=s.y,A[K+J+2]=s.z,A[K+J+3]=0),v===!0&&(s.fromBufferAttribute(B,z),A[K+J+4]=s.x,A[K+J+5]=s.y,A[K+J+6]=s.z,A[K+J+7]=0),m===!0&&(s.fromBufferAttribute(W,z),A[K+J+8]=s.x,A[K+J+9]=s.y,A[K+J+10]=s.z,A[K+J+11]=W.itemSize===4?s.w:1)}}p={count:u,texture:w,size:new j(R,_)},n.set(o,p),o.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:a}}function em(i,t,e,n){let s=new WeakMap;function a(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function r(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:r}}const Pl=new Le,wc=new Cl(1,1),Il=new Ml,Ol=new hu,Fl=new bl,Rc=[],Nc=[],Lc=new Float32Array(16),Uc=new Float32Array(9),Pc=new Float32Array(4);function Vi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=Rc[s];if(a===void 0&&(a=new Float32Array(s),Rc[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ma(i,t){let e=Nc[t];e===void 0&&(e=new Int32Array(t),Nc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function nm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2fv(this.addr,t),_e(e,t)}}function sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ge(e,t))return;i.uniform3fv(this.addr,t),_e(e,t)}}function am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4fv(this.addr,t),_e(e,t)}}function rm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;Pc.set(n),i.uniformMatrix2fv(this.addr,!1,Pc),_e(e,n)}}function om(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;Uc.set(n),i.uniformMatrix3fv(this.addr,!1,Uc),_e(e,n)}}function cm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;Lc.set(n),i.uniformMatrix4fv(this.addr,!1,Lc),_e(e,n)}}function lm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2iv(this.addr,t),_e(e,t)}}function um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3iv(this.addr,t),_e(e,t)}}function dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4iv(this.addr,t),_e(e,t)}}function fm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2uiv(this.addr,t),_e(e,t)}}function mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3uiv(this.addr,t),_e(e,t)}}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4uiv(this.addr,t),_e(e,t)}}function _m(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(wc.compareFunction=_l,a=wc):a=Pl,e.setTexture2D(t||a,s)}function vm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ol,s)}function Mm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Fl,s)}function xm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Il,s)}function Tm(i){switch(i){case 5126:return nm;case 35664:return im;case 35665:return sm;case 35666:return am;case 35674:return rm;case 35675:return om;case 35676:return cm;case 5124:case 35670:return lm;case 35667:case 35671:return hm;case 35668:case 35672:return um;case 35669:case 35673:return dm;case 5125:return fm;case 36294:return pm;case 36295:return mm;case 36296:return gm;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return vm;case 35680:case 36300:case 36308:case 36293:return Mm;case 36289:case 36303:case 36311:case 36292:return xm}}function ym(i,t){i.uniform1fv(this.addr,t)}function Sm(i,t){const e=Vi(t,this.size,2);i.uniform2fv(this.addr,e)}function Em(i,t){const e=Vi(t,this.size,3);i.uniform3fv(this.addr,e)}function bm(i,t){const e=Vi(t,this.size,4);i.uniform4fv(this.addr,e)}function Dm(i,t){const e=Vi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Am(i,t){const e=Vi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Cm(i,t){const e=Vi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wm(i,t){i.uniform1iv(this.addr,t)}function Rm(i,t){i.uniform2iv(this.addr,t)}function Nm(i,t){i.uniform3iv(this.addr,t)}function Lm(i,t){i.uniform4iv(this.addr,t)}function Um(i,t){i.uniform1uiv(this.addr,t)}function Pm(i,t){i.uniform2uiv(this.addr,t)}function Im(i,t){i.uniform3uiv(this.addr,t)}function Om(i,t){i.uniform4uiv(this.addr,t)}function Fm(i,t,e){const n=this.cache,s=t.length,a=Ma(e,s);ge(n,a)||(i.uniform1iv(this.addr,a),_e(n,a));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Pl,a[r])}function Hm(i,t,e){const n=this.cache,s=t.length,a=Ma(e,s);ge(n,a)||(i.uniform1iv(this.addr,a),_e(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Ol,a[r])}function Bm(i,t,e){const n=this.cache,s=t.length,a=Ma(e,s);ge(n,a)||(i.uniform1iv(this.addr,a),_e(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Fl,a[r])}function Gm(i,t,e){const n=this.cache,s=t.length,a=Ma(e,s);ge(n,a)||(i.uniform1iv(this.addr,a),_e(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Il,a[r])}function km(i){switch(i){case 5126:return ym;case 35664:return Sm;case 35665:return Em;case 35666:return bm;case 35674:return Dm;case 35675:return Am;case 35676:return Cm;case 5124:case 35670:return wm;case 35667:case 35671:return Rm;case 35668:case 35672:return Nm;case 35669:case 35673:return Lm;case 5125:return Um;case 36294:return Pm;case 36295:return Im;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return Gm}}class Vm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tm(e.type)}}class zm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=km(e.type)}}class Wm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const ar=/(\w+)(\])?(\[|\.)?/g;function Ic(i,t){i.seq.push(t),i.map[t.id]=t}function Xm(i,t,e){const n=i.name,s=n.length;for(ar.lastIndex=0;;){const a=ar.exec(n),r=ar.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){Ic(e,l===void 0?new Vm(o,i,t):new zm(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Wm(o),Ic(e,u)),e=u}}}class ra{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=t.getActiveUniform(e,s),r=t.getUniformLocation(e,a.name);Xm(a,r,this)}}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Oc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const qm=37297;let $m=0;function Ym(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Fc=new Ut;function Km(i){qt._getMatrix(Fc,qt.workingColorSpace,i);const t=`mat3( ${Fc.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(i)){case ca:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Ym(i.getShaderSource(t),r)}else return s}function jm(i,t){const e=Km(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Zm(i,t){let e;switch(t){case yh:e="Linear";break;case Sh:e="Reinhard";break;case Eh:e="Cineon";break;case sl:e="ACESFilmic";break;case Dh:e="AgX";break;case Ah:e="Neutral";break;case bh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Zs=new D;function Jm(){qt.getLuminanceCoefficients(Zs);const i=Zs.x.toFixed(4),t=Zs.y.toFixed(4),e=Zs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ns).join(`
`)}function tg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function eg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function ns(i){return i!==""}function Bc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qr(i){return i.replace(ng,sg)}const ig=new Map;function sg(i,t){let e=It[t];if(e===void 0){const n=ig.get(t);if(n!==void 0)e=It[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qr(e)}const ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kc(i){return i.replace(ag,rg)}function rg(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Vc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function og(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===eh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gn&&(t="SHADOWMAP_TYPE_VSM"),t}function cg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ii:case Oi:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Oi:t="ENVMAP_MODE_REFRACTION";break}return t}function hg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case il:t="ENVMAP_BLENDING_MULTIPLY";break;case xh:t="ENVMAP_BLENDING_MIX";break;case Th:t="ENVMAP_BLENDING_ADD";break}return t}function ug(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function dg(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=og(e),l=cg(e),h=lg(e),u=hg(e),p=ug(e),d=Qm(e),g=tg(a),v=s.createProgram();let m,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ns).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ns).join(`
`),f.length>0&&(f+=`
`)):(m=[Vc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ns).join(`
`),f=[Vc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?It.tonemapping_pars_fragment:"",e.toneMapping!==Fn?Zm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,jm("linearToOutputTexel",e.outputColorSpace),Jm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ns).join(`
`)),r=Qr(r),r=Bc(r,e),r=Gc(r,e),o=Qr(o),o=Bc(o,e),o=Gc(o,e),r=kc(r),o=kc(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Go?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Go?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=b+m+r,M=b+f+o,R=Oc(s,s.VERTEX_SHADER,S),_=Oc(s,s.FRAGMENT_SHADER,M);s.attachShader(v,R),s.attachShader(v,_),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(L){if(i.debug.checkShaderErrors){const G=s.getProgramInfoLog(v).trim(),B=s.getShaderInfoLog(R).trim(),W=s.getShaderInfoLog(_).trim();let K=!0,z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,_);else{const J=Hc(s,R,"vertex"),V=Hc(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+J+`
`+V)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(B===""||W==="")&&(z=!1);z&&(L.diagnostics={runnable:K,programLog:G,vertexShader:{log:B,prefix:m},fragmentShader:{log:W,prefix:f}})}s.deleteShader(R),s.deleteShader(_),w=new ra(s,v),E=eg(s,v)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(v,qm)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$m++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=_,this}let fg=0;class pg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new mg(t),e.set(t,n)),n}}class mg{constructor(t){this.id=fg++,this.code=t,this.usedTimes=0}}function gg(i,t,e,n,s,a,r){const o=new fo,c=new pg,l=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,T,L,G,B){const W=G.fog,K=B.geometry,z=E.isMeshStandardMaterial?G.environment:null,J=(E.isMeshStandardMaterial?e:t).get(E.envMap||z),V=J&&J.mapping===va?J.image.height:null,at=g[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const ut=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Tt=ut!==void 0?ut.length:0;let Ft=0;K.morphAttributes.position!==void 0&&(Ft=1),K.morphAttributes.normal!==void 0&&(Ft=2),K.morphAttributes.color!==void 0&&(Ft=3);let ne,q,et,gt;if(at){const jt=rn[at];ne=jt.vertexShader,q=jt.fragmentShader}else ne=E.vertexShader,q=E.fragmentShader,c.update(E),et=c.getVertexShaderID(E),gt=c.getFragmentShaderID(E);const rt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),$t=B.isInstancedMesh===!0,At=B.isBatchedMesh===!0,he=!!E.map,oe=!!E.matcap,Ht=!!J,N=!!E.aoMap,We=!!E.lightMap,Bt=!!E.bumpMap,Gt=!!E.normalMap,yt=!!E.displacementMap,ae=!!E.emissiveMap,Mt=!!E.metalnessMap,C=!!E.roughnessMap,x=E.anisotropy>0,O=E.clearcoat>0,$=E.dispersion>0,Z=E.iridescence>0,X=E.sheen>0,_t=E.transmission>0,ot=x&&!!E.anisotropyMap,dt=O&&!!E.clearcoatMap,zt=O&&!!E.clearcoatNormalMap,tt=O&&!!E.clearcoatRoughnessMap,ft=Z&&!!E.iridescenceMap,Dt=Z&&!!E.iridescenceThicknessMap,Ct=X&&!!E.sheenColorMap,pt=X&&!!E.sheenRoughnessMap,kt=!!E.specularMap,Pt=!!E.specularColorMap,se=!!E.specularIntensityMap,U=_t&&!!E.transmissionMap,it=_t&&!!E.thicknessMap,k=!!E.gradientMap,Y=!!E.alphaMap,lt=E.alphaTest>0,ct=!!E.alphaHash,Lt=!!E.extensions;let ce=Fn;E.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ce=i.toneMapping);const Se={shaderID:at,shaderType:E.type,shaderName:E.name,vertexShader:ne,fragmentShader:q,defines:E.defines,customVertexShaderID:et,customFragmentShaderID:gt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:At,batchingColor:At&&B._colorsTexture!==null,instancing:$t,instancingColor:$t&&B.instanceColor!==null,instancingMorph:$t&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Bi,alphaToCoverage:!!E.alphaToCoverage,map:he,matcap:oe,envMap:Ht,envMapMode:Ht&&J.mapping,envMapCubeUVHeight:V,aoMap:N,lightMap:We,bumpMap:Bt,normalMap:Gt,displacementMap:p&&yt,emissiveMap:ae,normalMapObjectSpace:Gt&&E.normalMapType===Nh,normalMapTangentSpace:Gt&&E.normalMapType===gl,metalnessMap:Mt,roughnessMap:C,anisotropy:x,anisotropyMap:ot,clearcoat:O,clearcoatMap:dt,clearcoatNormalMap:zt,clearcoatRoughnessMap:tt,dispersion:$,iridescence:Z,iridescenceMap:ft,iridescenceThicknessMap:Dt,sheen:X,sheenColorMap:Ct,sheenRoughnessMap:pt,specularMap:kt,specularColorMap:Pt,specularIntensityMap:se,transmission:_t,transmissionMap:U,thicknessMap:it,gradientMap:k,opaque:E.transparent===!1&&E.blending===On&&E.alphaToCoverage===!1,alphaMap:Y,alphaTest:lt,alphaHash:ct,combine:E.combine,mapUv:he&&v(E.map.channel),aoMapUv:N&&v(E.aoMap.channel),lightMapUv:We&&v(E.lightMap.channel),bumpMapUv:Bt&&v(E.bumpMap.channel),normalMapUv:Gt&&v(E.normalMap.channel),displacementMapUv:yt&&v(E.displacementMap.channel),emissiveMapUv:ae&&v(E.emissiveMap.channel),metalnessMapUv:Mt&&v(E.metalnessMap.channel),roughnessMapUv:C&&v(E.roughnessMap.channel),anisotropyMapUv:ot&&v(E.anisotropyMap.channel),clearcoatMapUv:dt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:zt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:pt&&v(E.sheenRoughnessMap.channel),specularMapUv:kt&&v(E.specularMap.channel),specularColorMapUv:Pt&&v(E.specularColorMap.channel),specularIntensityMapUv:se&&v(E.specularIntensityMap.channel),transmissionMapUv:U&&v(E.transmissionMap.channel),thicknessMapUv:it&&v(E.thicknessMap.channel),alphaMapUv:Y&&v(E.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Gt||x),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!K.attributes.uv&&(he||Y),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:bt,skinning:B.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Ft,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:he&&E.map.isVideoTexture===!0&&qt.getTransfer(E.map.colorSpace)===Jt,decodeVideoTextureEmissive:ae&&E.emissiveMap.isVideoTexture===!0&&qt.getTransfer(E.emissiveMap.colorSpace)===Jt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===tn,flipSided:E.side===Ne,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Lt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&E.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function f(E){const T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)T.push(L),T.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(b(T,E),S(T,E),T.push(i.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function b(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function S(E,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reverseDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),E.push(o.mask)}function M(E){const T=g[E.type];let L;if(T){const G=rn[T];L=Su.clone(G.uniforms)}else L=E.uniforms;return L}function R(E,T){let L;for(let G=0,B=h.length;G<B;G++){const W=h[G];if(W.cacheKey===T){L=W,++L.usedTimes;break}}return L===void 0&&(L=new dg(i,T,E,a),h.push(L)),L}function _(E){if(--E.usedTimes===0){const T=h.indexOf(E);h[T]=h[h.length-1],h.pop(),E.destroy()}}function A(E){c.remove(E)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:R,releaseProgram:_,releaseShaderCache:A,programs:h,dispose:w}}function _g(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,c){i.get(r)[o]=c}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function vg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wc(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(u,p,d,g,v,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function o(u,p,d,g,v,m){const f=r(u,p,d,g,v,m);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):e.push(f)}function c(u,p,d,g,v,m){const f=r(u,p,d,g,v,m);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,p){e.length>1&&e.sort(u||vg),n.length>1&&n.sort(p||zc),s.length>1&&s.sort(p||zc)}function h(){for(let u=t,p=i.length;u<p;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:o,unshift:c,finish:h,sort:l}}function Mg(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new Wc,i.set(n,[r])):s>=a.length?(r=new Wc,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function xg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Ot};break;case"SpotLight":e={position:new D,direction:new D,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Tg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let yg=0;function Sg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Eg(i){const t=new xg,e=Tg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,a=new ee,r=new ee;function o(l){let h=0,u=0,p=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,g=0,v=0,m=0,f=0,b=0,S=0,M=0,R=0,_=0,A=0;l.sort(Sg);for(let E=0,T=l.length;E<T;E++){const L=l[E],G=L.color,B=L.intensity,W=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=G.r*B,u+=G.g*B,p+=G.b*B;else if(L.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(L.sh.coefficients[z],B);A++}else if(L.isDirectionalLight){const z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,V=e.get(L);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=L.shadow.matrix,b++}n.directional[d]=z,d++}else if(L.isSpotLight){const z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(G).multiplyScalar(B),z.distance=W,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[v]=z;const J=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,J.updateMatrices(L),L.castShadow&&_++),n.spotLightMatrix[v]=J.matrix,L.castShadow){const V=e.get(L);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=K,M++}v++}else if(L.isRectAreaLight){const z=t.get(L);z.color.copy(G).multiplyScalar(B),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=z,m++}else if(L.isPointLight){const z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){const J=L.shadow,V=e.get(L);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=z,g++}else if(L.isHemisphereLight){const z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(B),z.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[f]=z,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;const w=n.hash;(w.directionalLength!==d||w.pointLength!==g||w.spotLength!==v||w.rectAreaLength!==m||w.hemiLength!==f||w.numDirectionalShadows!==b||w.numPointShadows!==S||w.numSpotShadows!==M||w.numSpotMaps!==R||w.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+R-_,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=A,w.directionalLength=d,w.pointLength=g,w.spotLength=v,w.rectAreaLength=m,w.hemiLength=f,w.numDirectionalShadows=b,w.numPointShadows=S,w.numSpotShadows=M,w.numSpotMaps=R,w.numLightProbes=A,n.version=yg++)}function c(l,h){let u=0,p=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let f=0,b=l.length;f<b;f++){const S=l[f];if(S.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(S.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),r.identity(),a.copy(S.matrixWorld),a.premultiply(m),r.extractRotation(a),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(S.isPointLight){const M=n.point[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function Xc(i){const t=new Eg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function bg(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Xc(i),t.set(s,[o])):a>=r.length?(o=new Xc(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ag=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Cg(i,t,e){let n=new mo;const s=new j,a=new j,r=new te,o=new $u({depthPacking:Rh}),c=new Yu,l={},h=e.maxTextureSize,u={[Bn]:Ne,[Ne]:Bn,[tn]:tn},p=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new j},radius:{value:4}},vertexShader:Dg,fragmentShader:Ag}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const g=new ue;g.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new xt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nl;let f=this.type;this.render=function(_,A,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;const E=i.getRenderTarget(),T=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),G=i.state;G.setBlending(In),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const B=f!==gn&&this.type===gn,W=f===gn&&this.type!==gn;for(let K=0,z=_.length;K<z;K++){const J=_[K],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const at=V.getFrameExtents();if(s.multiply(at),a.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/at.x),s.x=a.x*at.x,V.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/at.y),s.y=a.y*at.y,V.mapSize.y=a.y)),V.map===null||B===!0||W===!0){const Tt=this.type!==gn?{minFilter:an,magFilter:an}:{};V.map!==null&&V.map.dispose(),V.map=new ei(s.x,s.y,Tt),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const ut=V.getViewportCount();for(let Tt=0;Tt<ut;Tt++){const Ft=V.getViewport(Tt);r.set(a.x*Ft.x,a.y*Ft.y,a.x*Ft.z,a.y*Ft.w),G.viewport(r),V.updateMatrices(J,Tt),n=V.getFrustum(),M(A,w,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===gn&&b(V,w),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(E,T,L)};function b(_,A){const w=t.update(v);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new ei(s.x,s.y)),p.uniforms.shadow_pass.value=_.map.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(A,null,w,p,v,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(A,null,w,d,v,null)}function S(_,A,w,E){let T=null;const L=w.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(L!==void 0)T=L;else if(T=w.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const G=T.uuid,B=A.uuid;let W=l[G];W===void 0&&(W={},l[G]=W);let K=W[B];K===void 0&&(K=T.clone(),W[B]=K,A.addEventListener("dispose",R)),T=K}if(T.visible=A.visible,T.wireframe=A.wireframe,E===gn?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:u[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const G=i.properties.get(T);G.light=w}return T}function M(_,A,w,E,T){if(_.visible===!1)return;if(_.layers.test(A.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&T===gn)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,_.matrixWorld);const B=t.update(_),W=_.material;if(Array.isArray(W)){const K=B.groups;for(let z=0,J=K.length;z<J;z++){const V=K[z],at=W[V.materialIndex];if(at&&at.visible){const ut=S(_,at,E,T);_.onBeforeShadow(i,_,A,w,B,ut,V),i.renderBufferDirect(w,null,B,ut,_,V),_.onAfterShadow(i,_,A,w,B,ut,V)}}}else if(W.visible){const K=S(_,W,E,T);_.onBeforeShadow(i,_,A,w,B,K,null),i.renderBufferDirect(w,null,B,K,_,null),_.onAfterShadow(i,_,A,w,B,K,null)}}const G=_.children;for(let B=0,W=G.length;B<W;B++)M(G[B],A,w,E,T)}function R(_){_.target.removeEventListener("dispose",R);for(const w in l){const E=l[w],T=_.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}const wg={[lr]:hr,[ur]:pr,[dr]:mr,[Pi]:fr,[hr]:lr,[pr]:ur,[mr]:dr,[fr]:Pi};function Rg(i,t){function e(){let U=!1;const it=new te;let k=null;const Y=new te(0,0,0,0);return{setMask:function(lt){k!==lt&&!U&&(i.colorMask(lt,lt,lt,lt),k=lt)},setLocked:function(lt){U=lt},setClear:function(lt,ct,Lt,ce,Se){Se===!0&&(lt*=ce,ct*=ce,Lt*=ce),it.set(lt,ct,Lt,ce),Y.equals(it)===!1&&(i.clearColor(lt,ct,Lt,ce),Y.copy(it))},reset:function(){U=!1,k=null,Y.set(-1,0,0,0)}}}function n(){let U=!1,it=!1,k=null,Y=null,lt=null;return{setReversed:function(ct){if(it!==ct){const Lt=t.get("EXT_clip_control");it?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT);const ce=lt;lt=null,this.setClear(ce)}it=ct},getReversed:function(){return it},setTest:function(ct){ct?rt(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(ct){k!==ct&&!U&&(i.depthMask(ct),k=ct)},setFunc:function(ct){if(it&&(ct=wg[ct]),Y!==ct){switch(ct){case lr:i.depthFunc(i.NEVER);break;case hr:i.depthFunc(i.ALWAYS);break;case ur:i.depthFunc(i.LESS);break;case Pi:i.depthFunc(i.LEQUAL);break;case dr:i.depthFunc(i.EQUAL);break;case fr:i.depthFunc(i.GEQUAL);break;case pr:i.depthFunc(i.GREATER);break;case mr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Y=ct}},setLocked:function(ct){U=ct},setClear:function(ct){lt!==ct&&(it&&(ct=1-ct),i.clearDepth(ct),lt=ct)},reset:function(){U=!1,k=null,Y=null,lt=null,it=!1}}}function s(){let U=!1,it=null,k=null,Y=null,lt=null,ct=null,Lt=null,ce=null,Se=null;return{setTest:function(jt){U||(jt?rt(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(jt){it!==jt&&!U&&(i.stencilMask(jt),it=jt)},setFunc:function(jt,Ye,hn){(k!==jt||Y!==Ye||lt!==hn)&&(i.stencilFunc(jt,Ye,hn),k=jt,Y=Ye,lt=hn)},setOp:function(jt,Ye,hn){(ct!==jt||Lt!==Ye||ce!==hn)&&(i.stencilOp(jt,Ye,hn),ct=jt,Lt=Ye,ce=hn)},setLocked:function(jt){U=jt},setClear:function(jt){Se!==jt&&(i.clearStencil(jt),Se=jt)},reset:function(){U=!1,it=null,k=null,Y=null,lt=null,ct=null,Lt=null,ce=null,Se=null}}}const a=new e,r=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},p=new WeakMap,d=[],g=null,v=!1,m=null,f=null,b=null,S=null,M=null,R=null,_=null,A=new Ot(0,0,0),w=0,E=!1,T=null,L=null,G=null,B=null,W=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,J=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=J>=2);let at=null,ut={};const Tt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),ne=new te().fromArray(Tt),q=new te().fromArray(Ft);function et(U,it,k,Y){const lt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(U,ct),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<k;Lt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,Y,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(it+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return ct}const gt={};gt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),r.setFunc(Pi),Bt(!1),Gt(Oo),rt(i.CULL_FACE),N(In);function rt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function bt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function $t(U,it){return u[U]!==it?(i.bindFramebuffer(U,it),u[U]=it,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=it),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=it),!0):!1}function At(U,it){let k=d,Y=!1;if(U){k=p.get(it),k===void 0&&(k=[],p.set(it,k));const lt=U.textures;if(k.length!==lt.length||k[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Lt=lt.length;ct<Lt;ct++)k[ct]=i.COLOR_ATTACHMENT0+ct;k.length=lt.length,Y=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,Y=!0);Y&&i.drawBuffers(k)}function he(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const oe={[Zn]:i.FUNC_ADD,[ih]:i.FUNC_SUBTRACT,[sh]:i.FUNC_REVERSE_SUBTRACT};oe[ah]=i.MIN,oe[rh]=i.MAX;const Ht={[oh]:i.ZERO,[ch]:i.ONE,[lh]:i.SRC_COLOR,[or]:i.SRC_ALPHA,[mh]:i.SRC_ALPHA_SATURATE,[fh]:i.DST_COLOR,[uh]:i.DST_ALPHA,[hh]:i.ONE_MINUS_SRC_COLOR,[cr]:i.ONE_MINUS_SRC_ALPHA,[ph]:i.ONE_MINUS_DST_COLOR,[dh]:i.ONE_MINUS_DST_ALPHA,[gh]:i.CONSTANT_COLOR,[_h]:i.ONE_MINUS_CONSTANT_COLOR,[vh]:i.CONSTANT_ALPHA,[Mh]:i.ONE_MINUS_CONSTANT_ALPHA};function N(U,it,k,Y,lt,ct,Lt,ce,Se,jt){if(U===In){v===!0&&(bt(i.BLEND),v=!1);return}if(v===!1&&(rt(i.BLEND),v=!0),U!==nh){if(U!==m||jt!==E){if((f!==Zn||M!==Zn)&&(i.blendEquation(i.FUNC_ADD),f=Zn,M=Zn),jt)switch(U){case On:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oa:i.blendFunc(i.ONE,i.ONE);break;case Fo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ho:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case On:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Fo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ho:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,S=null,R=null,_=null,A.set(0,0,0),w=0,m=U,E=jt}return}lt=lt||it,ct=ct||k,Lt=Lt||Y,(it!==f||lt!==M)&&(i.blendEquationSeparate(oe[it],oe[lt]),f=it,M=lt),(k!==b||Y!==S||ct!==R||Lt!==_)&&(i.blendFuncSeparate(Ht[k],Ht[Y],Ht[ct],Ht[Lt]),b=k,S=Y,R=ct,_=Lt),(ce.equals(A)===!1||Se!==w)&&(i.blendColor(ce.r,ce.g,ce.b,Se),A.copy(ce),w=Se),m=U,E=!1}function We(U,it){U.side===tn?bt(i.CULL_FACE):rt(i.CULL_FACE);let k=U.side===Ne;it&&(k=!k),Bt(k),U.blending===On&&U.transparent===!1?N(In):N(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),a.setMask(U.colorWrite);const Y=U.stencilWrite;o.setTest(Y),Y&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ae(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(U){T!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),T=U)}function Gt(U){U!==Ql?(rt(i.CULL_FACE),U!==L&&(U===Oo?i.cullFace(i.BACK):U===th?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),L=U}function yt(U){U!==G&&(z&&i.lineWidth(U),G=U)}function ae(U,it,k){U?(rt(i.POLYGON_OFFSET_FILL),(B!==it||W!==k)&&(i.polygonOffset(it,k),B=it,W=k)):bt(i.POLYGON_OFFSET_FILL)}function Mt(U){U?rt(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function C(U){U===void 0&&(U=i.TEXTURE0+K-1),at!==U&&(i.activeTexture(U),at=U)}function x(U,it,k){k===void 0&&(at===null?k=i.TEXTURE0+K-1:k=at);let Y=ut[k];Y===void 0&&(Y={type:void 0,texture:void 0},ut[k]=Y),(Y.type!==U||Y.texture!==it)&&(at!==k&&(i.activeTexture(k),at=k),i.bindTexture(U,it||gt[U]),Y.type=U,Y.texture=it)}function O(){const U=ut[at];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function $(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(U){ne.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ne.copy(U))}function pt(U){q.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),q.copy(U))}function kt(U,it){let k=l.get(it);k===void 0&&(k=new WeakMap,l.set(it,k));let Y=k.get(U);Y===void 0&&(Y=i.getUniformBlockIndex(it,U.name),k.set(U,Y))}function Pt(U,it){const Y=l.get(it).get(U);c.get(it)!==Y&&(i.uniformBlockBinding(it,Y,U.__bindingPointIndex),c.set(it,Y))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,ut={},u={},p=new WeakMap,d=[],g=null,v=!1,m=null,f=null,b=null,S=null,M=null,R=null,_=null,A=new Ot(0,0,0),w=0,E=!1,T=null,L=null,G=null,B=null,W=null,ne.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:rt,disable:bt,bindFramebuffer:$t,drawBuffers:At,useProgram:he,setBlending:N,setMaterial:We,setFlipSided:Bt,setCullFace:Gt,setLineWidth:yt,setPolygonOffset:ae,setScissorTest:Mt,activeTexture:C,bindTexture:x,unbindTexture:O,compressedTexImage2D:$,compressedTexImage3D:Z,texImage2D:ft,texImage3D:Dt,updateUBOMapping:kt,uniformBlockBinding:Pt,texStorage2D:zt,texStorage3D:tt,texSubImage2D:X,texSubImage3D:_t,compressedTexSubImage2D:ot,compressedTexSubImage3D:dt,scissor:Ct,viewport:pt,reset:se}}function Ng(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new j,h=new WeakMap;let u;const p=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,x){return d?new OffscreenCanvas(C,x):ha("canvas")}function v(C,x,O){let $=1;const Z=Mt(C);if((Z.width>O||Z.height>O)&&($=O/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const X=Math.floor($*Z.width),_t=Math.floor($*Z.height);u===void 0&&(u=g(X,_t));const ot=x?g(X,_t):u;return ot.width=X,ot.height=_t,ot.getContext("2d").drawImage(C,0,0,X,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+_t+")."),ot}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function m(C){return C.generateMipmaps}function f(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,x,O,$,Z=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let X=x;if(x===i.RED&&(O===i.FLOAT&&(X=i.R32F),O===i.HALF_FLOAT&&(X=i.R16F),O===i.UNSIGNED_BYTE&&(X=i.R8)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.R8UI),O===i.UNSIGNED_SHORT&&(X=i.R16UI),O===i.UNSIGNED_INT&&(X=i.R32UI),O===i.BYTE&&(X=i.R8I),O===i.SHORT&&(X=i.R16I),O===i.INT&&(X=i.R32I)),x===i.RG&&(O===i.FLOAT&&(X=i.RG32F),O===i.HALF_FLOAT&&(X=i.RG16F),O===i.UNSIGNED_BYTE&&(X=i.RG8)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RG8UI),O===i.UNSIGNED_SHORT&&(X=i.RG16UI),O===i.UNSIGNED_INT&&(X=i.RG32UI),O===i.BYTE&&(X=i.RG8I),O===i.SHORT&&(X=i.RG16I),O===i.INT&&(X=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGB8UI),O===i.UNSIGNED_SHORT&&(X=i.RGB16UI),O===i.UNSIGNED_INT&&(X=i.RGB32UI),O===i.BYTE&&(X=i.RGB8I),O===i.SHORT&&(X=i.RGB16I),O===i.INT&&(X=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),O===i.UNSIGNED_INT&&(X=i.RGBA32UI),O===i.BYTE&&(X=i.RGBA8I),O===i.SHORT&&(X=i.RGBA16I),O===i.INT&&(X=i.RGBA32I)),x===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),x===i.RGBA){const _t=Z?ca:qt.getTransfer($);O===i.FLOAT&&(X=i.RGBA32F),O===i.HALF_FLOAT&&(X=i.RGBA16F),O===i.UNSIGNED_BYTE&&(X=_t===Jt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function M(C,x){let O;return C?x===null||x===ti||x===Fi?O=i.DEPTH24_STENCIL8:x===vn?O=i.DEPTH32F_STENCIL8:x===ls&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ti||x===Fi?O=i.DEPTH_COMPONENT24:x===vn?O=i.DEPTH_COMPONENT32F:x===ls&&(O=i.DEPTH_COMPONENT16),O}function R(C,x){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==an&&C.minFilter!==Oe?Math.log2(Math.max(x.width,x.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?x.mipmaps.length:1}function _(C){const x=C.target;x.removeEventListener("dispose",_),w(x),x.isVideoTexture&&h.delete(x)}function A(C){const x=C.target;x.removeEventListener("dispose",A),T(x)}function w(C){const x=n.get(C);if(x.__webglInit===void 0)return;const O=C.source,$=p.get(O);if($){const Z=$[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&E(C),Object.keys($).length===0&&p.delete(O)}n.remove(C)}function E(C){const x=n.get(C);i.deleteTexture(x.__webglTexture);const O=C.source,$=p.get(O);delete $[x.__cacheKey],r.memory.textures--}function T(C){const x=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let Z=0;Z<x.__webglFramebuffer[$].length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[$][Z]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const O=C.textures;for(let $=0,Z=O.length;$<Z;$++){const X=n.get(O[$]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),r.memory.textures--),n.remove(O[$])}n.remove(C)}let L=0;function G(){L=0}function B(){const C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function W(C){const x=[];return x.push(C.wrapS),x.push(C.wrapT),x.push(C.wrapR||0),x.push(C.magFilter),x.push(C.minFilter),x.push(C.anisotropy),x.push(C.internalFormat),x.push(C.format),x.push(C.type),x.push(C.generateMipmaps),x.push(C.premultiplyAlpha),x.push(C.flipY),x.push(C.unpackAlignment),x.push(C.colorSpace),x.join()}function K(C,x){const O=n.get(C);if(C.isVideoTexture&&yt(C),C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){const $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,C,x);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function z(C,x){const O=n.get(C);if(C.version>0&&O.__version!==C.version){q(O,C,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function J(C,x){const O=n.get(C);if(C.version>0&&O.__version!==C.version){q(O,C,x);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function V(C,x){const O=n.get(C);if(C.version>0&&O.__version!==C.version){et(O,C,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}const at={[vr]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[Mr]:i.MIRRORED_REPEAT},ut={[an]:i.NEAREST,[Ch]:i.NEAREST_MIPMAP_NEAREST,[xs]:i.NEAREST_MIPMAP_LINEAR,[Oe]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[_n]:i.LINEAR_MIPMAP_LINEAR},Tt={[Lh]:i.NEVER,[Hh]:i.ALWAYS,[Uh]:i.LESS,[_l]:i.LEQUAL,[Ph]:i.EQUAL,[Fh]:i.GEQUAL,[Ih]:i.GREATER,[Oh]:i.NOTEQUAL};function Ft(C,x){if(x.type===vn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Oe||x.magFilter===ya||x.magFilter===xs||x.magFilter===_n||x.minFilter===Oe||x.minFilter===ya||x.minFilter===xs||x.minFilter===_n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,at[x.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,at[x.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,at[x.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ut[x.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ut[x.minFilter]),x.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Tt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===an||x.minFilter!==xs&&x.minFilter!==_n||x.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ne(C,x){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,x.addEventListener("dispose",_));const $=x.source;let Z=p.get($);Z===void 0&&(Z={},p.set($,Z));const X=W(x);if(X!==C.__cacheKey){Z[X]===void 0&&(Z[X]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,O=!0),Z[X].usedTimes++;const _t=Z[C.__cacheKey];_t!==void 0&&(Z[C.__cacheKey].usedTimes--,_t.usedTimes===0&&E(x)),C.__cacheKey=X,C.__webglTexture=Z[X].texture}return O}function q(C,x,O){let $=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&($=i.TEXTURE_3D);const Z=ne(C,x),X=x.source;e.bindTexture($,C.__webglTexture,i.TEXTURE0+O);const _t=n.get(X);if(X.version!==_t.__version||Z===!0){e.activeTexture(i.TEXTURE0+O);const ot=qt.getPrimaries(qt.workingColorSpace),dt=x.colorSpace===Un?null:qt.getPrimaries(x.colorSpace),zt=x.colorSpace===Un||ot===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let tt=v(x.image,!1,s.maxTextureSize);tt=ae(x,tt);const ft=a.convert(x.format,x.colorSpace),Dt=a.convert(x.type);let Ct=S(x.internalFormat,ft,Dt,x.colorSpace,x.isVideoTexture);Ft($,x);let pt;const kt=x.mipmaps,Pt=x.isVideoTexture!==!0,se=_t.__version===void 0||Z===!0,U=X.dataReady,it=R(x,tt);if(x.isDepthTexture)Ct=M(x.format===Hi,x.type),se&&(Pt?e.texStorage2D(i.TEXTURE_2D,1,Ct,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,Ct,tt.width,tt.height,0,ft,Dt,null));else if(x.isDataTexture)if(kt.length>0){Pt&&se&&e.texStorage2D(i.TEXTURE_2D,it,Ct,kt[0].width,kt[0].height);for(let k=0,Y=kt.length;k<Y;k++)pt=kt[k],Pt?U&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,pt.width,pt.height,ft,Dt,pt.data):e.texImage2D(i.TEXTURE_2D,k,Ct,pt.width,pt.height,0,ft,Dt,pt.data);x.generateMipmaps=!1}else Pt?(se&&e.texStorage2D(i.TEXTURE_2D,it,Ct,tt.width,tt.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt.width,tt.height,ft,Dt,tt.data)):e.texImage2D(i.TEXTURE_2D,0,Ct,tt.width,tt.height,0,ft,Dt,tt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Pt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,it,Ct,kt[0].width,kt[0].height,tt.depth);for(let k=0,Y=kt.length;k<Y;k++)if(pt=kt[k],x.format!==nn)if(ft!==null)if(Pt){if(U)if(x.layerUpdates.size>0){const lt=yc(pt.width,pt.height,x.format,x.type);for(const ct of x.layerUpdates){const Lt=pt.data.subarray(ct*lt/pt.data.BYTES_PER_ELEMENT,(ct+1)*lt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,ct,pt.width,pt.height,1,ft,Lt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,pt.width,pt.height,tt.depth,ft,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,k,Ct,pt.width,pt.height,tt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,pt.width,pt.height,tt.depth,ft,Dt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,k,Ct,pt.width,pt.height,tt.depth,0,ft,Dt,pt.data)}else{Pt&&se&&e.texStorage2D(i.TEXTURE_2D,it,Ct,kt[0].width,kt[0].height);for(let k=0,Y=kt.length;k<Y;k++)pt=kt[k],x.format!==nn?ft!==null?Pt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,k,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,k,Ct,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?U&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,pt.width,pt.height,ft,Dt,pt.data):e.texImage2D(i.TEXTURE_2D,k,Ct,pt.width,pt.height,0,ft,Dt,pt.data)}else if(x.isDataArrayTexture)if(Pt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,it,Ct,tt.width,tt.height,tt.depth),U)if(x.layerUpdates.size>0){const k=yc(tt.width,tt.height,x.format,x.type);for(const Y of x.layerUpdates){const lt=tt.data.subarray(Y*k/tt.data.BYTES_PER_ELEMENT,(Y+1)*k/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,tt.width,tt.height,1,ft,Dt,lt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ft,Dt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,tt.width,tt.height,tt.depth,0,ft,Dt,tt.data);else if(x.isData3DTexture)Pt?(se&&e.texStorage3D(i.TEXTURE_3D,it,Ct,tt.width,tt.height,tt.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ft,Dt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,tt.width,tt.height,tt.depth,0,ft,Dt,tt.data);else if(x.isFramebufferTexture){if(se)if(Pt)e.texStorage2D(i.TEXTURE_2D,it,Ct,tt.width,tt.height);else{let k=tt.width,Y=tt.height;for(let lt=0;lt<it;lt++)e.texImage2D(i.TEXTURE_2D,lt,Ct,k,Y,0,ft,Dt,null),k>>=1,Y>>=1}}else if(kt.length>0){if(Pt&&se){const k=Mt(kt[0]);e.texStorage2D(i.TEXTURE_2D,it,Ct,k.width,k.height)}for(let k=0,Y=kt.length;k<Y;k++)pt=kt[k],Pt?U&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,ft,Dt,pt):e.texImage2D(i.TEXTURE_2D,k,Ct,ft,Dt,pt);x.generateMipmaps=!1}else if(Pt){if(se){const k=Mt(tt);e.texStorage2D(i.TEXTURE_2D,it,Ct,k.width,k.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Dt,tt)}else e.texImage2D(i.TEXTURE_2D,0,Ct,ft,Dt,tt);m(x)&&f($),_t.__version=X.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function et(C,x,O){if(x.image.length!==6)return;const $=ne(C,x),Z=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+O);const X=n.get(Z);if(Z.version!==X.__version||$===!0){e.activeTexture(i.TEXTURE0+O);const _t=qt.getPrimaries(qt.workingColorSpace),ot=x.colorSpace===Un?null:qt.getPrimaries(x.colorSpace),dt=x.colorSpace===Un||_t===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const zt=x.isCompressedTexture||x.image[0].isCompressedTexture,tt=x.image[0]&&x.image[0].isDataTexture,ft=[];for(let Y=0;Y<6;Y++)!zt&&!tt?ft[Y]=v(x.image[Y],!0,s.maxCubemapSize):ft[Y]=tt?x.image[Y].image:x.image[Y],ft[Y]=ae(x,ft[Y]);const Dt=ft[0],Ct=a.convert(x.format,x.colorSpace),pt=a.convert(x.type),kt=S(x.internalFormat,Ct,pt,x.colorSpace),Pt=x.isVideoTexture!==!0,se=X.__version===void 0||$===!0,U=Z.dataReady;let it=R(x,Dt);Ft(i.TEXTURE_CUBE_MAP,x);let k;if(zt){Pt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,it,kt,Dt.width,Dt.height);for(let Y=0;Y<6;Y++){k=ft[Y].mipmaps;for(let lt=0;lt<k.length;lt++){const ct=k[lt];x.format!==nn?Ct!==null?Pt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,lt,0,0,ct.width,ct.height,Ct,ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,lt,kt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,lt,0,0,ct.width,ct.height,Ct,pt,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,lt,kt,ct.width,ct.height,0,Ct,pt,ct.data)}}}else{if(k=x.mipmaps,Pt&&se){k.length>0&&it++;const Y=Mt(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,it,kt,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(tt){Pt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ft[Y].width,ft[Y].height,Ct,pt,ft[Y].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,kt,ft[Y].width,ft[Y].height,0,Ct,pt,ft[Y].data);for(let lt=0;lt<k.length;lt++){const Lt=k[lt].image[Y].image;Pt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,lt+1,0,0,Lt.width,Lt.height,Ct,pt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,lt+1,kt,Lt.width,Lt.height,0,Ct,pt,Lt.data)}}else{Pt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ct,pt,ft[Y]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,kt,Ct,pt,ft[Y]);for(let lt=0;lt<k.length;lt++){const ct=k[lt];Pt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,lt+1,0,0,Ct,pt,ct.image[Y]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,lt+1,kt,Ct,pt,ct.image[Y])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),X.__version=Z.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function gt(C,x,O,$,Z,X){const _t=a.convert(O.format,O.colorSpace),ot=a.convert(O.type),dt=S(O.internalFormat,_t,ot,O.colorSpace),zt=n.get(x),tt=n.get(O);if(tt.__renderTarget=x,!zt.__hasExternalTextures){const ft=Math.max(1,x.width>>X),Dt=Math.max(1,x.height>>X);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,X,dt,ft,Dt,x.depth,0,_t,ot,null):e.texImage2D(Z,X,dt,ft,Dt,0,_t,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Gt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Z,tt.__webglTexture,0,Bt(x)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Z,tt.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(C,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,C),x.depthBuffer){const $=x.depthTexture,Z=$&&$.isDepthTexture?$.type:null,X=M(x.stencilBuffer,Z),_t=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=Bt(x);Gt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,X,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,X,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,X,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,C)}else{const $=x.textures;for(let Z=0;Z<$.length;Z++){const X=$[Z],_t=a.convert(X.format,X.colorSpace),ot=a.convert(X.type),dt=S(X.internalFormat,_t,ot,X.colorSpace),zt=Bt(x);O&&Gt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,dt,x.width,x.height):Gt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,dt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,dt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(C,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(x.depthTexture);$.__renderTarget=x,(!$.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);const Z=$.__webglTexture,X=Bt(x);if(x.depthTexture.format===Ri)Gt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(x.depthTexture.format===Hi)Gt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function $t(C){const x=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==C.depthTexture){const $=C.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),$){const Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=$}if(C.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");bt(x.__webglFramebuffer,C)}else if(O){x.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[$]),x.__webglDepthbuffer[$]===void 0)x.__webglDepthbuffer[$]=i.createRenderbuffer(),rt(x.__webglDepthbuffer[$],C,!1);else{const Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,X)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),rt(x.__webglDepthbuffer,C,!1);else{const $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(C,x,O){const $=n.get(C);x!==void 0&&gt($.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&$t(C)}function he(C){const x=C.texture,O=n.get(C),$=n.get(x);C.addEventListener("dispose",A);const Z=C.textures,X=C.isWebGLCubeRenderTarget===!0,_t=Z.length>1;if(_t||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=x.version,r.memory.textures++),X){O.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[ot]=[];for(let dt=0;dt<x.mipmaps.length;dt++)O.__webglFramebuffer[ot][dt]=i.createFramebuffer()}else O.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let ot=0;ot<x.mipmaps.length;ot++)O.__webglFramebuffer[ot]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(_t)for(let ot=0,dt=Z.length;ot<dt;ot++){const zt=n.get(Z[ot]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&Gt(C)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ot=0;ot<Z.length;ot++){const dt=Z[ot];O.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ot]);const zt=a.convert(dt.format,dt.colorSpace),tt=a.convert(dt.type),ft=S(dt.internalFormat,zt,tt,dt.colorSpace,C.isXRRenderTarget===!0),Dt=Bt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,ft,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,O.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,x);for(let ot=0;ot<6;ot++)if(x.mipmaps&&x.mipmaps.length>0)for(let dt=0;dt<x.mipmaps.length;dt++)gt(O.__webglFramebuffer[ot][dt],C,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,dt);else gt(O.__webglFramebuffer[ot],C,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(x)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let ot=0,dt=Z.length;ot<dt;ot++){const zt=Z[ot],tt=n.get(zt);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture),Ft(i.TEXTURE_2D,zt),gt(O.__webglFramebuffer,C,zt,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,0),m(zt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ot=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,$.__webglTexture),Ft(ot,x),x.mipmaps&&x.mipmaps.length>0)for(let dt=0;dt<x.mipmaps.length;dt++)gt(O.__webglFramebuffer[dt],C,x,i.COLOR_ATTACHMENT0,ot,dt);else gt(O.__webglFramebuffer,C,x,i.COLOR_ATTACHMENT0,ot,0);m(x)&&f(ot),e.unbindTexture()}C.depthBuffer&&$t(C)}function oe(C){const x=C.textures;for(let O=0,$=x.length;O<$;O++){const Z=x[O];if(m(Z)){const X=b(C),_t=n.get(Z).__webglTexture;e.bindTexture(X,_t),f(X),e.unbindTexture()}}}const Ht=[],N=[];function We(C){if(C.samples>0){if(Gt(C)===!1){const x=C.textures,O=C.width,$=C.height;let Z=i.COLOR_BUFFER_BIT;const X=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(C),ot=x.length>1;if(ot)for(let dt=0;dt<x.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let dt=0;dt<x.length;dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);const zt=n.get(x[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,O,$,0,0,O,$,Z,i.NEAREST),c===!0&&(Ht.length=0,N.length=0,Ht.push(i.COLOR_ATTACHMENT0+dt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ht.push(X),N.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let dt=0;dt<x.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);const zt=n.get(x[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const x=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Bt(C){return Math.min(s.maxSamples,C.samples)}function Gt(C){const x=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function yt(C){const x=r.render.frame;h.get(C)!==x&&(h.set(C,x),C.update())}function ae(C,x){const O=C.colorSpace,$=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==Bi&&O!==Un&&(qt.getTransfer(O)===Jt?($!==nn||Z!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function Mt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=G,this.setTexture2D=K,this.setTexture2DArray=z,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=At,this.setupRenderTarget=he,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Gt}function Lg(i,t){function e(n,s=Un){let a;const r=qt.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===ao)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ro)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rl)return i.BYTE;if(n===ol)return i.SHORT;if(n===ls)return i.UNSIGNED_SHORT;if(n===so)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===ds)return i.HALF_FLOAT;if(n===ll)return i.ALPHA;if(n===hl)return i.RGB;if(n===nn)return i.RGBA;if(n===ul)return i.LUMINANCE;if(n===dl)return i.LUMINANCE_ALPHA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===oo)return i.RED_INTEGER;if(n===pl)return i.RG;if(n===co)return i.RG_INTEGER;if(n===lo)return i.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(r===Jt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ta)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ta)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xr||n===Tr||n===yr||n===Sr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===xr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Er||n===br||n===Dr)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Er||n===br)return r===Jt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Dr)return r===Jt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ar||n===Cr||n===wr||n===Rr||n===Nr||n===Lr||n===Ur||n===Pr||n===Ir||n===Or||n===Fr||n===Hr||n===Br||n===Gr)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Ar)return r===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cr)return r===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wr)return r===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rr)return r===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nr)return r===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lr)return r===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ur)return r===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pr)return r===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ir)return r===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Or)return r===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fr)return r===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hr)return r===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Br)return r===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gr)return r===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sa||n===kr||n===Vr)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===sa)return r===Jt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ml||n===zr||n===Wr||n===Xr)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===sa)return a.COMPRESSED_RED_RGTC1_EXT;if(n===zr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pg=`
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

}`;class Ig{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Le,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ln({vertexShader:Ug,fragmentShader:Pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xt(new _s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Og extends ii{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,u=null,p=null,d=null,g=null;const v=new Ig,m=e.getContextAttributes();let f=null,b=null;const S=[],M=[],R=new j;let _=null;const A=new ke;A.viewport=new te;const w=new ke;w.viewport=new te;const E=[A,w],T=new Qu;let L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=S[q];return et===void 0&&(et=new Va,S[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=S[q];return et===void 0&&(et=new Va,S[q]=et),et.getGripSpace()},this.getHand=function(q){let et=S[q];return et===void 0&&(et=new Va,S[q]=et),et.getHandSpace()};function B(q){const et=M.indexOf(q.inputSource);if(et===-1)return;const gt=S[et];gt!==void 0&&(gt.update(q.inputSource,q.frame,l||r),gt.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",K);for(let q=0;q<S.length;q++){const et=M[q];et!==null&&(M[q]=null,S[q].disconnect(et))}L=null,G=null,v.reset(),t.setRenderTarget(f),d=null,p=null,u=null,s=null,b=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",W),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,rt=null,bt=null;m.depth&&(bt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=m.stencil?Hi:Ri,rt=m.stencil?Fi:ti);const $t={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:a};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer($t),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new ei(p.textureWidth,p.textureHeight,{format:nn,type:yn,depthTexture:new Cl(p.textureWidth,p.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const gt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new ei(d.framebufferWidth,d.framebufferHeight,{format:nn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(q){for(let et=0;et<q.removed.length;et++){const gt=q.removed[et],rt=M.indexOf(gt);rt>=0&&(M[rt]=null,S[rt].disconnect(gt))}for(let et=0;et<q.added.length;et++){const gt=q.added[et];let rt=M.indexOf(gt);if(rt===-1){for(let $t=0;$t<S.length;$t++)if($t>=M.length){M.push(gt),rt=$t;break}else if(M[$t]===null){M[$t]=gt,rt=$t;break}if(rt===-1)break}const bt=S[rt];bt&&bt.connect(gt)}}const z=new D,J=new D;function V(q,et,gt){z.setFromMatrixPosition(et.matrixWorld),J.setFromMatrixPosition(gt.matrixWorld);const rt=z.distanceTo(J),bt=et.projectionMatrix.elements,$t=gt.projectionMatrix.elements,At=bt[14]/(bt[10]-1),he=bt[14]/(bt[10]+1),oe=(bt[9]+1)/bt[5],Ht=(bt[9]-1)/bt[5],N=(bt[8]-1)/bt[0],We=($t[8]+1)/$t[0],Bt=At*N,Gt=At*We,yt=rt/(-N+We),ae=yt*-N;if(et.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ae),q.translateZ(yt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),bt[10]===-1)q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Mt=At+yt,C=he+yt,x=Bt-ae,O=Gt+(rt-ae),$=oe*he/C*Mt,Z=Ht*he/C*Mt;q.projectionMatrix.makePerspective(x,O,$,Z,Mt,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function at(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let et=q.near,gt=q.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(gt=v.depthFar)),T.near=w.near=A.near=et,T.far=w.far=A.far=gt,(L!==T.near||G!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),L=T.near,G=T.far),A.layers.mask=q.layers.mask|2,w.layers.mask=q.layers.mask|4,T.layers.mask=A.layers.mask|w.layers.mask;const rt=q.parent,bt=T.cameras;at(T,rt);for(let $t=0;$t<bt.length;$t++)at(bt[$t],rt);bt.length===2?V(T,A,w):T.projectionMatrix.copy(A.projectionMatrix),ut(q,T,rt)};function ut(q,et,gt){gt===null?q.matrix.copy(et.matrixWorld):(q.matrix.copy(gt.matrixWorld),q.matrix.invert(),q.matrix.multiply(et.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=hs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(q){c=q,p!==null&&(p.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(T)};let Tt=null;function Ft(q,et){if(h=et.getViewerPose(l||r),g=et,h!==null){const gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let rt=!1;gt.length!==T.cameras.length&&(T.cameras.length=0,rt=!0);for(let At=0;At<gt.length;At++){const he=gt[At];let oe=null;if(d!==null)oe=d.getViewport(he);else{const N=u.getViewSubImage(p,he);oe=N.viewport,At===0&&(t.setRenderTargetTextures(b,N.colorTexture,p.ignoreDepthValues?void 0:N.depthStencilTexture),t.setRenderTarget(b))}let Ht=E[At];Ht===void 0&&(Ht=new ke,Ht.layers.enable(At),Ht.viewport=new te,E[At]=Ht),Ht.matrix.fromArray(he.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(he.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(oe.x,oe.y,oe.width,oe.height),At===0&&(T.matrix.copy(Ht.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),rt===!0&&T.cameras.push(Ht)}const bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const At=u.getDepthInformation(gt[0]);At&&At.isValid&&At.texture&&v.init(t,At,s.renderState)}}for(let gt=0;gt<S.length;gt++){const rt=M[gt],bt=S[gt];rt!==null&&bt!==void 0&&bt.update(rt,et,l||r)}Tt&&Tt(q,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const ne=new Ul;ne.setAnimationLoop(Ft),this.setAnimationLoop=function(q){Tt=q},this.dispose=function(){}}}const Yn=new cn,Fg=new ee;function Hg(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Sl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,S,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(m,f):f.isMeshToonMaterial?(a(m,f),u(m,f)):f.isMeshPhongMaterial?(a(m,f),h(m,f)):f.isMeshStandardMaterial?(a(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,M)):f.isMeshMatcapMaterial?(a(m,f),g(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),v(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,b,S):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ne&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ne&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const b=t.get(f),S=b.envMap,M=b.envMapRotation;S&&(m.envMap.value=S,Yn.copy(M),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),m.envMapRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(Yn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,b,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ne&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const b=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Bg(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,S){const M=S.program;n.uniformBlockBinding(b,M)}function l(b,S){let M=s[b.id];M===void 0&&(g(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",m));const R=S.program;n.updateUBOMapping(b,R);const _=t.render.frame;a[b.id]!==_&&(p(b),a[b.id]=_)}function h(b){const S=u();b.__bindingPointIndex=S;const M=i.createBuffer(),R=b.__size,_=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,R,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function u(){for(let b=0;b<o;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){const S=s[b.id],M=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,A=M.length;_<A;_++){const w=Array.isArray(M[_])?M[_]:[M[_]];for(let E=0,T=w.length;E<T;E++){const L=w[E];if(d(L,_,E,R)===!0){const G=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let K=0;K<B.length;K++){const z=B[K],J=v(z);typeof z=="number"||typeof z=="boolean"?(L.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,G+W,L.__data)):z.isMatrix3?(L.__data[0]=z.elements[0],L.__data[1]=z.elements[1],L.__data[2]=z.elements[2],L.__data[3]=0,L.__data[4]=z.elements[3],L.__data[5]=z.elements[4],L.__data[6]=z.elements[5],L.__data[7]=0,L.__data[8]=z.elements[6],L.__data[9]=z.elements[7],L.__data[10]=z.elements[8],L.__data[11]=0):(z.toArray(L.__data,W),W+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,S,M,R){const _=b.value,A=S+"_"+M;if(R[A]===void 0)return typeof _=="number"||typeof _=="boolean"?R[A]=_:R[A]=_.clone(),!0;{const w=R[A];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return R[A]=_,!0}else if(w.equals(_)===!1)return w.copy(_),!0}return!1}function g(b){const S=b.uniforms;let M=0;const R=16;for(let A=0,w=S.length;A<w;A++){const E=Array.isArray(S[A])?S[A]:[S[A]];for(let T=0,L=E.length;T<L;T++){const G=E[T],B=Array.isArray(G.value)?G.value:[G.value];for(let W=0,K=B.length;W<K;W++){const z=B[W],J=v(z),V=M%R,at=V%J.boundary,ut=V+at;M+=at,ut!==0&&R-ut<J.storage&&(M+=R-ut),G.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=M,M+=J.storage}}}const _=M%R;return _>0&&(M+=R-_),b.__size=M,b.__cache={},this}function v(b){const S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function m(b){const S=b.target;S.removeEventListener("dispose",m);const M=r.indexOf(S.__bindingPointIndex);r.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete a[S.id]}function f(){for(const b in s)i.deleteBuffer(s[b]);r=[],s={},a={}}return{bind:c,update:l,dispose:f}}class Gg{constructor(t={}){const{canvas:e=eu(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const b=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ye,this.toneMapping=Fn,this.toneMappingExposure=1;const M=this;let R=!1,_=0,A=0,w=null,E=-1,T=null;const L=new te,G=new te;let B=null;const W=new Ot(0);let K=0,z=e.width,J=e.height,V=1,at=null,ut=null;const Tt=new te(0,0,z,J),Ft=new te(0,0,z,J);let ne=!1;const q=new mo;let et=!1,gt=!1;this.transmissionResolutionScale=1;const rt=new ee,bt=new ee,$t=new D,At=new te,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function Ht(){return w===null?V:1}let N=n;function We(y,P){return e.getContext(y,P)}try{const y={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${io}`),e.addEventListener("webglcontextlost",Y,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),N===null){const P="webgl2";if(N=We(P,y),N===null)throw We(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Bt,Gt,yt,ae,Mt,C,x,O,$,Z,X,_t,ot,dt,zt,tt,ft,Dt,Ct,pt,kt,Pt,se,U;function it(){Bt=new jp(N),Bt.init(),Pt=new Lg(N,Bt),Gt=new zp(N,Bt,t,Pt),yt=new Rg(N,Bt),Gt.reverseDepthBuffer&&p&&yt.buffers.depth.setReversed(!0),ae=new Qp(N),Mt=new _g,C=new Ng(N,Bt,yt,Mt,Gt,Pt,ae),x=new Xp(M),O=new Kp(M),$=new sd(N),se=new kp(N,$),Z=new Zp(N,$,ae,se),X=new em(N,Z,$,ae),Ct=new tm(N,Gt,C),tt=new Wp(Mt),_t=new gg(M,x,O,Bt,Gt,se,tt),ot=new Hg(M,Mt),dt=new Mg,zt=new bg(Bt),Dt=new Gp(M,x,O,yt,X,d,c),ft=new Cg(M,X,Gt),U=new Bg(N,ae,Gt,yt),pt=new Vp(N,Bt,ae),kt=new Jp(N,Bt,ae),ae.programs=_t.programs,M.capabilities=Gt,M.extensions=Bt,M.properties=Mt,M.renderLists=dt,M.shadowMap=ft,M.state=yt,M.info=ae}it();const k=new Og(M,N);this.xr=k,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const y=Bt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Bt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(y){y!==void 0&&(V=y,this.setSize(z,J,!1))},this.getSize=function(y){return y.set(z,J)},this.setSize=function(y,P,F=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=y,J=P,e.width=Math.floor(y*V),e.height=Math.floor(P*V),F===!0&&(e.style.width=y+"px",e.style.height=P+"px"),this.setViewport(0,0,y,P)},this.getDrawingBufferSize=function(y){return y.set(z*V,J*V).floor()},this.setDrawingBufferSize=function(y,P,F){z=y,J=P,V=F,e.width=Math.floor(y*F),e.height=Math.floor(P*F),this.setViewport(0,0,y,P)},this.getCurrentViewport=function(y){return y.copy(L)},this.getViewport=function(y){return y.copy(Tt)},this.setViewport=function(y,P,F,H){y.isVector4?Tt.set(y.x,y.y,y.z,y.w):Tt.set(y,P,F,H),yt.viewport(L.copy(Tt).multiplyScalar(V).round())},this.getScissor=function(y){return y.copy(Ft)},this.setScissor=function(y,P,F,H){y.isVector4?Ft.set(y.x,y.y,y.z,y.w):Ft.set(y,P,F,H),yt.scissor(G.copy(Ft).multiplyScalar(V).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(y){yt.setScissorTest(ne=y)},this.setOpaqueSort=function(y){at=y},this.setTransparentSort=function(y){ut=y},this.getClearColor=function(y){return y.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(y=!0,P=!0,F=!0){let H=0;if(y){let I=!1;if(w!==null){const Q=w.texture.format;I=Q===lo||Q===co||Q===oo}if(I){const Q=w.texture.type,st=Q===yn||Q===ti||Q===ls||Q===Fi||Q===ao||Q===ro,ht=Dt.getClearColor(),mt=Dt.getClearAlpha(),wt=ht.r,Rt=ht.g,St=ht.b;st?(g[0]=wt,g[1]=Rt,g[2]=St,g[3]=mt,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=wt,v[1]=Rt,v[2]=St,v[3]=mt,N.clearBufferiv(N.COLOR,0,v))}else H|=N.COLOR_BUFFER_BIT}P&&(H|=N.DEPTH_BUFFER_BIT),F&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Y,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Dt.dispose(),dt.dispose(),zt.dispose(),Mt.dispose(),x.dispose(),O.dispose(),X.dispose(),se.dispose(),U.dispose(),_t.dispose(),k.dispose(),k.removeEventListener("sessionstart",wo),k.removeEventListener("sessionend",Ro),kn.stop()};function Y(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const y=ae.autoReset,P=ft.enabled,F=ft.autoUpdate,H=ft.needsUpdate,I=ft.type;it(),ae.autoReset=y,ft.enabled=P,ft.autoUpdate=F,ft.needsUpdate=H,ft.type=I}function ct(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Lt(y){const P=y.target;P.removeEventListener("dispose",Lt),ce(P)}function ce(y){Se(y),Mt.remove(y)}function Se(y){const P=Mt.get(y).programs;P!==void 0&&(P.forEach(function(F){_t.releaseProgram(F)}),y.isShaderMaterial&&_t.releaseShaderCache(y))}this.renderBufferDirect=function(y,P,F,H,I,Q){P===null&&(P=he);const st=I.isMesh&&I.matrixWorld.determinant()<0,ht=$l(y,P,F,H,I);yt.setMaterial(H,st);let mt=F.index,wt=1;if(H.wireframe===!0){if(mt=Z.getWireframeAttribute(F),mt===void 0)return;wt=2}const Rt=F.drawRange,St=F.attributes.position;let Wt=Rt.start*wt,Yt=(Rt.start+Rt.count)*wt;Q!==null&&(Wt=Math.max(Wt,Q.start*wt),Yt=Math.min(Yt,(Q.start+Q.count)*wt)),mt!==null?(Wt=Math.max(Wt,0),Yt=Math.min(Yt,mt.count)):St!=null&&(Wt=Math.max(Wt,0),Yt=Math.min(Yt,St.count));const de=Yt-Wt;if(de<0||de===1/0)return;se.setup(I,H,ht,F,mt);let le,Xt=pt;if(mt!==null&&(le=$.get(mt),Xt=kt,Xt.setIndex(le)),I.isMesh)H.wireframe===!0?(yt.setLineWidth(H.wireframeLinewidth*Ht()),Xt.setMode(N.LINES)):Xt.setMode(N.TRIANGLES);else if(I.isLine){let Et=H.linewidth;Et===void 0&&(Et=1),yt.setLineWidth(Et*Ht()),I.isLineSegments?Xt.setMode(N.LINES):I.isLineLoop?Xt.setMode(N.LINE_LOOP):Xt.setMode(N.LINE_STRIP)}else I.isPoints?Xt.setMode(N.POINTS):I.isSprite&&Xt.setMode(N.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Kn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Xt.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))Xt.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const Et=I._multiDrawStarts,xe=I._multiDrawCounts,Kt=I._multiDrawCount,Ke=mt?$.get(mt).bytesPerElement:1,si=Mt.get(H).currentProgram.getUniforms();for(let Fe=0;Fe<Kt;Fe++)si.setValue(N,"_gl_DrawID",Fe),Xt.render(Et[Fe]/Ke,xe[Fe])}else if(I.isInstancedMesh)Xt.renderInstances(Wt,de,I.count);else if(F.isInstancedBufferGeometry){const Et=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,xe=Math.min(F.instanceCount,Et);Xt.renderInstances(Wt,de,xe)}else Xt.render(Wt,de)};function jt(y,P,F){y.transparent===!0&&y.side===tn&&y.forceSinglePass===!1?(y.side=Ne,y.needsUpdate=!0,Ms(y,P,F),y.side=Bn,y.needsUpdate=!0,Ms(y,P,F),y.side=tn):Ms(y,P,F)}this.compile=function(y,P,F=null){F===null&&(F=y),f=zt.get(F),f.init(P),S.push(f),F.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),y!==F&&y.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),f.setupLights();const H=new Set;return y.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const Q=I.material;if(Q)if(Array.isArray(Q))for(let st=0;st<Q.length;st++){const ht=Q[st];jt(ht,F,I),H.add(ht)}else jt(Q,F,I),H.add(Q)}),f=S.pop(),H},this.compileAsync=function(y,P,F=null){const H=this.compile(y,P,F);return new Promise(I=>{function Q(){if(H.forEach(function(st){Mt.get(st).currentProgram.isReady()&&H.delete(st)}),H.size===0){I(y);return}setTimeout(Q,10)}Bt.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Ye=null;function hn(y){Ye&&Ye(y)}function wo(){kn.stop()}function Ro(){kn.start()}const kn=new Ul;kn.setAnimationLoop(hn),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(y){Ye=y,k.setAnimationLoop(y),y===null?kn.stop():kn.start()},k.addEventListener("sessionstart",wo),k.addEventListener("sessionend",Ro),this.render=function(y,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(P),P=k.getCamera()),y.isScene===!0&&y.onBeforeRender(M,y,P,w),f=zt.get(y,S.length),f.init(P),S.push(f),bt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),q.setFromProjectionMatrix(bt),gt=this.localClippingEnabled,et=tt.init(this.clippingPlanes,gt),m=dt.get(y,b.length),m.init(),b.push(m),k.enabled===!0&&k.isPresenting===!0){const Q=M.xr.getDepthSensingMesh();Q!==null&&xa(Q,P,-1/0,M.sortObjects)}xa(y,P,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(at,ut),oe=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,oe&&Dt.addToRenderList(m,y),this.info.render.frame++,et===!0&&tt.beginShadows();const F=f.state.shadowsArray;ft.render(F,y,P),et===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,I=m.transmissive;if(f.setupLights(),P.isArrayCamera){const Q=P.cameras;if(I.length>0)for(let st=0,ht=Q.length;st<ht;st++){const mt=Q[st];Lo(H,I,y,mt)}oe&&Dt.render(y);for(let st=0,ht=Q.length;st<ht;st++){const mt=Q[st];No(m,y,mt,mt.viewport)}}else I.length>0&&Lo(H,I,y,P),oe&&Dt.render(y),No(m,y,P);w!==null&&A===0&&(C.updateMultisampleRenderTarget(w),C.updateRenderTargetMipmap(w)),y.isScene===!0&&y.onAfterRender(M,y,P),se.resetDefaultState(),E=-1,T=null,S.pop(),S.length>0?(f=S[S.length-1],et===!0&&tt.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function xa(y,P,F,H){if(y.visible===!1)return;if(y.layers.test(P.layers)){if(y.isGroup)F=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(P);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||q.intersectsSprite(y)){H&&At.setFromMatrixPosition(y.matrixWorld).applyMatrix4(bt);const st=X.update(y),ht=y.material;ht.visible&&m.push(y,st,ht,F,At.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||q.intersectsObject(y))){const st=X.update(y),ht=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),At.copy(y.boundingSphere.center)):(st.boundingSphere===null&&st.computeBoundingSphere(),At.copy(st.boundingSphere.center)),At.applyMatrix4(y.matrixWorld).applyMatrix4(bt)),Array.isArray(ht)){const mt=st.groups;for(let wt=0,Rt=mt.length;wt<Rt;wt++){const St=mt[wt],Wt=ht[St.materialIndex];Wt&&Wt.visible&&m.push(y,st,Wt,F,At.z,St)}}else ht.visible&&m.push(y,st,ht,F,At.z,null)}}const Q=y.children;for(let st=0,ht=Q.length;st<ht;st++)xa(Q[st],P,F,H)}function No(y,P,F,H){const I=y.opaque,Q=y.transmissive,st=y.transparent;f.setupLightsView(F),et===!0&&tt.setGlobalState(M.clippingPlanes,F),H&&yt.viewport(L.copy(H)),I.length>0&&vs(I,P,F),Q.length>0&&vs(Q,P,F),st.length>0&&vs(st,P,F),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Lo(y,P,F,H){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new ei(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?ds:yn,minFilter:_n,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));const Q=f.state.transmissionRenderTarget[H.id],st=H.viewport||L;Q.setSize(st.z*M.transmissionResolutionScale,st.w*M.transmissionResolutionScale);const ht=M.getRenderTarget();M.setRenderTarget(Q),M.getClearColor(W),K=M.getClearAlpha(),K<1&&M.setClearColor(16777215,.5),M.clear(),oe&&Dt.render(F);const mt=M.toneMapping;M.toneMapping=Fn;const wt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),et===!0&&tt.setGlobalState(M.clippingPlanes,H),vs(y,F,H),C.updateMultisampleRenderTarget(Q),C.updateRenderTargetMipmap(Q),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let St=0,Wt=P.length;St<Wt;St++){const Yt=P[St],de=Yt.object,le=Yt.geometry,Xt=Yt.material,Et=Yt.group;if(Xt.side===tn&&de.layers.test(H.layers)){const xe=Xt.side;Xt.side=Ne,Xt.needsUpdate=!0,Uo(de,F,H,le,Xt,Et),Xt.side=xe,Xt.needsUpdate=!0,Rt=!0}}Rt===!0&&(C.updateMultisampleRenderTarget(Q),C.updateRenderTargetMipmap(Q))}M.setRenderTarget(ht),M.setClearColor(W,K),wt!==void 0&&(H.viewport=wt),M.toneMapping=mt}function vs(y,P,F){const H=P.isScene===!0?P.overrideMaterial:null;for(let I=0,Q=y.length;I<Q;I++){const st=y[I],ht=st.object,mt=st.geometry,wt=H===null?st.material:H,Rt=st.group;ht.layers.test(F.layers)&&Uo(ht,P,F,mt,wt,Rt)}}function Uo(y,P,F,H,I,Q){y.onBeforeRender(M,P,F,H,I,Q),y.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),I.onBeforeRender(M,P,F,H,y,Q),I.transparent===!0&&I.side===tn&&I.forceSinglePass===!1?(I.side=Ne,I.needsUpdate=!0,M.renderBufferDirect(F,P,H,I,y,Q),I.side=Bn,I.needsUpdate=!0,M.renderBufferDirect(F,P,H,I,y,Q),I.side=tn):M.renderBufferDirect(F,P,H,I,y,Q),y.onAfterRender(M,P,F,H,I,Q)}function Ms(y,P,F){P.isScene!==!0&&(P=he);const H=Mt.get(y),I=f.state.lights,Q=f.state.shadowsArray,st=I.state.version,ht=_t.getParameters(y,I.state,Q,P,F),mt=_t.getProgramCacheKey(ht);let wt=H.programs;H.environment=y.isMeshStandardMaterial?P.environment:null,H.fog=P.fog,H.envMap=(y.isMeshStandardMaterial?O:x).get(y.envMap||H.environment),H.envMapRotation=H.environment!==null&&y.envMap===null?P.environmentRotation:y.envMapRotation,wt===void 0&&(y.addEventListener("dispose",Lt),wt=new Map,H.programs=wt);let Rt=wt.get(mt);if(Rt!==void 0){if(H.currentProgram===Rt&&H.lightsStateVersion===st)return Io(y,ht),Rt}else ht.uniforms=_t.getUniforms(y),y.onBeforeCompile(ht,M),Rt=_t.acquireProgram(ht,mt),wt.set(mt,Rt),H.uniforms=ht.uniforms;const St=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(St.clippingPlanes=tt.uniform),Io(y,ht),H.needsLights=Kl(y),H.lightsStateVersion=st,H.needsLights&&(St.ambientLightColor.value=I.state.ambient,St.lightProbe.value=I.state.probe,St.directionalLights.value=I.state.directional,St.directionalLightShadows.value=I.state.directionalShadow,St.spotLights.value=I.state.spot,St.spotLightShadows.value=I.state.spotShadow,St.rectAreaLights.value=I.state.rectArea,St.ltc_1.value=I.state.rectAreaLTC1,St.ltc_2.value=I.state.rectAreaLTC2,St.pointLights.value=I.state.point,St.pointLightShadows.value=I.state.pointShadow,St.hemisphereLights.value=I.state.hemi,St.directionalShadowMap.value=I.state.directionalShadowMap,St.directionalShadowMatrix.value=I.state.directionalShadowMatrix,St.spotShadowMap.value=I.state.spotShadowMap,St.spotLightMatrix.value=I.state.spotLightMatrix,St.spotLightMap.value=I.state.spotLightMap,St.pointShadowMap.value=I.state.pointShadowMap,St.pointShadowMatrix.value=I.state.pointShadowMatrix),H.currentProgram=Rt,H.uniformsList=null,Rt}function Po(y){if(y.uniformsList===null){const P=y.currentProgram.getUniforms();y.uniformsList=ra.seqWithValue(P.seq,y.uniforms)}return y.uniformsList}function Io(y,P){const F=Mt.get(y);F.outputColorSpace=P.outputColorSpace,F.batching=P.batching,F.batchingColor=P.batchingColor,F.instancing=P.instancing,F.instancingColor=P.instancingColor,F.instancingMorph=P.instancingMorph,F.skinning=P.skinning,F.morphTargets=P.morphTargets,F.morphNormals=P.morphNormals,F.morphColors=P.morphColors,F.morphTargetsCount=P.morphTargetsCount,F.numClippingPlanes=P.numClippingPlanes,F.numIntersection=P.numClipIntersection,F.vertexAlphas=P.vertexAlphas,F.vertexTangents=P.vertexTangents,F.toneMapping=P.toneMapping}function $l(y,P,F,H,I){P.isScene!==!0&&(P=he),C.resetTextureUnits();const Q=P.fog,st=H.isMeshStandardMaterial?P.environment:null,ht=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Bi,mt=(H.isMeshStandardMaterial?O:x).get(H.envMap||st),wt=H.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Rt=!!F.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),St=!!F.morphAttributes.position,Wt=!!F.morphAttributes.normal,Yt=!!F.morphAttributes.color;let de=Fn;H.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(de=M.toneMapping);const le=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Xt=le!==void 0?le.length:0,Et=Mt.get(H),xe=f.state.lights;if(et===!0&&(gt===!0||y!==T)){const De=y===T&&H.id===E;tt.setState(H,y,De)}let Kt=!1;H.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==xe.state.version||Et.outputColorSpace!==ht||I.isBatchedMesh&&Et.batching===!1||!I.isBatchedMesh&&Et.batching===!0||I.isBatchedMesh&&Et.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Et.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Et.instancing===!1||!I.isInstancedMesh&&Et.instancing===!0||I.isSkinnedMesh&&Et.skinning===!1||!I.isSkinnedMesh&&Et.skinning===!0||I.isInstancedMesh&&Et.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Et.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Et.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Et.instancingMorph===!1&&I.morphTexture!==null||Et.envMap!==mt||H.fog===!0&&Et.fog!==Q||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==tt.numPlanes||Et.numIntersection!==tt.numIntersection)||Et.vertexAlphas!==wt||Et.vertexTangents!==Rt||Et.morphTargets!==St||Et.morphNormals!==Wt||Et.morphColors!==Yt||Et.toneMapping!==de||Et.morphTargetsCount!==Xt)&&(Kt=!0):(Kt=!0,Et.__version=H.version);let Ke=Et.currentProgram;Kt===!0&&(Ke=Ms(H,P,I));let si=!1,Fe=!1,Wi=!1;const re=Ke.getUniforms(),Xe=Et.uniforms;if(yt.useProgram(Ke.program)&&(si=!0,Fe=!0,Wi=!0),H.id!==E&&(E=H.id,Fe=!0),si||T!==y){yt.buffers.depth.getReversed()?(rt.copy(y.projectionMatrix),iu(rt),su(rt),re.setValue(N,"projectionMatrix",rt)):re.setValue(N,"projectionMatrix",y.projectionMatrix),re.setValue(N,"viewMatrix",y.matrixWorldInverse);const Ue=re.map.cameraPosition;Ue!==void 0&&Ue.setValue(N,$t.setFromMatrixPosition(y.matrixWorld)),Gt.logarithmicDepthBuffer&&re.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&re.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),T!==y&&(T=y,Fe=!0,Wi=!0)}if(I.isSkinnedMesh){re.setOptional(N,I,"bindMatrix"),re.setOptional(N,I,"bindMatrixInverse");const De=I.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),re.setValue(N,"boneTexture",De.boneTexture,C))}I.isBatchedMesh&&(re.setOptional(N,I,"batchingTexture"),re.setValue(N,"batchingTexture",I._matricesTexture,C),re.setOptional(N,I,"batchingIdTexture"),re.setValue(N,"batchingIdTexture",I._indirectTexture,C),re.setOptional(N,I,"batchingColorTexture"),I._colorsTexture!==null&&re.setValue(N,"batchingColorTexture",I._colorsTexture,C));const qe=F.morphAttributes;if((qe.position!==void 0||qe.normal!==void 0||qe.color!==void 0)&&Ct.update(I,F,Ke),(Fe||Et.receiveShadow!==I.receiveShadow)&&(Et.receiveShadow=I.receiveShadow,re.setValue(N,"receiveShadow",I.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Xe.envMap.value=mt,Xe.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&P.environment!==null&&(Xe.envMapIntensity.value=P.environmentIntensity),Fe&&(re.setValue(N,"toneMappingExposure",M.toneMappingExposure),Et.needsLights&&Yl(Xe,Wi),Q&&H.fog===!0&&ot.refreshFogUniforms(Xe,Q),ot.refreshMaterialUniforms(Xe,H,V,J,f.state.transmissionRenderTarget[y.id]),ra.upload(N,Po(Et),Xe,C)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ra.upload(N,Po(Et),Xe,C),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&re.setValue(N,"center",I.center),re.setValue(N,"modelViewMatrix",I.modelViewMatrix),re.setValue(N,"normalMatrix",I.normalMatrix),re.setValue(N,"modelMatrix",I.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const De=H.uniformsGroups;for(let Ue=0,Ta=De.length;Ue<Ta;Ue++){const Vn=De[Ue];U.update(Vn,Ke),U.bind(Vn,Ke)}}return Ke}function Yl(y,P){y.ambientLightColor.needsUpdate=P,y.lightProbe.needsUpdate=P,y.directionalLights.needsUpdate=P,y.directionalLightShadows.needsUpdate=P,y.pointLights.needsUpdate=P,y.pointLightShadows.needsUpdate=P,y.spotLights.needsUpdate=P,y.spotLightShadows.needsUpdate=P,y.rectAreaLights.needsUpdate=P,y.hemisphereLights.needsUpdate=P}function Kl(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(y,P,F){Mt.get(y.texture).__webglTexture=P,Mt.get(y.depthTexture).__webglTexture=F;const H=Mt.get(y);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=F===void 0,H.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,P){const F=Mt.get(y);F.__webglFramebuffer=P,F.__useDefaultFramebuffer=P===void 0};const jl=N.createFramebuffer();this.setRenderTarget=function(y,P=0,F=0){w=y,_=P,A=F;let H=!0,I=null,Q=!1,st=!1;if(y){const mt=Mt.get(y);if(mt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(N.FRAMEBUFFER,null),H=!1;else if(mt.__webglFramebuffer===void 0)C.setupRenderTarget(y);else if(mt.__hasExternalTextures)C.rebindTextures(y,Mt.get(y.texture).__webglTexture,Mt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const St=y.depthTexture;if(mt.__boundDepthTexture!==St){if(St!==null&&Mt.has(St)&&(y.width!==St.image.width||y.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(y)}}const wt=y.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(st=!0);const Rt=Mt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Rt[P])?I=Rt[P][F]:I=Rt[P],Q=!0):y.samples>0&&C.useMultisampledRTT(y)===!1?I=Mt.get(y).__webglMultisampledFramebuffer:Array.isArray(Rt)?I=Rt[F]:I=Rt,L.copy(y.viewport),G.copy(y.scissor),B=y.scissorTest}else L.copy(Tt).multiplyScalar(V).floor(),G.copy(Ft).multiplyScalar(V).floor(),B=ne;if(F!==0&&(I=jl),yt.bindFramebuffer(N.FRAMEBUFFER,I)&&H&&yt.drawBuffers(y,I),yt.viewport(L),yt.scissor(G),yt.setScissorTest(B),Q){const mt=Mt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+P,mt.__webglTexture,F)}else if(st){const mt=Mt.get(y.texture),wt=P;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,mt.__webglTexture,F,wt)}else if(y!==null&&F!==0){const mt=Mt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,mt.__webglTexture,F)}E=-1},this.readRenderTargetPixels=function(y,P,F,H,I,Q,st){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=Mt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&st!==void 0&&(ht=ht[st]),ht){yt.bindFramebuffer(N.FRAMEBUFFER,ht);try{const mt=y.texture,wt=mt.format,Rt=mt.type;if(!Gt.textureFormatReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=y.width-H&&F>=0&&F<=y.height-I&&N.readPixels(P,F,H,I,Pt.convert(wt),Pt.convert(Rt),Q)}finally{const mt=w!==null?Mt.get(w).__webglFramebuffer:null;yt.bindFramebuffer(N.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(y,P,F,H,I,Q,st){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=Mt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&st!==void 0&&(ht=ht[st]),ht){const mt=y.texture,wt=mt.format,Rt=mt.type;if(!Gt.textureFormatReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=y.width-H&&F>=0&&F<=y.height-I){yt.bindFramebuffer(N.FRAMEBUFFER,ht);const St=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,St),N.bufferData(N.PIXEL_PACK_BUFFER,Q.byteLength,N.STREAM_READ),N.readPixels(P,F,H,I,Pt.convert(wt),Pt.convert(Rt),0);const Wt=w!==null?Mt.get(w).__webglFramebuffer:null;yt.bindFramebuffer(N.FRAMEBUFFER,Wt);const Yt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await nu(N,Yt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,St),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Q),N.deleteBuffer(St),N.deleteSync(Yt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,P=null,F=0){y.isTexture!==!0&&(Kn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,y=arguments[1]);const H=Math.pow(2,-F),I=Math.floor(y.image.width*H),Q=Math.floor(y.image.height*H),st=P!==null?P.x:0,ht=P!==null?P.y:0;C.setTexture2D(y,0),N.copyTexSubImage2D(N.TEXTURE_2D,F,0,0,st,ht,I,Q),yt.unbindTexture()};const Zl=N.createFramebuffer(),Jl=N.createFramebuffer();this.copyTextureToTexture=function(y,P,F=null,H=null,I=0,Q=null){y.isTexture!==!0&&(Kn("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,y=arguments[1],P=arguments[2],Q=arguments[3]||0,F=null),Q===null&&(I!==0?(Kn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=I,I=0):Q=0);let st,ht,mt,wt,Rt,St,Wt,Yt,de;const le=y.isCompressedTexture?y.mipmaps[Q]:y.image;if(F!==null)st=F.max.x-F.min.x,ht=F.max.y-F.min.y,mt=F.isBox3?F.max.z-F.min.z:1,wt=F.min.x,Rt=F.min.y,St=F.isBox3?F.min.z:0;else{const qe=Math.pow(2,-I);st=Math.floor(le.width*qe),ht=Math.floor(le.height*qe),y.isDataArrayTexture?mt=le.depth:y.isData3DTexture?mt=Math.floor(le.depth*qe):mt=1,wt=0,Rt=0,St=0}H!==null?(Wt=H.x,Yt=H.y,de=H.z):(Wt=0,Yt=0,de=0);const Xt=Pt.convert(P.format),Et=Pt.convert(P.type);let xe;P.isData3DTexture?(C.setTexture3D(P,0),xe=N.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(C.setTexture2DArray(P,0),xe=N.TEXTURE_2D_ARRAY):(C.setTexture2D(P,0),xe=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);const Kt=N.getParameter(N.UNPACK_ROW_LENGTH),Ke=N.getParameter(N.UNPACK_IMAGE_HEIGHT),si=N.getParameter(N.UNPACK_SKIP_PIXELS),Fe=N.getParameter(N.UNPACK_SKIP_ROWS),Wi=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,le.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,le.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,wt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Rt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,St);const re=y.isDataArrayTexture||y.isData3DTexture,Xe=P.isDataArrayTexture||P.isData3DTexture;if(y.isDepthTexture){const qe=Mt.get(y),De=Mt.get(P),Ue=Mt.get(qe.__renderTarget),Ta=Mt.get(De.__renderTarget);yt.bindFramebuffer(N.READ_FRAMEBUFFER,Ue.__webglFramebuffer),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ta.__webglFramebuffer);for(let Vn=0;Vn<mt;Vn++)re&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Mt.get(y).__webglTexture,I,St+Vn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Mt.get(P).__webglTexture,Q,de+Vn)),N.blitFramebuffer(wt,Rt,st,ht,Wt,Yt,st,ht,N.DEPTH_BUFFER_BIT,N.NEAREST);yt.bindFramebuffer(N.READ_FRAMEBUFFER,null),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(I!==0||y.isRenderTargetTexture||Mt.has(y)){const qe=Mt.get(y),De=Mt.get(P);yt.bindFramebuffer(N.READ_FRAMEBUFFER,Zl),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Jl);for(let Ue=0;Ue<mt;Ue++)re?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qe.__webglTexture,I,St+Ue):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qe.__webglTexture,I),Xe?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,De.__webglTexture,Q,de+Ue):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,De.__webglTexture,Q),I!==0?N.blitFramebuffer(wt,Rt,st,ht,Wt,Yt,st,ht,N.COLOR_BUFFER_BIT,N.NEAREST):Xe?N.copyTexSubImage3D(xe,Q,Wt,Yt,de+Ue,wt,Rt,st,ht):N.copyTexSubImage2D(xe,Q,Wt,Yt,wt,Rt,st,ht);yt.bindFramebuffer(N.READ_FRAMEBUFFER,null),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Xe?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(xe,Q,Wt,Yt,de,st,ht,mt,Xt,Et,le.data):P.isCompressedArrayTexture?N.compressedTexSubImage3D(xe,Q,Wt,Yt,de,st,ht,mt,Xt,le.data):N.texSubImage3D(xe,Q,Wt,Yt,de,st,ht,mt,Xt,Et,le):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Q,Wt,Yt,st,ht,Xt,Et,le.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Q,Wt,Yt,le.width,le.height,Xt,le.data):N.texSubImage2D(N.TEXTURE_2D,Q,Wt,Yt,st,ht,Xt,Et,le);N.pixelStorei(N.UNPACK_ROW_LENGTH,Kt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ke),N.pixelStorei(N.UNPACK_SKIP_PIXELS,si),N.pixelStorei(N.UNPACK_SKIP_ROWS,Fe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Wi),Q===0&&P.generateMipmaps&&N.generateMipmap(xe),yt.unbindTexture()},this.copyTextureToTexture3D=function(y,P,F=null,H=null,I=0){return y.isTexture!==!0&&(Kn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,H=arguments[1]||null,y=arguments[2],P=arguments[3],I=arguments[4]||0),Kn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,P,F,H,I)},this.initRenderTarget=function(y){Mt.get(y).__webglFramebuffer===void 0&&C.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?C.setTextureCube(y,0):y.isData3DTexture?C.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?C.setTexture2DArray(y,0):C.setTexture2D(y,0),yt.unbindTexture()},this.resetState=function(){_=0,A=0,w=null,yt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}}const qc={type:"change"},So={type:"start"},Hl={type:"end"},Js=new ms,$c=new Nn,kg=Math.cos(70*bi.DEG2RAD),pe=new D,Pe=2*Math.PI,Qt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},rr=1e-6;class Vg extends nd{constructor(t,e=null){super(t,e),this.state=Qt.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:wi.ROTATE,MIDDLE:wi.DOLLY,RIGHT:wi.PAN},this.touches={ONE:Ai.ROTATE,TWO:Ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new ni,this._lastTargetPosition=new D,this._quat=new ni().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Tc,this._sphericalDelta=new Tc,this._scale=1,this._panOffset=new D,this._rotateStart=new j,this._rotateEnd=new j,this._rotateDelta=new j,this._panStart=new j,this._panEnd=new j,this._panDelta=new j,this._dollyStart=new j,this._dollyEnd=new j,this._dollyDelta=new j,this._dollyDirection=new D,this._mouse=new j,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wg.bind(this),this._onPointerDown=zg.bind(this),this._onPointerUp=Xg.bind(this),this._onContextMenu=Jg.bind(this),this._onMouseWheel=Yg.bind(this),this._onKeyDown=Kg.bind(this),this._onTouchStart=jg.bind(this),this._onTouchMove=Zg.bind(this),this._onMouseDown=qg.bind(this),this._onMouseMove=$g.bind(this),this._interceptControlDown=Qg.bind(this),this._interceptControlUp=t0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(qc),this.update(),this.state=Qt.NONE}update(t=null){const e=this.object.position;pe.copy(e).sub(this.target),pe.applyQuaternion(this._quat),this._spherical.setFromVector3(pe),this.autoRotate&&this.state===Qt.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Pe:n>Math.PI&&(n-=Pe),s<-Math.PI?s+=Pe:s>Math.PI&&(s-=Pe),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(pe.setFromSpherical(this._spherical),pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=pe.length();r=this._clampDistance(o*this._scale);const c=o-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),a=!!c}else if(this.object.isOrthographicCamera){const o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=c!==this.object.zoom;const l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Js.origin.copy(this.object.position),Js.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Js.direction))<kg?this.object.lookAt(this.target):($c.setFromNormalAndCoplanarPoint(this.object.up,this.target),Js.intersectPlane($c,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>rr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>rr||this._lastTargetPosition.distanceToSquared(this.target)>rr?(this.dispatchEvent(qc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Pe/60*this.autoRotateSpeed*t:Pe/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){pe.setFromMatrixColumn(e,0),pe.multiplyScalar(-t),this._panOffset.add(pe)}_panUp(t,e){this.screenSpacePanning===!0?pe.setFromMatrixColumn(e,1):(pe.setFromMatrixColumn(e,0),pe.crossVectors(this.object.up,pe)),pe.multiplyScalar(t),this._panOffset.add(pe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;pe.copy(s).sub(this.target);let a=pe.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/n.clientHeight,this.object.matrix),this._panUp(2*e*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,a=e-n.top,r=n.width,o=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Pe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Pe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Pe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Pe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Pe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(n*n+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Pe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new j,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function zg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Wg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Xg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hl),this.state=Qt.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function qg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case wi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Qt.DOLLY;break;case wi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Qt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Qt.ROTATE}break;case wi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Qt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Qt.PAN}break;default:this.state=Qt.NONE}this.state!==Qt.NONE&&this.dispatchEvent(So)}function $g(i){switch(this.state){case Qt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Qt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Qt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Yg(i){this.enabled===!1||this.enableZoom===!1||this.state!==Qt.NONE||(i.preventDefault(),this.dispatchEvent(So),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Hl))}function Kg(i){this.enabled!==!1&&this._handleKeyDown(i)}function jg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ai.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Qt.TOUCH_ROTATE;break;case Ai.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Qt.TOUCH_PAN;break;default:this.state=Qt.NONE}break;case 2:switch(this.touches.TWO){case Ai.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Qt.TOUCH_DOLLY_PAN;break;case Ai.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Qt.TOUCH_DOLLY_ROTATE;break;default:this.state=Qt.NONE}break;default:this.state=Qt.NONE}this.state!==Qt.NONE&&this.dispatchEvent(So)}function Zg(i){switch(this._trackPointer(i),this.state){case Qt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Qt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Qt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Qt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Qt.NONE}}function Jg(i){this.enabled!==!1&&i.preventDefault()}function Qg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function t0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class e0 extends Dl{constructor(){super();const t=new on;t.deleteAttribute("uv");const e=new Ge({side:Ne}),n=new Ge,s=new jr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const a=new xt(t,e);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const r=new xt(t,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);const o=new xt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const c=new xt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new xt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new xt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new xt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const p=new xt(t,Si(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);const d=new xt(t,Si(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const g=new xt(t,Si(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new xt(t,Si(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new xt(t,Si(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const f=new xt(t,Si(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Si(i){const t=new we;return t.color.setScalar(i),t}const Rn={university:"TRƯỜNG ĐẠI HỌC THĂNG LONG",faculty:"KHOA CÔNG NGHỆ THÔNG TIN",course:"Cơ sở dữ liệu (FIT1203)",topicCode:"ĐỀ 12",dbms:"Microsoft SQL Server (SSMS)",group:"Nhóm 4",className:"TA3801",members:[{id:"A52337",name:"Nguyễn Cao Minh",shortName:"Cao Minh",ratio:"34%",role:"Phần 1 · Phân tích, Thiết kế & Đại số QH",color:"#C67024",tasks:"Phân tích bài toán, vẽ ERD/EER, so sánh 2 phương pháp ánh xạ, chứng minh 3NF và viết biểu thức Đại số quan hệ."},{id:"A52695",name:"Lê Ngân Hà",shortName:"Ngân Hà",ratio:"33%",role:"Phần 2 · Cài đặt CSDL, View & 10 Truy vấn",color:"#0284C7",tasks:"Tạo cơ sở dữ liệu, cài đặt 8 bảng và ràng buộc, xây dựng dữ liệu mẫu, viết View v_TongTienHoaDon và 10 câu truy vấn SQL."},{id:"A53806",name:"Nguyễn Thế Anh",shortName:"Thế Anh",ratio:"33%",role:"Phần 3 · Trigger, Stored Proc & ACID",color:"#059669",tasks:"Viết Trigger trừ tồn kho, hai Stored Procedure, thực hiện kịch bản kiểm thử giao dịch ACID và hoàn thiện báo cáo."}]},os=[{name:"DANHMUC",label:"Danh mục",type:"core",rowCount:4,pos3D:[-3.75,2.48,0],pk:["MaDM"],fk:[],summary:"Phân nhóm đồ uống trong thực đơn (Cà phê, Trà, Đá xay, Nước ép & Sữa tươi).",columns:[{name:"MaDM",type:"VARCHAR(10)",key:"PK",note:"Khóa chính"},{name:"TenDM",type:"NVARCHAR(100)",key:"UQ",note:"NOT NULL, UNIQUE"}],constraints:["PK_DANHMUC (MaDM)","UQ_DANHMUC_TenDM (TenDM)"]},{name:"DOUONG",label:"Đồ uống",type:"core",rowCount:14,pos3D:[0,2.48,0],pk:["MaDU"],fk:[{col:"MaDM",ref:"DANHMUC"}],summary:"14 món đồ uống trong thực đơn (12 món đã bán, 2 món chưa bán DU11 & DU14).",columns:[{name:"MaDU",type:"VARCHAR(10)",key:"PK",note:"Khóa chính"},{name:"TenDU",type:"NVARCHAR(100)",key:"UQ",note:"NOT NULL, UNIQUE"},{name:"MaDM",type:"VARCHAR(10)",key:"FK",note:"FK → DANHMUC(MaDM)"},{name:"GiaBan",type:"DECIMAL(12,0)",key:"CK",note:"CHECK (GiaBan > 0)"}],constraints:["FK_DOUONG_DANHMUC","UQ_DOUONG_TenDU","CK_DOUONG_GiaBan (GiaBan > 0)"]},{name:"CONGTHUC",label:"Công thức",type:"junction",rowCount:39,pos3D:[3.75,2.48,0],pk:["MaDU","MaNL"],fk:[{col:"MaDU",ref:"DOUONG"},{col:"MaNL",ref:"NGUYENLIEU"}],summary:"Thực thể liên kết tách N:M giữa Đồ uống & Nguyên liệu, lưu định lượng cho 1 ly.",columns:[{name:"MaDU",type:"VARCHAR(10)",key:"PK,FK",note:"FK → DOUONG"},{name:"MaNL",type:"VARCHAR(10)",key:"PK,FK",note:"FK → NGUYENLIEU"},{name:"DinhLuong",type:"DECIMAL(10,2)",key:"CK",note:"CHECK (DinhLuong > 0)"}],constraints:["PK (MaDU, MaNL)","CK_CONGTHUC_DinhLuong (DinhLuong > 0)"]},{name:"NGUYENLIEU",label:"Nguyên liệu",type:"core",rowCount:12,pos3D:[3.75,0,0],pk:["MaNL"],fk:[],summary:"12 nguyên liệu kho: 1 Hết (NL11 = 0), 2 Sắp hết (NL06, NL12), 9 Đủ dùng.",columns:[{name:"MaNL",type:"VARCHAR(10)",key:"PK",note:"Khóa chính"},{name:"TenNL",type:"NVARCHAR(100)",key:"UQ",note:"NOT NULL, UNIQUE"},{name:"DonViTinh",type:"NVARCHAR(20)",key:"",note:"g, ml..."},{name:"LuongTon",type:"DECIMAL(10,2)",key:"CK",note:"DEFAULT 0, CHECK (>= 0)"},{name:"MucToiThieu",type:"DECIMAL(10,2)",key:"CK",note:"DEFAULT 0, CHECK (>= 0)"}],constraints:["CK_NGUYENLIEU_LuongTon (LuongTon >= 0)","CK_NGUYENLIEU_MucToiThieu (>= 0)"]},{name:"CT_HOADON",label:"Chi tiết HĐ",type:"junction",rowCount:61,pos3D:[0,0,0],pk:["MaHD","MaDU"],fk:[{col:"MaHD",ref:"HOADON"},{col:"MaDU",ref:"DOUONG"}],summary:"Thực thể liên kết tách N:M giữa Hóa đơn & Đồ uống; kích hoạt Trigger trừ kho.",columns:[{name:"MaHD",type:"VARCHAR(10)",key:"PK,FK",note:"FK → HOADON"},{name:"MaDU",type:"VARCHAR(10)",key:"PK,FK",note:"FK → DOUONG"},{name:"SoLuong",type:"INT",key:"CK",note:"CHECK (SoLuong > 0)"},{name:"DonGia",type:"DECIMAL(12,0)",key:"CK",note:"Giá lịch sử, CHECK (> 0)"}],constraints:["PK (MaHD, MaDU)","CHECK (SoLuong > 0)","TRIGGER trg_CT_HOADON_TruNguyenLieu"]},{name:"HOADON",label:"Hóa đơn",type:"core",rowCount:28,pos3D:[0,-2.48,0],pk:["MaHD"],fk:[{col:"MaBan",ref:"BAN"},{col:"MaNV",ref:"NHANVIEN"}],summary:"28 hóa đơn trải 4 tháng (09–12/2026): 25 Đã thanh toán, 3 Đang phục vụ.",columns:[{name:"MaHD",type:"VARCHAR(10)",key:"PK",note:"Khóa chính"},{name:"MaBan",type:"VARCHAR(10)",key:"FK",note:"FK → BAN(MaBan)"},{name:"MaNV",type:"VARCHAR(10)",key:"FK",note:"FK → NHANVIEN(MaNV)"},{name:"ThoiGian",type:"DATETIME",key:"",note:"DEFAULT GETDATE()"},{name:"TrangThai",type:"NVARCHAR(30)",key:"CK",note:"IN (N'Đang phục vụ', N'Đã thanh toán')"}],constraints:["DEFAULT N'Đang phục vụ'","CHECK TrangThai IN (2 giá trị)"]},{name:"NHANVIEN",label:"Nhân viên",type:"core",rowCount:6,pos3D:[-3.75,-2.48,0],pk:["MaNV"],fk:[],summary:"Ánh xạ EER (PP1): 3 Pha chế (ChungChi) & 3 Phục vụ (KhuVucPhuTrach); NV06 chưa lập HĐ.",columns:[{name:"MaNV",type:"VARCHAR(10)",key:"PK",note:"Khóa chính"},{name:"HoTen",type:"NVARCHAR(100)",key:"",note:"NOT NULL"},{name:"LoaiNV",type:"NVARCHAR(20)",key:"CK",note:"N'Pha chế' | N'Phục vụ'"},{name:"ChungChi",type:"NVARCHAR(100)",key:"CK",note:"Bắt buộc nếu Pha chế"},{name:"KhuVucPhuTrach",type:"NVARCHAR(50)",key:"CK",note:"Bắt buộc nếu Phục vụ"}],constraints:["CHECK LoaiNV IN (Pha chế, Phục vụ)","CHECK toàn phần & rời nhau (Disjoint + Total)"]},{name:"BAN",label:"Bàn phục vụ",type:"core",rowCount:8,pos3D:[3.75,-2.48,0],pk:["MaBan"],fk:[],summary:"8 bàn chia 3 khu vực: Tầng 1 - Trong nhà, Tầng 2 - Ban công, Sân vườn.",columns:[{name:"MaBan",type:"VARCHAR(10)",key:"PK",note:"Khóa chính"},{name:"KhuVuc",type:"NVARCHAR(50)",key:"",note:"NOT NULL"},{name:"SoGhe",type:"INT",key:"CK",note:"DEFAULT 4, CHECK (SoGhe > 0)"}],constraints:["DEFAULT 4","CHECK (SoGhe > 0)"]}],Yc=[{from:"DOUONG",to:"DANHMUC",label:"1 : 0..N",role:"thuộc"},{from:"CONGTHUC",to:"DOUONG",label:"1 : 1..N",role:"có công thức"},{from:"CONGTHUC",to:"NGUYENLIEU",label:"1 : 0..N",role:"dùng trong"},{from:"CT_HOADON",to:"DOUONG",label:"1 : 0..N",role:"có trong"},{from:"CT_HOADON",to:"HOADON",label:"1 : 0..N",role:"gồm"},{from:"HOADON",to:"NHANVIEN",label:"1 : 0..N",role:"lập"},{from:"HOADON",to:"BAN",label:"1 : 0..N",role:"gắn với"}],n0=[{id:"01",rule:"Mỗi đồ uống thuộc đúng một danh mục; giá bán lớn hơn 0.",sql:"DOUONG.MaDM NOT NULL + FK → DANHMUC; CHECK (GiaBan > 0); UNIQUE (TenDU)",tag:"FK + CHECK + UNIQUE"},{id:"02",rule:"Định lượng trong công thức > 0; lượng tồn nguyên liệu không âm.",sql:"CONGTHUC: CHECK (DinhLuong > 0); NGUYENLIEU: CHECK (LuongTon >= 0), CHECK (MucToiThieu >= 0)",tag:"CHECK Tồn kho"},{id:"03",rule:"Bán n ly đồ uống → mỗi nguyên liệu bị trừ n × định lượng; thiếu thì hủy.",sql:"Trigger AFTER INSERT trên CT_HOADON + CHECK (LuongTon >= 0) → Msg 547 tự động hủy INSERT",tag:"TRIGGER + CHECK"},{id:"04",rule:"Mỗi bàn chỉ có tối đa một hóa đơn Đang phục vụ tại cùng thời điểm.",sql:"Đảm bảo toàn bộ dữ liệu mẫu (B01: HD26, B02: HD27, B03: HD28); mở rộng bằng Filtered Unique Index",tag:"Nghiệp vụ / Index"},{id:"05",rule:"Hóa đơn chỉ có trạng thái Đang phục vụ hoặc Đã thanh toán; doanh thu chỉ tính Đã thanh toán.",sql:"DEFAULT N'Đang phục vụ'; CHECK IN (2 giá trị); mọi báo cáo doanh thu lọc TrangThai = N'Đã thanh toán'",tag:"DEFAULT + FILTER"},{id:"06",rule:"Mỗi nhân viên thuộc đúng 1 trong 2 loại (Pha chế hoặc Phục vụ — Toàn phần & Rời nhau).",sql:"CHECK (LoaiNV = N'Pha chế' AND ChungChi IS NOT NULL AND KhuVucPhuTrach IS NULL) OR ngược lại",tag:"EER Disjoint + Total"}],i0=[{criteria:"Lược đồ quan hệ",pp1:"1 bảng chung: NHANVIEN(MaNV, HoTen, LoaiNV, ChungChi, KhuVucPhuTrach)",pp2:"3 bảng: NHANVIEN(MaNV, HoTen); NV_PHACHE(MaNV, ChungChi); NV_PHUCVU(MaNV, KhuVucPhuTrach)",winner:1},{criteria:"Giá trị NULL",pp1:"Mỗi dòng phát sinh 1 giá trị NULL ở thuộc tính riêng của loại còn lại.",pp2:"Không phát sinh giá trị NULL ở các thuộc tính riêng.",winner:2},{criteria:"Truy vấn dữ liệu",pp1:"Nhanh gọn — đọc đủ thông tin nhân viên trên 1 bảng, không cần JOIN.",pp2:"Phải JOIN / LEFT JOIN bảng cha và 2 bảng con để lấy đủ hồ sơ.",winner:1},{criteria:"Ràng buộc Toàn phần & Rời nhau",pp1:"Kiểm soát trực tiếp và tuyệt đối bằng 1 ràng buộc CHECK trên NHANVIEN.",pp2:"FK không tự ngăn 1 MaNV có ở cả 2 bảng con hoặc thiếu ở cả 2 → phải viết thêm Trigger.",winner:1},{criteria:"Khả năng mở rộng",pp1:"Kém gọn nếu sau này mỗi nhóm thêm nhiều thuộc tính/quan hệ riêng.",pp2:"Dễ dàng thêm nhiều cột chuyên biệt cho từng lớp con.",winner:2}],Kc=[{table:"DOUONG",schema:"DOUONG(MaDU, TenDU, MaDM, GiaBan)",keys:"Khóa ứng viên: {MaDU} (PK), {TenDU} (UNIQUE)",fds:["MaDU → TenDU, MaDM, GiaBan","TenDU → MaDU, MaDM, GiaBan"],steps:[{nf:"1NF",text:"Mọi thuộc tính đều mang giá trị đơn, nguyên tố."},{nf:"2NF",text:"Khóa chính đơn {MaDU} nên không tồn tại phụ thuộc bộ phận."},{nf:"3NF",text:"Mọi vế trái phụ thuộc hàm đều là siêu khóa; TenDM đã tách sang DANHMUC nên loại bỏ bắc cầu MaDU → MaDM → TenDM."}]},{table:"CONGTHUC",schema:"CONGTHUC(MaDU, MaNL, DinhLuong)",keys:"Khóa ứng viên duy nhất: {MaDU, MaNL}",fds:["(MaDU, MaNL) → DinhLuong"],steps:[{nf:"1NF",text:"Các cột MaDU, MaNL, DinhLuong đều nguyên tố."},{nf:"2NF",text:"DinhLuong phụ thuộc hàm đầy đủ vào cả cặp khóa (MaDU, MaNL), không phụ thuộc riêng lẻ từng phần."},{nf:"3NF",text:"Chỉ có 1 thuộc tính không khóa (DinhLuong) nên không thể xảy ra phụ thuộc bắc cầu."}]},{table:"CT_HOADON",schema:"CT_HOADON(MaHD, MaDU, SoLuong, DonGia)",keys:"Khóa ứng viên duy nhất: {MaHD, MaDU}",fds:["(MaHD, MaDU) → SoLuong, DonGia"],steps:[{nf:"1NF",text:"Toàn bộ thuộc tính đều đơn trị, nguyên tố."},{nf:"2NF",text:"Không có MaDU → DonGia theo thời gian vì giá bán thay đổi (VD: DU02 bán 33.000đ tháng 09/2026 và 35.000đ từ tháng 10/2026) ⇒ DonGia phụ thuộc đầy đủ vào (MaHD, MaDU)."},{nf:"3NF",text:"Giữa SoLuong và DonGia không có bắc cầu; không lưu cột dẫn xuất ThanhTien (= SoLuong × DonGia)."}]}],s0=[{id:"ra1",query:"Câu 1",title:"Thực đơn: Tên đồ uống, tên danh mục & giá bán",exprHtml:'<span class="ra-op">π</span><sub>TenDU, TenDM, GiaBan</sub> <span class="ra-paren">(</span> <span class="ra-rel">DOUONG</span> <span class="ra-op">⋈</span><sub>DOUONG.MaDM = DANHMUC.MaDM</sub> <span class="ra-rel">DANHMUC</span> <span class="ra-paren">)</span>',sql:`SELECT du.TenDU, dm.TenDM, du.GiaBan
FROM DOUONG du
JOIN DANHMUC dm ON du.MaDM = dm.MaDM;`,steps:[{op:"⋈ Kết nối (Join)",desc:"Kết bảng DOUONG và DANHMUC theo điều kiện MaDM bằng nhau để ghép mỗi đồ uống với đúng danh mục của nó."},{op:"π Phép chiếu (Project)",desc:"Chiếu lấy đúng 3 thuộc tính cần hiển thị là TenDU, TenDM và GiaBan (14 dòng kết quả)."}]},{id:"ra2",query:"Câu 2",title:"Công thức pha chế đồ uống DU05 (Trà đào cam sả)",exprHtml:`<span class="ra-op">π</span><sub>TenNL, DinhLuong, DonViTinh</sub> <span class="ra-paren">(</span> <span class="ra-op">σ</span><sub>MaDU = 'DU05'</sub>(<span class="ra-rel">CONGTHUC</span>) <span class="ra-op">⋈</span><sub>CONGTHUC.MaNL = NGUYENLIEU.MaNL</sub> <span class="ra-rel">NGUYENLIEU</span> <span class="ra-paren">)</span>`,sql:`SELECT nl.TenNL, ct.DinhLuong, nl.DonViTinh
FROM CONGTHUC ct
JOIN NGUYENLIEU nl ON ct.MaNL = nl.MaNL
WHERE ct.MaDU = 'DU05';`,steps:[{op:"σ Phép chọn (Select)",desc:"Đẩy phép chọn xuống sớm trên CONGTHUC với điều kiện MaDU = 'DU05' → chỉ còn 4 dòng nguyên liệu của Trà đào cam sả."},{op:"⋈ Kết nối (Join)",desc:"Kết 4 dòng vừa lọc với bảng NGUYENLIEU theo khóa MaNL để lấy tên nguyên liệu và đơn vị tính."},{op:"π Phép chiếu (Project)",desc:"Chiếu lấy 3 cột TenNL, DinhLuong, DonViTinh (Đường nước 15ml, Trà đen 10g, Siro đào 30ml, Cam tươi 50g)."}]},{id:"ra6",query:"Câu 6",title:"Các đồ uống chưa bán được ly nào",exprHtml:'<span class="ra-op">π</span><sub>MaDU, TenDU, GiaBan</sub> <span class="ra-paren">(</span> ( <span class="ra-op">π</span><sub>MaDU</sub>(<span class="ra-rel">DOUONG</span>) <span class="ra-op">−</span> <span class="ra-op">π</span><sub>MaDU</sub>(<span class="ra-rel">CT_HOADON</span>) ) <span class="ra-op">⋈</span> <span class="ra-rel">DOUONG</span> <span class="ra-paren">)</span>',altHtml:'Tương đương (Left Outer Join): <span class="ra-op">π</span><sub>DOUONG.MaDU, TenDU, GiaBan</sub>( <span class="ra-op">σ</span><sub>MaHD IS NULL</sub>( <span class="ra-rel">DOUONG</span> <span class="ra-op">⟕</span><sub>MaDU</sub> <span class="ra-rel">CT_HOADON</span> ) )',sql:`SELECT du.MaDU, du.TenDU, du.GiaBan
FROM DOUONG du
LEFT JOIN CT_HOADON ct ON du.MaDU = ct.MaDU
WHERE ct.MaDU IS NULL;`,steps:[{op:"π Tập toàn bộ đồ uống (R1)",desc:"Chiếu lấy tập tất cả mã đồ uống trong thực đơn: R1 = π_MaDU(DOUONG) (14 mã)."},{op:"π Tập đồ uống đã bán (R2)",desc:"Chiếu lấy tập mã các đồ uống từng xuất hiện trong hóa đơn: R2 = π_MaDU(CT_HOADON) (12 mã)."},{op:"− Trừ tập hợp (R3 = R1 − R2)",desc:"Hai quan hệ khả hợp cùng thuộc tính MaDU → thu được R3 = {DU11, DU14}."},{op:"⋈ & π Lấy thông tin chi tiết",desc:"Kết R3 lại với DOUONG rồi chiếu lấy MaDU, TenDU, GiaBan → Matcha đá xay & Sữa tươi ca cao mật ong."}]}],Pn=[{index:0,chapter:"Giới thiệu",title:"Đề 12: Quản Lý Quán Cà Phê",speaker:"Cả nhóm (Nhóm 4)",speakerColor:"#E6B87D",world:"hero",notes:"Chào thầy/cô và các bạn! Hôm nay Nhóm 4 lớp TA3801 gồm Nguyễn Cao Minh, Lê Ngân Hà và Nguyễn Thế Anh xin trình bày Đề 12: Xây dựng CSDL Quản lý Quán Cà Phê trên Microsoft SQL Server. Bài thuyết trình chia 3 phần ứng với phân công nhóm."},{index:1,chapter:"Chương 1 · Phân tích",title:"Bối cảnh, Phạm vi & 8 Thực thể",speaker:"Nguyễn Cao Minh (A52337)",speakerColor:"#E6B87D",world:"domain",notes:"Mở đầu Phần 1, mình trình bày bài toán thực tế: quán cà phê cần quản lý thực đơn, công thức pha chế, tồn kho nguyên liệu tự động trừ khi bán, bàn phục vụ, 2 nhóm nhân viên và hóa đơn. Từ đó xác định 6 thực thể chính và 2 thực thể liên kết tách N:M là CONGTHUC và CT_HOADON."},{index:2,chapter:"Chương 1 · Phân tích",title:"6 Quy định nghiệp vụ → Ràng buộc SQL",speaker:"Nguyễn Cao Minh (A52337)",speakerColor:"#E6B87D",world:"domain",notes:"Đây là bước chuyển hóa 6 quy định nghiệp vụ thành ràng buộc dữ liệu trên SQL Server: từ khóa ngoại MaDM, CHECK giá/định lượng/tồn kho không âm, Trigger trừ kho kết hợp CHECK, đến ràng buộc trạng thái hóa đơn và CHECK kiểm soát nhân viên toàn phần - rời nhau."},{index:3,chapter:"Chương 2 · Thiết kế",title:"Sơ đồ ERD & Kiến trúc 3D 8 Bảng",speaker:"Nguyễn Cao Minh (A52337)",speakerColor:"#E6B87D",world:"schema",notes:'Trên màn hình là mô hình 3D trực quan của 8 bảng và 7 quan hệ khóa ngoại. Bạn có thể bấm nút "Xoay 3D" hoặc click trực tiếp vào từng khối bảng để xem PK, FK và ràng buộc, đồng thời mở ảnh ERD gốc và Mô hình quan hệ SQL Server để đối chiếu.'},{index:4,chapter:"Chương 2 · Thiết kế",title:"Mô hình EER & So sánh 2 cách Ánh xạ",speaker:"Nguyễn Cao Minh (A52337)",speakerColor:"#E6B87D",world:"eer",notes:"Ở phần nâng cao EER, NHANVIEN chuyên biệt hóa toàn phần (nét đôi) và rời nhau (chữ d) thành NV_PHACHE (ChungChi) và NV_PHUCVU (KhuVucPhuTrach). Vì mỗi nhóm chỉ có đúng 1 thuộc tính riêng, nhóm chọn Phương pháp 1 (1 bảng chung + LoaiNV + CHECK) giúp truy vấn không cần JOIN và kiểm soát tuyệt đối tính toàn phần & rời nhau."},{index:5,chapter:"Chương 2 · Thiết kế",title:"Chuẩn hóa 3NF & Phi chuẩn hóa có chủ đích",speaker:"Nguyễn Cao Minh (A52337)",speakerColor:"#E6B87D",world:"ambient",notes:"Nhóm chứng minh 3 bảng trọng tâm đạt 3NF: DOUONG tách TenDM để tránh bắc cầu; CONGTHUC phụ thuộc đầy đủ vào khóa ghép (MaDU, MaNL); đặc biệt CT_HOADON không có MaDU → DonGia vì giá thực tế đổi theo thời điểm (DU02: 33k tháng 9 → 35k tháng 10). Đồng thời giải thích 2 điểm phi chuẩn hóa có chủ đích là LuongTon và DonGia."},{index:6,chapter:"Chương 3 · CSDL & View",title:"Dữ liệu mẫu (172 dòng) & View Tổng tiền",speaker:"Lê Ngân Hà (A52695)",speakerColor:"#38BDF8",world:"data",notes:"Chuyển sang Phần 2, mình trình bày việc cài đặt 8 bảng với NVARCHAR/tiền tố N và bộ 172 bản ghi mẫu bao phủ mọi trường hợp kiểm thử (2 món chưa bán, 1 NL hết, 2 NL sắp hết, NV06 chưa lập HĐ, 28 hóa đơn trải 4 tháng). Tiếp theo là View v_TongTienHoaDon dùng LEFT JOIN + ISNULL để hiện đủ cả HD28 chưa gọi món (0đ)."},{index:7,chapter:"Chương 3 · Truy vấn SQL",title:"10 Truy vấn SQL — Phần 1 (Câu 1 → Câu 5)",speaker:"Lê Ngân Hà (A52695)",speakerColor:"#38BDF8",world:"chart_q1_5",notes:"Đây là nhóm 5 truy vấn cơ bản và tổng hợp: Thực đơn 14 món (Câu 1), Công thức Trà đào cam sả DU05 (Câu 2), Tổng tiền 28 hóa đơn qua View (Câu 3), Doanh thu 4 tháng đạt 7.313.000đ cao nhất tháng 11 đạt 3.628.000đ (Câu 4), và phân loại tình trạng kho bằng CASE (Câu 5). Bấm từng tab để xem dữ liệu và ảnh SSMS gốc."},{index:8,chapter:"Chương 3 · Truy vấn SQL",title:"10 Truy vấn SQL — Phần 2 (Câu 6 → Câu 10)",speaker:"Lê Ngân Hà (A52695)",speakerColor:"#38BDF8",world:"chart_q6_10",notes:"Tiếp tục nhóm 5 truy vấn nâng cao: 2 món chưa bán DU11 & DU14 bằng LEFT JOIN IS NULL (Câu 6), 2 món bán >= 30 ly tháng 11 là Cà phê sữa đá 35 ly và Trà đào cam sả 32 ly (Câu 7), doanh thu 6 nhân viên kể cả NV06 = 0đ khớp 7.313.000đ (Câu 8), 11 hóa đơn vượt trung bình 267.357,14đ (Câu 9), và 6 món vượt giá trung bình danh mục bằng truy vấn con tương quan (Câu 10)."},{index:9,chapter:"Chương 4 · Trigger",title:"Trigger Tự động Trừ Kho (Live Demo)",speaker:"Nguyễn Thế Anh (A53806)",speakerColor:"#34D399",world:"trigger",notes:"Sang Phần 3, mình demo trực tiếp Trigger trg_CT_HOADON_TruNguyenLieu trên hóa đơn HD27. Trường hợp 1: thêm 2 ly DU02 trừ đúng 50g cà phê (2500→2450g) và 60ml sữa đặc (3000→2940ml). Trường hợp 2: thêm 3 ly DU05 cần 90ml Siro đào nhưng kho chỉ còn 70ml → CHECK (LuongTon >= 0) chặn lại báo Msg 547 và giữ nguyên cả kho lẫn CT_HOADON!"},{index:10,chapter:"Chương 4 · Stored Proc",title:"sp_DoUongBanChay & sp_ThanhToan",speaker:"Nguyễn Thế Anh (A53806)",speakerColor:"#34D399",world:"data",notes:"Hai Stored Procedure viết chuẩn theo yêu cầu (không IF, biến hay TRY...CATCH): sp_DoUongBanChay(@Thang, @Nam) thống kê số ly & doanh thu giảm dần (tháng 11 trả 11 món); sp_ThanhToan(@MaHD) dùng 1 lệnh UPDATE có điều kiện + EXISTS: HD26 thành công (1 row), còn HD28 chưa có món và HD01 đã thanh toán đều 0 rows affected."},{index:11,chapter:"Chương 4 · ACID",title:"Giao dịch ROLLBACK / COMMIT & ACID",speaker:"Nguyễn Thế Anh (A53806)",speakerColor:"#34D399",world:"acid",notes:"Mô phỏng giao dịch HD29 (thêm 2 DU01 + 1 DU03 trừ 65g NL01, 35ml NL02, 80ml NL03, 30ml NL04). Lần 1 ROLLBACK hoàn tác đồng thời cả HOADON, CT_HOADON lẫn tồn kho Trigger vừa trừ → minh họa Nguyên tố (Atomicity). Lần 2 COMMIT ghi nhận vĩnh viễn vào DB → minh họa Bền vững (Durability)."},{index:12,chapter:"Chương 4 · Đại số QH",title:"Biểu thức Đại số Quan hệ (Câu 1, 2, 6)",speaker:"Nguyễn Cao Minh (A52337)",speakerColor:"#E6B87D",world:"ambient",notes:"Quay lại phần nâng cao Đại số quan hệ cho Câu 1 (Kết + Chiếu), Câu 2 (Đẩy phép chọn σ xuống trước Kết + Chiếu) và Câu 6 (Phép trừ tập hợp R1 − R2 tương đương với Left Outer Join). Bấm từng câu để theo dõi từng bước biến đổi."},{index:13,chapter:"Tổng kết",title:"Kết luận, Hạn chế & Hướng phát triển",speaker:"Cả nhóm (Nhóm 4)",speakerColor:"#E6B87D",world:"outro",notes:"Tổng kết: CSDL chạy trọn vẹn, toàn bộ kết quả khớp nhau và thỏa mãn nghiệp vụ. Nhóm nhìn nhận 3 hạn chế (chưa có phiếu nhập kho, Trigger chưa xử lý UPDATE/DELETE, chưa có voucher/phân ca) và đề xuất 3 hướng phát triển thực tế. Cảm ơn thầy/cô và các bạn đã lắng nghe, nhóm sẵn sàng trả lời câu hỏi!"}];function jc(i="rgba(255, 240, 210, 1)",t="rgba(222, 162, 86, 0.45)",e="rgba(222, 162, 86, 0)"){const n=document.createElement("canvas");n.width=64,n.height=64;const s=n.getContext("2d"),a=s.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,i),a.addColorStop(.42,t),a.addColorStop(1,e),s.fillStyle=a,s.fillRect(0,0,64,64);const r=new gs(n);return r.colorSpace=ye,r}function Qs(i,{isChild:t=!1,accentHex:e="#b86b28",theme:n="light",maxAnisotropy:s=16}={}){const a=document.createElement("canvas");a.width=1280,a.height=700;const r=a.getContext("2d"),o=n==="light",c=i.type==="junction";r.fillStyle=o?"#ffffff":"#1b120d",r.fillRect(0,0,1280,700);const l=t?e:c?o?"#074d77":"#0c4a6e":o?"#2e180c":"#422414";r.fillStyle=l,r.fillRect(0,0,1280,295);const h=t?e:c?o?"#0284c7":"#38bdf8":o?"#c77424":"#f2be7a";r.fillStyle=h,r.fillRect(0,282,1280,16),r.strokeStyle=o?l:h,r.lineWidth=18,r.strokeRect(9,9,1262,682);const u=t?"EER SUBCLASS":c?"LIÊN KẾT N:M":"THỰC THỂ CHÍNH";r.font='800 44px "Be Vietnam Pro", "Segoe UI", sans-serif',r.fillStyle=c?"#bae6fd":"#fde2b8",r.fillText(u,56,90),i.rowCount!==void 0&&(r.textAlign="right",r.fillStyle="#ffffff",r.font='700 44px "Roboto Mono", Consolas, monospace',r.fillText(`${i.rowCount} dòng`,1224,90),r.textAlign="left"),r.fillStyle="#ffffff",r.font='700 108px "Roboto Mono", Consolas, monospace',r.fillText(i.name,56,232),r.fillStyle=o?"#160c06":"#fff6eb",r.font='800 68px "Be Vietnam Pro", "Segoe UI", sans-serif',r.fillText(i.label||"",56,420),i.pk&&i.pk.length?(r.fillStyle=o?"#f7e4ca":"rgba(251, 191, 36, 0.24)",r.fillRect(52,480,1176,148),r.strokeStyle=o?"#b4621a":"#fbbf24",r.lineWidth=6,r.strokeRect(52,480,1176,148),r.fillStyle=o?"#6b2c04":"#fde68a",r.font='700 58px "Roboto Mono", Consolas, monospace',r.fillText(`PK: ${i.pk.join(", ")}`,86,574)):i.attr&&(r.fillStyle=o?"#e0f2fe":"rgba(56, 189, 248, 0.24)",r.fillRect(52,480,1176,148),r.strokeStyle=o?"#0369a1":"#38bdf8",r.lineWidth=6,r.strokeRect(52,480,1176,148),r.fillStyle=o?"#064e78":"#bae6fd",r.font='700 54px "Roboto Mono", Consolas, monospace',r.fillText(`Riêng: ${i.attr}`,86,574));const p=new gs(a);return p.colorSpace=ye,p.anisotropy=s,p.minFilter=_n,p.magFilter=Oe,p.generateMipmaps=!0,p}function Ei(i,t="light",{width:e=320,height:n=116,fontSize:s=50,accent:a=null}={}){const r=document.createElement("canvas");r.width=e,r.height=n;const o=r.getContext("2d"),c=t==="light";o.fillStyle=c?"#ffffff":"#241710",o.strokeStyle=a||(c?"#9a4c0f":"#f2be7a"),o.lineWidth=9,o.beginPath(),o.roundRect(10,12,e-20,n-24,(n-24)/2),o.fill(),o.stroke(),o.fillStyle=a||(c?"#4f2104":"#fff0d6"),o.font=`800 ${s}px "Be Vietnam Pro", "Segoe UI", sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(i,e/2,n/2+1);const l=new gs(r);return l.colorSpace=ye,l.minFilter=Oe,l.magFilter=Oe,l}function Zc(i="light"){const t=document.createElement("canvas");t.width=320,t.height=320;const e=t.getContext("2d"),n=i==="light";e.beginPath(),e.arc(160,160,136,0,Math.PI*2),e.fillStyle=n?"#ffffff":"#241710",e.fill(),e.lineWidth=22,e.strokeStyle="#c26919",e.stroke(),e.fillStyle=n?"#5c2605":"#fde68a",e.font='800 176px "Playfair Display", Georgia, serif',e.textAlign="center",e.textBaseline="middle",e.fillText("d",160,166);const s=new gs(t);return s.colorSpace=ye,s}function Jc(i="light",t=16){const e=document.createElement("canvas");e.width=1400,e.height=790;const n=e.getContext("2d"),s=i==="light";n.fillStyle=s?"#ffffff":"#1b120d",n.fillRect(0,0,1400,790),n.fillStyle=s?"#2c170b":"#402212",n.fillRect(0,0,1400,206),n.fillStyle="#059669",n.fillRect(0,198,1400,14),n.strokeStyle="#059669",n.lineWidth=18,n.strokeRect(9,9,1382,772),n.font='800 36px "Be Vietnam Pro", "Segoe UI", sans-serif',n.fillStyle="#6ee7b7",n.fillText("PHƯƠNG PHÁP 1 · ĐÃ CHỌN (1 BẢNG DUY NHẤT)",52,72),n.fillStyle="#ffffff",n.font='700 88px "Roboto Mono", Consolas, monospace',n.fillText("NHANVIEN",52,168),n.textAlign="right",n.fillStyle="#fde6c4",n.font='700 42px "Be Vietnam Pro", "Segoe UI", sans-serif',n.fillText("Không cần JOIN",1344,162),n.textAlign="left",[{name:"MaNV",badge:"PK",desc:"Khóa chính chung (VARCHAR 10)",bg:"#f7e4ca",fg:"#6b2c04"},{name:"HoTen",badge:"CHUNG",desc:"Họ tên nhân viên (NVARCHAR 100)",bg:"#ece3d8",fg:"#362114"},{name:"LoaiNV",badge:"PHÂN LOẠI",desc:"N'Pha chế'  hoặc  N'Phục vụ'",bg:"#e0f2fe",fg:"#074d77"},{name:"ChungChi",badge:"PHA CHẾ",desc:"Bắt buộc khi Pha chế (ngược lại NULL)",bg:"#fef3c7",fg:"#92400e"},{name:"KhuVucPhuTrach",badge:"PHỤC VỤ",desc:"Bắt buộc khi Phục vụ (ngược lại NULL)",bg:"#d1fae5",fg:"#065f46"}].forEach((o,c)=>{const l=240+c*88;n.fillStyle=s?"#f7f1e8":"rgba(255,255,255,0.08)",n.fillRect(46,l,1308,74),n.fillStyle=s?"#160c06":"#ffffff",n.font='700 36px "Roboto Mono", Consolas, monospace',n.fillText(o.name,68,l+50),n.fillStyle=o.bg,n.fillRect(425,l+12,232,50),n.fillStyle=o.fg,n.font='800 28px "Be Vietnam Pro", "Segoe UI", sans-serif',n.textAlign="center",n.fillText(o.badge,541,l+48),n.textAlign="left",n.fillStyle=s?"#332014":"#f2e6d8",n.font='600 32px "Be Vietnam Pro", "Segoe UI", sans-serif',n.fillText(o.desc,682,l+49)}),n.fillStyle=s?"#d1fae5":"rgba(16, 185, 129, 0.26)",n.fillRect(46,694,1308,64),n.fillStyle=s?"#065f46":"#a7f3d0",n.font='700 33px "Be Vietnam Pro", "Segoe UI", sans-serif',n.textAlign="center",n.fillText("CHECK: Đảm bảo tuyệt đối Toàn phần & Rời nhau trên SQL Server",700,738);const r=new gs(e);return r.colorSpace=ye,r.anisotropy=t,r.minFilter=_n,r.magFilter=Oe,r}function a0(){const i=new Ui(.19,24,18),t=i.attributes.position,e=new D;for(let n=0;n<t.count;n++){if(e.fromBufferAttribute(t,n),e.z*=1.5,e.y*=.62,e.x*=.96,e.y>0){const s=Math.exp(-Math.pow((e.x-Math.sin(e.z*7.2)*.015)/.036,2));e.y-=s*.082,e.y*=.72}t.setXYZ(n,e.x,e.y,e.z)}return i.computeVertexNormals(),i}class r0{constructor(t,{onTableSelect:e,onEerSelect:n,initialTheme:s="light"}={}){this.canvas=t,this.onTableSelect=e||(()=>{}),this.onEerSelect=n||(()=>{}),this.theme=s,this.scene=new Dl,this.scene.fog=new po(16183269,.02),this.camera=new ke(45,window.innerWidth/window.innerHeight,.1,100),this.camera.position.set(0,2.65,6.7),this.renderer=new Gg({canvas:this.canvas,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.toneMapping=sl,this.renderer.toneMappingExposure=1.12,this.maxAnisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy());const a=new Jr(this.renderer);this.scene.environment=a.fromScene(new e0,.04).texture,a.dispose(),this.controls=new Vg(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.enablePan=!1,this.controls.minDistance=3.8,this.controls.maxDistance=32,this.controls.enabled=!0,this.interactiveMode=!1,this.userControlled=!1,this.isTransitioning=!0,this.viewOffsetRatio=-.245,this.targetViewOffsetRatio=-.245,this.pointerDownPos={x:0,y:0},this.currentWorld="hero",this.selectedTable=null,this.hoveredTable=null,this.eerMode="eer",this.selectedEerNode="NHANVIEN",this.hoveredEerNode=null,this.acidState="idle",this.triggerFlash={type:null,energy:0},this.cameraShake=0,this.camTargetPos=new D(0,2.65,6.7),this.camTargetLook=new D(0,.05,0),this.currentLook=new D(0,.05,0),this.controls.addEventListener("start",()=>{this.userControlled=!0,this.isTransitioning=!1}),this.pointer=new j(0,0),this.raycaster=new ed,this.clock=new td,this._setupLights(),this._setupAmbientAtmosphere(),this._setupHeroWorld(),this._setupSchemaWorld(),this._setupEerWorld(),this._setupChartWorld(),this._setupReactiveWorld(),this.setTheme(s),this._bindEvents(),this.setWorld("hero"),this.viewOffsetRatio=this.targetViewOffsetRatio,this.camera.position.copy(this.camTargetPos),this._applyCameraViewOffset(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{this.setTheme(this.theme)}),this._animate()}_setupLights(){this.ambientLight=new Ju(16774632,1.05),this.scene.add(this.ambientLight),this.keyLight=new Zu(16773596,2.4),this.keyLight.position.set(6,10,7),this.scene.add(this.keyLight),this.rimLight=new jr(15971174,2.8,26),this.rimLight.position.set(-6,4,-4),this.scene.add(this.rimLight),this.fillLight=new jr(9358054,1.35,24),this.fillLight.position.set(5,-2,-5),this.scene.add(this.fillLight)}_setupAmbientAtmosphere(){const e=new Float32Array(1380);for(let a=0;a<460;a++)e[a*3]=(Math.random()-.5)*26,e[a*3+1]=(Math.random()-.5)*16,e[a*3+2]=(Math.random()-.5)*18-2;const n=new ue;n.setAttribute("position",new ze(e,3)),this.dustMat=new $r({size:.22,map:jc("rgba(255,255,255,0.95)","rgba(217,148,66,0.5)","rgba(217,148,66,0)"),color:14259266,transparent:!0,opacity:.55,depthWrite:!1}),this.dustPoints=new dc(n,this.dustMat),this.scene.add(this.dustPoints),this.ringsGroup=new Te;const s=[{r:5.2,tube:.01,op:.26,rx:Math.PI/2.2,ry:.2},{r:6.9,tube:.008,op:.18,rx:Math.PI/1.8,ry:-.35},{r:8.6,tube:.006,op:.12,rx:Math.PI/2.5,ry:.5}];this.ringMats=[],s.forEach(a=>{const r=new we({color:12944957,transparent:!0,opacity:a.op}),o=new xt(new Qe(a.r,a.tube,12,128),r);o.rotation.set(a.rx,a.ry,0),this.ringsGroup.add(o),this.ringMats.push(r)}),this.scene.add(this.ringsGroup)}_setupHeroWorld(){this.heroGroup=new Te,this.cupAssembly=new Te,this.ceramicMat=new ts({color:16512492,roughness:.14,metalness:.04,clearcoat:.9,clearcoatRoughness:.12}),this.goldMat=new Ge({color:14855778,roughness:.18,metalness:.94});const t=[new j(0,-.05),new j(.85,-.05),new j(1.48,.02),new j(1.98,.18),new j(2.02,.22),new j(1.91,.24),new j(1.36,.09),new j(.82,.03),new j(0,.03)],e=new xt(new pa(t,72),this.ceramicMat);e.position.y=-.95,this.cupAssembly.add(e);const n=new xt(new Qe(1.97,.022,16,84),this.goldMat);n.rotation.x=Math.PI/2,n.position.y=-.73,this.cupAssembly.add(n);const s=new Te,a=new Kr([new D(-.7,.04,0),new D(0,.02,0),new D(.75,.09,0)]),r=new xt(new Ln(a,24,.028,12,!1),this.goldMat);s.add(r);const o=new xt(new Ui(.18,20,14),this.goldMat);o.scale.set(1.4,.28,.85),o.position.set(-.82,.04,0),s.add(o),s.position.set(.35,-.82,1.38),s.rotation.y=-.28,s.rotation.x=.08,this.cupAssembly.add(s);const c=[new j(0,0),new j(.68,0),new j(.86,.18),new j(1.08,.74),new j(1.2,1.4),new j(1.24,1.64),new j(1.15,1.66),new j(1.09,1.4),new j(.95,.68),new j(.66,.14),new j(0,.12)],l=new xt(new pa(c,72),this.ceramicMat);l.position.y=-.9,this.cupAssembly.add(l);const h=new xt(new Qe(1.195,.028,18,84),this.goldMat);h.rotation.x=Math.PI/2,h.position.y=.74,this.cupAssembly.add(h);const u=new xt(new Qe(.75,.02,14,64),this.goldMat);u.rotation.x=Math.PI/2,u.position.y=-.86,this.cupAssembly.add(u);const p=new Kr([new D(1.15,.45,0),new D(1.66,.4,0),new D(1.78,-.02,0),new D(1.54,-.44,0),new D(.97,-.52,0)]),d=new xt(new Ln(p,40,.088,16,!1),this.ceramicMat);this.cupAssembly.add(d),this.cremaUniforms={uTime:{value:0}};const g=new ln({uniforms:this.cremaUniforms,vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float a = atan(p.y, p.x);

          // Xoáy caramel nhẹ nhàng
          float swirl1 = sin(a * 3.0 + r * 6.0 - uTime * 0.65) * 0.5 + 0.5;
          float swirl2 = sin(a * 5.0 - r * 8.5 + uTime * 0.45) * 0.5 + 0.5;

          // Hình trái tim / lá latte art ở trung tâm
          vec2 hp = vec2(p.x * 1.15, (p.y + 0.08) * 1.1);
          float rot = sin(uTime * 0.35) * 0.12;
          mat2 R = mat2(cos(rot), -sin(rot), sin(rot), cos(rot));
          hp = R * hp;
          float heart = pow(hp.x * hp.x + hp.y * hp.y - 0.32, 3.0) - hp.x * hp.x * hp.y * hp.y * hp.y * 2.2;
          float heartFoam = 1.0 - smoothstep(-0.015, 0.035, heart);
          float innerRings = smoothstep(0.58, 0.92, sin(r * 15.0 - uTime * 0.8) * 0.5 + 0.5) * heartFoam * 0.35;

          vec3 richEspresso = vec3(0.22, 0.10, 0.04);
          vec3 caramelCrema = vec3(0.76, 0.47, 0.21);
          vec3 silkyFoam = vec3(0.99, 0.94, 0.86);

          vec3 col = mix(richEspresso, caramelCrema, smoothstep(0.12, 0.9, r) * 0.72 + swirl1 * 0.3);
          float wisps = smoothstep(0.68, 0.94, swirl1 * swirl2) * (1.0 - smoothstep(0.55, 0.92, r));
          col = mix(col, silkyFoam, clamp(heartFoam * 0.72 + wisps * 0.45 + innerRings, 0.0, 0.92));
          col += vec3(0.92, 0.68, 0.36) * smoothstep(0.84, 1.0, r) * 0.32;
          gl_FragColor = vec4(col, 1.0);
        }
      `}),v=new xt(new _o(1.13,64),g);v.rotation.x=-Math.PI/2,v.position.y=.56,this.cupAssembly.add(v),this.steamUniforms={uTime:{value:0},uColor:{value:new Ot(13208139)},uOpacity:{value:.22}},this.steamMat=new ln({uniforms:this.steamUniforms,transparent:!0,depthWrite:!1,side:tn,vertexShader:`
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 pos = position;
          pos.x += sin(pos.y * 2.5 - uTime * 1.45 + pos.x * 2.0) * 0.22 * uv.y;
          pos.z += cos(pos.y * 2.1 - uTime * 1.15) * 0.14 * uv.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float horiz = pow(clamp(1.0 - abs(vUv.x - 0.5) * 2.0, 0.0, 1.0), 2.1);
          float vert = smoothstep(0.0, 0.2, vUv.y) * (1.0 - smoothstep(0.45, 1.0, vUv.y));
          float wisp = sin(vUv.y * 9.5 - uTime * 1.8) * 0.25 + 0.75;
          gl_FragColor = vec4(uColor, horiz * vert * wisp * uOpacity);
        }
      `});for(let S=0;S<6;S++){const M=new xt(new _s(.92,2.35,10,24),this.steamMat);M.position.set((Math.random()-.5)*.42,1.7+S%2*.16,(Math.random()-.5)*.42),M.rotation.y=S/6*Math.PI,this.cupAssembly.add(M)}const m=new xt(new Qe(2.55,.012,12,108),new Ge({color:14261070,metalness:.85,roughness:.25,transparent:!0,opacity:.45}));m.rotation.set(Math.PI/2.25,.22,0),m.position.y=-.1,this.cupAssembly.add(m),this.cupAssembly.position.set(2.55,-.22,0),this.cupAssembly.rotation.z=-.05,this.heroGroup.add(this.cupAssembly);const f=a0(),b=new ts({color:4859153,roughness:.28,metalness:.06,clearcoat:.45,clearcoatRoughness:.32});this.beans=[];for(let S=0;S<20;S++){const M=new xt(f,b),R=1.65+Math.random()*.78,_=S/20*Math.PI*2+Math.random()*.28,A=(Math.random()-.45)*2.1,w=.48+Math.random()*.34;M.scale.setScalar(w),M.userData={radius:R,angle:_,speed:.13+Math.random()*.17,yBase:A,bobAmp:.12+Math.random()*.18,rotSpeed:new D((Math.random()-.5)*.75,(Math.random()-.5)*.88,(Math.random()-.5)*.58)},M.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),this.cupAssembly.add(M),this.beans.push(M)}this.scene.add(this.heroGroup)}_setupSchemaWorld(){this.schemaGroup=new Te,this.tableNodes=new Map,this.tableMeshesForRay=[],this.fkEdgesMeshes=[],this.fkPulses=[],this.fkLabelSprites=[],this.eerSubMeshes=[];const t={};os.forEach(n=>{const s=new Te,[a,r,o]=n.pos3D;s.position.set(a,r,o),t[n.name]=new D(a,r,o);const l=n.type==="junction"?165063:12744754,h=Qs(n,{theme:this.theme,maxAnisotropy:this.maxAnisotropy}),u=new Ge({color:12752232,roughness:.3,metalness:.45,fog:!1}),p=new we({map:h,fog:!1,toneMapped:!1}),d=new on(2.64,1.44,.28),g=new xt(d,[u,u,u,u,p,p]);g.userData={tableName:n.name,meta:n},s.add(g);const v=new aa({color:l,transparent:!0,opacity:.85}),m=new qa(new Za(d),v);s.add(m),s.userData={baseY:r,targetZ:0,mesh:g,wire:m,sideMat:u,faceMat:p,edgeMat:v,meta:n,accentHex:l},this.schemaGroup.add(s),this.tableNodes.set(n.name,s),this.tableMeshesForRay.push(g)});const e=new Ui(.08,14,14);Yc.forEach((n,s)=>{const a=t[n.from],r=t[n.to],o=a.clone().add(r).multiplyScalar(.5);o.z=-.35;const c=new rs(a,o,r),l=new we({color:11821854,transparent:!0,opacity:.58,fog:!1}),h=new xt(new Ln(c,32,.028,8,!1),l);h.userData={from:n.from,to:n.to},this.schemaGroup.add(h),this.fkEdgesMeshes.push(h);const u=Ei(n.label,this.theme),p=new Di({map:u,transparent:!0,opacity:1,fog:!1,toneMapped:!1,depthTest:!1}),d=new Ji(p);d.position.set((a.x+r.x)*.5,(a.y+r.y)*.5,.26),d.scale.set(.76,.28,1),d.userData={from:n.from,to:n.to,label:n.label},this.schemaGroup.add(d),this.fkLabelSprites.push(d);for(let g=0;g<2;g++){const v=new xt(e,new we({color:15112248,transparent:!0,opacity:.96,fog:!1}));this.schemaGroup.add(v),this.fkPulses.push({orb:v,curve:c,t:(s*.17+g*.5)%1,speed:.24+s%3*.04,from:n.from,to:n.to})}}),this.schemaGroup.visible=!1,this.scene.add(this.schemaGroup)}_setupEerWorld(){this.eerStageGroup=new Te,this.eerNodes=new Map,this.eerMeshesForRay=[],this.eerPulses=[],this.eerLabelSprites=[];const t=[{id:"NHANVIEN",name:"NHANVIEN",label:"Lớp cha · Thuộc tính chung",pk:["MaNV","HoTen"],rowCount:6,type:"core",isChild:!1,color:"#b86b28",hex:12744754,posEer:new D(0,2.25,0),posPp2:new D(0,2.15,0)},{id:"NV_PHACHE",name:"NV_PHACHE",label:"Nhân viên Pha chế",attr:"ChungChi",rowCount:3,type:"core",isChild:!0,color:"#b45309",hex:14251782,posEer:new D(-2.45,-2,0),posPp2:new D(-2.55,-1.75,0)},{id:"NV_PHUCVU",name:"NV_PHUCVU",label:"Nhân viên Phục vụ",attr:"KhuVucPhuTrach",rowCount:3,type:"junction",isChild:!0,color:"#0369a1",hex:165063,posEer:new D(2.45,-2,0),posPp2:new D(2.55,-1.75,0)}],e=new on(2.86,1.56,.3);t.forEach(d=>{const g=new Te;g.position.copy(d.posEer);const v=Qs(d,{isChild:d.isChild,accentHex:d.color,theme:this.theme,maxAnisotropy:this.maxAnisotropy}),m=new Ge({color:12752232,roughness:.28,metalness:.45,fog:!1}),f=new we({map:v,fog:!1,toneMapped:!1}),b=new xt(e,[m,m,m,m,f,f]);b.userData={eerId:d.id},g.add(b);const S=new aa({color:d.hex,transparent:!0,opacity:.9});g.add(new qa(new Za(e),S)),g.userData={spec:d,sideMat:m,faceMat:f,edgeMat:S,targetPos:d.posEer.clone(),targetScale:1},this.eerStageGroup.add(g),this.eerNodes.set(d.id,g),this.eerMeshesForRay.push(b)}),this.eerPp1Group=new Te,this.eerPp1Group.position.set(0,.05,.15);const n=new on(6.15,3.45,.32);this.eerPp1SideMat=new Ge({color:366185,roughness:.25,metalness:.55,fog:!1}),this.eerPp1FaceMat=new we({map:Jc(this.theme,this.maxAnisotropy),fog:!1,toneMapped:!1}),this.eerPp1Group.add(new xt(n,[this.eerPp1SideMat,this.eerPp1SideMat,this.eerPp1SideMat,this.eerPp1SideMat,this.eerPp1FaceMat,this.eerPp1FaceMat])),this.eerPp1Group.add(new qa(new Za(n),new aa({color:1096065,transparent:!0,opacity:.95}))),this.eerPp1Group.scale.setScalar(.001),this.eerPp1Group.visible=!1,this.eerStageGroup.add(this.eerPp1Group),this.eerConnectorGroup=new Te;const s=new D(0,.15,.12),a=new Ge({color:14251782,emissive:11817737,emissiveIntensity:.35,metalness:.78,roughness:.22,fog:!1});[-.085,.085].forEach(d=>{const g=new Rl(new D(d,1.56,0),new D(d,.56,.1));this.eerConnectorGroup.add(new xt(new Ln(g,8,.032,10,!1),a))}),this.eerHubRing=new xt(new Qe(.62,.028,16,72),new Ge({color:14919767,metalness:.9,roughness:.18,fog:!1})),this.eerHubRing.position.copy(s),this.eerConnectorGroup.add(this.eerHubRing),this.eerHubRing2=new xt(new Qe(.78,.018,12,72),new Ge({color:165063,metalness:.8,roughness:.25,transparent:!0,opacity:.7,fog:!1})),this.eerHubRing2.position.copy(s),this.eerConnectorGroup.add(this.eerHubRing2),this.eerDSprite=new Ji(new Di({map:Zc(this.theme),transparent:!0,fog:!1,toneMapped:!1,depthTest:!1})),this.eerDSprite.position.set(s.x,s.y,s.z+.15),this.eerDSprite.scale.set(1.02,1.02,1),this.eerConnectorGroup.add(this.eerDSprite);const r={width:520,height:112,fontSize:42},o=new Ji(new Di({map:Ei("Toàn phần · Rời nhau",this.theme,r),transparent:!0,fog:!1,toneMapped:!1,depthTest:!1}));o.position.set(2.15,.52,.25),o.scale.set(2.38,.51,1),o.userData={label:"Toàn phần · Rời nhau",opts:r},this.eerConnectorGroup.add(o),this.eerLabelSprites.push(o);const c=[{to:new D(-2.45,-1.32,0),hex:14251782,label:"LoaiNV = N'Pha chế'",accent:"#92400e",lx:-1.92,ly:-.58},{to:new D(2.45,-1.32,0),hex:165063,label:"LoaiNV = N'Phục vụ'",accent:"#074d77",lx:1.92,ly:-.58}],l=new Ui(.082,14,14);c.forEach((d,g)=>{const v=s.clone().add(d.to).multiplyScalar(.5);v.y+=.28;const m=new rs(s,v,d.to);this.eerConnectorGroup.add(new xt(new Ln(m,28,.032,10,!1),new we({color:d.hex,transparent:!0,opacity:.9,fog:!1,toneMapped:!1})));const f={width:520,height:108,fontSize:38,accent:d.accent},b=new Ji(new Di({map:Ei(d.label,this.theme,f),transparent:!0,fog:!1,toneMapped:!1,depthTest:!1}));b.position.set(d.lx,d.ly,.28),b.scale.set(2.22,.46,1),b.userData={label:d.label,opts:f},this.eerConnectorGroup.add(b),this.eerLabelSprites.push(b);for(let S=0;S<2;S++){const M=new xt(l,new we({color:d.hex,fog:!1,toneMapped:!1}));this.eerConnectorGroup.add(M),this.eerPulses.push({orb:M,curve:m,t:(g*.25+S*.5)%1,speed:.32})}}),this.eerStageGroup.add(this.eerConnectorGroup),this.eerPp2Group=new Te,[{from:new D(-2.55,-1.06,0),to:new D(-.75,1.46,0),hex:14251782},{from:new D(2.55,-1.06,0),to:new D(.75,1.46,0),hex:165063}].forEach(d=>{const g=d.from.clone().add(d.to).multiplyScalar(.5);g.z=-.25;const v=new rs(d.from,g,d.to);this.eerPp2Group.add(new xt(new Ln(v,24,.032,10,!1),new we({color:d.hex,transparent:!0,opacity:.88,fog:!1,toneMapped:!1})));const m=new xt(l,new we({color:d.hex,fog:!1,toneMapped:!1}));this.eerPp2Group.add(m),this.eerPulses.push({orb:m,curve:v,t:.2,speed:.35})});const u={width:820,height:116,fontSize:38,accent:"#92400e"},p=new Ji(new Di({map:Ei("FK MaNV → PK · Phải JOIN & viết Trigger",this.theme,u),transparent:!0,fog:!1,toneMapped:!1,depthTest:!1}));p.position.set(0,.2,.28),p.scale.set(3.75,.53,1),p.userData={label:"FK MaNV → PK · Phải JOIN & viết Trigger",opts:u},this.eerPp2Group.add(p),this.eerLabelSprites.push(p),this.eerPp2Group.visible=!1,this.eerStageGroup.add(this.eerPp2Group),this.eerStageGroup.visible=!1,this.scene.add(this.eerStageGroup)}_setupChartWorld(){this.chartGroup=new Te,this.chartBaseMat=new ts({color:16050907,roughness:.25,metalness:.18,clearcoat:.5});const t=new xt(new vo(4.3,4.5,.14,64),this.chartBaseMat);t.position.y=-1.85,this.chartGroup.add(t);const e=new xt(new Qe(4.35,.025,12,96),new Ge({color:14261070,metalness:.85,roughness:.25}));e.rotation.x=Math.PI/2,e.position.y=-1.78,this.chartGroup.add(e),this.chartBars=[];for(let n=0;n<12;n++){const s=new on(.48,1,.48),a=new ts({color:13929276,roughness:.18,metalness:.35,clearcoat:.7,transparent:!0,opacity:.92}),r=new xt(s,a);r.userData={targetH:1,targetColor:new Ot(13929276),active:!1},this.chartGroup.add(r),this.chartBars.push(r)}this.chartGroup.position.set(2.2,-.15,-1.9),this.chartGroup.visible=!1,this.scene.add(this.chartGroup)}_setupReactiveWorld(){this.reactiveGroup=new Te,this.coreMesh=new xt(new ma(1.18,1),new ts({color:14919767,emissive:10049558,emissiveIntensity:.28,roughness:.14,metalness:.78,clearcoat:.8,flatShading:!0})),this.reactiveGroup.add(this.coreMesh),this.coreWire=new xt(new ma(1.48,1),new we({color:13206322,wireframe:!0,transparent:!0,opacity:.35})),this.reactiveGroup.add(this.coreWire),this.gyroRings=[],[{r:2.25,tube:.036,col:14258747},{r:2.95,tube:.028,col:165063},{r:3.65,tube:.022,col:366185}].forEach(a=>{const r=new xt(new Qe(a.r,a.tube,16,108),new Ge({color:a.col,emissive:a.col,emissiveIntensity:.28,roughness:.2,metalness:.78}));this.reactiveGroup.add(r),this.gyroRings.push(r)});const e=160,n=new Float32Array(e*3);for(let a=0;a<e;a++){const r=a/e*Math.PI*2,o=2.2+(Math.random()-.5)*1.4;n[a*3]=Math.cos(r)*o,n[a*3+1]=(Math.random()-.5)*1.4,n[a*3+2]=Math.sin(r)*o}const s=new ue;s.setAttribute("position",new ze(n,3)),this.acidParticles=new dc(s,new $r({size:.16,map:jc("rgba(255,255,255,1)","rgba(220,145,55,0.55)","rgba(220,145,55,0)"),color:14258747,transparent:!0,opacity:.85,depthWrite:!1})),this.reactiveGroup.add(this.acidParticles),this.shockRing=new xt(new xo(1.1,1.38,64),new we({color:1096065,side:tn,transparent:!0,opacity:0})),this.reactiveGroup.add(this.shockRing),this.reactiveGroup.position.set(.15,-.45,-3.2),this.reactiveGroup.visible=!1,this.scene.add(this.reactiveGroup)}setTheme(t){var n,s;this.theme=t;const e=t==="light";this.scene.fog.color.setHex(e?16183269:1314057),this.scene.fog.density=e?.018:.03,this.ambientLight.intensity=e?1.15:.72,this.keyLight.intensity=e?2.45:2.8,this.renderer.toneMappingExposure=e?1.1:1.24,this.ceramicMat.color.setHex(e?16644336:2497044),this.ceramicMat.roughness=e?.13:.2,this.ceramicMat.metalness=e?.04:.18,this.steamUniforms.uColor.value.setHex(e?13143378:16177072),this.steamUniforms.uOpacity.value=e?.22:.26,this.steamMat.blending=e?On:oa,this.steamMat.needsUpdate=!0,this.dustMat.color.setHex(e?13600566:16107654),this.dustMat.opacity=e?.55:.65,this.dustMat.blending=e?On:oa,this.dustMat.needsUpdate=!0,this.ringMats.forEach((a,r)=>{a.color.setHex(e?12746808:15251838),a.opacity=e?[.25,.17,.11][r]:[.22,.14,.09][r]}),this.chartBaseMat.color.setHex(e?15918806:2037265),this.tableNodes.forEach(a=>{var l;const r=a.userData,o=Qs(r.meta,{theme:t,maxAnisotropy:this.maxAnisotropy});(l=r.faceMat.map)==null||l.dispose(),r.faceMat.map=o,r.faceMat.needsUpdate=!0,r.sideMat.color.setHex(e?12752232:2891029);const c=r.meta.type==="junction"?e?165063:3718648:e?12086056:15775861;r.edgeMat.color.setHex(c)}),this.fkLabelSprites.forEach(a=>{var o;const r=Ei(a.userData.label,t);(o=a.material.map)==null||o.dispose(),a.material.map=r,a.material.needsUpdate=!0}),this.eerNodes.forEach(a=>{var c;const r=a.userData,o=Qs(r.spec,{isChild:r.spec.isChild,accentHex:r.spec.color,theme:t,maxAnisotropy:this.maxAnisotropy});(c=r.faceMat.map)==null||c.dispose(),r.faceMat.map=o,r.faceMat.needsUpdate=!0,r.sideMat.color.setHex(e?12752232:2891029)}),this.eerPp1FaceMat&&((n=this.eerPp1FaceMat.map)==null||n.dispose(),this.eerPp1FaceMat.map=Jc(t,this.maxAnisotropy),this.eerPp1FaceMat.needsUpdate=!0),this.eerDSprite&&((s=this.eerDSprite.material.map)==null||s.dispose(),this.eerDSprite.material.map=Zc(t),this.eerDSprite.material.needsUpdate=!0),this.eerLabelSprites.forEach(a=>{var r;(r=a.material.map)==null||r.dispose(),a.material.map=Ei(a.userData.label,t,a.userData.opts),a.material.needsUpdate=!0}),this._updateSchemaHighlights()}_computeResponsiveFraming(t){const e=Math.max(320,window.innerWidth),n=Math.max(320,window.innerHeight),s=Math.tan(bi.degToRad(this.camera.fov/2)),a=Math.max(300,n-118);if(t==="hero"){const r=this.interactiveMode?0:Math.min(760,e*.52)+24,o=Math.max(340,e-r),c=this.interactiveMode?0:Math.max(-.275,-r/(2*e)),l=5.4*n/(2*s*.9*o),h=4.4*n/(2*s*.8*a),u=Math.max(6.6,l,h);return{pos:new D(0,u*.38,u*.93),look:new D(0,.05,0),ratio:c}}if(t==="schema"){const r=this.interactiveMode?0:Math.max(420,Math.min(465,e*.35))+24,o=Math.max(340,e-r),c=this.interactiveMode?0:-r/(2*e),l=10.65*n/(2*s*.88*o),h=6.95*n/(2*s*.8*a),u=Math.max(10.8,l,h);return{pos:new D(0,0,u),look:new D(0,0,0),ratio:c}}if(t==="eer"){const r=this.interactiveMode?0:Math.max(470,Math.min(525,e*.385))+24,o=Math.max(340,e-r),c=this.interactiveMode?0:-r/(2*e),l=8.2*n/(2*s*.88*o),h=6.15*n/(2*s*.8*a),u=Math.max(9.2,l,h);return{pos:new D(0,.05,u),look:new D(0,0,0),ratio:c}}return null}_applyResponsiveFraming(t=this.currentWorld){const e=this._computeResponsiveFraming(t);return e?(this.camTargetPos.copy(e.pos),this.camTargetLook.copy(e.look),this.targetViewOffsetRatio=e.ratio,!0):!1}_applyCameraViewOffset(){const t=window.innerWidth,e=window.innerHeight;Math.abs(this.viewOffsetRatio)<5e-4?this.camera.clearViewOffset():this.camera.setViewOffset(t,e,this.viewOffsetRatio*t,0,t,e),this.camera.updateProjectionMatrix()}resetCameraView(){this.userControlled=!1,this.isTransitioning=!0}setWorld(t){this.currentWorld=t,this.userControlled=!1,this.isTransitioning=!0,this.heroGroup.visible=t==="hero"||t==="domain"||t==="outro",this.schemaGroup.visible=t==="schema",this.eerStageGroup.visible=t==="eer",this.chartGroup.visible=t==="data"||t==="chart_q1_5"||t==="chart_q6_10",this.reactiveGroup.visible=t==="trigger"||t==="acid",this.ringsGroup.visible=t!=="schema"&&t!=="eer",t==="hero"?(this.cupAssembly.position.set(0,-.15,0),this.cupAssembly.scale.setScalar(1.24),this._applyResponsiveFraming("hero")):t==="domain"?(this.cupAssembly.position.set(3.8,-.5,-2.5),this.cupAssembly.scale.setScalar(.84),this.camTargetPos.set(-.5,1.8,9.2),this.camTargetLook.set(.6,0,-1),this.targetViewOffsetRatio=0):t==="ambient"?(this.camTargetPos.set(0,.6,10),this.camTargetLook.set(0,0,0),this.targetViewOffsetRatio=0):t==="schema"?this._applyResponsiveFraming("schema"):t==="eer"?this._applyResponsiveFraming("eer"):t==="data"?(this.camTargetPos.set(.4,1.7,8.8),this.camTargetLook.set(.8,-.1,-1.2),this.targetViewOffsetRatio=0,this.setChartData([{value:4,max:65,color:14256700},{value:14,max:65,color:14256700},{value:12,max:65,color:366185},{value:39,max:65,color:165063},{value:8,max:65,color:14256700},{value:6,max:65,color:14251782},{value:28,max:65,color:14256700},{value:61,max:65,color:165063}])):t==="chart_q1_5"?(this.camTargetPos.set(.3,1.6,8.6),this.camTargetLook.set(.7,-.1,-1.4),this.targetViewOffsetRatio=0,this.setChartData([{value:1016,max:3800,color:13929276},{value:1757,max:3800,color:14851918},{value:3628,max:3800,color:16096779},{value:912,max:3800,color:12086056}])):t==="chart_q6_10"?(this.camTargetPos.set(.3,1.6,8.6),this.camTargetLook.set(.7,-.1,-1.4),this.targetViewOffsetRatio=0,this.setChartData([{value:2300,max:2600,color:165063},{value:1850,max:2600,color:14256700},{value:1520,max:2600,color:14256700},{value:940,max:2600,color:366185},{value:703,max:2600,color:366185},{value:60,max:2600,color:14427686}])):t==="trigger"||t==="acid"?(this.camTargetPos.set(0,.5,8.2),this.camTargetLook.set(.15,.1,-1.8),this.targetViewOffsetRatio=0,this.setAcidVisual("idle")):t==="outro"&&(this.cupAssembly.position.set(2.4,-.35,-1.2),this.cupAssembly.scale.setScalar(1.02),this.camTargetPos.set(.6,2.2,8.2),this.camTargetLook.set(.6,-.1,-.5),this.targetViewOffsetRatio=0)}setChartData(t=[]){const e=Math.min(t.length,this.chartBars.length),n=e>8?.62:e>5?.78:1.05,s=(e-1)*n;this.chartBars.forEach((a,r)=>{if(r<e){const o=t[r],c=Math.max(.06,Math.min(1,(o.value||0)/(o.max||1)));a.visible=!0,a.userData.active=!0,a.userData.targetH=.24+c*3.5,a.userData.targetColor.setHex(o.color||13929276),a.position.x=-s/2+r*n,a.position.z=Math.sin(r*.6)*.45}else a.visible=!1,a.userData.active=!1})}setInteractiveMode(t){this.interactiveMode=t,this.controls.enabled=!0,this._applyResponsiveFraming(this.currentWorld),this.resetCameraView()}selectTable(t){this.selectedTable=t,this._updateSchemaHighlights()}_updateSchemaHighlights(){const t=this.selectedTable||this.hoveredTable,e=new Set;t&&(e.add(t),Yc.forEach(n=>{(n.from===t||n.to===t)&&(e.add(n.from),e.add(n.to))})),this.tableNodes.forEach((n,s)=>{const a=s===t,r=!t||e.has(s);n.userData.targetScale=a?1.07:r?1:.98,n.userData.targetZ=a?.28:0,n.userData.faceMat.opacity=1,n.userData.faceMat.transparent=!1,n.userData.edgeMat.opacity=a?1:r?.92:.45}),this.fkEdgesMeshes.forEach(n=>{const s=!t||n.userData.from===t||n.userData.to===t;n.material.opacity=s?t?.96:.68:.32,n.material.color.setHex(s&&t?12740889:11821854)}),this.fkLabelSprites.forEach(n=>{const s=!t||n.userData.from===t||n.userData.to===t;n.material.opacity=s?1:.62})}setEerMode(t){this.eerMode=t,this.eerConnectorGroup.visible=t==="eer",this.eerPp2Group.visible=t==="pp2",t==="pp1"&&(this.eerPp1Group.visible=!0),this.eerNodes.forEach((e,n)=>{const s=e.userData;t==="pp1"?(s.targetPos.set(0,.05,0),s.targetScale=.001):t==="pp2"?(s.targetPos.copy(s.spec.posPp2),s.targetScale=n===this.selectedEerNode?1.07:1):(s.targetPos.copy(s.spec.posEer),s.targetScale=n===this.selectedEerNode?1.07:1)})}selectEerNode(t){this.selectedEerNode=t,this.eerMode!=="pp1"&&this.eerNodes.forEach((e,n)=>{const s=n===(this.hoveredEerNode||this.selectedEerNode);e.userData.targetScale=s?1.07:.98})}triggerStockEffect(t){this.triggerFlash={type:t,energy:1},this.shockRing.scale.setScalar(1),this.shockRing.material.color.setHex(t==="ok"?366185:14427686),this.shockRing.material.opacity=.95,t==="error"?(this.cameraShake=.4,this.coreMesh.material.color.setHex(15680580),this.coreMesh.material.emissive.setHex(10033947)):(this.coreMesh.material.color.setHex(1096065),this.coreMesh.material.emissive.setHex(417606))}setAcidVisual(t){this.acidState=t,t==="idle"?(this.coreMesh.material.color.setHex(14919767),this.coreMesh.material.emissive.setHex(10049558),this.acidParticles.material.color.setHex(14258747)):t==="begin"?(this.coreMesh.material.color.setHex(16096779),this.coreMesh.material.emissive.setHex(11817737),this.acidParticles.material.color.setHex(16096779)):t==="rollback"?(this.coreMesh.material.color.setHex(15680580),this.coreMesh.material.emissive.setHex(10033947),this.acidParticles.material.color.setHex(15680580),this.triggerStockEffect("error")):t==="commit"&&(this.coreMesh.material.color.setHex(1096065),this.coreMesh.material.emissive.setHex(417606),this.acidParticles.material.color.setHex(1096065),this.triggerStockEffect("ok"))}_bindEvents(){window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this._applyResponsiveFraming(this.currentWorld)&&!this.userControlled&&(this.isTransitioning=!0),this._applyCameraViewOffset(),this.renderer.setSize(window.innerWidth,window.innerHeight)}),this.canvas.addEventListener("pointerdown",t=>{this.pointerDownPos={x:t.clientX,y:t.clientY}}),this.canvas.addEventListener("dblclick",()=>{this.resetCameraView()}),window.addEventListener("pointermove",t=>{if(this.pointer.x=t.clientX/window.innerWidth*2-1,this.pointer.y=-(t.clientY/window.innerHeight)*2+1,t.target===this.canvas)if(this.schemaGroup.visible){this.raycaster.setFromCamera(this.pointer,this.camera);const e=this.raycaster.intersectObjects(this.tableMeshesForRay,!1),n=e.length?e[0].object.userData.tableName:null;n!==this.hoveredTable&&(this.hoveredTable=n,this.canvas.style.cursor=n?"pointer":"grab",this._updateSchemaHighlights())}else if(this.eerStageGroup.visible&&this.eerMode!=="pp1"){this.raycaster.setFromCamera(this.pointer,this.camera);const e=this.raycaster.intersectObjects(this.eerMeshesForRay,!1),n=e.length?e[0].object.userData.eerId:null;n!==this.hoveredEerNode&&(this.hoveredEerNode=n,this.canvas.style.cursor=n?"pointer":"grab",this.selectEerNode(this.selectedEerNode))}else this.canvas.style.cursor="grab"}),this.canvas.addEventListener("click",t=>{if(!(Math.hypot(t.clientX-this.pointerDownPos.x,t.clientY-this.pointerDownPos.y)>6)){if(this.pointer.x=t.clientX/window.innerWidth*2-1,this.pointer.y=-(t.clientY/window.innerHeight)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),this.schemaGroup.visible){const n=this.raycaster.intersectObjects(this.tableMeshesForRay,!1);if(n.length){const s=n[0].object.userData.tableName;this.selectTable(s),this.onTableSelect(s)}}else if(this.eerStageGroup.visible&&this.eerMode!=="pp1"){const n=this.raycaster.intersectObjects(this.eerMeshesForRay,!1);if(n.length){const s=n[0].object.userData.eerId;this.selectEerNode(s),this.onEerSelect(s)}}}})}_animate(){requestAnimationFrame(()=>this._animate());const t=Math.min(this.clock.getDelta(),.05),e=this.clock.getElapsedTime();if(this.dustPoints.rotation.y=e*.025,this.dustPoints.position.y=Math.sin(e*.35)*.25,this.ringsGroup.children.forEach((s,a)=>{s.rotation.z+=t*(.04+a*.015)*(a%2===0?1:-1)}),this.heroGroup.visible){this.cremaUniforms.uTime.value=e,this.steamUniforms.uTime.value=e,this.cupAssembly.rotation.y=Math.sin(e*.32)*.28+e*.08;const s=this.currentWorld==="hero"?-.15:this.currentWorld==="domain"?-.55:-.35;this.cupAssembly.position.y=s+Math.sin(e*.9)*.085,this.beans.forEach(a=>{const r=a.userData,o=r.angle+e*r.speed;a.position.set(Math.cos(o)*r.radius,r.yBase+Math.sin(e*1.1+r.angle)*r.bobAmp,Math.sin(o)*r.radius),a.rotation.x+=r.rotSpeed.x*t,a.rotation.y+=r.rotSpeed.y*t,a.rotation.z+=r.rotSpeed.z*t})}if(this.schemaGroup.visible){const s=Math.sin(e*.9)*.025;this.tableNodes.forEach(a=>{const r=a.userData;a.position.y=r.baseY+s,a.position.z=bi.lerp(a.position.z,r.targetZ||0,.12);const o=r.targetScale||1;a.scale.lerp(new D(o,o,o),.12)}),this.fkPulses.forEach(a=>{a.t=(a.t+t*a.speed)%1,a.orb.position.copy(a.curve.getPoint(a.t))})}if(this.eerStageGroup.visible){const s=Math.sin(e*.95)*.03;this.eerNodes.forEach(r=>{const o=r.userData;r.position.lerp(new D(o.targetPos.x,o.targetPos.y+s,o.targetPos.z),.1);const c=o.targetScale;r.scale.lerp(new D(c,c,c),.1)});const a=this.eerMode==="pp1"?1:.001;this.eerPp1Group.scale.lerp(new D(a,a,a),.1),this.eerMode!=="pp1"&&this.eerPp1Group.scale.x<.02&&(this.eerPp1Group.visible=!1),this.eerHubRing.rotation.z+=t*.6,this.eerHubRing.rotation.x=Math.sin(e*.7)*.38,this.eerHubRing2.rotation.y-=t*.55,this.eerHubRing2.rotation.x=Math.cos(e*.6)*.45,this.eerPulses.forEach(r=>{r.t=(r.t+t*r.speed)%1,r.orb.position.copy(r.curve.getPoint(r.t))})}if(this.chartGroup.visible&&(this.chartGroup.rotation.y=Math.sin(e*.25)*.22-.18,this.chartBars.forEach(s=>{if(!s.userData.active)return;const a=s.scale.y,r=bi.lerp(a,s.userData.targetH,.08);s.scale.y=r,s.position.y=-1.78+r/2,s.material.color.lerp(s.userData.targetColor,.08)})),this.reactiveGroup.visible){const s=this.acidState==="rollback"?-3.2:this.acidState==="begin"?1.8:.7;if(this.coreMesh.rotation.y+=t*.7*s,this.coreMesh.rotation.x+=t*.35*s,this.coreWire.rotation.y-=t*.45*s,this.acidParticles.rotation.y+=t*.9*s,this.gyroRings.forEach((a,r)=>{this.acidState==="commit"?(a.rotation.x=bi.lerp(a.rotation.x,r*.52,.05),a.rotation.y+=t*(.4+r*.15)):(a.rotation.x+=t*(.42+r*.18)*(r%2===0?1:-1)*Math.sign(s),a.rotation.y+=t*(.3+r*.14)*Math.sign(s))}),this.triggerFlash.energy>.01){this.triggerFlash.energy=Math.max(0,this.triggerFlash.energy-t*1.15);const a=1+(1-this.triggerFlash.energy)*4.5;this.shockRing.scale.setScalar(a),this.shockRing.material.opacity=this.triggerFlash.energy*.85}else this.shockRing.material.opacity=0}const n=this.interactiveMode?0:this.targetViewOffsetRatio;if(Math.abs(this.viewOffsetRatio-n)>4e-4&&(this.viewOffsetRatio=bi.lerp(this.viewOffsetRatio,n,.1),this._applyCameraViewOffset()),this.isTransitioning&&!this.userControlled){const s=this.camTargetPos.clone();this.cameraShake>.005&&(s.x+=(Math.random()-.5)*this.cameraShake,s.y+=(Math.random()-.5)*this.cameraShake,this.cameraShake*=.88),this.camera.position.lerp(s,.11),this.currentLook.lerp(this.camTargetLook,.11),this.controls.target.copy(this.currentLook),this.controls.update(),this.camera.position.distanceTo(this.camTargetPos)<.05&&this.cameraShake<=.005&&(this.isTransitioning=!1)}else this.cameraShake>.005&&(this.camera.position.x+=(Math.random()-.5)*this.cameraShake,this.camera.position.y+=(Math.random()-.5)*this.cameraShake,this.cameraShake*=.88),this.controls.update();this.renderer.render(this.scene,this.camera)}}const ie={DANHMUC:[{MaDM:"DM01",TenDM:"Cà phê"},{MaDM:"DM02",TenDM:"Trà"},{MaDM:"DM03",TenDM:"Đá xay"},{MaDM:"DM04",TenDM:"Nước ép & Sữa tươi"}],DOUONG:[{MaDU:"DU01",TenDU:"Cà phê đen đá",MaDM:"DM01",GiaBan:29e3},{MaDU:"DU02",TenDU:"Cà phê sữa đá",MaDM:"DM01",GiaBan:35e3},{MaDU:"DU03",TenDU:"Bạc xỉu",MaDM:"DM01",GiaBan:42e3},{MaDU:"DU04",TenDU:"Cappuccino nóng",MaDM:"DM01",GiaBan:48e3},{MaDU:"DU05",TenDU:"Trà đào cam sả",MaDM:"DM02",GiaBan:45e3},{MaDU:"DU06",TenDU:"Trà ô long đào",MaDM:"DM02",GiaBan:48e3},{MaDU:"DU07",TenDU:"Trà ô long kem cheese",MaDM:"DM02",GiaBan:52e3},{MaDU:"DU08",TenDU:"Trà đen mật ong",MaDM:"DM02",GiaBan:39e3},{MaDU:"DU09",TenDU:"Cà phê kem béo đá xay",MaDM:"DM03",GiaBan:55e3},{MaDU:"DU10",TenDU:"Sô-cô-la đá xay",MaDM:"DM03",GiaBan:58e3},{MaDU:"DU11",TenDU:"Matcha đá xay",MaDM:"DM03",GiaBan:62e3},{MaDU:"DU12",TenDU:"Nước ép cam tươi",MaDM:"DM04",GiaBan:4e4},{MaDU:"DU13",TenDU:"Nước ép cam mật ong",MaDM:"DM04",GiaBan:45e3},{MaDU:"DU14",TenDU:"Sữa tươi ca cao mật ong",MaDM:"DM04",GiaBan:5e4}],NGUYENLIEU:[{MaNL:"NL01",TenNL:"Cà phê rang xay",DonViTinh:"g",LuongTon:2500,MucToiThieu:500},{MaNL:"NL02",TenNL:"Sữa đặc có đường",DonViTinh:"ml",LuongTon:3e3,MucToiThieu:600},{MaNL:"NL03",TenNL:"Sữa tươi không đường",DonViTinh:"ml",LuongTon:4500,MucToiThieu:1e3},{MaNL:"NL04",TenNL:"Đường nước",DonViTinh:"ml",LuongTon:2e3,MucToiThieu:400},{MaNL:"NL05",TenNL:"Trà đen túi lọc",DonViTinh:"g",LuongTon:800,MucToiThieu:200},{MaNL:"NL06",TenNL:"Siro đào",DonViTinh:"ml",LuongTon:70,MucToiThieu:200},{MaNL:"NL07",TenNL:"Trà ô long",DonViTinh:"g",LuongTon:600,MucToiThieu:150},{MaNL:"NL08",TenNL:"Kem béo thực vật",DonViTinh:"ml",LuongTon:1200,MucToiThieu:300},{MaNL:"NL09",TenNL:"Bột ca cao nguyên chất",DonViTinh:"g",LuongTon:450,MucToiThieu:150},{MaNL:"NL10",TenNL:"Cam tươi",DonViTinh:"g",LuongTon:3500,MucToiThieu:1e3},{MaNL:"NL11",TenNL:"Bột matcha Nhật Bản",DonViTinh:"g",LuongTon:0,MucToiThieu:100},{MaNL:"NL12",TenNL:"Mật ong rừng",DonViTinh:"ml",LuongTon:90,MucToiThieu:200}],CONGTHUC:[{MaDU:"DU01",MaNL:"NL01",DinhLuong:25},{MaDU:"DU01",MaNL:"NL04",DinhLuong:15},{MaDU:"DU02",MaNL:"NL01",DinhLuong:25},{MaDU:"DU02",MaNL:"NL02",DinhLuong:30},{MaDU:"DU03",MaNL:"NL01",DinhLuong:15},{MaDU:"DU03",MaNL:"NL02",DinhLuong:35},{MaDU:"DU03",MaNL:"NL03",DinhLuong:80},{MaDU:"DU04",MaNL:"NL01",DinhLuong:20},{MaDU:"DU04",MaNL:"NL03",DinhLuong:150},{MaDU:"DU04",MaNL:"NL04",DinhLuong:10},{MaDU:"DU05",MaNL:"NL05",DinhLuong:10},{MaDU:"DU05",MaNL:"NL06",DinhLuong:30},{MaDU:"DU05",MaNL:"NL10",DinhLuong:50},{MaDU:"DU05",MaNL:"NL04",DinhLuong:15},{MaDU:"DU06",MaNL:"NL07",DinhLuong:12},{MaDU:"DU06",MaNL:"NL06",DinhLuong:25},{MaDU:"DU06",MaNL:"NL04",DinhLuong:20},{MaDU:"DU07",MaNL:"NL07",DinhLuong:12},{MaDU:"DU07",MaNL:"NL08",DinhLuong:40},{MaDU:"DU07",MaNL:"NL04",DinhLuong:20},{MaDU:"DU08",MaNL:"NL05",DinhLuong:10},{MaDU:"DU08",MaNL:"NL12",DinhLuong:25},{MaDU:"DU08",MaNL:"NL04",DinhLuong:10},{MaDU:"DU09",MaNL:"NL01",DinhLuong:20},{MaDU:"DU09",MaNL:"NL02",DinhLuong:30},{MaDU:"DU09",MaNL:"NL08",DinhLuong:50},{MaDU:"DU10",MaNL:"NL09",DinhLuong:25},{MaDU:"DU10",MaNL:"NL03",DinhLuong:100},{MaDU:"DU10",MaNL:"NL08",DinhLuong:30},{MaDU:"DU11",MaNL:"NL11",DinhLuong:15},{MaDU:"DU11",MaNL:"NL03",DinhLuong:120},{MaDU:"DU11",MaNL:"NL08",DinhLuong:30},{MaDU:"DU12",MaNL:"NL10",DinhLuong:250},{MaDU:"DU12",MaNL:"NL04",DinhLuong:15},{MaDU:"DU13",MaNL:"NL10",DinhLuong:250},{MaDU:"DU13",MaNL:"NL12",DinhLuong:20},{MaDU:"DU14",MaNL:"NL03",DinhLuong:150},{MaDU:"DU14",MaNL:"NL09",DinhLuong:20},{MaDU:"DU14",MaNL:"NL12",DinhLuong:15}],BAN:[{MaBan:"B01",KhuVuc:"Tầng 1 - Trong nhà",SoGhe:2},{MaBan:"B02",KhuVuc:"Tầng 1 - Trong nhà",SoGhe:4},{MaBan:"B03",KhuVuc:"Tầng 1 - Trong nhà",SoGhe:4},{MaBan:"B04",KhuVuc:"Tầng 2 - Ban công",SoGhe:2},{MaBan:"B05",KhuVuc:"Tầng 2 - Ban công",SoGhe:4},{MaBan:"B06",KhuVuc:"Tầng 2 - Ban công",SoGhe:6},{MaBan:"B07",KhuVuc:"Sân vườn",SoGhe:4},{MaBan:"B08",KhuVuc:"Sân vườn",SoGhe:6}],NHANVIEN:[{MaNV:"NV01",HoTen:"Trần Minh Quân",LoaiNV:"Pha chế",ChungChi:"Chứng chỉ Barista SCA Foundation",KhuVucPhuTrach:null},{MaNV:"NV02",HoTen:"Phạm Thu Hương",LoaiNV:"Pha chế",ChungChi:"Chứng chỉ Pha chế Tổng hợp",KhuVucPhuTrach:null},{MaNV:"NV03",HoTen:"Nguyễn Hoàng Nam",LoaiNV:"Phục vụ",ChungChi:null,KhuVucPhuTrach:"Tầng 1 - Trong nhà"},{MaNV:"NV04",HoTen:"Lê Thị Mai Anh",LoaiNV:"Phục vụ",ChungChi:null,KhuVucPhuTrach:"Tầng 2 - Ban công"},{MaNV:"NV05",HoTen:"Đỗ Quang Huy",LoaiNV:"Phục vụ",ChungChi:null,KhuVucPhuTrach:"Sân vườn"},{MaNV:"NV06",HoTen:"Vũ Khánh Linh",LoaiNV:"Pha chế",ChungChi:"Chứng chỉ Latte Art Chuyên nghiệp",KhuVucPhuTrach:null}],HOADON:[{MaHD:"HD01",MaBan:"B01",MaNV:"NV03",ThoiGian:"2026-09-05T08:15:00",TrangThai:"Đã thanh toán"},{MaHD:"HD02",MaBan:"B02",MaNV:"NV03",ThoiGian:"2026-09-10T09:30:00",TrangThai:"Đã thanh toán"},{MaHD:"HD03",MaBan:"B04",MaNV:"NV04",ThoiGian:"2026-09-14T14:20:00",TrangThai:"Đã thanh toán"},{MaHD:"HD04",MaBan:"B05",MaNV:"NV04",ThoiGian:"2026-09-19T16:00:00",TrangThai:"Đã thanh toán"},{MaHD:"HD05",MaBan:"B07",MaNV:"NV05",ThoiGian:"2026-09-24T19:10:00",TrangThai:"Đã thanh toán"},{MaHD:"HD06",MaBan:"B03",MaNV:"NV01",ThoiGian:"2026-09-28T20:05:00",TrangThai:"Đã thanh toán"},{MaHD:"HD07",MaBan:"B01",MaNV:"NV03",ThoiGian:"2026-10-03T08:40:00",TrangThai:"Đã thanh toán"},{MaHD:"HD08",MaBan:"B02",MaNV:"NV04",ThoiGian:"2026-10-07T10:15:00",TrangThai:"Đã thanh toán"},{MaHD:"HD09",MaBan:"B06",MaNV:"NV04",ThoiGian:"2026-10-12T13:50:00",TrangThai:"Đã thanh toán"},{MaHD:"HD10",MaBan:"B07",MaNV:"NV05",ThoiGian:"2026-10-16T15:30:00",TrangThai:"Đã thanh toán"},{MaHD:"HD11",MaBan:"B08",MaNV:"NV05",ThoiGian:"2026-10-21T17:45:00",TrangThai:"Đã thanh toán"},{MaHD:"HD12",MaBan:"B03",MaNV:"NV02",ThoiGian:"2026-10-25T19:20:00",TrangThai:"Đã thanh toán"},{MaHD:"HD13",MaBan:"B04",MaNV:"NV03",ThoiGian:"2026-10-29T20:40:00",TrangThai:"Đã thanh toán"},{MaHD:"HD14",MaBan:"B02",MaNV:"NV03",ThoiGian:"2026-11-02T08:25:00",TrangThai:"Đã thanh toán"},{MaHD:"HD15",MaBan:"B05",MaNV:"NV04",ThoiGian:"2026-11-06T09:50:00",TrangThai:"Đã thanh toán"},{MaHD:"HD16",MaBan:"B06",MaNV:"NV04",ThoiGian:"2026-11-10T11:10:00",TrangThai:"Đã thanh toán"},{MaHD:"HD17",MaBan:"B08",MaNV:"NV05",ThoiGian:"2026-11-14T14:35:00",TrangThai:"Đã thanh toán"},{MaHD:"HD18",MaBan:"B01",MaNV:"NV03",ThoiGian:"2026-11-18T16:20:00",TrangThai:"Đã thanh toán"},{MaHD:"HD19",MaBan:"B07",MaNV:"NV05",ThoiGian:"2026-11-22T18:00:00",TrangThai:"Đã thanh toán"},{MaHD:"HD20",MaBan:"B03",MaNV:"NV01",ThoiGian:"2026-11-25T19:30:00",TrangThai:"Đã thanh toán"},{MaHD:"HD21",MaBan:"B06",MaNV:"NV02",ThoiGian:"2026-11-29T20:15:00",TrangThai:"Đã thanh toán"},{MaHD:"HD22",MaBan:"B02",MaNV:"NV03",ThoiGian:"2026-12-03T08:30:00",TrangThai:"Đã thanh toán"},{MaHD:"HD23",MaBan:"B04",MaNV:"NV04",ThoiGian:"2026-12-08T10:45:00",TrangThai:"Đã thanh toán"},{MaHD:"HD24",MaBan:"B07",MaNV:"NV05",ThoiGian:"2026-12-12T15:10:00",TrangThai:"Đã thanh toán"},{MaHD:"HD25",MaBan:"B08",MaNV:"NV05",ThoiGian:"2026-12-15T19:00:00",TrangThai:"Đã thanh toán"},{MaHD:"HD26",MaBan:"B01",MaNV:"NV03",ThoiGian:"2026-12-18T14:15:00",TrangThai:"Đang phục vụ"},{MaHD:"HD27",MaBan:"B02",MaNV:"NV04",ThoiGian:"2026-12-18T14:30:00",TrangThai:"Đang phục vụ"},{MaHD:"HD28",MaBan:"B03",MaNV:"NV05",ThoiGian:"2026-12-18T14:45:00",TrangThai:"Đang phục vụ"}],CT_HOADON:[{MaHD:"HD01",MaDU:"DU01",SoLuong:2,DonGia:29e3},{MaHD:"HD01",MaDU:"DU02",SoLuong:2,DonGia:33e3},{MaHD:"HD02",MaDU:"DU03",SoLuong:2,DonGia:42e3},{MaHD:"HD02",MaDU:"DU05",SoLuong:3,DonGia:45e3},{MaHD:"HD03",MaDU:"DU04",SoLuong:1,DonGia:48e3},{MaHD:"HD03",MaDU:"DU06",SoLuong:2,DonGia:48e3},{MaHD:"HD04",MaDU:"DU07",SoLuong:2,DonGia:52e3},{MaHD:"HD04",MaDU:"DU08",SoLuong:2,DonGia:39e3},{MaHD:"HD05",MaDU:"DU09",SoLuong:2,DonGia:55e3},{MaHD:"HD05",MaDU:"DU10",SoLuong:1,DonGia:58e3},{MaHD:"HD06",MaDU:"DU12",SoLuong:2,DonGia:4e4},{MaHD:"HD06",MaDU:"DU02",SoLuong:3,DonGia:33e3},{MaHD:"HD07",MaDU:"DU01",SoLuong:3,DonGia:29e3},{MaHD:"HD07",MaDU:"DU02",SoLuong:2,DonGia:35e3},{MaHD:"HD08",MaDU:"DU05",SoLuong:4,DonGia:45e3},{MaHD:"HD08",MaDU:"DU07",SoLuong:2,DonGia:52e3},{MaHD:"HD09",MaDU:"DU03",SoLuong:3,DonGia:42e3},{MaHD:"HD09",MaDU:"DU09",SoLuong:2,DonGia:55e3},{MaHD:"HD09",MaDU:"DU13",SoLuong:2,DonGia:45e3},{MaHD:"HD10",MaDU:"DU06",SoLuong:3,DonGia:48e3},{MaHD:"HD10",MaDU:"DU10",SoLuong:2,DonGia:58e3},{MaHD:"HD11",MaDU:"DU02",SoLuong:4,DonGia:35e3},{MaHD:"HD11",MaDU:"DU04",SoLuong:2,DonGia:48e3},{MaHD:"HD11",MaDU:"DU05",SoLuong:3,DonGia:45e3},{MaHD:"HD12",MaDU:"DU08",SoLuong:3,DonGia:39e3},{MaHD:"HD12",MaDU:"DU12",SoLuong:2,DonGia:4e4},{MaHD:"HD13",MaDU:"DU01",SoLuong:2,DonGia:29e3},{MaHD:"HD13",MaDU:"DU07",SoLuong:2,DonGia:52e3},{MaHD:"HD14",MaDU:"DU02",SoLuong:5,DonGia:35e3},{MaHD:"HD14",MaDU:"DU05",SoLuong:4,DonGia:45e3},{MaHD:"HD15",MaDU:"DU02",SoLuong:6,DonGia:35e3},{MaHD:"HD15",MaDU:"DU03",SoLuong:2,DonGia:42e3},{MaHD:"HD16",MaDU:"DU05",SoLuong:6,DonGia:45e3},{MaHD:"HD16",MaDU:"DU07",SoLuong:3,DonGia:52e3},{MaHD:"HD16",MaDU:"DU09",SoLuong:2,DonGia:55e3},{MaHD:"HD17",MaDU:"DU02",SoLuong:8,DonGia:35e3},{MaHD:"HD17",MaDU:"DU05",SoLuong:5,DonGia:45e3},{MaHD:"HD17",MaDU:"DU10",SoLuong:2,DonGia:58e3},{MaHD:"HD18",MaDU:"DU02",SoLuong:4,DonGia:35e3},{MaHD:"HD18",MaDU:"DU01",SoLuong:3,DonGia:29e3},{MaHD:"HD19",MaDU:"DU05",SoLuong:7,DonGia:45e3},{MaHD:"HD19",MaDU:"DU06",SoLuong:3,DonGia:48e3},{MaHD:"HD19",MaDU:"DU12",SoLuong:2,DonGia:4e4},{MaHD:"HD20",MaDU:"DU02",SoLuong:6,DonGia:35e3},{MaHD:"HD20",MaDU:"DU05",SoLuong:5,DonGia:45e3},{MaHD:"HD20",MaDU:"DU04",SoLuong:2,DonGia:48e3},{MaHD:"HD21",MaDU:"DU02",SoLuong:6,DonGia:35e3},{MaHD:"HD21",MaDU:"DU05",SoLuong:5,DonGia:45e3},{MaHD:"HD21",MaDU:"DU13",SoLuong:2,DonGia:45e3},{MaHD:"HD22",MaDU:"DU01",SoLuong:2,DonGia:29e3},{MaHD:"HD22",MaDU:"DU02",SoLuong:3,DonGia:35e3},{MaHD:"HD23",MaDU:"DU05",SoLuong:3,DonGia:45e3},{MaHD:"HD23",MaDU:"DU08",SoLuong:2,DonGia:39e3},{MaHD:"HD24",MaDU:"DU07",SoLuong:2,DonGia:52e3},{MaHD:"HD24",MaDU:"DU09",SoLuong:2,DonGia:55e3},{MaHD:"HD25",MaDU:"DU03",SoLuong:3,DonGia:42e3},{MaHD:"HD25",MaDU:"DU10",SoLuong:2,DonGia:58e3},{MaHD:"HD25",MaDU:"DU12",SoLuong:2,DonGia:4e4},{MaHD:"HD26",MaDU:"DU02",SoLuong:2,DonGia:35e3},{MaHD:"HD26",MaDU:"DU05",SoLuong:1,DonGia:45e3},{MaHD:"HD27",MaDU:"DU01",SoLuong:2,DonGia:29e3}]};function to(i){return Math.round(Number(i)||0).toLocaleString("vi-VN")+" đ"}function cs(i){const t=Number(i)||0;return Number.isInteger(t)?t.toLocaleString("vi-VN"):t.toLocaleString("vi-VN",{maximumFractionDigits:2})}function zi(i){const t=i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),e=[];let n=0;const s=c=>{const l=`__TOK${n++}__`;return e.push([l,c]),l};let a=t.replace(/(--[^\n]*)/g,c=>s(`<span class="sql-cmt">${c}</span>`)).replace(/(N?'[^']*')/g,c=>s(`<span class="sql-str">${c}</span>`));const r=/\b(CREATE|VIEW|AS|SELECT|FROM|JOIN|LEFT|INNER|ON|WHERE|GROUP|BY|ORDER|DESC|ASC|HAVING|CASE|WHEN|THEN|ELSE|END|AND|OR|IS|NULL|NOT|IN|EXISTS|INSERT|INTO|VALUES|UPDATE|SET|DELETE|TRIGGER|AFTER|BEGIN|PROCEDURE|TRANSACTION|ROLLBACK|COMMIT|DISTINCT|CAST|DECIMAL|INT|VARCHAR|NVARCHAR|NOCOUNT|GO)\b/gi,o=/\b(ISNULL|SUM|COUNT|AVG|YEAR|MONTH|GETDATE)\b/gi;a=a.replace(r,'<span class="sql-kw">$1</span>').replace(o,'<span class="sql-fn">$1</span>').replace(/\b(\d+(?:\.\d+)?)\b/g,'<span class="sql-num">$1</span>');for(const[c,l]of e)a=a.replace(c,l);return a}function Bl(){const i=Object.fromEntries(ie.BAN.map(n=>[n.MaBan,n])),t=Object.fromEntries(ie.NHANVIEN.map(n=>[n.MaNV,n])),e={};for(const n of ie.CT_HOADON)e[n.MaHD]=(e[n.MaHD]||0)+n.SoLuong*n.DonGia;return ie.HOADON.map(n=>{var s,a;return{MaHD:n.MaHD,MaBan:n.MaBan,KhuVuc:((s=i[n.MaBan])==null?void 0:s.KhuVuc)||"",TenNhanVien:((a=t[n.MaNV])==null?void 0:a.HoTen)||"",ThoiGian:n.ThoiGian.replace("T"," ").slice(0,16),TrangThai:n.TrangThai,TongTien:e[n.MaHD]||0}}).sort((n,s)=>n.MaHD.localeCompare(s.MaHD))}function o0(){const i=Object.fromEntries(ie.DANHMUC.map(_=>[_.MaDM,_.TenDM])),t=Object.fromEntries(ie.NGUYENLIEU.map(_=>[_.MaNL,_])),e=Object.fromEntries(ie.DOUONG.map(_=>[_.MaDU,_])),n=Object.fromEntries(ie.HOADON.map(_=>[_.MaHD,_])),s=Bl(),a=ie.DOUONG.map(_=>({TenDU:_.TenDU,TenDM:i[_.MaDM],GiaBan:_.GiaBan})).sort((_,A)=>_.TenDM.localeCompare(A.TenDM,"vi")||_.GiaBan-A.GiaBan),r=ie.CONGTHUC.filter(_=>_.MaDU==="DU05").sort((_,A)=>_.MaNL.localeCompare(A.MaNL)).map(_=>({TenNL:t[_.MaNL].TenNL,DinhLuong:_.DinhLuong,DonViTinh:t[_.MaNL].DonViTinh})),o=s.map(_=>({MaHD:_.MaHD,MaBan:_.MaBan,TenNhanVien:_.TenNhanVien,TrangThai:_.TrangThai,TongTien:_.TongTien})),c={};for(const _ of ie.CT_HOADON){const A=n[_.MaHD];if(A.TrangThai!=="Đã thanh toán")continue;const w=Number(A.ThoiGian.slice(0,4)),E=Number(A.ThoiGian.slice(5,7)),T=`${w}-${String(E).padStart(2,"0")}`;c[T]||(c[T]={Nam:w,Thang:E,hds:new Set,DoanhThu:0}),c[T].hds.add(A.MaHD),c[T].DoanhThu+=_.SoLuong*_.DonGia}const l=Object.keys(c).sort().map(_=>({Nam:c[_].Nam,Thang:c[_].Thang,SoHoaDon:c[_].hds.size,DoanhThu:c[_].DoanhThu})),h=[...ie.NGUYENLIEU].sort((_,A)=>_.MaNL.localeCompare(A.MaNL)).map(_=>({MaNL:_.MaNL,TenNL:_.TenNL,DonViTinh:_.DonViTinh,LuongTon:_.LuongTon,MucToiThieu:_.MucToiThieu,TinhTrang:_.LuongTon===0?"Hết":_.LuongTon<_.MucToiThieu?"Sắp hết":"Đủ dùng"})),u=new Set(ie.CT_HOADON.map(_=>_.MaDU)),p=ie.DOUONG.filter(_=>!u.has(_.MaDU)).sort((_,A)=>_.MaDU.localeCompare(A.MaDU)).map(_=>({MaDU:_.MaDU,TenDU:_.TenDU,GiaBan:_.GiaBan})),d={};for(const _ of ie.CT_HOADON){const A=n[_.MaHD];A.TrangThai==="Đã thanh toán"&&A.ThoiGian.startsWith("2026-11")&&(d[_.MaDU]||(d[_.MaDU]={MaDU:_.MaDU,TenDU:e[_.MaDU].TenDU,TongSoLy:0,DoanhThu:0}),d[_.MaDU].TongSoLy+=_.SoLuong,d[_.MaDU].DoanhThu+=_.SoLuong*_.DonGia)}const g=Object.values(d).filter(_=>_.TongSoLy>=30).sort((_,A)=>A.TongSoLy-_.TongSoLy),v=Object.fromEntries(ie.NHANVIEN.map(_=>[_.MaNV,{MaNV:_.MaNV,HoTen:_.HoTen,LoaiNV:_.LoaiNV,hds:new Set,DoanhThu:0}]));for(const _ of ie.HOADON)_.TrangThai==="Đã thanh toán"&&v[_.MaNV].hds.add(_.MaHD);for(const _ of ie.CT_HOADON){const A=n[_.MaHD];A.TrangThai==="Đã thanh toán"&&(v[A.MaNV].DoanhThu+=_.SoLuong*_.DonGia)}const m=Object.values(v).map(_=>({MaNV:_.MaNV,HoTen:_.HoTen,LoaiNV:_.LoaiNV,SoHoaDonDaTT:_.hds.size,DoanhThu:_.DoanhThu})).sort((_,A)=>A.DoanhThu-_.DoanhThu||_.MaNV.localeCompare(A.MaNV)),f=s.reduce((_,A)=>_+A.TongTien,0)/s.length,b=s.filter(_=>_.TongTien>f).sort((_,A)=>A.TongTien-_.TongTien).map(_=>({MaHD:_.MaHD,MaBan:_.MaBan,TenNhanVien:_.TenNhanVien,TrangThai:_.TrangThai,TongTien:_.TongTien})),S={},M={};for(const _ of ie.DOUONG)S[_.MaDM]=(S[_.MaDM]||0)+_.GiaBan,M[_.MaDM]=(M[_.MaDM]||0)+1;const R=ie.DOUONG.filter(_=>_.GiaBan>S[_.MaDM]/M[_.MaDM]).map(_=>({MaDU:_.MaDU,TenDU:_.TenDU,TenDM:i[_.MaDM],GiaBan:_.GiaBan,GiaTBDanhMuc:Math.round(S[_.MaDM]/M[_.MaDM])})).sort((_,A)=>_.TenDM.localeCompare(A.TenDM,"vi")||A.GiaBan-_.GiaBan);return[{num:1,shortTitle:"Thực đơn (14 món)",title:"Câu 1 · Thực đơn: đồ uống, danh mục & giá bán",badge:"INNER JOIN · 14 dòng",ssmsImg:"./assets/images/ssms-q1.png",sql:`SELECT du.TenDU, dm.TenDM, du.GiaBan
FROM DOUONG du
JOIN DANHMUC dm ON du.MaDM = dm.MaDM
ORDER BY dm.TenDM, du.GiaBan;`,explain:"Kết bảng DOUONG với DANHMUC theo khóa ngoại MaDM, sắp xếp tăng dần theo danh mục và giá bán.",columns:["TenDU","TenDM","GiaBan"],headers:["Tên đồ uống","Danh mục","Giá bán"],rows:a,moneyCols:["GiaBan"],chartMode:"menu"},{num:2,shortTitle:"Công thức DU05",title:"Câu 2 · Công thức pha chế món DU05 (Trà đào cam sả)",badge:"JOIN + WHERE · 4 NL",ssmsImg:"./assets/images/ssms-q2.png",sql:`SELECT nl.TenNL, ct.DinhLuong, nl.DonViTinh
FROM CONGTHUC ct
JOIN NGUYENLIEU nl ON ct.MaNL = nl.MaNL
WHERE ct.MaDU = 'DU05'
ORDER BY nl.MaNL;`,explain:"Lọc công thức có MaDU = 'DU05' rồi kết với NGUYENLIEU theo MaNL, trả về đúng 4 nguyên liệu cấu thành.",columns:["TenNL","DinhLuong","DonViTinh"],headers:["Nguyên liệu","Định lượng","Đơn vị"],rows:r,moneyCols:[],chartMode:"recipe"},{num:3,shortTitle:"Tổng tiền 28 HĐ",title:"Câu 3 · Tổng tiền của từng hóa đơn (qua View)",badge:"VIEW · 28 hóa đơn",ssmsImg:"./assets/images/ssms-q3.png",sql:`SELECT MaHD, MaBan, TenNhanVien, TrangThai, TongTien
FROM v_TongTienHoaDon
ORDER BY MaHD;`,explain:"Tái sử dụng trực tiếp View v_TongTienHoaDon để liệt kê đủ 28 hóa đơn (HD01 → HD28), kể cả HD28 chưa gọi món (0 đ).",columns:["MaHD","MaBan","TenNhanVien","TrangThai","TongTien"],headers:["Mã HĐ","Bàn","Nhân viên","Trạng thái","Tổng tiền"],rows:o,moneyCols:["TongTien"],chartMode:"invoices"},{num:4,shortTitle:"Doanh thu tháng",title:"Câu 4 · Doanh thu theo tháng & năm",badge:"GROUP BY · 7.313.000 đ",ssmsImg:"./assets/images/ssms-q4.png",sql:`SELECT YEAR(hd.ThoiGian) AS Nam, MONTH(hd.ThoiGian) AS Thang,
       COUNT(DISTINCT hd.MaHD) AS SoHoaDon,
       SUM(ct.SoLuong * ct.DonGia) AS DoanhThu
FROM HOADON hd
JOIN CT_HOADON ct ON hd.MaHD = ct.MaHD
WHERE hd.TrangThai = N'Đã thanh toán'
GROUP BY YEAR(hd.ThoiGian), MONTH(hd.ThoiGian)
ORDER BY Nam, Thang;`,explain:"Chỉ tính hóa đơn Đã thanh toán theo đúng quy định nghiệp vụ: tổng 4 tháng đạt 7.313.000 đ, đỉnh điểm tháng 11/2026 (3.628.000 đ).",columns:["Nam","Thang","SoHoaDon","DoanhThu"],headers:["Năm","Tháng","Số HĐ","Doanh thu"],rows:l,moneyCols:["DoanhThu"],chartMode:"monthly"},{num:5,shortTitle:"Tồn kho (CASE)",title:"Câu 5 · Tình trạng nguyên liệu bằng biểu thức CASE",badge:"CASE WHEN · 12 NL",ssmsImg:"./assets/images/ssms-q5.png",sql:`SELECT MaNL, TenNL, DonViTinh, LuongTon, MucToiThieu,
  CASE
    WHEN LuongTon = 0 THEN N'Hết'
    WHEN LuongTon < MucToiThieu THEN N'Sắp hết'
    ELSE N'Đủ dùng'
  END AS TinhTrang
FROM NGUYENLIEU ORDER BY MaNL;`,explain:"Kiểm tra LuongTon = 0 trước rồi mới xét < MucToiThieu: phân loại đúng 1 Hết (NL11), 2 Sắp hết (NL06, NL12) và 9 Đủ dùng.",columns:["MaNL","TenNL","LuongTon","MucToiThieu","TinhTrang"],headers:["Mã","Nguyên liệu","Lượng tồn","Mức tối thiểu","Tình trạng"],rows:h,moneyCols:[],chartMode:"inventory"},{num:6,shortTitle:"Món chưa bán",title:"Câu 6 · Các đồ uống chưa bán được ly nào",badge:"LEFT JOIN IS NULL · 2 món",ssmsImg:"./assets/images/ssms-q6.png",sql:`SELECT du.MaDU, du.TenDU, du.GiaBan
FROM DOUONG du
LEFT JOIN CT_HOADON ct ON du.MaDU = ct.MaDU
WHERE ct.MaDU IS NULL
ORDER BY du.MaDU;`,explain:"Phép kết ngoài trái LEFT JOIN lọc ct.MaDU IS NULL tìm đúng 2 món chưa xuất hiện trong hóa đơn nào: DU11 & DU14.",columns:["MaDU","TenDU","GiaBan"],headers:["Mã ĐU","Tên đồ uống","Giá bán"],rows:p,moneyCols:["GiaBan"],chartMode:"unsold"},{num:7,shortTitle:"Bán ≥ 30 ly (T11)",title:"Câu 7 · Đồ uống bán từ 30 ly trở lên trong tháng 11/2026",badge:"HAVING >= 30 · 2 món",ssmsImg:"./assets/images/ssms-q7.png",sql:`SELECT du.MaDU, du.TenDU,
       SUM(ct.SoLuong) AS TongSoLy,
       SUM(ct.SoLuong * ct.DonGia) AS DoanhThu
FROM DOUONG du
JOIN CT_HOADON ct ON du.MaDU = ct.MaDU
JOIN HOADON hd ON ct.MaHD = hd.MaHD
WHERE hd.TrangThai = N'Đã thanh toán'
  AND MONTH(hd.ThoiGian) = 11 AND YEAR(hd.ThoiGian) = 2026
GROUP BY du.MaDU, du.TenDU
HAVING SUM(ct.SoLuong) >= 30
ORDER BY TongSoLy DESC;`,explain:"Lọc hóa đơn Đã thanh toán tháng 11/2026, gom nhóm và lọc HAVING >= 30: Cà phê sữa đá (35 ly) & Trà đào cam sả (32 ly).",columns:["MaDU","TenDU","TongSoLy","DoanhThu"],headers:["Mã ĐU","Tên đồ uống","Tổng số ly","Doanh thu"],rows:g,moneyCols:["DoanhThu"],chartMode:"top30"},{num:8,shortTitle:"Doanh thu NV",title:"Câu 8 · Doanh thu từng nhân viên (kể cả chưa lập HĐ)",badge:"LEFT JOIN ON · 6 NV",ssmsImg:"./assets/images/ssms-q8.png",sql:`SELECT nv.MaNV, nv.HoTen, nv.LoaiNV,
       COUNT(DISTINCT hd.MaHD) AS SoHoaDonDaTT,
       ISNULL(SUM(ct.SoLuong * ct.DonGia), 0) AS DoanhThu
FROM NHANVIEN nv
LEFT JOIN HOADON hd ON nv.MaNV = hd.MaNV
      AND hd.TrangThai = N'Đã thanh toán'
LEFT JOIN CT_HOADON ct ON hd.MaHD = ct.MaHD
GROUP BY nv.MaNV, nv.HoTen, nv.LoaiNV
ORDER BY DoanhThu DESC, nv.MaNV;`,explain:"Đặt điều kiện TrangThai = N'Đã thanh toán' trong mệnh đề ON giữ nguyên NV06 (Vũ Khánh Linh = 0 đ). Tổng 6 NV khớp 7.313.000 đ!",columns:["MaNV","HoTen","LoaiNV","SoHoaDonDaTT","DoanhThu"],headers:["Mã NV","Họ tên","Loại NV","HĐ Đã TT","Doanh thu"],rows:m,moneyCols:["DoanhThu"],chartMode:"staff"},{num:9,shortTitle:"HĐ > Trung bình",title:"Câu 9 · Hóa đơn có tổng tiền cao hơn trung bình (267.357 đ)",badge:"SUBQUERY AVG · 11 HĐ",ssmsImg:"./assets/images/ssms-q9.png",sql:`SELECT MaHD, MaBan, TenNhanVien, TrangThai, TongTien
FROM v_TongTienHoaDon
WHERE TongTien > (
  SELECT AVG(CAST(TongTien AS DECIMAL(18, 2)))
  FROM v_TongTienHoaDon
)
ORDER BY TongTien DESC;`,explain:"Ép kiểu DECIMAL để giữ chính xác giá trị trung bình 28 hóa đơn = 267.357,14 đ → lọc được 11 hóa đơn vượt mức này.",columns:["MaHD","MaBan","TenNhanVien","TrangThai","TongTien"],headers:["Mã HĐ","Bàn","Nhân viên","Trạng thái","Tổng tiền"],rows:b,moneyCols:["TongTien"],chartMode:"aboveAvg"},{num:10,shortTitle:"Giá > TB danh mục",title:"Câu 10 · Đồ uống có giá cao hơn TB danh mục chứa nó",badge:"CORRELATED SUBQUERY · 6 món",ssmsImg:"./assets/images/ssms-q10.png",sql:`SELECT du.MaDU, du.TenDU, dm.TenDM, du.GiaBan
FROM DOUONG du
JOIN DANHMUC dm ON du.MaDM = dm.MaDM
WHERE du.GiaBan > (
  SELECT AVG(CAST(du2.GiaBan AS DECIMAL(12, 2)))
  FROM DOUONG du2
  WHERE du2.MaDM = du.MaDM
)
ORDER BY dm.TenDM, du.GiaBan DESC;`,explain:"Truy vấn con tương quan (du2.MaDM = du.MaDM) tính TB từng danh mục (Cà phê 38.5k, Đá xay 58.3k, Nước ép 45k, Trà 46k) → chọn 6 món.",columns:["MaDU","TenDU","TenDM","GiaBan","GiaTBDanhMuc"],headers:["Mã ĐU","Tên đồ uống","Danh mục","Giá bán","TB danh mục"],rows:R,moneyCols:["GiaBan","GiaTBDanhMuc"],chartMode:"correlated"}]}function c0(i,t=2026){const e=Object.fromEntries(ie.DOUONG.map(r=>[r.MaDU,r.TenDU])),n=Object.fromEntries(ie.HOADON.map(r=>[r.MaHD,r])),s=`${t}-${String(i).padStart(2,"0")}`,a={};for(const r of ie.CT_HOADON){const o=n[r.MaHD];o.TrangThai!=="Đã thanh toán"||!o.ThoiGian.startsWith(s)||(a[r.MaDU]||(a[r.MaDU]={MaDU:r.MaDU,TenDU:e[r.MaDU],TongSoLy:0,DoanhThu:0}),a[r.MaDU].TongSoLy+=r.SoLuong,a[r.MaDU].DoanhThu+=r.SoLuong*r.DonGia)}return Object.values(a).sort((r,o)=>o.TongSoLy-r.TongSoLy||o.DoanhThu-r.DoanhThu)}const l0={HD26:{maHD:"HD26",maBan:"B01",nv:"NV03 - Phạm Minh Tuấn",beforeStatus:"Đang phục vụ",itemCount:2,total:115e3,affected:1,afterStatus:"Đã thanh toán",resultTone:"success",reason:"Thỏa mãn đủ 2 điều kiện: TrangThai = Đang phục vụ AND EXISTS (2 dòng chi tiết trong CT_HOADON) → Cập nhật thành công!"},HD28:{maHD:"HD28",maBan:"B03",nv:"NV05 - Hoàng Đức Nam",beforeStatus:"Đang phục vụ",itemCount:0,total:0,affected:0,afterStatus:"Đang phục vụ",resultTone:"warning",reason:"Không thỏa điều kiện EXISTS(CT_HOADON) vì hóa đơn mới mở chưa có món nào → 0 rows affected, giữ nguyên trạng thái."},HD01:{maHD:"HD01",maBan:"B01",nv:"NV03 - Phạm Minh Tuấn",beforeStatus:"Đã thanh toán",itemCount:2,total:124e3,affected:0,afterStatus:"Đã thanh toán",resultTone:"warning",reason:"Hóa đơn đã có TrangThai = N'Đã thanh toán' trước đó → không khớp WHERE → 0 rows affected (idempotent an toàn)."}},ga=o0(),h0=Bl();function eo(i){return i==="Đã thanh toán"||i==="Đủ dùng"?`<span class="pill pill-ok">${i}</span>`:i==="Đang phục vụ"||i==="Sắp hết"?`<span class="pill pill-warn">${i}</span>`:i==="Hết"?`<span class="pill pill-err">${i}</span>`:i}function ki(i,t,e,n=[],s=50){const a=e.slice(0,s);return`
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>${i.map(r=>`<th>${r}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${a.map(r=>`<tr>${t.map(o=>{let c=r[o];return n.includes(o)?c=`<span class="num-gold">${to(c)}</span>`:o==="TrangThai"||o==="TinhTrang"?c=eo(c):o==="Nam"||o==="Thang"?c=`<span class="mono">${c}</span>`:typeof c=="number"?c=`<span class="mono">${cs(c)}</span>`:o.startsWith("Ma")&&(c=`<span class="code-chip">${c}</span>`),`<td>${c??"—"}</td>`}).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>
  `}function Qc(){return`
    <div class="slide-hero">
      <div class="hero-left">
        <div class="uni-bar">
          <div class="uni-logo-pill">
            <img src="./assets/images/logo-tlu.png" alt="Thang Long University" />
          </div>
          <div class="uni-text">
            <span class="uni-name">${Rn.university}</span>
            <span class="uni-sub">${Rn.faculty} · ${Rn.course}</span>
          </div>
        </div>

        <div class="eyebrow-tag">
          <span class="dot-live"></span>
          ${Rn.topicCode} · ${Rn.dbms} · ${Rn.group} — Lớp ${Rn.className}
        </div>

        <h1 class="hero-title">
          Cơ Sở Dữ Liệu<br />
          <span class="text-gold-gradient">Quản Lý Quán Cà Phê</span>
        </h1>

        <p class="hero-lead">
          Thiết kế chuẩn <strong>3NF</strong> gồm <strong>8 bảng</strong>, chuyên biệt hóa <strong>EER</strong>,
          <strong>View</strong>, <strong>10 truy vấn SQL</strong>, <strong>Trigger trừ kho tự động</strong>,
          <strong>2 Stored Procedure</strong>, giao dịch <strong>ACID</strong> và <strong>Đại số quan hệ</strong>.
        </p>

        <div class="members-grid">
          ${Rn.members.map(i=>`
            <div class="member-card" style="--accent:${i.color}">
              <div class="member-top">
                <span class="member-id">${i.id}</span>
                <span class="member-ratio">${i.ratio}</span>
              </div>
              <div class="member-name">${i.name}</div>
              <div class="member-role">${i.role}</div>
            </div>
          `).join("")}
        </div>

        <div class="hero-actions">
          <button class="btn btn-primary" data-action="next-slide">
            Bắt đầu thuyết trình
            <span class="arrow">→</span>
          </button>
          <button class="btn btn-glass" data-action="toggle-3d">
            Xem 3D toàn màn hình
          </button>
          <span class="kbd-hint">Phím <kbd>←</kbd> <kbd>→</kbd> · <kbd>G</kbd> Mục lục · <kbd>N</kbd> Ghi chú · <kbd>F</kbd> Toàn màn hình</span>
        </div>
      </div>

      <div class="floating-3d-tip">
        <span>Kéo chuột xoay tách 3D · Cuộn thu phóng · Nhấp đúp đặt lại góc nhìn</span>
      </div>
    </div>
  `}function u0(){return`
    <div class="slide-standard">
      <div class="slide-header">
        <span class="section-tag">Chương 1 · Phân tích bài toán</span>
        <h2>Bối Cảnh Nghiệp Vụ &amp; <span class="text-gold">8 Đối Tượng Quản Lý</span></h2>
      </div>

      <div class="grid-2-asym">
        <div class="glass-card">
          <div class="card-title">Bài toán &amp; 5 Nhóm chức năng chính</div>
          <p class="card-desc">
            Thay thế sổ sách thủ công rời rạc bằng hệ quản trị <strong>Microsoft SQL Server</strong> giúp kiểm soát chính xác
            định lượng nguyên liệu tiêu hao theo từng ly đồ uống bán ra và tổng hợp doanh thu tức thời.
          </p>
          <ul class="feature-list">
            ${["Quản lý danh mục, thực đơn 14 đồ uống và tra cứu công thức pha chế từng ly.","Quản lý kho 12 nguyên liệu, cảnh báo Hết / Sắp hết và tự động trừ tồn kho khi bán.","Quản lý 8 bàn theo 3 khu vực và 2 nhóm nhân viên chuyên biệt (Pha chế & Phục vụ).","Lập hóa đơn, thêm chi tiết món an toàn trong giao dịch ACID và thanh toán có điều kiện.","Thống kê tổng tiền hóa đơn, doanh thu tháng/năm, doanh thu nhân viên & món bán chạy."].map((t,e)=>`<li><span class="step-num">0${e+1}</span><span>${t}</span></li>`).join("")}
          </ul>
          <div class="highlight-strip">
            <span><strong>6</strong> Thực thể chính</span>
            <span class="sep">·</span>
            <span><strong>2</strong> Thực thể liên kết tách N:M (<code class="inline-code">CONGTHUC</code>, <code class="inline-code">CT_HOADON</code>)</span>
          </div>
        </div>

        <div class="glass-card">
          <div class="card-title">Bản đồ 8 Thực thể &amp; Vai trò</div>
          <div class="entity-mini-grid">
            ${os.map(t=>`
              <div class="entity-mini ${t.type==="junction"?"is-junction":""}">
                <div class="entity-mini-head">
                  <span class="mono bold">${t.name}</span>
                  <span class="mini-badge">${t.type==="junction"?"N:M":"CHÍNH"}</span>
                </div>
                <div class="entity-mini-pk">PK: ${t.pk.join(", ")}</div>
                <div class="entity-mini-desc">${t.summary}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    </div>
  `}function d0(){return`
    <div class="slide-standard">
      <div class="slide-header">
        <span class="section-tag">Chương 1 · Mục 1.4</span>
        <h2>Chuyển <span class="text-gold">6 Quy Định Nghiệp Vụ</span> Thành Ràng Buộc SQL Server</h2>
      </div>

      <div class="rules-grid">
        ${n0.map(i=>`
          <div class="rule-card glass-card">
            <div class="rule-head">
              <span class="rule-num">${i.id}</span>
              <span class="pill pill-gold">${i.tag}</span>
            </div>
            <div class="rule-text">${i.rule}</div>
            <div class="rule-sql">
              <span class="arrow-sql">↳ SQL</span>
              <span>${i.sql}</span>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `}function f0(i){const t=i.selectedTable||"DOUONG",e=os.find(n=>n.name===t)||os[1];return`
    <div class="slide-schema-overlay">
      <div class="schema-panel glass-card">
        <div class="schema-panel-head">
          <div>
            <span class="section-tag">Chương 2 · ERD &amp; Mô hình 3D</span>
            <h2 class="compact-h2">Kiến Trúc <span class="text-gold">8 Bảng 3D</span></h2>
          </div>
          <span class="pill ${e.type==="junction"?"pill-cyan":"pill-gold"}">
            ${e.type==="junction"?"Liên kết N:M":"Thực thể chính"}
          </span>
        </div>

        <div class="table-chips">
          ${os.map(n=>`
            <button class="chip-btn ${n.name===t?"active":""}" data-select-table="${n.name}">
              ${n.name}
            </button>
          `).join("")}
        </div>

        <div class="inspector-box">
          <div class="inspector-title">
            <span class="mono">${e.name}</span>
            <span class="muted">· ${e.label} (${e.rowCount} dòng mẫu)</span>
          </div>
          <p class="inspector-desc">${e.summary}</p>
          <div class="col-list">
            ${e.columns.map(n=>`
              <div class="col-row">
                <span class="col-name mono">${n.name}</span>
                <span class="col-type mono">${n.type}</span>
                ${n.key?`<span class="key-badge key-${n.key.includes("PK")?"pk":n.key.includes("FK")?"fk":"ck"}">${n.key}</span>`:"<span></span>"}
                <span class="col-note">${n.note}</span>
              </div>
            `).join("")}
          </div>
          <div class="constraints-bar">
            ${e.constraints.map(n=>`<span class="mini-tag">${n}</span>`).join("")}
          </div>
        </div>

        <div class="schema-actions">
          <button class="btn btn-primary btn-sm" data-lightbox="./assets/images/erd.png" data-caption="Hình 1. Sơ đồ Thực thể - Mối quan hệ (ERD) chuẩn Crow's Foot">
            Xem ảnh ERD gốc
          </button>
          <button class="btn btn-glass btn-sm" data-lightbox="./assets/images/relational-model.png" data-caption="Hình 3. Mô hình quan hệ 8 bảng trên Microsoft SQL Server">
            Mô hình quan hệ
          </button>
          <button class="btn btn-glass btn-sm" data-action="toggle-3d">
            Xem 3D toàn màn hình
          </button>
        </div>
      </div>

      <div class="floating-3d-tip">
        <span>Kéo chuột xoay · Cuộn thu phóng · Nhấn khối bảng xem cột · Nhấp đúp đặt lại góc 3D</span>
      </div>
    </div>
  `}function p0(i){const t=i.eerMode||"eer",e=i.eerTab||"detail",n=i.selectedEerNode||"NHANVIEN",a={eer:{badge:"Toàn phần · Rời nhau (d)",tone:"pill-gold",text:"Mọi nhân viên kế thừa thuộc tính chung (MaNV, HoTen) và thuộc đúng một trong hai nhóm chuyên biệt: NV_PHACHE hoặc NV_PHUCVU."},pp1:{badge:"Phương pháp 1 · Đã chọn",tone:"pill-ok",text:"Gộp về 1 bảng NHANVIEN kèm cột LoaiNV và ràng buộc CHECK. Truy vấn không cần JOIN và kiểm soát tuyệt đối tính toàn phần & rời nhau."},pp2:{badge:"Phương pháp 2 · 3 bảng",tone:"pill-warn",text:"Tách thành 3 bảng chung khóa chính MaNV. Không phát sinh NULL nhưng phải JOIN khi tra cứu và cần thêm Trigger để đảm bảo rời nhau."}}[t],r=n==="NV_PHACHE"?ie.NHANVIEN.filter(l=>l.LoaiNV==="Pha chế"):n==="NV_PHUCVU"?ie.NHANVIEN.filter(l=>l.LoaiNV==="Phục vụ"):ie.NHANVIEN,o=`
    <div class="eer-mode-note">
      <div class="eer-note-head">
        <span class="pill ${a.tone}">${a.badge}</span>
      </div>
      <p>${a.text}</p>
    </div>

    ${t!=="pp1"?`<div class="table-chips">
            ${[{id:"NHANVIEN",label:"NHANVIEN (Cha · 6)"},{id:"NV_PHACHE",label:"NV_PHACHE (3)"},{id:"NV_PHUCVU",label:"NV_PHUCVU (3)"}].map(l=>`<button class="chip-btn ${n===l.id?"active":""}" data-select-eer="${l.id}">${l.label}</button>`).join("")}
          </div>`:""}

    <div class="eer-staff-box">
      <div class="sub-section-title">
        ${t==="pp1"?"Dữ liệu thực tế trong bảng NHANVIEN hợp nhất (6 nhân viên)":n==="NV_PHACHE"?"Nhân viên Pha chế — Thuộc tính riêng: ChungChi":n==="NV_PHUCVU"?"Nhân viên Phục vụ — Thuộc tính riêng: KhuVucPhuTrach":"Toàn bộ nhân viên — Thuộc tính chung: MaNV, HoTen"}
      </div>
      <div class="table-wrap">
        <table class="data-table eer-mini-table">
          <thead>
            <tr>
              <th>Mã</th>
              <th>Họ tên</th>
              <th>${n==="NV_PHACHE"?"Chứng chỉ":n==="NV_PHUCVU"?"Khu vực phụ trách":"Chuyên biệt"}</th>
            </tr>
          </thead>
          <tbody>
            ${r.map(l=>`
              <tr>
                <td><span class="code-chip">${l.MaNV}</span></td>
                <td class="bold">${l.HoTen}</td>
                <td>${l.LoaiNV==="Pha chế"?`<span class="pill pill-gold">${l.ChungChi}</span>`:`<span class="pill pill-cyan">${l.KhuVucPhuTrach}</span>`}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,c=`
    <div class="table-wrap">
      <table class="data-table compare-table eer-compare-compact">
        <thead>
          <tr>
            <th style="width:24%">Tiêu chí</th>
            <th style="width:38%">PP1 (Đã chọn)</th>
            <th style="width:38%">PP2 (3 bảng)</th>
          </tr>
        </thead>
        <tbody>
          ${i0.map(l=>`
            <tr>
              <td class="bold">${l.criteria}</td>
              <td class="${l.winner===1?"cell-highlight":""}">${l.pp1}</td>
              <td class="${l.winner===2?"cell-highlight":""}">${l.pp2}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;return`
    <div class="slide-schema-overlay">
      <div class="eer-panel glass-card">
        <div class="schema-panel-head">
          <div>
            <span class="section-tag">Chương 2 · Mục 2.2 · Nâng cao</span>
            <h2 class="compact-h2">Mô Hình <span class="text-gold">EER 3D</span> &amp; Ánh Xạ</h2>
          </div>
          <span class="pill ${a.tone}">${t==="eer"?"EER":t==="pp1"?"PP1":"PP2"}</span>
        </div>

        <div class="eer-mode-bar">
          <button class="eer-mode-btn ${t==="eer"?"active":""}" data-eer-mode="eer">Mô hình EER</button>
          <button class="eer-mode-btn ${t==="pp1"?"active":""}" data-eer-mode="pp1">PP1 (1 bảng)</button>
          <button class="eer-mode-btn ${t==="pp2"?"active":""}" data-eer-mode="pp2">PP2 (3 bảng)</button>
        </div>

        <div class="eer-subtabs">
          <button class="pill-tab ${e==="detail"?"active":""}" data-eer-tab="detail">Chi tiết &amp; Nhân sự mẫu</button>
          <button class="pill-tab ${e==="compare"?"active":""}" data-eer-tab="compare">Bảng so sánh PP1 vs PP2</button>
        </div>

        <div class="eer-panel-body">
          ${e==="detail"?o:c}
        </div>

        <div class="schema-actions">
          <button class="btn btn-primary btn-sm" data-lightbox="./assets/images/eer.png" data-caption="Hình 2. Sơ đồ EER chuyên biệt hóa NHANVIEN (Toàn phần & Rời nhau)">
            Xem sơ đồ EER gốc
          </button>
          <button class="btn btn-glass btn-sm" data-action="toggle-3d">
            Xem 3D toàn màn hình
          </button>
        </div>
      </div>

      <div class="floating-3d-tip">
        <span>Kéo chuột xoay &amp; cuộn thu phóng mô hình EER 3D trực tiếp · Nhấp đúp đặt lại góc nhìn</span>
      </div>
    </div>
  `}function m0(i){const t=i.nfIndex??0,e=Kc[t];return`
    <div class="slide-standard">
      <div class="slide-header">
        <span class="section-tag">Chương 2 · Mục 2.4</span>
        <h2>Chứng Minh Chuẩn <span class="text-gold">3NF</span> &amp; Phi Chuẩn Hóa Có Chủ Đích</h2>
      </div>

      <div class="grid-2-eq">
        <div class="glass-card">
          <div class="tab-bar">
            ${Kc.map((n,s)=>`
              <button class="tab-btn ${s===t?"active":""}" data-nf-tab="${s}">
                ${n.table} <span class="badge-ok">3NF</span>
              </button>
            `).join("")}
          </div>

          <div class="nf-schema-box">
            <div class="mono bold gold-text">${e.schema}</div>
            <div class="muted small">${e.keys}</div>
            <div class="fd-list">
              ${e.fds.map(n=>`<span class="fd-pill mono">${n}</span>`).join("")}
            </div>
          </div>

          <div class="nf-steps">
            ${e.steps.map(n=>`
              <div class="nf-step">
                <span class="nf-badge">${n.nf}</span>
                <span>${n.text}</span>
              </div>
            `).join("")}
          </div>

          <div class="mini-note">
            5 bảng còn lại (<code class="inline-code">DANHMUC, NGUYENLIEU, BAN, NHANVIEN, HOADON</code>) đều có khóa chính đơn &amp; không có phụ thuộc bắc cầu ⇒ <strong>Toàn bộ 8/8 bảng đạt 3NF</strong>.
          </div>
        </div>

        <div class="glass-card denorm-card">
          <div class="card-title">Hai điểm Phi chuẩn hóa có chủ đích (Bài 6)</div>
          <div class="denorm-item">
            <div class="denorm-head">
              <span class="mono bold text-gold">1. NGUYENLIEU.LuongTon</span>
              <span class="pill pill-ok">Cột dẫn xuất lưu trực tiếp</span>
            </div>
            <p>
              Về lý thuyết có thể tính từ tổng nhập trừ tổng xuất theo hóa đơn, nhưng nhóm lưu trực tiếp và cập nhật tự động qua <strong>Trigger</strong> để:
            </p>
            <ul class="bullet-compact">
              <li>Tra cứu tồn kho tức thời không cần quét lại toàn bộ lịch sử bán.</li>
              <li>Cài đặt được ràng buộc <code class="inline-code">CHECK (LuongTon >= 0)</code> chặn bán ngay khi thiếu hàng.</li>
            </ul>
          </div>

          <div class="denorm-item">
            <div class="denorm-head">
              <span class="mono bold text-cyan">2. CT_HOADON.DonGia</span>
              <span class="pill pill-cyan">Lưu giá bán lịch sử</span>
            </div>
            <p>
              Tách biệt với giá niêm yết hiện tại <code class="inline-code">DOUONG.GiaBan</code> để bảo toàn doanh thu lịch sử khi thực đơn đổi giá.
            </p>
            <div class="price-proof">
              <span>Ví dụ thực tế trong dữ liệu mẫu (<code class="inline-code">DU02 - Cà phê sữa đá</code>):</span>
              <div class="price-timeline">
                <span class="pill pill-warn">Tháng 09/2026: 33.000 đ</span>
                <span>→</span>
                <span class="pill pill-ok">Từ Tháng 10/2026: 35.000 đ</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `}function g0(i){const t=i.dataTab||"VIEW",e=[{name:"DANHMUC",count:4,note:"Có danh mục Trà"},{name:"DOUONG",count:14,note:"2 món chưa bán"},{name:"NGUYENLIEU",count:12,note:"1 Hết · 2 Sắp hết"},{name:"CONGTHUC",count:39,note:"Đủ 14 món"},{name:"BAN",count:8,note:"3 khu vực"},{name:"NHANVIEN",count:6,note:"NV06 chưa lập HĐ"},{name:"HOADON",count:28,note:"4 tháng (09–12/26)"},{name:"CT_HOADON",count:61,note:"HD28 chưa có món"}];let n="";if(t==="VIEW")n=`
      <div class="view-code-mini">
        <pre class="sql-pre"><code>${zi(`CREATE VIEW v_TongTienHoaDon AS
SELECT hd.MaHD, hd.MaBan, b.KhuVuc, nv.HoTen AS TenNhanVien, hd.ThoiGian, hd.TrangThai,
       ISNULL(SUM(ct.SoLuong * ct.DonGia), 0) AS TongTien
FROM HOADON hd JOIN BAN b ON hd.MaBan = b.MaBan JOIN NHANVIEN nv ON hd.MaNV = nv.MaNV
LEFT JOIN CT_HOADON ct ON hd.MaHD = ct.MaHD
GROUP BY hd.MaHD, hd.MaBan, b.KhuVuc, nv.HoTen, hd.ThoiGian, hd.TrangThai;`)}</code></pre>
      </div>
      ${ki(["Mã HĐ","Bàn","Khu vực","Nhân viên","Trạng thái","Tổng tiền"],["MaHD","MaBan","KhuVuc","TenNhanVien","TrangThai","TongTien"],h0,["TongTien"],28)}
    `;else{const s=ie[t]||[],a=s.length?Object.keys(s[0]):[],r=a.filter(o=>["GiaBan","DonGia"].includes(o));n=ki(a,a,s,r,40)}return`
    <div class="slide-standard">
      <div class="slide-header flex-between">
        <div>
          <span class="section-tag">Chương 3 · CSDL &amp; View · Lê Ngân Hà</span>
          <h2>Dữ Liệu Mẫu (<span class="text-gold">172 Bản Ghi</span>) &amp; View <span class="mono text-cyan">v_TongTienHoaDon</span></h2>
        </div>
        <button class="btn btn-primary btn-sm" data-lightbox="./assets/images/ssms-view.png" data-caption="Hình 4. Kết quả truy vấn View v_TongTienHoaDon (28 hóa đơn trên SSMS)">
          Ảnh SSMS View
        </button>
      </div>

      <div class="kpi-strip-8">
        ${e.map(s=>`
          <button class="kpi-mini ${t===s.name?"active":""}" data-data-tab="${s.name}">
            <div class="kpi-num">${s.count}</div>
            <div class="kpi-name mono">${s.name}</div>
            <div class="kpi-note">${s.note}</div>
          </button>
        `).join("")}
      </div>

      <div class="glass-card data-explorer-card">
        <div class="explorer-toolbar">
          <div class="explorer-tabs">
            <button class="pill-tab ${t==="VIEW"?"active":""}" data-data-tab="VIEW">
              View v_TongTienHoaDon (28 HĐ · gồm HD28 = 0 đ)
            </button>
            <span class="muted small">Hoặc bấm vào 8 thẻ bảng phía trên để soi dữ liệu thật từ file .sql</span>
          </div>
          <span class="pill pill-ok">Nhập đủ mẫu trước khi tạo Trigger</span>
        </div>
        ${n}
      </div>
    </div>
  `}function tl(i,t,e,n,s){const a=ga.slice(i,t),r=ga[e]||a[0];let o="";if(r.num===4){const c=Math.max(...r.rows.map(l=>l.DoanhThu));o=`
      <div class="mini-chart-bar">
        ${r.rows.map(l=>`
          <div class="mbar-row">
            <span class="mono">T${String(l.Thang).padStart(2,"0")}/${l.Nam} (${l.SoHoaDon} HĐ)</span>
            <div class="mbar-track"><div class="mbar-fill" style="width:${Math.round(l.DoanhThu/c*100)}%"></div></div>
            <span class="num-gold">${to(l.DoanhThu)}</span>
          </div>
        `).join("")}
        <div class="mbar-total">Tổng doanh thu 4 tháng (25 HĐ Đã thanh toán): <strong>7.313.000 đ</strong></div>
      </div>
    `}else if(r.num===8){const c=Math.max(...r.rows.map(l=>l.DoanhThu),1);o=`
      <div class="mini-chart-bar">
        ${r.rows.map(l=>`
          <div class="mbar-row">
            <span class="small">${l.MaNV} · ${l.HoTen}</span>
            <div class="mbar-track"><div class="mbar-fill ${l.DoanhThu===0?"is-zero":"is-cyan"}" style="width:${Math.max(2,Math.round(l.DoanhThu/c*100))}%"></div></div>
            <span class="${l.DoanhThu===0?"muted":"num-gold"}">${to(l.DoanhThu)}</span>
          </div>
        `).join("")}
      </div>
    `}return`
    <div class="slide-standard">
      <div class="slide-header flex-between">
        <div>
          <span class="section-tag">${n}</span>
          <h2>${s}</h2>
        </div>
        <button class="btn btn-primary btn-sm" data-lightbox="${r.ssmsImg}" data-caption="Ảnh chụp kết quả thực thi trên Microsoft SQL Server (SSMS) — ${r.title}">
          Xem ảnh SSMS Câu ${r.num}
        </button>
      </div>

      <div class="query-tabs">
        ${a.map(c=>`
          <button class="q-tab ${c.num===r.num?"active":""}" data-select-query="${c.num-1}">
            <span class="q-num">Câu ${c.num}</span>
            <span class="q-short">${c.shortTitle}</span>
          </button>
        `).join("")}
      </div>

      <div class="grid-sql-studio">
        <div class="glass-card sql-code-panel">
          <div class="sql-panel-head">
            <span class="bold">${r.title}</span>
            <span class="pill pill-gold">${r.badge}</span>
          </div>
          <pre class="sql-pre"><code>${zi(r.sql)}</code></pre>
          <div class="sql-explain">
            <span class="explain-label">Giải thích:</span> ${r.explain}
          </div>
          ${o}
        </div>

        <div class="glass-card sql-result-panel">
          <div class="sql-panel-head">
            <span class="bold">Kết quả chạy trực tiếp (${r.rows.length} dòng)</span>
            <span class="pill pill-ok">Khớp 100% SSMS</span>
          </div>
          ${ki(r.headers,r.columns,r.rows,r.moneyCols,30)}
          ${r.rows.length<=6?`<div class="query-insight-foot">
                   <span>Tính trực tiếp từ <strong>172 bản ghi mẫu</strong> (<code class="inline-code">De12_QuanLyQuanCaPhe.sql</code>)</span>
                   <button class="chip-btn" data-lightbox="${r.ssmsImg}" data-caption="Ảnh đối chiếu SSMS — ${r.title}">Đối chiếu ảnh SSMS</button>
                 </div>`:""}
        </div>
      </div>
    </div>
  `}function _0(i){const t=i.triggerState||{nl01:2500,nl02:3e3,nl06:70,hd27Items:[{MaDU:"DU01",TenDU:"Cà phê đen đá",SoLuong:2,DonGia:29e3}],log:"Sẵn sàng kiểm thử Trigger AFTER INSERT trên bảng CT_HOADON (Hóa đơn HD27).",tone:"neutral"},e=[{id:"NL01",name:"Cà phê rang xay",val:t.nl01,init:2500,min:500,unit:"g"},{id:"NL02",name:"Sữa đặc có đường",val:t.nl02,init:3e3,min:600,unit:"ml"},{id:"NL06",name:"Siro đào (Sắp hết!)",val:t.nl06,init:70,min:200,unit:"ml"}];return`
    <div class="slide-standard">
      <div class="slide-header flex-between">
        <div>
          <span class="section-tag">Chương 4 · Mục 4.1 · Nguyễn Thế Anh</span>
          <h2>Trigger Tự Động Trừ Kho <span class="mono text-gold">trg_CT_HOADON_TruNguyenLieu</span></h2>
        </div>
        <div class="btn-group">
          <button class="btn btn-glass btn-sm" data-lightbox="./assets/images/ssms-trigger-ok.png" data-caption="Hình 15. Kiểm thử Trigger trường hợp 1 (đủ nguyên liệu)">SSMS Case 1</button>
          <button class="btn btn-glass btn-sm" data-lightbox="./assets/images/ssms-trigger-err.png" data-caption="Hình 16. Kiểm thử Trigger trường hợp 2 (thiếu Siro đào — lỗi Msg 547)">SSMS Case 2</button>
        </div>
      </div>

      <div class="grid-2-asym">
        <div class="glass-card">
          <div class="card-title">Mã Trigger &amp; Bảng điều khiển kiểm thử trên HD27</div>
          <pre class="sql-pre compact-pre"><code>${zi(`CREATE TRIGGER trg_CT_HOADON_TruNguyenLieu
ON CT_HOADON AFTER INSERT AS
BEGIN
  SET NOCOUNT ON;
  UPDATE nl SET nl.LuongTon = nl.LuongTon - t.TongCanTru
  FROM NGUYENLIEU nl
  JOIN (
    SELECT ct.MaNL, SUM(i.SoLuong * ct.DinhLuong) AS TongCanTru
    FROM inserted i JOIN CONGTHUC ct ON i.MaDU = ct.MaDU
    GROUP BY ct.MaNL
  ) t ON nl.MaNL = t.MaNL;
END;`)}</code></pre>

          <div class="sim-controls-row">
            <button class="btn btn-emerald" data-trigger-sim="case1">
              Case 1: +2 ly DU02 (Đủ kho)
            </button>
            <button class="btn btn-crimson" data-trigger-sim="case2">
              Case 2: +3 ly DU05 (Thiếu Siro)
            </button>
            <button class="btn btn-glass btn-reset-auto" data-trigger-sim="reset">Đặt lại</button>
          </div>

          <div class="formula-strip">
            <div><strong class="text-emerald">Case 1:</strong> 2 ly DU02 → trừ 50g NL01 và 60ml NL02 (Hợp lệ)</div>
            <div><strong class="text-crimson">Case 2:</strong> 3 ly DU05 → cần 90ml NL06 &gt; 70ml tồn (Chặn bởi CHECK)</div>
          </div>

          <div class="sim-console tone-${t.tone}">
            <div class="console-tag">${t.tone==="error"?"SQL SERVER ERROR — MSG 547":t.tone==="ok"?"TRIGGER EXECUTED SUCCESSFULLY":"LIVE SIMULATOR READY"}</div>
            <div>${t.log}</div>
          </div>
        </div>

        <div class="glass-card">
          <div class="card-title">Biến động kho NGUYENLIEU &amp; bảng CT_HOADON (HD27)</div>
          <div class="stock-gauges">
            ${e.map(n=>{const s=Math.min(100,Math.round(n.val/Math.max(n.init,n.min*2)*100)),a=n.val-n.init,r=n.val<n.min;return`
                  <div class="gauge-item ${r?"is-low":""}">
                    <div class="gauge-top">
                      <span><span class="code-chip">${n.id}</span> <strong>${n.name}</strong></span>
                      <span class="mono bold ${a<0?"text-emerald":""}">
                        ${cs(n.val)} ${n.unit}
                        ${a<0?`<small class="diff-badge">(${a}${n.unit})</small>`:""}
                      </span>
                    </div>
                    <div class="gauge-track">
                      <div class="gauge-fill ${r?"fill-warn":"fill-ok"}" style="width:${s}%"></div>
                    </div>
                    <div class="gauge-meta">Mức tối thiểu: ${n.min} ${n.unit} · CHECK (LuongTon >= 0)</div>
                  </div>
                `}).join("")}
          </div>

          <div class="sub-section-title">Các dòng hiện có trong CT_HOADON (MaHD = 'HD27')</div>
          ${ki(["Mã ĐU","Tên đồ uống","SL","Đơn giá"],["MaDU","TenDU","SoLuong","DonGia"],t.hd27Items,["DonGia"])}
        </div>
      </div>
    </div>
  `}function v0(i){const t=i.spMonth||11,e=c0(t,2026),n=i.spPayCase||"HD26",s=l0[n];return`
    <div class="slide-standard">
      <div class="slide-header flex-between">
        <div>
          <span class="section-tag">Chương 4 · Mục 4.2 · Nguyễn Thế Anh</span>
          <h2>Hai Thủ Tục <span class="mono text-gold">sp_DoUongBanChay</span> &amp; <span class="mono text-cyan">sp_ThanhToan</span></h2>
        </div>
        <div class="btn-group">
          <button class="btn btn-glass btn-sm" data-lightbox="./assets/images/ssms-sp-banchay.png" data-caption="Hình 17. Kết quả sp_DoUongBanChay(11, 2026) trên SSMS">SSMS Bán chạy</button>
          <button class="btn btn-glass btn-sm" data-lightbox="./assets/images/ssms-sp-thanhtoan.png" data-caption="Hình 18. Kết quả sp_ThanhToan với HD26, HD28 và HD01">SSMS Thanh toán</button>
        </div>
      </div>

      <div class="grid-2-eq">
        <div class="glass-card">
          <div class="sql-panel-head">
            <span class="mono bold text-gold sp-head-cmd">EXEC sp_DoUongBanChay(${t}, 2026)</span>
            <div class="month-pills">
              ${[9,10,11,12].map(a=>`<button class="chip-btn ${a===t?"active":""}" data-sp-month="${a}">T${a}</button>`).join("")}
            </div>
          </div>
          <p class="muted small" style="margin-bottom:8px">Trả về <strong>${e.length} đồ uống</strong> đã bán trong tháng ${t}/2026 (sắp xếp giảm dần theo số ly &amp; doanh thu).</p>
          ${ki(["Mã ĐU","Tên đồ uống","Số ly","Doanh thu"],["MaDU","TenDU","TongSoLy","DoanhThu"],e,["DoanhThu"],15)}
        </div>

        <div class="glass-card">
          <div class="card-title">sp_ThanhToan(@MaHD) — 1 lệnh UPDATE duy nhất</div>
          <pre class="sql-pre compact-pre"><code>${zi(`CREATE PROCEDURE sp_ThanhToan @MaHD VARCHAR(10) AS
BEGIN
  UPDATE HOADON SET TrangThai = N'Đã thanh toán'
  WHERE MaHD = @MaHD
    AND TrangThai = N'Đang phục vụ'
    AND EXISTS (
      SELECT 1 FROM CT_HOADON
      WHERE CT_HOADON.MaHD = HOADON.MaHD
    );
END;`)}</code></pre>

          <div class="sim-controls-grid-3">
            ${[{id:"HD26",sub:"Hợp lệ · 2 món"},{id:"HD28",sub:"Chưa có món"},{id:"HD01",sub:"Đã thanh toán"}].map(a=>`
              <button class="chip-btn sp-pay-btn ${n===a.id?"active":""}" data-sp-pay="${a.id}">
                <span>EXEC '${a.id}'</span>
                <span class="sp-pay-sub">${a.sub}</span>
              </button>
            `).join("")}
          </div>

          <div class="pay-result-card tone-${s.resultTone==="success"?"ok":"warn"}">
            <div class="pay-result-top">
              <span class="mono bold">${s.maHD} · Bàn ${s.maBan} · ${s.itemCount} dòng chi tiết</span>
              <span class="pill ${s.affected===1?"pill-ok":"pill-warn"}">(${s.affected} row${s.affected===1?"":"s"} affected)</span>
            </div>
            <div class="pay-transition">
              ${eo(s.beforeStatus)} <span class="arrow-lg">→</span> ${eo(s.afterStatus)}
            </div>
            <p class="small">${s.reason}</p>
          </div>
        </div>
      </div>
    </div>
  `}function M0(i){const t=i.acidMode||"idle",e={NL01:2450,NL02:2940,NL03:4500,NL04:2e3},n={NL01:-65,NL02:-35,NL03:-80,NL04:-30},s=t==="begin"||t==="commit",a={NL01:e.NL01+(s?n.NL01:0),NL02:e.NL02+(s?n.NL02:0),NL03:e.NL03+(s?n.NL03:0),NL04:e.NL04+(s?n.NL04:0)},o={idle:{badge:"TRẠNG THÁI BAN ĐẦU",tone:"neutral",hd29:"Chưa tồn tại trong HOADON",desc:"Bấm lần lượt các bước bên trái để mô phỏng giao dịch thêm hóa đơn HD29 (Bàn B05, NV04) gồm 2 ly DU01 + 1 ly DU03."},begin:{badge:"BÊN TRONG BEGIN TRANSACTION (CHƯA CHỐT)",tone:"warn",hd29:"HD29 xuất hiện TẠM THỜI (chờ quyết định)",desc:"SQL Server đã thêm tạm HD29, 2 dòng CT_HOADON và Trigger đã trừ tạm 4 nguyên liệu (NL01: 2.385, NL02: 2.905, NL03: 4.420, NL04: 1.970)."},rollback:{badge:"LẦN 1 · ROLLBACK — ATOMICITY (NGUYÊN TỐ)",tone:"error",hd29:"HD29 đã biến mất hoàn toàn!",desc:"Toàn bộ thay đổi trên HOADON, CT_HOADON và cả tồn kho Trigger vừa trừ đều hoàn tác đồng thời về nguyên trạng (2.450 / 2.940 / 4.500 / 2.000)."},commit:{badge:"LẦN 2 · COMMIT — DURABILITY (BỀN VỮNG)",tone:"ok",hd29:"HD29 đã ghi bền vững xuống đĩa!",desc:"HD29, 2 dòng chi tiết và tồn kho mới (2.385 / 2.905 / 4.420 / 1.970) được ghi chính thức vào nhật ký giao dịch & tệp CSDL trên đĩa."}}[t];return`
    <div class="slide-standard">
      <div class="slide-header flex-between">
        <div>
          <span class="section-tag">Chương 4 · Mục 4.3 · Nguyễn Thế Anh</span>
          <h2>Minh Họa Giao Dịch <span class="text-gold">ACID</span>: <span class="text-crimson">ROLLBACK</span> vs <span class="text-emerald">COMMIT</span></h2>
        </div>
        <div class="btn-group">
          <button class="btn btn-glass btn-sm" data-lightbox="./assets/images/ssms-acid-rollback.png" data-caption="Hình 19. Giao dịch Lần 1 (ROLLBACK): HD29 không còn và tồn kho trở về như cũ">SSMS Rollback</button>
          <button class="btn btn-glass btn-sm" data-lightbox="./assets/images/ssms-acid-commit.png" data-caption="Hình 20. Giao dịch Lần 2 (COMMIT): HD29 và tồn kho mới lưu bền vững">SSMS Commit</button>
        </div>
      </div>

      <div class="grid-2-asym">
        <div class="glass-card">
          <div class="card-title">Kịch bản thêm HD29 (2 ly DU01 + 1 ly DU03)</div>
          <pre class="sql-pre compact-pre"><code>${zi(`BEGIN TRANSACTION;
  INSERT INTO HOADON VALUES ('HD29', 'B05', 'NV04',
    '2026-12-18T15:00:00', N'Đang phục vụ');
  INSERT INTO CT_HOADON VALUES ('HD29', 'DU01', 2, 29000);
  INSERT INTO CT_HOADON VALUES ('HD29', 'DU03', 1, 42000);
-- Lần 1: ROLLBACK TRANSACTION;  (Nguyên tố - Atomicity)
-- Lần 2: COMMIT TRANSACTION;    (Bền vững - Durability)`)}</code></pre>

          <div class="sim-controls-row">
            <button class="btn ${t==="begin"?"btn-primary":"btn-glass"}" data-acid-step="begin">1. BEGIN + INSERT</button>
            <button class="btn btn-crimson" data-acid-step="rollback">2. ROLLBACK (Atomicity)</button>
            <button class="btn btn-emerald" data-acid-step="commit">3. COMMIT (Durability)</button>
          </div>

          <div class="acid-flow-track">
            <div class="acid-step-node ${t==="idle"?"active":"done"}">
              <span class="mono">0</span>
              <span>Khởi tạo</span>
            </div>
            <span class="flow-line"></span>
            <div class="acid-step-node ${t==="begin"?"active":t==="rollback"||t==="commit"?"done":""}">
              <span class="mono">1</span>
              <span>BEGIN + Trigger</span>
            </div>
            <span class="flow-line"></span>
            <div class="acid-step-node ${t==="rollback"?"active is-err":t==="commit"?"active is-ok":""}">
              <span class="mono">2</span>
              <span>${t==="rollback"?"ROLLBACK":t==="commit"?"COMMIT":"Chốt / Hủy"}</span>
            </div>
          </div>

          <div class="acid-summary-grid">
            <div class="acid-sum-row ${t==="rollback"?"is-active-err":""}">
              <span class="pill pill-err">Lần 1 · ROLLBACK</span>
              <span>Hủy đồng thời HD29, chi tiết và hoàn trả 4 nguyên liệu về nguyên trạng.</span>
            </div>
            <div class="acid-sum-row ${t==="commit"?"is-active-ok":""}">
              <span class="pill pill-ok">Lần 2 · COMMIT</span>
              <span>Ghi bền vững HD29 cùng tồn kho mới (2.385 / 2.905 / 4.420 / 1.970).</span>
            </div>
          </div>

          <div class="sim-console tone-${o.tone}">
            <div class="console-tag">${o.badge}</div>
            <div>${o.desc}</div>
          </div>
        </div>

        <div class="glass-card">
          <div class="card-title">Trạng thái trực tiếp HD29 &amp; 4 Nguyên liệu liên quan</div>
          <div class="hd29-banner tone-${o.tone}">
            <span class="mono bold">HOADON ('HD29')</span>
            <span>${o.hd29}</span>
          </div>

          <div class="acid-stock-grid">
            ${[{id:"NL01",name:"Cà phê rang xay",unit:"g"},{id:"NL02",name:"Sữa đặc",unit:"ml"},{id:"NL03",name:"Sữa tươi",unit:"ml"},{id:"NL04",name:"Đường nước",unit:"ml"}].map(c=>`
              <div class="acid-metric ${s?"is-changed":""}">
                <div class="acid-metric-head">
                  <span class="code-chip">${c.id}</span>
                  <span class="small muted">${c.name}</span>
                </div>
                <div class="acid-val mono">
                  ${cs(a[c.id])} <small>${c.unit}</small>
                </div>
                <div class="acid-diff">
                  ${s?`<span class="text-gold">${n[c.id]} ${c.unit} (từ ${cs(e[c.id])})</span>`:`<span class="muted">Nguyên trạng: ${cs(e[c.id])} ${c.unit}</span>`}
                </div>
              </div>
            `).join("")}
          </div>

          <div class="acid-pillars">
            <div class="acid-pill-box">
              <strong class="text-crimson">A — Atomicity (Nguyên tố)</strong>
              <span>Hoặc tất cả các lệnh + Trigger cùng thành công, hoặc cùng hoàn tác toàn bộ khi ROLLBACK.</span>
            </div>
            <div class="acid-pill-box">
              <strong class="text-emerald">D — Durability (Bền vững)</strong>
              <span>Sau COMMIT, dữ liệu được ghi vào đĩa và giữ nguyên ngay cả khi khởi động lại SQL Server.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `}function x0(i){const t=i.raIndex??0,e=s0[t];return`
    <div class="slide-standard">
      <div class="slide-header">
        <span class="section-tag">Chương 4 · Mục 4.4 · Nâng cao · Nguyễn Cao Minh</span>
        <h2>Biểu Thức <span class="text-gold">Đại Số Quan Hệ</span> Tương Đương</h2>
      </div>

      <div class="tab-bar center-tabs">
        ${[{label:"Câu 1 · Thực đơn (14 đồ uống)"},{label:"Câu 2 · Công thức món DU05"},{label:"Câu 6 · Đồ uống chưa bán"}].map((n,s)=>`
          <button class="tab-btn ${s===t?"active":""}" data-ra-tab="${s}">
            ${n.label}
          </button>
        `).join("")}
      </div>

      <div class="glass-card ra-hero-formula">
        <div class="ra-expr">${e.exprHtml}</div>
        ${e.altHtml?`<div class="ra-alt">${e.altHtml}</div>`:""}
      </div>

      <div class="grid-2-eq">
        <div class="glass-card">
          <div class="card-title">Phân tích từng bước thực hiện</div>
          <div class="ra-steps">
            ${e.steps.map((n,s)=>`
              <div class="ra-step">
                <span class="step-num">B${s+1}</span>
                <div>
                  <div class="bold text-gold">${n.op}</div>
                  <div class="muted">${n.desc}</div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="glass-card">
          <div class="card-title">Câu lệnh SQL &amp; Kết quả mẫu tương đương (${e.query})</div>
          <pre class="sql-pre compact-pre"><code>${zi(e.sql)}</code></pre>
          ${(()=>{const n=ga[t===0?0:t===1?1:5];return ki(n.headers,n.columns,n.rows,n.moneyCols,5)})()}
          <div class="mini-note">
            Chuẩn phép toán Bài 3: Chọn (<strong class="text-gold">σ</strong>), Chiếu (<strong class="text-gold">π</strong>), Kết (<strong class="text-gold">⋈</strong>), Trừ tập hợp (<strong class="text-gold">−</strong>) và Kết ngoài trái (<strong class="text-gold">⟕</strong>).
          </div>
        </div>
      </div>
    </div>
  `}function T0(){return`
    <div class="slide-standard">
      <div class="slide-header">
        <span class="section-tag">Tổng kết · Nhóm 4 · Lớp TA3801</span>
        <h2>Kết Luận, <span class="text-gold">Hạn Chế</span> &amp; Hướng Phát Triển</h2>
      </div>

      <div class="grid-3-outro">
        <div class="glass-card outro-card accent-ok">
          <div class="card-title">Kết quả đạt được</div>
          <ul class="bullet-compact">
            <li>Hoàn chỉnh từ phân tích nghiệp vụ, ERD, EER (Toàn phần &amp; Rời nhau) đến 8 bảng chuẩn <strong>3NF</strong>.</li>
            <li>Tệp <code class="inline-code">De12_QuanLyQuanCaPhe.sql</code> chạy liền mạch trên CSDL trống với <strong>172 bản ghi mẫu</strong>.</li>
            <li>View, 10 truy vấn, Trigger trừ kho, 2 Stored Procedure và kiểm thử <strong>ACID</strong> khớp hoàn toàn 100%.</li>
          </ul>
          <div class="outro-foot">
            <span class="pill pill-ok">8 bảng 3NF</span>
            <span class="pill pill-gold">7.313.000 đ doanh thu</span>
          </div>
        </div>

        <div class="glass-card outro-card accent-warn">
          <div class="card-title">Hạn chế hiện tại</div>
          <ul class="bullet-compact">
            <li>Mới theo dõi chiều xuất nguyên liệu khi bán, chưa có bảng quản lý phiếu nhập kho &amp; nhà cung cấp.</li>
            <li>Trigger trên <code class="inline-code">CT_HOADON</code> mới xử lý <code class="inline-code">INSERT</code>, chưa hoàn trả kho khi <code class="inline-code">UPDATE</code> hay <code class="inline-code">DELETE</code> món.</li>
            <li>Chưa mở rộng khuyến mãi, tích điểm khách hàng thân thiết hay lịch phân ca nhân viên.</li>
          </ul>
          <div class="outro-foot">
            <span class="pill pill-warn">Kho 1 chiều</span>
            <span class="pill pill-warn">Trigger INSERT</span>
          </div>
        </div>

        <div class="glass-card outro-card accent-cyan">
          <div class="card-title">Hướng phát triển</div>
          <ul class="bullet-compact">
            <li>Bổ sung <code class="inline-code">NHACUNGCAP</code>, <code class="inline-code">PHIEUNHAP</code>, <code class="inline-code">CT_PHIEUNHAP</code> &amp; mở rộng Trigger đủ <code class="inline-code">INSERT</code> <code class="inline-code">UPDATE</code> <code class="inline-code">DELETE</code>.</li>
            <li>Cài <strong>Filtered Unique Index</strong> trên <code class="inline-code">HOADON(MaBan)</code> lọc theo <code class="inline-code">Đang phục vụ</code>.</li>
            <li>Phát triển ứng dụng POS kết nối SQL Server, phân quyền riêng cho Quản lý, Pha chế &amp; Phục vụ.</li>
          </ul>
          <div class="outro-foot">
            <span class="pill pill-cyan">Kho 2 chiều</span>
            <span class="pill pill-cyan">Web POS + RBAC</span>
          </div>
        </div>
      </div>

      <div class="thankyou-banner glass-card">
        <div>
          <div class="thankyou-title">Cảm Ơn Thầy/Cô &amp; Các Bạn Đã Lắng Nghe!</div>
          <div class="muted">Nhóm 4 (Nguyễn Cao Minh · Lê Ngân Hà · Nguyễn Thế Anh) sẵn sàng giải đáp câu hỏi — nhấn <kbd>G</kbd> để mở nhanh bất kỳ slide nào.</div>
        </div>
        <div class="btn-group">
          <button class="btn btn-primary" data-action="open-grid">Mở mục lục Q&amp;A</button>
          <button class="btn btn-glass" data-action="goto-0">Về trang đầu</button>
        </div>
      </div>
    </div>
  `}function Gl(i,t){switch(i){case 0:return Qc();case 1:return u0();case 2:return d0();case 3:return f0(t);case 4:return p0(t);case 5:return m0(t);case 6:return g0(t);case 7:return tl(0,5,t.q15Index??0,"Chương 3 · 10 Truy vấn SQL (Phần 1/2) · Lê Ngân Hà",'Truy Vấn Cơ Bản &amp; Tổng Hợp (<span class="text-gold">Câu 1 → Câu 5</span>)');case 8:return tl(5,10,t.q610Index??5,"Chương 3 · 10 Truy vấn SQL (Phần 2/2) · Lê Ngân Hà",'JOIN Nâng Cao, HAVING &amp; Subquery (<span class="text-gold">Câu 6 → Câu 10</span>)');case 9:return _0(t);case 10:return v0(t);case 11:return M0(t);case 12:return x0(t);case 13:return T0();default:return Qc()}}function no(i){const t=ga[i];return t?t.num===4?t.rows.map((e,n)=>({value:e.DoanhThu,max:38e5,color:n===2?16498468:15120509})):t.num===5?t.rows.map(e=>({value:Math.min(e.LuongTon,4500),max:4500,color:e.TinhTrang==="Hết"?16281969:e.TinhTrang==="Sắp hết"?16498468:3462041})):t.num===8?t.rows.map(e=>({value:e.DoanhThu,max:25e5,color:e.DoanhThu===0?16281969:3718648})):t.num===1||t.num===10?t.rows.slice(0,12).map(e=>({value:e.GiaBan,max:7e4,color:15120509})):t.num===2?t.rows.map(e=>({value:e.DinhLuong,max:60,color:3462041})):t.num===7?t.rows.map(e=>({value:e.TongSoLy,max:40,color:16498468})):t.num===9?t.rows.map(e=>({value:e.TongTien,max:7e5,color:15120509})):t.rows.slice(0,12).map((e,n)=>({value:e.TongTien||e.GiaBan||(n+1)*10,max:65e4,color:13935475})):[]}const vt={slide:0,theme:"light",mode3D:!1,notesOpen:!1,selectedTable:"DOUONG",eerMode:"eer",eerTab:"detail",selectedEerNode:"NHANVIEN",nfIndex:0,dataTab:"VIEW",q15Index:0,q610Index:5,spMonth:11,spPayCase:"HD26",acidMode:"idle",raIndex:0,triggerState:kl()};function kl(){return{step:"initial",nl01:2500,nl02:3e3,nl06:70,hd27Items:[{MaDU:"DU01",TenDU:"Cà phê đen đá",SoLuong:2,DonGia:29e3}],log:"Sẵn sàng kiểm thử Trigger AFTER INSERT trên CT_HOADON (Hóa đơn HD27). Chọn Case 1 hoặc Case 2 để chạy trực tiếp.",tone:"neutral"}}const y0=document.getElementById("webgl-canvas"),Eo=document.getElementById("slide-stage"),S0=document.getElementById("hud-chapter"),E0=document.getElementById("speaker-name"),el=document.getElementById("speaker-dot"),b0=document.getElementById("progress-fill"),bo=document.getElementById("slide-counter"),Do=document.getElementById("slide-dots"),Vl=document.getElementById("btn-prev"),zl=document.getElementById("btn-next"),D0=document.getElementById("btn-theme"),A0=document.getElementById("theme-label"),Wl=document.getElementById("btn-3d-mode"),C0=document.getElementById("btn-exit-3d"),w0=document.getElementById("orbit-banner"),Xl=document.getElementById("btn-notes"),R0=document.getElementById("notes-drawer"),N0=document.getElementById("notes-body"),L0=document.getElementById("notes-speaker-label"),U0=document.getElementById("btn-close-notes"),P0=document.getElementById("btn-grid"),Re=document.getElementById("grid-modal"),Ao=document.getElementById("overview-grid"),I0=document.getElementById("btn-close-grid"),ql=document.getElementById("btn-fullscreen"),Hn=document.getElementById("lightbox-modal"),O0=document.getElementById("lightbox-img"),F0=document.getElementById("lightbox-caption"),H0=document.getElementById("btn-close-lightbox"),Me=new r0(y0,{initialTheme:vt.theme,onTableSelect(i){vt.selectedTable=i,vt.slide===3&&Ie()},onEerSelect(i){vt.selectedEerNode=i,vt.eerTab="detail",vt.slide===4&&Ie()}});function Co(i){vt.theme=i,document.documentElement.dataset.theme=i,A0.textContent=i==="light"?"Nền sáng":"Nền tối",Me.setTheme(i)}function B0(){Do.innerHTML=Pn.map(i=>`<button class="dot-btn" data-goto="${i.index}" title="${String(i.index+1).padStart(2,"0")}. ${i.title}"></button>`).join(""),Ao.innerHTML=Pn.map(i=>`
    <button class="ov-card" data-goto="${i.index}">
      <div class="ov-top">
        <span>SLIDE ${String(i.index+1).padStart(2,"0")}</span>
        <span>${i.chapter}</span>
      </div>
      <div class="ov-title">${i.title}</div>
      <div class="ov-speaker">${i.speaker}</div>
    </button>
  `).join("")}function sn(i){const t=Math.max(0,Math.min(Pn.length-1,i));vt.slide=t;const e=Pn[t];S0.textContent=e.chapter,E0.textContent=e.speaker,el.style.background=e.speakerColor,el.style.boxShadow=`0 0 10px ${e.speakerColor}`;const n=(t+1)/Pn.length*100;b0.style.width=`${n}%`,bo.textContent=`${String(t+1).padStart(2,"0")} / ${String(Pn.length).padStart(2,"0")}`,Vl.disabled=t===0,zl.disabled=t===Pn.length-1,Do.querySelectorAll(".dot-btn").forEach((s,a)=>s.classList.toggle("active",a===t)),Ao.querySelectorAll(".ov-card").forEach((s,a)=>s.classList.toggle("active",a===t)),L0.textContent=`${e.speaker} · Slide ${t+1}`,N0.textContent=e.notes,Me.setWorld(e.world),t===3?Me.selectTable(vt.selectedTable):Me.selectTable(null),t===4&&(Me.setEerMode(vt.eerMode),Me.selectEerNode(vt.selectedEerNode)),t===7?Me.setChartData(no(vt.q15Index)):t===8?Me.setChartData(no(vt.q610Index)):t===11&&Me.setAcidVisual(vt.acidMode),Eo.innerHTML=`<div class="slide-inner">${Gl(t,vt)}</div>`}function Ie(){const i=Eo.querySelector(".slide-inner");i&&(i.style.animation="none",i.innerHTML=Gl(vt.slide,vt))}function us(i){vt.mode3D=i,document.body.classList.toggle("mode-3d",i),Wl.classList.toggle("active",i),w0.hidden=!i,Me.setInteractiveMode(i)}function _a(i){vt.notesOpen=i!==void 0?i:!vt.notesOpen,R0.hidden=!vt.notesOpen,Xl.classList.toggle("active",vt.notesOpen)}function G0(i,t){O0.src=i,F0.textContent=t||"Hình minh họa báo cáo",Hn.hidden=!1}function k0(){Re.hidden=!0,Hn.hidden=!0}Eo.addEventListener("click",i=>{const t=i.target.closest("button, [data-lightbox]");if(t){if(t.dataset.lightbox){G0(t.dataset.lightbox,t.dataset.caption);return}if(t.dataset.action==="next-slide"){sn(vt.slide+1);return}if(t.dataset.action==="goto-0"){sn(0);return}if(t.dataset.action==="toggle-3d"){us(!vt.mode3D);return}if(t.dataset.action==="open-grid"){Re.hidden=!1;return}if(t.dataset.selectTable){vt.selectedTable=t.dataset.selectTable,Me.selectTable(vt.selectedTable),Ie();return}if(t.dataset.eerMode){vt.eerMode=t.dataset.eerMode,Me.setEerMode(vt.eerMode),Ie();return}if(t.dataset.eerTab){vt.eerTab=t.dataset.eerTab,Ie();return}if(t.dataset.selectEer){vt.selectedEerNode=t.dataset.selectEer,Me.selectEerNode(vt.selectedEerNode),Ie();return}if(t.dataset.nfTab!==void 0){vt.nfIndex=Number(t.dataset.nfTab),Ie();return}if(t.dataset.dataTab){vt.dataTab=t.dataset.dataTab,Ie();return}if(t.dataset.selectQuery!==void 0){const e=Number(t.dataset.selectQuery);vt.slide===7&&(vt.q15Index=e),vt.slide===8&&(vt.q610Index=e),Me.setChartData(no(e)),Ie();return}if(t.dataset.triggerSim){const e=t.dataset.triggerSim;if(e==="reset")vt.triggerState=kl(),Me.setAcidVisual("idle");else if(e==="case1")vt.triggerState={step:"case1",nl01:2450,nl02:2940,nl06:70,hd27Items:[{MaDU:"DU01",TenDU:"Cà phê đen đá",SoLuong:2,DonGia:29e3},{MaDU:"DU02",TenDU:"Cà phê sữa đá",SoLuong:2,DonGia:35e3}],log:"Thành công — Thêm 2 ly DU02 vào HD27: Trigger tự động trừ 2 × 25g NL01 (2.500 → 2.450g) và 2 × 30ml NL02 (3.000 → 2.940ml). Khớp Hình 15 báo cáo.",tone:"ok"},Me.triggerStockEffect("ok");else if(e==="case2"){const n=vt.triggerState;vt.triggerState={...n,step:"case2",log:"Lỗi Msg 547, Level 16: The UPDATE statement conflicted with CHECK constraint 'CK_NGUYENLIEU_LuongTon'. 3 ly DU05 cần 90ml Siro đào (NL06) nhưng kho chỉ còn 70ml (70 - 90 = -20 < 0) → Toàn bộ lệnh INSERT bị hủy, kho và CT_HOADON giữ nguyên.",tone:"error"},Me.triggerStockEffect("error")}Ie();return}if(t.dataset.spMonth){vt.spMonth=Number(t.dataset.spMonth),Ie();return}if(t.dataset.spPay){vt.spPayCase=t.dataset.spPay,Ie();return}if(t.dataset.acidStep){vt.acidMode=t.dataset.acidStep,Me.setAcidVisual(vt.acidMode),Ie();return}t.dataset.raTab!==void 0&&(vt.raIndex=Number(t.dataset.raTab),Ie())}});Vl.addEventListener("click",()=>sn(vt.slide-1));zl.addEventListener("click",()=>sn(vt.slide+1));D0.addEventListener("click",()=>Co(vt.theme==="light"?"dark":"light"));Wl.addEventListener("click",()=>us(!vt.mode3D));C0.addEventListener("click",()=>us(!1));Xl.addEventListener("click",()=>_a());U0.addEventListener("click",()=>_a(!1));P0.addEventListener("click",()=>Re.hidden=!Re.hidden);bo.title="Mở mục lục 14 slide (Phím G)";bo.addEventListener("click",()=>Re.hidden=!Re.hidden);I0.addEventListener("click",()=>Re.hidden=!0);H0.addEventListener("click",()=>Hn.hidden=!0);ql.addEventListener("click",()=>{var i,t,e;document.fullscreenElement?(e=document.exitFullscreen)==null||e.call(document):(t=(i=document.documentElement).requestFullscreen)==null||t.call(i)});Do.addEventListener("click",i=>{const t=i.target.closest("[data-goto]");t&&sn(Number(t.dataset.goto))});Ao.addEventListener("click",i=>{const t=i.target.closest("[data-goto]");t&&(Re.hidden=!0,sn(Number(t.dataset.goto)))});Re.addEventListener("click",i=>{i.target===Re&&(Re.hidden=!0)});Hn.addEventListener("click",i=>{i.target===Hn&&(Hn.hidden=!0)});window.addEventListener("keydown",i=>{if(i.key==="Escape"){!Hn.hidden||!Re.hidden?k0():vt.mode3D?us(!1):vt.notesOpen&&_a(!1);return}!Hn.hidden||!Re.hidden||(i.key==="ArrowRight"||i.key==="PageDown"||i.key===" "&&!i.target.closest("button")?(i.preventDefault(),sn(vt.slide+1)):i.key==="ArrowLeft"||i.key==="PageUp"?(i.preventDefault(),sn(vt.slide-1)):i.key==="Home"?sn(0):i.key==="End"?sn(Pn.length-1):i.key.toLowerCase()==="g"?Re.hidden=!Re.hidden:i.key.toLowerCase()==="n"?_a():i.key.toLowerCase()==="f"?ql.click():i.key==="3"?us(!vt.mode3D):i.key.toLowerCase()==="t"&&Co(vt.theme==="light"?"dark":"light"))});Co("light");B0();sn(0);
