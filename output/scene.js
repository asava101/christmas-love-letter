(()=>{(()=>{"use strict";let i=null;function t(J=!0){try{i||(i=document.createElement("audio"),i.setAttribute("playsinline",""),i.src="data:audio/wav;base64,UklGRmQGAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YUAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"),i.loop=J,i.paused&&i.play().catch(()=>{})}catch{}}function e(){try{i?.pause()}catch{}}let n=window.AudioContext||window.webkitAudioContext;if(!n||!0){let K=function(Y){if(!J[Y])return"/assets/"+Y+".mp3";if(J[Y].startsWith("/"))return J[Y];if(!L[Y]){let mt=Uint8Array.from(atob(J[Y]),dt=>dt.charCodeAt(0));L[Y]=URL.createObjectURL(new Blob([mt],{type:"audio/mpeg"}))}return D?"assets/"+Y+".mp3":L[Y]},ft=function(Y){if(q.has(Y))return q.get(Y);let mt=new Audio;return mt.setAttribute("playsinline",""),mt.preload="auto",mt.loop=Y==="carol",mt.src=K(Y),q.set(Y,mt),mt},xt=function(Y){ot.has(Y)||(ot.add(Y),ot.size===z.length&&(document.removeEventListener("pointerdown",it,!0),document.removeEventListener("touchend",it,!0),document.removeEventListener("WeixinJSBridgeReady",it,!1)))},G=function(Y){let mt=j.get(Y);mt&&(j.delete(Y),Y.volume=mt.volume,Y.muted=mt.muted)},it=function(){if(!(document.hidden||!$)){!k&&!ot.size&&!j.size&&t(!1);for(let Y of z){let mt=ft(Y);ot.has(mt)||j.has(mt)||!mt.paused||R(mt,Y)}}},nt=function(){ht++;for(let Y of q.values())Y.pause(),G(Y);e()},V=function(Y){if(document.hidden)return;let mt=ft(Y);lt&&lt!==mt&&!lt.paused&&lt.pause(),lt=mt,G(mt),mt.currentTime&&(mt.currentTime=0),!(!mt.paused&&ot.has(mt))&&ut(mt,Y).then(()=>xt(mt),()=>{})},ct=function(){k&&!document.hidden&&q.get("carol")?.paused!==!1&&st(!0)},J=JSON.parse(document.getElementById("recordings").textContent),k=!1,$=!0,ht=0,lt,z=["carol","open","star"],q=new Map,j=new Map,ot=new Set,L={},D=!1;async function ut(Y,mt){let dt=async()=>{let gt;try{let I=new Promise((T,H)=>{gt=setTimeout(H,3500)});await Promise.race([Y.play(),I])}finally{clearTimeout(gt)}};try{await dt()}catch(gt){if(location.protocol!=="file:"||Y.error?.code!==4||!Y.src.startsWith("blob:"))throw gt;D=!0,Y.src="assets/"+mt+".mp3",await dt()}}async function R(Y,mt){let dt={volume:Y.volume,muted:Y.muted};j.set(Y,dt);try{if(Y.muted=!0,Y.volume=0,await ut(Y,mt),j.get(Y)!==dt)return;Y.pause(),Y.currentTime=0,xt(Y)}catch{j.get(Y)===dt&&Y.pause()}finally{j.get(Y)===dt&&G(Y)}}async function st(Y){if(k=$=Y,!Y)return nt(),!1;if(document.hidden)return!0;let mt=++ht;try{let dt=ft("carol");G(dt),await ut(dt,"carol"),xt(dt)}catch{mt===ht&&(k=!1,q.get("carol")?.pause())}return k}document.addEventListener("pointerdown",it,!0),document.addEventListener("touchend",it,!0),document.addEventListener("WeixinJSBridgeReady",it,!1),document.addEventListener("visibilitychange",()=>document.hidden?nt():ct()),window.addEventListener("pagehide",nt),window.addEventListener("pageshow",ct),window.WinterMusic={setPlaying:st,chime:V};return}let r=[[67,3,69,1,67,2,64,6],[67,3,69,1,67,2,64,6],[74,4,74,2,71,6],[72,4,72,2,67,6],[69,4,69,2,72,3,71,1,69,2],[67,3,69,1,67,2,64,6],[69,4,69,2,72,3,71,1,69,2],[67,3,69,1,67,2,64,6],[74,4,74,2,77,3,74,1,71,2],[72,6,76,6],[72,3,67,1,64,2,67,3,65,1,62,2],[60,12]],o={C:[36,48,52,55],E:[40,48,55,60],Gc:[43,48,52,55],Am:[45,52,55,60],Dm:[38,48,53,57],F:[41,48,53,57],G:[43,50,55,59],B:[35,50,55,59],G7:[43,50,53,59],C7:[36,52,55,58],F6:[41,50,53,57],Cs:[36,50,52,55]},a=["C Gc","Am E","G B","C C7","F F","E Am","Dm F","Gc E","B G7","E Am","Gc G7","C C"],c=["C E","Am Gc","B G","C C7","F Dm","E Am","F6 F","Gc Am","G G7","E Am","Gc G7","C Cs"],l=[],h=0;function u(J,k,$,ht,lt){let z=$/12,q=(ot,L,D,K,ft,ut)=>l.push({part:ot,note:L,time:h+D*z,duration:K*z,level:ft,pan:ut}),j=0;for(let ot=0;ot<J.length;ot+=2){let L=J[ot],D=J[ot+1];if(L){let ft=(j===0?1:j===6?.94:D===1?.63:.83)*(lt>=8&&lt<=9?.212:.183);q("felt",L,j+.06,D*.91,ft,.13),(lt<0||ht&&D>=3||j===0&&lt%4===0)&&q("bell",L+12,j+.13,D+2,lt<0?.048:.027,-.18)}j+=D}k.split(" ").forEach((ot,L)=>{let[D,K,ft,ut]=o[ot],xt=L*6;q("felt",D,xt,5.6,L?.075:.111,-.16),q("felt",L?ft:K,xt+2.04,3.8,.066,-.32),q("felt",L?K:ut,xt+4,2.25,.068,-.24),ht&&q("felt",L?ut:ft,xt+3.91,2.1,.043,.28),(ht||lt>=2)&&(q("strings",K,xt,6,ht?.049:.036,-.38),q("strings",ut,xt,6,ht?.046:.034,.4),ht&&q("strings",ft,xt,6,.033,.09))}),h+=$}for(let J of[!1,!0])u(J?[64,4,67,2,72,6]:[72,4,74,2,76,6],J?"Am E":"C Cs",2.91,J,-1),u(J?[74,4,72,2,71,6]:[74,3,71,3,67,6],"G G7",3.1,J,-1),r.forEach((k,$)=>{let ht=[2.88,2.94,2.8,3.02,2.8,2.92,2.8,3,2.83,3.2,3.22,3.52][$];u(k,(J?c:a)[$],ht,J,$)});l.sort((J,k)=>J.time-k.time);let f,d,g,v,m,p,_=!1,A=0,M=0,y=-1,b=new Map;function w(J,k){let $=J+k;if(b.has($))return b.get($);let ht=24e3,lt=f.createBuffer(1,ht*(J==="strings"?3:4),ht),z=lt.getChannelData(0),q=440*2**((k-69)/12);function j(ot,L,D,K=0){if(q*ot>9400)return;let ft=q*ot*2*Math.PI/ht,ut=Math.exp(-D/ht),xt=2*ut*Math.cos(ft),G=ut*ut,R=L*Math.sin(K),it=L*Math.sin(K-ft)/ut;for(let nt=0;nt<z.length;nt++){z[nt]+=R;let st=xt*R-G*it;it=R,R=st}}if(J==="felt"){let ot=.66+q/1250;[.74,.39,.205,.11,.074,.042,.021,.014].forEach((L,D)=>{let K=D+1;j(K*Math.sqrt(1+19e-5*(K*K-1)),L,ot*(1+.65*D),.26*D)}),j(1.0018,.23,ot*.93),j(2.004,.085,ot*2),j(4.32,.07,31)}else if(J==="bell")j(1,.79,1.68),j(.9984,.19,1.2),j(2,.12,3.45),j(3.015,.085,5.7),j(5.36,.085,8),j(8.88,.03,14);else for(let ot of[-8,-4,-1,2,5,9])[.22,.12,.073,.045,.028,.019,.012].forEach((L,D)=>{j((D+1)*2**(ot/1200),L,.05,(ot*7.6+k*.41)*(D+1))});return b.set($,lt),lt}function C(J){if(f)return;f=J||new n,d=f.createGain(),d.gain.value=.87,d.connect(f.destination);let k=f.sampleRate,$=f.createBuffer(2,Math.floor(k*2.65),k);for(let z=0;z<2;z++){let q=$.getChannelData(z),j=311+z,ot=0;for(let L=Math.floor(.021*k);L<q.length;L++)j=Math.imul(1664525,j)+1013904223>>>0,ot+=.29*(j/2147483648-1-ot),q[L]=ot*Math.exp(-2.8*L/k)}let ht=f.createConvolver();ht.buffer=$;let lt=f.createGain();lt.gain.value=.235,d.connect(ht).connect(lt).connect(f.destination)}function x(J,k,$,ht,lt,z,q){let j=f.createBufferSource();j.buffer=w(k,$);let ot=f.createGain(),L=k==="strings",D=ht+Math.min(j.buffer.duration-.01,lt+(L?.91:.49));if(ot.gain.setValueAtTime(0,ht),ot.gain.linearRampToValueAtTime(z,ht+(L?.55:k==="felt"?.008:.004)),ot.gain.setValueAtTime(z,Math.min(ht+lt,D-.08)),ot.gain.exponentialRampToValueAtTime(5e-5,D),j.connect(ot),f.createStereoPanner){let K=f.createStereoPanner();K.pan.value=q,ot.connect(K).connect(J)}else ot.connect(J);j.start(ht),j.stop(D)}function S(){let J=f.currentTime;for(J>A+h&&(A+=Math.floor((J-A)/h)*h,M=0);A+l[M].time<J+.55;){let k=l[M++],$=A+k.time;$>J-.025&&x(g,k.part,k.note,$,k.duration,k.level,k.pan),M===l.length&&(M=0,A+=h)}}function P(){!_||document.hidden||m||(g||(g=f.createGain(),g.connect(d),A=f.currentTime+.09,M=0),S(),m=setInterval(S,115))}function N(){clearInterval(m),m=null}function O(){clearTimeout(p),_||(p=setTimeout(()=>{!_&&f&&f.suspend().catch(()=>{})},4900))}async function B(J){if(_=!!J,clearTimeout(p),!_)return e(),N(),g&&(g.gain.setTargetAtTime(0,f.currentTime,.052),g=null),O(),!1;t();try{C(),await f.resume(),f.state!=="running"&&!document.hidden&&(_=!1),P()}catch{_=!1,N()}return _}function W(J,k){v||(v=f.createGain(),v.connect(d));let $=J==="open";($?[72,76,79,84]:[79,84,88,91]).forEach((lt,z)=>{x(v,"bell",lt,k+.03+z*($?.128:.079),2.3,($?.109:.078)*(1-z*.12),(z-1.5)*.2)})}async function F(J){if(!document.hidden){t();try{if(C(),await f.resume(),document.hidden||f.state!=="running")return;let k=f.currentTime;if(k-y<.35)return;y=k,W(J,k),O()}catch{}}}document.addEventListener("visibilitychange",()=>{f&&(document.hidden?(N(),v&&(v.disconnect(),v=null,y=-1),f.suspend().catch(()=>{})):_&&f.resume().then(P).catch(()=>{}))}),window.WinterMusic={setPlaying:B,chime:F}})();var af=0,Tc=1,lf=2;var Ec=1,cf=2,oi=3,In=0,cn=1,me=2,Ii=0,_s=1,Cc=2,Rc=3,Pc=4,ai=5,Qi=100,hf=101,ff=102,uf=103,df=104,Pa=200,xo=201,pf=202,mf=203,kn=204,ni=205,gf=206,vf=207,xf=208,yf=209,_f=210,Af=211,bf=212,Mf=213,Sf=214,Ia=0,La=1,Da=2,As=3,Ua=4,Na=5,Fa=6,Oa=7,Ic=0,wf=1,Tf=2,Li=0,Ef=1,Cf=2,Rf=3,Pf=4,If=5,Lf=6,Df=7;var Lc=300,Rs=301,Ps=302,Ar=303,za=304,yo=306,ia=1e3,Ki=1001,sa=1002,Mn=1003,Uf=1004;var _o=1005;var $n=1006,Ba=1007;var rs=1008;var Jn=1009,Dc=1010,Uc=1011,os=1012,ka=1013,as=1014,On=1015,br=1016,Va=1017,Ga=1018,Mr=1020,Nc=35902,Fc=35899,Oc=1021,zc=1022,wn=1023,cr=1026,Sr=1027,Ha=1028,Wa=1029,Bc=1030,Xa=1031;var qa=1033,Ao=33776,bo=33777,Mo=33778,So=33779,Ya=35840,Za=35841,$a=35842,Ja=35843,ja=36196,Ka=37492,Qa=37496,tl=37808,el=37809,nl=37810,il=37811,sl=37812,rl=37813,ol=37814,al=37815,ll=37816,cl=37817,hl=37818,fl=37819,ul=37820,dl=37821,pl=36492,ml=36494,gl=36495,vl=36283,xl=36284,yl=36285,_l=36286;var Jr=2300,ra=2301,na=2302,mc=2400,gc=2401,vc=2402;var Nf=3200,Ff=3201;var kc=0,Of=1,Di="",Pn="srgb",bs="srgb-linear",jr="linear",Ne="srgb";var ys=7680;var xc=519,zf=512,Bf=513,kf=514,Vc=515,Vf=516,Gf=517,Hf=518,Wf=519,yc=35044,li=35048;var Gc="300 es",Zn=2e3,Kr=2001;var Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lh=1234567,qr=Math.PI/180,hr=180/Math.PI;function wr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Hc(i,t){return(i%t+t)%t}function Ud(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Nd(i,t,e){return i!==t?(e-i)/(t-i):0}function Yr(i,t,e){return(1-e)*i+e*t}function Fd(i,t,e,n){return Yr(i,t,1-Math.exp(-e*n))}function Od(i,t=1){return t-Math.abs(Hc(i,t*2)-t)}function zd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Bd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function kd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vd(i,t){return i+Math.random()*(t-i)}function Gd(i){return i*(.5-Math.random())}function Hd(i){i!==void 0&&(Lh=i);let t=Lh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wd(i){return i*qr}function Xd(i){return i*hr}function qd(i){return(i&i-1)===0&&i!==0}function Yd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $d(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ar(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ui={DEG2RAD:qr,RAD2DEG:hr,generateUUID:wr,clamp:de,euclideanModulo:Hc,mapLinear:Ud,inverseLerp:Nd,lerp:Yr,damp:Fd,pingpong:Od,smoothstep:zd,smootherstep:Bd,randInt:kd,randFloat:Vd,randFloatSpread:Gd,seededRandom:Hd,degToRad:Wd,radToDeg:Xd,isPowerOfTwo:qd,ceilPowerOfTwo:Yd,floorPowerOfTwo:Zd,setQuaternionFromProperEuler:$d,normalize:yn,denormalize:ar},Jt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*v,_=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){let y=Math.sqrt(A),b=Math.atan2(y,p*_);m=Math.sin(m*b)/y,a=Math.sin(a*b)/y}let M=a*_;if(c=c*m+f*M,l=l*m+d*M,h=h*m+g*M,u=u*m+v*M,m===1-a){let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hl.copy(this).projectOnVector(t),this.sub(Hl)}reflect(t){return this.sub(Hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hl=new Z,Dh=new Ln,ce=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],A=s[4],M=s[7],y=s[2],b=s[5],w=s[8];return r[0]=o*v+a*_+c*y,r[3]=o*m+a*A+c*b,r[6]=o*p+a*M+c*w,r[1]=l*v+h*_+u*y,r[4]=l*m+h*A+u*b,r[7]=l*p+h*M+u*w,r[2]=f*v+d*_+g*y,r[5]=f*m+d*A+g*b,r[8]=f*p+d*M+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wl.makeScale(t,e)),this}rotate(t){return this.premultiply(Wl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new ce;function Wc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xf(){let i=Qr("canvas");return i.style.display="block",i}var Uh={};function fr(i){i in Uh||(Uh[i]=!0,console.warn(i))}function qf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nh=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fh=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jd(){let i={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bs]:{primaries:t,whitePoint:n,transfer:jr,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),i}var Te=Jd();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=Qr("canvas")),Zs.width=t.width,Zs.height=t.height;let s=Zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jd=0,ur=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xl(s[o].image)):r.push(Xl(s[o]))}else r=Xl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kd=0,ql=new Z,Sn=class i extends Si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ki,s=Ki,r=$n,o=rs,a=wn,c=Jn,l=i.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=wr(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ql).x}get height(){return this.source.getSize(ql).y}get depth(){return this.source.getSize(ql).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ia:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ia:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Lc;Sn.DEFAULT_ANISOTROPY=1;var Ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,M=(d+1)/2,y=(p+1)/2,b=(h+f)/4,w=(u+v)/4,C=(g+m)/4;return A>M&&A>y?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=b/n,r=w/n):M>y?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=C/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=w/r,s=C/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},aa=class extends Si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Sn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},to=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var la=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Uo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uo.copy(n.boundingBox)),Uo.applyMatrix4(t.matrixWorld),this.union(Uo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Br),No.subVectors(this.max,Br),$s.subVectors(t.a,Br),Js.subVectors(t.b,Br),js.subVectors(t.c,Br),Xi.subVectors(Js,$s),qi.subVectors(js,Js),ms.subVectors($s,js);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ms.z,ms.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ms.z,0,-ms.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ms.y,ms.x,0];return!Yl(e,$s,Js,js,No)||(e=[1,0,0,0,1,0,0,0,1],!Yl(e,$s,Js,js,No))?!1:(Fo.crossVectors(Xi,qi),e=[Fo.x,Fo.y,Fo.z],Yl(e,$s,Js,js,No))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Xn=new Z,Uo=new ii,$s=new Z,Js=new Z,js=new Z,Xi=new Z,qi=new Z,ms=new Z,Br=new Z,No=new Z,Fo=new Z,gs=new Z;function Yl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),c=t.dot(gs),l=e.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Qd=new ii,kr=new Z,Zl=new Z,wi=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(Zl)),this.expandByPoint(kr.copy(t.center).sub(Zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yi=new Z,$l=new Z,Oo=new Z,Yi=new Z,Jl=new Z,zo=new Z,jl=new Z,dr=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$l.copy(t).add(e).multiplyScalar(.5),Oo.copy(e).sub(t).normalize(),Yi.copy(this.origin).sub($l);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Oo),a=Yi.dot(this.direction),c=-Yi.dot(Oo),l=Yi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($l).addScaledVector(Oo,f),d}intersectSphere(t,e){yi.subVectors(t.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){Jl.subVectors(e,t),zo.subVectors(n,t),jl.crossVectors(Jl,zo);let o=this.direction.dot(jl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,t);let c=a*this.direction.dot(zo.crossVectors(Yi,zo));if(c<0)return null;let l=a*this.direction.dot(Jl.cross(Yi));if(l<0||c+l>o)return null;let h=-a*Yi.dot(jl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,v,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),o=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Zi.crossVectors(n,Cn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Zi.crossVectors(n,Cn)),Zi.normalize(),Bo.crossVectors(Cn,Zi),s[0]=Zi.x,s[4]=Bo.x,s[8]=Cn.x,s[1]=Zi.y,s[5]=Bo.y,s[9]=Cn.y,s[2]=Zi.z,s[6]=Bo.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],A=n[7],M=n[11],y=n[15],b=s[0],w=s[4],C=s[8],x=s[12],S=s[1],P=s[5],N=s[9],O=s[13],B=s[2],W=s[6],F=s[10],J=s[14],k=s[3],$=s[7],ht=s[11],lt=s[15];return r[0]=o*b+a*S+c*B+l*k,r[4]=o*w+a*P+c*W+l*$,r[8]=o*C+a*N+c*F+l*ht,r[12]=o*x+a*O+c*J+l*lt,r[1]=h*b+u*S+f*B+d*k,r[5]=h*w+u*P+f*W+d*$,r[9]=h*C+u*N+f*F+d*ht,r[13]=h*x+u*O+f*J+d*lt,r[2]=g*b+v*S+m*B+p*k,r[6]=g*w+v*P+m*W+p*$,r[10]=g*C+v*N+m*F+p*ht,r[14]=g*x+v*O+m*J+p*lt,r[3]=_*b+A*S+M*B+y*k,r[7]=_*w+A*P+M*W+y*$,r[11]=_*C+A*N+M*F+y*ht,r[15]=_*x+A*O+M*J+y*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+v*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=u*m*l-v*f*l+v*c*d-a*m*d-u*c*p+a*f*p,A=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,M=h*v*l-g*u*l+g*a*d-o*v*d-h*a*p+o*u*p,y=g*u*c-h*v*c-g*a*f+o*v*f+h*a*m-o*u*m,b=e*_+n*A+s*M+r*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=_*w,t[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*w,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*w,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*w,t[4]=A*w,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*w,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*w,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*w,t[8]=M*w,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*p-e*u*p)*w,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*w,t[12]=y*w,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*w,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*w,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,v=o*h,m=o*u,p=a*u,_=c*l,A=c*h,M=c*u,y=n.x,b=n.y,w=n.z;return s[0]=(1-(v+p))*y,s[1]=(d+M)*y,s[2]=(g-A)*y,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(f+p))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(g+A)*w,s[9]=(m-_)*w,s[10]=(1-(f+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),a=Ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],qn.copy(this);let l=1/r,h=1/o,u=1/a;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,e.setFromRotationMatrix(qn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Zn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===Zn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Kr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Zn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===Zn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Kr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ks=new Z,qn=new Se,tp=new Z(0,0,0),ep=new Z(1,1,1),Zi=new Z,Bo=new Z,Cn=new Z,Oh=new Se,zh=new Ln,Dn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zh.setFromEuler(this),this.setFromQuaternion(zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},np=0,Bh=new Z,Qs=new Ln,_i=new Se,ko=new Z,Vr=new Z,ip=new Z,sp=new Ln,kh=new Z(1,0,0),Vh=new Z(0,1,0),Gh=new Z(0,0,1),Hh={type:"added"},rp={type:"removed"},tr={type:"childadded",child:null},Kl={type:"childremoved",child:null},$e=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new Dn,n=new Ln,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new ce}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(kh,t)}rotateY(t){return this.rotateOnAxis(Vh,t)}rotateZ(t){return this.rotateOnAxis(Gh,t)}translateOnAxis(t,e){return Bh.copy(t).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kh,t)}translateY(t){return this.translateOnAxis(Vh,t)}translateZ(t){return this.translateOnAxis(Gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ko.copy(t):ko.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Vr,ko,this.up):_i.lookAt(ko,Vr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(_i),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hh),tr.child=t,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hh),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};$e.DEFAULT_UP=new Z(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new Z,Ai=new Z,Ql=new Z,bi=new Z,er=new Z,nr=new Z,Wh=new Z,tc=new Z,ec=new Z,nc=new Z,ic=new Ee,sc=new Ee,rc=new Ee,ji=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),Ai.subVectors(n,e),Ql.subVectors(t,e);let o=Yn.dot(Yn),a=Yn.dot(Ai),c=Yn.dot(Ql),l=Ai.dot(Ai),h=Ai.dot(Ql),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bi.x),c.addScaledVector(o,bi.y),c.addScaledVector(a,bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(t,e),sc.fromBufferAttribute(t,n),rc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ic,r.x),o.addScaledVector(sc,r.y),o.addScaledVector(rc,r.z),o}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),Ai.subVectors(t,e),Yn.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Yn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;er.subVectors(s,n),nr.subVectors(r,n),tc.subVectors(t,n);let c=er.dot(tc),l=nr.dot(tc);if(c<=0&&l<=0)return e.copy(n);ec.subVectors(t,s);let h=er.dot(ec),u=nr.dot(ec);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(er,o);nc.subVectors(t,r);let d=er.dot(nc),g=nr.dot(nc);if(g>=0&&d<=g)return e.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(nr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Wh.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Wh,a);let p=1/(m+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(er,o).addScaledVector(nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function oc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=Hc(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=oc(o,r,t+1/3),this.g=oc(o,r,t),this.b=oc(o,r,t-1/3)}return Te.colorSpaceToWorking(this,s),this}setStyle(t,e=Pn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pn){let n=Yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pn){return Te.workingToColorSpace(dn.copy(this),t),Math.round(de(dn.r*255,0,255))*65536+Math.round(de(dn.g*255,0,255))*256+Math.round(de(dn.b*255,0,255))}getHexString(t=Pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Pn){Te.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==Pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(Vo);let n=Yr($i.h,Vo.h,e),s=Yr($i.s,Vo.s,e),r=Yr($i.l,Vo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new fe;fe.NAMES=Yf;var op=0,Ti=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=_s,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kn,this.blendDst=ni,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kn&&(n.blendSrc=this.blendSrc),this.blendDst!==ni&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ms=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new Z,Go=new Jt,ap=0,_n=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ap++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yc,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Go.fromBufferAttribute(this,e),Go.applyMatrix3(t),this.setXY(e,Go.x,Go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ar(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=yn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ar(e,this.array)),e}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ar(e,this.array)),e}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ar(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ar(e,this.array)),e}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array),r=yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yc&&(t.usage=this.usage),t}},eo=class extends _n{constructor(t,e,n){super(new Int8Array(t),e,n)}};var no=class extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var io=class extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ve=class extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}},lp=0,Bn=new Se,ac=new $e,ir=new Z,Rn=new ii,Gr=new ii,en=new Z,Je=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wc(t)?io:no)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Rn.min,Gr.min),Rn.expandByPoint(en),en.addVectors(Rn.max,Gr.max),Rn.expandByPoint(en)):(Rn.expandByPoint(Gr.min),Rn.expandByPoint(Gr.max))}Rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)en.fromBufferAttribute(a,l),c&&(ir.fromBufferAttribute(t,l),en.add(ir)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new Z,c[C]=new Z;let l=new Z,h=new Z,u=new Z,f=new Jt,d=new Jt,g=new Jt,v=new Z,m=new Z;function p(C,x,S){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,x),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(v),a[x].add(v),a[S].add(v),c[C].add(m),c[x].add(m),c[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,x=_.length;C<x;++C){let S=_[C],P=S.start,N=S.count;for(let O=P,B=P+N;O<B;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let A=new Z,M=new Z,y=new Z,b=new Z;function w(C){y.fromBufferAttribute(s,C),b.copy(y);let x=a[C];A.copy(x),A.sub(y.multiplyScalar(y.dot(x))).normalize(),M.crossVectors(b,x);let P=M.dot(c[C])<0?-1:1;o.setXYZW(C,A.x,A.y,A.z,P)}for(let C=0,x=_.length;C<x;++C){let S=_[C],P=S.start,N=S.count;for(let O=P,B=P+N;O<B;O+=3)w(t.getX(O+0)),w(t.getX(O+1)),w(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new Z,r=new Z,o=new Z,a=new Z,c=new Z,l=new Z,h=new Z,u=new Z;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new _n(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xh=new Se,vs=new dr,Ho=new wi,qh=new Z,Wo=new Z,Xo=new Z,qo=new Z,lc=new Z,Yo=new Z,Yh=new Z,Zo=new Z,ie=class extends $e{constructor(t=new Je,e=new Ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Yo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(lc.fromBufferAttribute(u,t),o?Yo.addScaledVector(lc,h):Yo.addScaledVector(lc.sub(e),h))}e.add(Yo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(Ho.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Ho,qh)===null||vs.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&(Xh.copy(r).invert(),vs.copy(t.ray).applyMatrix4(Xh),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),A=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,y=A;M<y;M+=3){let b=a.getX(M),w=a.getX(M+1),C=a.getX(M+2);s=$o(this,p,t,n,l,h,u,b,w,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let _=a.getX(m),A=a.getX(m+1),M=a.getX(m+2);s=$o(this,o,t,n,l,h,u,_,A,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),A=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,y=A;M<y;M+=3){let b=M,w=M+1,C=M+2;s=$o(this,p,t,n,l,h,u,b,w,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let _=m,A=m+1,M=m+2;s=$o(this,o,t,n,l,h,u,_,A,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function cp(i,t,e,n,s,r,o,a){let c;if(t.side===cn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===In,a),c===null)return null;Zo.copy(a),Zo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Zo);return l<e.near||l>e.far?null:{distance:l,point:Zo.clone(),object:i}}function $o(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Wo),i.getVertexPosition(c,Xo),i.getVertexPosition(l,qo);let h=cp(i,t,e,n,Wo,Xo,qo,Yh);if(h){let u=new Z;ji.getBarycoord(Yh,Wo,Xo,qo,u),s&&(h.uv=ji.getInterpolatedAttribute(s,a,c,l,u,new Jt)),r&&(h.uv1=ji.getInterpolatedAttribute(r,a,c,l,u,new Jt)),o&&(h.normal=ji.getInterpolatedAttribute(o,a,c,l,u,new Z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new Z,materialIndex:0};ji.getNormal(Wo,Xo,qo,f.normal),h.face=f,h.barycoord=u}return h}var si=class i extends Je{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function g(v,m,p,_,A,M,y,b,w,C,x){let S=M/w,P=y/C,N=M/2,O=y/2,B=b/2,W=w+1,F=C+1,J=0,k=0,$=new Z;for(let ht=0;ht<F;ht++){let lt=ht*P-O;for(let z=0;z<W;z++){let q=z*S-N;$[v]=q*_,$[m]=lt*A,$[p]=B,l.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[p]=b>0?1:-1,h.push($.x,$.y,$.z),u.push(z/w),u.push(1-ht/C),J+=1}}for(let ht=0;ht<C;ht++)for(let lt=0;lt<w;lt++){let z=f+lt+W*ht,q=f+lt+W*(ht+1),j=f+(lt+1)+W*(ht+1),ot=f+(lt+1)+W*ht;c.push(z,q,ot),c.push(q,j,ot),k+=6}a.addGroup(d,k,x),d+=k,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=Is(i[e]);for(let s in n)t[s]=n[s]}return t}function hp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var Zf={clone:Is,merge:pn},fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},so=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ji=new Z,Zh=new Jt,$h=new Jt,an=class extends so{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,Zh,$h),e.subVectors($h,Zh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},sr=-90,rr=1,ca=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(sr,rr,t,e);s.layers=this.layers,this.add(s);let r=new an(sr,rr,t,e);r.layers=this.layers,this.add(r);let o=new an(sr,rr,t,e);o.layers=this.layers,this.add(o);let a=new an(sr,rr,t,e);a.layers=this.layers,this.add(a);let c=new an(sr,rr,t,e);c.layers=this.layers,this.add(c);let l=new an(sr,rr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ro=class extends Sn{constructor(t=[],e=Rs,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ha=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ro(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new si(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Ii});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===rs&&(e.minFilter=$n),new ca(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ge=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},dp={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Ei=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var gr=class extends Sn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Mn,h=Mn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ts=class extends _n{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},or=new Se,Jh=new Se,Jo=[],jh=new ii,pp=new Se,Hr=new ie,Wr=new wi,es=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),jh.copy(t.boundingBox).applyMatrix4(or),this.boundingBox.union(jh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),Wr.copy(t.boundingSphere).applyMatrix4(or),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),Jh.multiplyMatrices(n,or),Hr.matrixWorld=Jh,Hr.raycast(t,Jo);for(let o=0,a=Jo.length;o<a;o++){let c=Jo[o];c.instanceId=r,c.object=this,e.push(c)}Jo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gr(new Float32Array(s*this.count),s,this.count,Ha,On));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cc=new Z,mp=new Z,gp=new ce,ei=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cc.subVectors(n,e).cross(mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(cc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gp.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xs=new wi,vp=new Jt(.5,.5),jo=new Z,ns=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,o=new ei){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],_=r[12],A=r[13],M=r[14],y=r[15];if(s[0].setComponents(l-o,d-h,p-g,y-_).normalize(),s[1].setComponents(l+o,d+h,p+g,y+_).normalize(),s[2].setComponents(l+a,d+u,p+v,y+A).normalize(),s[3].setComponents(l-a,d-u,p-v,y-A).normalize(),n)s[4].setComponents(c,f,m,M).normalize(),s[5].setComponents(l-c,d-f,p-m,y-M).normalize();else if(s[4].setComponents(l-c,d-f,p-m,y-M).normalize(),e===Zn)s[5].setComponents(l+c,d+f,p+m,y+M).normalize();else if(e===Kr)s[5].setComponents(c,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=vp.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(jo.x=s.normal.x>0?t.max.x:t.min.x,jo.y=s.normal.y>0?t.max.y:t.min.y,jo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fa=class extends Ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kh=new Se,_c=new dr,Ko=new wi,Qo=new Z,oo=class extends $e{constructor(t=new Je,e=new fa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(s),Ko.radius+=r,t.ray.intersectsSphere(Ko)===!1)return;Kh.copy(s).invert(),_c.copy(t.ray).applyMatrix4(Kh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,v=d;g<v;g++){let m=l.getX(g);Qo.fromBufferAttribute(u,m),Qh(Qo,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)Qo.fromBufferAttribute(u,g),Qh(Qo,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qh(i,t,e,n,s,r,o){let a=_c.distanceSqToPoint(i);if(a<e){let c=new Z;_c.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ss=class extends Sn{constructor(t,e,n=as,s,r,o,a=Mn,c=Mn,l,h=cr,u=1){if(h!==cr&&h!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ao=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ri=class i extends Je{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],m=n/2,p=0;_(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(d,2));function _(){let M=new Z,y=new Z,b=0,w=(e-t)/n;for(let C=0;C<=r;C++){let x=[],S=C/r,P=S*(e-t)+t;for(let N=0;N<=s;N++){let O=N/s,B=O*c+a,W=Math.sin(B),F=Math.cos(B);y.x=P*W,y.y=-S*n+m,y.z=P*F,u.push(y.x,y.y,y.z),M.set(W,w,F).normalize(),f.push(M.x,M.y,M.z),d.push(O,1-S),x.push(g++)}v.push(x)}for(let C=0;C<s;C++)for(let x=0;x<r;x++){let S=v[x][C],P=v[x+1][C],N=v[x+1][C+1],O=v[x][C+1];(t>0||x!==0)&&(h.push(S,P,O),b+=3),(e>0||x!==r-1)&&(h.push(P,N,O),b+=3)}l.addGroup(p,b,0),p+=b}function A(M){let y=g,b=new Jt,w=new Z,C=0,x=M===!0?t:e,S=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let P=g;for(let N=0;N<=s;N++){let B=N/s*c+a,W=Math.cos(B),F=Math.sin(B);w.x=x*F,w.y=m*S,w.z=x*W,u.push(w.x,w.y,w.z),f.push(0,S,0),b.x=W*.5+.5,b.y=F*.5*S+.5,d.push(b.x,b.y),g++}for(let N=0;N<s;N++){let O=y+N,B=P+N;M===!0?h.push(B,B+1,O):h.push(B+1,B,O),C+=3}l.addGroup(p,C,M===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Jt:new Z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Z,s=[],r=[],o=[],a=new Z,c=new Se;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new Z)}r[0]=new Z,o[0]=new Z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(de(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(de(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},lo=class extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Jt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ua=class extends lo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ta=new Z,hc=new qc,fc=new qc,uc=new qc,Ci=class extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ta.subVectors(s[0],s[1]).add(s[0]),l=ta);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ta),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),hc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,v,m),fc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,v,m),uc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(hc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),fc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),uc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(hc.calc(c),fc.calc(c),uc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function xp(i,t){let e=1-i;return e*e*t}function yp(i,t){return 2*(1-i)*i*t}function _p(i,t){return i*i*t}function Zr(i,t,e,n){return xp(i,t)+yp(i,e)+_p(i,n)}function Ap(i,t){let e=1-i;return e*e*e*t}function bp(i,t){let e=1-i;return 3*e*e*i*t}function Mp(i,t){return 3*(1-i)*i*i*t}function Sp(i,t){return i*i*i*t}function $r(i,t,e,n,s){return Ap(i,t)+bp(i,e)+Mp(i,n)+Sp(i,s)}var da=class extends Nn{constructor(t=new Jt,e=new Jt,n=new Jt,s=new Jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Jt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,s.x,r.x,o.x,a.x),$r(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ws=class extends Nn{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,s.x,r.x,o.x,a.x),$r(t,s.y,r.y,o.y,a.y),$r(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends Nn{constructor(t=new Jt,e=new Jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Jt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ts=class extends Nn{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Nn{constructor(t=new Jt,e=new Jt,n=new Jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Jt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends Nn{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y),Zr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Jt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(tf(a,c.x,l.x,h.x,u.x),tf(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Jt().fromArray(s))}return this}},Ac=Object.freeze({__proto__:null,ArcCurve:ua,CatmullRomCurve3:Ci,CubicBezierCurve:da,CubicBezierCurve3:ws,EllipseCurve:lo,LineCurve:pa,LineCurve3:Ts,QuadraticBezierCurve:ma,QuadraticBezierCurve3:co,SplineCurve:ga}),ho=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ac[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ac[s.type]().fromJSON(s))}return this}};var fo=class i extends Je{constructor(t=[new Jt(0,-.5),new Jt(.5,0),new Jt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new Z,f=new Jt,d=new Z,g=new Z,v=new Z,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let _=0;_<=e;_++){let A=n+_*h*s,M=Math.sin(A),y=Math.cos(A);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*y,o.push(u.x,u.y,u.z),f.x=_/e,f.y=b/(t.length-1),a.push(f.x,f.y);let w=c[3*b+0]*M,C=c[3*b+1],x=c[3*b+0]*y;l.push(w,C,x)}}for(let _=0;_<e;_++)for(let A=0;A<t.length-1;A++){let M=A+_*t.length,y=M,b=M+t.length,w=M+t.length+1,C=M+1;r.push(y,b,C),r.push(w,C,b)}this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("uv",new ve(a,2)),this.setAttribute("normal",new ve(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ye=class i extends Je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let _=p*f-o;for(let A=0;A<l;A++){let M=A*u-r;g.push(M,-_,0),v.push(0,0,1),m.push(A/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let A=_+l*p,M=_+l*(p+1),y=_+1+l*(p+1),b=_+1+l*p;d.push(A,M,b),d.push(M,y,b)}this.setIndex(d),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},uo=class i extends Je{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new Z,g=new Jt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let _=p+m,A=_,M=_+n+1,y=_+n+2,b=_+1;a.push(A,M,b),a.push(M,y,b)}}this.setIndex(a),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ri=class i extends Je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new Z,f=new Z,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let _=[],A=p/n,M=0;p===0&&o===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let y=0;y<=e;y++){let b=y/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+A*a),u.y=t*Math.cos(o+A*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+A*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(b+M,1-A),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let A=h[p][_+1],M=h[p][_],y=h[p+1][_],b=h[p+1][_+1];(p!==0||o>0)&&d.push(A,M,b),(p!==n-1||c<Math.PI)&&d.push(M,y,b)}this.setIndex(d),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pi=class i extends Je{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new Z,u=new Z,f=new Z;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let v=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(v,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var po=class i extends Je{constructor(t=new co(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Z,c=new Z,l=new Jt,h=new Z,u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(d,2));function v(){for(let A=0;A<e;A++)m(A);m(r===!1?e:0),_(),p()}function m(A){h=t.getPointAt(A/e,h);let M=o.normals[A],y=o.binormals[A];for(let b=0;b<=s;b++){let w=b/s*Math.PI*2,C=Math.sin(w),x=-Math.cos(w);c.x=x*M.x+C*y.x,c.y=x*M.y+C*y.y,c.z=x*M.z+C*y.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let A=1;A<=e;A++)for(let M=1;M<=s;M++){let y=(s+1)*(A-1)+(M-1),b=(s+1)*A+(M-1),w=(s+1)*A+M,C=(s+1)*(A-1)+M;g.push(y,b,C),g.push(b,w,C)}}function _(){for(let A=0;A<=e;A++)for(let M=0;M<=s;M++)l.x=A/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ac[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var vr=class extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kc,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var va=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xa=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ea(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ya=class extends Es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mc,endingEnd:mc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gc:r=t,a=2*e-n;break;case vc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gc:o=t,c=2*n-e;break;case vc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,A=(-1-d)*m+(1.5+d)*v+.5*g,M=d*m-d*v;for(let y=0;y!==a;++y)r[y]=p*o[h+y]+_*o[l+y]+A*o[c+y]+M*o[u+y];return r}},_a=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Aa=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ea(e,this.TimeBufferType),this.values=ea(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ea(t.times,Array),values:ea(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ya(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case ra:e=this.InterpolantFactoryMethodLinear;break;case na:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return ra;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&wp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===na,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=ra;var is=class extends Fn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Jr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};ba.prototype.ValueTypeName="color";var Ma=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Ma.prototype.ValueTypeName="number";var Sa=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ln.slerpFlat(r,0,o,l-a,o,l,c);return r}},mo=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}};mo.prototype.ValueTypeName="quaternion";mo.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Fn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Jr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};wa.prototype.ValueTypeName="vector";var Ta=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},$f=new Ta,Ea=class{constructor(t){this.manager=t!==void 0?t:$f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=class extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},go=class extends xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},dc=new Se,ef=new Z,nf=new Z,Ca=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ef.setFromMatrixPosition(t.matrixWorld),e.position.copy(ef),nf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nf),e.updateMatrixWorld(),dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var sf=new Se,Xr=new Z,pc=new Z,bc=class extends Ca{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Jt(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xr),pc.copy(n.position),pc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(pc),n.updateMatrixWorld(),s.makeTranslation(-Xr.x,-Xr.y,-Xr.z),sf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sf,n.coordinateSystem,n.reversedDepth)}},yr=class extends xr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Cs=class extends so{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mc=class extends Ca{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_r=class extends xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Mc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ra=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Yc="\\[\\]\\.:\\/",Tp=new RegExp("["+Yc+"]","g"),Zc="[^"+Yc+"]",Ep="[^"+Yc.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",Zc),Rp=/(WCOD+)?/.source.replace("WCOD",Ep),Pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),Ip=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),Lp=new RegExp("^"+Cp+Rp+Pp+Ip+"$"),Dp=["material","materials","bones","map"],Sc=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tp,"")}static parseTrackName(t){let e=Lp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Sc;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vx=new Float32Array(1);var rf=new Se,vo=class{constructor(t,e,n=0,s=1/0){this.ray=new dr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rf),this}intersectObject(t,e=!0,n=[]){return wc(t,this,n,e),n.sort(of),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)wc(t[s],this,n,e);return n.sort(of),n}};function of(i,t){return i.distance-t.distance}function wc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)wc(r[o],t,e,!0)}}function $c(i,t,e,n){let s=Up(n);switch(e){case Oc:return i*t;case Ha:return i*t/s.components*s.byteLength;case Wa:return i*t/s.components*s.byteLength;case Bc:return i*t*2/s.components*s.byteLength;case Xa:return i*t*2/s.components*s.byteLength;case zc:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case qa:return i*t*4/s.components*s.byteLength;case Ao:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:case Ja:return Math.max(i,16)*Math.max(t,8)/4;case Ya:case $a:return Math.max(i,8)*Math.max(t,8)/2;case ja:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pl:case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vl:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Up(i){switch(i){case Jn:case Dc:return{byteLength:1,components:1};case os:case Uc:case br:return{byteLength:2,components:1};case Va:case Ga:return{byteLength:2,components:4};case as:case ka:case On:return{byteLength:4,components:1};case Nc:case Fc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function yu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fp(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zp=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
#endif`,qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$p=`float G_BlinnPhong_Implicit( ) {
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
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
} // validated`,am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lm=`vec3 transformedNormal = objectNormal;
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
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",pm=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Um=`PhysicalMaterial material;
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
#endif`,Nm=`struct PhysicalMaterial {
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
}`,Fm=`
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qm=`#if defined( USE_POINTS_UV )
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
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$m=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,r0=`#ifdef USE_NORMALMAP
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
#endif`,o0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A0=`float getShadowMask() {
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
}`,b0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,S0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,T0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O0=`uniform sampler2D t2D;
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`#include <common>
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
}`,H0=`#if DEPTH_PACKING == 3200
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
}`,W0=`#define DISTANCE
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
}`,X0=`#define DISTANCE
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`uniform float scale;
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
}`,$0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,j0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,Q0=`#define LAMBERT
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
}`,tg=`#define MATCAP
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
}`,eg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,ag=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,cg=`#define TOON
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
}`,hg=`uniform float size;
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
}`,fg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,dg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Op,alphahash_pars_fragment:zp,alphamap_fragment:Bp,alphamap_pars_fragment:kp,alphatest_fragment:Vp,alphatest_pars_fragment:Gp,aomap_fragment:Hp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:qp,begin_vertex:Yp,beginnormal_vertex:Zp,bsdfs:$p,iridescence_fragment:Jp,bumpmap_pars_fragment:jp,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:tm,clipping_planes_vertex:em,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:sm,color_vertex:rm,common:om,cube_uv_reflection_fragment:am,defaultnormal_vertex:lm,displacementmap_pars_vertex:cm,displacementmap_vertex:hm,emissivemap_fragment:fm,emissivemap_pars_fragment:um,colorspace_fragment:dm,colorspace_pars_fragment:pm,envmap_fragment:mm,envmap_common_pars_fragment:gm,envmap_pars_fragment:vm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Rm,envmap_vertex:ym,fog_vertex:_m,fog_pars_vertex:Am,fog_fragment:bm,fog_pars_fragment:Mm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:wm,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:Em,lights_pars_begin:Cm,lights_toon_fragment:Pm,lights_toon_pars_fragment:Im,lights_phong_fragment:Lm,lights_phong_pars_fragment:Dm,lights_physical_fragment:Um,lights_physical_pars_fragment:Nm,lights_fragment_begin:Fm,lights_fragment_maps:Om,lights_fragment_end:zm,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Gm,map_fragment:Hm,map_pars_fragment:Wm,map_particle_fragment:Xm,map_particle_pars_fragment:qm,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:Zm,morphinstance_vertex:$m,morphcolor_vertex:Jm,morphnormal_vertex:jm,morphtarget_pars_vertex:Km,morphtarget_vertex:Qm,normal_fragment_begin:t0,normal_fragment_maps:e0,normal_pars_fragment:n0,normal_pars_vertex:i0,normal_vertex:s0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:o0,clearcoat_normal_fragment_maps:a0,clearcoat_pars_fragment:l0,iridescence_pars_fragment:c0,opaque_fragment:h0,packing:f0,premultiplied_alpha_fragment:u0,project_vertex:d0,dithering_fragment:p0,dithering_pars_fragment:m0,roughnessmap_fragment:g0,roughnessmap_pars_fragment:v0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:y0,shadowmap_vertex:_0,shadowmask_pars_fragment:A0,skinbase_vertex:b0,skinning_pars_vertex:M0,skinning_vertex:S0,skinnormal_vertex:w0,specularmap_fragment:T0,specularmap_pars_fragment:E0,tonemapping_fragment:C0,tonemapping_pars_fragment:R0,transmission_fragment:P0,transmission_pars_fragment:I0,uv_pars_fragment:L0,uv_pars_vertex:D0,uv_vertex:U0,worldpos_vertex:N0,background_vert:F0,background_frag:O0,backgroundCube_vert:z0,backgroundCube_frag:B0,cube_vert:k0,cube_frag:V0,depth_vert:G0,depth_frag:H0,distanceRGBA_vert:W0,distanceRGBA_frag:X0,equirect_vert:q0,equirect_frag:Y0,linedashed_vert:Z0,linedashed_frag:$0,meshbasic_vert:J0,meshbasic_frag:j0,meshlambert_vert:K0,meshlambert_frag:Q0,meshmatcap_vert:tg,meshmatcap_frag:eg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:og,meshphysical_frag:ag,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:hg,points_frag:fg,shadow_vert:ug,shadow_frag:dg,sprite_vert:pg,sprite_frag:mg},Ht={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},ci={basic:{uniforms:pn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:pn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new fe(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:pn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:pn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:pn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new fe(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:pn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:pn([Ht.points,Ht.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:pn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:pn([Ht.common,Ht.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:pn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:pn([Ht.sprite,Ht.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:pn([Ht.common,Ht.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:pn([Ht.lights,Ht.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};ci.physical={uniforms:pn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Al={r:0,b:0,g:0},Ls=new Dn,gg=new Se;function vg(i,t,e,n,s,r,o){let a=new fe(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(A){let M=A.isScene===!0?A.background:null;return M&&M.isTexture&&(M=(A.backgroundBlurriness>0?e:t).get(M)),M}function v(A){let M=!1,y=g(A);y===null?p(a,c):y&&y.isColor&&(p(y,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,M){let y=g(M);y&&(y.isCubeTexture||y.mapping===yo)?(h===void 0&&(h=new ie(new si(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Is(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ls.copy(M.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(Ls)),h.material.toneMapped=Te.getTransfer(y.colorSpace)!==Ne,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ie(new Ye(2,2),new Un({name:"BackgroundMaterial",uniforms:Is(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Te.getTransfer(y.colorSpace)!==Ne,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function p(A,M){A.getRGB(Al,Xc(i)),n.buffers.color.setClear(Al.r,Al.g,Al.b,M,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,M=1){a.set(A),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,p(a,c)},render:v,addToRenderList:m,dispose:_}}function xg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,P,N,O,B){let W=!1,F=u(O,N,P);r!==F&&(r=F,l(r.object)),W=d(S,O,N,B),W&&g(S,O,N,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(S,P,N,O),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,P,N){let O=N.wireframe===!0,B=n[S.id];B===void 0&&(B={},n[S.id]=B);let W=B[P.id];W===void 0&&(W={},B[P.id]=W);let F=W[O];return F===void 0&&(F=f(c()),W[O]=F),F}function f(S){let P=[],N=[],O=[];for(let B=0;B<e;B++)P[B]=0,N[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:O,object:S,attributes:{},index:null}}function d(S,P,N,O){let B=r.attributes,W=P.attributes,F=0,J=N.getAttributes();for(let k in J)if(J[k].location>=0){let ht=B[k],lt=W[k];if(lt===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor)),ht===void 0||ht.attribute!==lt||lt&&ht.data!==lt.data)return!0;F++}return r.attributesNum!==F||r.index!==O}function g(S,P,N,O){let B={},W=P.attributes,F=0,J=N.getAttributes();for(let k in J)if(J[k].location>=0){let ht=W[k];ht===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(ht=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(ht=S.instanceColor));let lt={};lt.attribute=ht,ht&&ht.data&&(lt.data=ht.data),B[k]=lt,F++}r.attributes=B,r.attributesNum=F,r.index=O}function v(){let S=r.newAttributes;for(let P=0,N=S.length;P<N;P++)S[P]=0}function m(S){p(S,0)}function p(S,P){let N=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;N[S]=1,O[S]===0&&(i.enableVertexAttribArray(S),O[S]=1),B[S]!==P&&(i.vertexAttribDivisor(S,P),B[S]=P)}function _(){let S=r.newAttributes,P=r.enabledAttributes;for(let N=0,O=P.length;N<O;N++)P[N]!==S[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function A(S,P,N,O,B,W,F){F===!0?i.vertexAttribIPointer(S,P,N,B,W):i.vertexAttribPointer(S,P,N,O,B,W)}function M(S,P,N,O){v();let B=O.attributes,W=N.getAttributes(),F=P.defaultAttributeValues;for(let J in W){let k=W[J];if(k.location>=0){let $=B[J];if($===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),$!==void 0){let ht=$.normalized,lt=$.itemSize,z=t.get($);if(z===void 0)continue;let q=z.buffer,j=z.type,ot=z.bytesPerElement,L=j===i.INT||j===i.UNSIGNED_INT||$.gpuType===ka;if($.isInterleavedBufferAttribute){let D=$.data,K=D.stride,ft=$.offset;if(D.isInstancedInterleavedBuffer){for(let ut=0;ut<k.locationSize;ut++)p(k.location+ut,D.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let ut=0;ut<k.locationSize;ut++)m(k.location+ut);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ut=0;ut<k.locationSize;ut++)A(k.location+ut,lt/k.locationSize,j,ht,K*ot,(ft+lt/k.locationSize*ut)*ot,L)}else{if($.isInstancedBufferAttribute){for(let D=0;D<k.locationSize;D++)p(k.location+D,$.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let D=0;D<k.locationSize;D++)m(k.location+D);i.bindBuffer(i.ARRAY_BUFFER,q);for(let D=0;D<k.locationSize;D++)A(k.location+D,lt/k.locationSize,j,ht,lt*ot,lt/k.locationSize*D*ot,L)}}else if(F!==void 0){let ht=F[J];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(k.location,ht);break;case 3:i.vertexAttrib3fv(k.location,ht);break;case 4:i.vertexAttrib4fv(k.location,ht);break;default:i.vertexAttrib1fv(k.location,ht)}}}}_()}function y(){C();for(let S in n){let P=n[S];for(let N in P){let O=P[N];for(let B in O)h(O[B].object),delete O[B];delete P[N]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let P=n[S.id];for(let N in P){let O=P[N];for(let B in O)h(O[B].object),delete O[B];delete P[N]}delete n[S.id]}function w(S){for(let P in n){let N=n[P];if(N[S.id]===void 0)continue;let O=N[S.id];for(let B in O)h(O[B].object),delete O[B];delete N[S.id]}}function C(){x(),o=!0,r!==s&&(r=s,l(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:x,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function yg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function _g(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==wn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let C=w===br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Jn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==On&&!C)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:M,vertexTextures:y,maxSamples:b}}function Ag(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ei,a=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,A=_*4,M=p.clippingState||null;c.value=M,M=h(g,f,A,d);for(let y=0;y!==A;++y)M[y]=e[y];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,M=d;A!==v;++A,M+=4)o.copy(u[A]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function bg(i){let t=new WeakMap;function e(o,a){return a===Ar?o.mapping=Rs:a===za&&(o.mapping=Ps),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ar||a===za)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ha(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Er=4,Jf=[.125,.215,.35,.446,.526,.582],Ns=20,Jc=new Cs,jf=new fe,jc=null,Kc=0,Qc=0,th=!1,Us=(1+Math.sqrt(5))/2,Tr=1/Us,Kf=[new Z(-Us,Tr,0),new Z(Us,Tr,0),new Z(-Tr,0,Us),new Z(Tr,0,Us),new Z(0,Us,-Tr),new Z(0,Us,Tr),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],Mg=new Z,Sl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Mg}=r;jc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jc,Kc,Qc),this._renderer.xr.enabled=th,t.scissorTest=!1,bl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:br,format:wn,colorSpace:bs,depthBuffer:!1},s=Qf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sg(r)),this._blurMaterial=wg(r,t,e)}return s}_compileMaterial(t){let e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,Jc)}_sceneToCubeUV(t,e,n,s,r){let c=new an(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(jf),u.toneMapping=Li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Ms({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new ie(new si,v),p=!1,_=t.background;_?_.isColor&&(v.color.copy(_),t.background=null,p=!0):(v.color.copy(jf),p=!0);for(let A=0;A<6;A++){let M=A%3;M===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[A],r.y,r.z)):M===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[A]));let y=this._cubeSize;bl(s,M*y,A>2?y:0,y,y),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Rs||t.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;bl(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Jc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Kf[(s-r-1)%Kf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ie(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ns-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ns;m>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ns}`);let p=[],_=0;for(let w=0;w<Ns;++w){let C=w/v,x=Math.exp(-C*C/2);p.push(x),w===0?_+=x:w<m&&(_+=2*x)}for(let w=0;w<p.length;w++)p[w]=p[w]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:A}=this;f.dTheta.value=g,f.mipInt.value=A-n;let M=this._sizeLods[s],y=3*M*(s>A-Er?s-A+Er:0),b=4*(this._cubeSize-M);bl(e,y,b,3*M,2*M),c.setRenderTarget(e),c.render(u,Jc)}};function Sg(i){let t=[],e=[],n=[],s=i,r=i-Er+1+Jf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Er?c=Jf[o-i+Er-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*d),A=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let b=0;b<d;b++){let w=b%3*2/3-1,C=b>2?0:-1,x=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];_.set(x,v*g*b),A.set(f,m*g*b);let S=[b,b,b,b,b,b];M.set(S,p*g*b)}let y=new Je;y.setAttribute("position",new _n(_,v)),y.setAttribute("uv",new _n(A,m)),y.setAttribute("faceIndex",new _n(M,p)),t.push(y),s>Er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Qf(i,t,e){let n=new ln(i,t,e);return n.texture.mapping=yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function wg(i,t,e){let n=new Float32Array(Ns),s=new Z(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hh(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function tu(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hh(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function eu(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function hh(){return`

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
	`}function Tg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ar||c===za,h=c===Rs||c===Ps;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Sl(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Sl(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Eg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Cg(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let A=0,M=_.length;A<M;A+=3){let y=_[A+0],b=_[A+1],w=_[A+2];f.push(y,b,b,w,w,y)}}else if(g!==void 0){let _=g.array;v=g.version;for(let A=0,M=_.length/3-1;A<M;A+=3){let y=A+0,b=A+1,w=A+2;f.push(y,b,b,w,w,y)}}else return;let m=new(Wc(f)?io:no)(f,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Rg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*v[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Pg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ig(i,t,e){let n=new WeakMap,s=new Ee;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let x=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],A=0;d===!0&&(A=1),g===!0&&(A=2),v===!0&&(A=3);let M=a.attributes.position.count*A,y=1;M>t.maxTextureSize&&(y=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*y*4*u),w=new to(b,M,y,u);w.type=On,w.needsUpdate=!0;let C=A*4;for(let S=0;S<u;S++){let P=m[S],N=p[S],O=_[S],B=M*y*4*S;for(let W=0;W<P.count;W++){let F=W*C;d===!0&&(s.fromBufferAttribute(P,W),b[B+F+0]=s.x,b[B+F+1]=s.y,b[B+F+2]=s.z,b[B+F+3]=0),g===!0&&(s.fromBufferAttribute(N,W),b[B+F+4]=s.x,b[B+F+5]=s.y,b[B+F+6]=s.z,b[B+F+7]=0),v===!0&&(s.fromBufferAttribute(O,W),b[B+F+8]=s.x,b[B+F+9]=s.y,b[B+F+10]=s.z,b[B+F+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new Jt(M,y)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Lg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var _u=new Sn,nu=new Ss(1,1),Au=new to,bu=new la,Mu=new ro,iu=[],su=[],ru=new Float32Array(16),ou=new Float32Array(9),au=new Float32Array(4);function Rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=iu[s];if(r===void 0&&(r=new Float32Array(s),iu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Tl(i,t){let e=su[t];e===void 0&&(e=new Int32Array(t),su[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function Og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(je(e,n))return;au.set(n),i.uniformMatrix2fv(this.addr,!1,au),Ke(e,n)}}function zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(je(e,n))return;ou.set(n),i.uniformMatrix3fv(this.addr,!1,ou),Ke(e,n)}}function Bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(je(e,n))return;ru.set(n),i.uniformMatrix4fv(this.addr,!1,ru),Ke(e,n)}}function kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function Wg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function Zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(nu.compareFunction=Vc,r=nu):r=_u,e.setTexture2D(t||r,s)}function $g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bu,s)}function Jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Mu,s)}function jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Au,s)}function Kg(i){switch(i){case 5126:return Dg;case 35664:return Ug;case 35665:return Ng;case 35666:return Fg;case 35674:return Og;case 35675:return zg;case 35676:return Bg;case 5124:case 35670:return kg;case 35667:case 35671:return Vg;case 35668:case 35672:return Gg;case 35669:case 35673:return Hg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return jg}}function Qg(i,t){i.uniform1fv(this.addr,t)}function t1(i,t){let e=Rr(t,this.size,2);i.uniform2fv(this.addr,e)}function e1(i,t){let e=Rr(t,this.size,3);i.uniform3fv(this.addr,e)}function n1(i,t){let e=Rr(t,this.size,4);i.uniform4fv(this.addr,e)}function i1(i,t){let e=Rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function s1(i,t){let e=Rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function r1(i,t){let e=Rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function o1(i,t){i.uniform1iv(this.addr,t)}function a1(i,t){i.uniform2iv(this.addr,t)}function l1(i,t){i.uniform3iv(this.addr,t)}function c1(i,t){i.uniform4iv(this.addr,t)}function h1(i,t){i.uniform1uiv(this.addr,t)}function f1(i,t){i.uniform2uiv(this.addr,t)}function u1(i,t){i.uniform3uiv(this.addr,t)}function d1(i,t){i.uniform4uiv(this.addr,t)}function p1(i,t,e){let n=this.cache,s=t.length,r=Tl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||_u,r[o])}function m1(i,t,e){let n=this.cache,s=t.length,r=Tl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bu,r[o])}function g1(i,t,e){let n=this.cache,s=t.length,r=Tl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Mu,r[o])}function v1(i,t,e){let n=this.cache,s=t.length,r=Tl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Au,r[o])}function x1(i){switch(i){case 5126:return Qg;case 35664:return t1;case 35665:return e1;case 35666:return n1;case 35674:return i1;case 35675:return s1;case 35676:return r1;case 5124:case 35670:return o1;case 35667:case 35671:return a1;case 35668:case 35672:return l1;case 35669:case 35673:return c1;case 5125:return h1;case 36294:return f1;case 36295:return u1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return v1}}var nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kg(e.type)}},ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x1(e.type)}},sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},eh=/(\w+)(\])?(\[|\.)?/g;function lu(i,t){i.seq.push(t),i.map[t.id]=t}function y1(i,t,e){let n=i.name,s=n.length;for(eh.lastIndex=0;;){let r=eh.exec(n),o=eh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){lu(e,l===void 0?new nh(a,i,t):new ih(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new sh(a),lu(e,u)),e=u}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);y1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function cu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _1=37297,A1=0;function b1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var hu=new ce;function M1(i){Te._getMatrix(hu,Te.workingColorSpace,i);let t=`mat3( ${hu.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case jr:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+b1(i.getShaderSource(t),a)}else return r}function S1(i,t){let e=M1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function w1(i,t){let e;switch(t){case Ef:e="Linear";break;case Cf:e="Reinhard";break;case Rf:e="Cineon";break;case Pf:e="ACESFilmic";break;case Lf:e="AgX";break;case Df:e="Neutral";break;case If:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ml=new Z;function T1(){Te.getLuminanceCoefficients(Ml);let i=Ml.x.toFixed(4),t=Ml.y.toFixed(4),e=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wo).join(`
`)}function C1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function R1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function wo(i){return i!==""}function uu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function du(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var P1=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(i){return i.replace(P1,L1)}var I1=new Map;function L1(i,t){let e=ue[t];if(e===void 0){let n=I1.get(t);if(n!==void 0)e=ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rh(e)}var D1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(i){return i.replace(D1,U1)}function U1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function N1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ec?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===cf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function F1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Ps:t="ENVMAP_TYPE_CUBE";break;case yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function O1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ps:t="ENVMAP_MODE_REFRACTION";break}return t}function z1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ic:t="ENVMAP_BLENDING_MULTIPLY";break;case wf:t="ENVMAP_BLENDING_MIX";break;case Tf:t="ENVMAP_BLENDING_ADD";break}return t}function B1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function k1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=N1(e),l=F1(e),h=O1(e),u=z1(e),f=B1(e),d=E1(e),g=C1(r),v=s.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wo).join(`
`),p.length>0&&(p+=`
`)):(m=[mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wo).join(`
`),p=[mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?ue.tonemapping_pars_fragment:"",e.toneMapping!==Li?w1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,S1("linearToOutputTexel",e.outputColorSpace),T1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wo).join(`
`)),o=rh(o),o=uu(o,e),o=du(o,e),a=rh(a),a=uu(a,e),a=du(a,e),o=pu(o),a=pu(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let A=_+m+o,M=_+p+a,y=cu(s,s.VERTEX_SHADER,A),b=cu(s,s.FRAGMENT_SHADER,M);s.attachShader(v,y),s.attachShader(v,b),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",O=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(b)||"",W=N.trim(),F=O.trim(),J=B.trim(),k=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,y,b);else{let ht=fu(s,y,"vertex"),lt=fu(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+ht+`
`+lt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(F===""||J==="")&&($=!1);$&&(P.diagnostics={runnable:k,programLog:W,vertexShader:{log:F,prefix:m},fragmentShader:{log:J,prefix:p}})}s.deleteShader(y),s.deleteShader(b),C=new Cr(s,v),x=R1(s,v)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,_1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=A1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=b,this}var V1=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ah(t),e.set(t,n)),n}},ah=class{constructor(t){this.id=V1++,this.code=t,this.usedTimes=0}};function G1(i,t,e,n,s,r,o){let a=new pr,c=new oh,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,P,N,O){let B=N.fog,W=O.geometry,F=x.isMeshStandardMaterial?N.environment:null,J=(x.isMeshStandardMaterial?e:t).get(x.envMap||F),k=J&&J.mapping===yo?J.image.height:null,$=g[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let ht=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,lt=ht!==void 0?ht.length:0,z=0;W.morphAttributes.position!==void 0&&(z=1),W.morphAttributes.normal!==void 0&&(z=2),W.morphAttributes.color!==void 0&&(z=3);let q,j,ot,L;if($){let xe=ci[$];q=xe.vertexShader,j=xe.fragmentShader}else q=x.vertexShader,j=x.fragmentShader,c.update(x),ot=c.getVertexShaderID(x),L=c.getFragmentShaderID(x);let D=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),ft=O.isInstancedMesh===!0,ut=O.isBatchedMesh===!0,xt=!!x.map,G=!!x.matcap,R=!!J,it=!!x.aoMap,nt=!!x.lightMap,st=!!x.bumpMap,V=!!x.normalMap,ct=!!x.displacementMap,Y=!!x.emissiveMap,mt=!!x.metalnessMap,dt=!!x.roughnessMap,gt=x.anisotropy>0,I=x.clearcoat>0,T=x.dispersion>0,H=x.iridescence>0,pt=x.sheen>0,yt=x.transmission>0,vt=gt&&!!x.anisotropyMap,Ut=I&&!!x.clearcoatMap,Tt=I&&!!x.clearcoatNormalMap,Vt=I&&!!x.clearcoatRoughnessMap,qt=H&&!!x.iridescenceMap,Et=H&&!!x.iridescenceThicknessMap,zt=pt&&!!x.sheenColorMap,Yt=pt&&!!x.sheenRoughnessMap,Bt=!!x.specularMap,Dt=!!x.specularColorMap,re=!!x.specularIntensityMap,Q=yt&&!!x.transmissionMap,Ct=yt&&!!x.thicknessMap,Nt=!!x.gradientMap,Gt=!!x.alphaMap,Rt=x.alphaTest>0,bt=!!x.alphaHash,Zt=!!x.extensions,oe=Li;x.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(oe=i.toneMapping);let we={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:q,fragmentShader:j,defines:x.defines,customVertexShaderID:ot,customFragmentShaderID:L,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:ut,batchingColor:ut&&O._colorsTexture!==null,instancing:ft,instancingColor:ft&&O.instanceColor!==null,instancingMorph:ft&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:D===null?i.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:bs,alphaToCoverage:!!x.alphaToCoverage,map:xt,matcap:G,envMap:R,envMapMode:R&&J.mapping,envMapCubeUVHeight:k,aoMap:it,lightMap:nt,bumpMap:st,normalMap:V,displacementMap:f&&ct,emissiveMap:Y,normalMapObjectSpace:V&&x.normalMapType===Of,normalMapTangentSpace:V&&x.normalMapType===kc,metalnessMap:mt,roughnessMap:dt,anisotropy:gt,anisotropyMap:vt,clearcoat:I,clearcoatMap:Ut,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Vt,dispersion:T,iridescence:H,iridescenceMap:qt,iridescenceThicknessMap:Et,sheen:pt,sheenColorMap:zt,sheenRoughnessMap:Yt,specularMap:Bt,specularColorMap:Dt,specularIntensityMap:re,transmission:yt,transmissionMap:Q,thicknessMap:Ct,gradientMap:Nt,opaque:x.transparent===!1&&x.blending===_s&&x.alphaToCoverage===!1,alphaMap:Gt,alphaTest:Rt,alphaHash:bt,combine:x.combine,mapUv:xt&&v(x.map.channel),aoMapUv:it&&v(x.aoMap.channel),lightMapUv:nt&&v(x.lightMap.channel),bumpMapUv:st&&v(x.bumpMap.channel),normalMapUv:V&&v(x.normalMap.channel),displacementMapUv:ct&&v(x.displacementMap.channel),emissiveMapUv:Y&&v(x.emissiveMap.channel),metalnessMapUv:mt&&v(x.metalnessMap.channel),roughnessMapUv:dt&&v(x.roughnessMap.channel),anisotropyMapUv:vt&&v(x.anisotropyMap.channel),clearcoatMapUv:Ut&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Vt&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&v(x.sheenRoughnessMap.channel),specularMapUv:Bt&&v(x.specularMap.channel),specularColorMapUv:Dt&&v(x.specularColorMap.channel),specularIntensityMapUv:re&&v(x.specularIntensityMap.channel),transmissionMapUv:Q&&v(x.transmissionMap.channel),thicknessMapUv:Ct&&v(x.thicknessMap.channel),alphaMapUv:Gt&&v(x.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(V||gt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(xt||Gt),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:K,skinning:O.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:z,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:xt&&x.map.isVideoTexture===!0&&Te.getTransfer(x.map.colorSpace)===Ne,decodeVideoTextureEmissive:Y&&x.emissiveMap.isVideoTexture===!0&&Te.getTransfer(x.emissiveMap.colorSpace)===Ne,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===me,flipSided:x.side===cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Zt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&x.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function p(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(_(S,x),A(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function _(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function A(x,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),x.push(a.mask)}function M(x){let S=g[x.type],P;if(S){let N=ci[S];P=Zf.clone(N.uniforms)}else P=x.uniforms;return P}function y(x,S){let P;for(let N=0,O=h.length;N<O;N++){let B=h[N];if(B.cacheKey===S){P=B,++P.usedTimes;break}}return P===void 0&&(P=new k1(i,S,x,r),h.push(P)),P}function b(x){if(--x.usedTimes===0){let S=h.indexOf(x);h[S]=h[h.length-1],h.pop(),x.destroy()}}function w(x){c.remove(x)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:y,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:C}}function H1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function W1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function gu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||W1),n.length>1&&n.sort(f||gu),s.length>1&&s.sort(f||gu)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function X1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new vu,i.set(n,[o])):s>=r.length?(o=new vu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function q1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new fe};break;case"SpotLight":e={position:new Z,direction:new Z,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function Y1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Z1=0;function $1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function J1(i){let t=new q1,e=Y1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Z);let s=new Z,r=new Se,o=new Se;function a(l){let h=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,_=0,A=0,M=0,y=0,b=0,w=0;l.sort($1);for(let x=0,S=l.length;x<S;x++){let P=l[x],N=P.color,O=P.intensity,B=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*O,u+=N.g*O,f+=N.b*O;else if(P.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(P.sh.coefficients[F],O);w++}else if(P.isDirectionalLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,k=e.get(P);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=P.shadow.matrix,_++}n.directional[d]=F,d++}else if(P.isSpotLight){let F=t.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(N).multiplyScalar(O),F.distance=B,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,n.spot[v]=F;let J=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,J.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[v]=J.matrix,P.castShadow){let k=e.get(P);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=W,M++}v++}else if(P.isRectAreaLight){let F=t.get(P);F.color.copy(N).multiplyScalar(O),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=F,m++}else if(P.isPointLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let J=P.shadow,k=e.get(P);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,k.shadowCameraNear=J.camera.near,k.shadowCameraFar=J.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=P.shadow.matrix,A++}n.point[g]=F,g++}else if(P.isHemisphereLight){let F=t.get(P);F.skyColor.copy(P.color).multiplyScalar(O),F.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==A||C.numSpotShadows!==M||C.numSpotMaps!==y||C.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=M+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,C.directionalLength=d,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=A,C.numSpotShadows=M,C.numSpotMaps=y,C.numLightProbes=w,n.version=Z1++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let A=l[p];if(A.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(A.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(A.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(A.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(A.width*.5,0,0),M.halfHeight.set(0,A.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(A.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(m),f++}else if(A.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(A.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function xu(i){let t=new J1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function j1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xu(i),t.set(s,[a])):r>=o.length?(a=new xu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var K1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q1=`uniform sampler2D shadow_pass;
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
}`;function tv(i,t,e){let n=new ns,s=new Jt,r=new Jt,o=new Ee,a=new va({depthPacking:Ff}),c=new xa,l={},h=e.maxTextureSize,u={[In]:cn,[cn]:In,[me]:me},f=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:K1,fragmentShader:Q1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Je;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ie(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ec;let p=this.type;this.render=function(b,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let x=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ii),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=p!==oi&&this.type===oi,B=p===oi&&this.type!==oi;for(let W=0,F=b.length;W<F;W++){let J=b[W],k=J.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let $=k.getFrameExtents();if(s.multiply($),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,k.mapSize.y=r.y)),k.map===null||O===!0||B===!0){let lt=this.type!==oi?{minFilter:Mn,magFilter:Mn}:{};k.map!==null&&k.map.dispose(),k.map=new ln(s.x,s.y,lt),k.map.texture.name=J.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let ht=k.getViewportCount();for(let lt=0;lt<ht;lt++){let z=k.getViewport(lt);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),N.viewport(o),k.updateMatrices(J,lt),n=k.getFrustum(),M(w,C,k.camera,J,this.type)}k.isPointLightShadow!==!0&&this.type===oi&&_(k,C),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,S,P)};function _(b,w){let C=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ln(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,C,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,C,d,v,null)}function A(b,w,C,x){let S=null,P=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)S=P;else if(S=C.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let N=S.uuid,O=w.uuid,B=l[N];B===void 0&&(B={},l[N]=B);let W=B[O];W===void 0&&(W=S.clone(),B[O]=W,w.addEventListener("dispose",y)),S=W}if(S.visible=w.visible,S.wireframe=w.wireframe,x===oi?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:u[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let N=i.properties.get(S);N.light=C}return S}function M(b,w,C,x,S){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===oi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let O=t.update(b),B=b.material;if(Array.isArray(B)){let W=O.groups;for(let F=0,J=W.length;F<J;F++){let k=W[F],$=B[k.materialIndex];if($&&$.visible){let ht=A(b,$,x,S);b.onBeforeShadow(i,b,w,C,O,ht,k),i.renderBufferDirect(C,null,O,ht,b,k),b.onAfterShadow(i,b,w,C,O,ht,k)}}}else if(B.visible){let W=A(b,B,x,S);b.onBeforeShadow(i,b,w,C,O,W,null),i.renderBufferDirect(C,null,O,W,b,null),b.onAfterShadow(i,b,w,C,O,W,null)}}let N=b.children;for(let O=0,B=N.length;O<B;O++)M(N[O],w,C,x,S)}function y(b){b.target.removeEventListener("dispose",y);for(let C in l){let x=l[C],S=b.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}var ev={[Ia]:La,[Da]:Fa,[Ua]:Oa,[As]:Na,[La]:Ia,[Fa]:Da,[Oa]:Ua,[Na]:As};function nv(i,t){function e(){let Q=!1,Ct=new Ee,Nt=null,Gt=new Ee(0,0,0,0);return{setMask:function(Rt){Nt!==Rt&&!Q&&(i.colorMask(Rt,Rt,Rt,Rt),Nt=Rt)},setLocked:function(Rt){Q=Rt},setClear:function(Rt,bt,Zt,oe,we){we===!0&&(Rt*=oe,bt*=oe,Zt*=oe),Ct.set(Rt,bt,Zt,oe),Gt.equals(Ct)===!1&&(i.clearColor(Rt,bt,Zt,oe),Gt.copy(Ct))},reset:function(){Q=!1,Nt=null,Gt.set(-1,0,0,0)}}}function n(){let Q=!1,Ct=!1,Nt=null,Gt=null,Rt=null;return{setReversed:function(bt){if(Ct!==bt){let Zt=t.get("EXT_clip_control");bt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),Ct=bt;let oe=Rt;Rt=null,this.setClear(oe)}},getReversed:function(){return Ct},setTest:function(bt){bt?D(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(bt){Nt!==bt&&!Q&&(i.depthMask(bt),Nt=bt)},setFunc:function(bt){if(Ct&&(bt=ev[bt]),Gt!==bt){switch(bt){case Ia:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Ua:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Fa:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Gt=bt}},setLocked:function(bt){Q=bt},setClear:function(bt){Rt!==bt&&(Ct&&(bt=1-bt),i.clearDepth(bt),Rt=bt)},reset:function(){Q=!1,Nt=null,Gt=null,Rt=null,Ct=!1}}}function s(){let Q=!1,Ct=null,Nt=null,Gt=null,Rt=null,bt=null,Zt=null,oe=null,we=null;return{setTest:function(xe){Q||(xe?D(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(xe){Ct!==xe&&!Q&&(i.stencilMask(xe),Ct=xe)},setFunc:function(xe,We,sn){(Nt!==xe||Gt!==We||Rt!==sn)&&(i.stencilFunc(xe,We,sn),Nt=xe,Gt=We,Rt=sn)},setOp:function(xe,We,sn){(bt!==xe||Zt!==We||oe!==sn)&&(i.stencilOp(xe,We,sn),bt=xe,Zt=We,oe=sn)},setLocked:function(xe){Q=xe},setClear:function(xe){we!==xe&&(i.clearStencil(xe),we=xe)},reset:function(){Q=!1,Ct=null,Nt=null,Gt=null,Rt=null,bt=null,Zt=null,oe=null,we=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,A=null,M=null,y=null,b=null,w=new fe(0,0,0),C=0,x=!1,S=null,P=null,N=null,O=null,B=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,J=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=J>=1):k.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=J>=2);let $=null,ht={},lt=i.getParameter(i.SCISSOR_BOX),z=i.getParameter(i.VIEWPORT),q=new Ee().fromArray(lt),j=new Ee().fromArray(z);function ot(Q,Ct,Nt,Gt){let Rt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(Q,bt),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<Nt;Zt++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,Gt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(Ct+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return bt}let L={};L[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),L[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),L[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),D(i.DEPTH_TEST),o.setFunc(As),st(!1),V(Tc),D(i.CULL_FACE),it(Ii);function D(Q){h[Q]!==!0&&(i.enable(Q),h[Q]=!0)}function K(Q){h[Q]!==!1&&(i.disable(Q),h[Q]=!1)}function ft(Q,Ct){return u[Q]!==Ct?(i.bindFramebuffer(Q,Ct),u[Q]=Ct,Q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ct),Q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ct),!0):!1}function ut(Q,Ct){let Nt=d,Gt=!1;if(Q){Nt=f.get(Ct),Nt===void 0&&(Nt=[],f.set(Ct,Nt));let Rt=Q.textures;if(Nt.length!==Rt.length||Nt[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Zt=Rt.length;bt<Zt;bt++)Nt[bt]=i.COLOR_ATTACHMENT0+bt;Nt.length=Rt.length,Gt=!0}}else Nt[0]!==i.BACK&&(Nt[0]=i.BACK,Gt=!0);Gt&&i.drawBuffers(Nt)}function xt(Q){return g!==Q?(i.useProgram(Q),g=Q,!0):!1}let G={[Qi]:i.FUNC_ADD,[hf]:i.FUNC_SUBTRACT,[ff]:i.FUNC_REVERSE_SUBTRACT};G[uf]=i.MIN,G[df]=i.MAX;let R={[Pa]:i.ZERO,[xo]:i.ONE,[pf]:i.SRC_COLOR,[kn]:i.SRC_ALPHA,[_f]:i.SRC_ALPHA_SATURATE,[xf]:i.DST_COLOR,[gf]:i.DST_ALPHA,[mf]:i.ONE_MINUS_SRC_COLOR,[ni]:i.ONE_MINUS_SRC_ALPHA,[yf]:i.ONE_MINUS_DST_COLOR,[vf]:i.ONE_MINUS_DST_ALPHA,[Af]:i.CONSTANT_COLOR,[bf]:i.ONE_MINUS_CONSTANT_COLOR,[Mf]:i.CONSTANT_ALPHA,[Sf]:i.ONE_MINUS_CONSTANT_ALPHA};function it(Q,Ct,Nt,Gt,Rt,bt,Zt,oe,we,xe){if(Q===Ii){v===!0&&(K(i.BLEND),v=!1);return}if(v===!1&&(D(i.BLEND),v=!0),Q!==ai){if(Q!==m||xe!==x){if((p!==Qi||M!==Qi)&&(i.blendEquation(i.FUNC_ADD),p=Qi,M=Qi),xe)switch(Q){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cc:i.blendFunc(i.ONE,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}_=null,A=null,y=null,b=null,w.set(0,0,0),C=0,m=Q,x=xe}return}Rt=Rt||Ct,bt=bt||Nt,Zt=Zt||Gt,(Ct!==p||Rt!==M)&&(i.blendEquationSeparate(G[Ct],G[Rt]),p=Ct,M=Rt),(Nt!==_||Gt!==A||bt!==y||Zt!==b)&&(i.blendFuncSeparate(R[Nt],R[Gt],R[bt],R[Zt]),_=Nt,A=Gt,y=bt,b=Zt),(oe.equals(w)===!1||we!==C)&&(i.blendColor(oe.r,oe.g,oe.b,we),w.copy(oe),C=we),m=Q,x=!1}function nt(Q,Ct){Q.side===me?K(i.CULL_FACE):D(i.CULL_FACE);let Nt=Q.side===cn;Ct&&(Nt=!Nt),st(Nt),Q.blending===_s&&Q.transparent===!1?it(Ii):it(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let Gt=Q.stencilWrite;a.setTest(Gt),Gt&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Y(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(Q){S!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),S=Q)}function V(Q){Q!==af?(D(i.CULL_FACE),Q!==P&&(Q===Tc?i.cullFace(i.BACK):Q===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),P=Q}function ct(Q){Q!==N&&(F&&i.lineWidth(Q),N=Q)}function Y(Q,Ct,Nt){Q?(D(i.POLYGON_OFFSET_FILL),(O!==Ct||B!==Nt)&&(i.polygonOffset(Ct,Nt),O=Ct,B=Nt)):K(i.POLYGON_OFFSET_FILL)}function mt(Q){Q?D(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function dt(Q){Q===void 0&&(Q=i.TEXTURE0+W-1),$!==Q&&(i.activeTexture(Q),$=Q)}function gt(Q,Ct,Nt){Nt===void 0&&($===null?Nt=i.TEXTURE0+W-1:Nt=$);let Gt=ht[Nt];Gt===void 0&&(Gt={type:void 0,texture:void 0},ht[Nt]=Gt),(Gt.type!==Q||Gt.texture!==Ct)&&($!==Nt&&(i.activeTexture(Nt),$=Nt),i.bindTexture(Q,Ct||L[Q]),Gt.type=Q,Gt.texture=Ct)}function I(){let Q=ht[$];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function pt(){try{i.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function yt(){try{i.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function vt(){try{i.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Tt(){try{i.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Vt(){try{i.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function qt(){try{i.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Et(){try{i.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function zt(Q){q.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),q.copy(Q))}function Yt(Q){j.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),j.copy(Q))}function Bt(Q,Ct){let Nt=l.get(Ct);Nt===void 0&&(Nt=new WeakMap,l.set(Ct,Nt));let Gt=Nt.get(Q);Gt===void 0&&(Gt=i.getUniformBlockIndex(Ct,Q.name),Nt.set(Q,Gt))}function Dt(Q,Ct){let Gt=l.get(Ct).get(Q);c.get(Ct)!==Gt&&(i.uniformBlockBinding(Ct,Gt,Q.__bindingPointIndex),c.set(Ct,Gt))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,ht={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,A=null,M=null,y=null,b=null,w=new fe(0,0,0),C=0,x=!1,S=null,P=null,N=null,O=null,B=null,q.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:D,disable:K,bindFramebuffer:ft,drawBuffers:ut,useProgram:xt,setBlending:it,setMaterial:nt,setFlipSided:st,setCullFace:V,setLineWidth:ct,setPolygonOffset:Y,setScissorTest:mt,activeTexture:dt,bindTexture:gt,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:H,texImage2D:qt,texImage3D:Et,updateUBOMapping:Bt,uniformBlockBinding:Dt,texStorage2D:Tt,texStorage3D:Vt,texSubImage2D:pt,texSubImage3D:yt,compressedTexSubImage2D:vt,compressedTexSubImage3D:Ut,scissor:zt,viewport:Yt,reset:re}}function iv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Jt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return d?new OffscreenCanvas(I,T):Qr("canvas")}function v(I,T,H){let pt=1,yt=gt(I);if((yt.width>H||yt.height>H)&&(pt=H/Math.max(yt.width,yt.height)),pt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let vt=Math.floor(pt*yt.width),Ut=Math.floor(pt*yt.height);u===void 0&&(u=g(vt,Ut));let Tt=T?g(vt,Ut):u;return Tt.width=vt,Tt.height=Ut,Tt.getContext("2d").drawImage(I,0,0,vt,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+vt+"x"+Ut+")."),Tt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(I,T,H,pt,yt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let vt=T;if(T===i.RED&&(H===i.FLOAT&&(vt=i.R32F),H===i.HALF_FLOAT&&(vt=i.R16F),H===i.UNSIGNED_BYTE&&(vt=i.R8)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(vt=i.R8UI),H===i.UNSIGNED_SHORT&&(vt=i.R16UI),H===i.UNSIGNED_INT&&(vt=i.R32UI),H===i.BYTE&&(vt=i.R8I),H===i.SHORT&&(vt=i.R16I),H===i.INT&&(vt=i.R32I)),T===i.RG&&(H===i.FLOAT&&(vt=i.RG32F),H===i.HALF_FLOAT&&(vt=i.RG16F),H===i.UNSIGNED_BYTE&&(vt=i.RG8)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(vt=i.RG8UI),H===i.UNSIGNED_SHORT&&(vt=i.RG16UI),H===i.UNSIGNED_INT&&(vt=i.RG32UI),H===i.BYTE&&(vt=i.RG8I),H===i.SHORT&&(vt=i.RG16I),H===i.INT&&(vt=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(vt=i.RGB8UI),H===i.UNSIGNED_SHORT&&(vt=i.RGB16UI),H===i.UNSIGNED_INT&&(vt=i.RGB32UI),H===i.BYTE&&(vt=i.RGB8I),H===i.SHORT&&(vt=i.RGB16I),H===i.INT&&(vt=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(vt=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(vt=i.RGBA16UI),H===i.UNSIGNED_INT&&(vt=i.RGBA32UI),H===i.BYTE&&(vt=i.RGBA8I),H===i.SHORT&&(vt=i.RGBA16I),H===i.INT&&(vt=i.RGBA32I)),T===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(vt=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(vt=i.R11F_G11F_B10F)),T===i.RGBA){let Ut=yt?jr:Te.getTransfer(pt);H===i.FLOAT&&(vt=i.RGBA32F),H===i.HALF_FLOAT&&(vt=i.RGBA16F),H===i.UNSIGNED_BYTE&&(vt=Ut===Ne?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(vt=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(vt=i.RGB5_A1)}return(vt===i.R16F||vt===i.R32F||vt===i.RG16F||vt===i.RG32F||vt===i.RGBA16F||vt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function M(I,T){let H;return I?T===null||T===as||T===Mr?H=i.DEPTH24_STENCIL8:T===On?H=i.DEPTH32F_STENCIL8:T===os&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===as||T===Mr?H=i.DEPTH_COMPONENT24:T===On?H=i.DEPTH_COMPONENT32F:T===os&&(H=i.DEPTH_COMPONENT16),H}function y(I,T){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Mn&&I.minFilter!==$n?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function b(I){let T=I.target;T.removeEventListener("dispose",b),C(T),T.isVideoTexture&&h.delete(T)}function w(I){let T=I.target;T.removeEventListener("dispose",w),S(T)}function C(I){let T=n.get(I);if(T.__webglInit===void 0)return;let H=I.source,pt=f.get(H);if(pt){let yt=pt[T.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&x(I),Object.keys(pt).length===0&&f.delete(H)}n.remove(I)}function x(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let H=I.source,pt=f.get(H);delete pt[T.__cacheKey],o.memory.textures--}function S(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(T.__webglFramebuffer[pt]))for(let yt=0;yt<T.__webglFramebuffer[pt].length;yt++)i.deleteFramebuffer(T.__webglFramebuffer[pt][yt]);else i.deleteFramebuffer(T.__webglFramebuffer[pt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[pt])}else{if(Array.isArray(T.__webglFramebuffer))for(let pt=0;pt<T.__webglFramebuffer.length;pt++)i.deleteFramebuffer(T.__webglFramebuffer[pt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let pt=0;pt<T.__webglColorRenderbuffer.length;pt++)T.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[pt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=I.textures;for(let pt=0,yt=H.length;pt<yt;pt++){let vt=n.get(H[pt]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),o.memory.textures--),n.remove(H[pt])}n.remove(I)}let P=0;function N(){P=0}function O(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function B(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function W(I,T){let H=n.get(I);if(I.isVideoTexture&&mt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let pt=I.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(H,I,T);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function F(I,T){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){L(H,I,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function J(I,T){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){L(H,I,T);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function k(I,T){let H=n.get(I);if(I.version>0&&H.__version!==I.version){D(H,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let $={[ia]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[sa]:i.MIRRORED_REPEAT},ht={[Mn]:i.NEAREST,[Uf]:i.NEAREST_MIPMAP_NEAREST,[_o]:i.NEAREST_MIPMAP_LINEAR,[$n]:i.LINEAR,[Ba]:i.LINEAR_MIPMAP_NEAREST,[rs]:i.LINEAR_MIPMAP_LINEAR},lt={[zf]:i.NEVER,[Wf]:i.ALWAYS,[Bf]:i.LESS,[Vc]:i.LEQUAL,[kf]:i.EQUAL,[Hf]:i.GEQUAL,[Vf]:i.GREATER,[Gf]:i.NOTEQUAL};function z(I,T){if(T.type===On&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===$n||T.magFilter===Ba||T.magFilter===_o||T.magFilter===rs||T.minFilter===$n||T.minFilter===Ba||T.minFilter===_o||T.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,$[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,$[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,$[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ht[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ht[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,lt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Mn||T.minFilter!==_o&&T.minFilter!==rs||T.type===On&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function q(I,T){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",b));let pt=T.source,yt=f.get(pt);yt===void 0&&(yt={},f.set(pt,yt));let vt=B(T);if(vt!==I.__cacheKey){yt[vt]===void 0&&(yt[vt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),yt[vt].usedTimes++;let Ut=yt[I.__cacheKey];Ut!==void 0&&(yt[I.__cacheKey].usedTimes--,Ut.usedTimes===0&&x(T)),I.__cacheKey=vt,I.__webglTexture=yt[vt].texture}return H}function j(I,T,H){return Math.floor(Math.floor(I/H)/T)}function ot(I,T,H,pt){let vt=I.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,H,pt,T.data);else{vt.sort((Et,zt)=>Et.start-zt.start);let Ut=0;for(let Et=1;Et<vt.length;Et++){let zt=vt[Ut],Yt=vt[Et],Bt=zt.start+zt.count,Dt=j(Yt.start,T.width,4),re=j(zt.start,T.width,4);Yt.start<=Bt+1&&Dt===re&&j(Yt.start+Yt.count-1,T.width,4)===Dt?zt.count=Math.max(zt.count,Yt.start+Yt.count-zt.start):(++Ut,vt[Ut]=Yt)}vt.length=Ut+1;let Tt=i.getParameter(i.UNPACK_ROW_LENGTH),Vt=i.getParameter(i.UNPACK_SKIP_PIXELS),qt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Et=0,zt=vt.length;Et<zt;Et++){let Yt=vt[Et],Bt=Math.floor(Yt.start/4),Dt=Math.ceil(Yt.count/4),re=Bt%T.width,Q=Math.floor(Bt/T.width),Ct=Dt,Nt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,re),i.pixelStorei(i.UNPACK_SKIP_ROWS,Q),e.texSubImage2D(i.TEXTURE_2D,0,re,Q,Ct,Nt,H,pt,T.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Tt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,qt)}}function L(I,T,H){let pt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pt=i.TEXTURE_3D);let yt=q(I,T),vt=T.source;e.bindTexture(pt,I.__webglTexture,i.TEXTURE0+H);let Ut=n.get(vt);if(vt.version!==Ut.__version||yt===!0){e.activeTexture(i.TEXTURE0+H);let Tt=Te.getPrimaries(Te.workingColorSpace),Vt=T.colorSpace===Di?null:Te.getPrimaries(T.colorSpace),qt=T.colorSpace===Di||Tt===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let Et=v(T.image,!1,s.maxTextureSize);Et=dt(T,Et);let zt=r.convert(T.format,T.colorSpace),Yt=r.convert(T.type),Bt=A(T.internalFormat,zt,Yt,T.colorSpace,T.isVideoTexture);z(pt,T);let Dt,re=T.mipmaps,Q=T.isVideoTexture!==!0,Ct=Ut.__version===void 0||yt===!0,Nt=vt.dataReady,Gt=y(T,Et);if(T.isDepthTexture)Bt=M(T.format===Sr,T.type),Ct&&(Q?e.texStorage2D(i.TEXTURE_2D,1,Bt,Et.width,Et.height):e.texImage2D(i.TEXTURE_2D,0,Bt,Et.width,Et.height,0,zt,Yt,null));else if(T.isDataTexture)if(re.length>0){Q&&Ct&&e.texStorage2D(i.TEXTURE_2D,Gt,Bt,re[0].width,re[0].height);for(let Rt=0,bt=re.length;Rt<bt;Rt++)Dt=re[Rt],Q?Nt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,Dt.width,Dt.height,zt,Yt,Dt.data):e.texImage2D(i.TEXTURE_2D,Rt,Bt,Dt.width,Dt.height,0,zt,Yt,Dt.data);T.generateMipmaps=!1}else Q?(Ct&&e.texStorage2D(i.TEXTURE_2D,Gt,Bt,Et.width,Et.height),Nt&&ot(T,Et,zt,Yt)):e.texImage2D(i.TEXTURE_2D,0,Bt,Et.width,Et.height,0,zt,Yt,Et.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Q&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Bt,re[0].width,re[0].height,Et.depth);for(let Rt=0,bt=re.length;Rt<bt;Rt++)if(Dt=re[Rt],T.format!==wn)if(zt!==null)if(Q){if(Nt)if(T.layerUpdates.size>0){let Zt=$c(Dt.width,Dt.height,T.format,T.type);for(let oe of T.layerUpdates){let we=Dt.data.subarray(oe*Zt/Dt.data.BYTES_PER_ELEMENT,(oe+1)*Zt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,oe,Dt.width,Dt.height,1,zt,we)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,Dt.width,Dt.height,Et.depth,zt,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,Bt,Dt.width,Dt.height,Et.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,Dt.width,Dt.height,Et.depth,zt,Yt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,Bt,Dt.width,Dt.height,Et.depth,0,zt,Yt,Dt.data)}else{Q&&Ct&&e.texStorage2D(i.TEXTURE_2D,Gt,Bt,re[0].width,re[0].height);for(let Rt=0,bt=re.length;Rt<bt;Rt++)Dt=re[Rt],T.format!==wn?zt!==null?Q?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,Dt.width,Dt.height,zt,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,Bt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?Nt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,Dt.width,Dt.height,zt,Yt,Dt.data):e.texImage2D(i.TEXTURE_2D,Rt,Bt,Dt.width,Dt.height,0,zt,Yt,Dt.data)}else if(T.isDataArrayTexture)if(Q){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Bt,Et.width,Et.height,Et.depth),Nt)if(T.layerUpdates.size>0){let Rt=$c(Et.width,Et.height,T.format,T.type);for(let bt of T.layerUpdates){let Zt=Et.data.subarray(bt*Rt/Et.data.BYTES_PER_ELEMENT,(bt+1)*Rt/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,bt,Et.width,Et.height,1,zt,Yt,Zt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,zt,Yt,Et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,Et.width,Et.height,Et.depth,0,zt,Yt,Et.data);else if(T.isData3DTexture)Q?(Ct&&e.texStorage3D(i.TEXTURE_3D,Gt,Bt,Et.width,Et.height,Et.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,zt,Yt,Et.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,Et.width,Et.height,Et.depth,0,zt,Yt,Et.data);else if(T.isFramebufferTexture){if(Ct)if(Q)e.texStorage2D(i.TEXTURE_2D,Gt,Bt,Et.width,Et.height);else{let Rt=Et.width,bt=Et.height;for(let Zt=0;Zt<Gt;Zt++)e.texImage2D(i.TEXTURE_2D,Zt,Bt,Rt,bt,0,zt,Yt,null),Rt>>=1,bt>>=1}}else if(re.length>0){if(Q&&Ct){let Rt=gt(re[0]);e.texStorage2D(i.TEXTURE_2D,Gt,Bt,Rt.width,Rt.height)}for(let Rt=0,bt=re.length;Rt<bt;Rt++)Dt=re[Rt],Q?Nt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,zt,Yt,Dt):e.texImage2D(i.TEXTURE_2D,Rt,Bt,zt,Yt,Dt);T.generateMipmaps=!1}else if(Q){if(Ct){let Rt=gt(Et);e.texStorage2D(i.TEXTURE_2D,Gt,Bt,Rt.width,Rt.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt,Yt,Et)}else e.texImage2D(i.TEXTURE_2D,0,Bt,zt,Yt,Et);m(T)&&p(pt),Ut.__version=vt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function D(I,T,H){if(T.image.length!==6)return;let pt=q(I,T),yt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let vt=n.get(yt);if(yt.version!==vt.__version||pt===!0){e.activeTexture(i.TEXTURE0+H);let Ut=Te.getPrimaries(Te.workingColorSpace),Tt=T.colorSpace===Di?null:Te.getPrimaries(T.colorSpace),Vt=T.colorSpace===Di||Ut===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let qt=T.isCompressedTexture||T.image[0].isCompressedTexture,Et=T.image[0]&&T.image[0].isDataTexture,zt=[];for(let bt=0;bt<6;bt++)!qt&&!Et?zt[bt]=v(T.image[bt],!0,s.maxCubemapSize):zt[bt]=Et?T.image[bt].image:T.image[bt],zt[bt]=dt(T,zt[bt]);let Yt=zt[0],Bt=r.convert(T.format,T.colorSpace),Dt=r.convert(T.type),re=A(T.internalFormat,Bt,Dt,T.colorSpace),Q=T.isVideoTexture!==!0,Ct=vt.__version===void 0||pt===!0,Nt=yt.dataReady,Gt=y(T,Yt);z(i.TEXTURE_CUBE_MAP,T);let Rt;if(qt){Q&&Ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,re,Yt.width,Yt.height);for(let bt=0;bt<6;bt++){Rt=zt[bt].mipmaps;for(let Zt=0;Zt<Rt.length;Zt++){let oe=Rt[Zt];T.format!==wn?Bt!==null?Q?Nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt,0,0,oe.width,oe.height,Bt,oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt,re,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt,0,0,oe.width,oe.height,Bt,Dt,oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt,re,oe.width,oe.height,0,Bt,Dt,oe.data)}}}else{if(Rt=T.mipmaps,Q&&Ct){Rt.length>0&&Gt++;let bt=gt(zt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,re,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Et){Q?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,zt[bt].width,zt[bt].height,Bt,Dt,zt[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,re,zt[bt].width,zt[bt].height,0,Bt,Dt,zt[bt].data);for(let Zt=0;Zt<Rt.length;Zt++){let we=Rt[Zt].image[bt].image;Q?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt+1,0,0,we.width,we.height,Bt,Dt,we.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt+1,re,we.width,we.height,0,Bt,Dt,we.data)}}else{Q?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Bt,Dt,zt[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,re,Bt,Dt,zt[bt]);for(let Zt=0;Zt<Rt.length;Zt++){let oe=Rt[Zt];Q?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt+1,0,0,Bt,Dt,oe.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt+1,re,Bt,Dt,oe.image[bt])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),vt.__version=yt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function K(I,T,H,pt,yt,vt){let Ut=r.convert(H.format,H.colorSpace),Tt=r.convert(H.type),Vt=A(H.internalFormat,Ut,Tt,H.colorSpace),qt=n.get(T),Et=n.get(H);if(Et.__renderTarget=T,!qt.__hasExternalTextures){let zt=Math.max(1,T.width>>vt),Yt=Math.max(1,T.height>>vt);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,vt,Vt,zt,Yt,T.depth,0,Ut,Tt,null):e.texImage2D(yt,vt,Vt,zt,Yt,0,Ut,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Y(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,yt,Et.__webglTexture,0,ct(T)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,yt,Et.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(I,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let pt=T.depthTexture,yt=pt&&pt.isDepthTexture?pt.type:null,vt=M(T.stencilBuffer,yt),Ut=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=ct(T);Y(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,vt,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,vt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,vt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,I)}else{let pt=T.textures;for(let yt=0;yt<pt.length;yt++){let vt=pt[yt],Ut=r.convert(vt.format,vt.colorSpace),Tt=r.convert(vt.type),Vt=A(vt.internalFormat,Ut,Tt,vt.colorSpace),qt=ct(T);H&&Y(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,Vt,T.width,T.height):Y(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,Vt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Vt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pt=n.get(T.depthTexture);pt.__renderTarget=T,(!pt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),W(T.depthTexture,0);let yt=pt.__webglTexture,vt=ct(T);if(T.depthTexture.format===cr)Y(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0);else if(T.depthTexture.format===Sr)Y(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function xt(I){let T=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let pt=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pt){let yt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pt.removeEventListener("dispose",yt)};pt.addEventListener("dispose",yt),T.__depthDisposeCallback=yt}T.__boundDepthTexture=pt}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let pt=I.texture.mipmaps;pt&&pt.length>0?ut(T.__webglFramebuffer[0],I):ut(T.__webglFramebuffer,I)}else if(H){T.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[pt]),T.__webglDepthbuffer[pt]===void 0)T.__webglDepthbuffer[pt]=i.createRenderbuffer(),ft(T.__webglDepthbuffer[pt],I,!1);else{let yt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,vt)}}else{let pt=I.texture.mipmaps;if(pt&&pt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ft(T.__webglDepthbuffer,I,!1);else{let yt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,vt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function G(I,T,H){let pt=n.get(I);T!==void 0&&K(pt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&xt(I)}function R(I){let T=I.texture,H=n.get(I),pt=n.get(T);I.addEventListener("dispose",w);let yt=I.textures,vt=I.isWebGLCubeRenderTarget===!0,Ut=yt.length>1;if(Ut||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=T.version,o.memory.textures++),vt){H.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[Tt]=[];for(let Vt=0;Vt<T.mipmaps.length;Vt++)H.__webglFramebuffer[Tt][Vt]=i.createFramebuffer()}else H.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let Tt=0;Tt<T.mipmaps.length;Tt++)H.__webglFramebuffer[Tt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let Tt=0,Vt=yt.length;Tt<Vt;Tt++){let qt=n.get(yt[Tt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Y(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Tt=0;Tt<yt.length;Tt++){let Vt=yt[Tt];H.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Tt]);let qt=r.convert(Vt.format,Vt.colorSpace),Et=r.convert(Vt.type),zt=A(Vt.internalFormat,qt,Et,Vt.colorSpace,I.isXRRenderTarget===!0),Yt=ct(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,zt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,H.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),z(i.TEXTURE_CUBE_MAP,T);for(let Tt=0;Tt<6;Tt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Vt=0;Vt<T.mipmaps.length;Vt++)K(H.__webglFramebuffer[Tt][Vt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Vt);else K(H.__webglFramebuffer[Tt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);m(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let Tt=0,Vt=yt.length;Tt<Vt;Tt++){let qt=yt[Tt],Et=n.get(qt),zt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(zt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(zt,Et.__webglTexture),z(zt,qt),K(H.__webglFramebuffer,I,qt,i.COLOR_ATTACHMENT0+Tt,zt,0),m(qt)&&p(zt)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Tt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,pt.__webglTexture),z(Tt,T),T.mipmaps&&T.mipmaps.length>0)for(let Vt=0;Vt<T.mipmaps.length;Vt++)K(H.__webglFramebuffer[Vt],I,T,i.COLOR_ATTACHMENT0,Tt,Vt);else K(H.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,Tt,0);m(T)&&p(Tt),e.unbindTexture()}I.depthBuffer&&xt(I)}function it(I){let T=I.textures;for(let H=0,pt=T.length;H<pt;H++){let yt=T[H];if(m(yt)){let vt=_(I),Ut=n.get(yt).__webglTexture;e.bindTexture(vt,Ut),p(vt),e.unbindTexture()}}}let nt=[],st=[];function V(I){if(I.samples>0){if(Y(I)===!1){let T=I.textures,H=I.width,pt=I.height,yt=i.COLOR_BUFFER_BIT,vt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(I),Tt=T.length>1;if(Tt)for(let qt=0;qt<T.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);let Vt=I.texture.mipmaps;Vt&&Vt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let qt=0;qt<T.length;qt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[qt]);let Et=n.get(T[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,H,pt,0,0,H,pt,yt,i.NEAREST),c===!0&&(nt.length=0,st.length=0,nt.push(i.COLOR_ATTACHMENT0+qt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(nt.push(vt),st.push(vt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,st)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let qt=0;qt<T.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[qt]);let Et=n.get(T[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ct(I){return Math.min(s.maxSamples,I.samples)}function Y(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function mt(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function dt(I,T){let H=I.colorSpace,pt=I.format,yt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==bs&&H!==Di&&(Te.getTransfer(H)===Ne?(pt!==wn||yt!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function gt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=F,this.setTexture3D=J,this.setTextureCube=k,this.rebindTextures=G,this.setupRenderTarget=R,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=V,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Y}function sv(i,t){function e(n,s=Di){let r,o=Te.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return i.BYTE;if(n===Uc)return i.SHORT;if(n===os)return i.UNSIGNED_SHORT;if(n===ka)return i.INT;if(n===as)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===br)return i.HALF_FLOAT;if(n===Oc)return i.ALPHA;if(n===zc)return i.RGB;if(n===wn)return i.RGBA;if(n===cr)return i.DEPTH_COMPONENT;if(n===Sr)return i.DEPTH_STENCIL;if(n===Ha)return i.RED;if(n===Wa)return i.RED_INTEGER;if(n===Bc)return i.RG;if(n===Xa)return i.RG_INTEGER;if(n===qa)return i.RGBA_INTEGER;if(n===Ao||n===bo||n===Mo||n===So)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Za||n===$a||n===Ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ja||n===Ka||n===Qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ja||n===Ka)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qa)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===fl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pl||n===ml||n===gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pl)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vl||n===xl||n===yl||n===_l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ov=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ao(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Un({vertexShader:rv,fragmentShader:ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends Si{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new lh,p={},_=e.getContextAttributes(),A=null,M=null,y=[],b=[],w=new Jt,C=null,x=new an;x.viewport=new Ee;let S=new an;S.viewport=new Ee;let P=[x,S],N=new Ra,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let D=y[L];return D===void 0&&(D=new mr,y[L]=D),D.getTargetRaySpace()},this.getControllerGrip=function(L){let D=y[L];return D===void 0&&(D=new mr,y[L]=D),D.getGripSpace()},this.getHand=function(L){let D=y[L];return D===void 0&&(D=new mr,y[L]=D),D.getHandSpace()};function W(L){let D=b.indexOf(L.inputSource);if(D===-1)return;let K=y[D];K!==void 0&&(K.update(L.inputSource,L.frame,l||o),K.dispatchEvent({type:L.type,data:L.inputSource}))}function F(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",J);for(let L=0;L<y.length;L++){let D=b[L];D!==null&&(b[L]=null,y[L].disconnect(D))}O=null,B=null,m.reset();for(let L in p)delete p[L];t.setRenderTarget(A),d=null,f=null,u=null,s=null,M=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",F),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,ft=null,ut=null;_.depth&&(ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=_.stencil?Sr:cr,ft=_.stencil?Mr:as);let xt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new ln(f.textureWidth,f.textureHeight,{format:wn,type:Jn,depthTexture:new Ss(f.textureWidth,f.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let K={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new ln(d.framebufferWidth,d.framebufferHeight,{format:wn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(L){for(let D=0;D<L.removed.length;D++){let K=L.removed[D],ft=b.indexOf(K);ft>=0&&(b[ft]=null,y[ft].disconnect(K))}for(let D=0;D<L.added.length;D++){let K=L.added[D],ft=b.indexOf(K);if(ft===-1){for(let xt=0;xt<y.length;xt++)if(xt>=b.length){b.push(K),ft=xt;break}else if(b[xt]===null){b[xt]=K,ft=xt;break}if(ft===-1)break}let ut=y[ft];ut&&ut.connect(K)}}let k=new Z,$=new Z;function ht(L,D,K){k.setFromMatrixPosition(D.matrixWorld),$.setFromMatrixPosition(K.matrixWorld);let ft=k.distanceTo($),ut=D.projectionMatrix.elements,xt=K.projectionMatrix.elements,G=ut[14]/(ut[10]-1),R=ut[14]/(ut[10]+1),it=(ut[9]+1)/ut[5],nt=(ut[9]-1)/ut[5],st=(ut[8]-1)/ut[0],V=(xt[8]+1)/xt[0],ct=G*st,Y=G*V,mt=ft/(-st+V),dt=mt*-st;if(D.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(dt),L.translateZ(mt),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),ut[10]===-1)L.projectionMatrix.copy(D.projectionMatrix),L.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{let gt=G+mt,I=R+mt,T=ct-dt,H=Y+(ft-dt),pt=it*R/I*gt,yt=nt*R/I*gt;L.projectionMatrix.makePerspective(T,H,pt,yt,gt,I),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function lt(L,D){D===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(D.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let D=L.near,K=L.far;m.texture!==null&&(m.depthNear>0&&(D=m.depthNear),m.depthFar>0&&(K=m.depthFar)),N.near=S.near=x.near=D,N.far=S.far=x.far=K,(O!==N.near||B!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,B=N.far),N.layers.mask=L.layers.mask|6,x.layers.mask=N.layers.mask&3,S.layers.mask=N.layers.mask&5;let ft=L.parent,ut=N.cameras;lt(N,ft);for(let xt=0;xt<ut.length;xt++)lt(ut[xt],ft);ut.length===2?ht(N,x,S):N.projectionMatrix.copy(x.projectionMatrix),z(L,N,ft)};function z(L,D,K){K===null?L.matrix.copy(D.matrixWorld):(L.matrix.copy(K.matrixWorld),L.matrix.invert(),L.matrix.multiply(D.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(D.projectionMatrix),L.projectionMatrixInverse.copy(D.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=hr*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(L){c=L,f!==null&&(f.fixedFoveation=L),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=L)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(L){return p[L]};let q=null;function j(L,D){if(h=D.getViewerPose(l||o),g=D,h!==null){let K=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let ft=!1;K.length!==N.cameras.length&&(N.cameras.length=0,ft=!0);for(let R=0;R<K.length;R++){let it=K[R],nt=null;if(d!==null)nt=d.getViewport(it);else{let V=u.getViewSubImage(f,it);nt=V.viewport,R===0&&(t.setRenderTargetTextures(M,V.colorTexture,V.depthStencilTexture),t.setRenderTarget(M))}let st=P[R];st===void 0&&(st=new an,st.layers.enable(R),st.viewport=new Ee,P[R]=st),st.matrix.fromArray(it.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(it.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(nt.x,nt.y,nt.width,nt.height),R===0&&(N.matrix.copy(st.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ft===!0&&N.cameras.push(st)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let R=u.getDepthInformation(K[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(ut&&ut.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let R=0;R<K.length;R++){let it=K[R].camera;if(it){let nt=p[it];nt||(nt=new ao,p[it]=nt);let st=u.getCameraImage(it);nt.sourceTexture=st}}}}for(let K=0;K<y.length;K++){let ft=b[K],ut=y[K];ft!==null&&ut!==void 0&&ut.update(ft,D,l||o)}q&&q(L,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),g=null}let ot=new yu;ot.setAnimationLoop(j),this.setAnimationLoop=function(L){q=L},this.dispose=function(){}}},Ds=new Dn,av=new Se;function lv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,A,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,A):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),A=_.envMap,M=_.envMapRotation;A&&(m.envMap.value=A,Ds.copy(M),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),m.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(Ds)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=A*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,A){let M=A.program;n.uniformBlockBinding(_,M)}function l(_,A){let M=s[_.id];M===void 0&&(g(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",m));let y=A.program;n.updateUBOMapping(_,y);let b=t.render.frame;r[_.id]!==b&&(f(_),r[_.id]=b)}function h(_){let A=u();_.__bindingPointIndex=A;let M=i.createBuffer(),y=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,M),M}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let A=s[_.id],M=_.uniforms,y=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let b=0,w=M.length;b<w;b++){let C=Array.isArray(M[b])?M[b]:[M[b]];for(let x=0,S=C.length;x<S;x++){let P=C[x];if(d(P,b,x,y)===!0){let N=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],B=0;for(let W=0;W<O.length;W++){let F=O[W],J=v(F);typeof F=="number"||typeof F=="boolean"?(P.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,N+B,P.__data)):F.isMatrix3?(P.__data[0]=F.elements[0],P.__data[1]=F.elements[1],P.__data[2]=F.elements[2],P.__data[3]=0,P.__data[4]=F.elements[3],P.__data[5]=F.elements[4],P.__data[6]=F.elements[5],P.__data[7]=0,P.__data[8]=F.elements[6],P.__data[9]=F.elements[7],P.__data[10]=F.elements[8],P.__data[11]=0):(F.toArray(P.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,A,M,y){let b=_.value,w=A+"_"+M;if(y[w]===void 0)return typeof b=="number"||typeof b=="boolean"?y[w]=b:y[w]=b.clone(),!0;{let C=y[w];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return y[w]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(_){let A=_.uniforms,M=0,y=16;for(let w=0,C=A.length;w<C;w++){let x=Array.isArray(A[w])?A[w]:[A[w]];for(let S=0,P=x.length;S<P;S++){let N=x[S],O=Array.isArray(N.value)?N.value:[N.value];for(let B=0,W=O.length;B<W;B++){let F=O[B],J=v(F),k=M%y,$=k%J.boundary,ht=k+$;M+=$,ht!==0&&y-ht<J.storage&&(M+=y-ht),N.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=J.storage}}}let b=M%y;return b>0&&(M+=y-b),_.__size=M,_.__cache={},this}function v(_){let A={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(A.boundary=4,A.storage=4):_.isVector2?(A.boundary=8,A.storage=8):_.isVector3||_.isColor?(A.boundary=16,A.storage=12):_.isVector4?(A.boundary=16,A.storage=16):_.isMatrix3?(A.boundary=48,A.storage=48):_.isMatrix4?(A.boundary=64,A.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),A}function m(_){let A=_.target;A.removeEventListener("dispose",m);let M=o.indexOf(A.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var wl=class{constructor(t={}){let{canvas:e=Xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,_=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,y=!1;this._outputColorSpace=Pn;let b=0,w=0,C=null,x=-1,S=null,P=new Ee,N=new Ee,O=null,B=new fe(0),W=0,F=e.width,J=e.height,k=1,$=null,ht=null,lt=new Ee(0,0,F,J),z=new Ee(0,0,F,J),q=!1,j=new ns,ot=!1,L=!1,D=new Se,K=new Z,ft=new Ee,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function G(){return C===null?k:1}let R=n;function it(E,U){return e.getContext(E,U)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),R===null){let U="webgl2";if(R=it(U,E),R===null)throw it(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let nt,st,V,ct,Y,mt,dt,gt,I,T,H,pt,yt,vt,Ut,Tt,Vt,qt,Et,zt,Yt,Bt,Dt,re;function Q(){nt=new Eg(R),nt.init(),Bt=new sv(R,nt),st=new _g(R,nt,t,Bt),V=new nv(R,nt),st.reversedDepthBuffer&&f&&V.buffers.depth.setReversed(!0),ct=new Pg(R),Y=new H1,mt=new iv(R,nt,V,Y,st,Bt,ct),dt=new bg(M),gt=new Tg(M),I=new Fp(R),Dt=new xg(R,I),T=new Cg(R,I,ct,Dt),H=new Lg(R,T,I,ct),Et=new Ig(R,st,mt),Tt=new Ag(Y),pt=new G1(M,dt,gt,nt,st,Dt,Tt),yt=new lv(M,Y),vt=new X1,Ut=new j1(nt),qt=new vg(M,dt,gt,V,H,d,c),Vt=new tv(M,H,st),re=new cv(R,ct,st,V),zt=new yg(R,nt,ct),Yt=new Rg(R,nt,ct),ct.programs=pt.programs,M.capabilities=st,M.extensions=nt,M.properties=Y,M.renderLists=vt,M.shadowMap=Vt,M.state=V,M.info=ct}Q();let Ct=new ch(M,R);this.xr=Ct,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let E=nt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=nt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(E){E!==void 0&&(k=E,this.setSize(F,J,!1))},this.getSize=function(E){return E.set(F,J)},this.setSize=function(E,U,X=!0){if(Ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=E,J=U,e.width=Math.floor(E*k),e.height=Math.floor(U*k),X===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(F*k,J*k).floor()},this.setDrawingBufferSize=function(E,U,X){F=E,J=U,k=X,e.width=Math.floor(E*X),e.height=Math.floor(U*X),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(lt)},this.setViewport=function(E,U,X,rt){E.isVector4?lt.set(E.x,E.y,E.z,E.w):lt.set(E,U,X,rt),V.viewport(P.copy(lt).multiplyScalar(k).round())},this.getScissor=function(E){return E.copy(z)},this.setScissor=function(E,U,X,rt){E.isVector4?z.set(E.x,E.y,E.z,E.w):z.set(E,U,X,rt),V.scissor(N.copy(z).multiplyScalar(k).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(E){V.setScissorTest(q=E)},this.setOpaqueSort=function(E){$=E},this.setTransparentSort=function(E){ht=E},this.getClearColor=function(E){return E.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,X=!0){let rt=0;if(E){let et=!1;if(C!==null){let _t=C.texture.format;et=_t===qa||_t===Xa||_t===Wa}if(et){let _t=C.texture.type,wt=_t===Jn||_t===as||_t===os||_t===Mr||_t===Va||_t===Ga,Mt=qt.getClearColor(),Ft=qt.getClearAlpha(),Wt=Mt.r,Qt=Mt.g,$t=Mt.b;wt?(g[0]=Wt,g[1]=Qt,g[2]=$t,g[3]=Ft,R.clearBufferuiv(R.COLOR,0,g)):(v[0]=Wt,v[1]=Qt,v[2]=$t,v[3]=Ft,R.clearBufferiv(R.COLOR,0,v))}else rt|=R.COLOR_BUFFER_BIT}U&&(rt|=R.DEPTH_BUFFER_BIT),X&&(rt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),qt.dispose(),vt.dispose(),Ut.dispose(),Y.dispose(),dt.dispose(),gt.dispose(),H.dispose(),Dt.dispose(),re.dispose(),pt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",sn),Ct.removeEventListener("sessionend",En),bn.stop()};function Nt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let E=ct.autoReset,U=Vt.enabled,X=Vt.autoUpdate,rt=Vt.needsUpdate,et=Vt.type;Q(),ct.autoReset=E,Vt.enabled=U,Vt.autoUpdate=X,Vt.needsUpdate=rt,Vt.type=et}function Rt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function bt(E){let U=E.target;U.removeEventListener("dispose",bt),Zt(U)}function Zt(E){oe(E),Y.remove(E)}function oe(E){let U=Y.get(E).programs;U!==void 0&&(U.forEach(function(X){pt.releaseProgram(X)}),E.isShaderMaterial&&pt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,X,rt,et,_t){U===null&&(U=ut);let wt=et.isMesh&&et.matrixWorld.determinant()<0,Mt=It(E,U,X,rt,et);V.setMaterial(rt,wt);let Ft=X.index,Wt=1;if(rt.wireframe===!0){if(Ft=T.getWireframeAttribute(X),Ft===void 0)return;Wt=2}let Qt=X.drawRange,$t=X.attributes.position,le=Qt.start*Wt,se=(Qt.start+Qt.count)*Wt;_t!==null&&(le=Math.max(le,_t.start*Wt),se=Math.min(se,(_t.start+_t.count)*Wt)),Ft!==null?(le=Math.max(le,0),se=Math.min(se,Ft.count)):$t!=null&&(le=Math.max(le,0),se=Math.min(se,$t.count));let De=se-le;if(De<0||De===1/0)return;Dt.setup(et,rt,Mt,X,Ft);let Pe,Ie=zt;if(Ft!==null&&(Pe=I.get(Ft),Ie=Yt,Ie.setIndex(Pe)),et.isMesh)rt.wireframe===!0?(V.setLineWidth(rt.wireframeLinewidth*G()),Ie.setMode(R.LINES)):Ie.setMode(R.TRIANGLES);else if(et.isLine){let ee=rt.linewidth;ee===void 0&&(ee=1),V.setLineWidth(ee*G()),et.isLineSegments?Ie.setMode(R.LINES):et.isLineLoop?Ie.setMode(R.LINE_LOOP):Ie.setMode(R.LINE_STRIP)}else et.isPoints?Ie.setMode(R.POINTS):et.isSprite&&Ie.setMode(R.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ie.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))Ie.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let ee=et._multiDrawStarts,Oe=et._multiDrawCounts,ye=et._multiDrawCount,xn=Ft?I.get(Ft).bytesPerElement:1,Wn=Y.get(rt).currentProgram.getUniforms();for(let Xe=0;Xe<ye;Xe++)Wn.setValue(R,"_gl_DrawID",Xe),Ie.render(ee[Xe]/xn,Oe[Xe])}else if(et.isInstancedMesh)Ie.renderInstances(le,De,et.count);else if(X.isInstancedBufferGeometry){let ee=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Oe=Math.min(X.instanceCount,ee);Ie.renderInstances(le,De,Oe)}else Ie.render(le,De)};function we(E,U,X){E.transparent===!0&&E.side===me&&E.forceSinglePass===!1?(E.side=cn,E.needsUpdate=!0,at(E,U,X),E.side=In,E.needsUpdate=!0,at(E,U,X),E.side=me):at(E,U,X)}this.compile=function(E,U,X=null){X===null&&(X=E),p=Ut.get(X),p.init(U),A.push(p),X.traverseVisible(function(et){et.isLight&&et.layers.test(U.layers)&&(p.pushLight(et),et.castShadow&&p.pushShadow(et))}),E!==X&&E.traverseVisible(function(et){et.isLight&&et.layers.test(U.layers)&&(p.pushLight(et),et.castShadow&&p.pushShadow(et))}),p.setupLights();let rt=new Set;return E.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let _t=et.material;if(_t)if(Array.isArray(_t))for(let wt=0;wt<_t.length;wt++){let Mt=_t[wt];we(Mt,X,et),rt.add(Mt)}else we(_t,X,et),rt.add(_t)}),p=A.pop(),rt},this.compileAsync=function(E,U,X=null){let rt=this.compile(E,U,X);return new Promise(et=>{function _t(){if(rt.forEach(function(wt){Y.get(wt).currentProgram.isReady()&&rt.delete(wt)}),rt.size===0){et(E);return}setTimeout(_t,10)}nt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let xe=null;function We(E){xe&&xe(E)}function sn(){bn.stop()}function En(){bn.start()}let bn=new yu;bn.setAnimationLoop(We),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(E){xe=E,Ct.setAnimationLoop(E),E===null?bn.stop():bn.start()},Ct.addEventListener("sessionstart",sn),Ct.addEventListener("sessionend",En),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(U),U=Ct.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,U,C),p=Ut.get(E,A.length),p.init(U),A.push(p),D.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),j.setFromProjectionMatrix(D,Zn,U.reversedDepth),L=this.localClippingEnabled,ot=Tt.init(this.clippingPlanes,L),m=vt.get(E,_.length),m.init(),_.push(m),Ct.enabled===!0&&Ct.isPresenting===!0){let _t=M.xr.getDepthSensingMesh();_t!==null&&Kn(_t,U,-1/0,M.sortObjects)}Kn(E,U,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort($,ht),xt=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,xt&&qt.addToRenderList(m,E),this.info.render.frame++,ot===!0&&Tt.beginShadows();let X=p.state.shadowsArray;Vt.render(X,E,U),ot===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let rt=m.opaque,et=m.transmissive;if(p.setupLights(),U.isArrayCamera){let _t=U.cameras;if(et.length>0)for(let wt=0,Mt=_t.length;wt<Mt;wt++){let Ft=_t[wt];Ys(rt,et,E,Ft)}xt&&qt.render(E);for(let wt=0,Mt=_t.length;wt<Mt;wt++){let Ft=_t[wt];Vi(m,E,Ft,Ft.viewport)}}else et.length>0&&Ys(rt,et,E,U),xt&&qt.render(E),Vi(m,E,U);C!==null&&w===0&&(mt.updateMultisampleRenderTarget(C),mt.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(M,E,U),Dt.resetDefaultState(),x=-1,S=null,A.pop(),A.length>0?(p=A[A.length-1],ot===!0&&Tt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Kn(E,U,X,rt){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||j.intersectsSprite(E)){rt&&ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(D);let wt=H.update(E),Mt=E.material;Mt.visible&&m.push(E,wt,Mt,X,ft.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||j.intersectsObject(E))){let wt=H.update(E),Mt=E.material;if(rt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ft.copy(E.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ft.copy(wt.boundingSphere.center)),ft.applyMatrix4(E.matrixWorld).applyMatrix4(D)),Array.isArray(Mt)){let Ft=wt.groups;for(let Wt=0,Qt=Ft.length;Wt<Qt;Wt++){let $t=Ft[Wt],le=Mt[$t.materialIndex];le&&le.visible&&m.push(E,wt,le,X,ft.z,$t)}}else Mt.visible&&m.push(E,wt,Mt,X,ft.z,null)}}let _t=E.children;for(let wt=0,Mt=_t.length;wt<Mt;wt++)Kn(_t[wt],U,X,rt)}function Vi(E,U,X,rt){let et=E.opaque,_t=E.transmissive,wt=E.transparent;p.setupLightsView(X),ot===!0&&Tt.setGlobalState(M.clippingPlanes,X),rt&&V.viewport(P.copy(rt)),et.length>0&&vn(et,U,X),_t.length>0&&vn(_t,U,X),wt.length>0&&vn(wt,U,X),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function Ys(E,U,X,rt){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[rt.id]===void 0&&(p.state.transmissionRenderTarget[rt.id]=new ln(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?br:Jn,minFilter:rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));let _t=p.state.transmissionRenderTarget[rt.id],wt=rt.viewport||P;_t.setSize(wt.z*M.transmissionResolutionScale,wt.w*M.transmissionResolutionScale);let Mt=M.getRenderTarget(),Ft=M.getActiveCubeFace(),Wt=M.getActiveMipmapLevel();M.setRenderTarget(_t),M.getClearColor(B),W=M.getClearAlpha(),W<1&&M.setClearColor(16777215,.5),M.clear(),xt&&qt.render(X);let Qt=M.toneMapping;M.toneMapping=Li;let $t=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),p.setupLightsView(rt),ot===!0&&Tt.setGlobalState(M.clippingPlanes,rt),vn(E,X,rt),mt.updateMultisampleRenderTarget(_t),mt.updateRenderTargetMipmap(_t),nt.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let se=0,De=U.length;se<De;se++){let Pe=U[se],Ie=Pe.object,ee=Pe.geometry,Oe=Pe.material,ye=Pe.group;if(Oe.side===me&&Ie.layers.test(rt.layers)){let xn=Oe.side;Oe.side=cn,Oe.needsUpdate=!0,Qn(Ie,X,rt,ee,Oe,ye),Oe.side=xn,Oe.needsUpdate=!0,le=!0}}le===!0&&(mt.updateMultisampleRenderTarget(_t),mt.updateRenderTargetMipmap(_t))}M.setRenderTarget(Mt,Ft,Wt),M.setClearColor(B,W),$t!==void 0&&(rt.viewport=$t),M.toneMapping=Qt}function vn(E,U,X){let rt=U.isScene===!0?U.overrideMaterial:null;for(let et=0,_t=E.length;et<_t;et++){let wt=E[et],Mt=wt.object,Ft=wt.geometry,Wt=wt.group,Qt=wt.material;Qt.allowOverride===!0&&rt!==null&&(Qt=rt),Mt.layers.test(X.layers)&&Qn(Mt,U,X,Ft,Qt,Wt)}}function Qn(E,U,X,rt,et,_t){E.onBeforeRender(M,U,X,rt,et,_t),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),et.onBeforeRender(M,U,X,rt,E,_t),et.transparent===!0&&et.side===me&&et.forceSinglePass===!1?(et.side=cn,et.needsUpdate=!0,M.renderBufferDirect(X,U,rt,et,E,_t),et.side=In,et.needsUpdate=!0,M.renderBufferDirect(X,U,rt,et,E,_t),et.side=me):M.renderBufferDirect(X,U,rt,et,E,_t),E.onAfterRender(M,U,X,rt,et,_t)}function at(E,U,X){U.isScene!==!0&&(U=ut);let rt=Y.get(E),et=p.state.lights,_t=p.state.shadowsArray,wt=et.state.version,Mt=pt.getParameters(E,et.state,_t,U,X),Ft=pt.getProgramCacheKey(Mt),Wt=rt.programs;rt.environment=E.isMeshStandardMaterial?U.environment:null,rt.fog=U.fog,rt.envMap=(E.isMeshStandardMaterial?gt:dt).get(E.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",bt),Wt=new Map,rt.programs=Wt);let Qt=Wt.get(Ft);if(Qt!==void 0){if(rt.currentProgram===Qt&&rt.lightsStateVersion===wt)return Lt(E,Mt),Qt}else Mt.uniforms=pt.getUniforms(E),E.onBeforeCompile(Mt,M),Qt=pt.acquireProgram(Mt,Ft),Wt.set(Ft,Qt),rt.uniforms=Mt.uniforms;let $t=rt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&($t.clippingPlanes=Tt.uniform),Lt(E,Mt),rt.needsLights=kt(E),rt.lightsStateVersion=wt,rt.needsLights&&($t.ambientLightColor.value=et.state.ambient,$t.lightProbe.value=et.state.probe,$t.directionalLights.value=et.state.directional,$t.directionalLightShadows.value=et.state.directionalShadow,$t.spotLights.value=et.state.spot,$t.spotLightShadows.value=et.state.spotShadow,$t.rectAreaLights.value=et.state.rectArea,$t.ltc_1.value=et.state.rectAreaLTC1,$t.ltc_2.value=et.state.rectAreaLTC2,$t.pointLights.value=et.state.point,$t.pointLightShadows.value=et.state.pointShadow,$t.hemisphereLights.value=et.state.hemi,$t.directionalShadowMap.value=et.state.directionalShadowMap,$t.directionalShadowMatrix.value=et.state.directionalShadowMatrix,$t.spotShadowMap.value=et.state.spotShadowMap,$t.spotLightMatrix.value=et.state.spotLightMatrix,$t.spotLightMap.value=et.state.spotLightMap,$t.pointShadowMap.value=et.state.pointShadowMap,$t.pointShadowMatrix.value=et.state.pointShadowMatrix),rt.currentProgram=Qt,rt.uniformsList=null,Qt}function At(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Cr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Lt(E,U){let X=Y.get(E);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function It(E,U,X,rt,et){U.isScene!==!0&&(U=ut),mt.resetTextureUnits();let _t=U.fog,wt=rt.isMeshStandardMaterial?U.environment:null,Mt=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:bs,Ft=(rt.isMeshStandardMaterial?gt:dt).get(rt.envMap||wt),Wt=rt.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Qt=!!X.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),$t=!!X.morphAttributes.position,le=!!X.morphAttributes.normal,se=!!X.morphAttributes.color,De=Li;rt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(De=M.toneMapping);let Pe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ie=Pe!==void 0?Pe.length:0,ee=Y.get(rt),Oe=p.state.lights;if(ot===!0&&(L===!0||E!==S)){let on=E===S&&rt.id===x;Tt.setState(rt,E,on)}let ye=!1;rt.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Oe.state.version||ee.outputColorSpace!==Mt||et.isBatchedMesh&&ee.batching===!1||!et.isBatchedMesh&&ee.batching===!0||et.isBatchedMesh&&ee.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&ee.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&ee.instancing===!1||!et.isInstancedMesh&&ee.instancing===!0||et.isSkinnedMesh&&ee.skinning===!1||!et.isSkinnedMesh&&ee.skinning===!0||et.isInstancedMesh&&ee.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&ee.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&ee.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&ee.instancingMorph===!1&&et.morphTexture!==null||ee.envMap!==Ft||rt.fog===!0&&ee.fog!==_t||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Tt.numPlanes||ee.numIntersection!==Tt.numIntersection)||ee.vertexAlphas!==Wt||ee.vertexTangents!==Qt||ee.morphTargets!==$t||ee.morphNormals!==le||ee.morphColors!==se||ee.toneMapping!==De||ee.morphTargetsCount!==Ie)&&(ye=!0):(ye=!0,ee.__version=rt.version);let xn=ee.currentProgram;ye===!0&&(xn=at(rt,U,et));let Wn=!1,Xe=!1,Gi=!1,_e=xn.getUniforms(),tn=ee.uniforms;if(V.useProgram(xn.program)&&(Wn=!0,Xe=!0,Gi=!0),rt.id!==x&&(x=rt.id,Xe=!0),Wn||S!==E){V.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),_e.setValue(R,"projectionMatrix",E.projectionMatrix),_e.setValue(R,"viewMatrix",E.matrixWorldInverse);let fn=_e.map.cameraPosition;fn!==void 0&&fn.setValue(R,K.setFromMatrixPosition(E.matrixWorld)),st.logarithmicDepthBuffer&&_e.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&_e.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,Xe=!0,Gi=!0)}if(et.isSkinnedMesh){_e.setOptional(R,et,"bindMatrix"),_e.setOptional(R,et,"bindMatrixInverse");let on=et.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),_e.setValue(R,"boneTexture",on.boneTexture,mt))}et.isBatchedMesh&&(_e.setOptional(R,et,"batchingTexture"),_e.setValue(R,"batchingTexture",et._matricesTexture,mt),_e.setOptional(R,et,"batchingIdTexture"),_e.setValue(R,"batchingIdTexture",et._indirectTexture,mt),_e.setOptional(R,et,"batchingColorTexture"),et._colorsTexture!==null&&_e.setValue(R,"batchingColorTexture",et._colorsTexture,mt));let rn=X.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&Et.update(et,X,xn),(Xe||ee.receiveShadow!==et.receiveShadow)&&(ee.receiveShadow=et.receiveShadow,_e.setValue(R,"receiveShadow",et.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(tn.envMap.value=Ft,tn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&U.environment!==null&&(tn.envMapIntensity.value=U.environmentIntensity),Xe&&(_e.setValue(R,"toneMappingExposure",M.toneMappingExposure),ee.needsLights&&St(tn,Gi),_t&&rt.fog===!0&&yt.refreshFogUniforms(tn,_t),yt.refreshMaterialUniforms(tn,rt,k,J,p.state.transmissionRenderTarget[E.id]),Cr.upload(R,At(ee),tn,mt)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Cr.upload(R,At(ee),tn,mt),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&_e.setValue(R,"center",et.center),_e.setValue(R,"modelViewMatrix",et.modelViewMatrix),_e.setValue(R,"normalMatrix",et.normalMatrix),_e.setValue(R,"modelMatrix",et.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let on=rt.uniformsGroups;for(let fn=0,zr=on.length;fn<zr;fn++){let mi=on[fn];re.update(mi,xn),re.bind(mi,xn)}}return xn}function St(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function kt(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,U,X){let rt=Y.get(E);rt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),Y.get(E.texture).__webglTexture=U,Y.get(E.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:X,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let X=Y.get(E);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0};let Ot=R.createFramebuffer();this.setRenderTarget=function(E,U=0,X=0){C=E,b=U,w=X;let rt=!0,et=null,_t=!1,wt=!1;if(E){let Ft=Y.get(E);if(Ft.__useDefaultFramebuffer!==void 0)V.bindFramebuffer(R.FRAMEBUFFER,null),rt=!1;else if(Ft.__webglFramebuffer===void 0)mt.setupRenderTarget(E);else if(Ft.__hasExternalTextures)mt.rebindTextures(E,Y.get(E.texture).__webglTexture,Y.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let $t=E.depthTexture;if(Ft.__boundDepthTexture!==$t){if($t!==null&&Y.has($t)&&(E.width!==$t.image.width||E.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(E)}}let Wt=E.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(wt=!0);let Qt=Y.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Qt[U])?et=Qt[U][X]:et=Qt[U],_t=!0):E.samples>0&&mt.useMultisampledRTT(E)===!1?et=Y.get(E).__webglMultisampledFramebuffer:Array.isArray(Qt)?et=Qt[X]:et=Qt,P.copy(E.viewport),N.copy(E.scissor),O=E.scissorTest}else P.copy(lt).multiplyScalar(k).floor(),N.copy(z).multiplyScalar(k).floor(),O=q;if(X!==0&&(et=Ot),V.bindFramebuffer(R.FRAMEBUFFER,et)&&rt&&V.drawBuffers(E,et),V.viewport(P),V.scissor(N),V.setScissorTest(O),_t){let Ft=Y.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ft.__webglTexture,X)}else if(wt){let Ft=U;for(let Wt=0;Wt<E.textures.length;Wt++){let Qt=Y.get(E.textures[Wt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Wt,Qt.__webglTexture,X,Ft)}}else if(E!==null&&X!==0){let Ft=Y.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ft.__webglTexture,X)}x=-1},this.readRenderTargetPixels=function(E,U,X,rt,et,_t,wt,Mt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Y.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0&&(Ft=Ft[wt]),Ft){V.bindFramebuffer(R.FRAMEBUFFER,Ft);try{let Wt=E.textures[Mt],Qt=Wt.format,$t=Wt.type;if(!st.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-rt&&X>=0&&X<=E.height-et&&(E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Mt),R.readPixels(U,X,rt,et,Bt.convert(Qt),Bt.convert($t),_t))}finally{let Wt=C!==null?Y.get(C).__webglFramebuffer:null;V.bindFramebuffer(R.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(E,U,X,rt,et,_t,wt,Mt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Y.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0&&(Ft=Ft[wt]),Ft)if(U>=0&&U<=E.width-rt&&X>=0&&X<=E.height-et){V.bindFramebuffer(R.FRAMEBUFFER,Ft);let Wt=E.textures[Mt],Qt=Wt.format,$t=Wt.type;if(!st.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,le),R.bufferData(R.PIXEL_PACK_BUFFER,_t.byteLength,R.STREAM_READ),E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Mt),R.readPixels(U,X,rt,et,Bt.convert(Qt),Bt.convert($t),0);let se=C!==null?Y.get(C).__webglFramebuffer:null;V.bindFramebuffer(R.FRAMEBUFFER,se);let De=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await qf(R,De,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,le),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,_t),R.deleteBuffer(le),R.deleteSync(De),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,X=0){let rt=Math.pow(2,-X),et=Math.floor(E.image.width*rt),_t=Math.floor(E.image.height*rt),wt=U!==null?U.x:0,Mt=U!==null?U.y:0;mt.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,X,0,0,wt,Mt,et,_t),V.unbindTexture()};let tt=R.createFramebuffer(),Pt=R.createFramebuffer();this.copyTextureToTexture=function(E,U,X=null,rt=null,et=0,_t=null){_t===null&&(et!==0?(fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=et,et=0):_t=0);let wt,Mt,Ft,Wt,Qt,$t,le,se,De,Pe=E.isCompressedTexture?E.mipmaps[_t]:E.image;if(X!==null)wt=X.max.x-X.min.x,Mt=X.max.y-X.min.y,Ft=X.isBox3?X.max.z-X.min.z:1,Wt=X.min.x,Qt=X.min.y,$t=X.isBox3?X.min.z:0;else{let rn=Math.pow(2,-et);wt=Math.floor(Pe.width*rn),Mt=Math.floor(Pe.height*rn),E.isDataArrayTexture?Ft=Pe.depth:E.isData3DTexture?Ft=Math.floor(Pe.depth*rn):Ft=1,Wt=0,Qt=0,$t=0}rt!==null?(le=rt.x,se=rt.y,De=rt.z):(le=0,se=0,De=0);let Ie=Bt.convert(U.format),ee=Bt.convert(U.type),Oe;U.isData3DTexture?(mt.setTexture3D(U,0),Oe=R.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(mt.setTexture2DArray(U,0),Oe=R.TEXTURE_2D_ARRAY):(mt.setTexture2D(U,0),Oe=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);let ye=R.getParameter(R.UNPACK_ROW_LENGTH),xn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Wn=R.getParameter(R.UNPACK_SKIP_PIXELS),Xe=R.getParameter(R.UNPACK_SKIP_ROWS),Gi=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Pe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Pe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Wt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Qt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,$t);let _e=E.isDataArrayTexture||E.isData3DTexture,tn=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let rn=Y.get(E),on=Y.get(U),fn=Y.get(rn.__renderTarget),zr=Y.get(on.__renderTarget);V.bindFramebuffer(R.READ_FRAMEBUFFER,fn.__webglFramebuffer),V.bindFramebuffer(R.DRAW_FRAMEBUFFER,zr.__webglFramebuffer);for(let mi=0;mi<Ft;mi++)_e&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Y.get(E).__webglTexture,et,$t+mi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Y.get(U).__webglTexture,_t,De+mi)),R.blitFramebuffer(Wt,Qt,wt,Mt,le,se,wt,Mt,R.DEPTH_BUFFER_BIT,R.NEAREST);V.bindFramebuffer(R.READ_FRAMEBUFFER,null),V.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(et!==0||E.isRenderTargetTexture||Y.has(E)){let rn=Y.get(E),on=Y.get(U);V.bindFramebuffer(R.READ_FRAMEBUFFER,tt),V.bindFramebuffer(R.DRAW_FRAMEBUFFER,Pt);for(let fn=0;fn<Ft;fn++)_e?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,rn.__webglTexture,et,$t+fn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,rn.__webglTexture,et),tn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,on.__webglTexture,_t,De+fn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,on.__webglTexture,_t),et!==0?R.blitFramebuffer(Wt,Qt,wt,Mt,le,se,wt,Mt,R.COLOR_BUFFER_BIT,R.NEAREST):tn?R.copyTexSubImage3D(Oe,_t,le,se,De+fn,Wt,Qt,wt,Mt):R.copyTexSubImage2D(Oe,_t,le,se,Wt,Qt,wt,Mt);V.bindFramebuffer(R.READ_FRAMEBUFFER,null),V.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else tn?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(Oe,_t,le,se,De,wt,Mt,Ft,Ie,ee,Pe.data):U.isCompressedArrayTexture?R.compressedTexSubImage3D(Oe,_t,le,se,De,wt,Mt,Ft,Ie,Pe.data):R.texSubImage3D(Oe,_t,le,se,De,wt,Mt,Ft,Ie,ee,Pe):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,_t,le,se,wt,Mt,Ie,ee,Pe.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,_t,le,se,Pe.width,Pe.height,Ie,Pe.data):R.texSubImage2D(R.TEXTURE_2D,_t,le,se,wt,Mt,Ie,ee,Pe);R.pixelStorei(R.UNPACK_ROW_LENGTH,ye),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,xn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Wn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Xe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Gi),_t===0&&U.generateMipmaps&&R.generateMipmap(Oe),V.unbindTexture()},this.initRenderTarget=function(E){Y.get(E).__webglFramebuffer===void 0&&mt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?mt.setTextureCube(E,0):E.isData3DTexture?mt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?mt.setTexture2DArray(E,0):mt.setTexture2D(E,0),V.unbindTexture()},this.resetState=function(){b=0,w=0,C=null,V.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var te=2*Math.PI;function be(i=1237){return(t=0,e=1)=>(i=Math.imul(i,1664525)+1013904223>>>0,t+(e-t)*i/4294967296)}var ne=(i,t,e)=>new Z(i,t,e),Be=(i,t,e)=>ne(Math.sin(i)*t,e,Math.cos(i)*t);function ae(i){let t=new Je;for(let[e,n]of Object.entries(i)){let s=e==="props"||e==="meta"?4:e==="uv"?2:3;t.setAttribute(e,new ve(n,s))}return t}function Kt(i,t,e,n={}){return new Un({uniforms:i,vertexShader:t,fragmentShader:e,...n})}var hn=`
float hash21(vec2 v){
 vec3 p=fract(v.xyx*.1031);
 p+=dot(p,p.yzx+33.33);
 return fract((p.x+p.y)*p.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+1.),f.x),f.y);
}
`,Su=i=>Math.max(.035,3.045*Math.pow(Math.max(1e-4,(8.16-i)/7.1),.87)),he={transparent:!0,depthWrite:!1,blending:ai,blendSrc:kn,blendDst:xo,blendSrcAlpha:Pa,blendDstAlpha:xo};function Ce(i,t,e,n=2){let s=new oo(t,e);return s.frustumCulled=!1,s.renderOrder=n,i.add(s),s}var To=10.02,El=i=>Math.max(0,Math.min(1,i)),Fe=(i,t,e)=>{let n=El((e-i)/(t-i));return n*n*(3-2*n)},Ni=(i,t,e)=>i+(t-i)*e;function ls(i){let t=El(i),e=El((t-.071)/.088),n=1.48+(.044*e*e+Math.max(0,t-.159))*te*2.44,s=3.05*(1-t)**.82*Fe(-.012,.138,t);return ne(s*Math.sin(n),.82+7.755*(t+.087*Math.sin(Math.PI*t)),s*Math.cos(n))}var fh=i=>El((i-1.2)/2.2),wu=i=>i<3.4?i:i<3.65?3.4+(i-3.4)*.036:i-.241;function Tu(i,t,e,n,s){let{sec:r,time:o,cx:a,cy:c,scale:l,charge:h,weights:u}=t,f=r,d=e/n,g=Math.max(1,.76/d),v=Math.min(1,d*.95),m=.5,p=.416,_=0,A=45,M=ne(0,0,0),y=ne(0,0,0),b=fh(f),w=Fe(.28,1.2,f),C=Fe(0,1.2,f),x=f<0?h:Math.max(w,h*(1-C)),S=Fe(3.64,3.676,f)*(1-Fe(3.68,3.97,f)),P=Fe(1.18,1.22,f)*(1-Fe(1.22,1.42,f)),N=t.reduced?0:x*.02*(1-Fe(1.21,1.45,f))+.087*S+.068*P;if(f<=1.2){let O=C+h*(1-C)*.13;y.y=.13+.54*O,M.set(.42*g*O,(2.23-1.06*O)*g,(7.92-3.11*O)*g),p+=.082*O,_=-.082*O}else{let O=ls(b),B=Fe(0,.32,b),F=.087+Fe(.1,1,b)*5.24,J=Fe(.55,1,b),k=(4.82-.36*B-2.12*J)*g,$=Fe(3.4,3.65,f);k*=1-.099*$;let ht=1-Fe(.015,.165,b);if(M.set(Math.sin(F)*k,O.y+(.35*g+.82*(g-1))*(1-B)-(.59+.84*J)*B,Math.cos(F)*k),M.x+=O.x*.49*B,M.z+=O.z*.49*B,y.copy(O),y.y-=.15*ht,A=45+23*Fe(0,.172,b),_=-.082*(1-B)+.225*Math.sin(b*te*1.23)*B*(1-J)-.08*J,m=.5+.155*Math.sin(7.34*b+.7)*Fe(0,.153,b)*v*(1-J),p=.498-.223*Fe(.003,.194,b)+.203*J,f>=3.65){let lt=Fe(3.65,3.98,f),z=Fe(3.72,4.68,f),q=Fe(3.7,4.77,f),j=Fe(4.94,5.76,f),ot=Fe(5.8,8.53,f),L=Fe(8.42,9.22,f),D=Fe(3.68,8.61,f),K=(5.327-te)*(1-D)+.49*Math.sin(D*Math.PI)+.22*ot-.22*L,ft=8.575-8.27*z+4.085*j+3.33*ot;y.y=Ni(ft,4.45,L);let ut=9.38-.96*j-4.43*ot,xt=Math.max(7.29+3.11*j-5.72*ot,ut/d),G=xt*(1.08+.09*ot),R=Ni(-1.43,2.48,q)-2.58*j-.69*ot,it=Fe(3.7,4.77-.31*(1-v),f),nt=Ni(Ni(2.34*.901*g,G,it),18,L);M.set(Math.sin(K)*nt,y.y+Ni(R,1.85,L),Math.cos(K)*nt);let st=Math.atan(n/(2*l*18))*360/Math.PI;A=Ni(Ni(68-18.5*lt,2*Math.atan(xt/(2*G))*180/Math.PI,q),st,L)+S*4.2,m=Ni(.5,a/e,L),p=Ni(.478+.115*z-.08*j-.018*ot,c/n,L),_=-.08*(1-z)+.043*Math.sin(D*te)*(1-L)}}if(f>=To){let[O,B,W,F]=u,J=B*-.53+W*.71+F*.255,k=O*18+B*13.7+W*12.8+F*6.88,$=8.575-Math.min(1.43,.166*n/l)-Math.max(0,s)*3.66;M.set(Math.sin(J)*k,O*6.3+B*1.32+W*13.5+F*8.32+s*3.5,Math.cos(J)*k),y.set(0,O*4.45+B*5.72+W*3.02+F*$,0),A=Math.atan(n/(2*l*k))*360/Math.PI,m=a/e,p=c/n,_=B*.04-F*.056}return M.x+=Math.sin(o*124)*N,M.y+=Math.sin(o*158)*N*.86,i.position.copy(M),i.up.set(0,1,0),i.lookAt(y),i.rotateZ(_+Math.sin(o*97.6)*N*.31),i.fov=A,i.updateProjectionMatrix(),i.projectionMatrix.elements[8]=1-2*m,i.projectionMatrix.elements[9]=2*p-1,i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.updateMatrixWorld(!0),{ax:m,ay:p,yaw:Math.atan2(M.x,M.z),focus:y}}function Eu(){let i=null,t="idle";function e(){if(i)return i;let c="/assets/fanfare.mp3";try{let l=JSON.parse(document.getElementById("recordings").textContent);typeof l.fanfare=="string"&&l.fanfare.startsWith("/")?c=l.fanfare:l.fanfare&&(c=URL.createObjectURL(new Blob([Uint8Array.from(atob(l.fanfare),h=>h.charCodeAt(0))],{type:"audio/mpeg"})))}catch{}return i=new Audio,i.setAttribute("playsinline",""),i.preload="auto",i.src=c,i.addEventListener("ended",()=>{t==="playing"&&(t="idle")}),i}e();function n(){return e(),!0}function s(c=0){if(t==="playing")return!1;let l=e();try{l.currentTime=Math.max(0,Number(c)||0)}catch{}return t="playing",l.play().catch(()=>{t==="playing"&&(t="idle")}),!0}function r(){if(t="idle",!!i){i.pause();try{i.currentTime=0}catch{}}}function o(){t==="playing"&&(t="suspended",i?.pause())}function a(){t==="suspended"&&(t="playing",i?.play().catch(()=>{t==="playing"&&(t="idle")}))}return{prime:n,start:s,stop:r,suspend:o,resume:a}}var Eo=new Z;function Vn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Eo.copy(t),Eo[n]=0,Eo.normalize();let l=.5*o/(o+a),h=1-Eo.angleTo(i)/c;return Math.sign(Eo[e])===1?h*l:a/(o+a)+l+l*(1-h)}var cs=class i extends si{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new Z,l=new Z,h=new Z(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,v=new Z,m=.5/o;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[_+0]=Vn(v,l,"z","y",r,n),d[_+1]=1-Vn(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),d[_+0]=1-Vn(v,l,"z","y",r,n),d[_+1]=1-Vn(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),d[_+0]=1-Vn(v,l,"x","z",r,t),d[_+1]=Vn(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),d[_+0]=1-Vn(v,l,"x","z",r,t),d[_+1]=1-Vn(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),d[_+0]=1-Vn(v,l,"x","y",r,t),d[_+1]=1-Vn(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),d[_+0]=Vn(v,l,"x","y",r,t),d[_+1]=1-Vn(v,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var{sin:Gn,cos:Pr,PI:nn}=Math,dh=ne(0,1,0),Fs=(i,t,e,n)=>ne(t,e,n).applyAxisAngle(dh,i),ph=(i,t,e)=>Ui.smoothstep(i,t,e),Os=`
uniform float t,sec,charge;
float rising(){return .28*(.34*smoothstep(.025,.41,sec)+.66*smoothstep(.24,1.2,sec));}
float lamp(){return smoothstep(.07,.26,sec)*(1.-smoothstep(1.58,2.07,sec));}
vec3 lightColor(){
  return mix(vec3(.30,.29,1.),vec3(1.0,.55,.085),smoothstep(.45,.56,sec));
}
vec3 loosen(vec3 p, float role,float d,float dir,float age){
  float k=smoothstep(.0,.57,age);
  if(role<.5)return p;
  if(role<1.5){
    // Pull the two loops apart, unroll their creases, curl up the ends.
    float s=d*3.14159;
    p.x+=dir*k*(.43+1.4*sin(s));
    p.y+=k*(.66+.62*cos(2.*s+age*11.));
    p.z+=k*(.25+dir*.83*cos(s));
  }else if(role<2.5){
    // The ribbon peels up from the lower edge before the clasp flies off.
    float a=smoothstep(.0,.44,age-.14*(1.-d));
    p.xz*=1.+.66*a;
    p.y+=a*(1.63+1.06*d);
    p.x+=a*dir*.49*sin(d*8.+age*9.);
  }else {
    p.z+=k*.94;
    p.y+=k*.42;
  }
  return p;
}
`,hv=Os+`
attribute vec4 props; // finish, lightness, tear behavior, direction
varying vec3 loc,N,V;
varying vec4 attr;
varying vec2 st;
void main(){
  st=uv; attr=props;loc=position;
  vec3 p=loosen(position,props.z,uv.y,props.w,sec);
  vec4 eye=modelViewMatrix*vec4(p,1.);
  V=-eye.xyz;
  N=normalMatrix*normal;
  gl_Position=projectionMatrix*eye;
}`,fv=Os+hn+`
uniform float section; // body, lid, silk
varying vec3 loc,N,V;
varying vec4 attr;
varying vec2 st;
float stripe(float x,float k){return exp(-x*x*k);}
float cutAway(){
  float age=section>1.5?smoothstep(.01,.50,sec):section>.5?smoothstep(1.224,1.48,sec):smoothstep(1.54,1.94,sec);
  if(age<.00001)return 0.;
  vec2 cell=(loc.xy+loc.z*vec2(.14,-.72))*23.;
  float j=.68*noise(cell)+.32*hash21(floor(cell*2.7));
  if(section>1.5)j=j*.72+.28*(1.-st.y);
  else if(section<.5)j=j*.52+.48*(.41-.51*loc.y);
  if(j<age)discard;
  return (1.-smoothstep(.0,.11,j-age))*smoothstep(.0,.08,age);
}
void main(){
  float split=cutAway();
  // The top trim is a lip, leaving an actual opening inside the rim.
  if(section<.5 && loc.y>.54 && max(abs(loc.x),abs(loc.z))<1.242)discard;
  vec3 n=normalize(N),v=normalize(V);
  if(dot(n,v)<0.)n=-n;
  vec3 r=reflect(-v,n);
  float rim=pow(1.-max(dot(n,v),0.),2.);
  float pulse=.5+.5*sin(t*1.7);
  float kind=attr.x;
  // A dark horizon, broad softboxes and narrow overhead sources produce
  // changing highlights on the curved folds without an environment image.
  float h=r.y+.082*r.x;
  float field=sin(loc.x*4.2+loc.y*2.2+loc.z*5.+t*.96);
  float level=.54+.22*n.y+.10*n.x+.075*field;
  level+=.48*stripe(h-.43,30.)+.44*stripe(h+.66,78.)-.23*stripe(h+.04,115.);
  level+=.39*stripe(r.x+.66+.24*r.y,33.)+.36*stripe(r.x-r.y*.27-.73,48.);
  float gleam=stripe(h-.48,540.)*.59+stripe(h+.606,910.)*.44;
  gleam+=.6*stripe(r.x+.72+r.y*.28,220.);
  gleam+=.74*stripe(dot(r,vec3(.86,.49,.10))-.18-.045*cos(t),280.);
  if(kind>1.5&&kind<2.5){
    // A metallic selvedge and pairs of decorative jacquard threads.
    float edge=abs(st.x*2.-1.);
    float hem=smoothstep(.90,.94,edge)+stripe(edge-.814,5600.);
    float thread=sin(st.x*360.)*.024+sin(st.y*680.)*.012;
    level+=thread+.14*cos(st.x*14.+st.y*4.)+.05*sin(st.y*18.)-.23*stripe(edge-.877,2400.);
    gleam+=.48*hem;
  }
  vec3 shade=mix(vec3(.112,.029,.008),vec3(.92,.496,.107),smoothstep(.04,.77,level));
  shade=mix(shade,vec3(1.,.878,.43),smoothstep(.67,1.22,level));
  shade+=vec3(.85,.73,.49)*gleam+rim*vec3(.38,.29,.16);
  shade*=attr.y;
  // Etch a concentric sun dial in the dark enamel between the raised
  // rims. In particular, keep the floor of the box well below the bloom
  // threshold so the dust has room to sparkle inside the glass.
  if(kind<1.5 && section<1.5 && abs(n.y)>.76) {
    float edge=max(abs(loc.x),abs(loc.z));
    float inset=1.-smoothstep(1.242,1.295,edge);
    float angle=atan(loc.z,loc.x);
    float rad=length(loc.xz);
    float border=stripe(edge-1.185,17700.);
    float dial=border+stripe(rad-.91,20080.)+stripe(rad-.93,23000.);
    dial+=stripe(rad-.84-.058*cos(angle*16.),26600.);
    dial+=stripe(rad-1.-.06*cos(angle*16.),30600.);
    dial+=stripe(rad-.989,2300.)*pow(abs(sin(24.*angle)),12.);
    vec3 enamel=mix(vec3(.115,.035,.006),vec3(.308,.115,.018),.5+.5*field);
    enamel+=.114*min(gleam,.95);
    enamel+=dial*vec3(.61,.42,.17);
    if(section<.5)enamel*=.38;
    shade=mix(shade,enamel,inset);
  }
  if(kind>2.5&&kind<3.5){
    shade=vec3(.98,.47,.089)*(.82+.19*field+.32*pulse)+.47*gleam;
  }else if(kind>3.5){
    float crystal=.30+.7*pow(abs(dot(r,normalize(vec3(.85,.36,.42)))),2.);
    vec3 core=mix(vec3(1.,.275,.028),vec3(1.,.732,.17),crystal);
    core=mix(core,vec3(.30,.20,1.),charge*.86);
    shade=core*(.58+.49*crystal+.18*field)+gleam*.69+rim*.23;
  }
  float flood=lamp()*exp(-4.5*abs(loc.y-.70));
  shade+=lightColor()*flood*(.54+gleam);
  shade+=vec3(.34,.21,.62)*charge*charge*(.24+rim);
  shade+=vec3(1.,.8,.35)*split;
  if(kind>1.5&&kind<2.5){
    // Compress bright folds in the material, before the 8-bit bloom input
    // clips their woven threads. The selvedge remains brighter than the satin.
    vec3 knee=vec3(.77,.61,.32);
    vec3 excess=max(shade-knee,vec3(0.));
    vec3 span=vec3(.23,.30,.41);
    shade=min(shade,knee)+span*(1.-exp(-excess/span));
    float weave=.5+.5*cos(st.x*276.+.65*sin(12.*st.y));
    shade*=.947+.053*weave;
  }
  gl_FragColor=vec4(shade,1.);
}`;function uh(i,t,e){let n=[],s=[],r=[],o=[],a=[];function c(v,m,p=1,_=1,A=.5,M=.5,y=0,b=1){n.push(v.x,v.y,v.z),s.push(m.x,m.y,m.z),r.push(A,M),o.push(p,_,y,b)}function l(v,m,p=0,_=1,A=1,M=0){let y=n.length/3,{position:b,normal:w}=v.attributes;for(let C=0;C<b.count;C++){let x=ne().fromBufferAttribute(b,C).applyAxisAngle(dh,p).add(m),S=ne().fromBufferAttribute(w,C).applyAxisAngle(dh,p);c(x,S,A,_,.5,.5,M)}if(v.index)for(let C of v.index.array)a.push(C+y);else for(let C=0;C<b.count;C++)a.push(C+y);v.dispose()}function h(v,m,p,_,A,M=1,y=0,b=0){l(new cs(v,m,p,2,_),A,y,M,1,b)}function u(v,m,p,_=4,A=.32,M=.3,y=1,b=1,w=0,C=0){let x=v.clone().add(Fs(m,0,0,p*M)),S=P=>v.clone().add(Fs(m,Gn(C+P*nn/_),Pr(C+P*nn/_),0).multiplyScalar(P%2?p*A:p));for(let P=0;P<2*_;P++){let N=S(P),O=S(P+1),B=n.length/3,W=O.clone().sub(x).cross(N.clone().sub(x)).normalize();for(let F of[x,O,N])c(F,W,b,y*(P%2?.88:1.13),.5,.5,w);a.push(B,B+1,B+2)}}function f(v,m,p,_,A,M=1,y=1,b=!0){for(let w=0;w<=_;w++){let C=w/_,x=p(C),S=p(Math.max(0,C-.001)),P=p(Math.min(1,C+.001)),N=Math.hypot(S[0]-P[0],S[1]-P[1])||1,O=(S[1]-P[1])/N,B=(P[0]-S[0])/N,W=A*(b?.25+.75*Math.pow(Gn(C*nn),.55):1);for(let F=-1;F<=1;F++){let J=F*W,k=n.length/3;c(Fs(v,x[0]+O*J,x[1]+B*J,m+(1-Math.abs(F))*W*.79),Fs(v,F*.92*O,F*.92*B,1).normalize(),y,M),w&&F>-1&&a.push(k-4,k-1,k,k,k-3,k-4)}}}function d(v,m,p,_,A,M=44,y=!1){let b=[-1,-.92,-.74,-.44,-.18,0,.18,.44,.74,.92,1],w=n.length/3,C=new Ci(v),x=ne(0,0,1),S;for(let P=0;P<=M;P++){let N=P/M,O=C.getPoint(N),B=C.getTangent(N);P||(_===2?x.set(Math.abs(v[0].z)>Math.abs(v[0].x)?1:0,0,Math.abs(v[0].z)>Math.abs(v[0].x)?0:1):y&&x.set(1,0,0)),S&&x.applyQuaternion(new Ln().setFromUnitVectors(S,B)),S=B,x.addScaledVector(B,-B.dot(x)).normalize();let W=x.clone().applyAxisAngle(B,A(N)),F=B.clone().cross(W).normalize(),J=m(N);for(let k=0;k<b.length;k++){let $=b[k],ht=.115*(1-$*$)+.022*Pr($*7+N*3),lt=O.clone().addScaledVector(W,$*J).addScaledVector(F,ht*J);y&&P===M&&lt.addScaledVector(B,Math.abs($)*J*.85);let z=F.clone().addScaledVector(W,.23*$+.153*Gn($*7+N*3)).normalize(),q=w+P*b.length+k;c(lt,z,2,1,($+1)/2,N,_,p),P&&k&&a.push(q-b.length-1,q-1,q,q,q-b.length,q-b.length-1)}}}function g(){let v=ae({position:n,normal:s,uv:r,props:o});v.setIndex(a);let m=Kt({...t,section:{value:e}},hv,fv,{side:me}),p=new ie(v,m);return p.frustumCulled=!1,i.add(p),{xyz:n,props:o,uv:r}}return{star:u,solid:l,line:f,box:h,ribbon:d,bake:g}}function uv(i,t){for(let[e,n,s,r,o]of[[i,-1.067,.081,2.7,.86],[i,-.977,.024,2.672,1.06],[i,.666,.048,2.692,.84],[i,.603,.012,2.67,1.26],[t,.748,.091,2.755,.9],[t,1.067,.082,2.738,1.14],[t,.805,.012,2.727,1.18],[t,1.011,.013,2.732,1.04]])e.box(r,s,r,.023,ne(0,n,0),o);for(let e=0;e<4;e++){let n=e*nn/2,s=(r,o,a)=>Fs(n,r,o,a);for(let r of[-1,1]){let o=(a,c,l=1)=>i.box(c,1.664,.045,.013,s(a,-.194,1.316),l,n);o(r*1.286,.071,.93),o(r*1.193,.015,1.25),t.box(.112,.22,.024,.012,s(r*1.282,.906,1.361),1,n),i.star(s(r*1.259,-.2,1.359),n,.082,4,.31,.55,1.1),i.star(s(r*1.259,-.2,1.406),n,.031,5,.72,.58,1,4);for(let a of[-1,1]){let c=1.19*r,l=-.191+.776*a,h=(f,d,g,v=1,m=24)=>i.line(n,1.335,p=>{let _=f(p);return[c-r*_[0],l-a*_[1]]},m,d,g,v);h(f=>[.02+.55*f,.025+.48*(1-Math.sqrt(f))**2],.012,1.17),h(f=>[.024+.48*(1-Math.sqrt(f))**2,.02+.55*f],.012,1.17),h(f=>[.007+.31*f,.31*(1-f)],.008,.88,1,2);for(let f of[0,1])h(d=>{let g=.122*(1-.92*d),v=nn*(.85+2.65*d),m=.154+g*Pr(v),p=.414+g*Gn(v)*1.42;return f?[m,p]:[p,m]},.0095,1.31,1,25);let u=(f,d,g,v=1)=>i.star(s(c-r*f,l-a*d,1.351),n,g,4,.3,.43,v);u(.094,.094,.085,1.26),u(.302,.302,.069,1.18),u(.47,.322,.021,1.32),u(.319,.468,.022,1.24),u(.136,.618,.029,1.24),u(.618,.136,.025,1.24)}for(let a=0;a<2;a++){let c=a?.554:-.92,l=a?-1:1;i.line(n,1.338,h=>[r*(.13+.98*h),c+l*.13*Gn(h*nn)],26,.0069,1.33);for(let h=1;h<11;h++){let u=h/11;i.star(s(r*(.13+.98*u),c+l*(.13*Gn(u*nn)+.052),1.344),n,h===6?.033:.011,4,.52,.54,1.29,3)}}i.star(s(r*.744,-.197,1.341),n,.169,4,.255,.31,1.32),i.star(s(r*.744,-.197,1.35),n,.106,4,.28,.44,1,1,0,nn/4),i.star(s(r*.744,-.197,1.412),n,.033,4,.35,.8,1.18,3);for(let a of[-1,1])i.line(n,1.339,c=>[r*(.744+a*.105*Gn(c*nn)),c*.486-.44],24,.0076,1.13),i.star(s(r*.744,a*.282-.197,1.34),n,.039,4,.33,.4,1.19,3)}for(let r=-5;r<=5;r++){let o=r*.224;t.star(s(o,.91,1.367),n,r%2?.03:.059,4,.29,.45,1.38);for(let a of[-1,1])t.line(n,1.365,c=>[o-.113+.226*c,.909+a*.071*Gn(c*nn)],10,.007,1.11)}}}function dv(i){let t=(e,n,s)=>Fs(.32,e,1.11+n,s);for(let e of[1,-1]){for(let n=0;n<3;n++){let s=[.17,-.45,.71][n]*e+.32,r=[1,.68,.71][n]*(e<0?1.028:.954),o=[1,.78,.8][n],a=[[.03,.19,.013],[.24,.41,-.022],[.62,.651,-.052],[.89,.66,.021],[1.079,.53,.086],[1.085,.31,.076],[.928,.164,.029],[.635,.107,.015],[.308,.127,.06],[.038,.17,-.001]].map(([c,l,h])=>Fs(s,e*c*o,1.11+l*r,h));i.ribbon(a,c=>(.081+.137*Math.pow(Gn(nn*c),.62))*o,e,1,c=>e*(.67*Pr(nn*c*2)-.27*Pr(c*nn*3)+.11),50)}i.ribbon([t(.04*e,.192,.03),ne(.37*e,1.255,.49),ne(.675*e,1.223,.96),ne(.77*e,1.166,1.292),ne(.788*e,1.103,1.409),ne(.746*e,.929,1.456),ne(.642*e,.823,1.443)],n=>.127+.061*n,e,1,n=>e*(.19+.35*Gn(n*nn*2.1)),28,!0);for(let n of[!1,!0]){let r=[[0,1.152],[.53,1.148],[1.16,1.147],[1.348,1.14],[1.409,1.094],[1.412,.83],[1.409,.73],[1.375,.633],[1.374,.448],[1.369,-.93],[1.365,-1.06],[1.313,-1.12],[1.273,-1.121]].map(([o,a])=>n?ne(e*o,a,0):ne(0,a+.006,e*o));n?r[0].x=.001*e:r[0].z=.001*e,i.ribbon(r,()=>.222,e,2,o=>.018*Gn(o*13),52)}}i.box(.39,.335,.452,.113,t(0,.23,.03),1.1,.32,1),i.star(t(0,.23,.286),.32,.186,8,.57,.46,1.26,1,1),i.star(t(0,.23,.369),.32,.076,8,.89,.45,1.3,4,1)}function pv(i){let t=ne(0,.252,1.47),e=s=>t.clone().add(ne(0,0,s)),n=new ri(.374,.374,.096,60).rotateX(nn/2);i.solid(n,e(0),0,.44,1,3);for(let[s,r,o]of[[.376,.021,.052],[.323,.012,.057],[.207,.012,.07]])i.solid(new Pi(s,r,7,64),e(o),0,1.28,1,3);for(let s=0;s<32;s++){let r=s*nn/16;i.star(ne(.349*Gn(r),.252+.349*Pr(r),1.532),0,s%4?.013:.026,4,.52,.76,1.13,3,3,r)}i.star(e(.068),0,.398,8,.37,.214,1,1,3,nn/8),i.star(e(.085),0,.457,4,.27,.276,1.2,1,3),i.star(e(.147),0,.278,4,.27,.21,1.38,1,3,nn/4),i.solid(new Pi(.129,.015,7,32),e(.216),0,1.2,1,3),i.star(e(.208),0,.123,10,.82,.63,1,4,3)}function Cu(i,t,e){let n=e?.36:1.75,s=e?2.704:2.639,r=new cs(s,n,s,3,.061);r.translate(0,e?.905:-.195,0);let o=`
    varying vec3 local,view,n,localN;
    void main(){
      local=position; localN=normal;
      n=normalMatrix*normal;
      vec4 p=modelViewMatrix*vec4(position,1.);
      view=-p.xyz;
      gl_Position=projectionMatrix*p;
    }`;for(let a of[!0,!1]){let c=Kt({...t,cap:{value:e?1:0},inner:{value:a?1:0}},o,Os+hn+`
    uniform float cap,inner;
    varying vec3 local,view,n,localN;
    void main(){
      vec3 a=abs(localN);
      vec2 f=a.y>.6?local.xz:vec2(a.z>a.x?local.x:local.z,local.y);
      float vanish=cap>.5?smoothstep(1.224,1.48,sec):smoothstep(1.54,1.94,sec);
      vec2 b=vec2(f.x,cap>.5?.9:f.y*-.57+.38);
      if(vanish>0.&&.66*hash21(floor(f*35.))+.34*b.y<vanish)discard;
      if(cap<.5&&localN.y>.67&&local.y>.54)discard;
      if(inner>.5){
        float lum=lamp()*exp(-1.6*abs(local.y-.54));
        gl_FragColor=vec4(vec3(.055,.016,.022)+lightColor()*.58*lum,1.);
        return;
      }
      vec3 norm=normalize(n),v=normalize(view);
      vec3 r=reflect(-v,norm);
      float fres=pow(1.-clamp(dot(norm,v),0.,1.),3.);
      float flow=t*.16;
      vec2 drift=f*1.58+r.xy*.27;
      float gas=noise(drift+vec2(flow,0.))*.58+noise(drift*2.4+vec2(0.,flow))*.29+noise(drift*5.-vec2(flow,0.))*.13;
      float vein=pow(max(0.,1.-abs(gas-.54)*3.),6.);
      float edge=exp(-7.*(1.35-abs(f.x)));
      if(cap<.5)edge+=exp(-10.*(.89-abs(local.y+.20)));
      vec3 glass=mix(vec3(.12,.029,.014),vec3(.46,.164,.023),gas*gas+.19*vein);
      glass+=vec3(.47,.172,.027)*edge;
      float reflection=abs(r.x+r.y*.224-.67);
      glass+=vec3(.134,.101,.073)*exp(-reflection*8.);
      glass+=vec3(.26,.135,.045)*exp(-abs(r.x-r.y*.51+.88)*9.);
      glass+=vec3(.84,.58,.28)*fres;
      float seam=cap>.5?1.-smoothstep(.00,.38,abs(local.y-.72)):exp(-abs(local.y-.70)*5.2);
      glass+=lightColor()*lamp()*seam*.96;
      glass+=vec3(.21,.18,.68)*pow(charge,2.)*(.42+.81*seam);
      if(a.y>.5)glass+=lightColor()*lamp()*.54;
      gl_FragColor=vec4(glass,clamp(.525+.24*fres+.08*gas,.38,.88));
    }`,{transparent:!a,depthWrite:a,side:a?cn:In}),l=new ie(r,c);a&&l.scale.setScalar(.945),l.renderOrder=a?0:4,i.add(l)}}function mv(i,t){let e=new ie(new cs(2.62,1,2.62,2,.045),Kt(t,`
    varying vec3 p;
    void main(){
      p=position;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,Os+hn+`
    varying vec3 p;
    void main(){
      float heat=smoothstep(.47,.625,sec);
      float mid=abs(p.y);
      float valley=exp(-mid*mid*12.);
      float sun=smoothstep(.56,1.16,sec);
      float ray=noise(p.xz*19.+vec2(1.3*t))+noise(p.xz*52.);
      float d=exp(-.48*min(p.x*p.x,p.z*p.z));
      float shutter=smoothstep(.04,.20,sec)*(1.-smoothstep(1.28,1.74,sec));
      vec3 edge=mix(vec3(.21,.146,.89),vec3(1.,.45,.04),heat);
      vec3 core=mix(vec3(.69,.89,1.),vec3(1.,.902,.593),heat);
      float k=clamp((valley+.18*sun)*d+.096*ray,.0,1.);
      vec3 lit=mix(edge,core,k);
      lit+=vec3(.64,.52,.27)*d*sun*.28;
      if(sec>1.2){
        float edge=max(abs(p.x),abs(p.z));
        shutter*=1.-smoothstep(1.22,1.47,sec)*smoothstep(.0,1.17,edge);
      }
      gl_FragColor=vec4(lit*shutter,shutter);
    }`,{transparent:!0,depthWrite:!1}));e.renderOrder=5,i.add(e);let n=new ie(new si(2.83,1.54,2.83),Kt(t,`
     varying vec3 p;
     void main(){
       p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,Os+`
     varying vec3 p;
     void main(){
       float d=abs(p.y);
       vec3 col=lightColor();
       float x=abs(min(abs(p.x),abs(p.z)));
       float phase=smoothstep(.1,1.2,sec);
       float beam=(1.-smoothstep(.0,.73,d))*exp(-d*(7.-phase*3.2));
       float core=beam*(.35+.90*phase)*(.64+.36*cos(x*2.11));
       gl_FragColor=vec4(col,core*lamp()*.71*(1.-smoothstep(1.19,1.5,sec)));
     }`,he));return n.renderOrder=6,i.add(n),(s,r)=>{n.visible=e.visible=s>.035&&s<1.97;let o=r*(1-ph(s,1.21,1.4));e.scale.y=.045+o,n.position.y=e.position.y=.696+o/2}}function gv(i,t,e,n,s){let r=be(8659),o=[],a=[],c=[];for(let h=0;h<3450;h++){let u=r();o.push(r(-1.255,1.255),r(-1,.59),r(-1.255,1.255)),a.push(r(0,te),u*u*u*.057+.011,0,r()),c.push(0,0,0,0)}for(let[h,u,f]of[[e,1,775],[n,2,321],[s,3,602]])for(let d=0;d<f;d++){let g=Math.floor(r(0,h.xyz.length/3));o.push(h.xyz[g*3],h.xyz[g*3+1],h.xyz[g*3+2]),a.push(r(0,te),d%19?r(.017,.066):r(.19,.52),u,r()),c.push(h.props[g*4+2],h.uv[g*2+1],h.props[g*4+3],0)}return o.push(0,.252,1.768),a.push(.24,.736,3,.71),c.push(3,.5,1,1),Ce(i,ae({position:o,props:a,meta:c}),Kt(t,Os+`
    attribute vec4 props,meta;
    uniform float px;
    varying float spark,intensity,champagne;
    void main(){
      float phase=props.x,kind=props.z;
      vec3 pos=position;
      float wave=.5+.5*cos(phase+t*(1.6+props.w*2.));
      float strength=pow(wave,6.);
      spark=step(.12,props.y);
      intensity=mix(.25+strength*1.22,strength,spark);
      intensity*=1.-smoothstep(1.56,1.96,sec);
      champagne=props.w;
      if(kind<.5){
        pos.y=-1.+mod(pos.y+1.+t*(.068+.147*props.w)+charge*.27+max(sec,0.)*.59,1.61);
        pos.x+=.041*sin(t*.82+phase+pos.y*3.);
        pos.z+=.038*cos(t*1.03+pos.y*7.+phase);
        intensity*=.57+charge*.48;
      }else{
        pos.xz*=1.013;
        if(kind>1.5&&kind<2.5){
          pos.y+=rising()+max(0.,sec-1.2)*7.;
          intensity*=1.-smoothstep(1.2,1.33,sec);
        }
        if(kind>2.5){
          pos=loosen(pos,meta.x,meta.y,meta.z,sec);
          intensity*=1.-smoothstep(.04,.46,sec);
          if(meta.w>.5)intensity=(.67+strength*.61)*(1.-smoothstep(.02,.3,sec));
        }
      }
      vec4 eye=modelViewMatrix*vec4(pos,1.);
      gl_Position=projectionMatrix*eye;
      float width=props.y*px/max(.1,-eye.z);
      gl_PointSize=clamp(width*(.69+strength*.49),1.,144.);
    }`,`
    varying float spark,intensity,champagne;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;
      float r=length(q);
      float point=exp(-r*5.2)+1.14*exp(-r*r*27.);
      float rays=max(0.,1.-r)*exp(-abs(q.x*q.y)*173.);
      vec3 color=mix(vec3(1.,.55,.094),vec3(1.,.964,.72),champagne);
      float shine=mix(point,point*.67+rays,spark);
      gl_FragColor=vec4(color,shine*intensity);
    }`,he),7)}function vv(i,t,e,n,s){let r=be(6431),o=[],a=[],c=[],l=[];for(let[f,d,g]of[[s,0,960],[n,1,2250],[e,2,1500]])for(let v=0;v<g;v++){let m=Math.floor(r(0,f.xyz.length/3)),p=r(0,te),_=r(),A=r(),M=r();for(let[y,b]of[[-.65,-.53],[.78,-.63],[.38,1.04]])o.push(f.xyz[m*3],f.xyz[m*3+1],f.xyz[m*3+2]),a.push(d,p,_,A),c.push(f.props[m*4+2],f.uv[m*2+1],f.props[m*4+3],M),l.push(y,b)}let h=ae({position:o,props:a,meta:c,uv:l}),u=new ie(h,Kt(t,Os+`
    attribute vec4 props,meta;
    varying vec3 color;
    varying float opacity;
    void main(){
      float id=props.x,p=props.y,s=props.z,tumble=props.w;
      vec3 c=position;
      float delayed=.035+.36*(.52*meta.w+.48*(1.-meta.y));
      float start=id<.5?delayed:id<1.5?1.218+.176*meta.w:1.60+.36*(.6*meta.w+.4*(.37-.5*c.y));
      float age=max(0.,sec-start);
      float duration=(.52+.76*tumble)*(id<.5?.71:1.);
      float k=age/duration;
      float radius=.15+s*.94;
      vec3 velocity=vec3(sin(p),cos(p*2.)*.73+.78,cos(p))*radius;
      if(id<.5){
        c=loosen(c,meta.x,meta.y,meta.z,start);
        velocity*=2.1;
        velocity.x+=meta.z*.67;
      }else if(id<1.5){
        c.y+=.28+(start-1.2)*7.;
        velocity*=4.46;
        velocity.xz+=c.xz*(.29+1.15*tumble);
        velocity.y+=1.46;
      }else{
        c.y-=max(start-1.6,0.)*.5;
        velocity*=1.74;
        velocity.y-=1.9;
      }
      c+=velocity*age;
      c.y-=(id<.5?1.35:4.7)*age*age;
      c+=vec3(sin(age*9.+p),sin(p*6.+age*7.),cos(age*6.+p))*.29*age;
      float angle=(18.+tumble*15.)*age+p;
      float flip=sin(angle*1.235);
      float size=.012+.054*pow(s,5.);
      size*=id<.5?.65:1.;
      size*=1.-smoothstep(.28,.90,k);
      size*=step(start,sec);
      vec2 f=uv*vec2(.38+.72*abs(flip),1.);
      f=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*f;
      vec4 eye=modelViewMatrix*vec4(c,1.);
      // Give large flakes a soft near-plane and screen-edge falloff.
      vec4 centerClip=projectionMatrix*eye;
      float edge=1.-max(abs(centerClip.x),abs(centerClip.y))/max(.001,centerClip.w);
      float clear=smoothstep(.32,1.43,-eye.z)*smoothstep(.004,.086,edge);
      eye.xy+=size*f*sqrt(clear);
      gl_Position=projectionMatrix*eye;
      opacity=clear*(1.-smoothstep(.29,.9,k))*(1.-smoothstep(2.06,2.62,sec));
      color=mix(vec3(.76,.263,.026),vec3(1.,.97,.75),.5+.5*flip);
    }`,`
    varying vec3 color;
    varying float opacity;
    void main(){gl_FragColor=vec4(color,opacity);}
  `,{side:me,transparent:!0,depthWrite:!1}));return u.frustumCulled=!1,u.renderOrder=8,u.material.forceSinglePass=!0,i.add(u),u}function Ru(i,t){let e=new ge,n=new ge,s=new ge;e.name="Celestial reliquary",n.name="Rising crown",s.name="Clasp & ribbons",i.add(e,n,s);let r=uh(e,t,0),o=uh(n,t,1),a=uh(s,t,2);uv(r,o),dv(a),pv(a),Cu(e,t,!1),Cu(n,t,!0);let c=r.bake(),l=o.bake(),h=a.bake(),u=mv(i,t),f=gv(i,t,c,l,h),d=vv(i,t,c,l,h);function g(v,m,p){let _=.28*(.34*ph(m,.025,.41)+.66*ph(m,.24,1.2)),A=Math.max(m-1.2,0);n.position.y=_+A*7+A*A*5,n.rotation.z=A*.87,n.rotation.x=-A*.56,e.position.y=-Math.max(0,m-1.6)*.51,e.visible=m<2.16,n.visible=m<1.48,s.visible=m<.5,f.visible=m<2.05,d.visible=m>.035&&m<2.62,u(m,_)}return g(0,-1,0),g}var hs=`
vec3 tintOf(float lane) {
  if(lane<.5)return vec3(1.,.645,.135);
  if(lane<1.5)return vec3(.163,.63,1.);
  return vec3(1.,.292,.627);
}
`,zs=`
 varying vec4 light;
 void main(){
   vec2 q=gl_PointCoord*2.-1.;
   float d=dot(q,q);
   if(d>1.)discard;
   float glow=exp(-d*4.9)+.13*(1.-d);
   gl_FragColor=vec4(light.rgb,light.a*glow);
 }`,Bs=`
 varying vec4 light;
 varying float rays;
 void main(){
   vec2 q=gl_PointCoord*2.-1.;
   float d=length(q);
   if(d>1.)discard;
   float axis=min(abs(q.x),abs(q.y));
   float diag=abs(abs(q.x)-abs(q.y));
   float tail=exp(-axis*168.)*(1.-d)+.58*exp(-diag*142.-2.*d);
   float soft=exp(-d*5.7)*.56+exp(-d*d*49.)*.67;
   vec3 white=mix(light.rgb,vec3(1.),.83);
   vec3 c=white*1.86*exp(-410.*d*d)+light.rgb*soft
           +mix(white,light.rgb,d)*rays*(1.19*tail+.52*exp(-abs(q.y)*215.));
   gl_FragColor=vec4(c*light.a*(1.-smoothstep(.64,1.,d)),1.);
 }`;function mh(i,t,e,n,s,r){let o=new ie(new Ye(2,2),Kt(t,`
   uniform float sec,screenHeight;
   uniform vec2 size;
   varying vec2 q;varying float strength;
   void main(){
     float age=sec-${n.toFixed(3)};
     float peak=smoothstep(-.048,.008,age)*(1.-smoothstep(.013,.287,age));
     vec4 c=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
     vec2 scale=min(size.x,size.y)/size;
     c.xy+=position.xy*c.w*vec2(1.68,.91)*scale*(.79+.27*peak);
     gl_Position=c;
     q=position.xy;
     strength=peak*${s.toFixed(3)};
   }`,`
   varying vec2 q;varying float strength;
   void main(){
     vec2 p=q*vec2(1.846,1.);
     float r=length(p);
     float a=atan(p.y,p.x);
     float blade=pow(abs(cos(a*4.)),52.)+.63*pow(abs(cos(a*7.+.25)),21.);
     float beam=exp(-abs(p.y)*260.)*(1.-smoothstep(0.,1.77,abs(p.x)));
     vec3 c=vec3(${r.join(",")})*(.43*exp(-r*4.6)+.89*beam+blade*exp(-r*7.));
     gl_FragColor=vec4(c+vec3(1.,.96,.90)*exp(-r*r*79.),strength*(1.-smoothstep(.8,1.,abs(q.y))));
   }`,{...he,depthTest:!1}));return o.position.y=e,o.renderOrder=36,o.frustumCulled=!1,i.add(o),a=>{o.visible=a>n-.06&&a<n+.45}}function Pu(i,t,e){let n=new ge;i.add(n);let s=mh(n,t,8.575,8.72,.67,["1.",".822",".525"]),r=be(42851),o=[],a=[];for(let c=0;c<(e?4e3:8350);c++){let l=r(0,te),h=r(-.8,1),u=Math.sqrt(1-h*h),f=r(1.6,9.7),d=r()<.37?.24:1;o.push(Math.sin(l)*u*f,h*f*d,Math.cos(l)*u*f),a.push(r(),r(.013,.073),c%3,r())}return Ce(n,ae({position:o,props:a}),Kt(t,`
  uniform float sec,px;
  attribute vec4 props;
  varying vec4 light;
  ${hs}
  void main(){
    float time=sec-8.68-props.x*.056;
    float age=max(time,0.);
    vec3 p=vec3(0.,8.575,0.)+position*(1.-exp(-age*4.74));
    p.y-=2.09*age*age;
    vec4 eye=viewMatrix*vec4(p,1.);
    float f=.46+.54*pow(.5+.5*sin(14.*age+264.*props.w),2.);
    float alpha=smoothstep(.0,.054,time)*(1.-smoothstep(.16,.56+props.w*.85,age));
    float d=px*props.y*(.68+f)/max(.89,-eye.z);
    alpha*=smoothstep(.57,2.55,-eye.z)*min(1.,d);
    vec3 jewel=(viewMatrix*vec4(.0,8.575,.0,1.)).xyz;
    float gap=length(eye.xy*(jewel.z/eye.z)-jewel.xy);
    alpha*=.05+.95*smoothstep(.48,1.12,gap);
    gl_Position=projectionMatrix*eye;
    gl_PointSize=clamp(d,1.,22.);
    light=vec4(mix(tintOf(props.z),vec3(1.,.995,.98),.59*props.x),alpha*f);
  }`,zs,he),15),c=>{n.visible=c>=8.63&&c<10.24,s(c)}}var Iu=`
 uniform float sec,px;
 ${hs}
 vec3 surface(float a,float radius,float seed,float spray,out float crest){
   float age=max(0.,sec-4.595);
   float born=max(0.,age-radius*.012);
   float arrival=1.-exp(-born*6.22);
   float r=radius*arrival;
   float ripple=born-.045*r;
   float bounce=smoothstep(.0,.16,age)*(1.-smoothstep(.19,1.33,age));
   float lobe=.68*sin(5.*a-7.6*ripple-.78*r)+.24*sin(9.*a+5.*ripple)+.08*sin(13.*a+2.1*r);
   float height=.83+.57*lobe+.34*sin(2.96*r-10.8*age);
   float jet=smoothstep(.01,.22,age)*(1.-smoothstep(.24,1.12,age));
   float lift=bounce*(height*(.7+.085*r)+.12)+jet*spray*(.27+1.4*seed);
   float y=.095+.052*seed+.038*sin(3.*a-2.*age+r)+lift;
   float k=sin(a*3.-age*2.2+r*.23);
   r+=k*(.11*bounce+.037)+spray*(.21+.51*bounce);
   crest=.39+.45*height+.21*k;
   return vec3(sin(a)*r,y,cos(a)*r);
 }
 float powerAt(float seed,float depth){
   float appears=smoothstep(4.59,4.78,sec);
   float tail=(1.-.39*smoothstep(5.09,6.32,sec))*(1.-.44*smoothstep(7.76,8.54,sec));
   tail+=.23*smoothstep(8.71,9.1,sec);
   return appears*tail*(1.-smoothstep(9.18,10.65,sec))*smoothstep(.5,2.7,depth);
 }
`;function Lu(i,t,e){let n=new ge;i.add(n);let s=be(71172),r=mh(n,t,.16,4.61,1.04,[".74",".855","1."]),o=[3.27,6.58,4.91];function a(f){let d=[],g=[],v=f?e?136:278:e?32e3:71400;for(let m=0;m<v;m++){let p=s(0,te),_=m%3,A=s(),M=s(),y=s()<.35?Math.sqrt(s())*7.7:o[_]+(s()+s()+s()-1.5)*1.26,b=Math.max(.06,y),w=.07+s()**5;d.push(p,b,_),g.push(A,M,w,f?s(.13,.59):s(.011,.042))}Ce(n,ae({position:d,props:g}),Kt(t,Iu+`
    attribute vec4 props;
    varying vec4 light; varying float rays;
    void main(){
      float age=sec-4.61,seed=props.x;
      float a=position.x+age*(.13+.36/position.y)*mix(-.64,1.,step(1.5,position.z));
      float ridge;
      vec3 p=surface(a,position.y,seed,props.z,ridge);
      float spin=sin(43.*seed+age*(4.+props.y*14.));
      p.y+=props.z*(.115+.061*spin+.13*sin(a*6.+age));
      vec4 eye=viewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*eye;
      float size=px*props.w*(1.+.36*smoothstep(.24,.59,age))/max(.62,-eye.z);
      gl_PointSize=clamp(size,1.,${f?"86.":"12."});
      float lightness=powerAt(seed,-eye.z)*min(size,1.)*ridge;
      float hot=1.-smoothstep(.13,.85,age);
      vec3 col=mix(tintOf(position.z),vec3(1.,.95,.88),.23*props.y+.3*hot);
      rays=.86;
      ${f?"lightness*=1.28*pow(.5+.5*spin,12.);":"lightness*=(.58+.38*spin)*(.99+.42*hot+.43*smoothstep(.28,.6,age));"}
      light=vec4(col, lightness);
    }`,f?Bs:zs,he),f?9:7)}a(!1),a(!0);let c=[],l=[],h=384;for(let f=0;f<3;f++)for(let d=0;d<3;d++)for(let g=0;g<h;g++)for(let[v,m]of[[0,-1],[0,1],[1,-1],[1,-1],[0,1],[1,1]]){let p=(g+v)*te/h;c.push(p,o[f]+d*.112,f),l.push(d,m,0,0)}let u=new ie(ae({position:c,props:l}),Kt(t,Iu+`
  attribute vec4 props;
  varying vec4 tint;varying float s;
  void main(){
    float ridge,unused;
    float a=position.x,age=sec-4.61;
    vec3 p=surface(a,position.y,.5,.016,ridge);
    vec3 n=surface(a+.003,position.y,.5,.016,unused);
    vec4 eye=viewMatrix*vec4(p,1.);
    vec2 tanDir=(mat3(viewMatrix)*(n-p)).xy;
    s=props.y;
    float w=props.x<.5?.076:.026;
    eye.xy+=normalize(vec2(tanDir.y,-tanDir.x)+vec2(.000001))*s*w;
    gl_Position=projectionMatrix*eye;
    float run=pow(.5+.5*sin(2.*a+position.z*2.+age*3.7+.33*props.x),4.);
    float power=powerAt(.5,-eye.z)*(.34+1.46*run)*(props.x<.5?1.:.62);
    tint=vec4(mix(tintOf(position.z),vec3(1.,1.,.86),.34*run),power);
  }`,`
    varying vec4 tint; varying float s;
    void main(){gl_FragColor=vec4(tint.rgb,tint.a*(.34*exp(-3.*s*s)+.9*exp(-39.*s*s)));}
  `,{...he,side:me}));return u.renderOrder=8,u.frustumCulled=!1,u.material.forceSinglePass=!0,n.add(u),f=>{n.visible=f>4.54&&f<10.65,r(f)}}var gh=`
 uniform float sec,px;
 ${hs}
 float clockAt(float kind,float lane){
   if(kind<.5)return (sec-3.723-.031*lane)/(.887-.031*lane);
   if(kind<1.5)return (sec-5.01-.047*lane)/(3.446-.07*lane);
   return (sec-8.161)/1.005;
 }
 float fadeAt(float kind,float k){
   if(kind<.5)return smoothstep(.0,.058,k)*(1.-smoothstep(.95,1.105,k));
   if(kind<1.5)return smoothstep(-.012,.046,k)*(1.-smoothstep(.965,1.018,k));
   return smoothstep(0.,.185,k)*(1.-smoothstep(.492,1.,k));
 }
 vec3 pointAt(float kind,float lane,float k){
   k=clamp(k,0.,1.);
   if(kind<.5){
     float a=-1.01+2.094395*lane+7.29*k;
     float r=2.14*pow(max(0.,sin(k*3.141593)),.77);
     return vec3(sin(a)*r,mix(8.575,.161,smoothstep(0.,1.,k)),cos(a)*r);
   }
   if(kind<1.5){
     float a=1.85+lane*3.141593+17.76*(k*.76+.24*k*k);
     float rise=k*(1.09-.09*k);
     float r=3.62*pow(max(0.,1.-rise),.84)+.24*sin(3.14159*k);
     float y=mix(.325,8.575,rise)+.093*sin(a*2.)*sin(3.14159*k);
     return vec3(sin(a)*r,y,cos(a)*r);
   }
   float age=clamp((sec-8.161)/1.005,0.,1.);
   float a=k*16.65+lane*1.87;
   float radius=(.59+.64*smoothstep(.0,.32,age)+1.27*smoothstep(.53,.97,age))*(1.-lane*.076);
   float turn=(lane<.5?1.:-1.)*(.2+.36*age);
   vec3 p=vec3(sin(a),.342*cos(a),.94*cos(a))*radius;
   p.xy=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p.xy;
   vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
   vec3 up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
   return vec3(0.,8.575,0.)+p.x*right+p.y*up+p.z*cross(right,up);
 }
 vec3 shade(float kind,float lane){
   return tintOf(kind>1.5?2.*lane:lane);
 }
 float trailLength(float kind){
   return kind<.5?.394:kind<1.5?.469:.505;
 }
`;function vh(i,t,e,n){let s=new ge,r=be(42131+n*442);i.add(s);let o=n===0?3:2,a=n===1?390:216,c=[],l=[];for(let m=0;m<o;m++)for(let p=0;p<(n===2?2:4);p++)for(let _=0;_<a;_++)for(let[A,M]of[[0,-1],[0,1],[1,-1],[1,-1],[0,1],[1,1]])c.push((_+A)/a,m,n),l.push(p,M,0,0);let h=new ie(ae({position:c,props:l}),Kt(t,gh+`
  attribute vec4 props;
  varying vec4 light;varying float side;
  void main(){
    float kind=position.z,lane=position.y,k=position.x,thread=props.x;
    float front=clockAt(kind,lane),age=front-k;
    float len=trailLength(kind);
    float behind=smoothstep(.0,len,max(age,0.));
    float power=(1.-behind)*smoothstep(-.002,.005,age)*fadeAt(kind,min(front,.85));
    if(kind>1.5)power*=1.-smoothstep(.49,1.,front);
    else power*=1.-smoothstep(1.,1.31,front);
    if(kind>.5&&kind<1.5)power*=1.-.73*smoothstep(.86,1.,k);
    vec3 p=pointAt(kind,lane,k);
    vec3 dir=pointAt(kind,lane,k+.00075)-pointAt(kind,lane,k-.00075);
    vec4 eye=viewMatrix*vec4(p,1.);
    vec3 tangent=mat3(viewMatrix)*dir;
    vec2 d=tangent.xy-tangent.z*eye.xy/eye.z;
    vec2 normal=normalize(vec2(d.y,-d.x)+vec2(.000001));
    float wave=sin(k*30.+sec*2.8+4.74*thread)*.109+sin(k*71.+sec*3.2+thread)*.045;
    float width=(thread<.5?.041:thread<1.5?.179:.014)*(kind>1.5?.59:1.);
    width*=1.-.65*behind;
    float shift=thread>1.5?wave*smoothstep(.0,.12,age):0.;
    side=props.y;
    eye.xy+=normal*(shift+width*side);
    gl_Position=projectionMatrix*eye;
    float hot=.72+.28*cos(age*46.+lane*1.5+thread);
    vec3 c=mix(shade(kind,lane),vec3(1.,1.,.91),thread<.5?.55*hot:.08);
    light=vec4(c,power*(thread<.5?1.12:thread<1.5?.26:.72)*(.6+.5*hot));
  }`,`
  varying vec4 light;varying float side;
  void main(){gl_FragColor=vec4(light.rgb,light.a*pow(max(0.,1.-abs(side)),2.1));}
 `,{...he,side:me}));h.frustumCulled=!1,h.material.forceSinglePass=!0,h.renderOrder=9,s.add(h);let u=[],f=[],d=[],g=[],v=[9600,17e3,3850][n]*(e?.57:1);for(let m=0;m<v;m++){let p=r()**1.46,_=r()**2;u.push(p,m%o,n),f.push(_,r(.011,.052),r(),r()),d.push(r(-1,1),r(-1,1),r(-1,1))}Ce(s,ae({position:u,meta:f,offset:d}),Kt(t,gh+`
  varying vec4 light; attribute vec3 offset; attribute vec4 meta;
  void main(){
    float kind=position.z,lane=position.y,age=position.x;
    float f=clockAt(kind,lane);
    float k=f-age*trailLength(kind)*(kind>1.5?1.15:1.47);
    if(k<=.0||k>1.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
    vec3 p=pointAt(kind,lane,k);
    float tail=kind>1.5?.32:1.;
    float width=(.045+.14*age+.68*age*meta.x)*tail;
    p+=offset*width;
    p.y-=age*age*meta.x*tail*(kind<.5?1.73:.97);
    vec4 eye=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*eye;
    float blink=.5+.5*sin(meta.w*123.+sec*(13.+13.*meta.x));
    float d=px*meta.y*(.45+.82*blink)/max(.45,-eye.z);
    gl_PointSize=clamp(d,1.,17.);
    float alpha=(1.-smoothstep(.04,.94,age))*(.52+.57*blink)*min(d,1.);
    alpha*=smoothstep(.0,.08,k)*smoothstep(.6,1.5,-eye.z);
    if(kind<.5)alpha*=1.-smoothstep(.98,1.35,f);
    if(kind>1.5)alpha*=.61*(1.-smoothstep(.56,1.,f));
    if(kind>.5&&kind<1.5)alpha*=(.86-.74*smoothstep(.76,1.,k))*(1.-smoothstep(.985,1.3,f));
    vec3 tint=mix(shade(kind,lane),vec3(1.,.964,.811),.44*pow(meta.z,2.));
    light=vec4(tint,alpha);
  }`,zs,he),10);for(let m=0;m<o;m++)g.push(0,m,n);return Ce(s,ae({position:g}),Kt(t,gh+`
   varying vec4 light;varying float rays;
   void main(){
     float kind=position.z,lane=position.y;
     float front=clockAt(kind,lane);
     vec3 p=pointAt(kind,lane,front);
     vec4 eye=viewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*eye;
     float diameter=(kind>1.5?.74:kind>.5?2.2:1.54)*(.95+.059*sin(15.*sec));
     gl_PointSize=clamp(px*diameter/max(.5,-eye.z),1.,384.);
     light=vec4(shade(kind,lane),fadeAt(kind,front)*1.47);
     rays=kind<.5?.88:kind>1.5?.76:.63;
   }`,Bs,he),13),s}function Du(i,t,e){let n=vh(i,t,e,0),s=vh(i,t,e,1),r=vh(i,t,e,2),o=Lu(i,t,e),a=Pu(i,t,e);return c=>{n.visible=c>3.71&&c<4.95,s.visible=c>4.96&&c<9.74,r.visible=c>8.16&&c<9.17,o(c),a(c)}}function xv(i,t){let e=[],n=[],s=[];for(let a=0;a<6;a++)for(let c=0;c<484;c++)for(let[l,h]of[[0,-1],[0,1],[1,-1],[1,-1],[0,1],[1,1]]){let u=(c+l)/484,f=ls(u),d=ls(u+3e-4).sub(ls(u-3e-4)).normalize();e.push(f.x,f.y,f.z),n.push(d.x,d.y,d.z),s.push(u,h,a,a===0?.131:a===1?.33:.036)}let o=new ie(ae({position:e,tangent:n,props:s}),Kt(t,`
   attribute vec3 tangent;
   attribute vec4 props;
   uniform float lead,sec,story;
   varying vec4 v;
   void main(){
    float a=props.x,n=props.z;
    float d=lead-a;
    float flow=(1.-smoothstep(3.38,3.62,sec));
    float amp=flow*(1.-smoothstep(.01,.6,d))+.093*(1.-smoothstep(3.45,3.62,sec));
    float wave=sin(a*38.+n*1.69-story*7.)*.11+sin(a*61.+2.14*n+story*2.)*.044;
    vec3 base=position;
    vec4 p=viewMatrix*vec4(base,1.);
    vec3 axis=mat3(viewMatrix)*tangent;
    vec2 right=normalize(vec2(-axis.y,axis.x)+vec2(.00001));
    float width=props.w*mix(.18,1.,min(amp,1.));
    float separate=smoothstep(0.,.09,max(d,0.));
    float offset=n<1.5?0.:wave*(.76+.27*n)*separate;
    p.xy+=right*(props.y*width+offset);
    gl_Position=projectionMatrix*p;
    v=vec4(d,props.y,amp,n);
   }`,`
   varying vec4 v;
   void main(){
    if(v.x<0.||v.z<.002)discard;
    float profile=pow(1.-abs(v.y),v.w<.5?2.8:1.67);
    vec3 c=mix(vec3(1.,.37,.045),vec3(1.,.91,.49),profile);
    if(v.w>3.5)c=vec3(1.,.61,.21);
    float strength=(v.w<.5?1.4:v.w<1.5?.193:.70)*v.z;
    gl_FragColor=vec4(c,strength*profile);
   }`,{...he,side:me}));o.frustumCulled=!1,o.renderOrder=8,i.add(o)}function yv(i,t){let e=[],n=[],s=[],r=be(802);for(let o=0;o<14300;o++){let a=r(),c=ls(a),l=r()**2*2.8+.05,h=r(0,te);e.push(c.x,c.y,c.z),n.push(l*Math.cos(h),r(-1.21,1.67),l*Math.sin(h)),s.push(a,r(),r(.013,.069),r())}Ce(i,ae({position:e,cloud:n,props:s}),Kt(t,`
   attribute vec3 cloud;
   attribute vec4 props;
   uniform float story,sec,px;
   varying vec4 c;
   void main(){
     float k=props.x,id=props.y;
     float age=story-(1.2+2.2*k);
     float duration=.43+props.w*1.11;
     if(age<0.||age>duration){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
     float phase=age/duration;
     vec3 p=position+cloud*(age*.67+.032);
     p.y-=age*age*1.68;
     float sparkle=.5+.5*cos(42.*age+133.*id);
     float a=(1.-phase)*(.41+sparkle*.71);
     a*=1.-smoothstep(3.41,3.61,sec);
     vec4 view=viewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*view;
     a*=smoothstep(.27,1.13,-view.z);
     float dia=px*props.z*(.79+.37*sparkle)/max(.6,-view.z);
     gl_PointSize=clamp(dia,1.,38.);
     vec3 shade=mix(vec3(1.,.41,.045),vec3(1.,.965,.55),id);
     c=vec4(shade,a*min(1.,dia));
   }`,`
    varying vec4 c;
    void main(){
     vec2 p=gl_PointCoord*2.-1.;
     float r=dot(p,p);
     gl_FragColor=vec4(c.rgb,c.a*(exp(-r*4.)+.3*exp(-r*12.)));
    }`,he),9)}function _v(i,t){let e=new ie(new Ye(2,2),Kt(t,`
    uniform vec3 target;
    uniform vec2 view;
    uniform float sec;
    varying vec2 v;
    varying vec3 tint;
    varying vec3 energy;
    void main(){
     vec4 focus=projectionMatrix*viewMatrix*vec4(target,1.);
     float aspect=view.x/view.y;
     vec2 screen=vec2(min(1.,1./aspect),min(1.,aspect));
     float born=smoothstep(.12,.55,sec);
     float rush=smoothstep(1.06,1.21,sec);
     float collapse=smoothstep(3.4,3.642,sec);
     float boom=smoothstep(3.645,3.68,sec)*(1.-smoothstep(3.68,4.09,sec));
     float flare=mix(.27,.57,rush)*(1.-.83*collapse)+1.53*boom;
     gl_Position=vec4(focus.xy/focus.w+position.xy*screen*flare,0.,1.);
     tint=mix(vec3(.45,.36,1.),vec3(1.,.56,.095),smoothstep(.38,.52,sec));
     energy=vec3(born*(1.-smoothstep(3.78,3.97,sec)),boom,rush);
     v=position.xy;
    }`,`
    uniform float story;
    varying vec2 v;varying vec3 tint;varying vec3 energy;
    void main(){
     float a=atan(v.y,v.x),d=length(v);
     float glows=exp(-d*4.7)*.73+exp(-d*14.)*.68;
     float rays=pow(abs(cos(2.*a)),86.)*.91+pow(abs(cos(5.*a+story*1.4)),27.)*.37;
     float beam=exp(-abs(v.y)*160.)*.61*exp(-abs(v.x)*2.);
     float inner=1.39*exp(-d*d*309.);
     vec3 col=tint*(glows+rays*exp(-5.*d)+beam)+vec3(1.,.957,.793)*inner;
     float exitBeat=smoothstep(1.02,1.22,story)*(1.-smoothstep(1.28,1.65,story));
     col=mix(col,1.08*(1.-exp(-col*.97)),exitBeat*.72);
     gl_FragColor=vec4(col*energy.x*(.64+.36*energy.z+energy.y)*(1.-smoothstep(.56,1.,d)),1.);
    }`,{...he,depthTest:!1}));e.frustumCulled=!1,e.renderOrder=39,i.add(e)}function Av(i,t){let e=[],n=[],s=[],r=be(10342);for(let o=0;o<4400;o++){let a=r(0,te),c=r(-1,1),l=Math.sqrt(1-c*c),h=r(2,15.2);e.push(0,8.575,0),n.push(l*Math.cos(a)*h,c*h,l*Math.sin(a)*h),s.push(r(),r(.014,.085),r(),r(0,1))}Ce(i,ae({position:e,velocity:n,props:s}),Kt(t,`
   attribute vec4 props;
   attribute vec3 velocity;
   uniform float sec,px;
   varying vec4 col;
   void main(){
     float age=clamp(sec-3.65,0.,2.);
     vec3 p=position+velocity*(1.-exp(-age*2.2))*.65;
     p.y-=age*age*1.92;
     vec4 v=viewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*v;
     gl_PointSize=clamp(px*props.y/max(.7,-v.z),1.,30.);
     float brightness=smoothstep(.002,.067,age)*(1.-smoothstep(.07,.39+props.x*1.56,age))*smoothstep(.48,1.46,-v.z);
     col=vec4(mix(vec3(1.,.58,.095),vec3(.95,.97,1.),props.z*props.z),brightness);
   }`,`
    varying vec4 col;
    void main(){vec2 p=gl_PointCoord*2.-1.;gl_FragColor=vec4(col.rgb,exp(-dot(p,p)*4.)*col.a);}
    `,he),18)}function Cl(i,t,e,n,s){let r=new uo(.73,1.16,220,7),o=new ie(r,Kt(t,`
   uniform float sec;
   varying vec3 p;
   void main(){
     float age=max(sec-${n.toFixed(3)},0.);
     float r=1.-exp(-age*${e?"3.1":"4.7"});
     vec3 q=position*${e?"6.8":"8.85"}*r;
     vec4 v=modelViewMatrix*vec4(q,1.);
     gl_Position=projectionMatrix*v;
     p=vec3(position.xy,smoothstep(.0,.029,age)*(1.-smoothstep(.12,${e?"0.92":"0.81"},age)));
   }`,`
    varying vec3 p;
    void main(){
      float d=abs(length(p.xy)-1.);
      vec3 c=vec3(1.,.65,.21)*(.32*exp(-d*39.)+.96*exp(-d*314.));
      gl_FragColor=vec4(c,p.z);
    }`,{...he,side:me,depthTest:e}));o.rotation.order="YXZ",o.rotation.x=e?-Math.PI*.5:s,o.rotation.y=e?0:-1,o.position.y=e?.067:8.575,o.renderOrder=14,o.frustumCulled=!1,i.add(o)}function Uu(i,t,e){let n=new ge,s=new ge,r=new ge,o=new ge;i.add(n,s,r,o),xv(o,t),yv(o,t),_v(n,t),Av(s,t),Cl(s,t,!1,3.65,.87),Cl(s,t,!1,3.718,.22),Cl(r,t,!0,8.12,0),Cl(r,t,!0,8.42,0);let a=Du(i,t,e);return c=>{a(c),o.visible=c<3.63,n.visible=c>.06&&c<3.99,s.visible=c>=3.65&&c<5.65,r.visible=c>=8.12&&c<9.36}}function Nu(i,t){let e=Kt(t,`
  varying vec2 q;
  void main(){q=uv;gl_Position=vec4(position.xy,.9999,1.);}
 `,`
  varying vec2 q;
  uniform vec2 center,view;
  uniform float sec,t,charge;
  ${hn}
  void main(){
    vec2 p=(q-center)*vec2(view.x/view.y,1.);
    float r=length(p);
    float angle=atan(p.y,p.x);
    float rush=smoothstep(1.1,1.6,sec)*(1.-smoothstep(3.18,3.42,sec));
    vec2 v=p+vec2(.023*cos(.13*t),t*.007+sec*rush*.047);
    float dust=noise(v*3.)*.58+noise(v*7.)*.28+noise(v*22.)*.14;
    vec3 col=vec3(.004,.008,.028)+vec3(.026,.078,.147)*exp(-r*1.9)*(.4+.87*dust);
    float veil=exp(-abs(p.y+.195-.185*p.x+.32*(dust-.5))*6.);
    col+=vec3(.034,.049,.139)*veil*dust;
    col+=vec3(.062,.029,.088)*smoothstep(.3,.92,dust)*exp(-r*.95);
    float seam=smoothstep(.0,.28,sec)*(1.-smoothstep(1.24,1.7,sec));
    vec3 accent=mix(vec3(.33,.17,.052),vec3(.24,.23,.77),seam*(1.-smoothstep(.38,.54,sec)));
    col+=accent*exp(-r*4.8)*(.52+seam*.92+charge*.55);
    col+=vec3(.014,.114,.143)*smoothstep(4.1,7.23,sec)*exp(-abs(p.x)*2.35)*exp(-abs(p.y+.23+.18*dust)*3.2);
    float spokes=(noise(vec2(angle*24.,t*.32))*.52+noise(vec2(angle*54.,t*.31))*.48);
    col+=accent*pow(spokes,5.)*exp(-r*3.7)*(.27+seam*1.8);
    col+=vec3(.195,.163,.42)*pow(spokes,8.)*rush*smoothstep(.04,.65,r);
    col+=(hash21(gl_FragCoord.xy)-.5)*.005;
    gl_FragColor=vec4(col,1.);
  }`,{depthWrite:!1,depthTest:!1}),n=new ie(new Ye(2,2),e);n.frustumCulled=!1,n.renderOrder=-80,i.add(n);let s=be(126344),r=[],o=[];for(let u=0;u<5350;u++){let f=u<450?s(.004,.023):s(.001,.0055),d=u<198?1:0;r.push(s(-1.65,1.65),s(-.92,.92),s()),o.push(f,d,s(0,80),s())}Ce(i,ae({position:r,props:o}),Kt(t,`
  attribute vec4 props;varying vec4 v;
  uniform float t,sec,charge,screenHeight;
  uniform vec2 center,view;
  void main(){
    vec2 p=position.xy;
    float r=length(p),k=props.z;
    float flight=smoothstep(1.12,1.51,sec)*(1.-smoothstep(3.29,3.4,sec));
    float speed=1.+flight*(1.3+position.z);
    p+=vec2(.011*cos(k+t*.22),.018*sin(k+t*.21));
    p.y-=.25*flight;
    float rotate=-.015*t-.54*clamp(sec-1.19,0.,2.21);
    p=mat2(cos(rotate),sin(rotate),-sin(rotate),cos(rotate))*p*speed;
    float bokeh=props.y;
    float f=.52+.41*sin(k+t*(.65+props.w));
    float weight=(1.-smoothstep(7.23,9.05,sec))*(.17+.83*smoothstep(.103,.41,r));
    gl_Position=vec4((center+p*vec2(view.y/view.x,1.))*2.-1.,.99,1.);
    gl_PointSize=max(1.,screenHeight*props.x*mix(.78,5.3,bokeh)*speed);
    v=vec4(props.w,weight*(.34+f),bokeh,props.x);
  }`,`
  varying vec4 v;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float d=length(p);if(d>1.)discard;
    float a=mix(.88*exp(-5.*d*d),.099*(1.-smoothstep(.19,1.,d)),v.z);
    if(v.w>.010&&v.x>.76&&v.z<.5)a+=.53*exp(-abs(p.x*p.y)*125.)*(1.-d);
    gl_FragColor=vec4(mix(vec3(.52,.7,1.),vec3(1.,.66,.288),smoothstep(.18,.73,v.x)),a*v.y);
  }`,{...he,depthTest:!1}),-24);let a=[],c=[];for(let u=0;u<3350;u++){let f=s(0,te),d=s(1.4,10.1),g=s(-.99,.99),v=s(-.21,.43),m=s(.32,.92),p=s();for(let _=0;_<8;_++)a.push(f,d,g),c.push(v,m,p,_/7)}Ce(i,ae({position:a,props:c}),Kt(t,`
  attribute vec4 props;uniform float sec,t,px,charge;
  varying float fade;varying vec3 col;
  void main(){
    float a=position.x,r=position.y,h=position.z;
    float k=props.z,b=props.w;
    float start=max(0.,sec);
    float pull=clamp((start-props.x-.11*b)/props.y,0.,1.)*smoothstep(0.,.206,sec);
    float inwards=pull*pull;
    float rad=r*(1.-inwards)+.19;
    a+=.15*sin(t*.68+k*44.)+.18*t*(1.-k)+2.*inwards;
    vec3 p=rad*vec3(cos(a),h,sin(a));
    p.z*=.66;
    p.y+=.69*inwards;
    p+=vec3(.12*cos(k*51.+t),.21*sin(k*71.+t),0.)*(1.-pull);
    float wind=smoothstep(1.2,1.6,sec)*(1.-smoothstep(3.16,3.42,sec));
    if(sec>1.2) {
       float time=clamp((sec-1.2)/2.2,0.,1.);
       p=vec3(cos(a)*(1.+r),12.*h+4.-time*8.-b*wind*1.85,sin(a)*(1.+r));
    }
    vec4 v=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*v;
    float tails=max(smoothstep(.02,.71,pull),wind);
    fade=(b<.01?1.:tails*.60)*(1.-b);
    fade*=sec<1.2?(1.-smoothstep(.88,1.,pull))*(.33+pull+.38*charge):wind*.85;
    fade*=smoothstep(1.,4.,-v.z);
    col=mix(vec3(1.,.6,.145),vec3(.46,.68,1.),step(.86,k));
    col=mix(col,vec3(.53,.38,1.),smoothstep(.02,.18,sec)*(1.-smoothstep(.36,.55,sec)));
    gl_PointSize=clamp(px*(.013+k*k*.062)*(1.+charge*.65)/max(2.,-v.z),1.,49.);
  }`,`varying float fade;varying vec3 col;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);
    gl_FragColor=vec4(col,fade*exp(-d*4.));
  }`,he),1);let l=[],h=[];for(let u=0;u<2400;u++){let f=s(),d=s(-1,1);l.push(s(0,te),1.93+Math.pow(d,3)*.81+(f>.91?.28:0),-1.53+s(-.046,.046)),h.push(s(.009,.032),s(),s(),s())}Ce(i,ae({position:l,props:h}),Kt(t,`
  attribute vec4 props;uniform float t,sec,px,charge;varying float light;
  void main(){
   float k=props.y,a=position.x+t*(.17+.37*k)+charge+max(0.,sec)*3.;
   float r=position.y*(1.-.54*smoothstep(.0,.99,sec));
   vec3 p=vec3(r*sin(a),position.z+.03*cos(4.*a+.51*t),r*cos(a));
   vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
   gl_PointSize=clamp(px*props.x/(-v.z),1.,6.);
   light=(.38+.36*cos(a*4.+t*.81))*(.75+charge)*(1.-smoothstep(.15,.92,sec));
  }`,"varying float light;void main(){vec2 uv=gl_PointCoord-.5;gl_FragColor=vec4(1.,.601,.17,light*exp(-dot(uv,uv)*18.));}",he),2)}function Fu(i,t){let e=[],n=[],s=[],r=be(40551);for(let a=0;a<172;a++){let c=a%4,l=r(-1.3,1.3),h=r(),u=c*Math.PI/2,f=1.358*Math.sin(u)+l*Math.cos(u),d=1.358*Math.cos(u)-l*Math.sin(u),g=r(.08,.77),v=r(-.65,1.21),m=r(1,45);for(let[p,_]of[[0,-1],[0,1],[1,-1],[0,1],[1,1],[1,-1]])e.push(f,.73,d),n.push(h,g,v,m),s.push(p,_)}let o=new ie(ae({position:e,props:n,uv:s}),Kt(t,`
   attribute vec4 props;
   uniform float sec,t;
   varying vec2 f;varying float o;
   void main(){
    f=uv;
    float gain=smoothstep(.04,.38,sec)*(.53+.47*smoothstep(.4,.62,sec))*(1.-smoothstep(1.19,1.53,sec));
    float extra=smoothstep(.52,1.21,sec);
    vec3 p=position;
    p.y+=.14*smoothstep(0.,1.21,sec);
    vec3 dir=normalize(vec3(p.x,props.z,p.z));
    vec4 pt=modelViewMatrix*vec4(p,1.);
    vec3 V=normalize(mat3(modelViewMatrix)*dir);
    vec3 normal=normalize(cross(V,vec3(0.,0.,1.)));
    float len=(.26+props.x*4.)*(gain+.47*extra)*(.91+.09*sin(9.*t+props.w));
    pt.xyz+=V*uv.x*len+normal*uv.y*(.014+uv.x*props.y*gain);
    gl_Position=projectionMatrix*pt;
    o=(.14+.16*pow(props.x,3.))*(.86+.14*sin(24.*t+props.w))*gain;
   }`,`
   varying vec2 f;varying float o;uniform float sec;
   void main(){
     vec3 light=mix(vec3(.48,.34,1.),vec3(1.,.655,.19),smoothstep(.385,.53,sec));
     gl_FragColor=vec4(light,o*pow(1.-abs(f.y),1.62)*pow(1.-f.x,1.5));
   }`,{...he,side:me}));o.frustumCulled=!1,o.renderOrder=20,i.add(o)}function Ou(i,t){let e=[],n=[],s=[],r=[],o=[],a=be(292),c=be(455);function l(g,v,m,p,_,A){let M=.49*Ui.smoothstep(Math.abs(g),5,22)+c(0,.13);function y(F,J,k,$,ht){for(let lt of $?[F,J,k,F,k,$]:[F,J,k])e.push(...lt),n.push(...ht),o.push(M)}let b=(v+4)*.286+.08;m*=.63,p*=.6;let w=Math.sin(_),C=Math.cos(_),x=(F,J,k=0)=>[g+m*(F*C+k*w),b+p*J,v+m*(k*C-F*w)],S=A?1.79:1.66,P=A?[.21,.24,.32]:[.114,.144,.216],N=[.31,.425,.59],O=[.09,.12,.174],B=[1,.72,.27],W=(F,J,k)=>{s.push(...F),r.push(J,k,a(0,30),M)};for(let F of[-1,1]){let J=A?x(0,S,-.63):x(0,S,.085),k=A?J:x(0,S,-1.31),$=x(F*.64,.98,.085),ht=x(F*.64,.98,-1.31);if(y(J,$,ht,k,F===1?[.34,.43,.58]:N),y(x(F*.5,0),x(F*.5,1),x(F*.5,1,-1.24),x(F*.5,0,-1.24),O),y($,J,x(0,S-.075,.085),x(F*.64,.91,.085),[.23,.251,.31]),y($,ht,x(F*.64,.91,-1.31),x(F*.64,.91,.085),[.29,.33,.4]),!A)for(let lt of[1,2,3]){let z=lt*.32;y(x(F*.502,.52,-z-.061),x(F*.502,.78,-z-.061),x(F*.502,.78,-z+.061),x(F*.502,.52,-z+.061),B),W(x(F*.51,.65,-z),.49,.32)}}y(x(-.5,0),x(.5,0),x(.5,1),x(-.5,1),P),A?(y(x(-.64,.98,.085),x(.64,.98,.085),x(0,S,-.63),null,O),y(x(-.35,.16),x(.35,.16),x(.35,.76),x(-.35,.76),O),y(x(-.031,S,-.63),x(.031,S,-.63),x(.031,S+.105,-.63),x(-.031,S+.105,-.63),B),W(x(0,S+.075,-.63),.4,.72)):(y(x(-.5,1),x(.5,1),x(0,S),null,P),y(x(-.115,0,.01),x(.115,0,.01),x(.115,.7,.01),x(-.115,.7,.01),O));for(let F of A?[-.2,0,.2]:[-.307,.307,0]){let J=A?.83:F===0?1.18:.59,k=A?.046:.076;y(x(F-k,J-k*1.28,.015),x(F+k,J-k*1.28,.015),x(F+k,J+k*1.28,.015),x(F-k,J+k*1.28,.015),B),W(x(F,J,.048),m*.98,a(.87,1.14))}W(x(0,.56,.15),3.06*m,.21)}for(let[g,v,m]of[[-16.1,-6.3,12],[8.88,-7.1,10],[-24,-7,7],[17,-8,6]])for(let p=0;p<m;p++){let _=g+(p-m*.5)*.56,A=p%2===1;l(_,v-(A?.1:2.6)-a(0,1.6),a(.74,1.14),a(.72,1.17),a(-.59,.59),!1)}l(-17.04,-7.34,.65,2.02,.355,!0),l(9.84,-7.55,.62,1.95,-.18,!0);for(let g of[-7.06,-6.2,-5.82,4.22,5.41])l(g,a(-9.1,-6.55),a(.71,.96),a(.77,1.05),a(-.46,.39),!1);for(let g=0;g<128;g++){let v=a(-31,24),m=a(-11,-7.2),p=(m+4)*.286+.67+.51*Math.sin(v*.81)+a(-.25,.32);s.push(v,p,m),r.push(a(.16,.68),a(.37,.91),a(0,30),a(.16,.57))}let h=`
   uniform float sec;
   float lantern(float delay){
     float on=smoothstep(8.04,8.49,sec-delay);
     return on+.12*sin(3.14159265*on);
   }`,u=Kt(t,`
   ${h}
   attribute vec3 color;attribute float waitTime;
   varying vec3 c;varying float visibility;
   void main(){
     c=color;
     if(color.r>.99)c=mix(vec3(.044,.067,.092),color,lantern(waitTime));
     visibility=smoothstep(7.70,8.45,sec-waitTime*.29);
     gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
   }`,`
   varying vec3 c;varying float visibility;
   void main(){
     if(visibility<=0.)discard;
     gl_FragColor=vec4(c*.56+vec3(.033,.075,.125),visibility);
   }`,{side:me,blending:ai,blendSrc:kn,blendDst:ni}),f=ae({position:e,color:n});f.setAttribute("waitTime",new ve(o,1));let d=new ie(f,u);d.renderOrder=-48,i.add(d),Ce(i,ae({position:s,props:r}),Kt(t,`
    ${h}
    attribute vec4 props;
    uniform float t,farHeight;
    varying vec3 lamp;
    void main(){
      vec4 p=viewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*p;
      gl_PointSize=clamp(.5*projectionMatrix[1][1]*farHeight*props.x/(-p.z),1.,96.);
      float phase=t*(.68+.02*props.z)+props.z;
      float flicker=.94+.044*sin(phase)+.016*sin(phase*2.9);
      lamp=vec3(lantern(props.w)*props.y*flicker,.388+.064*cos(props.z),.432+.068*sin(props.z));
    }`,`
    varying vec3 lamp;
    void main(){
      float falloff=length(gl_PointCoord-.5)*2.;
      float iris=1.-smoothstep(lamp.y*.54,lamp.y,falloff);
      float a=lamp.x*(.54*iris+.41*exp(-falloff*falloff*5.2));
      gl_FragColor=vec4(1.,lamp.z+.098*iris,.073+.104*iris,a);
    }`,he),2)}var zu=`
 varying vec2 q;
 varying vec3 skyRay;
 varying vec3 skyline;
 varying float shore;
 uniform vec2 view;
 void main(){
   q=position.xy*.5+.5;
   // The sky is infinitely distant. Use the physical view rotation and
   // focal length, independent of the tree's off-axis layout and orbit.
   vec2 focal=vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
   skyRay=vec3(position.xy/focal,-1.)*mat3(viewMatrix);
   vec4 h=projectionMatrix*viewMatrix*vec4(0.,-5.7,-24.,1.);
   skyline=vec3(h.xy/max(.01,h.w)*.5+.5,36./projectionMatrix[1][1]);
   // In the crane shot the row of chalets spans a diagonal, not a
   // horizontal. Project the shore as a line in homogeneous screen space.
   vec4 bank=projectionMatrix*viewMatrix*vec4(0.,-.65,-7.7,1.);
   vec4 along=projectionMatrix*viewMatrix*vec4(1.,0.,0.,0.);
   vec3 line=cross(bank.xyw,along.xyw);
   shore=.5*dot(line,vec3(position.xy,1.))/max(.001,length(line.xy*vec2(view.y/view.x,1.)));
   gl_Position=vec4(position.xy,.99999,1.);
 }`;function Bu(i,t){let e=new ie(new Ye(2,2),Kt(t,zu,`
 varying vec2 q;
 varying vec3 skyRay;
 uniform float t;
 ${hn}
 float rangeHeight(float x,float i){
   vec2 p=vec2(x,7.62*i);
   float mass=.43*noise(p*.39)+.31*noise(p*.72)+.16*noise(p*2.5)
     +.071*noise(p*5.5)+.033*noise(p*14.9)+.013*noise(p*50.);
   return mass*(i==1.?4.36:2.94);
 }
 vec3 curtain(vec2 sky,float shift,float k){
   float x=sky.x+.039*sin(sky.x*10.+t*.036+k)+.009*sin(30.*sky.x-t*.05);
   float edge=shift+.057*sin(x*8.6+k+.049*t)+.024*sin(x*17.5-.031*t+k)
         +.012*sin(x*33.+.066*t)+.01*noise(vec2(x*61.,1.+k+.065*t));
   float h=sky.y-edge;
   float sweep=x-.31*h+.01*sin(h*13.+x*4.+t*.04)+t*.0046;
   float broad=noise(vec2(14.*sweep,k+t*.022));
   float rib=noise(vec2(sweep*82.,k+h*2.));
   float silk=.32+.41*broad+.165*rib+.105*noise(vec2(312.*sweep,k+.4*h));
   float core=smoothstep(-.028,.011,h)*exp(-max(h,0.)*(11.6-5.*broad));
   vec3 hue=mix(vec3(.012,.305,.232),vec3(.172,.109,.338),smoothstep(0.,.154,h));
   float strength=.46+.54*noise(vec2(5.*x+k,t*.015));
   return strength*silk*(core*hue+vec3(.012,.083,.104)*exp(-abs(h)*14.));
 }
 void main(){
   vec3 dir=normalize(skyRay);
   vec2 p=vec2(atan(dir.x,-dir.z),asin(clamp(dir.y,-1.,1.)));
   vec2 s=p*vec2(1.36,2.27)-vec2(t*.003,0.);
   float m=.53*noise(s*3.)+.25*noise(s*7.1)+.14*noise(s*18.)+.08*noise(s*36.);
   float horizon=1.-smoothstep(-.22,.25,p.y);
   vec3 col=mix(vec3(.008,.019,.062),vec3(.047,.151,.277),horizon);
   float dust=exp(-abs(p.y+.42*p.x-.16+.18*(m-.5))*11.);
   col+=vec3(.073,.104,.232)*m*m*(.50+1.48*dust);
   // Only upward rays see the aurora. Looking down into the basin
   // cannot project it onto the lake even at the widest field of view.
   if(dir.y>0.){
     vec3 polar=curtain(p,.112,.7)+.48*curtain(p,.207,3.9)+.66*curtain(p,.447,1.37);
     col+=polar*smoothstep(.014,.076,dir.y);
   }
   vec2 wide=vec2(p.x*18.,(p.y+.262)*17.3);
   float e=wide.y;
   col+=vec3(.067,.146,.248)*exp(-abs(e-1.14)*.49)*(.46+m);
   if(e<4.8)for(int j=0;j<2;j++){
     float r=float(j+1);
     float x=wide.x+.32*noise(wide*.82)+.076*noise(wide*4.5);
     float mountain=rangeHeight(x,r);
     float depth=mountain-e;
     float face=mountain-rangeHeight(x+.093,r);
     vec3 shadow=j==0?vec3(.077,.161,.27):vec3(.032,.086,.163);
     vec2 crag=vec2(wide.x+e*.52,wide.y*.51);
     float rock=noise(crag*6.)*.59+noise(crag*18.)*.29+noise(crag*53.)*.12;
     float ridge=smoothstep(.39,.82,rock+face*.87-depth*.43);
     vec3 colour=shadow+vec3(.156,.239,.31)*ridge;
     colour+=vec3(.065,.111,.17)*(1.-smoothstep(-.5,1.61,e+.53*m));
     col=mix(col,colour,smoothstep(-.04,.065,depth));
   }
   col=mix(col,vec3(.08,.146,.238),1.-smoothstep(-.36,1.36,e));
   gl_FragColor=vec4(col*(1.-.34*dot(q-.5,q-.5)),1.);
 }`,{depthWrite:!1,depthTest:!1}));e.frustumCulled=!1,e.renderOrder=-50,i.add(e)}function bv(i){let t="";for(let e=0;e<i;e++){let n=e*2.39996323,s=Math.sqrt((e+.5)/i);t+="light+=texture2D(valley,q+circle*vec2("+(s*Math.cos(n)).toFixed(5)+","+(s*Math.sin(n)).toFixed(5)+`)).rgb;
`}return t+"light*="+(1/(i+1)).toFixed(7)+";"}function ku(i,t,e,n){let s=new ln(8,8);s.depthTexture=new Ss(8,8,os);let r={...e,valley:{value:s.texture},depthMap:{value:s.depthTexture},clipRange:{value:new Jt}},o=new ie(new Ye(2,2),Kt(r,zu,`
 varying vec2 q;
 varying vec3 skyline;
 varying float shore;
 uniform sampler2D valley,depthMap;
 uniform vec2 clipRange,view;
 uniform float t,sec;
 ${hn}
 float mist(vec2 p,float speed){
   p.x+=t*speed;
   p.y+=.53*noise(vec2(p.x,t*.028));
   return .57*noise(p)+.28*noise(p*2.7+vec2(t*.021,0.))+.15*noise(p*5.6);
 }
 void main(){
   float z=texture2D(depthMap,q).x;
   float d=clipRange.x*clipRange.y/mix(clipRange.y,clipRange.x,z);
   float focus=length(cameraPosition-vec3(0.,4.45,0.));
   float coc=smoothstep(.03,.62,abs(1.-focus/d));
   vec2 axis=vec2(view.y/view.x,1.);
   vec2 p=(q-skyline.xy)/axis;
   float crane=smoothstep(7.6,12.8,cameraPosition.y);
   p.y=mix(p.y,shore+.032,crane);
   // 35 mm-like defocus on the village. The much larger-scale hills
   // and high clouds need only a soft atmospheric diffusion.
   float low=1.-smoothstep(.086,.22,abs(p.y));
   vec2 circle=axis*mix(.00295+.0031*crane,.0036+.0048*coc+.0044*crane,low);
   vec3 light=texture2D(valley,q).rgb;
   ${bv(n?8:14)}
   float fog=(.165*smoothstep(4.,25.,d-focus)+.14*crane)*low;
   light=mix(light,vec3(.115,.218,.358),fog);
   if(abs(p.y)<.32){
     float h=p.y-.042;
     float high=mist(p*vec2(5.9,25.)+2.2,-.042);
     float drift=mist(p*vec2(9.7,54.)-.8,.067);
     float volume=.26*exp(-pow(abs(h-.036+.049*(high-.5))*12.,2.))*(.28+high)
        +.40*exp(-pow(abs(h+.018+.022*(drift-.5))*20.,2.))*drift;
     float lamp=smoothstep(.04,.37,light.r-light.b);
     light=mix(light,vec3(.20,.344,.517),volume*(1.-.62*lamp)*(1.+.41*crane));
   }
   // The upper edge of a downward view is distant forest and snow.
   // Keep a little blue air over it even beyond the projected waterline.
   light=mix(light,vec3(.093,.18,.30),crane*.29*smoothstep(.039,.29,p.y));
   light+=(hash21(gl_FragCoord.xy)-.5)*.006;
   gl_FragColor=vec4(light,smoothstep(7.2,8.5,sec));
 }`,{blending:ai,blendSrc:kn,blendDst:ni,depthTest:!1,depthWrite:!1}));return o.frustumCulled=!1,o.renderOrder=-50,i.add(o),{releaseBuffers(){s.dispose()},resize(a,c){let l=n?.5:.625;s.setSize(Math.ceil(a*l),Math.ceil(c*l)),e.farHeight.value=s.height},draw(a,c){r.clipRange.value.set(c.near,c.far),a.setRenderTarget(s),a.render(t,c)}}}function Vu(i){let t=parseInt(i.slice(1),16),e=[t>>16,t>>8&255,t&255],n=Math.max(...e),s=Math.max(8,n),r=.43+.57*n/255;return e.map(o=>(o+s-n)*r/s)}var An=`
 uniform vec4 customLight;
 vec3 lampRGB(){
   vec3 rgb=customLight.rgb;
   float peak=max(max(rgb.r,rgb.g),rgb.b);
   float base=max(8./255.,peak);
   return (rgb+(base-peak))*((.43+.57*peak)/base);
 }
`;var Mv={blending:ai,blendSrc:kn,blendDst:ni};function Gu(i,t,e){if(i.position.y<=0||i.position.z<=0)return e;let n=t.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).elements,s=n[12]-9.8*n[8],r=n[13]-9.8*n[9],o=n[15]-9.8*n[11],a=r*n[3]-o*n[1],c=o*n[0]-s*n[3],l=s*n[1]-r*n[0];if(c<=1e-4)return e;let h=.5*(1+(Math.abs(a)-l)/c);return Math.max(0,Math.min(e,Math.ceil(e*h)+8))}function Sv(i,t){let e=new Ye(125,75,48,72);e.rotateX(-Math.PI*.5),e.translate(0,0,-22);let n=new ie(e,Kt(t,`
 varying vec3 v;
 void main(){
   v=position;
   // Flat around the gifts so the mirror joins at the contact shadows.
   // A .286 slope was parallel to the hero viewing ray (6.3 / 22).
   // Keep a finite strip of shoreline in screen space for the fog blend.
   v.y-=max(-5.75-v.z,0.)*.10;
   gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);
 }`,`
 varying vec3 v;
 uniform float t,burst,sec,shape;
 uniform vec2 size,styleMix;
 uniform sampler2D pool;
 ${An}
 ${hn}
 float orbit(float d,float width,float aa){
   return exp(-abs(d)/(width+aa*.37))*width/(width+aa*.37);
 }
 void main(){
   vec2 p=v.xz;
   float r=length(p),aa=min(.3,fwidth(r));
   if(sec<=7.2||v.z< -9.8)discard;
   float n=noise(p*1.45),b=noise(p*6.);
   float bearing=atan(p.x,p.y);
   vec3 ice=mix(vec3(.033,.076,.153),vec3(.116,.205,.316),.62*n+.16*b);
   float circle=exp(-pow(abs(r-2.26)*.63,2.));
   float band=.5+.5*sin(bearing*10.+b);
   vec3 spill=mix(vec3(.59,.342,.089),lampRGB()*.59,customLight.w);
   ice+=spill*circle*(.49+.18*band+.34*n)*(1.-burst);
   ice*=mix(.32+.68*smoothstep(.82,3.15,r+.24*n),1.,burst);
   ice+=burst*vec3(.53,.073,.106)*exp(-length(p*vec2(.54,1.)))*(.94+.17*sin(t*4.5));
   ice+=burst*vec3(.29,.027,.06)*exp(-abs(p.x)*1.2)*smoothstep(2.,4.,p.y)*(.57+.43*sin(p.y*27.+b*4.));
   ice*=mix(.97,.49,smoothstep(3.1,7.2,p.y));
   vec2 uv=gl_FragCoord.xy/size;
   vec2 film=uv*vec2(size.x/size.y,1.)*900.;
   // Long horizontal capillary waves. Offsets are in image pixels so
   // DPR or a wider frustum cannot turn the surface into mosaic tiles.
   float swell=noise(film*vec2(.009,.171)+vec2(.09,-.38)*t);
   float silk=noise(film*vec2(.057,.61)+vec2(-.26,.18)*t+.42*swell);
   float line=.58*swell+.42*silk;
   float shore=smoothstep(2.28,6.9,r);
   float thaw=smoothstep(7.78,8.76,sec-.27*smoothstep(2.,8.,r));
   float strength=thaw;
   vec3 ray=normalize(cameraPosition-v);
   float fresnel=pow(1.-clamp(ray.y,0.,1.),4.);
   float mirror=strength*mix(smoothstep(.84,2.63,r),1.,burst);
   if(mirror>.001){
     vec2 px=1./size;
     vec2 bend=vec2((swell-.5)*2.9+(silk-.5)*2.2,(line-.5)*1.68)*(.48+shore*3.75);
     vec2 pos=uv+bend*px;
     vec2 blur=px*vec2(.78,.21)*(.51+4.1*shore);
     vec3 refl=texture2D(pool,pos).rgb*.54;
     refl+=(texture2D(pool,pos-blur).rgb+texture2D(pool,pos+blur).rgb)*.23;
     float clarity=mirror*(.67+.36*fresnel)*(1.-.42*shore);
     clarity*=mix(1.,.89,burst*(1.-smoothstep(3.,6.,r)));
     ice=ice*(1.-clarity*.59)+refl*clarity*(.94+.25*line);
   }
   ice+=vec3(.053,.084,.113)*(line-.45)*(.62+fresnel);
   float shimmer=sin(bearing*3.-t*.54+r*.6);
   float dist=r+.026*shimmer+.019*(silk-.5);
   // Dim glints over blue ice do not cross the highlight threshold of
   // the final colour pass. Give those lines their own matching pigment.
   float glint=orbit(dist-3.29,.027,aa)*.64+orbit(dist-4.16,.052,aa)
              +orbit(dist-4.29,.013,aa)*.61+orbit(dist-5.36,.026,aa)*.53;
   glint+=exp(-abs(dist-4.18)*5.8)*.22;
   vec3 gold=vec3(1.,.624,.193);
   vec3 pigment=gold+styleMix.x*(vec3(.24,.739,1.)-gold)+styleMix.y*(vec3(1.,.44,.636)-gold);
   pigment=mix(pigment,vec3(1.,.277,.248),shape*.87);
   pigment=mix(pigment,lampRGB(),customLight.w);
   float beat=pow(.5+.5*sin(t*4.5),4.);
   float echo=fract(t*.3581+.25);
   glint+=shape*(orbit(dist-1.76-.125*beat,.034,aa)*.86+
       orbit(dist-.28-echo*4.9,.052,aa)*sin(echo*3.14159));
   // Rings of suspension bubbles and hairline facets embedded in the ice.
   float cells=abs(fract(bearing*15.278875+.5)-.5);
   glint+=orbit(r-4.62,.024,aa)*(.18+1.34*(1.-smoothstep(.028,.139,cells)));
   float vein=abs(sin(p.x*3.5+p.y*1.4+3.5*n+noise(p*2.)));
   float edgeIce=smoothstep(3.88,8.8,r)*(.42+.58*b);
   ice+=edgeIce*vec3(.112,.24,.317)*(.22+.57*n*n+.28*exp(-vein*27.));
   // Windblown snow softens the outside shore into one continuous bank.
   float shelf=length(p*vec2(1.,.901))+1.35*noise(p*.49)+.42*n+.13*b;
   float powder=smoothstep(8.24,10.62,shelf);
   vec3 drift=vec3(.155,.25,.355)*(.40+.41*noise(p*.64)+.23*n+.09*b);
   ice=mix(ice,drift,powder);
   ice+=pigment*glint*strength*(.39+.19*shimmer)*(.41+1.22*silk);
   vec2 grid=p*vec2(15.4,22.);
   float id=hash21(floor(grid));
   vec2 speck=fract(grid)-.5;
   float facets=smoothstep(.978,1.,id)*exp(-dot(speck,speck)*15.);
   ice+=mix(vec3(.38,.64,.94),vec3(.98,.74,.32),circle)*facets*(1.-.83*powder)*
     (.49+.39*sin(t*1.7+id*753.))*(.54+.46*strength);
   float mist=noise(p*vec2(.48,.59)+vec2(t*.088,0.));
   float bank=-p.y+.67*mist+.48*sin(.97*p.x+.75*mist);
   ice=mix(ice,vec3(.158,.276,.394),smoothstep(2.03,7.86,bank)*(.44+.54*mist));
   ice+=(hash21(gl_FragCoord.xy)-.5)*.016;
   float reveal=smoothstep(7.2,8.4,sec-.24*smoothstep(0.,14.,r)-.06*n);
   gl_FragColor=vec4(ice,reveal*(1.-smoothstep(4.9,8.78,bank)));
 }`,{side:In,transparent:!0}));n.frustumCulled=!1,n.renderOrder=-40,i.add(n)}function wv(i,t){let e=be(1255623),n=[],s=[];for(let o=0;o<4;o++)for(let a=0;a<145;a++){let c=e(-32,27),l=-8.2-o*5.4-e(0,4),h=(e(.66,2.66)+.24*o)*(.91+.23*Math.cos(c*1.23)+.16*Math.sin(c*6.3)),u=e(.83,1.13),f=[.024+.022*o,.069+.036*o,.135+.044*o].map(g=>g*u),d=(l+4)*.286;for(let g=0;g<17;g++){let v=d+h*(g/17-.04),m=h*(.181-.0098*g)*e(.59,1.18),p=d+h*Math.min(1,g/17+.29-.011*g),_=e(-.06,.06)*m;for(let A=0;A<2;A++){let y=c+(A===0?-1:1)*m*e(.76,1.17),b=v-m*e(.06,.53),w=c+(y-c)*.7,C=b+.29*m;n.push(c+_,p,l,c,v-m*.22,l,w,C,l,c,v-m*.22,l,y,b,l,w,C,l);let x=f.map(S=>S*e(1.24,1.66));s.push(...f,...f,...x,...f,...f,...x)}}}let r=new ie(ae({position:n,color:s}),Kt(t,`
 uniform float sec;
 attribute vec3 color; varying vec3 c; varying float y,visibility;
 void main(){
   c=color;y=position.y-(position.z+4.)*.286;
   float delay=.24*(1.-smoothstep(8.,27.,-position.z));
   visibility=smoothstep(7.41,8.36,sec-delay);
   gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,`
 varying vec3 c; varying float y,visibility;
 void main(){
   if(visibility<=0.)discard;
   gl_FragColor=vec4(mix(vec3(.115,.208,.326),c,smoothstep(.05,1.61,y)),visibility);
 }`,{...Mv,side:me}));r.renderOrder=-49,i.add(r)}function Tv(i,t){let e=[],n=[],s=be(4290),r=(o,a,c,l,h)=>{e.push(o,a,c),n.push(l,h,s(0,100),s())};for(let o=0;o<3550;o++)r(s(-44,44),s(1.2,21),s(-29,-19),.024+.131*s()**4,0);for(let o=0;o<1590;o++)r(s(-19,19),s(-1,16),s(-14,11),s(.032,.098),1);for(let o=0;o<65;o++)r(s(-6,6),s(1,10),s(8,14),s(.036,.12),4);for(let o=0;o<1200;o++)r(s(-13,13),.033,s(-3,9),s(.018,.065),3);for(let o=0;o<1750;o++)r(s(-19,19),s(-1,16),s(-14,11),s(.048,.122),5);Ce(i,ae({position:e,props:n}),Kt(t,`
 attribute vec4 props;
 uniform float t,px,wind,sec,snowLevel;
 varying vec4 v;
 void main(){
   vec3 p=position;float k=props.y;float f=props.z;
   if((k==5.&&snowLevel<2.)||((k==1.||k==4.)&&snowLevel<1.)){
     gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;v=vec4(0.);return;
   }
   if(k==5.)k=1.;
   if(k==1.||k==4.){
     p.y=mod(p.y-(.22+props.w*.55)*t,16.)-.3;
     p.x+=.37*sin(.69*t+f)+.15*cos(p.y*2.+f)+.3*sin(.27*t)+wind*(.18+props.w*.38);
     p.z+=.53*cos(.3*t+f);
   }
   vec4 view=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*view;
   float radius=props.x*px/(-view.z);
   gl_PointSize=clamp(radius,1.,80.);
   float blink=.65+.35*cos(t*(.43+props.w*1.5)+f);
   // Distant stars carry through the sky dissolve. Snow begins at the
   // treeline, then reaches the lens as the last cottage windows light.
   float reveal=smoothstep(7.2,8.42,sec-.28*props.w);
   if(k==1.)reveal=smoothstep(7.72,8.56,sec-.45*props.w);
   if(k==0.){
     // Match the aurora's celestial sphere, ignoring lens shift and
     // camera translation. Stars can only occupy the upper hemisphere.
     vec3 d=normalize(vec3(p.x,p.y-1.2,p.z));
     vec3 sky=mat3(viewMatrix)*d;
     gl_Position=vec4(projectionMatrix[0][0]*sky.x,projectionMatrix[1][1]*sky.y,-.9999*sky.z,-sky.z);
     reveal*=smoothstep(.004,.099,d.y);
   }
   if(k==3.)reveal=smoothstep(7.56,8.39,sec-.31*props.w);
   if(k==4.)reveal=smoothstep(8.08,8.85,sec-.36*props.w);
   v=vec4(k,blink,props.w,min(radius,1.)*reveal*smoothstep(.36,1.68,-view.z));
 }`,`
 varying vec4 v;
 void main(){
   vec2 uv=gl_PointCoord*2.-1.;
   float d=length(uv);
   if(d>=1.)discard;
   float alpha=exp(-d*d*4.)*v.y;
   vec3 c=vec3(.74,.862,1.);
   float type=floor(v.x+.5);
   if(type==0.||type==3.){
     alpha*=.7;
     if(v.z>.942)alpha+=(exp(-abs(uv.x*uv.y)*44.)*.51)*(1.-d)*v.y;
   }
   if(type==1.)alpha*=.25+.62*v.z;
   if(type==0.)c=mix(vec3(.55,.72,1.),vec3(.99,.93,.78),v.z);
   if(type==4.)alpha*=.23;
   gl_FragColor=vec4(c,alpha*v.w);
 }`,he),4)}function Hu(i,t,e){let n=new Ei,s={...t,farHeight:{value:0}};return Bu(n,s),wv(n,s),Ou(n,s),Sv(i,t),Tv(i,t),ku(i,n,s,e)}var Ev=[[-13.6,2.7,4.48,2.14,.56,3.76],[-9.6,1.7,2.85,1.76,.37,1.82],[-10.3,-3.05,3.47,2.34,.49,3.59],[-7.6,-4.1,2.24,1.83,.35,2.31],[-5.08,-6.38,2.6,1.43,.28,1.7],[-1.5,-7.1,2.46,1.15,.19,1.12],[3.77,-6.91,2.19,1.14,.28,1.77],[7.5,-4.05,2.41,2.06,.34,3.06],[10.55,-2.8,3.48,2.24,.62,3.9],[9.62,1.19,2.01,1.64,.43,2.18],[13.1,1.56,3.44,2.25,.66,3.6],[-7.23,5.53,2.85,1.43,.27,1.82],[7.39,5.46,1.47,1.18,.21,.91],[-16.2,-1.9,4.7,2.55,.61,3.55],[-4.72,8.78,2.92,1.55,.27,1.94],[5.4,8.85,2.46,1.29,.21,.73],[-11.7,6.3,4.6,3.17,.54,3.16],[-8.8,8.8,3.83,3.4,.43,2.32],[-6.4,11.8,4.47,3.36,.72,2.48],[-16.3,6.1,4.4,3.74,.87,3.48],[-15.2,10.25,4.9,3.69,.73,3.08],[-10.54,11.57,3.1,2.4,.53,2.25],[9.28,-.88,1.49,1.77,.37,1.96],[10.82,4.45,3.23,2.53,.61,1.78]],Rl=[[-7.2,1.5],[-11.16,5.28],[-8.55,7.97],[4.55,-5.95],[5.97,-3.18],[8.34,-.91],[6.19,5.4],[-5.28,5.42],[-10,3.1],[-11.64,-1.26]],xh=ne(0,1,0);function Cv(i){let t=be(66173),e=[],n=[];function s(a,c,l,h,u=1){e.push(...a,...c,...l);for(let f of[.65,.89,u])n.push(...h.map(d=>d*f))}let r=[.023,.084,.113];for(let a=0;a<6;a++)s(Be(a*te/6,.019,0),Be((a+1)*te/6,.019,0),ne(0,.97,0),r);let o=i?8:12;for(let a=0;a<o;a++){let c=a/o,l=7-Math.floor(3*c);for(let h=0;h<l;h++){let u=h*te/l+a*2.4+t(-.21,.21),f=(.191*(1-c)+.015)*t(.76,1.18),d=Be(u+Math.PI/2,1,0),g=ne(0,.262+c*.78+t(-.02,.02),0),v=Be(u,f,-f*t(.62,.94)),m=g.clone().add(v),p=t(.7,1.21);s(g.clone().addScaledVector(d,f*.32),g.clone().addScaledVector(d,-f*.32),m,r);for(let _ of[-1,1]){let A=i?3:4;for(let M=0;M<A;M++){let y=M/A,b=(1-.56*y)*f,w=g.clone().addScaledVector(v,y*.86),C=w.clone().addScaledVector(v,.51-.24*y).addScaledVector(d,b*_*t(.19,.48));C.y+=b*t(-.14,.135);let x=w.clone().lerp(C,.58),S=d.clone().multiplyScalar(.21*b),P=x.clone().addScaledVector(xh,.088*b),N=x.clone().sub(S),O=x.clone().add(S),B=[.315,.468,.63].map(J=>J*p*t(.86,1.14)),W=t()>.16?B:r;s(w,N,P,W),s(w,P,O,W),s(N,P,C,W,1.17),s(P,O,C,W,1.04);let F=x.clone().addScaledVector(xh,-.135*b);s(N,C,F,r),s(O,C,F,r);for(let J=0;J<(i?1:3);J++){let k=x.clone().addScaledVector(d,t(-.22,.22)*b),$=C.clone().addScaledVector(d,t(-.18,.18)*b);$.y-=t(.01,.22)*b,s(k,k.clone().addScaledVector(xh,-.076*b),$,r,1.3)}}}}}return ae({position:e,color:n})}function Rv(i,t){let e=t.instanceMatrix.array.slice(),n=[],s=new Se,r=new ns,o=new Z(1,-1,1);t.geometry.computeBoundingBox();for(let u=0;u<t.count;u++){let f=e.subarray(u*16,u*16+16),d=t.geometry.boundingBox.clone().applyMatrix4(s.fromArray(f));n.push({data:f,bounds:d.expandByScalar(.01)})}let a=new es(t.geometry,t.material,t.count);a.renderOrder=t.renderOrder,a.visible=!1,i.add(a);function c(u){return u.frustumCulled=!1,u.instanceMatrix.setUsage(li),{mesh:u,indices:new Int16Array(n.length).fill(-1)}}let l=c(t),h=c(a);return(u,f)=>{s.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),f&&s.scale(o),r.setFromProjectionMatrix(s);let{mesh:d,indices:g}=f?h:l,v=u.position,m=Math.hypot(v.x,v.z),p=0,_=!1;for(let A=0;A<n.length;A++){let{data:M,bounds:y}=n[A];r.intersectsBox(y)&&(v.y<=3.34&&m>.01&&v.x*M[12]+v.z*M[14]>=5.83*m||(g[p]!==A&&(g[p]=A,d.instanceMatrix.array.set(M,p*16),_=!0),p++))}_&&(d.instanceMatrix.needsUpdate=!0),d.count=p,t.visible=!f&&p>0,a.visible=f&&p>0}}function Wu(i,t,e,n=!1){let s=new ge;s.name="Snowbound shore",i.add(s);let r=be(40418),o=[],a=[],c=[],l=[],h=(w,C,x,S=1)=>{c.push(...w),l.push(C,x,S,r(0,te))};for(let[w,C,x,S,P,N]of Ev){a.push([w,0,C,x,P,S]);for(let O=0;O<10;O++){let B=O*.628+r(-.21,.21),W=r(.12,.47);a.push([w+Math.sin(B)*x*.84,-.021,C+Math.cos(B)*S*.79,x*W,P*r(.31,.86),S*W])}for(let O=0;O<(N>1.5?5:3);O++){let B=O?r(-.68,.68):0,W=O?r(-.47,.43):0,F=N*(O?r(.39,.89):1);o.push([w+B*x,P*(.65-.27*Math.abs(B)),C+W*S,F,r(0,te)])}}let u=[],f=[],d=[],g=(w,C)=>{u.push(...w),f.push(...C)},v=()=>u.length/3;function m(w,C){d.push(w,w-C,w-C-1,w,w-C-1,w-1)}for(let[w,C,x,S,P,N]of a){let O=S>1.45,B=O?34:14,W=O?11:5,F=r(0,te);for(let J=0;J<=W;J++){let k=J/W,$=k*Math.PI*.5;for(let ht=0;ht<=B;ht++){let lt=ht/B*te,z=(.081*Math.sin(3*lt+F)+.069*Math.sin(5*lt+F)+.036*Math.sin(11*lt-F))*k,q=Math.sin($)*(1+z),j=w+Math.sin(lt)*S*q,ot=x+Math.cos(lt)*N*q,L=C+P*Math.cos($)*(1+z*1.66)-.031*k,D=.34+.53*Math.cos($)+.18*Math.sin(lt-.57)*k,K=1,ft=0;if(O)for(let[xt,,G,R]of o){let it=j-xt,nt=ot-G;Math.abs(it)<1.2&&Math.abs(nt)<1.2&&(K*=1-.62*Math.exp(-13*(it*it+nt*nt)/(R*R*.39+.05)))}for(let[xt,G]of Rl)ft+=.81*Math.exp(-1.71*((j-xt)**2+(ot-G)**2));let ut=D*K;g([j,L,ot],[.035+.29*ut+.74*ft,.08+.394*ut+.363*ft,.139+.46*ut+.066*ft]),ht&&J&&m(v()-1,B+1)}}}for(let[w,C]of Rl){let S=[[.11,-.09],[.112,.09],[.083,.145],[.049,.17],[.035,.47],[.12,.51],[.119,.55],[.137,.826],[.17,.84],[.16,.88],[.041,.995],[.022,1.028],[0,1.076]];for(let P=0;P<S.length;P++){let[N,O]=S[P];for(let B=0;B<=8;B++){let W=B/8*te,F=.6+.32*Math.cos(W-.8),J=P===6||P===7?[1,.77,.387]:P===9||P===10?[.38*F,.5*F,.71*F]:[.23*F,.154*F,.075*F];g([w+N*Math.cos(W),O+.099,C+N*Math.sin(W)],J),B&&P&&m(v()-1,9)}}for(let P=0;P<5;P++){let N=te*P/5;for(let O of[0,1])for(let B of[-1,1]){let W=N+B*.096;g([w+(.123+O*.018)*Math.sin(W),.099+.533+.31*O,C+(.123+O*.018)*Math.cos(W)],[.16,.092,.04])}m(v()-1,2)}h([w,.756,C],2.21,.42),h([w,.78,C],.69,.88),h([w-.09,.225,C+.12],1.6,.18)}for(let[w,C]of[[0,8],[1,2],[3,4],[4,5],[8,9],[2,7]]){let[x,S]=Rl[w],[P,N]=Rl[C],O=Math.ceil(Math.hypot(x-P,S-N)/.24);for(let B=0;B<O;B++){let W=(B+.5)/O,F=[x+(P-x)*W,.92-1.72*W*(1-W),S+(N-S)*W];h(F,.137,r(.77,1.42)),h(F,.52,.31)}}let p=`
   uniform float sec;
   float appear(vec3 p){
     // The low lens sweeps across the near bank. Clear the camera's side
     // before the lens can enter a spruce, keeping the opposite shore.
     float front=dot(p.xz,normalize(cameraPosition.xz));
     float nearBank=smoothstep(3.65,5.82,front)*(1.-smoothstep(3.35,5.9,cameraPosition.y));
     float clearance=smoothstep(1.6,3.6,distance(cameraPosition,p));
     return smoothstep(7.91,8.96,sec-.22*min(1.,abs(p.x)*.1))*(1.-nearBank)*clearance;
   }`,_=Kt(t,`
   ${p}
   attribute vec3 color;
   varying vec3 c; varying vec3 place;
   varying float alpha;
   void main(){
     vec4 local=vec4(position,1.);
     #ifdef USE_INSTANCING
       local=instanceMatrix*local;
     #endif
     place=local.xyz;
     vec4 eye=modelViewMatrix*local;
     float haze=smoothstep(19.,36.,-eye.z);
     c=mix(color,vec3(.083,.167,.28),haze*.52);
     c=mix(c,vec3(.076,.132,.19),.34*smoothstep(7.,12.,place.z));
     #ifdef USE_INSTANCING
       alpha=appear(instanceMatrix[3].xyz);
     #else
       alpha=appear(place);
     #endif
     gl_Position=projectionMatrix*eye;
   }`,`
   varying vec3 c; varying vec3 place;
   varying float alpha;
   ${hn}
   void main(){
     if(alpha<.001)discard;
     float powder=noise(place.xz*12.+place.y*4.)-.5;
     gl_FragColor=vec4(c*(.92+.15*powder)+(hash21(gl_FragCoord.xy)-.5)*.016,alpha);
   }`,{side:me,transparent:!0,forceSinglePass:!0}),A=ae({position:u,color:f});A.setIndex(d);let M=new ie(A,_);M.renderOrder=-37,s.add(M);let y=new es(Cv(e),_,o.length),b=new $e;for(let[w,[C,x,S,P,N]]of o.entries())b.position.set(C,x,S),b.rotation.y=N,b.scale.set(P*r(.85,1.25),P,P),b.updateMatrix(),y.setMatrixAt(w,b.matrix);return y.renderOrder=-36,s.add(y),n&&(s.cullTrees=Rv(s,y)),Ce(s,ae({position:c,props:l}),Kt(t,`
    ${p}
    uniform float t,px;
    attribute vec4 props;
    varying float power;
    void main(){
      vec4 eye=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*eye;
      gl_PointSize=clamp(px*props.x/max(.2,-eye.z),1.,225.);
      power=props.y*(.94+.06*sin(t*1.7+props.w))*appear(position);
    }`,`
    varying float power;
    void main(){
      vec2 p=gl_PointCoord*2.-1.;
      float d=dot(p,p);
      if(d>1.)discard;
      gl_FragColor=vec4(1.,.538,.146,power*(.69*exp(-5.5*d)+.70*exp(-41.*d)));
   }`,{...he,depthTest:!0}),-33),s}var Pv=i=>Math.max(0,Math.min(1,i));function He(i,t="classic"){let e=Pv((8.16-i)/7.1);switch(t){case"alpine":return Math.max(.042,2.27*e**1.12+.11*Math.sin(e*Math.PI));case"frost":return Math.max(.035,3.15*e**.79*(.971+.043*Math.cos(10*Math.PI*e)));case"rose":return Math.max(.055,3.03*e**.63*(1.04-.16*Math.pow(e,7)));case"ribbon":return Math.max(.033,2.91*e**.92);case"starlight":return Math.max(.035,2.79*e**.79);default:return Math.max(.035,3.045*Math.pow(Math.max(1e-4,(8.16-i)/7.1),.87))}}var Xu=`
  uniform float sec,px;
  attribute vec4 props;
  varying vec4 light;
  varying float rays;
  ${hs}
  void main(){
    float h=position.y, tier=props.x,seed=props.y;
    float sproutTime=5.45+.133*tier;
    float emerge=sec-4.835-.145*seed;
    float k=clamp(emerge/(.47+.027*h+.27*props.w),0.,1.);
    float up=k*k*(3.-2.*k);
    float age=sec-sproutTime;
    vec3 p=position;
    float r=length(p.xz);
    float a=atan(p.x,p.z)+(.4+.49*props.z)*(1.-up)+(.03+.23*seed)*max(0.,-age);
    float ice=2.94+1.68*props.w;
    float radius=mix(ice,r,up);
    // Soft rise from the disc, then a twist into the solid tree.
    p.xz=radius*vec2(sin(a),cos(a));
    p.y=mix(.14,h,up)+.23*(1.-up)*sin(6.*a+seed);
    vec4 eye=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*eye;
    float phase=.5+.5*cos(35.*seed+13.*sec);
    float lightup=smoothstep(.02,.66,k)*(1.-smoothstep(.025,.43,age));
    vec3 c=mix(vec3(.034,.49,.61),vec3(.16,1.,.784),props.z);
    c=mix(c,vec3(.68,.95,1.),.29*phase+.38*pow(seed,11.));
    float d=px*(.013+.04*props.w)/max(.3,-eye.z);
    float opacity=lightup*(.28+.62*phase)*(.33+.61*up);
    #ifdef GUIDE_LIGHT
      float ignite=smoothstep(.56,.96,k);
      float peak=pow(.5+.5*sin(sec*(3.7+seed)+props.w*79.),6.);
      d=px*(.18+.59*peak+.22*props.w)/max(.3,-eye.z);
      opacity=lightup*ignite*(.16+peak*1.26);
      c=tintOf(floor(props.z*3.));
      rays=1.;
    #else
      rays=.0;
    #endif
    light=vec4(c,opacity*min(1.,d));
    gl_PointSize=clamp(d,1.,111.);
  }
`;function Pl(i,t,e,n){let s=be(31962),r=[],o=[],a=[],c=[];for(let[g,v,m]of e){if(m<0||m>16)continue;let p=s(.25,1),_=s();for(let A=0;A<(n?4:9);A++){let M=s(),y=s(-.017,.017);r.push(g.x+(v.x-g.x)*M+y,g.y+(v.y-g.y)*M+y*.6,g.z+(v.z-g.z)*M),o.push(m,_,p,s())}s()<.041&&Math.hypot(v.x,v.z)>.36&&(a.push(v.x,v.y,v.z),c.push(m,_,s(),s()))}let l=Ce(i,ae({position:r,props:o}),Kt(t,Xu,zs,he),6),h=Ce(i,ae({position:a,props:c}),Kt(t,Xu,Bs,{...he,defines:{GUIDE_LIGHT:1}}),7),u=[],f=[];for(let g=0;g<84;g++){let v=s(.94,7.96),m=g/84*te*11.31;u.push(m,Su(v)+s(.29,.93),v),f.push(s(.43,1.31),s(0,te),s(2.3,5.4),g%3)}let d=Ce(i,ae({position:u,props:f}),Kt(t,`
   uniform float sec,px;
   attribute vec4 props;
   varying vec4 light;
   varying float rays;
   ${hs}
   void main(){
     float a=position.x+sec*.48;
     float h=position.z+.11*sin(sec*2.+props.y);
     float wake=smoothstep(.0,.43,sec-4.93-.369*h);
     float gather=smoothstep(8.73,9.77,sec);
     float width=position.y*(1.+.06*sin(props.y+sec*1.51))+.88*gather;
     vec3 p=vec3(sin(a)*width,h-.51*(1.-wake)+gather*1.36,cos(a)*width);
     vec4 eye=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*eye;
     float blink=pow(.5+.5*cos(props.y+sec*props.z),4.);
     float strength=wake*(1.-gather)*blink;
     gl_PointSize=clamp(px*props.x*(.22+.78*strength)/max(-eye.z,1.),1.,149.);
     light=vec4(mix(tintOf(props.w),vec3(1.),.16),strength*1.05);
     rays=1.4;
   }`,Bs,he),7);return g=>{l.visible=h.visible=g>4.83&&g<8.05,d.visible=g>5.21&&g<9.77}}function qu(i,t,e,n){let s=[],r=[],o=[],a=[],c=[],l=[],h=be(4719),u=n==="ribbon",f=e?512:880;function d(v,m,p){let _=1.11+7.04*v,A=v*te*(p===2?-4.6:6.1)+(p===1?Math.PI:0),M=A*2.5+v*3,y=He(_,n),b=(p===2?.068:.254)*Math.min(1,y*1.65+.08),w=m*b,C=.49*Math.sin(M)+.28,x=.052*(1-m*m)*Math.min(1,y*2),S=y*(p===2?.79:.96)+x+w*Math.sin(C);return Be(A,S,_+w*Math.cos(C)+.052*Math.sin(A*3)*(1-v))}if(u)for(let v=0;v<3;v++)for(let m=0;m<f;m++){let p=m/f,_=(m+1)/f;for(let A=0;A<6;A++){let M=A/3-1,y=(A+1)/3-1;for(let[b,w]of[[p,M],[_,M],[p,y],[p,y],[_,M],[_,y]]){let C=d(b,w,v),x=d(b+4e-4,w,v).sub(C).cross(d(b,w+.001,v).sub(C)).normalize();s.push(...C),r.push(...x),o.push(b,w),a.push(...v===0?[.86,.2,.16]:v===1?[.99,.7,.32]:[.95,.75,.43])}}}for(let v=0;v<(e?1900:3800);v++){let m=Math.sqrt(h()),p=8.1-6.98*m,_=h(0,te),A=He(p,n),M=u?d(1-m,h(-.95,.95),v%2):Be(_,A*h(.59,1.03),p);c.push(M);let y=M.clone().add(ne(.055*Math.cos(_),.12,-.055*Math.sin(_)));l.push([M,y,Math.round(m*16)])}let g=new ge;return u&&(g=new ie(ae({position:s,color:a,normal:r,uv:o}),Kt(t,`
    uniform float t,sec,burst;
    attribute vec3 color;
    varying vec2 tex;
    varying vec3 n,shade;
    varying float fade;
    void main(){
      vec3 p=position;
      float age=sec-5.43-(1.-uv.x)*2.14;
      float k=smoothstep(0.,.45,age);
      float turn=(1.-k)*2.2;
      mat2 twist=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
      p.xz=twist*p.xz*k;
      p.y+=.28*(1.-k);
      n=normalMatrix*normal;tex=uv;
      shade=color+vec3(.56,.4,.21)*sin(k*3.14159);
      fade=k*(1.-smoothstep(.03,.6,burst));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,`
    varying vec2 tex;
    varying vec3 n,shade;
    varying float fade;
    uniform float t;
    ${An}
    ${hn}
    void main(){
      if(fade<.001||fade<hash21(gl_FragCoord.xy))discard;
      vec3 N=normalize(n);
      if(N.z<0.)N=-N;
      vec3 L=normalize(vec3(-.47,.82,.64));
      float selvedge=smoothstep(.915,.964,abs(tex.y));
      float grain=cos(tex.y*196.)*.025+.98;
      float rim=pow(1.-max(0.,N.z),2.);
      float shine=pow(max(0.,dot(N,normalize(L+vec3(0.,0.,1.)))),12.);
      float folds=pow(.5+.5*cos(tex.x*286.+.78*tex.y+t*.6),24.);
      vec3 c=mix(shade,vec3(1.,.84,.46),selvedge)*grain;
      c*=.45+.40*max(.0,dot(L,N))+.45*rim;
      c+=vec3(1.,.78,.51)*(.54*shine+.13*folds+.6*selvedge);
      if(customLight.w>0.){
        // Keep the two faces distinct even when the chosen light is neutral.
        vec3 dye=lampRGB();
        float satin=smoothstep(.26,.70,shade.g);
        vec3 cloth=mix(dye*.70,mix(dye,vec3(1.),.23),satin);
        vec3 trim=mix(dye,vec3(1.),.64);
        vec3 silk=mix(cloth,trim,selvedge)*grain;
        silk*=.48+.42*max(0.,dot(L,N))+.45*rim;
        silk+=trim*(.55*shine+.13*folds+.52*selvedge);
        c=mix(c,silk,customLight.w);
      }
      gl_FragColor=vec4(c,1.);
    }`,{side:me}))),i.add(g),{tips:c,mesh:g,ether:Pl(i,t,l,e)}}function Yu(i,t,e,n="classic"){if(n==="ribbon"||n==="starlight")return qu(i,t,e,n);let s=n==="alpine",r=n==="rose",o=n==="frost",a=be(87621),c=[],l=[],h=[],u=[],f=[],d=0,g=ne(0,1,0),v=ne(0,0,0);function m(y,b,w,C,x=1){c.push(y.x,y.y,y.z,b.x,b.y,b.z,w.x,w.y,w.z),u.push(d,d,d);for(let S of[.42,.65,x])l.push(C[0]*S,C[1]*S,C[2]*S)}let p=[.25,.107,.038];function _(y,b,w,C,x){let S=w.clone().multiplyScalar(C);m(y.clone().sub(S),y.clone().add(S),b,x);let P=ne(0,C,0);m(y.clone().sub(P),y.clone().add(P),b,x)}function A(y,b,w,C,x,S){f.push([y,b,d]);let P=b.clone().sub(y),N=P.length(),O=P.clone().normalize(),B=O.clone().cross(g).normalize(),W=B.clone().cross(O).normalize(),F=e?6:10,J=[.026*S,.18*S,.129*S];_(y,b,W,C*.7,J);for(let k=0;k<F;k++){let $=k/F,ht=k%2?1:-1,lt=y.clone().addScaledVector(P,$*.92),z=lt.clone().addScaledVector(O,N*(.28-.08*$)).addScaledVector(B,ht*C*(1.35-.78*$)).addScaledVector(W,a(.1,1.32)*C),q=a(.66,1.77)*S,ot=x>(o?.43:.7)&&a()<(o?.86:.58)?[.43*q,.575*q,.66*q]:[.055*q,.28*q,.202*q];m(lt.clone().addScaledVector(B,-ht*.23*C),lt.clone().addScaledVector(O,.31*N),z,ot);let L=e?3:5;for(let D=0;D<L;D++){let K=(D+.2)/L,ft=lt.clone().lerp(z,K),ut=ft.clone().addScaledVector(O,a(.36,1.26)*C).addScaledVector(B,a(.04,.75)*ht*C).addScaledVector(W,C*a(-.17,.8)),xt=C*a(.053,.12);m(ft.clone().addScaledVector(B,xt),ft.clone().addScaledVector(W,-xt),ut,ot,a(.77,1.66))}}if(x>.84){let k=y.clone().lerp(b,.46).addScaledVector(W,.71*C),$=[.63,.77,.86].map(ht=>ht*S);for(let ht of[-1,1])m(y.clone().addScaledVector(g,C*.32),k.clone().addScaledVector(B,C*ht*.83),b.clone().addScaledVector(W,.41*C),$)}}for(let y=0;y<17;y++){d=16-y;let b=1.04+y*.413,w=He(b,n),C=Math.round(9+w*3.85),x=y*2.39996+a(-.14,.12);for(let S=0;S<C;S++){let P=S*te/C+x+a(-.041,.041),N=w*a(.88,1.043)*(s&&y%3===1?.82:1),O=b+a(-.11,.1),B=Be(P,1,0),W=Be(P+Math.PI*.5,1,0),F=a(-.18,.18),J=N*.17+.21,k=s?.51:o?.08:r?.3:.2,$=q=>Be(P+F*q*q,N*q,O+J*(1-q)**2+.15*Math.sin(q*4.68)+k*q**(s?4:10)),ht=Math.max(5,Math.floor(N*(e?3.25:3.75))),lt=$(0),z=a()+(o?.49:0);for(let q=1;q<=ht;q++){let j=q/ht,ot=$(j);_(lt,ot,W,.046*(1.35-j),[.078,.126,.087]);let L=(.315+N*.215)*(1.22-.77*j),D=(.052+.069*(1-j)+w*.006)*(o?1.33:r?1.27:s?.88:1),K=a(.76,1.16)*(.5+.65*j);for(let ft of[-1,1]){let ut=lt.clone().lerp(ot,a(.04,.4)),xt=ut.clone().addScaledVector(B,L*a(.57,.95)).addScaledVector(W,ft*L*a(.43,.78)).addScaledVector(g,a(-.14,.23)*L+.052*j);A(ut,xt,W,D,.6*z+.4*a(),K),j>.6&&a()<.62&&h.push(xt)}if(j>.48){let ft=ot.clone().addScaledVector(B,L*.7).addScaledVector(g,L*a(.41,.89));A(lt,ft,W,D*.89,a(),K)}lt=ot}h.push(lt)}}d=-1;for(let y=0;y<10;y++){let b=Be(y*te/10,.19,0),w=Be((y+1)*te/10,.19,0);m(b,w,ne(0,8.6,0),p)}d=0;for(let y=0;y<16;y++){let b=7.19+y*.053;A(ne(0,b,0),Be(y*2.39,(8-b)*.38,b+.31),g,.09,a(),1)}let M=new ie(ae({position:c,color:l}),Kt(t,`
 attribute float tier;
 attribute vec3 color;
 uniform float t,burst,sec;
 varying vec3 c;
 varying float dissolve;
 void main(){
   vec3 p=position;
   float r=length(p.xz);
   p.x+=.023*sin(p.y*2.23+t*1.61+p.z)*min(r,1.);
   float l=length(p.xz);
   float angle=atan(p.x,p.z);
   float sun=sin(angle+.31*p.y)*.14+.94;
   float halo=pow(max(cos(4.84*p.y-3.*angle),0.),9.);
   float warm=.46*halo*min(1.,r)*(.7+.3*sin(17.*p.y+8.*angle));
   c=color*vec3(.85,.94,1.1)*sun+vec3(.73,.34,.02)*warm;
   c+=vec3(.016,.037,.08)*clamp(r*.47,0.,1.);
   #if SPECIES == 1
    c=c.bgr*vec3(.39,.82,1.1)+vec3(.03,.16,.23)*color.g;
   #elif SPECIES == 2
    c=mix(c*vec3(.49,.83,1.15),vec3(.71,.85,1.03)*color.g*1.82,smoothstep(.06,.22,color.r));
   #elif SPECIES == 3
    float blush=.54+.46*sin(4.*angle+2.*p.y);
    c=mix(vec3(.97,.143,.275),vec3(1.37,.55,.79),blush)*(1.56*color.g+.35*color.b)*sun+
       vec3(.96,.75,.56)*warm+vec3(.026,.004,.035);
   #endif
   float wave=smoothstep(-.32,.92,burst*1.8-(p.y/8.)*.38);
   dissolve=smoothstep(.11,.86,wave);
   // Each bough is bound to its own tier, even where two sprays overlap.
   float start=5.45+.133*tier;
   float age=sec-start-.030*r-.049*sin(angle*2.+tier*.41);
   float grow=smoothstep(.0,.353,age);
   if(tier<0.){
     grow=clamp((sec-5.73)/2.26,0.,1.);
     p.y=8.13+(p.y-8.13)*grow;
   }else{
     float twist=-.92*(1.-grow);
     p.xz=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*p.xz;
     p.y+=min(r,1.)*.29*smoothstep(.0,4.,tier)*(1.-grow);
     float wavelet=sin(grow*3.14159);
     c+=mix(vec3(.12,.86,.59),vec3(.94,.74,.27),grow)*wavelet*.49;
   }
   p.xz*=(1.+burst*.13)*(grow+.13*sin(grow*3.14159));
   dissolve=max(dissolve,1.-smoothstep(.0,.19,grow));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,`
 varying vec3 c;varying float dissolve;
 ${hn}
 void main(){
  if(dissolve>0.&&hash21(gl_FragCoord.xy)<dissolve)discard;
  gl_FragColor=vec4(c,1.);
 }`,{side:me,defines:{SPECIES:s?1:o?2:r?3:0}}));return M.geometry.setAttribute("tier",new eo(u,1)),i.add(M),{tips:h,mesh:M,ether:Pl(i,t,f,e)}}function Zu(i,t,e,n="classic"){let s=y=>He(y,n),r=n==="starlight",o=be(20390),a=[],c=[],l=[],h=[],u=[],f=[],d=[1,.536,.1],g=[1,.784,.35],v=[.91,.96,1],m=[1,.085,.05],p=[.075,.72,.57];function _(y,b,w,C,x=0,S=0,P=0){a.push(y.x,y.y,y.z),h.push(...w),c.push(b,C,o(0,100),x),l.push(S,P,o(),o());let N=o(0,te),O=o(-1,1),B=o(1,5.7),W=Math.sqrt(1-O*O)*B;u.push(Math.cos(N)*W,O*B*.82,Math.sin(N)*W);let F=o(0,te),J=o()<.6?o(.93,1.05):Math.sqrt(o(.04,1)),k=J*3.02/16,$=13*Math.cos(F)-5*Math.cos(2*F)-2*Math.cos(3*F)-Math.cos(4*F);f.push(16*Math.sin(F)**3*k+o(-.063,.063),$*k+.21+o(-.063,.063),o(-.57,.57)*(1.4-J))}for(let y=0;y<3;y++)for(let w=0;w<328;w++){let C=w/328,x=C*te*2.072+y*te/3,S=1.13+6.88*C+.114*Math.sin(x*5+.3),P=s(S)+.24,N=o()>.7?g:d,O=l.length;w%2===0&&_(Be(x,P,S),o(.19,.32),N,o(.67,.99),1),_(Be(x,P,S),o(.047,.095),N,.66);for(let B=0;B<2;B++)_(Be(x+o(-.021,.021),P+o(-.04,.04),S+o(-.045,.045)),o(.018,.061),N,.9);w%6===0&&(l[O+1]=-2)}for(let y=0;y<l.length;y+=4)l[y+1]===0&&(l[y+1]=-1);for(let y=0;y<e.length;y++){let b=e[y],w=o();w<.24?_(b,o(.18,.4),w<.016?v:w<.049?m:w<.18?d:g,o(.65,1.1),1):_(b,o(.033,.12),o()>.4?g:v,o(.47,.95))}for(let y=0;y<(r?16200:9e3);y++){let b=1-Math.sqrt(o()),w=o(0,te),C=1.08+b*7.04,x=s(C)*(r?o(.89,1.045):o(.68,1.061))+o(0,.175),S=o(),P=S<.27?p:S<.38?v:S<.78?d:g;if(r){let N=y%4===0?w:te*(3.13*b+y%2*.5)+o(-.42,.42)*o();_(Be(N,x,C),o(.019,.066),S<.19?v:S<.41?[.13,.55,1]:d,o(.32,1.08))}else _(Be(w,x,C),o(.022,.096),P,o(.32,1.13))}for(let y=0;y<5200;y++){let b=o(),w=b*2.36*te+.27+y%2*Math.PI,C=o()<.37?.35:.068,x=.92+b*7.51+(o()+o()-1)*C;_(ne(w,x,s(x)+.39+.36*Math.sin(b*4.13)+o(-C,C)),o(.016,.067),o()<.38?g:y%2?d:[1,.75,.375],o(.49,1.1),2,b,C)}for(let y=0;y<850;y++){let b=o(.5,8.84),w=o(0,te);_(Be(w,s(b)+o(.22,1.73),b),o(.026,.078),o()<.55?g:d,o(.22,.99),3)}let A=Ce(i,ae({position:a,props:c,meta:l,color:h,cloud:u,heart:f}),Kt(t,`
  attribute vec4 props,meta;
  attribute vec3 color,cloud,heart;
  uniform float t,px,burst,shape,sec,garlandMode,lightMode;
  ${An}
  varying vec3 tint;varying vec4 data;
  void main(){
    vec3 p=position;
    float f=props.z;
    float mode=props.w;
    float amp=.72+.27*sin(t*(1.5+meta.z*2.1)+f);
    if(lightMode==1.)amp=.84;
    if(lightMode==2.)amp=.19+1.12*pow(.5+.5*cos(p.y*4.2-t*4.6),3.);
    float light=amp*props.y;
    float r=props.x;
    if(mode==2.){
      float a=p.x-t*.265;
      float rad=p.z+.12*cos(a*2.-t*.4);
      p=vec3(rad*sin(a),p.y+.14*sin(a*1.8+t*.45)+.036*cos(33.*meta.x+t*1.2),rad*cos(a));
      float filament=pow(.5+.5*sin(meta.x*31.-t*2.),6.);
      light*=.74+.68*filament;
      r+=.009*filament;
    }
    if(mode==3.){
      p.x+=.19*sin(.53*t+f);
      p.z+=.19*cos(.71*t+f);
      p.y+=.29*sin(.77*t+f*5.);
    }
    if(mode==1.)light*=.44+amp*.85;
    float factor=1.;
    if(mode==2.||meta.y<0.){
      if(garlandMode==1.){
        factor=meta.y<-1.5?1.85:.0;
        if(meta.y<-1.5)r=mix(.41,r,burst);
      }
      if(garlandMode==2.)factor=0.;
    }
    #ifdef SILK
     factor*=mode==1.?.81:.42;
    #endif
    #ifdef STARDUST
     factor*=mode==1.?.52:mode==0.?.73:.58;
    #endif
    if(lightMode==3.){
      #ifdef STARDUST
       factor*=mode==0.?.77:.12;
      #else
       factor*=mode==0.?.05:.0;
      #endif
    }
    light*=mix(factor,1.,burst);
    float tier=clamp((8.04-p.y)/7.06,0.,1.);
    float age=sec-5.47-tier*1.97-.085*meta.z;
    if(mode==2.)age-=.21;
    float grow=smoothstep(.0,.48,age);
    float turn=.86*(1.-grow);
    p.xz=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p.xz;
    if(grow<=0.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
    p.xz*=grow+.11*sin(3.14159*grow);
    p.y+=.65*(1.-grow);
    light*=grow+sin(grow*3.14159)*1.25;
    vec4 world=modelMatrix*vec4(p,1.);
    if(burst>.0){
      vec3 trail=cloud;
      float a=burst*(2.+meta.z*1.2)+t*.143;
      trail.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*trail.xz;
      vec3 target=heart;
      float heartAngle=.25*sin(t*.8)+atan(cameraPosition.x,cameraPosition.z);
      target.xz=mat2(cos(heartAngle),-sin(heartAngle),sin(heartAngle),cos(heartAngle))*target.xz;
      target*=1.+.04*pow(.5+.5*sin(t*4.5),4.);
      target.y+=.18*sin(t*1.35+target.x*.63);
      vec3 dest=mix(trail,target,shape*(meta.z>.17?1.:.0));
      // The heart faces the viewer in world space, outside the rotating
      // tree. Carry the sign of the mirror into this second coordinate space.
      dest.y=(5.23+dest.y)*sign(modelMatrix[1][1]);
      world.xyz=mix(world.xyz,dest,burst);
      r=mix(r,max(.043,r*.83),burst);
      light*=1.+burst*.52-shape*.65;
    }
    vec4 eye=viewMatrix*world;
    gl_Position=projectionMatrix*eye;
    // Preserve the projection of the faceted star even as a moving
    // strand crosses the very top of the tree in the close-up.
    if(p.y>7.65&&burst<.5){
      vec3 jewel=(modelViewMatrix*vec4(0.,8.575,0.,1.)).xyz;
      float gap=length(eye.xy*(jewel.z/eye.z)-jewel.xy);
      light*=mix(.11+.89*smoothstep(.35,.65,gap),1.,burst*2.);
    }
    tint=mix(color,mix(vec3(1.,.096,.126),vec3(1.,.78,.24),pow(meta.w,2.)),shape*.88);
    if(customLight.w>0.){
      vec3 bulb=lampRGB();
      // Keep a few pearl points and cooler filaments amid the main hue.
      float pearl=meta.y<0.?.035:color.b>.9?.39:.15*meta.w*meta.w;
      float pale=min(min(bulb.r,bulb.g),bulb.b);
      vec3 filament=mix(bulb,vec3(1.),pearl)*(1.-.16*pale);
      tint=mix(tint,filament,customLight.w);
    }
    float diameter=px*r/max(.2,-eye.z);
    gl_PointSize=clamp(diameter,1.,136.);
    data=vec4(mode,light*min(diameter,1.),meta.z,amp);
  }`,`
   varying vec3 tint;
   varying vec4 data;
   ${An}
   void main(){
     vec2 q=gl_PointCoord*2.-1.;
     float rr=dot(q,q);
     if(rr>1.)discard;
     vec3 col;
     if(abs(data.x-1.)<.5){
       float rays=0.;
       if(data.z>.84)rays=.83*exp(-abs(q.x*q.y)*167.)*(1.-sqrt(rr))*pow(data.w,4.);
       vec3 core=mix(vec3(1.,.94,.68),mix(tint,vec3(1.),.65),customLight.w);
       col=tint*(.18*exp(-rr*3.)+.91*exp(-rr*18.))+core*(1.5*exp(-rr*121.)+rays);
     }else{
       col=tint*exp(-rr*4.4)+tint*.19*(1.-rr);
     }
     gl_FragColor=vec4(col*data.y,1.);
   }`,{...he,defines:r?{STARDUST:1}:n==="ribbon"?{SILK:1}:{}}),5),M=Ce(i,ae({position:[0,8.575,.03]}),Kt(t,`
   uniform float t,px,burst;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*p;
    gl_PointSize=px*(3.4+.31*sin(t*1.6))*(1.-.41*burst)/(-p.z);
   }`,`
    uniform float t;
    ${An}
    void main(){
     vec2 q=gl_PointCoord*2.-1.;
     float r=length(q);
     float a=atan(q.y,q.x);
     float rays=pow(abs(cos(a*2.)),48.)*.17+pow(abs(cos(a*8.+.2*sin(t))),16.)*.064;
     float flare=.40*exp(-r*3.7)+rays*exp(-r*1.9);
     flare*=smoothstep(.045,.28,r);
     vec3 light=mix(vec3(1.,.57,.13),lampRGB(),customLight.w);
     gl_FragColor=vec4(light*flare*(1.-smoothstep(.62,1.,r)),1.);
    }`,{...he,depthTest:!0}),6)}var Iv=[[-2.33,.91,-.22,.78,.72,.96,"pine","gold",1],[-1.55,2.07,-.32,1.01,.72,.675,"ruby","champagne",0],[-2.45,1.77,-.1,.49,.44,.58,"ivory","red",2],[-.65,2.71,.22,.54,.5,.465,"wine","gold",1],[-.08,2.2,.22,.63,.6,.79,"ivory","gold",1],[.58,2.88,-.15,.6,.53,.39,"pine","champagne",0],[1.3,1.79,.29,.86,.735,.93,"ruby","gold",1],[2.28,1.14,-.17,.76,.69,.61,"champagne","red",0],[2.18,1.98,.08,.52,.46,.39,"wine","gold",2],[2.65,-.46,.25,.85,.74,.75,"pine","gold",1],[2.07,-1.65,-.43,.86,.78,.55,"ruby","champagne",0],[1.04,-2.48,.3,.7,.68,.87,"wine","gold",2],[-.04,-2.78,-.23,.78,.68,.46,"ivory","red",1],[-1.46,-2.16,.42,1.03,.83,.7,"ruby","gold",1],[-2.27,-1.26,.17,.73,.76,.93,"pine","gold",2],[-2.74,-.32,-.19,.74,.72,.42,"ivory","red",0]],Lv={pine:480066,ruby:13242922,wine:9310246,ivory:16772555,champagne:16768662,gold:16759621,red:13899308},{sin:Co,cos:yh,PI:ks}=Math,Ge=(i,t,e)=>new Z(i,t,e),Il=Ge(0,1,0),_h=i=>new fe(Lv[i]);function Ah(i=!1){let t=[],e=[],n=[],s=[],r=[],o;return{get size(){return t.length/3},anchor(a,c,l){o=[a,c,l]},vertex(a,c,l=1){t.push(a.x,a.y,a.z),r.push(...o),i?e.push(c.r,c.g,c.b,l):e.push(c.r*l,c.g*l,c.b*l)},triangle(a,c,l){n.push(a,c,l)},quad(a,c,l,h){n.push(a,c,l,l,h,a)},bevelNormals(a){s.push([t.length,a])},render(a,c,l){let h=new Je;if(h.setAttribute("position",new ve(t,3)),h.setAttribute("color",new ve(e,i?4:3)),h.setAttribute("parcel",new ve(r,3)),h.setIndex(n),!i){h.computeVertexNormals();for(let[f,d]of s)h.attributes.normal.array.set(d,f)}let u=new ie(h,l);return u.name=c,a.add(u),u}}}function $u(){let i=new ge;i.name="Presents";let t=Ah(),e=Ah(),n=Ah(!0),s=new fe(16771504),r=new fe(396061);for(let[o,[a,c,l,h,u,f,d,g,v]]of Iv.entries()){let S=function($,ht,lt,z,q,j,ot,L){let D=new cs(ht,lt,z,1,j).rotateY(l),K=D.attributes.position,ft=$.size;$.bevelNormals(D.attributes.normal.array);let ut=p(q);for(let xt=0;xt<K.count;xt++){let G=Ge().fromBufferAttribute(K,xt),R=L(G);$.vertex(G.add(ut),ot,R),xt%3===2&&$.triangle(ft+xt-2,ft+xt-1,ft+xt)}D.dispose()},O=function($,ht,lt,z,q=()=>0,j=!1){let ot=e.size;for(let L=0;L<=$;L++){let D=L/$,K=ht(D),ft=ht(Math.min(1,D+.001)).sub(ht(Math.max(0,D-.001))).normalize(),ut=z.clone().addScaledVector(ft,-z.dot(ft)).normalize();ut.applyAxisAngle(ft,q(D));let xt=Ge().crossVectors(ft,ut),G=lt(D)/2;for(let R=0;R<N.length;R++){let it=N[R],nt=Math.abs(it)===1,st=K.clone().addScaledVector(ut,it*G).addScaledVector(xt,(1-it*it)*G*.09);j&&L===$&&st.addScaledVector(ft,Math.abs(it)*G*.72);let V=ot+L*N.length+R;e.vertex(p(st),nt?P:w,nt?1.12:1-.12*Math.abs(it)),L&&R&&e.quad(V-N.length-1,V-1,V,V-N.length)}}};for(let $ of[t,e,n])$.anchor(a,c,o*7%16*.041);let m=Ge(a,0,c),p=$=>$.applyAxisAngle(Il,l).add(m),_=($,ht,lt)=>p(Ge($,ht,lt)),A=Math.sqrt(h*u),M=Math.min(.21*f,.145*A),y=f-M,b=_h(d),w=_h(g),C=_h("gold").lerp(w,.19),x=c<-.25?-1:1;S(t,h,y+.004,u,Ge(0,y/2,0),A*.019,b,$=>$.y<0?.52:$.y>y/2-.003?.5:1.03),S(t,h*1.036,M,u*1.036,Ge(0,f-M/2,0),A*.015,b,$=>$.y<0?.84:1.19);for(let $=0;$<4;$++){let ot=function(L,D,K){let ft=e.size;e.vertex(q(L,D,z/2+.0017),C);for(let ut=0;ut<8;ut++){let xt=ut%2?.3:1;e.vertex(q(L+yh(ut*ks/4)*xt*K*.72,D+Co(ut*ks/4)*xt*K,z/2+.0017),C),e.triangle(ft,ft+1+ut,ft+1+(ut+1)%8)}},ht=$*ks/2,lt=$%2?u:h,z=$%2?h:u,q=(L,D,K)=>p(Ge(L,D,K).applyAxisAngle(Il,ht)),j=(L,D,K,ft)=>{let ut=e.size;for(let[xt,G]of[[-ft,0],[ft,0],[ft,K],[-ft,K]])e.vertex(q(xt,L+G,D),C);e.quad(ut,ut+1,ut+2,ut+3)};if(j(y+.17*M,z*.518+.0016,M*.087,.496*lt),v===2&&j(f*.08,z/2+.0015,A*.011,.48*lt),!!v)for(let L of[-1,1])if(v===2)ot(L*.28*lt,.55*y,A*.085),ot(L*.385*lt,.66*y,A*.031),ot(L*.185*lt,.41*y,A*.027);else for(let D of[0,1,2])for(let K of[0,1])ot(L*(.165+.172*K+.061*(D%2))*lt,(.225+.28*D)*y,A*(D===1?.033:.024))}let P=w.clone().lerp(s,g==="red"?.2:.54),N=[-1,-.885,0,.885,1],B=A*.152;for(let $ of[!1,!0]){let ht=($?h:u)/2,lt=$?.013:.023,z=ht+.01*A,q=ht*1.036+.01*A,j=f+lt*A,ot=[[-z,.008],[-z,y-.048*A],[-q,y+.003*A],[-q,j-.018*A],[-q+.018*A,j]],D=[...ot,...ot.slice().reverse().map(([ft,ut])=>[-ft,ut])].map(([ft,ut])=>Ge($?ft:0,ut,$?0:ft)),K=ft=>{let ut=ft*(D.length-1),xt=Math.min(D.length-2,Math.floor(ut));return D[xt].clone().lerp(D[xt+1],ut-xt)};O(D.length-1,K,()=>B,$?Ge(0,0,-1):Ge(1,0,0))}let W=l*.43+.12*Co(7*a);for(let $ of[-1,1]){let ht=$>0?1.1:1;for(let z of[0,1]){let q=W+(z?$*.72:-$*.23),j=z?.78:1,ot=new Ci([[.026,.075,0],[.113,.16,-.02],[.258,.232,.004],[.344,.176,.016],[.31,.078,.022],[.177,.044,.01],[.038,.048,0]].map(([L,D,K])=>Ge($*L*A*j,f+D*A*j*ht+.018*A,K*A).applyAxisAngle(Il,q)));O(19,L=>ot.getPoint(L),L=>A*(.072+.076*Co(ks*L))*j,Ge(0,0,1).applyAxisAngle(Il,q),L=>$*(.2+.75*yh(ks*2*L)))}let lt=new Ci([Ge(.02*A,f+.075*A,0),Ge(.132*A,f+.074*A,.23*u),Ge(.21*h,f+.048*A,.475*u),Ge(.234*h,f-.022*A,.558*u),Ge(.25*h,f-.16*f,.585*u),Ge(.304*h,f-($>0?.24:.32)*f,.57*u)].map(z=>Ge(z.x*$,z.y,z.z*x)));O(13,z=>lt.getPoint(z),z=>A*(.092+.036*z),Ge(1,0,0),z=>$*x*(.18+.38*Co(z*ks*2)),!0)}S(e,A*.174,A*.138,A*.17,Ge(0,f+.102*A,0),.042*A,w,$=>$.y<0?.7:1.06);let F=n.size,J=20,k=[[0,.72],[.05,.48],[.16,.17],[.37,0]];for(let $=0;$<k.length;$++){let[ht,lt]=k[$];for(let z=0;z<J;z++){let q=z*ks*2/J,j=yh(q),ot=Co(q),L=_((h*.48+ht*A)*j/Math.max(Math.abs(j),Math.abs(ot)),.009,(u*.48+ht*A)*ot/Math.max(Math.abs(j),Math.abs(ot))),D=Math.hypot(L.x,L.z),K=Ui.clamp((3.52-D)/.18,0,1);D>3.5&&(L.x*=3.5/D,L.z*=3.5/D),n.vertex(L,r,lt*K);let ft=F+$*J+z,ut=F+$*J+(z+1)%J;$&&n.quad(ft-J,ut-J,ut,ft)}}}return t.render(i,"Lacquer & paper",new vr({vertexColors:!0,roughness:.43,metalness:.14})),e.render(i,"Silk & foil",new vr({vertexColors:!0,roughness:.285,metalness:.55,side:me})),n.render(i,"Contact shadows",new Ms({vertexColors:!0,transparent:!0,depthWrite:!1,side:me})),i}var Vs=i=>1.34+6.26*i.y/1e3,Ir=i=>.215+.095*(i.size-1),fs=i=>.28+.06*(i.size-1),Dv={red:"#d4080f",gold:"#ff9c23",white:"#f0dbab",teal:"#04544d",pink:"#f54e93",blue:"#167edf"};function ju(i){let t=/^#[0-9a-f]{6}$/i.test(i)?i:Dv[i];return parseInt(t.slice(1),16)}var Uv=["red","red","gold","gold","white","red","gold","teal","gold","red","gold"],Nv={festive:Uv,champagne:["gold","white","gold","gold","white","white","gold"],berry:["pink","red","white","pink","gold","red","pink"],glacier:["blue","white","teal","blue","white","white","teal"]};function Ju(i,t,e){if(t==="festive"){if(i==="star"||i==="bell")return"gold";if(i==="snow"||i==="crystal")return"white";if(i==="bow"||i==="heart"||i==="candy")return"red"}let n=Nv[t];return n[e%n.length]}var bh=Math.PI*2;function Ku(i,t){let e=2*i.radius*t.radius*(1-Math.cos(i.a-t.a));return(i.radius-t.radius)**2+e+(i.y-t.y)**2}function Ro(i,t){let e=i.size+t.size+.03;return Math.abs(i.y-t.y)<e&&Ku(i,t)<e*e}function Ll(i,t){let{ornaments:e,model:n,palette:s,density:r,pins:o}=i;if(!r||!e.length)return[];let a=e.length===2&&e.includes("ball")&&e.includes("star"),c=55357+i.seed,l=(g=0,v=1)=>(c=Math.imul(c,1664525)+1013904223>>>0,g+(v-g)*c/4294967296),h=[];function u(g,v,m,p=0){let _=l(0,100),A=v==="star"?.06:l(-.16,.16),M=v==="star"?l(-.33,.33):l(-.21,.21);h.push({...g,kind:v,color:m,bands:p,id:_,tilt:A,lean:M})}let f=[0,.49,1,1.47][r];for(let g=0;g<11;g++){let v=1.28+g*.608,m=n==="classic"?(8.4-g*.62)*2.7:2.8+6.55*t(v),p=Math.max(2,Math.floor(m*f));for(let _=0;_<p;_++){let A=_/p*bh+g*2.4+l(-.074,.074),M=v+l(-.181,.181),y=t(M),b=g*4+_,w=a?[3,10].includes(b%11)?"star":"ball":e[(h.length+g)%e.length],C=Ju(w,s,a&&s==="festive"?b:h.length),x=(w==="star"?l(.15,.26):w==="ball"?l(.095,.245):l(.211,.306))*(.72+.112*y),S=y+(w==="ball"||w==="star"?l(.016,.175):l(.117,.218)),P={a:A,y:M,size:x,radius:S};for(let N of h)if(Ro(N,P)&&(P.size=Math.sqrt(Ku(N,P))-N.size-.031),P.size<x*.68)break;P.size>=x*.68&&u(P,w,C,l())}}if(e.includes("ball"))for(let g=0;g<195*f;g++){let v=l(1.25,7.7),p={a:l(0,bh),y:v,radius:t(v)+l(.05,.25),size:l(.039,.112)};if(h.some(A=>Ro(A,p)))continue;let _=l()<.42?"red":"gold";u(p,"ball",s==="festive"?_:Ju("ball",s,h.length))}if(!o.length)return h;let d=o.map(g=>{let v=Vs(g);return{a:g.a*bh/360,y:v,size:Ir(g),radius:t(v)+fs(g)}});return h.filter(g=>!d.some(v=>Ro(v,g)))}var td=0,Fv=1,hi=2,Qu=3,Ov=4,Dl=5,zv=6,Mh=class{constructor(){this.position=[],this.normal=[],this.cut=[],this.indices=[]}part(t,e,n){let{position:s,normal:r,uv:o}=t.attributes,a=this.position.length/3;for(let c=0;c<s.count;c++)this.position.push(s.getX(c),s.getY(c),s.getZ(c)),this.normal.push(r.getX(c),r.getY(c),r.getZ(c)),this.cut.push(1,e,n?n(o.getX(c),o.getY(c)):0);for(let c of t.index.array)this.indices.push(a+c);t.dispose()}facet(t,e,n,s,r,o=Fv){let a=e.clone().sub(t).cross(n.clone().sub(t)).normalize();a.z*r<0&&a.negate();let c=this.position.length/3;this.indices.push(c,c+1,c+2);for(let l of[t,e,n])this.position.push(...l),this.normal.push(...a),this.cut.push(s,o,0)}loop(t,e=.138){this.part(new Pi(e,.035,4,10).translate(0,t,0),hi)}finish(){return ae({position:this.position,normal:this.normal,cut:this.cut}).setIndex(this.indices)}};function Bv(i){i.part(new Ri(1,18,13),td),i.part(new ri(.81,1.18,.93,10).scale(.22,.22,.22).translate(0,1.036,0),hi),i.loop(1.22,.12)}function kv(i){let t=(e,n,s)=>ne(Math.sin(e*Math.PI/5)*n,Math.cos(e*Math.PI/5)*n,s);for(let e of[-1,1])for(let n=0;n<10;n++){let s=n%2?.455:1,r=n%2?1:.455,o=t(n,s,.015*e),a=t(n+1,r,.015*e),c=t(n,s*.905,.072*e),l=t(n+1,r*.905,.072*e);i.facet(o,a,c,1.26,e),i.facet(a,c,l,1.12,e),i.facet(c,l,ne(0,0,.396*e),n%2?.68:1,e),i.facet(o,a,t(n,s,0),.66,e),i.facet(t(n,s,0),t(n+1,r,0),a,.66,e)}}function Vv(i){let t=[[0,.44],[.26,.35],[.42,.05],[.53,-.34],[.79,-.62],[.87,-.63],[.91,-.58],[.89,-.52],[.79,-.48],[.675,-.34],[.58,-.075],[.525,.26],[.44,.49],[.27,.63],[.13,.672],[0,.676]].map(([e,n])=>new Jt(e,n));i.part(new fo(t,18),zv),i.part(new Ri(.198,10,6).translate(0,-.7,0),hi),i.part(new ri(.05,.06,1.067,6),hi),i.part(new ri(.16,.23,.134,10).translate(0,.66,0),hi),i.loop(.804,.142)}function Gv(i){let t=new ho,e=ne(-.19,-.82,0),n=ne(-.19,.53,0),s=ne(.11,.83,0),r=ne(.41,.53,0),o=ne(.41,.42,0);t.add(new Ts(e,n)),t.add(new ws(n,ne(-.19,.696,0),ne(-.056,.83,0),s)),t.add(new ws(s,ne(.276,.83,0),ne(.41,.696,0),r)),t.add(new Ts(r,o)),i.part(new po(t,24,.151,10).rotateZ(-.33),Ov,(a,c)=>a*6.6+c);for(let a of[e,o])i.part(new Ri(.151,10,5).translate(...a).rotateZ(-.33),td)}function Hv(i){for(let t of[-1,1])for(let e of[!1,!0]){let n=new Ye(1,1,e?9:17,6),{position:s,uv:r}=n.attributes;for(let o=0;o<s.count;o++){let a=2*r.getY(o)-1,c=r.getX(o);if(e){c-=.205*(1-Math.abs(a))*c**4;let l=.098+.44*c+.196*a+.062*Math.sin(5*c),h=.083-.91*c+.114*a,u=.156*Math.sin(5.8*c+.4*a)-.083+.026*Math.cos(5*a);s.setXYZ(o,t*l,h,u)}else{let l=Math.sin(c*Math.PI),h=.062+l*(.877-.041*a*a+.034*a),u=.084+.184*l+(.119+.306*l)*a,f=.22*Math.sin(te*c)+.058*Math.cos(a*5.4)*l+.105*a*l;s.setXYZ(o,t*h,u,f)}}n.computeVertexNormals(),i.part(n,Qu,(o,a)=>a*2-1)}i.part(new Ri(.21,12,8).scale(.95,1.18,.91).translate(0,.091,.125),Qu),i.part(new Pi(.179,.028,5,12).translate(0,.09,.244),hi),i.part(new Ri(.071,8,5).translate(0,.094,.31),hi)}function Wv(i){let e=(n,s,r,o=0)=>{let a=te*(n+o)/8;return ne(s*Math.sin(a),r,s*Math.cos(a))};for(let n=0;n<8;n++){let s=e(n,.518,.382),r=e(n+1,.518,.382),o=e(n,.39,-.239,.5),a=e(n+1,.39,-.239,.5);i.facet(ne(0,.93,0),s,r,n%2?.61:1.14,0,Dl),i.facet(s,o,r,n%2?.91:.59,0,Dl),i.facet(r,o,a,n%2?.56:1.08,0,Dl),i.facet(o,ne(0,-1.07,0),a,n%2?1.22:.72,0,Dl)}i.part(new ri(.107,.235,.145,8).translate(0,.786,0),hi),i.loop(.965,.128)}function Xv(i,t){let e=t?48:28;function n(s,r,o){let a=s*te/e,c=(13*Math.cos(a)-5*Math.cos(a*2)-2*Math.cos(a*3)-Math.cos(a*4)+2.5)/16;return ne(r*Math.sin(a)**3,r*c,o)}for(let s of[-1,1])for(let r=0;r<e;r++){let o=n(r,1,0),a=n(r+1,1,0),c=n(r,.929,.087*s),l=n(r+1,.929,.087*s),h=n(r,.6,.272*s),u=n(r+1,.6,.272*s);i.facet(o,a,c,1.19,s,hi),i.facet(a,l,c,1.11,s,hi),i.facet(c,l,h,r%2?.77:1.01,s),i.facet(l,h,u,r%2?1.04:.7,s),i.facet(h,u,ne(0,.012,.363*s),.79+.1*Math.sin(r*.67),s)}t||i.loop(.561,.118)}function qv(i){for(let t=0;t<6;t++){let s=function(r,o,a,c,l){let h=l/Math.hypot(a,c),u=r+a*.59,f=o+c*.59,d=[n(r,o),n(u+c*h,f-a*h),n(r+a,o+c),n(u-c*h,f+a*h)];for(let g of[-1,1]){let v=n(u,f,.115*g);for(let m=0;m<4;m++)i.facet(d[m],d[(m+1)%4],v,[.68,1.21,.85,1][m],g)}},e=t*te/6,n=(r,o,a=0)=>ne(r*Math.cos(e)-o*Math.sin(e),r*Math.sin(e)+o*Math.cos(e),a);s(0,.04,0,.912,.088),s(0,.64,0,.41,.106);for(let r of[-1,1])s(0,.21,.238*r,.247,.065),s(0,.46,.218*r,.262,.076);for(let r of[-1,1])i.facet(n(0,.256),n(.222,.128),ne(0,0,.22*r),t%2?.74:1.24,r)}}var Yv={ball:Bv,star:kv,bell:Vv,bow:Hv,candy:Gv,crystal:Wv,heart:Xv,snow:qv};function Sh(i,t=!1){let e=new Mh;return Yv[i](e,t),e.finish()}var us=Object.freeze({model:"classic",topper:"star",ornaments:Object.freeze(["ball","star"]),palette:"festive",density:2,lights:"twinkle",garland:"spiral",snow:1,seed:0,pins:Object.freeze([])}),Zv=["classic","alpine","frost","rose","ribbon","starlight"],$v=["star","snow","heart"],wh=["ball","star","bell","bow","candy","crystal","heart","snow"],Jv=["red","gold","white","blue","pink","teal"],jv=["festive","champagne","berry","glacier"],Kv=["twinkle","steady","chase","off"],Qv=["spiral","pearls","none"],tx=[...Object.keys(us),"lightColor"],ex=["kind","color","y","a","size"],Lr=(i,t,e)=>Number.isInteger(i)&&i>=t&&i<=e;function Ul(i){return typeof i=="string"&&/^#[0-9a-fA-F]{6}$/.test(i)?i.toUpperCase():null}function ed(i,t){if(!i||typeof i!="object"||Array.isArray(i))return!1;let e=Object.getPrototypeOf(i);return(e===Object.prototype||e===null)&&Object.keys(i).every(n=>t.includes(n))}function nd(i={}){if(!ed(i,tx))return null;let t={...us,...i};if(Object.prototype.hasOwnProperty.call(t,"lightColor")&&(t.lightColor=Ul(t.lightColor),!t.lightColor)||!Zv.includes(t.model)||!$v.includes(t.topper)||!jv.includes(t.palette)||!Kv.includes(t.lights)||!Qv.includes(t.garland)||!Lr(t.density,0,3)||!Lr(t.snow,0,2)||!Lr(t.seed,0,65535)||!Array.isArray(t.ornaments)||t.ornaments.length>wh.length||new Set(t.ornaments).size!==t.ornaments.length)return null;for(let n of t.ornaments)if(!wh.includes(n))return null;if(!Array.isArray(t.pins)||t.pins.length>20)return null;let e=[];for(let n of t.pins){if(!ed(n,ex))return null;let{kind:s,y:r,a:o,size:a}=n,c=Jv.includes(n.color)?n.color:Ul(n.color);if(!wh.includes(s)||!c||!Lr(r,0,1e3)||!Lr(o,0,359)||!Lr(a,1,3))return null;e.push({kind:s,color:c,y:r,a:o,size:a})}return{...t,ornaments:[...t.ornaments],pins:e}}function Nl(i){return nd(i)??nd()}function Fl(i,t){let e=Vs(i);return Be(i.a*te/360,He(e,t)+fs(i),e)}function nx(i){return Kt(i,`
   attribute vec3 cut;attribute vec4 aParams,enamel;
   uniform float burst,t,sec;
   varying vec3 n,l,c;
   varying vec4 v,paint;
   void main(){
     v=aParams;
     mat3 orient=mat3(instanceMatrix);
     vec3 center=instanceMatrix[3].xyz;
     vec3 delta=orient*position;
     n=normalize(normalMatrix*orient*normal);
     l=position;
     c=cut;paint=enamel;
     float a=aParams.x;
     float fly=burst*(.64+.36*sin(a*47.));
     center+=vec3(sin(a*13.1),sin(a*75.21)*.8+.41,cos(a*13.1))*fly*4.;
     float delay=.23*fract(aParams.x*13.13);
     float tier=clamp((8.1-v.w)/7.1,0.,1.);
     // The two fronts meet in the centre. Never hang metal in mid-air.
     float ready=max(5.92+2.07*tier,8.26-2.95*tier);
     float appear=smoothstep(.0,.36,sec-ready-delay);
     v.w=sin(appear*3.14159);
     center.xz*=appear+.14*sin(appear*3.14159);
     delta*=(1.-smoothstep(.14,.87,burst))*(appear+.25*sin(appear*3.14159));
     gl_Position=projectionMatrix*modelViewMatrix*vec4(center+delta,1.);
   }`,`
   varying vec3 n,l,c;
   varying vec4 v,paint;
   uniform float t;
   float shine(vec3 norm,vec3 dir,float power){
     return pow(max(0.,dot(norm,normalize(dir))),power);
   }
   void main(){
     vec3 N=normalize(n);
     int finish=int(c.g+.5);
     if(finish==3 && N.z<0.)N=-N;
     float h=N.y*.5+.5;
     float facing=clamp(N.z,0.,1.);
     float fresnel=pow(1.-facing,2.);
     vec3 brass=vec3(1.,.613,.136);
     vec3 tint=paint.rgb;
     if(finish==2)tint=brass;
     if(finish==0&&v.z>.56&&v.y==1.){
        float band=abs(l.y-.053*sin(atan(l.z,l.x)*13.));
        if(band<.025||abs(abs(l.y)-.151)<.016)tint=vec3(1.,.76,.28);
     }
     if(finish==4){
       float stripe=abs(fract(c.b)-.5);
       vec3 sugar=tint.b>.60&&tint.g>.79?brass:vec3(1.,.978,.867);
       tint=mix(tint,sugar,smoothstep(.19,.24,stripe));
       tint=mix(tint,paint.rgb,1.-smoothstep(.025,.051,abs(stripe-.36)));
     }
     if(finish==6){
       if(l.y<-.496||abs(l.y+.314)<.039||abs(l.y+.22)<.016)tint=brass;
       if(l.y>.289&&l.y<.331)tint=vec3(1.,.76,.28);
     }
     vec3 refl=reflect(vec3(0.,0.,-1.),N);
     float softbox=shine(N,vec3(-.46,.52,.82),51.);
     float sun=shine(N,vec3(-.40,.43,.83),215.);
     float bounce=shine(N,vec3(.71,-.24,.69),22.);
     float glint=shine(N,vec3(.39,.31,.72),102.);
     float lit=.20+.73*h+.33*max(0.,N.x*.64-N.y*.76);
     float trees=.5+.5*cos(atan(refl.x,refl.z)*21.+refl.y*7.);
     lit+=.20*(1.-smoothstep(.025,.35,abs(refl.y+.17)))*(.51+.49*trees);
     vec3 ink=tint*(lit-.22*exp(-abs(refl.y)*5.));
     ink+=vec3(.21,.34,.52)*fresnel*max(h,.28);
     ink+=vec3(1.,.74,.50)*bounce*.64;
     ink+=vec3(1.,.92,.77)*(.53*softbox+1.85*sun+.71*glint);
     ink+=tint*pow(max(-refl.y,0.),6.)*.42;
     if(finish==1||finish==5){
       vec3 body=tint;
       if(v.y>4.5&&paint.a>.5)body=vec3(.90,.51,.13);
       ink=body*(.6+.72*h+.34*N.x)*c.r;
       ink+=vec3(1.,.73,.33)*shine(N,vec3(.59*sin(t*.7),.24,.85),8.);
       ink+=vec3(.43,.27,.08)*pow(1.-min(1.,length(l.xy)),3.);
       if(finish==5){
         float bend=sin(11.*refl.x-6.*refl.y);
         ink+=vec3(.14+.14*bend,.17,.14-.14*bend)*(.4+fresnel);
         ink+=vec3(.59,.91,1.)*shine(N,vec3(-.65,.2,.8),16.);
       }
     }
     if(finish==3){
       // Red velvet has a broad, soft pile sheen. The piping and clasp
       // stay metallic even where the outer ribbon turns away from us.
       float hem=smoothstep(.857,.94,abs(c.b));
       float nap=shine(N,vec3(-.61,.37,1.),12.);
       vec3 cloth=tint*(.376+.57*h+.25*nap-.076*cos(52.*c.b));
       cloth+=vec3(1.,.687,.57)*(.249*nap+.27*fresnel);
       ink=mix(cloth,brass*(.81+.29*h)+vec3(.51,.44,.34)*nap,hem);
     }
     if(finish==6){
       float stripe=pow(max(0.,.5+.5*sin(refl.x*7.+refl.y)),5.);
       ink+=tint*(.23*stripe+.17*fresnel);
       if(N.z<0.)ink*=.41;
     }
     ink+=v.w*vec3(.95,.64,.24);
     // Opaque pass. Alpha masks the later light-theme grade. A pin keeps
     // the exact enamel selected by its author, even on a blue-lit tree.
     gl_FragColor=vec4(ink,paint.a);
   }`,{side:me})}function ix(i,t,e){let n=new ie(Sh(e,!0),Kt({...t,crown:{value:e==="snow"?1:e==="heart"?2:0}},`
   attribute vec3 cut;
   varying vec3 N;varying float c; varying vec3 p;
   void main(){
    N=normalMatrix*normal;c=cut.r;p=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,`
   varying vec3 N; varying float c; varying vec3 p;
   uniform float t,crown;
   ${An}
   void main(){
    vec3 n=normalize(N);
    vec3 key=normalize(vec3(.54*sin(.83*t),.49,1.));
    float a=pow(max(0.,dot(n,key)),9.);
    float light=c*(.73+n.y*.31+n.x*.27)+.19*a;
    vec3 col=mix(vec3(.63,.19,.024),vec3(1.,.82,.32),smoothstep(.23,.95,light));
    col+=vec3(1.,.89,.58)*(.24*a+.042+.15*pow(1.-min(1.,length(p.xy)),2.));
    if(c>1.08)col=vec3(1.,.928,.61);
    if(crown>.5&&crown<1.5){
      col=mix(vec3(.21,.436,.692),vec3(.934,.985,1.),smoothstep(.18,1.09,light));
      col+=vec3(.37,.61,.85)*a*.27;
    }
    if(crown>1.5&&c<1.08){
      col=mix(vec3(.46,.005,.058),vec3(1.,.168,.246),smoothstep(.24,.88,light));
      col+=vec3(.58,.784,.661)*pow(a,2.)*.77;
      col+=vec3(.26,.104,.05)*pow(1.-min(1.,length(p.xy)),2.);
    }
    if(crown<1.5 && customLight.w>0.){
      // Preserve the cuts, the amber pin-light and the bright bevel. The
      // faceted heart is ruby enamel and stays independent of the lamps.
      vec3 gem=lampRGB();
      float face=smoothstep(.18,1.1,light);
      vec3 crystal=gem*(.41+.60*face);
      crystal=mix(crystal,vec3(1.),.31*a+.13*face);
      if(c>1.08)crystal=mix(gem,vec3(1.),.75);
      col=mix(col,crystal,customLight.w);
    }
    gl_FragColor=vec4(col,crown>1.5?0.:1.);
   }`,{side:me}));return n.position.y=8.575,n.scale.setScalar(.605),i.add(n),n}function id(i,t,e=us){let{model:n,pins:s,palette:r}=e,o=Ll(e,w=>He(w,n)),a=new Map;function c(w,C,x=-1){a.has(w.kind)||a.set(w.kind,[]),a.get(w.kind).push({item:w,position:C,pin:x})}for(let w of o)c(w,Be(w.a,w.radius,w.y));s.forEach((w,C)=>c({...w,a:w.a*te/360,size:Ir(w),bands:.75,id:457+C,lean:0,tilt:-.061},Fl(w,n),C));let l=[],h=[];function u(w,C,x,S){let P=ju(x);w.setXYZW(C,(P>>16)/255,(P>>8&255)/255,(P&255)/255,S?1:0)}let f=new Se,d=new Ln,g=new Dn,v=new Z;function m(w,C,x,S,P,N,O,B){g.set(O,N,B,x==="ball"?"XYZ":"YXZ"),d.setFromEuler(g),w.setMatrixAt(C,f.compose(S,d,v.setScalar(P)))}let p=a.size?nx(t):null;for(let[w,C]of a){let x=Sh(w),S=new es(x,p,C.length),P=new ts(new Float32Array(4*C.length),4),N=new ts(new Float32Array(4*C.length),4);C.forEach(({item:O,position:B,pin:W},F)=>{let{size:J,a:k,tilt:$,lean:ht,color:lt,bands:z,id:q}=O;m(S,F,w,B,J,k,$,ht),u(N,F,lt,W<0&&r==="festive"),W>=0&&(N.setUsage(li),S.instanceMatrix.setUsage(li),P.setUsage(li),h[W]={enamel:N,i:F,color:lt,kind:w,mesh:S,params:P}),P.setXYZW(F,q,w==="star"?5:w==="ball"?1:0,z,B.y)}),x.setAttribute("aParams",P),x.setAttribute("enamel",N),S.name="Ornament: "+w,S.frustumCulled=!1,l.push(S),i.add(S)}function _(w,C){let x=w.itemSize,S=C*x;w.updateRanges.some(P=>P.start===S)||w.addUpdateRange(S,x),w.needsUpdate=!0}function A(w,C){let x=h[w];if(!x||!C||x.kind!==C.kind)return!1;let{mesh:S,i:P,kind:N,params:O}=x,B=Fl(C,n);return m(S,P,N,B,Ir(C),C.a*te/360,-.061,0),_(S.instanceMatrix,P),Math.abs(O.getW(P)-B.y)>1e-5&&(O.setW(P,B.y),_(O,P)),!0}function M(w){h.forEach((C,x)=>{let S=w[x].color;if(C.color===S)return;let{enamel:P,i:N}=C;u(P,N,S,!1),_(P,N),C.color=S})}let y=ix(i,t,e.topper);function b(w,C,x,S,P){l.forEach(O=>O.visible=x<.88&&P>=6.86),y.rotation.y=S-C+.29*Math.sin(w*.65)+.36*Math.sin(C*2.1)+x*te,y.rotation.z=.065*Math.sin(w*.74);let N=Ui.smoothstep(P,3.65,3.895);y.scale.setScalar(.605*(1-.6*x)*(N+.32*Math.sin(Math.PI*N)))}return{spin:b,star:y,recolorPins:M,previewPin:A}}function sd(i,t,e,n=!1){let s=new Cs(-1,1,1,-1,0,1),r=new Ei,o=new ie(new Ye(2,2));r.add(o);let a=new ln(8,8,{depthBuffer:!0,resolveDepthBuffer:!n,samples:Math.min(4,i.capabilities.maxSamples)}),c=[2,4,8,16,32].map(()=>new ln(8,8,{depthBuffer:!1})),l="varying vec2 f;void main(){f=uv;gl_Position=vec4(position.xy,0.,1.);}",h=e.customLight??{value:new Ee(0,0,0,0)},u=Kt({image:{value:null},offset:{value:new Jt},cut:{value:0},customLight:h,sec:e.sec},l,`
 varying vec2 f;uniform sampler2D image;uniform vec2 offset;uniform float cut;
 uniform vec4 customLight;uniform float sec;
 void main(){
  vec2 x=vec2(offset.x,0.),y=vec2(0.,offset.y);
  vec3 glow=texture2D(image,f).rgb*4.;
  glow+=texture2D(image,f-x-y).rgb+texture2D(image,f+x+y).rgb;
  glow+=texture2D(image,f+x-y).rgb+texture2D(image,f-x+y).rgb;
  glow*=.125;
  if(cut>.5){
    float l=dot(glow,vec3(.41,.46,.13));
    // Allow saturated blue and red bulbs through the bloom threshold.
    float peak=max(max(glow.r,glow.g),glow.b);
    l=mix(l,max(l,.82*peak),customLight.w*smoothstep(3.6,3.98,sec));
    glow*=smoothstep(.43,.915,l);
  }
  gl_FragColor=vec4(glow,1.);
 }`,{depthTest:!1,depthWrite:!1}),f=Kt({sec:e.sec,styleMix:e.styleMix,customLight:h,center:e.center,baseMap:{value:a.texture},a:{value:c[1].texture},b:{value:c[2].texture},c:{value:c[3].texture},d:{value:c[4].texture}},l,`
 varying vec2 f;uniform sampler2D baseMap,a,b,c,d;
 uniform float sec;
 uniform vec2 styleMix,center;
 ${An}
 float pulse(float t,float rise,float width){
   return smoothstep(t-rise,t,sec)*(1.-smoothstep(t,t+width,sec));
 }
 void main(){
  vec4 sampled=texture2D(baseMap,f);
  vec3 rgb=sampled.rgb;
  vec3 halo=.16*texture2D(a,f).rgb+.24*texture2D(b,f).rgb+.33*texture2D(c,f).rgb+.39*texture2D(d,f).rgb;
  float rush=smoothstep(1.14,1.33,sec)*(1.-smoothstep(3.17,3.4,sec));
  if(rush>.0){
    vec2 delta=(center-f)*.0075;
    vec3 streak=vec3(0.);
    for(int j=1;j<=10;j++)streak+=texture2D(baseMap,f+delta*float(j)).rgb;
    rgb=mix(rgb,streak*.118,rush*smoothstep(.08,.75,length(f-center))*.69);
  }
  float radiant=pulse(1.214,.062,.193)*.34+pulse(3.686,.038,.185)*.68;
  float blue=pulse(.284,.21,.22);
  halo*=.86+.14*smoothstep(1.28,1.63,sec);
  // The gift always keeps its black and gold finish. After launch, let
  // the lamps' own spectrum pass through the highlight pyramid.
  float custom=customLight.w*smoothstep(1.32,1.83,sec);
  vec3 filterColor=mix(vec3(.97,.70,.395),vec3(.46,.43,1.),blue);
  filterColor=mix(filterColor,vec3(.81),custom);
  rgb+=halo*filterColor*(1.-rgb*.83);
  rgb+=vec3(.6,.32,.057)*pulse(.495,.061,.14)*(.3+length(halo));
  rgb=mix(rgb,vec3(1.,.947,.802),radiant*(1.-.53*length(f-center)));
  float shade=smoothstep(.011,.24,rgb.r-rgb.b)*smoothstep(.12,.84,sampled.a);
  vec3 frost=vec3(.73*rgb.b+.245*rgb.g,.7*rgb.r+.3*rgb.g,rgb.r*1.16);
  vec3 rose=vec3(rgb.r*1.08,.68*rgb.g+.19*rgb.b,mix(rgb.b,rgb.r,.64));
  vec3 tinted=rgb*(1.-styleMix.x-styleMix.y)+styleMix.x*frost+styleMix.y*rose;
  // The comet is baked in amber. Only translate that warm component
  // until the actual 3D emitters take over. No colour wash over the lake,
  // the village windows or the author's chosen ornaments.
  float flight=custom*(1.-smoothstep(3.51,3.84,sec));
  if(flight>0.){
    vec3 streak=vec3(rgb.b)+lampRGB()*max(.0,rgb.r-rgb.b);
    tinted=mix(tinted,streak,flight);
  }
  rgb=mix(rgb,tinted,shade*smoothstep(1.22,1.69,sec));
  // Subdue the last cropped glints of the dissolving coffer as it
  // passes the bottom of the frame. Never mask the emerging meteor.
  float edge=smoothstep(1.60,1.81,sec)*(1.-smoothstep(1.95,2.18,sec));
  rgb=mix(rgb,vec3(.012,.017,.05),edge*(1.-smoothstep(0.,.165,f.y))*.97);
  rgb*=1.-.62*dot(f-.5,f-.5);
  gl_FragColor=vec4(rgb,1.);
 }`,{depthTest:!1,depthWrite:!1});return t.traverse(d=>{d.material&&(d.material.onBeforeCompile=g=>{g.uniforms.timeOfReveal=e.sec,g.vertexShader=`attribute vec3 parcel;uniform float timeOfReveal;
`+g.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       float stepUp=smoothstep(0.,.495,timeOfReveal-8.063-parcel.z);
       float grow=stepUp+.181*sin(3.1415926*stepUp);
       transformed.xz=parcel.xy+(transformed.xz-parcel.xy)*grow;
       transformed.y*=grow;
     `),g.fragmentShader=g.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor = sRGBTransferOETF(gl_FragColor);")})}),{releaseBuffers(){a.dispose();for(let d of c)d.dispose()},resize(d,g){a.setSize(d,g);for(let v of c)d=Math.max(1,d>>1),g=Math.max(1,g>>1),v.setSize(d,g)},paint(d,g){i.setRenderTarget(a),i.render(d,g),o.material=u;let v=a;for(let m of c)u.uniforms.image.value=v.texture,u.uniforms.cut.value=v===a?1:0,u.uniforms.offset.value.set(.93/v.width,.93/v.height),i.setRenderTarget(m),i.render(r,s),v=m;o.material=f,i.setRenderTarget(null),i.render(r,s)}}}function rd(i,t,e){let n=[],s=[],r=be(206);for(let o=3;o<e.length;o+=7){let a=e[o];n.push(a.x,a.y,a.z),s.push(r(0,28),r(.24,.58),r(1.23,2.43),r())}Ce(i,ae({position:n,props:s}),Kt(t,`
   uniform float t,px,burst,sec,lightMode;attribute vec4 props;varying float glow;
   void main(){
     vec4 eye=modelViewMatrix*vec4(position,1.);
     gl_Position=projectionMatrix*eye;
     glow=pow(max(0.,sin(props.z*t+props.x)),22.)*(1.-smoothstep(.0,.24,burst));
     if(lightMode==1.||lightMode==3.)glow=0.;
     if(lightMode==2.)glow*=1.+sin(position.y*4.-t*4.);
     float tier=clamp((8.1-position.y)/7.1,0.,1.);
     glow*=smoothstep(.0,.23,sec-max(5.92+2.07*tier,8.26-2.95*tier));
     gl_PointSize=max(1.,props.y*px/(-eye.z)*sqrt(glow));
   }`,`
   varying float glow;
   ${An}
   void main(){
     vec2 p=gl_PointCoord*2.-1.;
     float radius=length(p);
     float crossLight=exp(-abs(p.x*p.y)*145.)*max(0.,1.-radius);
     vec3 light=mix(vec3(1.,.79,.37),mix(lampRGB(),vec3(1.),.28),customLight.w);
     gl_FragColor=vec4(light,glow*(crossLight+exp(-radius*6.)*.8));
   }`,he),7)}function od(i,t,e){let n=be(934),s=[],r=[];for(let m=0;m<3;m++)for(let p=0;p<244;p++)s.push(p/244,m,n(-1,1)),r.push(n(),n(),n(),n());Ce(i,ae({position:s,props:r}),Kt(t,`
   uniform float t,px,sec;
   uniform vec2 view;
   attribute vec4 props;
   varying vec2 light;
   void main(){
    float k=position.x,id=position.y;
    float elapsed=mod(t+id*9.46+26.2,28.38);
    float progress=elapsed/(1.97-id*.28);
    float life=smoothstep(.0,.3,progress)*(1.-smoothstep(.54,1.,progress));
    float offset=progress-.44*k;
    float len=.43-.05*id;
    vec2 pos=vec2(.665+.21*cos(3.3*id+1.2),.94-id*.018);
    pos+=vec2(-len,len*-.52)*offset*vec2(view.y/view.x,1.);
    pos.y+=position.z*k*k*.011*props.x;
    gl_Position=vec4(pos*2.-1.,.999,1.);
    vec2 focal=vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
    vec3 ray=normalize(vec3(gl_Position.xy/focal,-1.)*mat3(viewMatrix));
    life*=smoothstep(.008,.068,ray.y);
    gl_PointSize=clamp(px*(k<.001?.255:.019+.047*props.z)/18.,1.,48.);
    light=vec2(smoothstep(7.48,8.97,sec)*life*(1.-k)*(1.-k),step(.001,k));
   }`,`
   varying vec2 light;
   void main(){
     vec2 p=gl_PointCoord*2.-1.;
     float d=length(p);
     float a=exp(-d*5.)+(1.-light.y)*max(0.,1.-d)*exp(-abs(p.x*p.y)*126.);
     gl_FragColor=vec4(.94,.95,1.,a*light.x);
   }`,{...he,depthTest:!1}),2);let o=320,a=ae({position:new Float32Array(o*3),props:new Float32Array(o*4)}),c=a.attributes.position,l=a.attributes.props;c.setUsage(li),l.setUsage(li);let h,u,f=0,d=matchMedia("(prefers-reduced-motion: reduce)"),g=Ce(i,a,Kt(t,`
   uniform float t,px;uniform vec2 view;
   attribute vec4 props;
   varying float opacity;
   void main(){
     float age=max(0.,t-position.z);
     vec2 coord=position.xy+vec2(props.x,props.y)*age+vec2(0.,-.11)*age*age;
     gl_Position=vec4(coord*2.-1.,0.,1.);
     opacity=props.z>0.&&t>=position.z?1.-smoothstep(0.,props.z,age):0.;
     gl_PointSize=max(1.,props.w*px/18.*opacity);
   }`,`
     varying float opacity;
     ${An}
     void main(){
       vec2 p=gl_PointCoord*2.-1.;
       float r=length(p);
       float a=exp(-r*4.)+max(0.,1.-r)*exp(-abs(p.x*p.y)*87.)*.76;
       gl_FragColor=vec4(mix(vec3(1.,.703,.29),lampRGB(),customLight.w),a*opacity);
     }`,{...he,depthTest:!1}),9);g.visible=!1,d.addEventListener?.("change",()=>{g.visible=!1,c.array.fill(0),l.array.fill(0)});let v=m=>{if(d.matches||t.sec.value<10.02)return;let p=t.view.value.x,_=t.view.value.y,A=m.clientX,M=m.clientY,y=m.type==="pointerdown",b=h==null?0:Math.hypot(A-h,M-u),w=y?36:Math.min(18,Math.ceil(b/3));(y||b>180)&&(h=A,u=M);for(let C=0;C<w;C++){let x=y?1:C/w,S=y?109:29;c.setXYZ(f,(A*x+h*(1-x))/p,1-(M*x+u*(1-x))/_,t.t.value),l.setXYZW(f,n(-S,S)/p,n(-S,S)/_,n(.23,.76),n(.05,.18)),f=(f+1)%o}c.needsUpdate=l.needsUpdate=!0,g.visible=!0,h=A,u=M};e.addEventListener("pointerdown",v),e.addEventListener("pointermove",v),e.addEventListener("pointerleave",()=>h=null)}function sx(i){let t=new go(12770047,16756836,.87),e=new _r(16772032,1.65);e.position.set(-5,9,7);let n=new _r(13035519,1.85);n.position.set(4,6,-3);let s=new yr(16756033,12,7);s.position.set(0,2.8,2.6);let r=new yr(16760920,11,6);r.position.set(-3.2,1.86,1),i.add(t,e,n,s,r);let o=128,a=64,c=new Float32Array(o*a*4);for(let h=0;h<a;h++)for(let u=0;u<o;u++){let f=.12+.26*h/a,g=Math.pow(Math.max(0,Math.sin(25*u/o+2*h/a)),13)*Math.exp(-Math.abs(h/a-.65)*7)*6;c.set([f+g,f+g*.85,f*1.3+g*.58,1],4*(h*o+u))}let l=new gr(c,o,a,wn,On);l.mapping=Ar,l.needsUpdate=!0,i.environment=l,i.environmentIntensity=.47}function ad(i){let t=new Set;i.traverse(e=>{if(e.isInstancedMesh&&e.dispose(),e.geometry&&t.add(e.geometry),e.material)for(let n of[].concat(e.material))t.add(n)});for(let e of t)e.dispose();i.clear()}function ld(i,t,e=us,{iosWeChat:n=!1}={}){let s=new wl({canvas:i,context:t,alpha:!1,antialias:!1,powerPreference:"high-performance"}),r=new Ei,o=new an(36,1,.15,110),a=new ge,c=new ge,l=new ge,h=new ge,u=new ge,f=matchMedia("(pointer:coarse)").matches||navigator.hardwareConcurrency<=4;r.add(a,u,l,h,c);let d=new ln(8,8),g={};for(let G of["t","px","burst","shape","wind","charge","sec","lead","story","screenHeight"])g[G]={value:0};for(let G of["view","center","styleMix","size"])g[G]={value:new Jt};g.target={value:new Z},g.customLight={value:new Ee(0,0,0,0)},g.pool={value:d.texture};for(let G of["lightMode","garlandMode","snowLevel"])g[G]={value:0};let v=Hu(u,g,f),m=Wu(r,g,f,n),p=new Se,_=new Z,A={},M=new ge,y=new ge;a.add(M,y);let b,w,C,x,S,P,N,O;function B(G){O=G.lightColor,g.lightMode.value=["twinkle","steady","chase","off"].indexOf(G.lights),g.garlandMode.value=["spiral","pearls","none"].indexOf(G.garland),g.snowLevel.value=G.snow;let{model:R,topper:it,ornaments:nt,palette:st,density:V,seed:ct,pins:Y}=G;x!==R&&(ad(M),b=Yu(M,g,f,R),Zu(M,g,b.tips,R),rd(M,g,b.tips),x=R);let mt=Y.map(({kind:gt,y:I,a:T,size:H})=>[gt,I,T,H]),dt=JSON.stringify([R,it,nt,st,V,ct,mt]);dt!==S?(ad(y),{spin:w,star:C,recolorPins:P,previewPin:N}=id(y,g,G),S=dt):P(Y)}B(e),od(u,g,i);let W=$u(),F=W.getObjectByName("Contact shadows");a.add(W),sx(r);let J=Ru(c,g);Fu(c,g),Nu(l,g);let k=Uu(h,g,f),$=sd(s,W,g,n),ht,lt,z,q=!1,j=!0;function ot(){for(let G of[c,l,h])G.traverse(R=>R.geometry?.dispose());j=!1}function L(G,R,it){if(ht===G&&lt===R&&z===it)return;s.setDrawingBufferSize(G,R,it),ht=G,lt=R,z=it;let nt=i.width,st=i.height;$.resize(nt,st);let V=f?.5:2/3;d.setSize(Math.ceil(nt*V),Math.ceil(st*V)),v.resize(nt,st),o.aspect=ht/lt,g.view.value.set(ht,lt),g.size.value.set(nt,st),g.screenHeight.value=st}function D(G,R,it,nt,st){let{sec:V,charge:ct,shape:Y,wind:mt,blue:dt,pink:gt}=st,{ax:I,ay:T,yaw:H}=Tu(o,{...st,time:G},ht,lt,nt);g.center.value.set(I,1-T),g.px.value=o.projectionMatrix.elements[5]*g.screenHeight.value*.5,g.t.value=G,g.wind.value=mt,g.shape.value=Y,g.burst.value=it,g.sec.value=V,g.charge.value=ct,g.lead.value=fh(V),g.story.value=wu(V),g.target.value.copy(ls(g.lead.value)),g.styleMix.value.set(dt,gt);let pt=st.customColor===void 0?O:st.customColor,yt=g.customLight.value;if(pt){let Ut=parseInt(pt.slice(1),16);yt.set((Ut>>16)/255,(Ut>>8&255)/255,(Ut&255)/255,st.customWeight??1)}else yt.w=0;if(l.visible=V<9.06,c.visible=V<2.62,h.visible=V>.035&&V<10.68,a.visible=V>=3.65,u.visible=V>=6.8,m.visible=V>=7.91,c.visible){let Ut=(ct+.7*Fe(.45,1.16,V))*(1-Fe(1.2,1.33,V));c.rotation.y=-.485+.151*Math.sin(G*.46)+.016*Ut*Math.sin(G*73),c.position.set(.023*Ut*Math.sin(G*122),.054*Math.sin(G*1.56)+.019*Ut*Math.sin(G*94),0),J(G,V,ct)}if(h.visible&&k(V),n&&(V<10.68?j=!0:j&&ot()),a.visible){w(G,R,it,H,V),a.rotation.y=R,b.mesh.visible=it<.8&&V>5.47,b.ether(V);let Ut=Fe(.025,.82,it),Tt=Fe(8.03,8.22,V);W.position.y=Ut*3.92,W.rotation.y=Ut*1.64,W.scale.setScalar(1-Ut),W.visible=Ut<.997&&Tt>.001,F&&(F.visible=Ut<.003)}let vt=n&&V>=To?Gu(o,p,d.height):d.height;if(V>=7.66&&vt>0){let Ut=h.visible,Tt=l.visible;u.visible=h.visible=l.visible=!1,a.scale.y=m.scale.y=-1,d.scissorTest=vt<d.height,d.scissorTest&&d.scissor.set(0,0,d.width,vt),m.cullTrees?.(o,!0),s.setRenderTarget(d),s.render(r,o),n&&t.invalidateFramebuffer(t.FRAMEBUFFER,[t.DEPTH_ATTACHMENT]),a.scale.y=m.scale.y=1,u.visible=!0,h.visible=Ut,l.visible=Tt}u.visible&&v.draw(s,o),m.visible&&m.cullTrees?.(o,!1),$.paint(r,o),C.getWorldPosition(_).applyMatrix4(o.matrixWorldInverse),A.r=C.scale.x*o.projectionMatrix.elements[5]*lt*.5/-_.z,_.applyMatrix4(o.projectionMatrix),A.x=(_.x+1)*ht*.5,A.y=(1-_.y)*lt*.5}function K(G){if(!q){q=!0;for(let R of[1.28,5.13,8.85])D(0,0,0,0,{...G,sec:R})}}function ft(){z=void 0,d.dispose(),v.releaseBuffers(),$.releaseBuffers()}function ut(G,R,it=2){if(!ht||!lt)return null;let nt=new vo,st=new Z(0,1,0);nt.setFromCamera(new Jt(G*2/ht-1,1-R*2/lt),o);let{ray:V}=nt,ct=new Z,Y=fs({size:it});V.origin.applyAxisAngle(st,-a.rotation.y),V.direction.applyAxisAngle(st,-a.rotation.y);let mt=.2,dt=null;for(let gt=12;gt<21;gt+=.023){if(V.at(gt,ct),ct.y<1.16||ct.y>7.77)continue;let I=Math.max(1.34,Math.min(7.6,ct.y)),T=Math.hypot(ct.x,ct.z)-He(I,x)-Y;if(!(T>=mt)&&(mt=T,dt={a:(Math.round(Math.atan2(ct.x,ct.z)*180/Math.PI)+360)%360,y:Math.round((I-1.34)*1e3/6.26)},mt<=0))break}return dt}function xt(G){let R=Fl(G,x).applyMatrix4(a.matrixWorld),it=R.z>0;return R.project(o),{x:(1+R.x)*ht*.5,y:(1-R.y)*lt*.5,visible:it}}return{resize:L,render:D,warmup:K,starHit:A,releaseBuffers:ft,setDesign:B,pickPin:ut,projectPin:xt,previewPin:(G,R)=>N(G,R)}}var{min:rx,max:Gs,sin:Tn,cos:fi,PI:Hs}=Math,Dr=2*Hs,Ol=i=>Gs(0,rx(1,i));function Ve(i,t,e){let n=Ol((e-i)/(t-i));return n*n*(3-2*n)}var Oi=-3.985,Fi=4.17,cd=i=>Ve(3.72,4.61,i),Th=i=>{let t=Ol((i-5.03)/3.4);return t+.084*Tn(Hs*t)*(2*t-1)};function hd(i,t,e,n){let s={themes:t,light:["#ffdb74","#72d6ff","#ffa2d3"],frost:["#fff4bc","#dcfaff","#ffdaeb"],glowTint:["#f7a531","#2f9efd","#ee61ad"]},{themes:r,light:o,frost:a,glowTint:c}=s;function l(_){({themes:r,light:o,frost:a,glowTint:c}=_??s)}let h=n(63051),u=Array.from({length:2240},()=>{let _=h()*Dr;return{angle:_,dx:Tn(_),dy:fi(_),offset:h()-.5,distance:h(),size:h(),brightness:h(),phase:h()*Dr}});function f(_,A,M,y){e(r[0].halo,_,A,M,.75*y),e(r[0].shine,_,A,M*.46,y),i.save(),i.translate(_,A),i.scale(1,.033),e(r[1].bulb,0,0,M*3.3,y),i.restore()}function d(_,A,M,y){if(_<4.61||y<.01)return;let b=_-4.61,w=Ve(5.33,6.5,_),C=Ve(0,.18,b)*(1-Ve(.18,1.04,b)),x=.18-.06*w,S=y*Ve(0,.095,b)*(1-.51*w-.26*Ve(7.1,8.9,_)),P=M<90?1380:u.length;i.save(),i.globalCompositeOperation="lighter";for(let N=0;N<3;N++){let O=[0,2,1][N],B=3.73+N*1.43,W=1-(1-Ol(b/(.83+.08*N)))**2.35,F=B*W,J=N*1.6+A*(N===1?-.47:.35),k=C*(.96+N*.1),$=q=>k*(.57+.42*fi(5*q-8.4*b-N*.64)+.16*Tn(3*q+b*5.1+N*.27));i.beginPath();for(let q=0;q<=144;q++){let j=Dr*q/144;i.lineTo(F*Tn(j),Fi+F*x*fi(j)-$(j))}i.strokeStyle=c[O],i.globalAlpha=.086*S,i.lineWidth=.21+.29*C,i.stroke(),i.strokeStyle=o[O],i.globalAlpha=.15*S,i.lineWidth=.123,i.stroke(),i.strokeStyle=a[O],i.globalAlpha=.83*S,i.lineWidth=Gs(.85/M,.015),i.stroke();let ht=Tn(J),lt=fi(J),z=Gs(.82/M,.0132);for(let q=0;q<P;q++){let j=u[(q+N*659)%u.length],ot=q<185?S:S*(1-w);if(ot<.006)break;let L=j.dx*lt+j.dy*ht,D=j.dy*lt-j.dx*ht,K=F+W*(.46+1.48*C)*j.offset,ft=.044+.39*C,ut=K*L,xt=Fi+K*D*x-$(j.angle+J)+ft*(j.distance-.5),G=.71+.27*Tn(5*A+j.phase);if(q%63===0)e(r[O].shine,ut,xt,.05+.1*j.size,G*ot);else{i.fillStyle=j.size>.7?a[O]:o[O],i.globalAlpha=ot*G*(.29+.71*j.brightness);let R=z*(.8+1.31*j.size);i.fillRect(ut,xt,R,R),C>.032&&(i.globalAlpha*=C*.76,i.fillRect(ut+D*.23*j.offset,xt+.28*(j.size-.5),R,R))}}}b<.48&&f(0,Fi,1.88,1-Ve(.045,.48,b)),i.restore()}function g(_,A,M,y,b,w){let C=b?(_-3.72)/.89:(_-5.03)/3.4,x=b?1-Ve(4.61,5.12,_):Ve(0,.05,C)*(1-Ve(8.43,8.89,_));if(C<0||x<=0)return;let S=Ol(C),P=b?1.25:3.08,N=M+(b?w*Dr/3:w*Hs+1.25+(_-5.03)*.21),O=r[w],B,W,F;function J(lt){let z=b?Ve(0,1,lt):1-Th(5.03+3.4*lt),q=N+lt*P*Dr,j=b?1.87*Tn(Hs*lt):(.51+2.98*z)*(1-Ve(.92,1,lt))*(.8+.2*Ve(0,.06,lt));F=fi(q)*j,B=j*Tn(q)*(1+.019*F),W=Oi+z*(Fi-Oi)+F*(b?.13:.084)}let k=b?.62:.38;i.lineCap="round";for(let lt=0;lt<14;lt++){let z=S-k*lt/14,q=Gs(0,z-k/14);if(z<=0)break;let j=(1-lt/14)**1.32*x,ot=!1;i.beginPath();for(let L=0;L<=11;L++)J(z+(q-z)*L/11),F<0===y?(ot?i.lineTo(B,W):i.moveTo(B,W),ot=!0):ot=!1;i.strokeStyle=o[w],i.globalAlpha=.15*j,i.lineWidth=.115*j+.025,i.stroke(),i.globalAlpha=.56*j,i.lineWidth=.034*j+.008,i.stroke(),i.strokeStyle=a[w],i.globalAlpha=.46*j,i.lineWidth=Gs(1/A,.014*j),i.stroke()}let $=b?490:A<90?890:1430;for(let lt=0;lt<$;lt++){let z=u[(lt+w*317)%u.length],q=k*z.distance**1.42,j=S-q;if(j<0||(J(j),F<0!==y))continue;let ot=.012+.034*z.size,L=(.036+.11*q+.43*q*z.size**4)*(.44+z.brightness),D=x*(1-z.distance**2)*(.47+.28*fi(z.phase+_*6)),K=lt%67===0;e(K?O.shine:O.point,B+L*z.dx,W+L*z.dy+.63*q*q*z.brightness,K?ot*3.7:ot,D)}if(J(S),F<0!==y)return;let ht=x*Ve(0,.078,C)*(b?1-Ve(4.61,4.76,_):1-Ve(8.34,8.45,_));e(O.halo,B,W,.87,ht),e(O.bulb,B,W,.55,ht),e(O.shine,B,W,.3+.036*fi(_*16),ht)}function v(_,A,M,y){if(!(_<4.97||_>=8.15)){i.save(),i.globalCompositeOperation="lighter",i.lineWidth=Gs(.69/A,.008),i.strokeStyle=r===t?"#47dbcb":o[0],i.fillStyle=r===t?"#b3fff6":a[0];for(let b=16;b>=0;b--){let w=b/16,C=Ve(4.97,5.61,_-1.2*(1-w));if(!C)break;let x=C*(1-Ve(5.59,6.04,_-2.09*w));if(!(x<.01)){i.globalAlpha=x*.4,i.beginPath();for(let S of y[b]){let P=M+S.angle+.36*(1-C),N=S.r*(.85+.15*C),O=N*fi(P),B=N*Tn(P)*(1+.019*O),W=S.y+.078*O+.25*w+.63*(1-C);i.moveTo(.69*B,W-.13),i.lineTo(B,W),i.fillRect(B,W,.015+.014*S.spin,.022)}i.stroke()}}i.restore()}}function m(_,A,M,y){if(!(_<3.72||_>8.89)){if(i.save(),i.globalCompositeOperation="lighter",_<5.12)for(let b=0;b<3;b++)g(_,A,M,y,!0,b);if(_>=5.03)for(let b=0;b<2;b++)g(_,A,M,y,!1,b);i.restore()}}function p(_,A,M){if(_<8.28||_>=9.87)return;i.save(),i.translate(0,Oi),i.globalCompositeOperation="lighter";let y=Ve(8.28,8.53,_)*(1-Ve(8.93,9.38,_));if(y>0)for(let b=0;b<2;b++){let w=.56+.41*Ve(8.28,8.66,_)+.73*Ve(8.72,9.38,_),C=w*(.18+.082*Tn((_-8.28)*5.6+1.52*b)),x=(b?1:-1)*(.18+.38*Ve(8.32,8.74,_)),S=b*2;i.save(),i.rotate(x),i.beginPath(),i.ellipse(0,0,w,C,0,M?Hs:0,M?Dr:Hs),i.strokeStyle=o[S],i.globalAlpha=.15*y,i.lineWidth=.063,i.stroke(),i.lineWidth=Gs(1/A,.014),i.globalAlpha=y,i.stroke();for(let N=0;N<110;N++){let O=u[N+122*b],B=O.angle+(_-8.28)*3.4;Tn(B)<0===M&&e(r[S].point,(w+O.offset*.083)*fi(B),(C+O.offset*.056)*Tn(B),.029,y*O.brightness)}let P=(_-8.28)*8.2+b*Hs;Tn(P)<0===M&&e(r[S].shine,w*fi(P),C*Tn(P),.21,y),i.restore()}if(!M&&_>=8.72){let b=_-8.72;for(let w=0;w<1140;w++){let C=u[w],x=b/(.52+.62*C.size);if(x>=1)continue;let S=.24+(1-(1-x)**2.1)*(.78+6.71*C.distance),P=r[w%3],N=w%28===0;e(N?P.shine:P.point,S*C.dx,S*C.dy+x*x*2.32,(.018+.042*C.brightness)*(N?3:1),(1-x)*(.46+.54*C.size))}f(0,0,1.17,.74*(1-Ve(.012,.175,b)))}i.restore()}return{ice:d,needles:v,trails:m,crown:p,setColor:l}}var{sin:pe,cos:mn,max:zl,min:ui,sqrt:ox,abs:sb,pow:ax,PI:di}=Math,Ur=di*2,Hn=i=>zl(0,ui(1,i)),ds=(i,t,e)=>i+(t-i)*e,ke=(i,t,e)=>{let n=Hn((e-i)/(t-i));return n*n*(3-2*n)};function fd(i,t){let{stamp:e,lamp:n,glint:s,dust:r,aura:o,flake:a,random:c,bloom:l}=t,h=l([[0,"#ffffff"],[.07,"#d7f9ff"],[.24,"#699cffab"],[.56,"#7056ef47"],[1,"#6943ff00"]]),u=l([[0,"#eeffbf"],[.11,"#caff9a"],[.27,"#62ffc2ab"],[.56,"#18c68449"],[1,"#17c68200"]]),f=c(460246),d=Array.from({length:1380},()=>({x:f(),y:f(),z:f(),r:f(),a:Ur*f(),f:f(),v:f(),h:f()})),g,v,m,p,_,A,M,y,b,w,C,x,S,P,N=(G,R)=>ke(.008,.102,ui(G,g-G,R,v-R)/m),O=(G,R,it,nt,st)=>{let V=i.createLinearGradient(G,R,it,nt);return st.forEach((ct,Y)=>V.addColorStop(Y/(st.length-1),ct)),V},B=["#783506","#efb351","#fff4c0","#ffd986","#b36718","#ffd799","#ffefae"],W=["#fff5c1","#c67919","#9e5c08","#ffdc80","#fff6d4","#dea041"];function F(G,R,it,nt=1){i.beginPath();for(let st=0;st<G.length;st++)i.lineTo(G[st][0],G[st][1]);R&&(i.closePath(),i.fillStyle=R,i.fill()),it&&(i.lineWidth=nt,i.strokeStyle=it,i.stroke())}function J(G,R,it,nt,st,V){let ct=it-G,Y=nt-R,mt=Math.hypot(ct,Y)||1,dt=-Y*st/mt,gt=ct*st/mt;F([[G-dt,R-gt],[G+dt,R+gt],[it+dt*.13,nt+gt*.13],[it-dt*.13,nt-gt*.13]],V)}function k(G,R,it,nt,st=!1,V){if(nt<=0)return;let ct=st?h:V?.bulb??n;e(st?h:V?.halo??o,G,R,it*1.3,nt*.74),e(ct,G,R,it*.56,nt),e(V?.shine??s,G,R,it*.68,nt),i.save(),i.translate(G,R),i.scale(1,.056),e(ct,0,0,it,nt*.7),i.restore()}function $(){i.globalAlpha=1,i.fillStyle="#010314",i.fillRect(0,0,g,v);let G=ke(1.2,3.4,b),R=w*.5+ke(.12,1.15,b)*.55,it=1+zl(b,0)*.11,nt=i.createRadialGradient(p,v*.44,0,p,v*.44,zl(g*.7,v*.82));nt.addColorStop(0,"#142647"),nt.addColorStop(.42,"#0a1530"),nt.addColorStop(1,"#01030e"),i.fillStyle=nt,i.fillRect(0,0,g,v),i.globalCompositeOperation="lighter",e(h,g*.58,v*.53,m*1.2,.18),e(o,g*.48,v*.53,m*.66,.21+.13*R);let st=pe(G*di);for(let V=0;V<760;V++){let ct=d[V],Y=1+ct.z*(it-1),mt=(ct.x*2-1)*g*.72*Y+p+m*.02*pe(y*.32+ct.a),dt=(ct.y+G*(.37+ct.z*1.45)+y*(ct.f-.5)*.012+2)%1*v*1.14-v*.07,gt=.64+.36*pe(ct.a+y*ct.f*2.4),I=(.19+ct.z*.58)*gt;if(V%6===0)e(V%3===0&&ct.h>.3?n:h,mt,dt,(.003+.039*ct.r**3)*m,I*.59);else{let T=.58+m*.0017*ct.r;st>.1&&ct.z>.4&&(i.globalAlpha=I*st*.54*N(mt,dt),J(mt,dt,mt+pe(G*di*2)*m*.015,dt-m*(.008+.111*ct.z**3)*st,T*.32,"#cad4ff")),e(V%15===1?s:V%3?a:r,mt,dt,T*(V%15===1?4.4:1.22),I)}}for(let V=0;V<395;V++){let ct=d[V],Y=ct.a+y*(.083+ct.r*.13),mt=(.32+ct.z**2*.56)*m*(1-R*.22),dt=p+mn(Y)*mt,gt=_+pe(Y)*mt*.57+m*((ct.x-.5)*.24+mn(Y)*.12);e(V%17===0?s:r,dt,gt,(.001+ct.v*.0035)*m*(V%17===0?3:1),(.15+.55*ct.r)*(.72+.28*pe(y+ct.a))*x)}i.globalCompositeOperation="source-over"}function ht(){let G=-.48+.093*pe(y*.6)+ke(0,1.33,b)*.22,R=.293-.13*ke(.25,1.21,b),it=mn(G),nt=pe(G),st=mn(R),V=pe(R),ct=w*.009+ke(.18,1.18,b)*x*.032,Y=p+A*ct*(pe(y*112)+.35*pe(y*143)),mt=_+A*(ct*mn(y*78)+pe(y*1.61)*.039);return(dt,gt,I)=>{let T=it*I-nt*dt,H=A*9.6/(9.6-T*st+gt*V);return[Y+(dt*it+I*nt)*H,mt+(gt*st+T*V)*H]}}function lt(G,R,it=!1){let nt=[G(0,0),G(1,0),G(1,1),G(0,1)],[st,V]=nt[0],[ct,Y]=nt[2],mt=O(st,V,ct,Y,R?["#df9c463f","#1910298b","#b0764930","#4429479c"]:["#ffd97c56","#b877271b","#fff3bd47","#22132c6d","#ec951b41"]);F(nt,mt,"#ffde91",A*.009),F([G(.025,.032),G(.975,.032),G(.975,.967),G(.025,.967)],"#4514380d","#f8cf7acc",A*.003),it||(F([G(.08,0),G(.26,0),G(.79,1),G(.52,1)],"#fff3cf09"),F([G(.31,0),G(.36,0),G(.87,1),G(.82,1)],"#ffffff10"));let dt=i.globalAlpha;for(let gt=0;gt<(it?98:276);gt++){let I=d[gt+173],[T,H]=G(I.x,I.y),pt=I.z*(.78+.21*pe(y*I.h*5+I.a));e(gt%43===0?s:r,T,H,A*(gt%43===0?.062:.014)*(.22+I.r),dt*pt)}i.globalAlpha=dt}function z(G,R,it){let nt=i.globalAlpha;i.globalAlpha*=1-it;let st=R?(dt,gt)=>G(gt,dt):G,V=.422,ct=.578,Y=st(V,.5),mt=st(ct,.5);if(it<1){let dt=O(...Y,...mt,B);F([st(V,0),st(ct,0),st(ct,1),st(V,1)],dt,"#ffeaaf",A*.003);for(let gt of[.44,.56])F([st(gt,0),st(gt,1)],null,"#fff9ccbc",A*.003)}if(it>0&&it<1)for(let dt=0;dt<84;dt++){let gt=d[dt+21],[I,T]=st(V+gt.v*(ct-V),gt.z);e(gt.r>.89?s:r,I+A*it*pe(gt.a)*gt.h,T-A*it*(.25+gt.r*1.47),A*(.011+.022*gt.h),nt*pe(it*di))}i.globalAlpha=nt}function q(G){if(G>=1)return;let R=i.globalAlpha,it=(V,ct,Y,mt,dt)=>{let gt=1-dt;return[0,1,2].map(I=>V[I]*gt**3+3*ct[I]*dt*gt*gt+3*Y[I]*dt*dt*gt+mt[I]*dt**3)};for(let V of[1,-1]){let ct=function(Y,mt,dt){let gt=[];for(let I=0;I<=38;I++){let T=I/38,[H,pt,yt]=it(...Y,T),vt=mt(T),Ut=Bt=>P(V*(H+vt[0]*Bt),pt+vt[1]*Bt-.69-C,yt+vt[2]*Bt),Tt=Ut(1),Vt=Ut(-1);if(gt.push([Tt,Vt]),I===0)continue;let[qt,Et]=gt[I-1],zt=d[I*3+dt*123],Yt=Hn((G-zt.r*.43)/.57);if(i.globalAlpha=R*(1-Yt),Yt<1){let Bt=dt===0?W:B,Dt=O(...Tt,...Vt,Bt);F([qt,Tt,Vt,Et],Dt,Dt,A*.0055),i.globalAlpha=R*(1-Yt)*(.14+.55*zl(0,pe(T*Ur+.78*dt))**3),F([qt,Tt,Vt,Et],"#fffadf"),i.globalAlpha=R*(1-Yt)*.83,F([qt,Tt],null,"#ffefa5",A*.006),F([Et,Vt],null,"#e28f25",A*.004)}if(Yt>0&&Yt<1)for(let Bt=0;Bt<3;Bt++){let Dt=d[30*I+Bt];e(Bt===0?s:r,ds(Tt[0],Vt[0],Dt.z)+A*Yt*.8*mn(Dt.a),ds(Tt[1],Vt[1],Dt.z)-A*Yt*(1+.8*pe(Dt.a)),A*.03*(.74+Dt.h),pe(Yt*di)*R)}}};ct([[.04,-.12,0],[.35,-.12,.66],[.96,-.23,1.12],[.81,.6,1.11]],Y=>[.148*(1-.17*Y),-.03,.025],0),ct([[0,-.07,0],[.88,.02,-.19],[1.28,-.51,-.15],[.95,-.61,-.05]],Y=>[.09*pe(Y*di),-.095,-.099],1),ct([[.95,-.61,-.05],[.56,-.74,.19],[.41,-.09,.2],[.08,-.092,0]],Y=>[.083*pe(di*Y),-.103,-.08],2),ct([[.08,-.08,.04],[.24,-.38,.42],[.65,-.48,.46],[.62,-.18,.5]],Y=>[.029,-.042-.014*Y,.058],3),ct([[.62,-.18,.5],[.6,.01,.48],[.34,-.06,.3],[.04,-.06,.08]],Y=>[.02,-.049,.054],4)}i.globalAlpha=R*(1-G);let[nt,st]=P(0,-.8-C,.22);i.fillStyle=O(nt-.15*A,st,nt+.15*A,st,B),i.beginPath(),i.ellipse(nt,st,.144*A,.12*A,-.12,0,Ur),i.fill(),i.globalAlpha=R}function j(){let G=ke(.02,.89,b),R=Hn(.5*w+ke(0,1.18,b)*.91),it=P(0,1.13,0)[1];i.globalAlpha=x*.63,i.drawImage(o,p-A*2.62,it-.41*A,A*5.24,.83*A),i.globalAlpha=x,lt((dt,gt)=>P(2*dt-1,-.39+gt*1.36,-1),!0),lt((dt,gt)=>P(-1,-.39+gt*1.36,2*dt-1),!0),i.globalCompositeOperation="lighter",e(o,p,_,A*2.12,x*(.64+R*.64));for(let dt=0;dt<850;dt++){let gt=d[dt],[I,T]=P(1.96*gt.x-.98,.99-(gt.y+y*.048+gt.z*.07)%1*1.38,gt.z*2-1),H=.68+.29*pe(gt.a+y*(1+gt.f*3));e(dt%14===0?n:r,I,T,A*(dt%14===0?.104:.021)*(.32+gt.r),x*H)}i.globalCompositeOperation="source-over",i.globalAlpha=x;let nt=(dt,gt)=>P(2*dt-1,-.39+1.36*gt,1),st=(dt,gt)=>P(1,-.39+1.36*gt,1-2*dt);lt(nt,!1),lt(st,!0),z(nt,!1,G),z(st,!1,G);for(let dt of[st,nt])for(let gt of[.001,.98]){let I=dt(.5,gt),T=dt(.5,gt+.018);F([dt(0,gt),dt(1,gt),dt(1,gt+.018),dt(0,gt+.018)],O(...I,...T,W))}let V=ke(.12,1.1,b);if(V>0){i.globalCompositeOperation="lighter";for(let dt=0;dt<67;dt++){let gt=d[dt],[I,T]=P(gt.x*2-1,-.405-C*.35,gt.z*2-1),H=I+A*(gt.x-.5)*2.6,pt=T-A*(.98+2.85*gt.v)*V,yt=b<.78?"#7ba3ff":"#ffcc56";i.globalAlpha=x*V*(.04+gt.h*.12)*(.6+.38*pe(y*6+gt.a)),J(I,T,H,pt,A*(.003+.08*gt.r),O(I,T,H,pt,[yt,yt+"49",yt+"00"]))}i.globalCompositeOperation="source-over"}let ct=(dt,gt)=>P(2.11*dt-1.055,-.668+.276*gt-C,1.052),Y=(dt,gt)=>P(1.055,-.668+.276*gt-C,1.052-dt*2.104),mt=(dt,gt)=>P(2.11*dt-1.055,-.668-C,-1.052+2.104*gt);i.globalAlpha=x,lt(mt,!1,!0),z(mt,!0,G),z(mt,!1,G);for(let dt of[Y,ct])lt(dt,dt===Y,!0),F([dt(0,0),dt(1,0),dt(1,1),dt(0,1)],O(...dt(.5,0),...dt(.5,1),["#ffdc869e","#6c2f0e90","#e39b4750","#ffe59eac"]),"#ffd180",A*.007),z(dt,!1,G);q(G),i.globalCompositeOperation="lighter";for(let dt of[ct,Y])for(let gt=0;gt<56;gt++){let I=gt/55,[T,H]=dt(I,1),pt=x*(.17+.069*V+.067*w)*(dt===ct?1:.42);ot(T,H,A*(.04+.32*V)*(.84+.21*pe(gt*.65+y*12)),pt)}for(let dt of[nt,st])for(let[gt,I]of[[.036,.036],[1,.97],[1,.45],[.09,.97]]){let[T,H]=dt(gt,I);e(s,T,H,A*(.147+.11*pe(y*2.5+gt*5+I*8)+.15*w),x*.86)}if(V>0){let[dt,gt]=P(0,-.4-C*.5,1);k(dt,gt,A*V*1.08,x*V*.71,b<.78)}for(let dt=0;dt<480&&R>.01;dt++){let gt=d[dt],I=1-(gt.x+y*.47)%1,T=gt.a+I*2+R*.62,H=A*(.18+I*3.5),pt=p+H*pe(T),yt=_-A*.36+H*mn(T)*.68;e(dt%17===0?s:r,pt,yt,A*(.005+gt.z*.03),R*x*pe(di*I))}i.globalCompositeOperation="source-over",i.globalAlpha=1}function ot(G,R,it,nt){let st=ke(.66,.96,b);e(h,G,R,it,nt*(1-st)),e(n,G,R,it,nt*st)}function L(){let G=b-1.2;i.globalCompositeOperation="lighter";for(let R=0;R<456;R++){let it=d[R],nt=Hn(G/(.61+.86*it.v)),st=ox(nt),V=m*(.02+.94*it.z),ct=p+V*pe(it.a)*st+(it.f-.5)*m*.31,Y=.409*v+m*(it.h-.5)*.09+V*mn(it.a)*st+m*(nt*nt*.67-.23*nt),mt=(1-nt)*N(ct,Y);if(!(mt<.003))if(R%4===0){let dt=m*.012*(1-nt)*it.r,gt=dt*mn(it.a+18*G),I=dt*pe(it.a+18*G);i.globalAlpha=mt,F([[ct-gt-I*.6,Y-I+gt*.6],[ct+gt-I*.6,Y+I+gt*.6],[ct+gt+I*.6,Y+I-gt*.6],[ct-gt+I*.6,Y-I-gt*.6]],R%3?"#ffcd65":"#fff4c3")}else e(R%5===0?n:r,ct,Y,m*.012*(.22+it.r),mt)}k(p,v*.41,m*1.5,1-ke(1.2,1.52,b)),i.globalCompositeOperation="source-over",i.globalAlpha=1}function D(G){let R=G?.shine??s,it=G?.point??r,nt=G?.bulb??n,st=G?.trail??["#ffedac","#ffb031","#ff922042","#f79c2100"],V=Hn((b-1.2)/2.2),ct=ke(3.4,3.65,b),Y=v*(.41-.079*pe(Ur*V)-.029*V),mt=ui(.32*g,.45*v),dt=H=>p+mt*(pe(H*Ur*1.86)*pe(di*H)**.69),gt=dt(V);function I(H,pt){let yt=Hn(V-H),vt=pe(di*H/.54);return[dt(yt)+m*vt*.049*pe(H*48+pt),Y+H*2.34*v+m*vt*.027*mn(pt+H*48)]}i.globalCompositeOperation="lighter";let T=ui(V,.5,(v-Y-m*.03)/(2.34*v))*(1-ct);if(T>.001){for(let H=0;H<11;H++){let pt=I(0,H*.91),yt=I(T,H*.91),vt=O(...pt,...yt,st);i.globalAlpha=(1-ct)*(H>5?.17:.46),i.lineWidth=(H===0?.011:.001+H*15e-5)*m,i.strokeStyle=vt,i.beginPath();for(let Ut=0;Ut<105;Ut++)i.lineTo(...I(T*Ut/104,H*.91));i.stroke()}for(let H=0;H<1050;H++){let pt=d[H],yt=pt.z*.49;if(yt>T)continue;let[vt,Ut]=I(yt,pt.a),Tt=m*yt**.72*(.015+pt.f**5*.28),Vt=vt+Tt*pe(pt.a+.24*y),qt=Ut+Tt*mn(pt.a+.24*y);e(H%29===0?R:H%7===0?nt:it,Vt,qt,m*(H%29===0?.016:.004)*(.16+pt.v),(1-yt/.47)*(.4+pt.h)*N(Vt,qt))}}for(let H=0;H<188;H++){let pt=d[H],yt=m*(.045+pt.r*.2)*ax((y*.68+pt.z)%1,1.6)*(1-ct);e(H%11===0?R:it,gt+yt*pe(pt.a),Y+yt*mn(pt.a),m*(.003+pt.h*.004),1-ct)}k(gt,Y,m*(.216-.179*ct),.96,!1,G),e(nt,gt,Y,m*(.105-.074*ct)),i.globalCompositeOperation="source-over",i.globalAlpha=1}function K(G,R,it,nt){i.globalCompositeOperation="lighter";for(let st=0;st<3;st++){let V=Hn((it-st*.073)/1.22);if(V<=0||V>=1)continue;let ct=m*(1-(1-V)**2)*(.9-st*.12);i.strokeStyle=nt?.wave.light[st]??["#fbdca2","#b2dfff","#ffa22f"][st];for(let Y of[1,5,12])i.globalAlpha=(1-V)**2*(.63/Y)*(1-.18*st),i.lineWidth=(1+V*.5)*Y,i.beginPath(),i.ellipse(G,R,ct,ct*(1-st*.185),-.23,0,Ur),i.stroke()}for(let st=0;st<680;st++){let V=d[st],ct=Hn(it/(.63+.83*V.h)),Y=(1-(1-ct)**2)*m*(.085+.8*V.v),mt=G+Y*pe(V.a),dt=R+Y*mn(V.a)+ct*ct*m*.24;st%8===0&&ct<1&&(i.globalAlpha=(1-ct)**2*.48,J(mt,dt,mt-.26*Y*pe(V.a),dt-.26*Y*mn(V.a),.4+m*.0015*V.z,nt?.wave.frost[0]??"#ffe39c")),e(st%16===0?nt?.shine??s:nt?.point??r,mt,dt,m*(.0015+V.z*.005),1-ct)}k(G,R,m*1.12,1-ke(.006,.31,it),!1,nt),k(G,R,m*.422,.66*(1-ke(.06,.78,it)),!1,nt),i.globalCompositeOperation="source-over",i.globalAlpha=1}function ft(G,R,it,nt,st){let V=.57*ke(5.43,5.69,b)*(1-ke(7.61,8.17,b));i.globalCompositeOperation="lighter";for(let ct=0;ct<d.length;ct++){let Y=d[ct],mt=nt-.52*Y.h**2+.05*Y.v;if(mt<0||mt>1.08)continue;let dt=Y.a+mt*4.1+y*.66,gt=(.085+3.16*mt)*(.58+.55*Y.x),I=G+it*(gt*pe(dt)+Y.y*.1),T=R+it*(mt*8.22+gt*.071*mn(dt)),H=Hn(1-Y.h**2)*V*(.5+Y.z*.52)*(.33+.58*Hn(mt)+.09*Y.r),pt=!st.wave&&ct%3===0;ct%4===0&&(i.globalAlpha=.4*H,J(I,T,I-it*(.32*mn(dt)*mt+pe(dt)*.086)*Y.z,T-it*Y.z*.54,it*.009,st.wave?.light[0]??(pt?"#79f5ae":"#ffd97e"))),e(ct%29===0?st.shine:pt?u:ct%4===0?st.bulb:st.point,I,T,it*(.016+.067*Y.v)*(ct%29===0?1.81:1),H)}i.globalCompositeOperation="source-over",i.globalAlpha=1}function ut(G,R,it,nt,st,V){if(g=it,v=nt,m=ui(g,v),M=st,y=G,b=R.sec,w=Hn(R.charge||0),p=g*.5,S=ke(1.2,1.95,b),A=ui(v*.156,g*.232)*(1+.31*ke(0,1.22,b)+.044*w+S*.54),_=v*.465+v*S*.94,C=.255*ke(.11,1.18,b)+S*2,x=1-ke(1.2,1.49,b),i.setTransform(M,0,0,M,0,0),i.globalAlpha=1,b<9.22&&$(),b<1.51&&(P=ht(),j()),b>=1.2&&b<2.69&&L(),b>=1.2&&b<3.65&&D(V),b<3.65)return null;let ct=cd(b),Y=Th(b),mt=ke(8.53,9.22,b),dt=ds(p,R.cx,mt),gt=ds(ui(v*.186,g*.225),ui(v*.165,g*.157),ct),I=ds(gt,ui(v*.137,g*.132),ke(4.58,5.76,b)),T=ds(I,ui(v*.206,g*.263),ke(6.48,8.43,b)),H=Oi+(Fi-Oi)*(ct-Y),pt=v*(.381+.237*ct-.313*Y),yt=ds(T,R.scale,mt),vt=ds(pt-H*T,R.cy,mt),Ut=vt+yt*Oi,Tt=Hn((b-5.48)/2.31)*1.095,Vt=(1-ke(3.76,9.22,b))*1.94;return{cx:dt,cy:vt,scale:yt,ay:Ut,front:Tt,orbit:Vt,blend:ke(8.04,9.22,b)}}function xt(G,R){i.setTransform(M,0,0,M,0,0),b<5.16&&K(G.cx,G.ay,b-3.65,R.wave?R:null),b>=5.43&&b<8.17&&ft(G.cx,G.ay,G.scale,G.front,R)}return{before:ut,after:xt}}var{sin:Ze,cos:Nr,PI:lx,min:jn,max:Ws,ceil:zi,floor:Eh}=Math,pi=lx*2,Ch=i=>jn(1,Ws(0,i));function Bi(i){return i=Ch(i),i*i*(3-2*i)}function cx(i,t){let e=t(171133),n=Float32Array.from({length:4096},e);function s(a,c){let l=Eh(a),h=Eh(c),u=Bi(a-l),f=Bi(c-h),d=l&63,g=l+1&63,v=(h&63)*64,m=(h+1&63)*64;return((1-u)*n[v+d]+u*n[v+g])*(1-f)+((1-u)*n[m+d]+u*n[m+g])*f}let r=i(448,88,a=>{let c=a.createImageData(448,88),l=c.data;for(let h=0,u=0;h<88;h++)for(let f=0;f<448;f++,u+=4){let d=f/448,g=h/88,v=.143*Ze(pi*(d*2+.3))+.071*Ze(pi*5*d),m=s(d*64,1.85*g)*.25+s(d*64+6.2*g,8.4*g)*.18+.24+.135*Ze(pi*(d*3-g*.12))+.11*Nr(8*pi*d+4*g),p=g-.5-v;l[u]=136,l[u+1]=183,l[u+2]=223,l[u+3]=255*Ch(m)*Math.exp(-20*p*p)*Bi(g*7)*Bi((1-g)*7)}a.putImageData(c,0,0)}),o=i(640,224,a=>{for(let c=0;c<640;c++){let l=c/640,u=224*(.58+(Ze(l*17+.52*Ze(7*l))*.132+.044*Nr(l*23+.1))+.06*s(7*l,3)),f=s(8*l,2),d=.31+.29*s(74*l,9)+.21*s(143*l,7)+.19*e(),g=a.createLinearGradient(0,u-54-48*f,0,u+36);g.addColorStop(0,"#6e67d200"),g.addColorStop(.37,"#657bdf27"),g.addColorStop(.66,"#239fb16a"),g.addColorStop(.745,"#41d3c478"),g.addColorStop(.8,"#41d3c43d"),g.addColorStop(1,"#0c4f9d00"),a.globalAlpha=(.29+.71*f)*d,a.fillStyle=g,a.fillRect(c,0,1,224)}});return{mist:r,veil:o,noise:s}}function ud(i,t,{make:e,random:n,bloom:s,stamp:r,line:o,oval:a}){let{mist:c,veil:l,noise:h}=cx(e,n),u=s([[0,"#fff4c9"],[.21,"#ffe5a3f7"],[.32,"#ffbf63dd"],[.41,"#ffae5578"],[.57,"#ff8a302f"],[.82,"#ff7c1412"],[1,"#ff7c1400"]]),f=s([[0,"#ffe1a1d9"],[.22,"#ffa33d88"],[.56,"#ff8b2148"],[1,"#ec5b0900"]]),d=s([[0,"#96c7f792"],[.38,"#5bb9ff6a"],[1,"#496def00"]]),g,v,m,p,_,A,M,y,b,w,C,x=[];function S(z,q){for(let j=0;j<2;j++){let ot=D=>{let K=D/y;return M-y*((j?.87:1.45)+(.7+.37*j)*h(K*.53,j+3)+.45*Ze(K*.9+j*3.67)+.23*h(K*2.8,7)+.1*h(K*8.3,j+2))},L=z.createLinearGradient(0,M-3.2*y,0,M);L.addColorStop(0,j?"#233f66":"#46688e"),L.addColorStop(.41,j?"#234567":"#34557e"),L.addColorStop(1,"#4c7797"),z.fillStyle=L,z.beginPath(),z.moveTo(-8,M);for(let D=-8;D<p+10;D+=2)z.lineTo(D,ot(D));z.lineTo(p+12,M),z.fill();for(let D=-8;D<p+10;D+=2){let K=ot(D),ft=Ch((ot(D-.28*y)-K)/y+.12),ut=y*ft*(.33+h(D/y*12,6)*.68);z.globalAlpha=.085+ft*.29,o(z,D,K,D-ut*.47,K+ut,2.4,"#aec9ee")}z.globalAlpha=1}for(let j=0;j<3;j++){let ot=["#264863","#1c354e","#102539"][j],L=y*(.072+.032*j);for(let K=-y;K<p+y;K+=L){let ft=K/y,ut=M+y*(-.13+.145*j+.21*Ze(.94*ft+1.6*j)),xt=y*(.31+h(ft*.89,j+3)*.7+q()**2*(.66+.34*j)),G=xt*(.15+q()*.094),R=z.createLinearGradient(0,ut-xt,0,ut);R.addColorStop(0,ot),R.addColorStop(.53,ot),R.addColorStop(1,"#3a5871"),z.fillStyle=R,z.beginPath();for(let it of[-1,1]){z.moveTo(K,ut-xt);for(let nt=0;nt<12;nt++){let st=(nt+1)/12,V=it*G*(.048+st**.87)*(.72+q()*.33),ct=ut-xt*(1-st)+q()*.016*xt;z.quadraticCurveTo(K+V*.45,ct-xt*.024,K+V,ct+.017*xt),z.lineTo(K+V*.53,ct)}z.lineTo(K,ut),z.closePath()}z.fill()}let D=z.createLinearGradient(0,M-y*2,0,M+.2*y);D.addColorStop(0,"#5282ac00"),D.addColorStop(1,j===2?"#5781a134":"#78a6c577"),z.fillStyle=D,z.fillRect(0,M-y*2,p,y*2.2)}}function P(z,q){let j=Ws(4,zi(p/y*.44));for(let ot=0;ot<j;ot++){let L=(ot+.12+q()*.68)*p/j,D=M+y*(q()*.196-.124+.091*Ze(L/y*.76)),K=y*(.127+q()*.114);z.save(),z.translate(L,D),z.scale(K,K),z.fillStyle="#223046",z.beginPath(),z.moveTo(-1,0),z.lineTo(-1,-.83),z.lineTo(-.05,-1.7),z.lineTo(1.42,-1.18),z.lineTo(1.9,-.91),z.lineTo(1.9,.06),z.closePath(),z.fill(),z.fillStyle="#7990a9",z.beginPath(),z.moveTo(-.08,-1.73),z.lineTo(.98,-1.67),z.lineTo(2.1,-.81),z.lineTo(.92,-.83),z.closePath(),z.fill(),o(z,-1.17,-.73,-.08,-1.66,.14,"#95afc9"),z.restore();let ft=.57+q()*.35;x.push([L+K*.4,D-K*.44,K*2.42,q()*pi,ft*.76,f]);let ut=3+Eh(q()*4);for(let xt=0;xt<ut;xt++){let G=L+K*(xt/ut*2.5-.89),R=D-K*(.31+.26*q());x.push([G,R,K*(.49+q()*.65),q()*pi,ft*(.52+q()*.48),u])}for(let xt=0;xt<3;xt++){let G=L+(q()-.5)*y*1.91,R=D-(.16+q()*.22)*y;x.push([G,R,y*(.038+q()*.093),q()*pi,.18+q()*.43,u])}}}function N(z,q,j,ot,L){z.save(),z.translate(q,j),z.scale(ot*(.82+L()*.27),-ot),z.lineCap="round",o(z,0,0,0,1,.014,"#102339");for(let D=0;D<14;D++){let K=D/14,ft=.052+.86*K;for(let ut of[-1,1]){let xt=ut*(.034+.205*(1-K)**.76)*(.72+L()*.36),G=.022+(1-K)*(.065+.045*L()),R=ft-G;z.fillStyle=D%3===0?"#132d46":"#11273d",z.beginPath(),z.moveTo(0,ft+.103),z.quadraticCurveTo(xt*.33,ft,xt,R),z.quadraticCurveTo(xt*.63,R-.014,0,ft-.038),z.fill();for(let it=0;it<6;it++){let nt=(it+L()*.58)/6,st=nt*xt,V=ft+.066-(G+.052)*nt,ct=st+xt*(.17+L()*.17);o(z,st,V,ct,V-.049,.021,"#234762"),o(z,st,V+.009,ct,V-.021,.015,it%2?"#507293":"#7291ac"),L()>.46&&o(z,st,V+.014,ct,V-.014,.008,"#a2c0d7")}}}z.restore()}function O(z,q,j,ot,L,D){z.save(),z.globalCompositeOperation="lighter",z.globalAlpha=L*.25,z.drawImage(f,q-ot*.27,j,ot*.54,ot);for(let K=0;K<44;K++){let ft=D()**1.5,ut=(D()-.5)*ot*(.051+.16*ft),xt=ot*(.004+.067*D()**3);z.globalAlpha=L*(1-ft)**2*(.19+.6*D()),o(z,q+ut-xt,j+ot*ft,q+ut+xt,j+ot*ft,.4+D()*.85,"#ffb968")}z.restore()}function B(z,q,j,ot,L,D,K){z.save();let ft=q===1?0:p;z.translate(ft,M+ot),z.scale(q,1);let ut=K()*pi,xt=nt=>L*(.073*h(6*nt,ut)+.135*Ze(nt*4.7+ut)+.154*(1-nt)),G=nt=>xt(nt)-L*(1-nt)**.65*(.36+.083*Ze(nt*9+ut)+.215*h(nt*6,ut)),R=(nt,st)=>{for(let V=0;V<=88;V++){let ct=V/88;z.lineTo(j*ct,nt(ct)+st)}};z.save(),z.globalAlpha=.29,z.beginPath(),R(xt,0),z.lineTo(0,L*.76),z.closePath(),z.fillStyle="#07162d",z.fill(),z.restore();let it=z.createLinearGradient(0,-L*.37,0,L*.43);it.addColorStop(0,"#55759b"),it.addColorStop(.48,"#8cabc8"),it.addColorStop(.78,"#365474"),it.addColorStop(1,"#122942"),z.beginPath(),R(G,0);for(let nt=88;nt>=0;nt--)z.lineTo(j*nt/88,xt(nt/88)+L*.064);z.closePath(),z.fillStyle=it,z.fill(),z.beginPath(),R(xt,L*.059),z.strokeStyle="#c3e4ff8a",z.lineWidth=.72,z.stroke();for(let nt=0;nt<D;nt++){let st=(.14+K()*.72+nt)/D*.76,V=j*st,ct=G(st)+.061*L,Y=jn(.23*_,L*(.62+1.4*K())*(1-.69*st));N(z,V,ct,Y,K),a(z,V,ct,Y*.19,Y*.024,"#1a375561")}if(D>1){let st=j*.795,V=G(.795)+L*.045;o(z,st,V,st,V-L*.16,Ws(1,L*.028),"#0e1e34"),z.globalAlpha=.51,z.drawImage(f,st-.36*L,V-.11*L,.72*L,.24*L),x.push([ft+q*st,M+ot+V-.16*L,L*.145,K()*pi,.97,u]),x.push([ft+q*st,M+ot+V-.16*L,L*.61,K()*pi,.68,f]),O(z,st,xt(.795)+L*.071,L*1.57,.95,K)}z.restore()}function W(){for(let z of[g,v])z&&(z.width=z.height=1);g=v=m=null}function F(z,q,j){W(),p=z,_=q,A=j,y=jn(p/8.3,_/10.8),w=_*(.49+.148*Bi((p/_-.44)*1.57)),C=_*(.58+.21*Bi((p/_-.35)*2.38)),M=_*.91;let ot=M+_*.938;b=jn(j,1.42,Math.sqrt(21e5/(p*ot)));let L=n(33017);x.length=0,g=e(zi(p*b),zi(ot*b),D=>{D.scale(b,b);let K=D.createLinearGradient(0,0,0,M);K.addColorStop(0,"#020718"),K.addColorStop(.34,"#07132c"),K.addColorStop(.68,"#112e50"),K.addColorStop(.91,"#29547a"),K.addColorStop(1,"#567699"),D.fillStyle=K,D.fillRect(0,0,p,_);for(let V=0;V<210;V++){let ct=L()*p,Y=M*(.72-.64*ct/p)+(L()+L()+L()-1.5)*y*1.81,mt=y*(.39+2.2*L());D.globalAlpha=.009+L()*.026,D.drawImage(d,ct-mt,Y-mt,2*mt,2*mt)}for(let V=0;V<jn(p*_/928,3200);V++){let ct=L()*p,Y=L()*M*.92,dt=.24+L()**6*.65;D.globalAlpha=(.25+L()*.58)*(1-.89*Bi(Y/M)),a(D,ct,Y,dt,dt,V%8===0?"#ffdaa0":"#dbedff")}D.globalAlpha=1;let ft=jn(.55,Ws(.27,24/y)),ut=M-4*y,xt=M+y,G=e(zi((p+6)*ft),zi((xt-ut)*ft),V=>{V.scale(ft,ft),V.translate(3,-ut),S(V,L),P(V,L)});D.save(),"filter"in D&&(D.filter="blur("+Ws(.8,y*.019*b)+"px)"),D.drawImage(G,-3,ut,p+6,xt-ut),D.restore(),G.width=G.height=1;let R=ot-M,it=D.createLinearGradient(0,M,0,M+R);it.addColorStop(0,"#3d6488"),it.addColorStop(.12,"#234365"),it.addColorStop(.32,"#102746"),it.addColorStop(.57,"#0d223e"),it.addColorStop(1,"#071833"),D.fillStyle=it,D.beginPath(),D.moveTo(-2,ot+2);for(let V=-2;V<p+8;V+=5)D.lineTo(V,M+y*(.09+.062*Nr(V/y*.76)+.045*Ze(V/y*1.8)));D.lineTo(p+8,ot+2),D.fill();for(let[V,,ct,,Y,mt]of x)mt===f&&O(D,V,M+.2*y,ct*3.73,Y*.68,L);for(let V=0;V<94;V++){let ct=L()*p,Y=M+.35*y+L()*R,mt=y*(.5+2.31*L()),dt=mt*(.047+.113*L());D.globalAlpha=.027+.074*L(),D.drawImage(d,ct-mt,Y-dt,mt*2,dt*2)}for(let V=0;V<jn(p*R/92,5200);V++){let ct=L()*p,Y=L()**1.44,mt=M+y*.17+Y*R;D.globalAlpha=(.023+.143*L())*(1-.54*Y);let dt=L()**5;o(D,ct,mt,ct+y*(.017+.38*dt),mt+.33,.32+L()*.58,V%4?"#98b9d6":"#c4dff1"),V%7===0&&a(D,ct,mt,.19+dt*.48,.19+dt*.48,"#f7fbff")}D.globalAlpha=1;let nt=jn(p*.258,y*4.18);for(let V=x.length-1;V>=0;V--){let[ct,Y,mt,,dt,gt]=x[V];ct>nt&&ct<p-nt*.8||(D.globalAlpha=dt*.89,D.globalCompositeOperation="lighter",D.drawImage(gt,ct-mt,Y-mt,mt*2,mt*2),x.splice(V,1))}D.globalAlpha=1,D.globalCompositeOperation="source-over",B(D,1,nt,y*.52,y*.87,8,L),B(D,-1,nt*.77,y*.91,y,6,L),B(D,1,nt*.56,y*1.95,y*1.27,3,L),B(D,-1,nt*.36,y*2.2,y*1.42,2,L),B(D,1,nt*.67,_*1.31-w,y*1.83,2,L),B(D,-1,nt*.89,_*1.36-w,y*2.36,3,L);let st=D.createLinearGradient(0,0,p,0);st.addColorStop(0,"#01061761"),st.addColorStop(.31,"#01061700"),st.addColorStop(.69,"#01061700"),st.addColorStop(1,"#01061761"),D.fillStyle=st,D.fillRect(0,0,p+1,ot+1)}),v=e(zi(i.width*2/3),zi(i.height*.214),()=>{}),m=v.getContext("2d")}function J(z,q,j,ot,L){t.setTransform(A,0,0,A,0,0);let D=w+(C-w)*j+(.107*_-w)*ot+(.77*_-w)*L,K=D-M;t.globalAlpha=q,t.drawImage(g,0,-K*b,p*b,_*b,0,0,p,_);let ft=jn(_*.52,6.18*y),ut=Ze(z*.063),xt=q*(1-Bi(ot*1.75));if(t.globalCompositeOperation="lighter",xt>.004){let G=D-3.05*y-ft;t.globalAlpha=xt*(.75+.083*Nr(z*.21)),t.drawImage(l,p*(-.21+.16*ut),G,1.4*p,ft),t.globalAlpha=xt*.34,t.drawImage(l,p*(-.59-.13*ut),G-.24*ft,1.95*p,ft*1.13)}for(let[G,R,it,nt,st,V]of x)R+K+it<0||R+K-it>_||r(V,G,R+K,it,st*q*(.89+.086*Ze(z*.94+nt)+.021*Ze(2.3*z-nt)));t.globalCompositeOperation="source-over";for(let G=0;G<2;G++){let R=Ws(p*.91,y*(G?8.7:13.3)),nt=(((G?-.013:.009)*z+.39*G)%1+1)%1,st=y*(G?1.62:2.49),V=D-st*(G?.49:.74)+y*.061*Ze(.21*z+G);t.globalAlpha=q*(G?.165:.211);for(let ct=-R*nt;ct<p;ct+=R)t.drawImage(c,ct,V,R+.31,st)}return t.globalAlpha=1,D}function k(z,q,j,ot,L){let D=L+4.47*j;if(q<.01||D>=i.height-2||D<=0)return;let K=jn(j*1.68,i.height-D,D*.78,v.height*1.5*.78),ft=Ws(0,ot-3.91*j),ut=jn(i.width,ot+3.91*j)-ft;if(K<1||ut<1)return;let xt=zi(ut*2/3),G=zi(K/.78*2/3);m.setTransform(1,0,0,-1,0,G),m.drawImage(i,ft,D-K/.78,ut,K/.78,0,0,xt,G),m.setTransform(1,0,0,1,0,0),m.globalCompositeOperation="destination-in";let R=m.createLinearGradient((ot-3.91*j-ft)*2/3,0,(ot+3.91*j-ft)*2/3,0);R.addColorStop(0,"#0000"),R.addColorStop(.19,"#000"),R.addColorStop(.81,"#000"),R.addColorStop(1,"#0000"),m.fillStyle=R,m.fillRect(0,0,xt,G),m.globalCompositeOperation="source-over",t.setTransform(1,0,0,1,0,0);let it=K/G;for(let nt=0;nt<G;nt++){let st=nt/G,V=st*(K/(j*1.68)),ct=Ze(nt*.413+z*1.16)+.69*Nr(nt*1.32-z)+.51*Ze(nt*1.87+z*.81),Y=ft+(.0028+.022*V)*j*ct;t.globalAlpha=q*.61*(1-Bi(V))*(1-.57*V)*(.91+.084*Ze(nt*3.31-z)),t.drawImage(v,0,nt,xt,1,Y,D+nt*it,ut,it+.23)}}let $=e(240,64,()=>{}),ht=$.getContext("2d");function lt(z,q,j,ot,L,D,K,ft){let ut=L+3.67*j;if(q<.015||ut>i.height||ut<0)return;ht.clearRect(0,0,240,64),ht.globalCompositeOperation="lighter",ht.globalAlpha=.62;for(let G=0;G<D.length;G+=5){let R=D[G];if(R.scatter<.16)continue;let it=3.4+R.spin*5;ht.drawImage(R.scatter<.75?K:ft,120+R.x*32-it/2,27-R.yy*9-it*.23,it,it*.46)}t.save(),t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="lighter";let xt=j*.029;for(let G=0;G<64;G++){let R=.029*Ze(G*.53-z)+.034*Nr(G*2+z*.61);t.globalAlpha=q*(.85-.57*G/64)*(.88+.12*Ze(G*1.34+z*2)),t.drawImage($,0,G,240,1,ot+(R-3.75)*j,ut+G*xt,7.5*j,xt+.38)}t.restore()}return{resize:F,draw:J,reflect:k,reflectHeart:lt,dispose:W}}var Xs=2*Math.PI,{sin:dd,cos:pd,min:hb,max:fb}=Math,Po=i=>4.28-.972*i,qs=i=>(4.28-i)/.972;function Bl(i,t){let e=Vs(i);return{angle:i.a*Xs/360,r:He(e,t)+fs(i),y:Po(e),size:Ir(i)}}function md(i,t,e){if(!e)return{x:0,y:0,visible:!1};let n=Bl(i,t),s=n.angle+e.angle,r=n.r*pd(s),o=e.cx+e.scale*n.r*dd(s)*(1+.019*r),a=e.cy+e.scale*(n.y+r*e.pitch),c=e.ready&&r>=0&&o>=0&&o<=e.w&&a>=0&&a<=e.h;return{x:o,y:a,visible:c}}function gd(i,t,e,n,s){if(!s?.ready||!Number.isFinite(i+t)||i<0||t<0||i>s.w||t>s.h)return null;let r=(i-s.cx)/s.scale,o=(t-s.cy)/s.scale,a=fs({size:e}),c=h=>{let u=qs(o-s.pitch*h),f=He(u,n)+a;return h*h+(r/(1+.019*h))**2-f*f},l=4;for(let h=1;h<=64;h++){let u=4-h/16;if(c(u)>0){l=u;continue}for(let v=0;v<14;v++){let m=(l+u)*.5;c(m)>0?l=m:u=m}let f=(l+u)*.5,d=qs(o-s.pitch*f);if(d<1.3399||d>7.6001)return null;let g=Math.atan2(r/(1+.019*f),f)-s.angle;return{y:Math.round((d-1.34)*1e3/6.26),a:(Math.round(g*360/Xs)%360+360)%360}}return null}var kl={classic:[["#021118","#032328","#0b3836","#166156","#47806a"],["#041a21","#083732","#0e5143","#267365","#75a69a"],["#09212c","#14423a","#276247","#618348","#ecad4d"]],alpine:[["#031927","#062432","#0b3643","#145565","#427777"],["#032332","#093743","#125660","#1f837a","#81c6aa"],["#0c2d3d","#10444f","#267069","#52a688","#b2e0c7"]],frost:[["#071931","#152d42","#2d4861","#51778d","#aec6d4"],["#113747","#295067","#55829d","#9bc2d1","#e6faff"],["#294564","#4a7292","#7ca2bc","#bbdbea","#ffffff"]],rose:[["#321331","#581f44","#813058","#a85570","#e5919f"],["#5c1d49","#8f375a","#cf5e82","#ff9caf","#ffcfcc"],["#682149","#a63e64","#e37989","#ffb5b5","#fff1da"]]},Vl={red:["#fff3cb","#ffa597","#da251b","#950413","#400313","#cb1f14"],gold:["#fffffc","#fff3bb","#e69e31","#b56514","#522508","#f0a533"],white:["#ffffff","#fffbeb","#d9cab4","#96877f","#473331","#eac395"],blue:["#ffffff","#c4f7ff","#46b6f7","#226eb7","#082947","#98ecff"],pink:["#ffffff","#ffeaf7","#ed79bc","#bb246d","#440f41","#ffadd7"],teal:["#ffffff","#b7fff4","#20d2bc","#087570","#032e3d","#25ecd4"]};function zn(i,t=0){return"#"+i.map(e=>{let n=t<0?e*(1+t):e+(1-e)*t;return Math.round(255*n).toString(16).padStart(2,"0")}).join("")}function Fr(i){let t=[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255);return[zn(t,.94),zn(t,.61),i,zn(t,-.31),zn(t,-.72),zn(t,.26)]}function vd(i,t,e){let n={};function s(r,o,a){n[r]||(n[r]=i(128,128,()=>{}));let c=n[r].getContext("2d");c.clearRect(0,0,128,128),c.save(),t(c,o,a),c.restore()}return(r,o,a)=>{if(n.hex!==r){let c=Vu(r),l=zn(c,.65),h=zn(c,.95),u=zn(c,.34),f=zn(c,.15),d=zn(c),g=zn(c,-.14),v=1-.15*Math.min(...c),m=p=>Math.round(v*p*255).toString(16).padStart(2,"0");s("bulb",[[0,h],[.1,l],[.22,f+m(.83)],[.48,d+m(.42)],[1,g+"00"]]),s("point",[[0,h],[.24,l],[.5,d+m(.76)],[1,g+"00"]]),s("ruby",[[0,h],[.21,u],[.34,f+m(.9)],[.55,d+m(.47)],[1,g+"00"]]),s("halo",[[0,u+m(.64)],[.36,d+m(.34)],[1,g+"00"]]),s("shine",[[0,h],[.21,l+m(.68)],[.58,d+m(.17)],[1,g+"00"]],h),n.hex=r,n.color=d,n.ice=c.map(p=>Math.round(255*(.15+.85*p))),n.trail=[l,f,d+"42",g+"00"],n.facets=[.81,-.16,.42,-.48,.23,-.27,.93,-.05,.62,-.19].map(p=>zn(c,p)),n.rgb=n.facets.map(p=>[1,3,5].map(_=>parseInt(p.slice(_,_+2),16))),n.wave={themes:[n,n,n],light:[f,u,d],frost:[l,h,zn(c,.79)],glowTint:[d,g,f]}}return o!=="star"&&(n[o]=e(o,n.color,"crown")),a==="pearls"&&(n.accent=n.pearl=e("ball",n.color,"pearl")),n}}function xd(i,t,e,n,s,r){let o=new Map,a=new Map;function c(l,h,u){l.translate(96,96),l.scale(1.5,1.5),l.lineJoin=l.lineCap="round";let[f,d,g,v,m,p]=u,_=l.createLinearGradient(-58,-30,48,30);[v,g,d,g,v,m,p].forEach((b,w)=>_.addColorStop(w/6,b));let A=l.createLinearGradient(-43,0,48,0);["#793010","#e69522","#fff8c7","#cc781a","#ffe47d","#a05316"].forEach((b,w)=>A.addColorStop(w/5,b));let M=(b,w,C=1.8)=>{l.fillStyle=b,l.fill(),w&&(l.strokeStyle=w,l.lineWidth=C,l.stroke())},y=(b,w)=>{l.strokeStyle=b,l.lineWidth=w,l.stroke()};if(h==="star"||h==="crystal"){let b=h==="star",w=b?Array.from({length:10},(x,S)=>{let P=S%2?27:62;return[P*dd(S*Xs/10),-P*pd(S*Xs/10)]}):[[0,-61],[33,-25],[30,14],[0,61],[-30,14],[-33,-25]],C=b?[-3,-6]:[2,-13];for(let x=0;x<w.length;x++){let S=w[x],P=w[(x+1)%w.length];n(l,[f,v,d,m,p,v,g,m,d,g][x],[...C,...S,...P]),t(l,...S,...P,2.1,f),b||(t(l,...C,...P,1.1,d),n(l,x%2?d:g,[...S,...P,(S[0]+P[0])/3,(S[1]+P[1])/3]))}t(l,C[0],C[1],...w[0],2.1,f)}else if(h==="snow"){for(let b=0;b<6;b++){l.rotate(Xs/6);for(let[w,C]of[[m,8.6],[_,6.9],[d,2.7]]){t(l,0,0,0,-56,C,w);for(let x of[1,-1])t(l,0,-17,x*14,-29,C,w),t(l,0,-33,x*14,-45,C,w)}n(l,f,[-4,-54,0,-62,4,-54,0,-48]),t(l,-1,-9,-1,-51,1.4,f)}e(l,0,0,13,13,_),e(l,-2,-2,6,6,f)}else if(h==="bell")e(l,0,45,13,13,A),l.beginPath(),l.arc(0,-49,9,0,Xs),y("#fff4b7",5.5),l.beginPath(),l.moveTo(0,-45),l.bezierCurveTo(47,-45,22,3,56,36),l.lineTo(56,38),l.lineTo(-56,38),l.bezierCurveTo(-22,3,-47,-45,0,-45),M(_,d),e(l,0,37,56,9,m),l.beginPath(),l.ellipse(0,36,56,8,0,0,Xs),y(A,5),l.beginPath(),l.moveTo(-40,18),l.quadraticCurveTo(0,12,40,18),y(A,5),l.beginPath(),l.moveTo(-11,-33),l.quadraticCurveTo(-24,-28,-27,8),y(f,5);else if(h==="bow"){for(let b=0;b<2;b++)l.scale(-1,1),n(l,_,[0,0,22,-2,49,42,29,37,18,56]),l.beginPath(),l.moveTo(0,0),l.bezierCurveTo(52,-68,60,-36,56,11),l.bezierCurveTo(54,34,17,4,0,0),M(_,d,2.7),l.beginPath(),l.moveTo(6,0),l.quadraticCurveTo(55,-11,55,10),l.quadraticCurveTo(49,24,6,0),M(m,g),l.beginPath(),l.moveTo(16,-9),l.quadraticCurveTo(32,-31,45,-31),y(d,3.6);e(l,0,1,13,15,A),e(l,-2,-3,7,8,p),e(l,-4,-6,3,3,f)}else if(h==="candy")l.rotate(.37),l.beginPath(),l.moveTo(-17,54),l.lineTo(-17,-29),l.bezierCurveTo(-17,-65,34,-64,34,-25),y(m,23),y("#fffbea",20),l.setLineDash([12,13]),y(g,20),l.setLineDash([]),l.translate(-4,-1),l.beginPath(),l.moveTo(-17,50),l.lineTo(-17,-29),l.bezierCurveTo(-17,-67,36,-64,36,-25),y("#ffffffc7",4);else if(h==="heart"){let b=l.createRadialGradient(-26,-29,0,-2,-2,58);[f,d,g,v,m,p].forEach((w,C)=>b.addColorStop([0,.14,.44,.73,.9,1][C],w)),l.beginPath(),l.moveTo(0,57),l.bezierCurveTo(-112,-17,-37,-80,0,-32),l.bezierCurveTo(37,-80,112,-17,0,57),M(b,d,3.2),l.beginPath(),l.moveTo(-47,-16),l.quadraticCurveTo(-46,-38,-25,-39),y(f,5),l.beginPath(),l.moveTo(15,33),l.quadraticCurveTo(50,6,49,-7),y(d,2)}}return(l,h,u)=>{if(h[0]==="#"){a.has(u)||a.set(u,{image:i(192,192,()=>{})});let d=a.get(u);if(d.kind!==l||d.color!==h){let g=d.image.getContext("2d");g.clearRect(0,0,192,192),g.save(),l==="ball"?(g.scale(192/128,192/148),r(g,Fr(h))):c(g,l,Fr(h)),g.restore(),d.kind=l,d.color=h}return d.image}if(l==="ball")return s[h];let f=l+"."+h;return o.has(f)||o.set(f,i(192,192,d=>c(d,l,Vl[h]))),o.get(f)}}function Rh(i,t=us){let e=i.getContext("2d",{alpha:!1}),n=Math.PI*2,{sin:s,cos:r,abs:o,sqrt:a,floor:c,max:l,min:h}=Math,u=at=>l(0,h(1,at));function f(at){let At=u(at);return At*At*(3-2*At)}function d(at){return()=>((at=Math.imul(at,1664525)+1013904223|0)>>>0)/4294967296}let g=d(618340),v=(at,At,Lt)=>{let It=typeof OffscreenCanvas<"u"?new OffscreenCanvas(at,At):i.cloneNode(!1);return It.width=at,It.height=At,Lt(It.getContext("2d")),It},m=(at,At)=>(At.forEach((Lt,It)=>at.addColorStop(It/(At.length-1),Lt)),at);function p(at,At,Lt,It,St,kt,Ot){at.strokeStyle=Ot,at.lineWidth=kt,at.beginPath(),at.moveTo(At,Lt),at.lineTo(It,St),at.stroke()}function _(at,At,Lt){at.fillStyle=At,at.beginPath(),at.moveTo(Lt[0],Lt[1]);for(let It=2;It<Lt.length;It+=2)at.lineTo(Lt[It],Lt[It+1]);at.closePath(),at.fill()}function A(at,At,Lt,It,St,kt){at.fillStyle=kt,at.beginPath(),at.ellipse(At,Lt,It,St,0,0,n),at.fill()}function M(at,At,Lt){let It=at.createRadialGradient(64,64,0,64,64,64);if(At.forEach(([St,kt])=>It.addColorStop(St,kt)),at.fillStyle=It,at.fillRect(0,0,128,128),Lt){at.translate(64,64);for(let St=0;St<4;St++)_(at,Lt===!0?"#fff7ce":Lt,[0,-64,3,-7,10,0,-10,0,-3,-7]),at.rotate(n/4)}}function y(at,At){return v(128,128,Lt=>M(Lt,at,At))}let b=y([[0,"#fffffd"],[.085,"#fffccd"],[.12,"#ffe1a0"],[.2,"#ffb434af"],[.45,"#ff8b325b"],[1,"#f9571100"]]),w=y([[0,"#fff6d5"],[.23,"#ff9880"],[.33,"#ff4d38e6"],[.5,"#ff261079"],[1,"#ed021000"]]),C=y([[0,"#fff"],[.26,"#fffddb"],[.44,"#ffdb80cf"],[.63,"#ffb53642"],[1,"#ffa52900"]]),x=y([[0,"#fff"],[.18,"#fff7c89e"],[.54,"#ffc1422a"],[1,"#ffa31a00"]],!0),S=y([[0,"#fff"],[.3,"#f8fbff"],[.6,"#f1faff7d"],[1,"#badfff00"]]),P=y([[0,"#ffecc8a8"],[.21,"#ffb84676"],[.48,"#ffad3539"],[.8,"#fda32b0f"],[1,"#f7973100"]]),N=y([[0,"#03091be3"],[.52,"#01081d96"],[.8,"#08132940"],[1,"#09102500"]]),O=[{bulb:b,point:C,halo:P,shine:x,metal:"gold"},{bulb:y([[0,"#fff"],[.1,"#dbffff"],[.22,"#9eeaffcb"],[.51,"#51aaff6f"],[1,"#547eff00"]]),point:y([[0,"#fff"],[.26,"#e7ffff"],[.52,"#75e3ffb5"],[1,"#369bff00"]]),halo:y([[0,"#bbffffab"],[.4,"#8ac2ff59"],[1,"#3562f700"]]),shine:y([[0,"#fff"],[.24,"#ceffffa6"],[1,"#94e0ff00"]],!0),metal:"blue"},{bulb:y([[0,"#fff"],[.1,"#ffe2f6"],[.22,"#ffadcfcd"],[.51,"#ff638661"],[1,"#d931aa00"]]),point:y([[0,"#fff"],[.26,"#fff3ff"],[.52,"#ffbbf8b6"],[1,"#ff74ae00"]]),halo:y([[0,"#ffdce5bb"],[.4,"#ff7eb759"],[1,"#b317a900"]]),shine:y([[0,"#fff"],[.24,"#ffd5ffa6"],[1,"#ff71ce00"]],!0),metal:"pink"}],B=fd(e,{stamp:F,lamp:b,glint:x,dust:C,aura:P,flake:S,random:d,bloom:y}),W=hd(e,O,F,d);function F(at,At,Lt,It,St=1){It<=0||St<.01||(e.globalAlpha=u(St),e.drawImage(at,At-It,Lt-It,It*2,It*2))}function J(at){let At=d(618340);return Array.from({length:18},(Lt,It)=>v(176,120,St=>{let kt=kl[at][c(It/6)],Ot=At()*24-12;St.translate(10,60),St.lineCap="round",p(St,0,0,137,Ot,4,kt[1]);for(let E=0;E<21;E++){let U=E/21,X=E%2?1:-1,rt=U*126,et=U*Ot+X*3,_t=28+At()*19-U*17,wt=(1-U*.73)*(25+At()*19)*X;p(St,rt,et,rt+_t,et+wt,3,kt[1]);for(let Mt=0;Mt<38;Mt++){let Ft=At(),Wt=At()*2-1,Qt=rt+Ft*_t,$t=et+Ft*wt,le=At()*.33+.25,se=Qt+(_t+wt*Wt)*le,De=$t+(wt-_t*Wt)*le,Pe=kt[h(4,c(At()*2.8+Ft*1.48+(X<0?.15:0)))];_(St,Pe,[Qt-1,$t-1.5,Qt+1,$t+1.5,se,De])}}let tt=at==="frost",Pt=at==="rose";if(tt||Pt||It%3===2){let E=tt?164:Pt?76:126;for(let U=0;U<E;U++){let X=At(),rt=18+124*X,et=Ot*X-(1-X*.7)*(13+At()*22);St.globalAlpha=.35+At()*.52;let _t=Pt?At()>.23?"#ffbed1":"#fff3d6":At()>(tt?.66:.25)?"#9db9c9":"#f4f5ee";A(St,rt,et,1.1+At()*5,1+At()*2.8,_t)}}}))}function k(at,At,Lt=d(51483)){at.fillStyle="#c38d41",at.fillRect(50,13,28,15);for(let St=0;St<6;St++)p(at,53+St*4,14,53+St*4,25,1.8,"#ffe49c");at.beginPath(),at.arc(64,10,7,0,n),at.strokeStyle="#e2bd6f",at.lineWidth=2,at.stroke();let It=at.createRadialGradient(40,46,2,65,85,61);[0,.09,.36,.67,.88,1].forEach((St,kt)=>It.addColorStop(St,At[kt])),A(at,64,85,61,61,It),at.save(),at.translate(43,47),at.rotate(-.55),A(at,0,0,17,6,"#fffcedc9"),at.restore();for(let St=0;St<12;St++){let kt=Lt()*104-52;A(at,64+kt,72+Lt()*23+(kt/40)**2*6,1+Lt()*2,1+Lt()*2,"#ffdc8ab8")}at.strokeStyle="#ffecab9e",at.lineWidth=2.7,at.beginPath(),at.arc(64,85,57,.08,1.68),at.stroke()}let $={};for(let[at,At]of Object.entries(Vl))$[at]=v(128,148,Lt=>k(Lt,At,g));let ht=xd(v,p,A,_,$,k),lt=vd(v,M,ht),z=[["#c72c24","#7a0c19","#420e1b"],["#f4dfb6","#caa076","#87542f"],["#166959","#133f36","#062c2b"]].map(([at,At,Lt])=>v(164,162,It=>{_(It,m(It.createLinearGradient(0,70,44,151),[at,At]),[8,52,107,59,107,157,8,143]),_(It,Lt,[107,59,156,48,156,132,107,157]);for(let kt=0;kt<80;kt++)A(It,12+g()*90,73+g()*69,1,1,"#faea9591");_(It,at,[4,42,65,29,160,41,108,59]),_(It,At,[4,42,108,59,108,76,4,60]),_(It,Lt,[108,59,160,41,160,56,108,76]);let St=m(It.createLinearGradient(45,0,68,0),["#9a4c14","#ffeaa2","#c38322","#fff598"]);_(It,St,[45,49,93,34,114,36,68,53,68,152,45,149]),_(It,"#d69231",[34,36,47,33,144,46,144,138,129,146,129,51]),It.translate(83,43),It.lineWidth=8;for(let kt of[1,-1])It.beginPath(),It.moveTo(0,0),It.bezierCurveTo(kt*58,-84,kt*76,6,0,0),It.strokeStyle=m(It.createLinearGradient(0,-38,0,4),["#fffbbb","#c7721f","#fff3a6","#975118"]),It.stroke();A(It,0,-3,10,8,"#ffd771")})),q,j,ot,L,D,K,ft,ut,xt=ud(i,e,{make:v,random:d,bloom:y,stamp:F,line:p,oval:A}),G=[],R=Array.from({length:17},()=>[]),it,nt,st=0,V,ct,Y=[],mt,dt,gt,I=at=>(it()*2-1)*at;function T(at){it=d(at),nt=d(169443^at)}function H(at,At,Lt,It,St,kt,Ot=u((It+3.67)/7)){let tt=nt()*n,Pt=3.02*(nt()<.55?.92+.12*nt():a(nt())),E=s(tt)**3*Pt+.1*(nt()-.5),U=-(13*r(tt)-5*r(tt*2)-2*r(tt*3)-r(tt*4))*Pt/16-.91,X={kind:at,angle:At,r:Lt,y:It,size:St,index:kt,layer:Ot,spin:it(),pulse:it()*n,fly:it()*4.5+1,lift:it()*7-3.5,depth:0,x:0,yy:0,side:0,stretch:1,hx:E,hy:U,hz:(nt()-.5)*.86,scatter:nt()};return G.push(X),X}function pt(at,At){G.length=0;for(let St of R)St.length=0;kl[at]&&dt!==at&&(mt=J(at),dt=at);let Lt=at==="ribbon",It=at==="starlight";T(783911);for(let St=0;St<=16;St++){let kt=St/16,Ot=7+c(kt*22),tt=-3.15+kt*6.42,Pt=qs(tt),E=at==="classic"?.39+kt*2.53:He(Pt,at);for(let U=0;U<Ot;U++){let X=U*n/Ot+St*2.381+I(.07),rt=E*(1+I(.07)),et=tt+I(.13);if(Lt||It){let _t=Lt?4:13;for(let wt=0;wt<_t;wt++){let Mt=et+I(.28),Ft=He(qs(Mt),at),Wt=it()<.81?.87+.16*it():a(it()),Qt=It&&wt%3===0?n*(3.81*(1-kt)+wt%5/5)+I(.21):X+I(.39),$t=H("spark",Qt,Ft*Wt,Mt,.017+.066*it()**2,wt,kt);R[St].push($t)}}else{let _t=3+c(kt*3);for(let wt=0;wt<_t;wt++){let Mt=(wt+1)/_t;R[St].push(H("spray",X+I(.08),rt*Mt,et+(Mt-1)*(.58+kt*.44),(.58+.46*kt)*(1+I(.13)),c(it()*6),kt)),Mt>.5&&R[St].push(H("spray",X+.144,rt*Mt*.94,et+(Mt-1)*(.58+kt*.46)-.16,(.42+.41*kt)*(1+I(.11)),c(it()*6),kt))}}it()<.69&&H("bulb",X,rt+.1,et-.095,.21+it()*.11,U,kt)}}if(Lt)for(let St=0;St<3;St++){let kt,Ot=St===2?188:306;for(let tt=0;tt<=Ot;tt++){let Pt=tt/Ot,E=n*((1-Pt)*(St===2?-4.6:6.1)+(St===1?.5:0)),U=8.15-7.04*Pt,X=He(U,at),rt=Po(U+.052*s(3*E)*Pt),et=.49*s(E*2.5+3*(1-Pt))+.28,_t=(St===2?.068:.254)*h(1,X*1.65+.08)*r(et),wt=H("band",E,X*(St===2?.79:.96)+.052*h(1,X*2),rt,_t,St,Pt);kt&&(kt.next=wt),kt=wt}}if(At!=="none"){let St=At==="pearls",kt=St?434:1430;for(let Ot=0;Ot<kt;Ot++){let tt=(Ot/kt)**.72,Pt=(St?4.57:5.84)*n*tt+(St?.64:0),E=-3.67+tt*7+(St?.142:.083)*s(Pt*(St?5:3.88)),U=at==="classic"?.32+tt*2.97:He(qs(E),at)+.25;St?(H("pearl",Pt,U,E,(.04+.036*tt)*(Ot%7===0?1.37:1),Ot),Ot%7===0&&H("bulb",Pt,U+.025,E,.18,Ot)):(H("light",Pt,U+I(.052),E+I(.068),it()*.044+.011,Ot),Ot%6===0&&H("bulb",Pt,U,E,.139+it()*.107,Ot),Ot%4===0&&H("light",Pt,U+.22+it()*.52,E+I(.39),.015+it()*.043,Ot))}}T(74023);for(let St=0;St<16;St++){let kt=.46+it()*.43;H("gift",St*n/16+it()*.11,2.37+St%2*.38+I(.21),4.25-kt*.49,kt,St%3)}}let yt=[],vt=!1;function Ut(at,At){let Lt=yt[at];if(!Lt||!At)return;let It=Bl(At,t.model);Lt.angle=It.angle,Lt.r=It.r,Lt.y=It.y,Lt.size=It.size,Lt.layer=u((It.y+3.67)/7),vt=!0}function Tt(at,At,Lt){at.image=ht(At.kind,At.color,Lt),at.ball=At.kind==="ball"}function Vt(at){let At=t;t=Nl(at);let{model:Lt,garland:It,density:St,seed:kt,palette:Ot}=t,tt=Lt+"/"+It;tt!==ct&&(pt(Lt,It),st=G.length,ct=tt);let Pt=[tt,St,kt,Ot,...t.ornaments].join("/");if(!vt&&Pt===V&&t.pins.length===yt.length&&t.pins.every((U,X)=>{let rt=At.pins[X];return U.a===rt.a&&U.y===rt.y&&U.size===rt.size})){t.pins.forEach((U,X)=>{let rt=At.pins[X];(U.kind!==rt.kind||U.color!==rt.color)&&Tt(yt[X],U,X)});return}if(vt=!1,G.length=st,Pt!==V){Y.length=0,T(88001^kt);for(let U of Ll({...t,pins:[]},X=>He(X,Lt))){let X=H("ornament",U.a,U.radius,Po(U.y),U.size,U.id);X.image=ht(U.kind,U.color),X.ball=U.kind==="ball",Y.push([U,X])}V=Pt,G.length=st}let E=t.pins.map(U=>{let X=Bl(U,Lt);return{pin:U,a:X.angle,radius:X.r,y:Vs(U),size:X.size}});for(let[U,X]of Y)E.some(rt=>Ro(U,rt))||G.push(X);T(26277),yt.length=0;for(let{pin:U,a:X,radius:rt,y:et,size:_t}of E){let wt=H("ornament",X,rt,Po(et),_t,0);Tt(wt,U,yt.length),yt.push(wt),wt.manual=!0}}Vt(t);let qt=at=>md(at,t.model,gt),Et=(at,At,Lt=2)=>gd(at,At,Lt,t.model,gt);function zt(at,At,Lt=1,It=at*.5,St=At*.5,kt=h(at/7.6,At/10.8)){if(!at||!At)return;let Ot=q!==at||j!==At||K!==h(Lt,2,a(35e5/at/At));if(q=at,j=At,L=It,D=St,ot=kt,!Ot)return;K=h(Lt,2,a(35e5/at/At)),i.width=Math.round(at*K),i.height=Math.round(At*K),xt.resize(q,j,K);let tt=d(4471);ut=Array.from({length:h(85,c(at*At/12e3)+10)},()=>[tt()*at,tt()*At*.7,tt()*3+1,tt()*n]),ft=Array.from({length:2*h(340,c(at*At/5200)+78)},()=>{let Pt=tt()**2.6;return[tt()*at,tt()*At,Pt,.7+Pt*5,tt()*n]})}let Yt=[["#fff6b5","#db8325","#ffe383","#b85115","#ffd76b","#da7019","#fff8cf","#ee8e15","#fff0b4","#e49528"],["#c6f9ff","#3879c2","#8bdbff","#2853a7","#6dc3ff","#2376de","#d1ffff","#4093ea","#ccfdff","#5da8eb"],["#fff1f8","#ca467a","#ffbfe6","#ac3f76","#ffabd4","#e0579c","#ffe7f9","#e672b8","#ffe1f4","#da6794"]],Bt={},Dt=Oi,re=.526;function Q(at,At,Lt){let It=Dt;if(F(Lt.halo,0,It,1.67+At*.6,.58+.08*s(at*2)),t.topper!=="star"){let Ot=t.topper==="snow",tt=Ot?.584:.6+.012*s(at*2.1);e.save(),e.translate(0,It),e.rotate(Ot?.16*s(at*.48):.036*s(at*.71)),F(Lt[t.topper],0,0,tt),F(Lt.shine,-.25,-.27,.17+.05*s(at*2.4),.78),Ot&&F(Lt.shine,.36,.218,.134,.72),e.restore();return}let St=Lt.facets,kt=[];for(let Ot=0;Ot<10;Ot++){let tt=Ot*n/10+.045*s(at*.71),Pt=Ot%2?.232:re;kt.push([Pt*s(tt)*(.968+.032*r(at)),It-Pt*r(tt)])}e.globalAlpha=1;for(let Ot=0;Ot<10;Ot++){let tt=kt[Ot],Pt=kt[(Ot+1)%10];_(e,St[Ot],[.055*s(at*.8),It+.029*r(at*.77),...tt,...Pt]),p(e,...tt,...Pt,.014,St[6])}F(Lt.bulb,0,It,.82,.31+.14*s(at*3)),F(Lt.shine,kt[2][0]*.84,kt[2][1],.16+.08*s(at*2.4),.7)}let Ct={},Nt=["bulb","point","halo","shine","snow","heart","ruby","pearl","accent"],Gt=O.map((at,At)=>({...at,facets:Yt[At],ruby:w,pearl:$.white,accent:$.gold,ice:[[255,189,88],[101,227,255],[255,129,210]][At],snow:ht("snow",At?at.metal:"white"),heart:ht("heart",At?at.metal:"red")})),Rt=(at,At="#ffc659")=>v(16,128,Lt=>{let[It,St,kt,Ot,tt]=at,Pt=Lt.createLinearGradient(0,0,0,128);[It,At,tt,kt,St,Ot,tt,At,It].forEach((E,U)=>Pt.addColorStop([0,.038,.069,.23,.38,.66,.87,.961,1][U],E)),Lt.fillStyle=Pt,Lt.fillRect(0,0,16,128);for(let E=3;E<124;E+=5)p(Lt,0,E,16,E,.75,"#fffbd53a")}),bt=["red","gold"].map(at=>Rt(Vl[at])),Zt,oe;for(let at of Nt){let At=Gt[0][at];Ct[at]=v(At.width,At.height,()=>{})}let we=Yt.map(at=>at.map(At=>[1,3,5].map(Lt=>parseInt(At.slice(Lt,Lt+2),16)))),xe=-1,We=-1,sn=-1,En,bn,Kn;function Vi(at,At,Lt,It){if(It>.997)return Lt;if(at+At>1-It){let Ot=(1-It)/(at+At);at*=Ot,At*=Ot}let St=[u(1-at-At-It),at,At,It],kt=St.findIndex(Ot=>Ot>.997);if(kt>=0)return Gt[kt];if(o(at-xe)+o(At-We)+o(It-sn)<.005&&Lt?.hex===En&&bn===t.topper&&Kn===t.garland)return Ct;xe=at,We=At,sn=It,En=Lt?.hex,bn=t.topper,Kn=t.garland;for(let Ot of Nt){if((Ot==="heart"||Ot==="snow")&&Ot!==t.topper||(Ot==="pearl"||Ot==="accent")&&t.garland!=="pearls")continue;let tt=Ct[Ot],Pt=tt.getContext("2d");Pt.clearRect(0,0,tt.width,tt.height),Pt.globalCompositeOperation="lighter";for(let E=0;E<4;E++){if(!St[E])continue;let U=E===3?Lt[Ot]:Gt[E][Ot];Pt.globalAlpha=St[E],Pt.drawImage(U,0,0,tt.width,tt.height)}}return Ct.ice=Gt[0].ice.map((Ot,tt)=>Math.round(Ot*St[0]+Gt[1].ice[tt]*at+Gt[2].ice[tt]*At+(Lt?.ice[tt]??0)*It)),Ct.facets=we[0].map((Ot,tt)=>"rgb("+Ot.map((E,U)=>Math.round(E*St[0]+we[1][tt][U]*at+we[2][tt][U]*At+(Lt?.rgb[tt][U]??0)*It)).join(",")+")"),Ct}function Ys(at,At,Lt,It){if(At<.001)return;let St=Lt.ice.join(",");e.save(),e.globalCompositeOperation="lighter";for(let[kt,Ot]of[3.73,5.16,6.59].entries()){let tt=Fi,Pt=.25*s(at*.44+2.31*kt),E=r(at*.31+kt*1.77),U=e.createLinearGradient(-Ot,0,Ot,0);U.addColorStop(0,"rgba("+St+",.28)"),U.addColorStop(.41+.34*E,"rgba("+St+",.93)"),U.addColorStop(.87,"rgba("+St+",.14)"),U.addColorStop(1,"rgba("+St+",.49)"),e.beginPath(),e.ellipse(0,tt,Ot,Ot*.12,0,0,n),e.strokeStyle=U,e.globalAlpha=At*.09,e.lineWidth=.074,e.stroke(),e.globalAlpha=At*(.71-.12*kt),e.lineWidth=l(.87/It,.012),e.stroke();let X=at*(kt===1?-.38:.3)+2.44*kt;F(Lt.shine,Ot*r(X),tt+Ot*.12*s(X),.15+Pt*.09,At*.81);for(let rt=0;rt<96;rt++){let et=rt*2.39996+kt,_t=Ot+.099*r(rt*7.22+.33*kt),wt=.5+.5*s(et*53+at*(2+rt%3));F(Lt.point,_t*r(et),tt+_t*.12*s(et),.016+.012*wt,At*.55*wt)}}e.restore()}let vn=Array.from({length:248},()=>[]);function Qn(at,At,Lt=0,It=0,St){if(!q||(St&&({cx:L,cy:D,scale:ot}=St),!(ot>0&&Number.isFinite(ot))))return;let kt=St?.blue??+(St?.palette===1),Ot=St?.pink??+(St?.palette===2),tt=St?.customColor===void 0?t.lightColor:Ul(St.customColor),Pt=tt?u(St?.customWeight??1):0,E=Pt>0?lt(tt,t.topper,t.garland):null;if(E&&t.model==="ribbon"&&oe!==tt){oe=tt;let Xt=Fr(E.color);Zt=[Rt(Fr(Xt[3]),Xt[1]),Rt(Fr(Xt[5]),Xt[1])]}let U=Vi(kt,Ot,E,Pt);W.setColor(E?.wave);let X=St?.sec??11,rt;if(X<10.02){if(gt=null,rt=B.before(at,St,q,j,K,E),!rt)return;({cx:L,cy:D,scale:ot}=rt)}let et=(St?.weights?.[3]||0)*(3.985-Math.min(1.43,.166*j/ot)-Math.max(0,It)*3.36),_t=u(Lt),wt=1-_t,Mt=ot*K,Ft=L*K,Wt=D*K+Mt*et;Bt.x=L,Bt.y=(Wt+Dt*Mt)/K,Bt.r=re*ot;let Qt=_t*u(St?.shape||0),$t=1+.042*(.5+.5*s(at*4.5))**4,le=.25*s(at*.8),se=r(le)*$t,De=s(le)*$t,[Pe,Ie,ee,Oe]=St?.weights||[1,0,0,0],ye=xt.draw(at,rt?.blend??1,Ie,ee,Oe),xn=f((X-3.86)/1.6)*(1-f(ee*1.75));for(let[Xt,jt,Le,Ae]of ut)jt>j*.15&&jt<ye+Le&&F(U.shine,Xt,ye-jt,Le*1.84,(.36+.32*s(Ae+at))*xn);e.setTransform(Mt,0,0,Mt,Ft,Wt);let Wn=f((X-7.79)/1.21);e.globalAlpha=Wn,e.drawImage(U.halo,-4.6,3.23,9.2,2.35),e.globalAlpha=wt*Wn,e.drawImage(N,-3.58,3.77,7.16,.86),kl[t.model]&&p(e,0,2.06,0,4.21,.32,"#311f1a");for(let Xt of vn)Xt.length=0;let Xe=Ie*.53-ee*.71-Oe*.255+(rt?.orbit||0),Gi=.078+.053*It-.325*Ie+.46*ee;if(gt={cx:L,cy:Wt/K,scale:ot,pitch:Gi,angle:At+Xe,w:q,h:j,ready:!rt&&_t<.02},Wt+(Fi-2.8)*Mt<i.height){let Xt=f((X-9.22)/.8);W.ice(X,at,Mt,wt*Pe*(1-Xt)),Ys(at,(1-.36*_t)*Pe*Xt,U,Mt)}if(W.trails(X,Mt,At+Xe,!0),W.needles(X,Mt,At+Xe,R),X>5.48)for(let Xt of G){let jt=1;if(rt&&X<9.22){if(Xt.kind==="gift")jt=f((X-8.21-Xt.scatter*.48)/.49);else if(Xt.kind==="ornament"){let Ue=l(5.78+2.01*Xt.layer,8.21-2.87*Xt.layer);jt=f((X-Ue-Xt.spin*.23)/.35)}else Xt.kind==="spray"||Xt.kind==="spark"||Xt.kind==="band"?jt=f((X-5.48-Xt.layer*1.96-Xt.r*.041-Xt.spin*.07)/.32):jt=f((X-5.63-Xt.layer*1.97-Xt.spin*.11)/.27);if(jt<=0){Xt.growth=0;continue}}let Le=jt<1?s(Math.PI*jt):0,Ae=Xt.kind!=="ornament"&&Xt.kind!=="gift";Xt.growth=jt+(Ae?.11:.3)*Le,Xt.flash=Le;let Me=Ae?1-jt:0,Hi=Xt.angle+At+Xe+Me*.69+_t*((Xt.spin-.5)*4+at*.14),gi=Xt.r*(1-.78*Me)+_t*Xt.fly,ti=Xt.depth=gi*r(Hi);Xt.side=s(Hi),Xt.stretch=1+ti*.019,Xt.x=Xt.side*gi*Xt.stretch,Xt.yy=Xt.y+ti*Gi-.26*Me+_t*(Xt.lift+.36*s(at+Xt.pulse)),Xt.kind==="gift"&&(Xt.yy+=Xt.size*.47*(1-Xt.growth)),Qt>0&&Xt.scatter>.16&&(Xt.x+=(Xt.hx*se+Xt.hz*De-Xt.x)*Qt,Xt.yy+=(Xt.hy*$t+.13*s(at*1.35+Xt.hx*.63)-Xt.yy)*Qt);let vi=Xt.manual&&ti>=0?.39:0;vn[h(247,l(0,c(124+(ti+vi)*14)))].push(Xt)}let _e=1-u(_t*1.45),tn=u(_t*2.4),rn=t.lights,on=-Ft/Mt,fn=(i.width-Ft)/Mt,zr=-Wt/Mt,mi=(i.height-Wt)/Mt;for(let Xt of vn)for(let jt of Xt){let Le=jt.x,Ae=jt.yy,Me=jt.size*jt.stretch*jt.growth,Hi=jt.depth,gi=l(.25,Me*3.1);if(jt.kind!=="band"&&(Le+gi<on||Le-gi>fn||Ae+gi<zr||Ae-gi>mi))continue;let ti=.78+.22*s(jt.pulse+at*(1.53+jt.spin*2)),vi=_t>0?ti:rn==="steady"?.84:rn==="off"?0:rn==="chase"?.19+.81*(.5+.5*r(qs(jt.y)*4.2-at*4.6))**3:ti;if(Qt>0&&jt.scatter<Qt*.75){let Ue=jt.scatter<.16?.47:1;F(U.ruby,Le,Ae,(.026+.09*jt.spin)*Ue,.83*ti);continue}if(jt.kind==="spray"){if(_e>0){let Ue=jt.side,Wi=(Ue<0?-1:1)*(.8*o(Ue)+.19),Do=.27+.31*jt.spin,Dd=Hi<-.03?0:jt.spin<.17?2:1;e.globalAlpha=_e,e.setTransform(Mt*Wi,Mt*Do,-Mt*Do,Mt*Wi,Ft+Le*Mt,Wt+Ae*Mt),e.drawImage(mt[Dd*6+jt.index],-Me*.52,-Me*.34,Me,Me*.68),e.setTransform(Mt,0,0,Mt,Ft,Wt)}jt.flash>0&&F(U.point,Le,Ae,.084,jt.flash*.85),_t>0&&F(jt.index===2?U.bulb:U.point,Le,Ae,(.023+.095*jt.spin)*vi,tn)}else if(jt.kind==="spark"){let Ue=jt.spin>.962,Wi=.53+.47*vi,Do=!E&&jt.index%7===1?O[1].point:jt.index%4===2?S:U.point;F(Ue?U.shine:Do,Le,Ae,Me*(Ue?2.92:1.21),(Hi<0?.63:.97)*Wi),jt.index===0&&F(U.halo,Le,Ae,.23*jt.growth,.17*Wi)}else if(jt.kind==="band"){let Ue=jt.next;if(Ue?.growth&&_e>0){e.globalAlpha=_e*(.67+.24*r(jt.angle+At+Xe)+.08*s(3*jt.angle)),e.setTransform(Mt*(Ue.x-Le),Mt*(Ue.yy-Ae),0,Mt*Me*2,Ft+Mt*Le,Wt+Mt*(Ae-Me));let Wi=jt.index?1:0;Pt<1&&e.drawImage(bt[Wi],0,0,1.055,1),E&&(e.globalAlpha*=Pt,e.drawImage(Zt[Wi],0,0,1.055,1)),e.setTransform(Mt,0,0,Mt,Ft,Wt)}_t>0&&F(U.point,Le,Ae,.063,tn)}else if(jt.kind==="pearl"){if(_e>0){e.globalAlpha=_e*vi;let Ue=jt.index%7?U.pearl:U.accent;e.drawImage(Ue,0,Ue.height*24/148,Ue.width,Ue.height*124/148,Le-Me,Ae-Me,Me*2,Me*2)}_t>0&&F(U.point,Le,Ae,.057,tn)}else if(jt.kind==="bulb")F(U.bulb,Le,Ae,Me*vi,1),jt.index%13===0&&F(U.shine,Le,Ae,Me*.92,vi**4);else if(jt.kind==="light")F(U.point,Le,Ae,Me*(1+.37*_t),rn==="off"?.05:vi);else if(jt.kind==="ornament"){let Ue=Me*(1-_t*.35);_e>0&&(e.globalAlpha=_e,e.drawImage(jt.image,Le-Ue,Ae-Ue*(jt.ball?1.33:1),2*Ue,Ue*(jt.ball?2.31:2))),jt.flash>0&&F(U.shine,Le-Ue*.34,Ae-Ue*.63,Ue*2.4,jt.flash),jt.index!==0&&F(E?U.shine:x,Le-Ue*.34,Ae-Ue*.63,Ue*.91,vi**6*_e),_t>0&&F(U.point,Le,Ae,.073,tn)}else jt.kind==="gift"&&(_e>0&&(e.globalAlpha=_e,e.drawImage(U.halo,Le-Me*1.42,Ae-Me*.23,Me*2.84,Me*1.52),e.drawImage(N,Le-Me*.82,Ae+Me*.294,Me*1.64,Me*.31),e.drawImage(z[jt.index],Le-Me*.5,Ae-Me*.5,Me,Me)),_t>0&&F(E?U.shine:x,Le,Ae,.16,tn))}if(rt&&B.after(rt,U),e.setTransform(Mt,0,0,Mt,Ft,Wt),W.trails(X,Mt,At+Xe,!1),W.crown(X,Mt,!0),X<3.9){let Xt=f((X-3.65)/.25);e.translate(0,-3.985*(1-Xt)),e.scale(Xt,Xt)}Q(at,_t,U),W.crown(X,Mt,!1),xt.reflect(at,wt*Wn*(1-ee)*(1-Ie),Mt,Ft,Wt),xt.reflectHeart(at,Qt*Wn,Mt,Ft,Wt,G,U.ruby,U.point),e.setTransform(K,0,0,K,0,0);let Ld=ft.length*t.snow/2;for(let Xt=0;Xt<Ld;Xt++){let[jt,Le,Ae,Me,Hi]=ft[Xt],gi=(jt+at*(4+Ae*11)+s(Hi+at*.67)*19+(St?.wind||0)*Ae*24+q+20)%(q+20)-10,ti=(Le+at*(15+58*Ae))%(j+20)-10;F(S,gi,ti,Me,(.44+.22*s(Hi+at*.7))*(1-Ae*.46)*f((X-7.68-.52*Ae)/1.02))}e.globalAlpha=1}return{resize:zt,render:Qn,starHit:Bt,setDesign:Vt,projectPin:qt,pickPin:Et,previewPin:Ut,dispose:xt.dispose}}function yd({userAgent:i,platform:t,maxTouchPoints:e}){return(/iPhone|iPad|iPod/i.test(i)||t==="MacIntel"&&e>1)&&/MicroMessenger/i.test(i)}function _d(i){let t=0,e=0,n=0,s=!1;function r(){e=n=0,s=!1}return{reset:r,ratio(o,a,c){return Math.max(.68,Math.min(c,2.2,Math.sqrt(286e4/(o*a)))*.81**t)},observe(o){if(i||!o||s||t>=3||(o>32&&n++,++e<32))return!1;let a=n>=18;return r(),a?t++:s=!0,a}}}function Ad(i){if(!i.fenceSync||!i.clientWaitSync||!i.deleteSync)return null;let t=[],e=!0,n=null;function s(){for(let r of t)i.deleteSync(r);t.length=0,n=null}return{reset:s,ready(r){if(t.length<2)return!0;let o=i.clientWaitSync(t[0],0,0);return o===i.TIMEOUT_EXPIRED&&(n??(n=r),r-n<1500)?!1:(n=null,o===i.WAIT_FAILED||o===i.TIMEOUT_EXPIRED?(s(),e=!1):i.deleteSync(t.shift()),!0)},submitted(){if(!e)return;let r=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0);r?t.push(r):(s(),e=!1)}}}function bd(){return`<div class="np-powder" aria-hidden="true">${"<i></i>".repeat(5)}</div>`}var Md="http://www.w3.org/2000/svg",Sd=(i,t)=>({x:(i.x+t.x)/2,y:(i.y+t.y)/2}),Or=i=>i.x+" "+i.y;function hx(i){let t=i[0],e=i[i.length-1],n=t.on?i.shift():e.on?i.pop():Sd(t,e),s="M"+Or(n),r=null;for(let o of i)r?s+="Q"+Or(r)+" "+Or(o.on?o:Sd(r,o)):o.on&&(s+="L"+Or(o)),r=o.on?null:o;return r&&(s+="Q"+Or(r)+" "+Or(n)),s+"Z"}function fx(i,t,e){let n=0,s=new DataView(i.buffer,i.byteOffset,i.byteLength);function r(){return n+=2,s.getUint16(n-2,!0)}function o(){let a=0,c=0,l;do{if(c>21||n>=i.length)throw Error("Invalid outline");l=i[n++],a|=(l&127)<<c,c+=7}while(l&128);return a>>>1^-(a&1)}for(;n<i.length&&t.size;){let a=s.getUint32(n,!0);n+=4;let c=r(),l=r(),h=t.has(a),u="";for(let f=0;f<l;f++){let d=r();if(!h){for(let p=0;p<2*d;p++)for(;i[n++]&128;);continue}let g=[],v=0,m=0;for(let p=0;p<d;p++)v+=o(),m+=o(),g.push({x:v>>1,y:880-m,on:v&1});d&&(u+=hx(g))}h&&(e.set(a,{advance:c,d:u}),t.delete(a))}}function wd(i){let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function ux(i,t){if(!t.d||!t.advance)return;let e=document.createElementNS(Md,"svg");e.setAttribute("viewBox","0 0 "+t.advance+" 1000"),e.setAttribute("aria-hidden","true"),e.setAttribute("focusable","false");let n=document.createElementNS(Md,"path");n.setAttribute("d",t.d),e.append(n),i.style.width=t.advance/1e3+"em",i.className="np-character",i.append(e)}function Td(){let i=globalThis.Intl?.Segmenter?new Intl.Segmenter("zh",{granularity:"grapheme"}):null,t=new Map;function e(s,r,o=!1){let a=i?Array.from(i.segment(r),l=>l.segment):Array.from(r),c=document.createDocumentFragment();for(let l of a){let h=l.codePointAt(0);if(l.length!==1||/\s/.test(l)){c.append(l);continue}let u=h+(o?65536:0),f=document.createElement("span");if(f.textContent=l,!o&&/[。！？，、；：）》」』”’…,.!?]/.test(l)&&c.lastChild?.nodeType===1){let d=c.lastChild;d.className!=="np-unit"&&(d=document.createElement("span"),d.className="np-unit",d.append(c.lastChild),c.append(d)),d.append(f)}else c.append(f);t.has(u)||t.set(u,[]),t.get(u).push(f)}s.append(c)}async function n(s){let r=new Set(t.keys());function o(c){let l=new Map;fx(c,r,l);for(let[h,u]of l)for(let f of t.get(h))ux(f,u);s()}if(o(wd(document.getElementById("np-glyphs").textContent)),!r.size)return;let a=document.getElementById("np-library").textContent;if(a.startsWith("/assets/")){let c=await fetch(a);c.ok&&o(new Uint8Array(await c.arrayBuffer()))}else o(wd(a))}return{write:e,render:n}}var Ph={to:"\u4EB2\u7231\u7684\u4F60",message:`\u4ECA\u5E74\u7684\u5723\u8BDE\u6811\u4E0A\uFF0C\u6211\u7ED9\u4F60\u7559\u4E86\u4E00\u9897\u661F\u3002

\u613F\u4F60\u5FD9\u5B8C\u4E00\u5929\uFF0C\u63A8\u5F00\u95E8\uFF0C\u6709\u6696\u9EC4\u7684\u706F\uFF0C\u6709\u70ED\u817E\u817E\u7684\u996D\uFF0C\u4E5F\u6709\u4EBA\u7B11\u7740\u63A5\u8FC7\u4F60\u624B\u91CC\u7684\u4E1C\u897F\u3002

\u5723\u8BDE\u5FEB\u4E50\u3002\u65B0\u7684\u4E00\u5E74\uFF0C\u8BB0\u5F97\u628A\u559C\u6B22\u7684\u65E5\u5B50\uFF0C\u591A\u8FC7\u51E0\u904D\u3002`,from:"\u60F3\u5FF5\u4F60\u7684\u4EBA"};function dx(){return`<div class="np-mail np-back" aria-hidden="true"><div class="np-lining"></div></div>
    <div class="np-mail np-front" aria-hidden="true">
      <div class="np-fold"></div>
      <div class="np-bottom"></div>
      <div class="np-flap">
        <div class="np-top"></div>
        <svg viewBox="-40 -40 80 80" class="np-wax">
          <defs>
            <linearGradient id="np-gilt" x1="0" y1="0" x2=".66" y2="1">
              <stop stop-color="#f7da8f"/><stop stop-color="#ffefb6" offset=".28"/>
              <stop stop-color="#ab6d27" offset=".55"/><stop stop-color="#e4b45a" offset=".86"/>
              <stop stop-color="#f2d98f" offset="1"/>
            </linearGradient>
          </defs>
          <circle r="39" fill="url(#np-gilt)"/>
          <circle r="34" fill="#9d541e" stroke="#ffdc86" stroke-width="1.5"/>
          <circle r="30.5" fill="none" stroke="#f9d089" stroke-dasharray="1.1 3.2"/>
          <g fill="none" stroke="#ffe6a9" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${Array.from({length:6},(t,e)=>`<path transform="rotate(${e*60})" d="M0 0V-24M-7-17 0-11 7-17M-3-20 0-23 3-20M-4-9 0-5 4-9"/>`).join("")}</g>
        </svg>
      </div>
    </div>`}function px(){return`<div class="np-stage">
    <div class="np-deck">
      ${dx()}
      <article class="np-sheet">
        <div class="np-heading" aria-label="Merry Christmas"></div>
        <section class="np-read" tabindex="-1">
          <h2></h2><p></p><footer></footer><div class="np-date"></div>
        </section>
      </article>
      ${bd()}
    </div>
  </div>`}function Ed({play:i,getCard:t,onFold:e}){let n=document.createElement("section");n.hidden=!0,n.id="noel-post",n.className="np-unseal",n.tabIndex=-1,n.setAttribute("aria-label","\u5723\u8BDE\u6765\u4FE1"),n.innerHTML=px(),document.body.append(n);let s=A=>n.querySelector(A),r=s(".np-read"),o=s(".np-deck"),a=matchMedia("(prefers-reduced-motion:reduce)"),c,l=s(".np-stage"),h=()=>n.hasAttribute("open")&&!u,u=null;function f(){if(!h())return;n.inert=!0,clearTimeout(c),delete n.dataset.ready;let A=()=>{n.removeAttribute("open"),n.hidden=!0,u=null};!l.animate||matchMedia("(prefers-reduced-motion:reduce)").matches?A():(u=l.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(9%) scale(.93)"}],{duration:360,easing:"cubic-bezier(.55,0,.52,1)"}),u.onfinish=A),e()}function d(){if(!h()||!r.offsetWidth)return;r.classList.remove("np-overflow");let A=o.clientWidth,M=r.querySelectorAll(".np-row"),y=M.length?A*.038:Math.min(A*.055,16),b=A*.052;for(let C=0;C<7;C++){let x=(y+b)/2;r.style.fontSize=x+"px",r.scrollHeight>r.clientHeight||Array.from(M).some(S=>S.offsetHeight>x*2)?b=x:y=x}r.style.fontSize=Math.floor(y*10)/10+"px";let w=r.scrollHeight>r.clientHeight;r.classList.toggle("np-overflow",w),r.tabIndex=w?0:-1}function g(A){let{to:M,message:y,from:b}=A,{write:w,render:C}=Td(),x=s(".np-heading");for(let N of["Merry","Christmas"]){let O=document.createElement("span");w(O,N,!0),x.firstChild&&x.append(" "),x.append(O)}w(s(".np-read h2"),M+(/[，,。！!：:、?？~～]$/.test(M)?"":"\uFF1A"));let S=s(".np-read p");for(let N of y.split(/(\n\n)/)){let O=document.createElement("span");if(N===`

`)O.className="np-gap",O.textContent=N;else if(O.className="np-lines",y===Ph.message){let B=N.replace(/(圣诞树上，|推开门，|热腾腾的饭，|新的一年，)/g,`$1
`);for(let W of B.split(`
`)){let F=document.createElement("span");F.className="np-row",w(F,W),O.append(F)}}else w(O,N);S.append(O)}w(s(".np-read footer"),b);let P=A.year||new Date(Date.now()+288e5).getUTCFullYear();w(s(".np-date"),String(P).replace(/\d/g,N=>"\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D"[+N])+"\u5E74 \u51AC"),C(d).catch(()=>d())}g(t()||Ph);function v(A=!1){if(!h()){u&&(u.cancel(),u=null,n.removeAttribute("open"),o.offsetWidth),n.hidden=!1,n.inert=!1,n.setAttribute("open",""),a.matches?m():c=setTimeout(m,A?520:1500),n.classList.toggle("np-quick",A);for(let M of n.querySelectorAll(".np-mail"))M.hidden=A;r.scrollTop=0,d(),n.focus({preventScroll:!0}),i()}}function m(){h()&&(n.dataset.ready="true")}n.addEventListener("animationend",A=>{A.animationName==="np-drop"&&(A.target.hidden=!0),(A.animationName==="np-pull"||A.animationName==="np-enter")&&m()}),a.addEventListener?.("change",()=>{a.matches&&m()});let p=A=>!A.target.closest(".np-sheet,button,a,input,[role=button]"),_=!1;return document.addEventListener("pointerdown",A=>{_=h()&&p(A)},!0),document.addEventListener("click",A=>{(_||!A.detail)&&h()&&p(A)&&f(),_=!1},!0),window.ResizeObserver?new ResizeObserver(d).observe(o):window.addEventListener("resize",d),document.fonts?.ready.then(d),{open:v,isOpen:h,close:f,deck:o}}var Re=i=>document.getElementById(i),ps=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Io=i=>ps(i)**2*(3-2*ps(i)),gn=(i,t,e)=>i+(t-i)*e,Gl=matchMedia("(prefers-reduced-motion:reduce)"),mx=matchMedia("(max-aspect-ratio:23/20)"),Cd=Re("status"),Lo=!1,ki=!1,Rd;function Pd(i){Cd.textContent=i,clearTimeout(Rd),Rd=setTimeout(()=>Cd.textContent="",2550)}function Id(i){Lo||window.WinterMusic.chime(i)}async function Ih(){let i=!ki;Lo=!i,ki=i;let t=await window.WinterMusic.setPlaying(i);ki===i&&(ki=t,i&&!t?Pd("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u64AD\u653E\u97F3\u4E50"):i&&t&&Pd("\u6CA1\u58F0\u97F3\u7684\u8BDD\uFF0C\u68C0\u67E5\u4E00\u4E0B\u624B\u673A\u9759\u97F3\u5F00\u5173"),Re("music").setAttribute("aria-pressed",String(ki)),Re("music").setAttribute("aria-label",ki?"\u6682\u505C\u97F3\u4E50":"\u64AD\u653E\u97F3\u4E50"),Re("music").title=ki?"\u6682\u505C\u97F3\u4E50":"\u64AD\u653E\u97F3\u4E50")}function gx(){let i=JSON.parse(Re("personal").textContent),t=i?.preview?JSON.parse(window.frameElement?.treeDraftJSON??"null"):i,e=Nl(t?.design),n={star:"\u661F\u661F",heart:"\u7231\u5FC3",snow:"\u96EA\u82B1"}[e.topper];Re("star").setAttribute("aria-label","\u70B9\u6811\u9876"+n+"\uFF0C\u6253\u5F00\u8868\u767D\u4FE1");let s=t?.hosted===!0,r=yd(navigator),o=_d(r),a=Eu(),c=Ed({getCard:()=>t,play:()=>Id("open"),onFold:Ys}),l=Re("world"),h,u;try{let tt=l.getContext("webgl2",{alpha:!1,antialias:!1,depth:!r,powerPreference:"high-performance"});tt&&(h=ld(l,tt,e,{iosWeChat:r}),r&&(u=Ad(tt)))}catch(tt){console.error(tt);let Pt=l.cloneNode(!1);l.replaceWith(Pt),l=Pt}h||(h=Rh(l,e));let f=h,d,g=0;l.addEventListener("webglcontextlost",tt=>{tt.preventDefault(),!d&&(g++,u?.reset(),f.releaseBuffers?.(),d=document.createElement("canvas"),d.className="scene-recovery",d.setAttribute("aria-hidden","true"),l.after(d),h=Rh(d,e),We())}),l.addEventListener("webglcontextrestored",()=>{!d||r&&g>1||(h.dispose?.(),h=f,d.width=d.height=1,d?.remove(),d=null,We())});let v=()=>{q==="free"&&Vi()};Re("open").onclick=Re("again").onclick=v;let m=Re("star");m.onclick=v,Re("music").onclick=Ih;let p,_,A,M,y,b,w=1,C=1,x=0,S=0,P=-.04,N=0,O=0,B=!1,W=0,F=0,J=0,k=0,$=0,ht=0,lt=!1,z=0,q="idle",j=-1,ot=0,L=null,D=0,K=0,ft=!0,ut=0,xt=0,G=[1,0,0,0],R=0,it=1,nt,st,V,ct=0,Y=0,mt=1,dt=!1,gt=0,I=1,T=0,H=0,pt=0,yt=0,vt=e.lightColor?.slice(1).match(/../g).map(tt=>parseInt(tt,16)),Ut={gold:.54,ivory:.82,edge:.31,foil:.67,high:.92,ink:0},Tt={gold:[[240,207,146],[164,220,255],[255,188,204]],ivory:[[255,235,201],[219,244,255],[255,230,232]],edge:[[216,155,64],[89,157,228],[229,121,147]],foil:[[255,227,166],[183,231,255],[255,201,215]],high:[[255,250,221],[240,253,255],[255,244,240]],ink:[[72,40,21],[20,48,76],[87,29,46]]};function Vt(){for(let[tt,[Pt,E,U]]of Object.entries(Tt)){let X=Pt.map((rt,et)=>{let _t=vt?tt==="ink"?vt[et]*.22+18:gn(vt[et],255,Ut[tt]):rt;return Math.round(rt+(E[et]-rt)*ut+(U[et]-rt)*xt+(_t-rt)*pt)});Et.style.setProperty("--"+tt,"rgb("+X.join(",")+")")}}let qt=matchMedia("(max-aspect-ratio:9/10),(max-width:695px) and (orientation:portrait)"),Et=document.body,zt=document.querySelector("main"),Yt=document.querySelector("h1"),Bt=[...document.querySelectorAll("[data-view]")],Dt=[...document.querySelectorAll("[data-theme]")];if(e.lightColor){let tt=document.createElement("button");tt.type="button",tt.dataset.theme="3",tt.title="\u539F\u4F5C\u706F\u5149 "+e.lightColor,tt.setAttribute("aria-label",tt.title),tt.style.setProperty("--own-light",e.lightColor),Dt[0].parentElement.append(tt),Dt.push(tt)}let re=tt=>{q=Et.dataset.phase=tt,Re("unwrap").inert=tt!=="idle",zt.inert=tt!=="free",l.setAttribute("aria-label",tt==="free"?"\u5723\u8BDE\u6811\uFF0C\u62D6\u52A8\u65CB\u8F6C\uFF0C\u6EDA\u8F6E\u7F29\u653E\uFF0C\u70B9\u51FB\u6216\u6309\u7A7A\u683C\u6563\u5F00\u661F\u5149\uFF0C\u70B9\u6811\u9876"+n+"\u6216\u6309\u56DE\u8F66\u8BFB\u4FE1":tt==="read"?"\u5723\u8BDE\u6811\u4E0E\u96EA\u6751\uFF0C\u6309 Esc \u6536\u8D77\u4FE1\u7B3A":tt==="idle"?"\u661F\u5149\u793C\u76D2\uFF0C\u70B9\u51FB\u6216\u6309\u7A7A\u683C\u62C6\u5C01":"\u6B63\u5728\u62C6\u5C01\uFF0C\u6309 Esc \u8DF3\u8FC7")};s&&(Et.classList.add("hosted"),document.querySelector(".wish").textContent="\u7ED9 "+t.to+" \u7684\u5723\u8BDE\u6811",Re("open").lastChild.textContent="\u70B9\u6811\u9876"+n+"\uFF0C\u91CD\u8BFB\u6765\u4FE1",bn(e.lightColor?3:Math.max(0,["gold","blue","pink"].indexOf(t.theme))),pt=+(D===3),ut=+(D===1),xt=+(D===2)),I=1,Vt(),re("idle");let Q=new Map,Ct=!1,Nt=0,Gt="",Rt=document.querySelector(".action");function bt(){if(c.isOpen()){if(qt.matches){let tt=c.deck.getBoundingClientRect().top,Pt=Math.min(_*.117,tt*.27);V=Math.max(1,Math.min(p/7.05,(tt-Pt)/6.1)),nt=p*.5,st=Pt+4.19*V}else nt=p*.733,st=_*.46,V=Math.min(p/15.8,_/11.54);Gt=""}}window.ResizeObserver&&new ResizeObserver(bt).observe(c.deck);let Zt,oe,we;function xe(){let{x:tt,y:Pt,r:E}=h.starHit,U=E>0&&tt+E>0&&tt-E<p&&Pt+E>0&&Pt-E<_;if(m.hidden===U&&(m.hidden=!U),!U)return;let X=Math.max(48,Math.ceil(2.2*E))+"px";X!==we&&(m.style.width=m.style.height=we=X);let rt=Math.round(tt),et=Math.round(Pt);rt===Zt&&et===oe||(Zt=rt,oe=et,m.style.transform="translate3d("+rt+"px,"+et+"px,0) translate(-50%,-50%)")}function We(){let tt=Et.clientWidth,Pt=Et.clientHeight;if(!(!tt||!Pt)){if(p=tt,_=Pt,A=o.ratio(p,_,devicePixelRatio),mx.matches){let E=Yt.getBoundingClientRect().bottom,U=document.querySelector(".wish").getBoundingClientRect().top,X=U-E;M=Math.min(p/7.7,X/10.79),b=p*.5,y=(E+U)*.5-.3*M}else b=p*.71,y=_*.457,M=Math.min(p/13.9,_/11.67);bt(),h.resize(p,_,A),Gt=""}}function sn(){B=!B,document.body.classList.toggle("focus",B);for(let tt of[Re("again"),Re("music"),Re("hint"),Re("replay"),document.querySelector(".deck")])tt.inert=B;zt.inert=B||K!==0,Re("focus").setAttribute("aria-pressed",String(B)),Re("focus").title=B?"\u8FD4\u56DE\u8D4F\u73A9":"\u6C89\u6D78\u6A21\u5F0F",Re("focus").setAttribute("aria-label",Re("focus").title),w=1,S=0}Re("focus").onclick=sn;function En(tt){gt=tt!==0&&K===0&&!B?.105:0,K=tt,w=1,S=0,N=0,Et.classList.toggle("alt",tt!==0),zt.inert=B||tt!==0||q!=="free",Bt.forEach((Pt,E)=>Pt.setAttribute("aria-pressed",String(tt===E))),Re("lens").querySelector("span").textContent=Bt[tt].textContent,Re("lens").title="\u5207\u6362\u81F3"+Bt[(tt+1)%4].textContent}Bt.forEach((tt,Pt)=>tt.onclick=()=>En(Pt)),Re("lens").onclick=()=>En((K+1)%4);function bn(tt){T=ut,H=xt,yt=pt,I=0,D=tt,Et.dataset.color=tt,Dt.forEach((Pt,E)=>Pt.setAttribute("aria-pressed",String(tt===E)))}Dt.forEach((tt,Pt)=>tt.onclick=()=>bn(Pt));function Kn(){q==="free"&&(K===3&&En(0),w=1,S=0,lt=!lt,Rt.textContent=lt?"\u8F7B\u70B9\u91CD\u805A\u661F\u5149":"\u8F7B\u70B9\u7EFD\u653E\u661F\u5149",Id(lt?"star":"open"))}Re("hint").onclick=Kn;function Vi(){c.isOpen()||(B&&sn(),Q.clear(),En(0),lt=!1,Rt.textContent="\u8F7B\u70B9\u7EFD\u653E\u661F\u5149",dt=q==="free",re("read"),c.open(dt),!ki&&!Lo&&Ih(),bt())}function Ys(){re("free"),ct=0,l.focus({preventScroll:!0})}function vn(){if(!(q!=="idle"&&q!=="free")){if(L=null,s&&Gl.matches){Qn(!0);return}q==="free"&&(a.stop(),ki&&(Ih(),Lo=!ft),s||bn((D+1)%3),Q.clear(),En(0),G=[1,0,0,0],P=-.04,C=1,ht=$=z=x=O=N=W=ot=0,lt=!1,Rt.textContent="\u8F7B\u70B9\u7EFD\u653E\u661F\u5149"),ft&&a.start(),j=0,it=mt=1,R=Y=0,re("show"),Et.style.setProperty("--arrive","0"),Yt.style.setProperty("--shine","-30%"),Gt=""}}function Qn(tt=!1){tt&&(j=11,a.stop()),ot=0,Vi(),tt&&(R=Y=1,it=mt=0),o.reset()}Re("fx").onclick=()=>{ft=!ft,Lo=!ft,Re("fx").setAttribute("aria-pressed",String(ft)),Re("fx").title=ft?"\u5173\u95ED\u6F14\u51FA\u58F0\u97F3":"\u6253\u5F00\u6F14\u51FA\u58F0\u97F3",ft?q==="show"?a.start(j):a.prime():a.stop()},Re("skip").onclick=()=>Qn(!0),Re("replay").onclick=vn,window.addEventListener("pointerup",()=>{q==="show"&&ft&&a.prime()}),Re("unwrap").onclick=()=>{q==="idle"&&vn()};function at(tt){q!=="idle"||L||tt.button!==0||(ft&&a.prime(),tt.currentTarget.setPointerCapture(tt.pointerId),L={id:tt.pointerId,x:tt.clientX,y:tt.clientY,age:0})}function At(tt){L?.id===tt.pointerId&&(L=null,tt.type==="pointerup"?vn():ot=0)}for(let tt of[l,Re("unwrap")]){tt.addEventListener("pointerdown",at);for(let Pt of["pointerup","pointercancel","lostpointercapture"])tt.addEventListener(Pt,At);tt.addEventListener("contextmenu",Pt=>Pt.preventDefault())}let Lt=()=>{let[tt,Pt]=Array.from(Q.values());return Math.hypot(tt.x-Pt.x,tt.y-Pt.y)};l.addEventListener("pointerdown",tt=>{tt.button!==0||q!=="free"||(l.setPointerCapture(tt.pointerId),Q.set(tt.pointerId,{x:tt.clientX,y:tt.clientY,x0:tt.clientX,y0:tt.clientY}),Ct=Q.size>1,N=0,Ct&&(Nt=Lt()))}),l.addEventListener("pointermove",tt=>{if(L?.id===tt.pointerId){let X=_*.416-Math.min(_,p/.76)*.061;Math.abs(L.y-X)<.1*_&&Math.abs(tt.clientY-L.y)<.085*_&&Math.abs(tt.clientX-L.x)>Math.min(.21*p,.18*_)&&vn();return}let Pt=Q.get(tt.pointerId);if(!Pt)return;let E=tt.clientX-Pt.x,U=tt.clientY-Pt.y;if(Pt.x=tt.clientX,Pt.y=tt.clientY,Q.size>1){let X=Lt();w=ps(w*X/Math.max(1,Nt),.75,2.15),Nt=X}else if(Ct||Math.hypot(Pt.x-Pt.x0,Pt.y-Pt.y0)>5){Ct=!0;let X=E/Math.min(p,_)*4.25;P+=X,N=ps(X*28,-2.4,2.4),S=ps(S+U/_*2.8,-1,1)}});let It=tt=>{Q.has(tt.pointerId)&&(Q.delete(tt.pointerId),!Ct&&tt.type==="pointerup"&&Kn())};for(let tt of["pointerup","pointercancel","lostpointercapture"])l.addEventListener(tt,It);l.addEventListener("wheel",tt=>{tt.ctrlKey||tt.preventDefault(),q==="free"&&(w=ps(w*Math.exp(-tt.deltaY*.0011),.75,2.15))},{passive:!1}),window.addEventListener("keydown",tt=>{if(c.isOpen()){tt.key==="Escape"&&!tt.isComposing&&(tt.preventDefault(),c.close());return}if(tt.key==="Escape"){q==="show"?Qn(!0):B?sn():K&&En(0);return}if(!tt.target.closest("button")){if(tt.key===" "||tt.key==="Enter"){if(tt.preventDefault(),tt.repeat)return;q==="idle"?vn():q==="free"&&tt.key==="Enter"?Vi():Kn()}q==="free"&&((tt.key==="ArrowRight"||tt.key==="ArrowLeft")&&(P+=tt.key==="ArrowRight"?.19:-.19),(tt.key==="+"||tt.key==="=")&&(w=Math.min(2.15,w+.15)),tt.key==="-"&&(w=Math.max(.75,w-.15)),tt.key==="0"&&(w=1,S=0),/^[1-4]$/.test(tt.key)&&En(+tt.key-1))}});function St(tt){if(k=0,document.hidden)return;let Pt=F?Math.max(0,tt-F):0;if(Pt>0&&Pt<13){k=requestAnimationFrame(St);return}F=tt;let E=Pt*.001,U=Gl.matches,X=Math.min(E,.09);if(!U&&q!=="show"&&o.observe(Pt)&&We(),J+=q==="show"?E:X,L?(L.age+=E,ot=Io(L.age/1.12),L.age>=1.12&&vn()):ot>0&&(ot=Math.max(0,ot-2.75*X)),q==="show")j+=E,s&&U?Qn(!0):j>=To&&Qn();else if(q==="free"||q==="read"){j=Math.min(11,j+E),!U&&!Q.size&&(P+=((q==="read"?.096:.068)+N)*X,N*=Math.exp(-X*3.5)),!U&&q==="free"&&ct<1.54&&(ct+=E,Yt.style.setProperty("--shine",Io((ct-.3)/1.2)*170-30+"%"));let se=q==="read"?.81:2.04;z=U?+lt:ps(z+(lt?1:-1)*E/se),ht=Io(z*1.57),$=Io((z-.44)/.56)}q==="idle"&&Et.style.setProperty("--charge",ot);let rt=Math.max(0,E-gt);gt=Math.max(0,gt-E);let et=U?1:1-Math.exp(-5.4*rt);for(let se=0;se<4;se++)G[se]=gn(G[se],+(K===se),et);if(I<1){I=U?1:Math.min(1,I+E/.42);let se=Io(I);ut=gn(T,+(D===1),se),xt=gn(H,+(D===2),se),pt=gn(yt,+(D===3),se),Vt()}O=gn(O,+(B||K!==0),et),x=gn(x,S,U?1:1-Math.exp(-6.7*E)),C=gn(C,w,U?1:1-Math.exp(-8*E)),W=gn(W,ps(N,-1,1),1-Math.exp(-4*E));let _t=1+G[1]*.12-G[2]*.04+G[3]*1.84;if(q==="read"||q==="free"){let se=U?1:1-Math.exp(-(dt&&q==="read"?14.6:7.5)*E);mt=gn(mt,0,se),Y=gn(Y,+(q==="read"),se),it=gn(it,mt,se),R=gn(R,Y,se)}let wt=(se,De,Pe)=>se*(1-it-R)+De*it+(Pe??De)*R,Mt=wt(gn(b,p*.5,O),p*.5,nt),Ft=wt(gn(y,_*.464,O),_*.469,st),Wt=wt(gn(M,Math.min(p/7.62,_/10.94),O)*C*_t,Math.min(p/7.93,_/11.34),V),Qt={cx:Mt,cy:Ft,scale:Wt,shape:$,wind:W,sec:j,charge:ot,weights:G,palette:D===3?0:D,blue:ut,pink:xt,reduced:U,customWeight:pt,customColor:pt>0?e.lightColor:null},$t=U?[P,ht,x,C,O,K,D,ot,j,R,it].join("/"):null,le=h===f&&(q==="read"||q==="free")&&!U&&u;(!U||Gt!==$t)&&(!le||le.ready(tt))&&(h.render(U&&q!=="show"?0:J,P,ht,x,Qt),le&&le.submitted(),q==="free"&&xe(),Gt=$t),k=requestAnimationFrame(St)}Gl.addEventListener?.("change",()=>{W=0,N=0,Gt="",Yt.style.setProperty("--shine","-30%")});function kt(tt){cancelAnimationFrame(k),F=0,tt?(a?.suspend(),L=null,ot=0,Q.clear(),Ct=!1,Nt=N=0,u?.reset()):(a?.resume(),k=requestAnimationFrame(St))}document.addEventListener("visibilitychange",()=>kt(document.hidden)),window.addEventListener("pagehide",()=>kt(!0)),window.addEventListener("pageshow",tt=>{tt.persisted&&kt(document.hidden)}),document.fonts?.ready.then(We);let Ot;window.addEventListener("resize",r?()=>{clearTimeout(Ot),Ot=setTimeout(We,120)}:We),We(),(!s||!Gl.matches)&&h.warmup?.({cx:b,cy:y,scale:M,charge:ot,shape:$,wind:W,weights:G,blue:ut,pink:xt}),St(performance.now())}document.addEventListener("DOMContentLoaded",gx);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
