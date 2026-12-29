var cd=Object.defineProperty;var hd=(i,t,e)=>t in i?cd(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var U=(i,t,e)=>hd(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const fa=.32,Co=53.43875,Ja=8,Qa=17;function to(i,t){return typeof i=="number"&&Number.isFinite(i)?Math.max(0,Math.min(100,Math.round(i))):t}const ch=i=>.8*i/100,hh=i=>.62*i/100;async function fd(i){const t="data:audio/mpeg;base64,";if(i.startsWith(t)){const n=atob(i.slice(t.length)),s=new Uint8Array(n.length);for(let r=0;r<n.length;r++)s[r]=n.charCodeAt(r);return s.buffer}const e=await fetch(i,{credentials:"same-origin"});if(!e.ok)throw Error("Music unavailable");return e.arrayBuffer()}class ud{constructor(t,e,n){U(this,"url");U(this,"c");U(this,"volume");U(this,"clip");U(this,"source");U(this,"loading",!1);U(this,"retryAt",0);U(this,"gain",0);U(this,"at",0);U(this,"offset",0);U(this,"release");this.url=n,this.c=t,this.volume=t.createGain(),this.volume.gain.value=0,this.volume.connect(e)}set(t){if(this.c.state==="closed")return;const e=this.c.currentTime;if(t!==this.gain&&(this.gain=t,this.source&&this.volume.gain.setTargetAtTime(t,e,t?.045:.017)),!t){this.source&&this.release===void 0&&(this.release=setTimeout(()=>{this.release=void 0,!(this.gain||!this.source)&&(this.offset=(this.offset+Math.max(0,this.c.currentTime-this.at))%Co,this.source.stop(),this.source.disconnect(),this.source=void 0)},165));return}if(this.release!==void 0&&(clearTimeout(this.release),this.release=void 0),!(this.source||this.loading||this.c.state!=="running"||e<this.retryAt)){if(this.clip){this.begin();return}this.loading=!0,fd(this.url).then(n=>this.c.decodeAudioData(n)).then(n=>{if(n.duration<fa+Co)throw Error("Incomplete music");this.clip=n,this.begin()}).catch(()=>{this.retryAt=this.c.currentTime+8}).finally(()=>{this.loading=!1})}}begin(){if(!this.clip||this.source||!this.gain||this.c.state!=="running")return;const t=this.c.createBufferSource();t.buffer=this.clip,t.loop=!0,t.loopStart=fa,t.loopEnd=fa+Co,this.at=this.c.currentTime;const e=this.volume.gain;e.cancelScheduledValues(this.at),e.value=0,e.setTargetAtTime(this.gain,this.at,.12),t.connect(this.volume),t.start(this.at,fa+this.offset),this.source=t}}const ce=11.2,fh=9.36,ii=8.52,Xs=2,me=Object.freeze({x:0,z:-3.75}),Dn=(i,t)=>Math.hypot(i-me.x,t-me.z),ei=ce+.78,Ee=ce/7.8,Or=.25,go=22,gs=2*ce/go,gc=[-Xs,Xs,-4,4,-6,6],dd=gc.map(i=>Array.from({length:13},(t,e)=>(e+1)*.5*Math.sign(i)).sort((t,e)=>Math.abs(t-i)-Math.abs(e-i)||Math.abs(t)-Math.abs(e))),ye=.8415,Br=ye+.26;function vl(i){return i>=Br?0:i>=ye?.024*(1+Math.cos((i-ye)*Math.PI/(Br-ye))):.048-.312*(1+Math.cos(i*Math.PI/ye))}const eo=3.04,qi=[{name:"Basalt dust",albedo:"#8D7965",roll:1,bounce:.225,land:.964,fade:20,ink:"#443631",lip:"#dcc9aa"},{name:"Colva sand",albedo:"#E6DCC7",roll:.72,bounce:.142,land:.939,fade:17,ink:"#806b58",lip:"#fffaf1"},{name:"Thar sand",albedo:"#C6A16B",roll:.65,bounce:.105,land:.928,fade:8,ink:"#784828",lip:"#fff1c1"},{name:"Laterite",albedo:"#995D40",roll:.82,bounce:.117,land:.936,fade:31,ink:"#411f17",lip:"#ce8560"},{name:"Alluvial loam",albedo:"#B29A77",roll:1.1,bounce:.24,land:.97,fade:16,ink:"#60442d",lip:"#f8dfad"},{name:"Mountain earth",albedo:"#8B8274",roll:.78,bounce:.214,land:.952,fade:19,ink:"#403b3b",lip:"#dfd4bf"}];function Zs(i){return i<=0?0:i>=1?1:i*i*(3-2*i)}function _l(i){return i/=Ee,Ee*(-2.16+.28*Math.sin(1.25*i)+.52*Math.sin(.56*i)+.044*i*i+.072*Math.cos(3.15*i))}function ys(i,t){return Zs((_l(i)-t+.41)/.82)}function lr(i,t){return Zs(.19+.43*Math.cos(.97*i+.37*t)+.25*Math.sin(1.48*t-.3*i)+.13*Math.cos(2.54*i-.86*t))}function Of(i,t,e){return i===1?.72+.18*ys(t,e):i===3?.82-.034*lr(t,e)*Zs((ce-1.4-Math.abs(e))/1.3):qi[i].roll}const xl=[[-2.47,3.48,.27],[2.65,1.76,.255],[-4.12,-.54,.31],[3.62,-2.92,.285],[-2.38,-3.41,.26],[-5.07,2.48,.245],[2.26,-4.27,.28],[5.37,.81,.29],[4.53,4.06,.315],[-3.11,-4.56,.26],[-1.48,5.06,.235],[3.32,-5.43,.25],[-7.42,3.16,.29],[6.64,6.28,.25],[-5.68,-7.41,.295],[6.89,-6.96,.26],[8.15,-1.08,.29],[-8.27,-3.54,.275],[1.96,-8.13,.28],[-7.51,7.27,.25]];function vc(i,t){for(let e=0;e<xl.length;e++){const n=xl[e],s=i-n[0];if(Math.abs(s)>n[2])continue;const r=t-n[1];if(s*s+r*r<n[2]*n[2])return n}}const Bf=[],hs=192;function pd(i){const t=new Float32Array((hs+1)**2);for(let e=0;e<=hs;e++)for(let n=0;n<=hs;n++){const s=n/8-12,r=e/8-12,o=Zs((Dn(s,r)-1.37)/1.22)*Zs((ce-1.5-Math.max(Math.abs(s),Math.abs(r)))/1.65),a=Math.sin(s*.78+r*.45)*Math.cos(.93*r-.31*s)+.27*Math.sin(1.73*s-.89*r);let l=0;i===0&&(l=.026*Zs((Math.abs(s)-2.68)/1.1)*a),i===1&&(l=.027*a*(1-ys(s,r))+.022*r/5+.013*Math.sin(r*2.9+s*.76)),i===2&&(l=.053*a+.016*Math.sin(r*3.14+.65*Math.sin(s*2)+s)),i===3&&(l=.029*a-.025*lr(s,r)),i===4&&(l=.012*a),i===5&&(l=.067*a+.017*Math.cos(2.9*s+1.43*r)),t[e*(hs+1)+n]=o*l}return Bf[i]=t}function fs(i,t,e){if(Math.abs(t)>ce-1.45||Math.abs(e)>ce-1.45||i===0&&Math.abs(t)<2.54)return 0;const n=Bf[i]??pd(i),s=t*8+96,r=e*8+96,o=s|0,a=r|0,l=a*(hs+1)+o,c=s-o,h=r-a;return(n[l]*(1-c)+n[l+1]*c)*(1-h)+(n[l+hs+1]*(1-c)+n[l+hs+2]*c)*h}function ue(i,t,e,n=Dn(t,e)){return n<=1.25?vl(n):fs(i,t,e)}function md(i,t,e){let n=0;for(let s=0;s<8;s++){const r=(s+.5)/8;n+=1/Of(i,t.x+(e.x-t.x)*r,t.z+(e.z-t.z)*r)}return eo*n/8}const Ce=9,no=41,Un=.14,zf=12.35,Lt=.23,He=1/120,Hf=Math.PI/(2*Ce*He),uh=2.7,gd=.47,Vf=(1+gd)*uh/(1+uh),Bn=i=>Math.max(0,Math.min(1,i)),vd=i=>Bn((i-.68)/.32),_c=i=>8.85*i*(.92+.08*i),Gf=i=>_c(i)+(zf-8.85)*vd(i)**2;function Wf(i,t){const e=i>.68?Gf(i)/_c(i)-1:0;return{phase:(t+e*t*(t-1))*Math.PI*.5,rate:1+e*(2*t-1)}}function _d(i){let t=0,e=1;for(let n=0;n<16;n++){const s=(t+e)*.5;Gf(s)<i?t=s:e=s}return(t+e)*.5}function vo(i,t,e,n=0){const s=u=>Math.max(-1,Math.min(1,u)),r={angle:t.angle,power:Bn(t.power),side:s(t.side),roll:s(t.roll),loft:Bn(t.loft)},o=Math.sin(r.angle),a=Math.cos(r.angle),l=r.loft*.54,c=Math.hypot(1,l),h={x:o/c,y:l/c,z:-a/c},f=r.side*.295;let p=r.roll*.235;const m=()=>{const u=Math.sqrt(Math.max(0,1-f*f-p*p));return{x:o*u-a*f,y:-p,z:-a*u-o*f}};let x=m();if(n||Dn(i.x,i.z)<1.68||Math.abs(i.x)>2.22){const u=Lt+Un;for(;p<.81&&i.y+u*p<ue(n,i.x-u*x.x,i.z-u*x.z)+Un+.021;)p+=.027,x=m()}const g=_c(r.power)*c/(Vf*Hf),d=e&&Math.hypot(e.x-i.x,e.z-i.z)<1.68?{x:e.x,y:e.y,z:e.z}:void 0;return{arena:n,origin:{x:i.x,y:i.y,z:i.z},s:r,normal:x,along:h,draw:g,tick:0,neighbor:d}}function _o(i,t=i.tick){const{origin:e,along:n,s}=i;if(t>=Ce||s.power===0)return{...e,lift:0,load:0};const r=Math.cos(Wf(s.power,t/Ce).phase),o=r*r*s.power,a=s.power>=.225?1:(s.power/.225)**2*(3-2*s.power/.225),l=i.draw*r*r+.789*o;let c=e.x-n.x*l,h=e.z-n.z*l,f=Math.max(e.y+(.699*a+.975*s.power)*r*r,ue(i.arena,c,h)+Lt);const p=i.neighbor;if(p){const m=Math.hypot(c-p.x,f-p.y,h-p.z);if(m<2*Lt){const x=2*Lt/Math.max(m,1e-8);c=p.x+(c-p.x)*x,h=p.z+(h-p.z)*x,f=Math.max(p.y+(f-p.y)*x,ue(i.arena,c,h)+Lt)}}return{x:c,y:f,z:h,lift:f-e.y,load:o}}function $f(i,t=i.tick,e=!1,n){const s=i.normal,r=1-Bn(t/(Ce-.5)),o=r*r*(3-2*r)*(e?1:Bn(i.s.power/.12));if(!o)return{x:-s.x,y:-s.y,z:-s.z};const{angle:a}=i.s,l=Math.sin(a),c=Math.cos(a),h=-(1-o)*s.x+o*(e?-l:.104*c-.934*l),f=-(1-o)*s.y-o*(e?n??.186*Bn(i.s.power/.96):.343),p=-(1-o)*s.z+o*(e?c:.104*l+.934*c),m=Math.hypot(h,f,p);return{x:h/m,y:f/m,z:p/m}}function xc(i,t=i.tick,e){const{origin:n,along:s,s:r,draw:o}=i,a=$f(i,t,!0,e),{phase:l,rate:c}=Wf(r.power,Bn(t/Ce)),h=Bn((t-Ce)/(no-Ce)),f=h*h*(3-2*h),p=.119*r.power*Math.sin(Math.PI*Math.min(1,h*2.9)),m=Math.cos(l),x=_o(i,t),g=.002+.055*Math.max(0,1-13*r.power),d=-o*m*(1-m)-g*m*m+p-.33*f,u=x.lift+f*.78;let v=x.x+a.x*(Lt+Un)+s.x*d+Math.cos(r.angle)*f*.34,_=x.z+a.z*(Lt+Un)+s.z*d+Math.sin(r.angle)*f*.34,M=Math.max(ue(i.arena,v,_)+Un,n.y+a.y*(Lt+Un)+s.y*d+u);if(t<Ce){const b=Lt+Un+g*m*m;for(let w=0;w<4;w++){const C=v-x.x,I=_-x.z,T=M-x.y;if(C*C+T*T+I*I>=b*b-1e-13)break;const A=Math.sqrt(b*b-T*T)/Math.max(1e-8,Math.hypot(C,I));v=x.x+C*A,_=x.z+I*A,M=Math.max(M,ue(i.arena,v,_)+Un)}}return{x:v,y:M,z:_,speed:o*Hf*c*Math.sin(l),back:f}}function xd(i){const t=xc(i),e=_o(i);return Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z)<=Lt+Un+1e-9}function Xf(i,t){if(t.fired||t.tick!==Ce||!xd(t))return!1;t.fired=!0;const{normal:e,along:n,s}=t,o=xc(t).speed*Vf;i.vx=n.x*o,i.vy=n.y*o,i.vz=n.z*o;const a=Lt*o,l=a*(-e.z*Math.sin(s.angle)-e.x*Math.cos(s.angle)),c=a*s.roll*.235;i.side=o?l/(a*.295):0,i.roll=o?c/(a*.235):0;const h=Bn((s.power-.84)/.16)*Bn((i.roll-.55)/.45);h>0?i.follow=h:delete i.follow;const f=Bn((s.power-.9)/.1)*Bn((-i.roll-.5)/.5);return f>0?i.skid=f:delete i.skid,!0}const zr=17,Bt=(i,t=0,e=1)=>Math.max(t,Math.min(i,e)),hi=i=>Dn(i.x,i.z),En=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),Md=(i,t)=>Math.atan2(t.x-i.x,i.z-t.z),Ai=i=>Math.hypot(i.vx,i.vz,i.vy),Fn=i=>i.live&&hi(i)<ye*.88&&Ai(i)<.01&&i.y<Lt-.06;function qf(i){return i>=Br?0:i>=ye?-.024*Math.PI/(Br-ye)*Math.sin((i-ye)*Math.PI/(Br-ye)):.312*Math.PI/ye*Math.sin(i*Math.PI/ye)}function Yf(i){const t=qf(i);return zr*.72*Math.abs(t)/(1+t*t)<=eo*1.15}function ri(i,t,e=!0,n=0){return{x:i,z:t,y:ue(n,i,t)+Lt,vx:0,vy:0,vz:0,side:0,roll:0,live:e}}function yd(i,t,e=0){const n=vo(i,t,void 0,e);n.tick=Ce,Xf(i,n)}function jf(i,t,e,n){i&&e>.022&&i({kind:t,force:e,at:{x:n.x,z:n.z}})}function bd(i,t,e,n,s){i.x+=t*n,i.z+=e*n;const r=i.vx*t+i.vz*e;if(r<0){const o=1.71-.012*Math.min(9,-r),a=i.side*r*.071;i.vx-=o*r*t+a*e,i.vz-=o*r*e-a*t,i.side*=-.48,delete i.follow,delete i.skid,jf(s,"wall",-r,i)}}const ua=.84,$s=ce-Lt;function dh(i,t,e){if(Math.max(Math.abs(i.x),Math.abs(i.z))<=$s)return;let n=0,s=0;for(const c of["x","z"]){const h=Math.sign(i[c]),f=Math.abs(i[c])-$s;if(f<=0)continue;const p=(c==="x"?i.vx:i.vz)*h;if(t&&p>0&&i.y>=Or+Lt){const x=Math.min(He,f/p),g=Math.max(0,(Lt-f)/p);if(i.y-i.vy*x>=Or+Lt&&i.y+(i.vy-zr*(g+He)*.5)*g>=Or+Lt){if(f>=Lt){i.out=!0,i.vx=i.vy=i.vz=0;return}continue}}const m=Bt(p*He,0,f);i[c]=h*($s-ua*m),!(p<=0)&&(c==="x"?n=h:s=h)}if(!n&&!s)return;const r=i.vx,o=i.vz,a=Math.hypot(n*r,s*o),l=(c,h)=>{const f=Math.hypot(c,a*Math.sqrt(1-ua**2));return Bt(c+h,-f,f)};i.vx=n?-ua*r:l(r,-i.side*o*.045),i.vz=s?-ua*o:l(o,i.side*r*.045),i.side*=-.48,delete i.follow,delete i.skid,e&&a>.022&&e({kind:"wall",force:a,at:{x:n?n*$s:i.x,z:s?s*$s:i.z}})}function Sd(i,t,e,n=!1,s){if(!i.live||i.out)return;const r=hi(i),o=ue(t,i.x,i.z,r)+Lt;if(Ai(i)===0&&i.y<=o+1e-4&&Yf(r)){Math.max(Math.abs(i.x),Math.abs(i.z))>$s&&dh(i,n,s);return}const a=i.y<=o+1e-4&&i.vy<=0;if(a){const f=qf(r),p=-zr*.72*f/((1+f*f)*Math.max(.001,r)),m=i.x-me.x,x=i.z-me.z;if(i.vx+=p*m*He,i.vz+=p*x*He,r>1.25&&(t!==0||Math.abs(i.x)>2.45)){const A=(fs(t,i.x+.0625,i.z)-fs(t,i.x-.0625,i.z))/.125,k=(fs(t,i.x,i.z+.0625)-fs(t,i.x,i.z-.0625))/(2*.0625),z=zr*.72*He/(1+A*A+k*k);i.vx-=A*z,i.vz-=k*z}const g=Math.hypot(i.vx,i.vz),d=Math.abs(m*i.vz-x*i.vx)/(Math.max(.01,r)*Math.max(.01,g)),u=r<ye?g*(.13+.65*(1-r/ye))*(1-.32*d):0,_=(r<=1.25?eo:eo/Of(t,i.x,i.z))*(1-(.59+1.25*(i.skid??0))*i.roll)+.029*g+u,M=Math.max(0,g-_*He)/(g||1),b=i.side*(.63+.059*g)*He,w=Math.cos(b),C=Math.sin(b),I=i.vx;i.vx=(I*w-i.vz*C)*M,i.vz=(I*C+i.vz*w)*M,i.side*=.9925,i.roll*=.995+.0049*(i.follow??0),i.vy=0}else i.vy-=zr*He;const l=i.x,c=i.z;if(i.x+=i.vx*He,i.z+=i.vz*He,i.y+=i.vy*He,dh(i,n,s),i.out)return;for(const f of e){const p=En(i,f);p<f.r+Lt&&bd(i,(i.x-f.x)/(p||1),(i.z-f.z)/(p||1),f.r+Lt-p,s)}const h=ue(t,i.x,i.z)+Lt;if(a&&i.vy<=0||i.y<=h)if(i.y=h,i.vy<-.6&&jf(s,"drop",-i.vy,i),a){if(t===5){const f=vc(i.x,i.z);if(f&&Math.hypot(l-f[0],c-f[1])>=f[2]){const p=Math.hypot(i.vx,i.vz);if(p>1.35){const m=Bt(((i.x-f[0])*i.vz-(i.z-f[1])*i.vx)/(p*f[2]),-1,1),x=Math.sqrt(1-m*m),g=Math.min(.91,.16*p)*x,d=.071*m*x,u=Math.sqrt(1-(g/p)**2)*(1-.024*x),v=i.vx;i.vx=u*(v*Math.cos(d)+i.vz*Math.sin(d)),i.vz=u*(i.vz*Math.cos(d)-v*Math.sin(d)),i.vy=g}}}}else{const f=t===1?ys(i.x,i.z):0,p=t===3?lr(i.x,i.z):0,m=qi[t].land+f*.024-p*.016;i.vx*=m,i.vz*=m,i.vy=i.vy<-1.4?-i.vy*(qi[t].bounce+f*.06-p*.044):0}}function Zf(i){const t=i.balls.length===2?i.balls:i.balls.filter(a=>a.live);if(t.length!==2)return!1;const[e,n]=t;if(!e.live||!n.live||e.vy||n.vy||Ai(e)+Ai(n)>.058)return!1;const s=hi(e),r=hi(n);if(s>.46||r>.46||(e.x-me.x)*(n.x-me.x)+(e.z-me.z)*(n.z-me.z)>=0)return!1;const o=Math.hypot(e.x-n.x,e.y-n.y,e.z-n.z);return Math.abs(o-2*Lt)<6e-4&&e.y<=vl(s)+Lt+.001&&n.y<=vl(r)+Lt+.001}function io(i,t){const e=i.balls;if(!(Zf(i)&&e.every(n=>Ai(n)===0))){for(const[n,s]of e.entries())n!==i.anchor&&Sd(s,i.arena??0,i.posts,i.openEdges,t);for(let n=0;n<e.length;n++)if(e[n].live)for(let s=n+1;s<e.length;s++)wd(e[n],e[s],n,s,i.arena??0,t);i.anchor!==void 0&&Ai(e[i.anchor])>0&&delete i.anchor}}function wd(i,t,e,n,s,r){if(!i.live||!t.live||i.out||t.out)return;const o=t.y-i.y,a=Math.hypot(t.x-i.x,t.z-i.z),l=Math.sqrt(Math.max(0,4*Lt*Lt-o*o));if(a>=l)return;const c=a?(t.x-i.x)/a:1,h=a?(t.z-i.z)/a:0,f=(l-a+5e-5)/2;i.x-=c*f,i.z-=h*f,t.x+=c*f,t.z+=h*f;const p=(i.vx-t.vx)*c+(i.vz-t.vz)*h;if(p>0){const m=p*(.957-.003*Math.min(p,9)),x=(i.vz-t.vz)*c-(i.vx-t.vx)*h,g=Bt(.039*x+.067*p*(i.side+t.side),-.1*p,.1*p),d=m*c-g*h,u=m*h+g*c;i.vx-=d,i.vz-=u,t.vx+=d,t.vz+=u;const v=(i.side-t.side)*.19;i.side-=v,t.side+=v;for(const _ of[i,t]){const M=_.roll*p*.34*(_===i?1:-1);_.vx+=M*c,_.vz+=M*h,_.roll*=.35,delete _.follow,delete _.skid}r&&p>.022&&r({kind:"glass",force:p,at:{x:i.x,z:i.z},pair:[e,n]})}for(const m of[i,t])m.x=Bt(m.x,Lt-ce,ce-Lt),m.z=Bt(m.z,Lt-ce,ce-Lt),m.vy||(m.y=ue(s,m.x,m.z)+Lt)}const Mc=i=>Zf(i)||i.balls.every((t,e)=>e===i.anchor||!t.live||t.out||Ai(t)<.01&&Yf(hi(t))&&t.y<=Lt+ue(i.arena??0,t.x,t.z)+.001);function Ed(i,t){const e=(Array.isArray(t)?t:t?[t]:[]).filter(o=>o.live&&!o.out),n=ce-Lt-.003,s=2*Lt+.004,r=[];for(const o of[!1,!0])for(const a of[-n,n]){const l=o?"z":"x",c=o?"x":"z",h=Bt(i[c],-n,n),f=p=>{if(Math.abs(p)>n)return;const m=o?{z:a,x:p}:{x:a,z:p};e.every(x=>En(m,x)>=s-1e-8)&&r.push(m)};f(h);for(const p of e){const m=Math.sqrt(Math.max(0,s*s-(p[l]-a)**2));f(p[c]-m),f(p[c]+m)}}return r.sort((o,a)=>En(o,i)-En(a,i))[0]}function so(i){delete i.anchor;const t=[];for(const[e,n]of i.balls.entries()){const s=n.out||i.openEdges&&Math.max(Math.abs(n.x),Math.abs(n.z))>ce,r=s?Ed(n,i.balls.filter(o=>o!==n)):n;s&&t.push(e),delete n.out,delete n.follow,delete n.skid,Object.assign(n,ri(r.x,r.z,n.live,i.arena))}return t}const yc=1200;function Kf(i,t,e,n=!0){const s={...i,balls:i.balls.map(m=>({...m}))},r=s.balls[t],o=[];let a=!1,l=!1,c=!1,h=!1;const f=new Set,p=m=>{m.pair?.includes(t)&&f.add(m.pair[0]+m.pair[1]-t),m.kind==="glass"&&!a&&(a=!0,h=l),m.kind==="wall"&&(l=!0)};yd(r,e,i.arena);for(let m=0;m<yc&&(io(s,p),hi(r)<ye&&(c=!0),n&&!a&&(!o.length||En(r,o[o.length-1])>.205)&&o.push({...r}),!Mc(s));m++);return so(s),{path:o,balls:s.balls,pot:Fn(r),hit:a,targets:[...f].filter(m=>m%2!==t%2),banked:l,beforeHit:h,entered:c}}const na=[{name:"Mira",arena:1,style:1,level:0},{name:"Kabir",arena:2,style:0,level:1},{name:"Tara",arena:5,style:2,level:2}],li=[{title:"The narrow gate",task:"Pot between the two posts."},{title:"Bend it in",task:"Use side spin to curve past the post and pot."},{title:"Off the wall",task:"Bank off the boundary before hitting Coral."}],Td=3,Te=(i=new Date)=>i.toISOString().slice(0,10);function Jf(i=Te()){let t=Number(i.replaceAll("-",""))>>>0;const e=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);return e(),e(),{day:i,index:Math.floor(e()*3),arena:Math.floor(e()*6),sign:e()<.5?-1:1,angle:e()*Math.PI*2,length:5.97+e()*.57,offset:(e()-.5)*.38,spread:.79+e()*.2}}function ph(i,t,e=0){if(i===2){const h=(ce-2.44+(t?3.1*(t.spread-.89):0))*(t?.sign??1),f=2*(t?.offset??0);return{arena:e,balls:[ri(h,3.6+f,!0,e),ri(h,-3.08+f+(t?t.length-6.25:0),!0,e)],posts:[]}}const n=t?.angle??0,s=Math.cos(n),r=Math.sin(n),o=t?.length??6.38,a=(h,f)=>({x:me.x+h*s+f*r,z:me.z+f*s-h*r,r:.41}),l=t?.spread??.78,c=t?.offset??0;return{arena:e,balls:[ri(me.x+r*o,me.z+s*o,!0,e),ri(me.x,me.z,!1,e)],posts:i===0?[a(c-l,o*.492),a(c+l,o*.492)]:[a(c,o*.541)]}}const bc=["Striker","Pot-first","Tactician"],xo=["Easy","Medium","Hard"],Ad=["Mango swirl","Monsoon jade","Gulal glass","Indigo eye","Lime twist","Sunset pearl"],Rd=me,Ml=15,Cd=1.55,Sc=2*Lt+.24;function Qf(i,t){const e=En(i,t);if(e>Sc||e<.001)return;const n=(i.x-t.x)/e,s=(i.z-t.z)/e,r=ce-Lt-.003,o=(l,c)=>Math.abs(c)<1e-10?1/0:(Math.sign(c)*r-l)/c,a=Math.min(Cd,o(i.x,n),o(i.z,s));if(!(a<.01))return{x:i.x+a*n,z:i.z+a*s}}function tu(i,t){const e=t.filter(a=>Fn(i.balls[a])),n=e.length?e:t,s=a=>e.length?i.balls[a].y:hi(i.balls[a]),r=Math.min(...n.map(s)),o=n.filter(a=>s(a)-r<=1e-8);return{first:o[o.length-1],tie:o.length>1,pots:e.length}}function eu(i,t,e,n,s){const r=t[n].length?3-t[n].length:0,o=t[n].shift()??i[n][0];return e[s].push(o),{from:n,to:s,id:o,slot:r}}function Pd(i,t){const{first:e,tie:n,pots:s}=tu(i,[t,1-t]);return{first:e,why:n?"Exact tie. The second throw wins.":s===1?"Only one striker settled in the pit.":s?"Both in. The deeper striker wins.":"Closer to the pit."}}const Ld=(i,t)=>Pd(i,t).first;class nu{constructor(t,e=0,n=0,s,r,o=0,a=[0,1,2],l=[r?.prize??3,4,6]){U(this,"receipt",globalThis.crypto?.randomUUID?.()??Date.now()+"-"+Math.random());U(this,"mode");U(this,"trial");U(this,"starter");U(this,"world",{balls:[ri(-Xs,ii),ri(Xs,ii,!1)],posts:[],openEdges:!0});U(this,"phase","aim");U(this,"active",0);U(this,"toss",0);U(this,"huntOpen",!1);U(this,"turn",1);U(this,"time",Ml);U(this,"left",0);U(this,"ticks",0);U(this,"winner",-1);U(this,"hit",!1);U(this,"entered",!1);U(this,"banked",!1);U(this,"bankFirst",!1);U(this,"result","");U(this,"detail","");U(this,"next",0);U(this,"onSound");U(this,"daily");U(this,"hunt");U(this,"leg",0);U(this,"comeback",!1);U(this,"spun",!1);U(this,"sets");U(this,"bank");U(this,"secured",[[],[]]);U(this,"claim");U(this,"bonus",!1);U(this,"flick");U(this,"onContact");U(this,"onRoll");U(this,"exits",[]);U(this,"bonusOwner",-1);U(this,"closeHit",!1);U(this,"usedSpan",!1);if(this.hunt=r,this.leg=o,this.mode=t,this.trial=e,this.starter=n,this.active=n,this.sets=Object.freeze([a,l].map(c=>Object.freeze(c.slice(0,3)))),this.bank=this.sets.map(c=>c.slice(1)),!this.challenge){this.world.balls.forEach((c,h)=>c.live=h===n);return}this.toss=2,t==="daily"&&(this.daily=Jf(s),this.trial=this.daily.index),this.left=Td,this.world=ph(this.trial,this.daily)}get resetting(){return this.bonusOwner!==-1}get tossing(){return this.opening||this.resetting}get bitta(){if(!(this.phase!=="aim"||!this.bonus||this.usedSpan||!this.closeHit||!this.hunting||this.challenge))return Qf(this.current,this.target)}takeBitta(){const t=this.bitta;return t?(Object.assign(this.current,ri(t.x,t.z,!0,this.world.arena)),this.usedSpan=!0,!0):!1}line(t){for(const e of dd[t]){const n=ri(e,ii,!0,this.world.arena);if(this.world.balls.every((s,r)=>r===t||!s.live||En(n,s)>=.49))return n}throw Error("No free toss mark")}get opening(){return this.toss<2}get challenge(){return this.mode==="trial"||this.mode==="daily"}get timed(){return!this.challenge&&this.mode!=="lesson"}get striker(){return this.active}get targetIndex(){return 1-this.active}get current(){return this.world.balls[this.striker]}get qualifying(){return!this.challenge&&!this.opening&&!this.huntOpen}get hunting(){return this.challenge?this.trial===2:this.huntOpen&&!this.tossing}get target(){return this.hunting?this.world.balls[this.targetIndex]:Rd}get bearing(){return Md(this.current,this.target)}get view(){return this.tossing?this.bearing-Bt(this.bearing,-Math.atan2(Xs,ii-me.z),Math.atan2(Xs,ii-me.z)):this.mode==="lesson"?this.bearing:this.bearing+(this.hunting?-.18*(this.daily?.sign??1):this.trial===1&&this.challenge?0:.08)}get opponent(){if(this.mode==="cup")return na[this.trial];if(this.hunt)return{...this.hunt,level:Math.max(0,this.hunt.level-this.hunt.legs+1+this.leg)}}get ai(){return this.mode!=="local"&&!this.challenge&&this.active===1}get stars(){return this.challenge&&this.winner===0?1+this.left:0}leftOn(t){return 3-this.secured[1-t].length}name(t=this.active){return this.mode==="local"?["P1","P2"][t]:t?this.opponent?.name??"Rival":"You"}setCourt(t){if(this.phase!=="aim"||this.turn!==1||this.ticks)throw Error("Court already in play");this.world.arena=t;for(const e of this.world.balls)e.y=ue(t,e.x,e.z)+Lt;return this}spinReady(t){return!this.challenge||this.trial!==1||this.spun||Math.abs(t)>=.12}shoot(t){if(this.phase!=="aim"||t.power<.04)return!1;this.spun||(this.spun=Math.abs(t.side)>=.12),this.hit=this.banked=this.bankFirst=this.entered=!1,this.bonus=!1,this.claim=void 0,this.phase="rolling",this.ticks=0,this.exits=[];const e=this.world.balls[this.targetIndex];return this.flick=vo(this.current,{...t,loft:this.tossing?t.loft:0},e?.live?e:void 0,this.world.arena),!0}driveFinger(){if(this.flick&&this.flick.tick<no){const t=this.flick;if(t.tick++,t.tick<Ce)return!0;if(t.tick===Ce){if(!Xf(this.current,t))throw Error("Invalid finger contact");return this.onContact?.(t),this.onRoll?.(this.world.balls,this.turn),!0}}return!1}advance(t){if(this.phase==="aim"&&this.timed)this.time=Math.max(0,this.time-t),this.time<=1e-6&&(this.hit=this.bonus=!1,this.claim=void 0,this.resetting?this.shoot({angle:this.bearing,power:.46,loft:.25,roll:0,side:0}):this.resolve(!0));else if(this.phase==="rolling"){if(this.driveFinger())return;io(this.world,e=>{e.kind==="wall"&&(this.banked=!0),!this.qualifying&&e.pair?.includes(this.striker)&&e.pair.includes(this.targetIndex)&&(this.hit||(this.bankFirst=this.banked),this.hit=!0),this.onSound?.(e)}),this.onRoll?.(this.world.balls,this.turn),hi(this.current)<ye&&(this.entered=!0),this.ticks++,this.hit&&this.hunting&&(this.challenge?this.bankFirst:!this.bank[this.targetIndex].length)?(this.challenge||this.capture(),this.phase="knockout",this.time=this.challenge?.57:.82):(Mc(this.world)||this.ticks>=yc)&&(this.exits=so(this.world),this.resolve(!1))}else this.phase==="knockout"?(io(this.world),this.onRoll?.(this.world.balls,this.turn),this.time-=t,this.time<=0&&(so(this.world),this.resolve(!1))):this.phase==="report"&&(this.time-=t,this.time<=0&&(this.mode==="local"&&this.next!==this.active?this.phase="pass":this.ready()))}ready(){this.phase!=="pass"&&this.phase!=="report"||(this.active=this.next,this.turn++,this.phase="aim",this.time=Ml,this.claim=void 0,this.flick=void 0,this.exits=[],this.tossing&&Object.assign(this.current,this.line(this.active)),this.resetting&&(this.world.anchor=this.bonusOwner))}finishOpening(t){const{first:e,tie:n,pots:s}=tu(this.world,t);this.next=e,this.huntOpen=s>0;const r=this.name(e);this.huntOpen?(this.result=r+(r==="You"?" hunt first":" hunts first"),this.detail=n?"Equal depth. Last tied toss wins.":s===1?"One striker in the pit.":"Deepest in the pit."):(this.result="Qualifying · "+r+" first",this.detail=n?"Tied. Last tied thrower tries to sink first.":"Closest tries to sink first. No captures yet.")}finishQualifying(t){this.hit=this.bonus=!1,this.claim=void 0,!t&&Fn(this.current)?(this.huntOpen=!0,this.next=this.active,this.result="Hunt unlocked",this.detail=this.name()+(this.name()==="You"?" hunt first.":" hunts first.")+" Everyone can hunt now."):(this.result=t?"Time’s up · Qualifying":"Still qualifying",this.detail=this.name(this.next)+(this.name(this.next)==="You"?" try":" tries")+" to sink next. No captures yet.")}capture(){this.claim||!this.hunting||this.challenge||!this.hit||(this.claim=eu(this.sets,this.bank,this.secured,this.targetIndex,this.active),this.leftOn(0)===1&&this.leftOn(1)===3&&(this.comeback=!0))}end(t,e,n){this.winner=t,this.phase="end",this.result=e,this.detail=n}resolve(t){const e=this.active,n=1-e,s=this.current;if(this.challenge){if(this.left--,this.trial===2?this.hit&&this.bankFirst:Fn(s)&&this.spinReady(0)){this.end(0,"Trick shot!",li[this.trial].title);return}if(!this.left){this.end(1,"Out of flicks",li[this.trial].task);return}(this.trial===2||Fn(s))&&(this.world=ph(this.trial,this.daily,this.world.arena)),this.result=this.left===1?"One flick left":"Two flicks left",this.detail=li[this.trial].task,this.next=0,this.phase="report",this.time=1.4;return}this.next=n;let r=1.2;if(this.resetting)this.next=this.bonusOwner,this.bonusOwner=-1,this.bonus=!0,this.result=this.mode!=="local"&&!this.next?"Your bonus turn!":this.name(this.next)+" · Bonus turn!",this.detail="Return settled. Play from the new positions.",r=1.52;else if(this.opening)this.toss++,this.opening?(this.result=t?"Time’s up":Fn(s)?"In the pit":"Toss settled",this.detail=n===0&&this.mode!=="local"?"Your toss next.":this.name(n)+" to toss."):(this.finishOpening([this.starter,1-this.starter]),r=2);else if(this.qualifying)this.finishQualifying(t),r=1.82;else if(this.hunting&&this.hit&&!t){if(this.capture(),this.leftOn(n)===0){this.world.balls[n].live=!1,this.end(e,this.mode==="lesson"?"Lesson complete":this.name(e)+(this.mode!=="local"&&!e?" win!":" wins!"),"Final striker captured");return}this.closeHit=En(s,this.world.balls[n])<=Sc,this.usedSpan=!1,Fn(this.world.balls[n])?(this.bonusOwner=e,this.result="Pit reset",this.detail="One claimed. "+this.name(n)+" must toss before the bonus shot.",r=2.15):(this.bonus=!0,this.next=e,this.result=(this.ai||this.mode==="local"?this.name()+" · ":"")+"Bonus turn!",this.detail=this.ai?this.bank[n].length?"Your rival secured one bank marble.":"Your bank is empty. One more hit ends the match.":this.bank[n].length?"One bank marble claimed. Shoot again.":"Bank empty. One more hit wins.",r=1.52)}else this.result=t?"Time’s up":"Missed",this.detail=n===0&&this.mode!=="local"?"Your turn to hunt.":this.name(n)+" to hunt.";this.exits.length&&(this.detail+=" Out of bounds. Returned to the nearest edge.",r+=.75),this.phase="report",this.time=r}}function Id(i,t,e,n){const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296);if(i.resetting)return{power:.53+t*.055,angle:i.bearing+(i.current.x<0?1:-1)*(.69+s()*.23),loft:.18,side:0,roll:0};if(i.mode==="lesson"&&!i.qualifying)return{power:i.opening?.39:.18,angle:i.bearing+(i.opening?.19:1.65),loft:i.opening?.25:0,side:0,roll:0};const r=En(i.current,i.target),o=i.hunting,a=md(i.world.arena??0,i.current,i.target),l=Math.sqrt(2*(a+.11)*r),c=_d(l)+.016,h=e===0?1:e===1?-1:0;let f=-1/0,p={power:c,angle:i.bearing,loft:0,side:0,roll:0};for(let x=0;x<9+t*6;x++){const d=x>=4&&(e===2||x%3===0)?(s()-.5)*(e===2?1.5:1):0,u=l>zf*.98?1:o?.28*h:-.11+.18*h,v=i.opening?Bt(.31+.13*h+(s()-.5)*.29):0,_=o?.22+h*.06:u*-.14,M=Bt(c+_+(x===0?0:(s()-.5)*.23),.14,1),b=i.bearing-d*Bt(.076*r,.09,.48)+(x===0?0:(s()-.5)*.22),w={power:M,angle:b,side:d,roll:u,loft:v},C=Kf(i.world,i.striker,w,!1),I=C.balls[i.striker],T=C.balls[i.targetIndex],A=En(I,T),k=i.qualifying?(C.pot?100:0)-hi(I)*4-Math.abs(M-c)*2:o?(C.targets.length?90+C.targets.length*4:0)-A+M*(e===0?2:.36):(C.pot?70:0)-Math.abs(hi(I)-ye)*2-Math.abs(M-c-_)*7-(Fn(T)?24:0)-(C.hit&&e===1?3:0),X=(i.toss===1&&Ld({...i.world,balls:C.balls},i.starter)===i.active?95:0)+k+(i.qualifying?-.33*Math.abs(d):e===2?Math.abs(d)*.53+(o?0:A*.12):-.32*Math.abs(d));X>f&&(p=w,f=X)}const m=()=>s()+s()-1;return p.angle+=m()*[.49,.28,.175][t]*(o?.86:1),p.power=Bt(p.power+m()*[.25,.15,.1][t],.14,1),p}const{sin:ws,cos:gr,PI:Dd}=Math,vr=Dd*2;function Ud(i){return()=>(i=i*16807%2147483647,i/2147483647)}function wc(i,t){const e=Ud(t);function n(c,h,f,p,m,x,g=1,d=0){const u=[c-p/2,h-m/2,f],v=[c+p/2,h-m/2,f],_=[c-p/2+d,h+m/2,f],M=[c+p/2+d,h+m/2,f];i(u,v,M,x,g),i(u,M,_,x,g)}function s(c,h,f,p,m,x=!1){const g=p*(x?.49:.42);for(let d=0;d<3;d++){const u=2+(e()*2|0)-(d===2?1:0);let v=c-p*(u*.51+.3*(d%2));for(let _=0;_<u;_++){const M=p*(.71+e()*.45),b=v+M/2,w=h+g*d;n(b,w,f,M+.013,g*1.04,m,.56),n(b,w+.008,f+.005,M-.014,g*.85,m,.69+e()*.47),n(b,w+g*.39,f+.009,M*.82,g*.085,m,1.38),v+=M}}}function r(c,h,f,p,m,x){i([c-p/2,h,f],[c+p/2,h,f],[c+p/2+m*.54,h-m,f],x,.53),i([c-p/2,h,f],[c+p/2+m*.54,h-m,f],[c-p/2+m*.54,h-m,f],x,.53)}function o(c,h,f,p,m,x,g,d=8){const u=[c-p*.16,h+m*.79,f],v=[c+p*.06,h-m*.7,f],_=Array.from({length:d},(M,b)=>{const w=b*vr/d,C=.71+.4*e();return[c+p*gr(w)*C,h+(.57*e()-.23)*m,f+x*ws(w)*C]});for(let M=0;M<d;M++){const b=_[M],w=_[(M+1)%d],C=.92-.24*gr((M+.5)*vr/d)+e()*.25;i(b,w,u,g,C),i(w,b,v,g,.48*C);const I=[b[0]*.72+w[0]*.28,b[1]+m*.23,b[2]*.72+w[2]*.28],T=[c+(b[0]-c)*1.27,b[1]-.34*m,f+(b[2]-f)*1.27];i(I,T,[(c+b[0])*.5,h+m*.26,(f+b[2])*.5],g,C*.87)}}function a(c,h,f,p,m,x=13){for(let g=0;g<x;g++){const d=g*2.4+c,u=p*(.55+e()*.55),v=u*(.064+.072*e()),_=gr(d)*u,M=ws(d)*u,b=[c,h,f],w=[c+_*.27,h+u*.66,f+M*.27],C=[c+_*.7,h+u*(.53+.43*ws(d*.44)),f+M*.7];for(const I of[-1,1]){const T=[w[0]+v*ws(d)*I,w[1]-.09*u,w[2]-v*gr(d)*I],A=(I>0?.95:.58)+e()*.42;i(b,T,w,m,.69*A),i(w,T,C,m,A)}}}function l(c,h,f,p,m,x,g=10){for(let d=0;d<g;d++){const u=v=>[c+p*gr(v*vr/g),h+m*ws(v*vr/g),f];i([c,h,f],u(d),u(d+1),x,1+.14*ws(d*vr/g))}}return{r:e,panel:n,patch:s,shade:r,crown:o,leaves:a,disk:l}}function Nd(i,t,e){const{r:n,panel:s,shade:r,leaves:o}=wc(i,2591),a=2.28;s(t,1.24,e,3.41,1.91,"#694933"),s(t,1.85,e+.016,3.47,.7,"#3c3a32");for(let h=-7;h<=7;h++){const f=t+h*.22;s(f,.715,e+.024,.21,.77,h%3?"#389898":"#368182",.81+.31*n())}for(const h of[-1.71,-.34,1.72]){s(t+h,1.18,e+.62,.115,2.18,"#724428"),s(t+h-.025,1.18,e+.63,.033,2.16,"#c0864b");for(const f of[.86,1.9])s(t+h,f,e+.64,.134,.064,"#e9b36a")}s(t,1.11,e+.05,3.51,.09,"#d89858"),r(t,1.04,e+.058,3.48,.15,"#267671"),s(t,2.04,e+.7,4.17,.19,"#72462e");const l=h=>[t+h*a,2.17,e+.95],c=h=>[t+h*1.39,3.02,e-.31];for(let h=-15;h<15;h++){const f=h/15,p=(h+1)/15,m=l(f),x=l(p),g=c(f),d=c(p),u=.7+.45*n();i(m,x,d,"#ce924d",u),i(m,d,g,"#d49e59",u),i(m,x,[m[0]+.094,m[1]-.13-n()*.17,m[2]+.043],"#ac6e39",u),i(m,[x[0],2.15,x[2]],[d[0],d[1]+.04,d[2]],"#f7cc77",.93)}for(const h of[-1,1])i(l(h),c(h),[t+a*h,2.17,e-2.09],"#8e6035"),o(t+h*1.95,.24,e+.72,.99,"#5c823e")}const Ec="180",kd=0,mh=1,Fd=2,iu=1,Od=2,xi=3,Yi=0,vn=1,Je=2,Gi=0,Ks=1,yl=2,gh=3,vh=4,Bd=5,os=100,zd=101,Hd=102,Vd=103,Gd=104,Wd=200,$d=201,Xd=202,qd=203,bl=204,Sl=205,Yd=206,jd=207,Zd=208,Kd=209,Jd=210,Qd=211,t0=212,e0=213,n0=214,wl=0,El=1,Tl=2,nr=3,Al=4,Rl=5,Cl=6,Pl=7,Tc=0,i0=1,s0=2,Wi=0,r0=1,a0=2,o0=3,l0=4,c0=5,h0=6,f0=7,su=300,ir=301,sr=302,Ll=303,Il=304,Mo=306,Dl=1e3,us=1001,Ul=1002,Tn=1003,u0=1004,da=1005,zn=1006,Po=1007,ds=1008,fi=1009,ru=1010,au=1011,Wr=1012,Ac=1013,xs=1014,ai=1015,ia=1016,Rc=1017,Cc=1018,$r=1020,ou=35902,lu=35899,cu=1021,hu=1022,Yn=1023,Xr=1026,qr=1027,Pc=1028,Lc=1029,fu=1030,Ic=1031,Dc=1033,$a=33776,Xa=33777,qa=33778,Ya=33779,Nl=35840,kl=35841,Fl=35842,Ol=35843,Bl=36196,zl=37492,Hl=37496,Vl=37808,Gl=37809,Wl=37810,$l=37811,Xl=37812,ql=37813,Yl=37814,jl=37815,Zl=37816,Kl=37817,Jl=37818,Ql=37819,tc=37820,ec=37821,nc=36492,ic=36494,sc=36495,rc=36283,ac=36284,oc=36285,lc=36286,d0=3200,p0=3201,uu=0,m0=1,zi="",un="srgb",rr="srgb-linear",ro="linear",ve="srgb",Es=7680,_h=519,g0=512,v0=513,_0=514,du=515,x0=516,M0=517,y0=518,b0=519,cc=35044,Si=35048,xh="300 es",oi=2e3,ao=2001;class cr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lo=Math.PI/180,hc=180/Math.PI;function $i(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function S0(i,t){return(i%t+t)%t}function Io(i,t,e){return(1-e)*i+e*t}function si(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Jt{constructor(t=0,e=0){Jt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ci{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const p=r[o+0],m=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=m,t[e+2]=x,t[e+3]=g;return}if(f!==g||l!==p||c!==m||h!==x){let d=1-a;const u=l*p+c*m+h*x+f*g,v=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){const b=Math.sqrt(_),w=Math.atan2(b,u*v);d=Math.sin(d*w)/b,a=Math.sin(a*w)/b}const M=a*v;if(l=l*d+p*M,c=c*d+m*M,h=h*d+x*M,f=f*d+g*M,d===1-a){const b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],p=r[o+1],m=r[o+2],x=r[o+3];return t[e]=a*x+h*f+l*m-c*p,t[e+1]=l*x+h*p+c*f-a*m,t[e+2]=c*x+h*m+a*p-l*f,t[e+3]=h*x-a*f-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),p=l(n/2),m=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*m*x,this._y=c*m*f-p*h*x,this._z=c*h*x+p*m*f,this._w=c*h*f-p*m*x;break;case"YXZ":this._x=p*h*f+c*m*x,this._y=c*m*f-p*h*x,this._z=c*h*x-p*m*f,this._w=c*h*f+p*m*x;break;case"ZXY":this._x=p*h*f-c*m*x,this._y=c*m*f+p*h*x,this._z=c*h*x+p*m*f,this._w=c*h*f-p*m*x;break;case"ZYX":this._x=p*h*f-c*m*x,this._y=c*m*f+p*h*x,this._z=c*h*x-p*m*f,this._w=c*h*f+p*m*x;break;case"YZX":this._x=p*h*f+c*m*x,this._y=c*m*f+p*h*x,this._z=c*h*x-p*m*f,this._w=c*h*f-p*m*x;break;case"XZY":this._x=p*h*f-c*m*x,this._y=c*m*f-p*h*x,this._z=c*h*x+p*m*f,this._w=c*h*f+p*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=n+a+f;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>f){const m=2*Math.sqrt(1+n-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){const m=2*Math.sqrt(1+a-n-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(t=0,e=0,n=0){J.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Do.copy(this).projectOnVector(t),this.sub(Do)}reflect(t){return this.sub(Do.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Do=new J,Mh=new ci;class Qt{constructor(t,e,n,s,r,o,a,l,c){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],m=n[5],x=n[8],g=s[0],d=s[3],u=s[6],v=s[1],_=s[4],M=s[7],b=s[2],w=s[5],C=s[8];return r[0]=o*g+a*v+l*b,r[3]=o*d+a*_+l*w,r[6]=o*u+a*M+l*C,r[1]=c*g+h*v+f*b,r[4]=c*d+h*_+f*w,r[7]=c*u+h*M+f*C,r[2]=p*g+m*v+x*b,r[5]=p*d+m*_+x*w,r[8]=p*u+m*M+x*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,p=a*l-h*r,m=c*r-o*l,x=e*f+n*p+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return t[0]=f*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=p*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=m*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Uo.makeScale(t,e)),this}rotate(t){return this.premultiply(Uo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Uo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Uo=new Qt;function pu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function w0(){const i=oo("canvas");return i.style.display="block",i}const yh={};function Yr(i){i in yh||(yh[i]=!0,console.warn(i))}function E0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const bh=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){const i={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rr]:{primaries:t,whitePoint:n,transfer:ro,toXYZ:bh,fromXYZ:Sh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:bh,fromXYZ:Sh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}const fe=T0();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ts;class A0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=oo("canvas")),Ts.width=t.width,Ts.height=t.height;const s=Ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=oo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let R0=0;class Uc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(No(s[o].image)):r.push(No(s[o]))}else r=No(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function No(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?A0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let C0=0;const ko=new J;class qe extends cr{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,n=us,s=us,r=zn,o=ds,a=Yn,l=fi,c=qe.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=$i(),this.name="",this.source=new Uc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ko).x}get height(){return this.source.getSize(ko).y}get depth(){return this.source.getSize(ko).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dl:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case Ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dl:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case Ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=su;qe.DEFAULT_ANISOTROPY=1;class Ue{constructor(t=0,e=0,n=0,s=1){Ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],m=l[5],x=l[9],g=l[2],d=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-g)<.01&&Math.abs(x-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+g)<.1&&Math.abs(x+d)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,M=(m+1)/2,b=(u+1)/2,w=(h+p)/4,C=(f+g)/4,I=(x+d)/4;return _>M&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=C/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=I/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=C/r,s=I/r),this.set(n,s,r,e),this}let v=Math.sqrt((d-x)*(d-x)+(f-g)*(f-g)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(d-x)/v,this.y=(f-g)/v,this.z=(p-h)/v,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class P0 extends cr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new qe(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Uc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ms extends P0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class mu extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class L0 extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bs{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(t.matrixWorld),this.union(pa)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),ma.subVectors(this.max,_r),As.subVectors(t.a,_r),Rs.subVectors(t.b,_r),Cs.subVectors(t.c,_r),Pi.subVectors(Rs,As),Li.subVectors(Cs,Rs),Ji.subVectors(As,Cs);let e=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Ji.z,Ji.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Ji.z,0,-Ji.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Ji.y,Ji.x,0];return!Fo(e,As,Rs,Cs,ma)||(e=[1,0,0,0,1,0,0,0,1],!Fo(e,As,Rs,Cs,ma))?!1:(ga.crossVectors(Pi,Li),e=[ga.x,ga.y,ga.z],Fo(e,As,Rs,Cs,ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const di=[new J,new J,new J,new J,new J,new J,new J,new J],Vn=new J,pa=new bs,As=new J,Rs=new J,Cs=new J,Pi=new J,Li=new J,Ji=new J,_r=new J,ma=new J,ga=new J,Qi=new J;function Fo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);const a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const I0=new bs,xr=new J,Oo=new J;class sa{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):I0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);const e=xr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(Oo)),this.expandByPoint(xr.copy(t.center).sub(Oo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const pi=new J,Bo=new J,va=new J,Ii=new J,zo=new J,_a=new J,Ho=new J;class D0{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Bo.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(Bo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(va),a=Ii.dot(this.direction),l=-Ii.dot(va),c=Ii.lengthSq(),h=Math.abs(1-o*o);let f,p,m,x;if(h>0)if(f=o*l-a,p=o*a-l,x=r*h,f>=0)if(p>=-x)if(p<=x){const g=1/h;f*=g,p*=g,m=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p<=-x?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c):p<=x?(f=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Bo).addScaledVector(va,p),m}intersectSphere(t,e){pi.subVectors(t.center,this.origin);const n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){zo.subVectors(e,t),_a.subVectors(n,t),Ho.crossVectors(zo,_a);let o=this.direction.dot(Ho),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,t);const l=a*this.direction.dot(_a.crossVectors(Ii,_a));if(l<0)return null;const c=a*this.direction.dot(zo.cross(Ii));if(c<0||l+c>o)return null;const h=-a*Ii.dot(Ho);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Se{constructor(t,e,n,s,r,o,a,l,c,h,f,p,m,x,g,d){Se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,p,m,x,g,d)}set(t,e,n,s,r,o,a,l,c,h,f,p,m,x,g,d){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=p,u[3]=m,u[7]=x,u[11]=g,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const p=o*h,m=o*f,x=a*h,g=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+x*c,e[5]=p-g*c,e[9]=-a*l,e[2]=g-p*c,e[6]=x+m*c,e[10]=o*l}else if(t.order==="YXZ"){const p=l*h,m=l*f,x=c*h,g=c*f;e[0]=p+g*a,e[4]=x*a-m,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-x,e[6]=g+p*a,e[10]=o*l}else if(t.order==="ZXY"){const p=l*h,m=l*f,x=c*h,g=c*f;e[0]=p-g*a,e[4]=-o*f,e[8]=x+m*a,e[1]=m+x*a,e[5]=o*h,e[9]=g-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const p=o*h,m=o*f,x=a*h,g=a*f;e[0]=l*h,e[4]=x*c-m,e[8]=p*c+g,e[1]=l*f,e[5]=g*c+p,e[9]=m*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const p=o*l,m=o*c,x=a*l,g=a*c;e[0]=l*h,e[4]=g-p*f,e[8]=x*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*f+x,e[10]=p-g*f}else if(t.order==="XZY"){const p=o*l,m=o*c,x=a*l,g=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+g,e[5]=o*h,e[9]=m*f-x,e[2]=x*f-m,e[6]=a*h,e[10]=g*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(U0,t,N0)}lookAt(t,e,n){const s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Di.crossVectors(n,Mn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Di.crossVectors(n,Mn)),Di.normalize(),xa.crossVectors(Mn,Di),s[0]=Di.x,s[4]=xa.x,s[8]=Mn.x,s[1]=Di.y,s[5]=xa.y,s[9]=Mn.y,s[2]=Di.z,s[6]=xa.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],m=n[13],x=n[2],g=n[6],d=n[10],u=n[14],v=n[3],_=n[7],M=n[11],b=n[15],w=s[0],C=s[4],I=s[8],T=s[12],A=s[1],k=s[5],z=s[9],X=s[13],et=s[2],nt=s[6],st=s[10],at=s[14],it=s[3],mt=s[7],yt=s[11],Et=s[15];return r[0]=o*w+a*A+l*et+c*it,r[4]=o*C+a*k+l*nt+c*mt,r[8]=o*I+a*z+l*st+c*yt,r[12]=o*T+a*X+l*at+c*Et,r[1]=h*w+f*A+p*et+m*it,r[5]=h*C+f*k+p*nt+m*mt,r[9]=h*I+f*z+p*st+m*yt,r[13]=h*T+f*X+p*at+m*Et,r[2]=x*w+g*A+d*et+u*it,r[6]=x*C+g*k+d*nt+u*mt,r[10]=x*I+g*z+d*st+u*yt,r[14]=x*T+g*X+d*at+u*Et,r[3]=v*w+_*A+M*et+b*it,r[7]=v*C+_*k+M*nt+b*mt,r[11]=v*I+_*z+M*st+b*yt,r[15]=v*T+_*X+M*at+b*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],m=t[14],x=t[3],g=t[7],d=t[11],u=t[15];return x*(+r*l*f-s*c*f-r*a*p+n*c*p+s*a*m-n*l*m)+g*(+e*l*m-e*c*p+r*o*p-s*o*m+s*c*h-r*l*h)+d*(+e*c*f-e*a*m-r*o*f+n*o*m+r*a*h-n*c*h)+u*(-s*a*h-e*l*f+e*a*p+s*o*f-n*o*p+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],m=t[11],x=t[12],g=t[13],d=t[14],u=t[15],v=f*d*c-g*p*c+g*l*m-a*d*m-f*l*u+a*p*u,_=x*p*c-h*d*c-x*l*m+o*d*m+h*l*u-o*p*u,M=h*g*c-x*f*c+x*a*m-o*g*m-h*a*u+o*f*u,b=x*f*l-h*g*l-x*a*p+o*g*p+h*a*d-o*f*d,w=e*v+n*_+s*M+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return t[0]=v*C,t[1]=(g*p*r-f*d*r-g*s*m+n*d*m+f*s*u-n*p*u)*C,t[2]=(a*d*r-g*l*r+g*s*c-n*d*c-a*s*u+n*l*u)*C,t[3]=(f*l*r-a*p*r-f*s*c+n*p*c+a*s*m-n*l*m)*C,t[4]=_*C,t[5]=(h*d*r-x*p*r+x*s*m-e*d*m-h*s*u+e*p*u)*C,t[6]=(x*l*r-o*d*r-x*s*c+e*d*c+o*s*u-e*l*u)*C,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*m+e*l*m)*C,t[8]=M*C,t[9]=(x*f*r-h*g*r-x*n*m+e*g*m+h*n*u-e*f*u)*C,t[10]=(o*g*r-x*a*r+x*n*c-e*g*c-o*n*u+e*a*u)*C,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*m-e*a*m)*C,t[12]=b*C,t[13]=(h*g*s-x*f*s+x*n*p-e*g*p-h*n*d+e*f*d)*C,t[14]=(x*a*s-o*g*s-x*n*l+e*g*l+o*n*d-e*a*d)*C,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*p+e*a*p)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,p=r*c,m=r*h,x=r*f,g=o*h,d=o*f,u=a*f,v=l*c,_=l*h,M=l*f,b=n.x,w=n.y,C=n.z;return s[0]=(1-(g+u))*b,s[1]=(m+M)*b,s[2]=(x-_)*b,s[3]=0,s[4]=(m-M)*w,s[5]=(1-(p+u))*w,s[6]=(d+v)*w,s[7]=0,s[8]=(x+_)*C,s[9]=(d-v)*C,s[10]=(1-(p+g))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ps.set(s[0],s[1],s[2]).length();const o=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gn.copy(this);const c=1/r,h=1/o,f=1/a;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,e.setFromRotationMatrix(Gn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=oi,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),m=(n+s)/(n-s);let x,g;if(l)x=r/(o-r),g=o*r/(o-r);else if(a===oi)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ao)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=oi,l=!1){const c=this.elements,h=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),m=-(n+s)/(n-s);let x,g;if(l)x=1/(o-r),g=o/(o-r);else if(a===oi)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===ao)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ps=new J,Gn=new Se,U0=new J(0,0,0),N0=new J(1,1,1),Di=new J,xa=new J,Mn=new J,wh=new Se,Eh=new ci;class ui{constructor(t=0,e=0,n=0,s=ui.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ui.DEFAULT_ORDER="XYZ";class gu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let k0=0;const Th=new J,Ls=new ci,mi=new Se,Ma=new J,Mr=new J,F0=new J,O0=new ci,Ah=new J(1,0,0),Rh=new J(0,1,0),Ch=new J(0,0,1),Ph={type:"added"},B0={type:"removed"},Is={type:"childadded",child:null},Vo={type:"childremoved",child:null};class Ye extends cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ye.DEFAULT_UP.clone();const t=new J,e=new ui,n=new ci,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new Qt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=Ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(Ah,t)}rotateY(t){return this.rotateOnAxis(Rh,t)}rotateZ(t){return this.rotateOnAxis(Ch,t)}translateOnAxis(t,e){return Th.copy(t).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ah,t)}translateY(t){return this.translateOnAxis(Rh,t)}translateZ(t){return this.translateOnAxis(Ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ma.copy(t):Ma.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Mr,Ma,this.up):mi.lookAt(Ma,Mr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(mi),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ph),Is.child=t,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(B0),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ph),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,F0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,O0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),m=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ye.DEFAULT_UP=new J(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new J,gi=new J,Go=new J,vi=new J,Ds=new J,Us=new J,Lh=new J,Wo=new J,$o=new J,Xo=new J,qo=new Ue,Yo=new Ue,jo=new Ue;class On{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),gi.subVectors(n,e),Go.subVectors(t,e);const o=Wn.dot(Wn),a=Wn.dot(gi),l=Wn.dot(Go),c=gi.dot(gi),h=gi.dot(Go),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const p=1/f,m=(c*l-a*h)*p,x=(o*h-a*l)*p;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return qo.setScalar(0),Yo.setScalar(0),jo.setScalar(0),qo.fromBufferAttribute(t,e),Yo.fromBufferAttribute(t,n),jo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(qo,r.x),o.addScaledVector(Yo,r.y),o.addScaledVector(jo,r.z),o}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),gi.subVectors(t,e),Wn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Wn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return On.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return On.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return On.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return On.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return On.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ds.subVectors(s,n),Us.subVectors(r,n),Wo.subVectors(t,n);const l=Ds.dot(Wo),c=Us.dot(Wo);if(l<=0&&c<=0)return e.copy(n);$o.subVectors(t,s);const h=Ds.dot($o),f=Us.dot($o);if(h>=0&&f<=h)return e.copy(s);const p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ds,o);Xo.subVectors(t,r);const m=Ds.dot(Xo),x=Us.dot(Xo);if(x>=0&&m<=x)return e.copy(r);const g=m*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(Us,a);const d=h*x-m*f;if(d<=0&&f-h>=0&&m-x>=0)return Lh.subVectors(r,s),a=(f-h)/(f-h+(m-x)),e.copy(s).addScaledVector(Lh,a);const u=1/(d+g+p);return o=g*u,a=p*u,e.copy(n).addScaledVector(Ds,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ya={h:0,s:0,l:0};function Zo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=S0(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zo(o,r,t+1/3),this.g=Zo(o,r,t),this.b=Zo(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){const n=vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return fe.workingToColorSpace(sn.copy(this),t),Math.round(oe(sn.r*255,0,255))*65536+Math.round(oe(sn.g*255,0,255))*256+Math.round(oe(sn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(sn.copy(this),e);const n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=un){fe.workingToColorSpace(sn.copy(this),t);const e=sn.r,n=sn.g,s=sn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(ya);const n=Io(Ui.h,ya.h,e),s=Io(Ui.s,ya.s,e),r=Io(Ui.l,ya.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new Zt;Zt.NAMES=vu;let z0=0;class hr extends cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=Ks,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bl,this.blendDst=Sl,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==Yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bl&&(n.blendSrc=this.blendSrc),this.blendDst!==Sl&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class jn extends hr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ze=new J,ba=new Jt;let H0=0;class Ne{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cc,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=si(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=si(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=si(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cc&&(t.usage=this.usage),t}}class _u extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xu extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}}let V0=0;const Ln=new Se,Ko=new Ye,Ns=new J,yn=new bs,yr=new bs,Xe=new J;class Be extends cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pu(t)?xu:_u)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Ko.lookAt(t),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(yn.min,yr.min),yn.expandByPoint(Xe),Xe.addVectors(yn.max,yr.max),yn.expandByPoint(Xe)):(yn.expandByPoint(yr.min),yn.expandByPoint(yr.max))}yn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xe.fromBufferAttribute(a,c),l&&(Ns.fromBufferAttribute(t,c),Xe.add(Ns)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new J,l[I]=new J;const c=new J,h=new J,f=new J,p=new Jt,m=new Jt,x=new Jt,g=new J,d=new J;function u(I,T,A){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,A),p.fromBufferAttribute(r,I),m.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),h.sub(c),f.sub(c),m.sub(p),x.sub(p);const k=1/(m.x*x.y-x.x*m.y);isFinite(k)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(k),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(k),a[I].add(g),a[T].add(g),a[A].add(g),l[I].add(d),l[T].add(d),l[A].add(d))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,T=v.length;I<T;++I){const A=v[I],k=A.start,z=A.count;for(let X=k,et=k+z;X<et;X+=3)u(t.getX(X+0),t.getX(X+1),t.getX(X+2))}const _=new J,M=new J,b=new J,w=new J;function C(I){b.fromBufferAttribute(s,I),w.copy(b);const T=a[I];_.copy(T),_.sub(b.multiplyScalar(b.dot(T))).normalize(),M.crossVectors(w,T);const k=M.dot(l[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,k)}for(let I=0,T=v.length;I<T;++I){const A=v[I],k=A.start,z=A.count;for(let X=k,et=k+z;X<et;X+=3)C(t.getX(X+0)),C(t.getX(X+1)),C(t.getX(X+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const s=new J,r=new J,o=new J,a=new J,l=new J,c=new J,h=new J,f=new J;if(t)for(let p=0,m=t.count;p<m;p+=3){const x=t.getX(p+0),g=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,d),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h);let m=0,x=0;for(let g=0,d=l.length;g<d;g++){a.isInterleavedBufferAttribute?m=l[g]*a.data.stride+a.offset:m=l[g]*h;for(let u=0;u<h;u++)p[x++]=c[m++]}return new Ne(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){const p=c[h],m=t(p,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){const m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let p=0,m=f.length;p<m;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ih=new Se,ts=new D0,Sa=new sa,Dh=new J,wa=new J,Ea=new J,Ta=new J,Jo=new J,Aa=new J,Uh=new J,Ra=new J;class be extends Ye{constructor(t=new Be,e=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],f=r[l];h!==0&&(Jo.fromBufferAttribute(f,t),o?Aa.addScaledVector(Jo,h):Aa.addScaledVector(Jo.sub(e),h))}e.add(Aa)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(Sa.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Sa,Dh)===null||ts.origin.distanceToSquared(Dh)>(t.far-t.near)**2))&&(Ih.copy(r).invert(),ts.copy(t.ray).applyMatrix4(Ih),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){const d=p[x],u=o[d.materialIndex],v=Math.max(d.start,m.start),_=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let M=v,b=_;M<b;M+=3){const w=a.getX(M),C=a.getX(M+1),I=a.getX(M+2);s=Ca(this,u,t,n,c,h,f,w,C,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const x=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let d=x,u=g;d<u;d+=3){const v=a.getX(d),_=a.getX(d+1),M=a.getX(d+2);s=Ca(this,o,t,n,c,h,f,v,_,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){const d=p[x],u=o[d.materialIndex],v=Math.max(d.start,m.start),_=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let M=v,b=_;M<b;M+=3){const w=M,C=M+1,I=M+2;s=Ca(this,u,t,n,c,h,f,w,C,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const x=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let d=x,u=g;d<u;d+=3){const v=d,_=d+1,M=d+2;s=Ca(this,o,t,n,c,h,f,v,_,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}}function G0(i,t,e,n,s,r,o,a){let l;if(t.side===vn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Yi,a),l===null)return null;Ra.copy(a),Ra.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ra);return c<e.near||c>e.far?null:{distance:c,point:Ra.clone(),object:i}}function Ca(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,wa),i.getVertexPosition(l,Ea),i.getVertexPosition(c,Ta);const h=G0(i,t,e,n,wa,Ea,Ta,Uh);if(h){const f=new J;On.getBarycoord(Uh,wa,Ea,Ta,f),s&&(h.uv=On.getInterpolatedAttribute(s,a,l,c,f,new Jt)),r&&(h.uv1=On.getInterpolatedAttribute(r,a,l,c,f,new Jt)),o&&(h.normal=On.getInterpolatedAttribute(o,a,l,c,f,new J),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new J,materialIndex:0};On.getNormal(wa,Ea,Ta,p.normal),h.face=p,h.barycoord=f}return h}class fr extends Be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],f=[];let p=0,m=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(f,2));function x(g,d,u,v,_,M,b,w,C,I,T){const A=M/C,k=b/I,z=M/2,X=b/2,et=w/2,nt=C+1,st=I+1;let at=0,it=0;const mt=new J;for(let yt=0;yt<st;yt++){const Et=yt*k-X;for(let Xt=0;Xt<nt;Xt++){const ne=Xt*A-z;mt[g]=ne*v,mt[d]=Et*_,mt[u]=et,c.push(mt.x,mt.y,mt.z),mt[g]=0,mt[d]=0,mt[u]=w>0?1:-1,h.push(mt.x,mt.y,mt.z),f.push(Xt/C),f.push(1-yt/I),at+=1}}for(let yt=0;yt<I;yt++)for(let Et=0;Et<C;Et++){const Xt=p+Et+nt*yt,ne=p+Et+nt*(yt+1),te=p+(Et+1)+nt*(yt+1),zt=p+(Et+1)+nt*yt;l.push(Xt,ne,zt),l.push(ne,te,zt),it+=6}a.addGroup(m,it,T),m+=it,p+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ar(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){const t={};for(let e=0;e<i.length;e++){const n=ar(i[e]);for(const s in n)t[s]=n[s]}return t}function W0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const $0={clone:ar,merge:hn};var X0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ri extends hr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X0,this.fragmentShader=q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=W0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class yu extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new J,Nh=new Jt,kh=new Jt;class Nn extends yu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=hc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hc*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,Nh,kh),e.subVectors(kh,Nh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Lo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ks=-90,Fs=1;class Y0 extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Nn(ks,Fs,t,e);s.layers=this.layers,this.add(s);const r=new Nn(ks,Fs,t,e);r.layers=this.layers,this.add(r);const o=new Nn(ks,Fs,t,e);o.layers=this.layers,this.add(o);const a=new Nn(ks,Fs,t,e);a.layers=this.layers,this.add(a);const l=new Nn(ks,Fs,t,e);l.layers=this.layers,this.add(l);const c=new Nn(ks,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,p,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class bu extends qe{constructor(t=[],e=ir,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class j0 extends Ms{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new bu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fr(5,5,5),r=new Ri({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Gi});r.uniforms.tEquirect.value=e;const o=new be(s,r),a=e.minFilter;return e.minFilter===ds&&(e.minFilter=zn),new Y0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Pa extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Z0={type:"move"};class Qo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const d=e.getJointPose(g,n),u=this._getHandJoint(c,g);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),m=.02,x=.005;c.inputState.pinching&&p>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pa;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class lo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new lo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Fh extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class K0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=cc,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new J;class co{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=si(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=si(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=si(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=si(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new co(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Su extends hr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Os;const br=new J,Bs=new J,zs=new J,Hs=new Jt,Sr=new Jt,wu=new Se,La=new J,wr=new J,Ia=new J,Oh=new Jt,tl=new Jt,Bh=new Jt;class J0 extends Ye{constructor(t=new Su){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new Be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new K0(e,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new co(n,3,0,!1)),Os.setAttribute("uv",new co(n,2,3,!1))}this.geometry=Os,this.material=t,this.center=new Jt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),wu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-zs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Da(La.set(-.5,-.5,0),zs,o,Bs,s,r),Da(wr.set(.5,-.5,0),zs,o,Bs,s,r),Da(Ia.set(.5,.5,0),zs,o,Bs,s,r),Oh.set(0,0),tl.set(1,0),Bh.set(1,1);let a=t.ray.intersectTriangle(La,wr,Ia,!1,br);if(a===null&&(Da(wr.set(-.5,.5,0),zs,o,Bs,s,r),tl.set(0,1),a=t.ray.intersectTriangle(La,Ia,wr,!1,br),a===null))return;const l=t.ray.origin.distanceTo(br);l<t.near||l>t.far||e.push({distance:l,point:br.clone(),uv:On.getInterpolation(br,La,wr,Ia,Oh,tl,Bh,new Jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Da(i,t,e,n,s,r){Hs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Sr.x=r*Hs.x-s*Hs.y,Sr.y=s*Hs.x+r*Hs.y):Sr.copy(Hs),i.copy(t),i.x+=Sr.x,i.y+=Sr.y,i.applyMatrix4(wu)}class Eu extends qe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Tn,h=Tn,f,p){super(null,o,a,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zh extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Vs=new Se,Hh=new Se,Ua=[],Vh=new bs,Q0=new Se,Er=new be,Tr=new sa;class tp extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Q0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Vh.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Vh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new sa),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Tr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),t.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),Hh.multiplyMatrices(n,Vs),Er.matrixWorld=Hh,Er.raycast(t,Ua);for(let o=0,a=Ua.length;o<a;o++){const l=Ua[o];l.instanceId=r,l.object=this,e.push(l)}Ua.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Eu(new Float32Array(s*this.count),s,this.count,Pc,ai));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const el=new J,ep=new J,np=new Qt;class bi{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=el.subVectors(n,e).cross(ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(el),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||np.getNormalMatrix(t),s=this.coplanarPoint(el).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const es=new sa,ip=new Jt(.5,.5),Na=new J;class Nc{constructor(t=new bi,e=new bi,n=new bi,s=new bi,r=new bi,o=new bi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],m=r[7],x=r[8],g=r[9],d=r[10],u=r[11],v=r[12],_=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-o,m-h,u-x,b-v).normalize(),s[1].setComponents(c+o,m+h,u+x,b+v).normalize(),s[2].setComponents(c+a,m+f,u+g,b+_).normalize(),s[3].setComponents(c-a,m-f,u-g,b-_).normalize(),n)s[4].setComponents(l,p,d,M).normalize(),s[5].setComponents(c-l,m-p,u-d,b-M).normalize();else if(s[4].setComponents(c-l,m-p,u-d,b-M).normalize(),e===oi)s[5].setComponents(c+l,m+p,u+d,b+M).normalize();else if(e===ao)s[5].setComponents(l,p,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){es.center.set(0,0,0);const e=ip.distanceTo(t.center);return es.radius=.7071067811865476+e,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Na.x=s.normal.x>0?t.max.x:t.min.x,Na.y=s.normal.y>0?t.max.y:t.min.y,Na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class kc extends qe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Tu extends qe{constructor(t,e,n=xs,s,r,o,a=Tn,l=Tn,c,h=Xr,f=1){if(h!==Xr&&h!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:f};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Au extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Sn extends Be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],p=[],m=[];let x=0;const g=[],d=n/2;let u=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new de(f,3)),this.setAttribute("normal",new de(p,3)),this.setAttribute("uv",new de(m,2));function v(){const M=new J,b=new J;let w=0;const C=(e-t)/n;for(let I=0;I<=r;I++){const T=[],A=I/r,k=A*(e-t)+t;for(let z=0;z<=s;z++){const X=z/s,et=X*l+a,nt=Math.sin(et),st=Math.cos(et);b.x=k*nt,b.y=-A*n+d,b.z=k*st,f.push(b.x,b.y,b.z),M.set(nt,C,st).normalize(),p.push(M.x,M.y,M.z),m.push(X,1-A),T.push(x++)}g.push(T)}for(let I=0;I<s;I++)for(let T=0;T<r;T++){const A=g[T][I],k=g[T+1][I],z=g[T+1][I+1],X=g[T][I+1];(t>0||T!==0)&&(h.push(A,k,X),w+=3),(e>0||T!==r-1)&&(h.push(k,z,X),w+=3)}c.addGroup(u,w,0),u+=w}function _(M){const b=x,w=new Jt,C=new J;let I=0;const T=M===!0?t:e,A=M===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,d*A,0),p.push(0,A,0),m.push(.5,.5),x++;const k=x;for(let z=0;z<=s;z++){const et=z/s*l+a,nt=Math.cos(et),st=Math.sin(et);C.x=T*st,C.y=d*A,C.z=T*nt,f.push(C.x,C.y,C.z),p.push(0,A,0),w.x=nt*.5+.5,w.y=st*.5*A+.5,m.push(w.x,w.y),x++}for(let z=0;z<s;z++){const X=b+z,et=k+z;M===!0?h.push(et,et+1,X):h.push(et+1,et,X),I+=3}c.addGroup(u,I,M===!0?1:2),u+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yo extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const _=new J,M=new J,b=new J;for(let w=0;w<e.length;w+=3)m(e[w+0],_),m(e[w+1],M),m(e[w+2],b),l(_,M,b,v)}function l(v,_,M,b){const w=b+1,C=[];for(let I=0;I<=w;I++){C[I]=[];const T=v.clone().lerp(M,I/w),A=_.clone().lerp(M,I/w),k=w-I;for(let z=0;z<=k;z++)z===0&&I===w?C[I][z]=T:C[I][z]=T.clone().lerp(A,z/k)}for(let I=0;I<w;I++)for(let T=0;T<2*(w-I)-1;T++){const A=Math.floor(T/2);T%2===0?(p(C[I][A+1]),p(C[I+1][A]),p(C[I][A])):(p(C[I][A+1]),p(C[I+1][A+1]),p(C[I+1][A]))}}function c(v){const _=new J;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(v),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){const v=new J;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];const M=d(v)/2/Math.PI+.5,b=u(v)/Math.PI+.5;o.push(M,1-b)}x(),f()}function f(){for(let v=0;v<o.length;v+=6){const _=o[v+0],M=o[v+2],b=o[v+4],w=Math.max(_,M,b),C=Math.min(_,M,b);w>.9&&C<.1&&(_<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function m(v,_){const M=v*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function x(){const v=new J,_=new J,M=new J,b=new J,w=new Jt,C=new Jt,I=new Jt;for(let T=0,A=0;T<r.length;T+=9,A+=6){v.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),w.set(o[A+0],o[A+1]),C.set(o[A+2],o[A+3]),I.set(o[A+4],o[A+5]),b.copy(v).add(_).add(M).divideScalar(3);const k=d(b);g(w,A+0,v,k),g(C,A+2,_,k),g(I,A+4,M,k)}}function g(v,_,M,b){b<0&&v.x===1&&(o[_]=v.x-1),M.x===0&&M.z===0&&(o[_]=b/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function u(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yo(t.vertices,t.indices,t.radius,t.details)}}class Fc extends yo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fc(t.radius,t.detail)}}class Oc extends yo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Oc(t.radius,t.detail)}}class ra extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,p=e/l,m=[],x=[],g=[],d=[];for(let u=0;u<h;u++){const v=u*p-o;for(let _=0;_<c;_++){const M=_*f-r;x.push(M,-v,0),g.push(0,0,1),d.push(_/a),d.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<a;v++){const _=v+c*u,M=v+c*(u+1),b=v+1+c*(u+1),w=v+1+c*u;m.push(_,M,w),m.push(M,b,w)}this.setIndex(m),this.setAttribute("position",new de(x,3)),this.setAttribute("normal",new de(g,3)),this.setAttribute("uv",new de(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ra(t.width,t.height,t.widthSegments,t.heightSegments)}}class Bc extends Be{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let f=t;const p=(e-t)/s,m=new J,x=new Jt;for(let g=0;g<=s;g++){for(let d=0;d<=n;d++){const u=r+d/n*o;m.x=f*Math.cos(u),m.y=f*Math.sin(u),l.push(m.x,m.y,m.z),c.push(0,0,1),x.x=(m.x/e+1)/2,x.y=(m.y/e+1)/2,h.push(x.x,x.y)}f+=p}for(let g=0;g<s;g++){const d=g*(n+1);for(let u=0;u<n;u++){const v=u+d,_=v,M=v+n+1,b=v+n+2,w=v+1;a.push(_,M,w),a.push(M,b,w)}}this.setIndex(a),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class bo extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new J,p=new J,m=[],x=[],g=[],d=[];for(let u=0;u<=n;u++){const v=[],_=u/n;let M=0;u===0&&o===0?M=.5/e:u===n&&l===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){const w=b/e;f.x=-t*Math.cos(s+w*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+w*r)*Math.sin(o+_*a),x.push(f.x,f.y,f.z),p.copy(f).normalize(),g.push(p.x,p.y,p.z),d.push(w+M,1-_),v.push(c++)}h.push(v)}for(let u=0;u<n;u++)for(let v=0;v<e;v++){const _=h[u][v+1],M=h[u][v],b=h[u+1][v],w=h[u+1][v+1];(u!==0||o>0)&&m.push(_,M,w),(u!==n-1||l<Math.PI)&&m.push(M,b,w)}this.setIndex(m),this.setAttribute("position",new de(x,3)),this.setAttribute("normal",new de(g,3)),this.setAttribute("uv",new de(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class fc extends hr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uu,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sp extends hr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=d0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rp extends hr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ru extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ap extends Ru{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const nl=new Se,Gh=new J,Wh=new J;class op{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nc,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gh),Wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wh),e.updateMatrixWorld(),nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Cu extends yu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class lp extends op{constructor(){super(new Cu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cp extends Ru{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new lp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class hp extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function $h(i,t,e,n){const s=fp(n);switch(e){case cu:return i*t;case Pc:return i*t/s.components*s.byteLength;case Lc:return i*t/s.components*s.byteLength;case fu:return i*t*2/s.components*s.byteLength;case Ic:return i*t*2/s.components*s.byteLength;case hu:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case Dc:return i*t*4/s.components*s.byteLength;case $a:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:case Ol:return Math.max(i,16)*Math.max(t,8)/4;case Nl:case Fl:return Math.max(i,8)*Math.max(t,8)/2;case Bl:case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nc:case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oc:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fp(i){switch(i){case fi:case ru:return{byteLength:1,components:1};case Wr:case au:case ia:return{byteLength:2,components:1};case Rc:case Cc:return{byteLength:2,components:4};case xs:case Ac:case ai:return{byteLength:4,components:1};case ou:case lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ec}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ec);function Pu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function up(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((m,x)=>m.start-x.start);let p=0;for(let m=1;m<f.length;m++){const x=f[p],g=f[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,f[p]=g)}f.length=p+1;for(let m=0,x=f.length;m<x;m++){const g=f[m];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pp=`#ifdef USE_ALPHAHASH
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
#endif`,mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xp=`#ifdef USE_AOMAP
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
#endif`,Mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yp=`#ifdef USE_BATCHING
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
#endif`,bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ap=`#ifdef USE_BUMPMAP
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kp=`#define PI 3.141592653589793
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
} // validated`,Fp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Op=`vec3 transformedNormal = objectNormal;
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
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$p=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t1=`#ifdef USE_GRADIENTMAP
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
}`,e1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s1=`uniform bool receiveShadow;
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
#endif`,r1=`#ifdef USE_ENVMAP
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
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h1=`PhysicalMaterial material;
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
#endif`,f1=`struct PhysicalMaterial {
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
}`,u1=`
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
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
#endif`,p1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b1=`#if defined( USE_POINTS_UV )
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
#endif`,S1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`#ifdef USE_MORPHTARGETS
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
#endif`,C1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N1=`#ifdef USE_NORMALMAP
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
#endif`,k1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K1=`float getShadowMask() {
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
}`,J1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`#include <common>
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
}`,xm=`#if DEPTH_PACKING == 3200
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
}`,Mm=`#define DISTANCE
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
}`,ym=`#define DISTANCE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
}`,Pm=`#define MATCAP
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
}`,Lm=`#define MATCAP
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
}`,Im=`#define NORMAL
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
}`,Dm=`#define NORMAL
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
}`,Um=`#define PHONG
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
}`,Nm=`#define PHONG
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
}`,km=`#define STANDARD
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define TOON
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
}`,Bm=`#define TOON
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
}`,zm=`uniform float size;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Gm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,$m=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:dp,alphahash_pars_fragment:pp,alphamap_fragment:mp,alphamap_pars_fragment:gp,alphatest_fragment:vp,alphatest_pars_fragment:_p,aomap_fragment:xp,aomap_pars_fragment:Mp,batching_pars_vertex:yp,batching_vertex:bp,begin_vertex:Sp,beginnormal_vertex:wp,bsdfs:Ep,iridescence_fragment:Tp,bumpmap_pars_fragment:Ap,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Cp,clipping_planes_pars_vertex:Pp,clipping_planes_vertex:Lp,color_fragment:Ip,color_pars_fragment:Dp,color_pars_vertex:Up,color_vertex:Np,common:kp,cube_uv_reflection_fragment:Fp,defaultnormal_vertex:Op,displacementmap_pars_vertex:Bp,displacementmap_vertex:zp,emissivemap_fragment:Hp,emissivemap_pars_fragment:Vp,colorspace_fragment:Gp,colorspace_pars_fragment:Wp,envmap_fragment:$p,envmap_common_pars_fragment:Xp,envmap_pars_fragment:qp,envmap_pars_vertex:Yp,envmap_physical_pars_fragment:r1,envmap_vertex:jp,fog_vertex:Zp,fog_pars_vertex:Kp,fog_fragment:Jp,fog_pars_fragment:Qp,gradientmap_pars_fragment:t1,lightmap_pars_fragment:e1,lights_lambert_fragment:n1,lights_lambert_pars_fragment:i1,lights_pars_begin:s1,lights_toon_fragment:a1,lights_toon_pars_fragment:o1,lights_phong_fragment:l1,lights_phong_pars_fragment:c1,lights_physical_fragment:h1,lights_physical_pars_fragment:f1,lights_fragment_begin:u1,lights_fragment_maps:d1,lights_fragment_end:p1,logdepthbuf_fragment:m1,logdepthbuf_pars_fragment:g1,logdepthbuf_pars_vertex:v1,logdepthbuf_vertex:_1,map_fragment:x1,map_pars_fragment:M1,map_particle_fragment:y1,map_particle_pars_fragment:b1,metalnessmap_fragment:S1,metalnessmap_pars_fragment:w1,morphinstance_vertex:E1,morphcolor_vertex:T1,morphnormal_vertex:A1,morphtarget_pars_vertex:R1,morphtarget_vertex:C1,normal_fragment_begin:P1,normal_fragment_maps:L1,normal_pars_fragment:I1,normal_pars_vertex:D1,normal_vertex:U1,normalmap_pars_fragment:N1,clearcoat_normal_fragment_begin:k1,clearcoat_normal_fragment_maps:F1,clearcoat_pars_fragment:O1,iridescence_pars_fragment:B1,opaque_fragment:z1,packing:H1,premultiplied_alpha_fragment:V1,project_vertex:G1,dithering_fragment:W1,dithering_pars_fragment:$1,roughnessmap_fragment:X1,roughnessmap_pars_fragment:q1,shadowmap_pars_fragment:Y1,shadowmap_pars_vertex:j1,shadowmap_vertex:Z1,shadowmask_pars_fragment:K1,skinbase_vertex:J1,skinning_pars_vertex:Q1,skinning_vertex:tm,skinnormal_vertex:em,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:am,transmission_pars_fragment:om,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:fm,background_vert:um,background_frag:dm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:vm,depth_vert:_m,depth_frag:xm,distanceRGBA_vert:Mm,distanceRGBA_frag:ym,equirect_vert:bm,equirect_frag:Sm,linedashed_vert:wm,linedashed_frag:Em,meshbasic_vert:Tm,meshbasic_frag:Am,meshlambert_vert:Rm,meshlambert_frag:Cm,meshmatcap_vert:Pm,meshmatcap_frag:Lm,meshnormal_vert:Im,meshnormal_frag:Dm,meshphong_vert:Um,meshphong_frag:Nm,meshphysical_vert:km,meshphysical_frag:Fm,meshtoon_vert:Om,meshtoon_frag:Bm,points_vert:zm,points_frag:Hm,shadow_vert:Vm,shadow_frag:Gm,sprite_vert:Wm,sprite_frag:$m},Ct={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ni={basic:{uniforms:hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:hn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:hn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:hn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:hn([Ct.points,Ct.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:hn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:hn([Ct.common,Ct.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:hn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:hn([Ct.sprite,Ct.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:hn([Ct.common,Ct.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:hn([Ct.lights,Ct.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};ni.physical={uniforms:hn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const ka={r:0,b:0,g:0},ns=new ui,Xm=new Se;function qm(i,t,e,n,s,r,o){const a=new Zt(0);let l=r===!0?0:1,c,h,f=null,p=0,m=null;function x(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function g(_){let M=!1;const b=x(_);b===null?u(a,l):b&&b.isColor&&(u(b,1),M=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(_,M){const b=x(M);b&&(b.isCubeTexture||b.mapping===Mo)?(h===void 0&&(h=new be(new fr(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:ar(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ns.copy(M.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(ns)),h.material.toneMapped=fe.getTransfer(b.colorSpace)!==ve,(f!==b||p!==b.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=b,p=b.version,m=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new be(new ra(2,2),new Ri({name:"BackgroundMaterial",uniforms:ar(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=fe.getTransfer(b.colorSpace)!==ve,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||p!==b.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=b,p=b.version,m=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function u(_,M){_.getRGB(ka,Mu(i)),n.buffers.color.setClear(ka.r,ka.g,ka.b,M,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),l=M,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,u(a,l)},render:g,addToRenderList:d,dispose:v}}function Ym(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,o=!1;function a(A,k,z,X,et){let nt=!1;const st=f(X,z,k);r!==st&&(r=st,c(r.object)),nt=m(A,X,z,et),nt&&x(A,X,z,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(nt||o)&&(o=!1,M(A,k,z,X),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function f(A,k,z){const X=z.wireframe===!0;let et=n[A.id];et===void 0&&(et={},n[A.id]=et);let nt=et[k.id];nt===void 0&&(nt={},et[k.id]=nt);let st=nt[X];return st===void 0&&(st=p(l()),nt[X]=st),st}function p(A){const k=[],z=[],X=[];for(let et=0;et<e;et++)k[et]=0,z[et]=0,X[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:z,attributeDivisors:X,object:A,attributes:{},index:null}}function m(A,k,z,X){const et=r.attributes,nt=k.attributes;let st=0;const at=z.getAttributes();for(const it in at)if(at[it].location>=0){const yt=et[it];let Et=nt[it];if(Et===void 0&&(it==="instanceMatrix"&&A.instanceMatrix&&(Et=A.instanceMatrix),it==="instanceColor"&&A.instanceColor&&(Et=A.instanceColor)),yt===void 0||yt.attribute!==Et||Et&&yt.data!==Et.data)return!0;st++}return r.attributesNum!==st||r.index!==X}function x(A,k,z,X){const et={},nt=k.attributes;let st=0;const at=z.getAttributes();for(const it in at)if(at[it].location>=0){let yt=nt[it];yt===void 0&&(it==="instanceMatrix"&&A.instanceMatrix&&(yt=A.instanceMatrix),it==="instanceColor"&&A.instanceColor&&(yt=A.instanceColor));const Et={};Et.attribute=yt,yt&&yt.data&&(Et.data=yt.data),et[it]=Et,st++}r.attributes=et,r.attributesNum=st,r.index=X}function g(){const A=r.newAttributes;for(let k=0,z=A.length;k<z;k++)A[k]=0}function d(A){u(A,0)}function u(A,k){const z=r.newAttributes,X=r.enabledAttributes,et=r.attributeDivisors;z[A]=1,X[A]===0&&(i.enableVertexAttribArray(A),X[A]=1),et[A]!==k&&(i.vertexAttribDivisor(A,k),et[A]=k)}function v(){const A=r.newAttributes,k=r.enabledAttributes;for(let z=0,X=k.length;z<X;z++)k[z]!==A[z]&&(i.disableVertexAttribArray(z),k[z]=0)}function _(A,k,z,X,et,nt,st){st===!0?i.vertexAttribIPointer(A,k,z,et,nt):i.vertexAttribPointer(A,k,z,X,et,nt)}function M(A,k,z,X){g();const et=X.attributes,nt=z.getAttributes(),st=k.defaultAttributeValues;for(const at in nt){const it=nt[at];if(it.location>=0){let mt=et[at];if(mt===void 0&&(at==="instanceMatrix"&&A.instanceMatrix&&(mt=A.instanceMatrix),at==="instanceColor"&&A.instanceColor&&(mt=A.instanceColor)),mt!==void 0){const yt=mt.normalized,Et=mt.itemSize,Xt=t.get(mt);if(Xt===void 0)continue;const ne=Xt.buffer,te=Xt.type,zt=Xt.bytesPerElement,S=te===i.INT||te===i.UNSIGNED_INT||mt.gpuType===Ac;if(mt.isInterleavedBufferAttribute){const R=mt.data,N=R.stride,B=mt.offset;if(R.isInstancedInterleavedBuffer){for(let F=0;F<it.locationSize;F++)u(it.location+F,R.meshPerAttribute);A.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let F=0;F<it.locationSize;F++)d(it.location+F);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let F=0;F<it.locationSize;F++)_(it.location+F,Et/it.locationSize,te,yt,N*zt,(B+Et/it.locationSize*F)*zt,S)}else{if(mt.isInstancedBufferAttribute){for(let R=0;R<it.locationSize;R++)u(it.location+R,mt.meshPerAttribute);A.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let R=0;R<it.locationSize;R++)d(it.location+R);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let R=0;R<it.locationSize;R++)_(it.location+R,Et/it.locationSize,te,yt,Et*zt,Et/it.locationSize*R*zt,S)}}else if(st!==void 0){const yt=st[at];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(it.location,yt);break;case 3:i.vertexAttrib3fv(it.location,yt);break;case 4:i.vertexAttrib4fv(it.location,yt);break;default:i.vertexAttrib1fv(it.location,yt)}}}}v()}function b(){I();for(const A in n){const k=n[A];for(const z in k){const X=k[z];for(const et in X)h(X[et].object),delete X[et];delete k[z]}delete n[A]}}function w(A){if(n[A.id]===void 0)return;const k=n[A.id];for(const z in k){const X=k[z];for(const et in X)h(X[et].object),delete X[et];delete k[z]}delete n[A.id]}function C(A){for(const k in n){const z=n[k];if(z[A.id]===void 0)continue;const X=z[A.id];for(const et in X)h(X[et].object),delete X[et];delete z[A.id]}}function I(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:d,disableUnusedAttributes:v}}function jm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x];e.update(m,n,1)}function l(c,h,f,p){if(f===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<c.length;x++)o(c[x],h[x],p[x]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g]*p[g];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Yn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===ia&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==fi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ai&&!I)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=x>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:b,maxSamples:w}}function Km(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new bi,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const m=f.length!==0||p||n!==0||s;return s=p,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,m){const x=f.clippingPlanes,g=f.clipIntersection,d=f.clipShadows,u=i.get(f);if(!s||x===null||x.length===0||r&&!d)r?h(null):c();else{const v=r?0:n,_=v*4;let M=u.clippingState||null;l.value=M,M=h(x,p,_,m);for(let b=0;b!==_;++b)M[b]=e[b];u.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,m,x){const g=f!==null?f.length:0;let d=null;if(g!==0){if(d=l.value,x!==!0||d===null){const u=m+g*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(d===null||d.length<u)&&(d=new Float32Array(u));for(let _=0,M=m;_!==g;++_,M+=4)o.copy(f[_]).applyMatrix4(v,a),o.normal.toArray(d,M),d[M+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,d}}function Jm(i){let t=new WeakMap;function e(o,a){return a===Ll?o.mapping=ir:a===Il&&(o.mapping=sr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ll||a===Il)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new j0(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const qs=4,Xh=[.125,.215,.35,.446,.526,.582],ls=20,il=new Cu,qh=new Zt;let sl=null,rl=0,al=0,ol=!1;const ss=(1+Math.sqrt(5))/2,Gs=1/ss,Yh=[new J(-ss,Gs,0),new J(ss,Gs,0),new J(-Gs,0,ss),new J(Gs,0,ss),new J(0,ss,-Gs),new J(0,ss,Gs),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],Qm=new J;class jh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Qm}=r;sl=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),al=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sl,rl,al),this._renderer.xr.enabled=ol,t.scissorTest=!1,Fa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ir||t.mapping===sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sl=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),al=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:ia,format:Yn,colorSpace:rr,depthBuffer:!1},s=Zh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t2(r)),this._blurMaterial=e2(r,t,e)}return s}_compileMaterial(t){const e=new be(this._lodPlanes[0],t);this._renderer.compile(e,il)}_sceneToCubeUV(t,e,n,s,r){const l=new Nn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,m=f.toneMapping;f.getClearColor(qh),f.toneMapping=Wi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const g=new jn({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),d=new be(new fr,g);let u=!1;const v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,u=!0):(g.color.copy(qh),u=!0);for(let _=0;_<6;_++){const M=_%3;M===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):M===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));const b=this._cubeSize;Fa(s,M*b,_>2?b:0,b,b),f.setRenderTarget(s),u&&f.render(d,l),f.render(t,l)}d.geometry.dispose(),d.material.dispose(),f.toneMapping=m,f.autoClear=p,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ir||t.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Fa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,il)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yh[(s-r-1)%Yh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new be(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ls-1),g=r/x,d=isFinite(r)?1+Math.floor(h*g):ls;d>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${ls}`);const u=[];let v=0;for(let C=0;C<ls;++C){const I=C/g,T=Math.exp(-I*I/2);u.push(T),C===0?v+=T:C<d&&(v+=2*T)}for(let C=0;C<u.length;C++)u[C]=u[C]/v;p.envMap.value=t.texture,p.samples.value=d,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:_}=this;p.dTheta.value=x,p.mipInt.value=_-n;const M=this._sizeLods[s],b=3*M*(s>_-qs?s-_+qs:0),w=4*(this._cubeSize-M);Fa(e,b,w,3*M,2*M),l.setRenderTarget(e),l.render(f,il)}}function t2(i){const t=[],e=[],n=[];let s=i;const r=i-qs+1+Xh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-qs?l=Xh[o-i+qs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,x=6,g=3,d=2,u=1,v=new Float32Array(g*x*m),_=new Float32Array(d*x*m),M=new Float32Array(u*x*m);for(let w=0;w<m;w++){const C=w%3*2/3-1,I=w>2?0:-1,T=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];v.set(T,g*x*w),_.set(p,d*x*w);const A=[w,w,w,w,w,w];M.set(A,u*x*w)}const b=new Be;b.setAttribute("position",new Ne(v,g)),b.setAttribute("uv",new Ne(_,d)),b.setAttribute("faceIndex",new Ne(M,u)),t.push(b),s>qs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zh(i,t,e){const n=new Ms(i,t,e);return n.texture.mapping=Mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function e2(i,t,e){const n=new Float32Array(ls),s=new J(0,1,0);return new Ri({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Kh(){return new Ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Jh(){return new Ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function zc(){return`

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
	`}function n2(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ll||l===Il,h=l===ir||l===sr;if(c||h){let f=t.get(a);const p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new jh(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new jh(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function i2(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function s2(i,t,e,n){const s={},r=new WeakMap;function o(f){const p=f.target;p.index!==null&&t.remove(p.index);for(const x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete s[p.id];const m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(f){const p=f.attributes;for(const m in p)t.update(p[m],i.ARRAY_BUFFER)}function c(f){const p=[],m=f.index,x=f.attributes.position;let g=0;if(m!==null){const v=m.array;g=m.version;for(let _=0,M=v.length;_<M;_+=3){const b=v[_+0],w=v[_+1],C=v[_+2];p.push(b,w,w,C,C,b)}}else if(x!==void 0){const v=x.array;g=x.version;for(let _=0,M=v.length/3-1;_<M;_+=3){const b=_+0,w=_+1,C=_+2;p.push(b,w,w,C,C,b)}}else return;const d=new(pu(p)?xu:_u)(p,1);d.version=g;const u=r.get(f);u&&t.remove(u),r.set(f,d)}function h(f){const p=r.get(f);if(p){const m=f.index;m!==null&&p.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function r2(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,m){i.drawElements(n,m,r,p*o),e.update(m,n,1)}function c(p,m,x){x!==0&&(i.drawElementsInstanced(n,m,r,p*o,x),e.update(m,n,x))}function h(p,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,x);let d=0;for(let u=0;u<x;u++)d+=m[u];e.update(d,n,1)}function f(p,m,x,g){if(x===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<p.length;u++)c(p[u]/o,m[u],g[u]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,g,0,x);let u=0;for(let v=0;v<x;v++)u+=m[v]*g[v];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function a2(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function o2(i,t,e){const n=new WeakMap,s=new Ue;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let p=n.get(a);if(p===void 0||p.count!==f){let A=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",A)};var m=A;p!==void 0&&p.texture.dispose();const x=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let M=0;x===!0&&(M=1),g===!0&&(M=2),d===!0&&(M=3);let b=a.attributes.position.count*M,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const C=new Float32Array(b*w*4*f),I=new mu(C,b,w,f);I.type=ai,I.needsUpdate=!0;const T=M*4;for(let k=0;k<f;k++){const z=u[k],X=v[k],et=_[k],nt=b*w*4*k;for(let st=0;st<z.count;st++){const at=st*T;x===!0&&(s.fromBufferAttribute(z,st),C[nt+at+0]=s.x,C[nt+at+1]=s.y,C[nt+at+2]=s.z,C[nt+at+3]=0),g===!0&&(s.fromBufferAttribute(X,st),C[nt+at+4]=s.x,C[nt+at+5]=s.y,C[nt+at+6]=s.z,C[nt+at+7]=0),d===!0&&(s.fromBufferAttribute(et,st),C[nt+at+8]=s.x,C[nt+at+9]=s.y,C[nt+at+10]=s.z,C[nt+at+11]=et.itemSize===4?s.w:1)}}p={count:f,texture:I,size:new Jt(b,w)},n.set(a,p),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let x=0;for(let d=0;d<c.length;d++)x+=c[d];const g=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function l2(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Lu=new qe,Qh=new Tu(1,1),Iu=new mu,Du=new L0,Uu=new bu,tf=[],ef=[],nf=new Float32Array(16),sf=new Float32Array(9),rf=new Float32Array(4);function ur(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=tf[s];if(r===void 0&&(r=new Float32Array(s),tf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function So(i,t){let e=ef[t];e===void 0&&(e=new Int32Array(t),ef[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function h2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function f2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function u2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function d2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(We(e,n))return;rf.set(n),i.uniformMatrix2fv(this.addr,!1,rf),$e(e,n)}}function p2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(We(e,n))return;sf.set(n),i.uniformMatrix3fv(this.addr,!1,sf),$e(e,n)}}function m2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(We(e,n))return;nf.set(n),i.uniformMatrix4fv(this.addr,!1,nf),$e(e,n)}}function g2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function v2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function _2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function x2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function M2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function y2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function b2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function S2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function w2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qh.compareFunction=du,r=Qh):r=Lu,e.setTexture2D(t||r,s)}function E2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Du,s)}function T2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Uu,s)}function A2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Iu,s)}function R2(i){switch(i){case 5126:return c2;case 35664:return h2;case 35665:return f2;case 35666:return u2;case 35674:return d2;case 35675:return p2;case 35676:return m2;case 5124:case 35670:return g2;case 35667:case 35671:return v2;case 35668:case 35672:return _2;case 35669:case 35673:return x2;case 5125:return M2;case 36294:return y2;case 36295:return b2;case 36296:return S2;case 35678:case 36198:case 36298:case 36306:case 35682:return w2;case 35679:case 36299:case 36307:return E2;case 35680:case 36300:case 36308:case 36293:return T2;case 36289:case 36303:case 36311:case 36292:return A2}}function C2(i,t){i.uniform1fv(this.addr,t)}function P2(i,t){const e=ur(t,this.size,2);i.uniform2fv(this.addr,e)}function L2(i,t){const e=ur(t,this.size,3);i.uniform3fv(this.addr,e)}function I2(i,t){const e=ur(t,this.size,4);i.uniform4fv(this.addr,e)}function D2(i,t){const e=ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function U2(i,t){const e=ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function N2(i,t){const e=ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function k2(i,t){i.uniform1iv(this.addr,t)}function F2(i,t){i.uniform2iv(this.addr,t)}function O2(i,t){i.uniform3iv(this.addr,t)}function B2(i,t){i.uniform4iv(this.addr,t)}function z2(i,t){i.uniform1uiv(this.addr,t)}function H2(i,t){i.uniform2uiv(this.addr,t)}function V2(i,t){i.uniform3uiv(this.addr,t)}function G2(i,t){i.uniform4uiv(this.addr,t)}function W2(i,t,e){const n=this.cache,s=t.length,r=So(e,s);We(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Lu,r[o])}function $2(i,t,e){const n=this.cache,s=t.length,r=So(e,s);We(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Du,r[o])}function X2(i,t,e){const n=this.cache,s=t.length,r=So(e,s);We(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Uu,r[o])}function q2(i,t,e){const n=this.cache,s=t.length,r=So(e,s);We(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Iu,r[o])}function Y2(i){switch(i){case 5126:return C2;case 35664:return P2;case 35665:return L2;case 35666:return I2;case 35674:return D2;case 35675:return U2;case 35676:return N2;case 5124:case 35670:return k2;case 35667:case 35671:return F2;case 35668:case 35672:return O2;case 35669:case 35673:return B2;case 5125:return z2;case 36294:return H2;case 36295:return V2;case 36296:return G2;case 35678:case 36198:case 36298:case 36306:case 35682:return W2;case 35679:case 36299:case 36307:return $2;case 35680:case 36300:case 36308:case 36293:return X2;case 36289:case 36303:case 36311:case 36292:return q2}}class j2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=R2(e.type)}}class Z2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y2(e.type)}}class K2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ll=/(\w+)(\])?(\[|\.)?/g;function af(i,t){i.seq.push(t),i.map[t.id]=t}function J2(i,t,e){const n=i.name,s=n.length;for(ll.lastIndex=0;;){const r=ll.exec(n),o=ll.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){af(e,c===void 0?new j2(a,i,t):new Z2(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new K2(a),af(e,f)),e=f}}}class ja{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);J2(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function of(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Q2=37297;let tg=0;function eg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const lf=new Qt;function ng(i){fe._getMatrix(lf,fe.workingColorSpace,i);const t=`mat3( ${lf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case ro:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+eg(i.getShaderSource(t),a)}else return r}function ig(i,t){const e=ng(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function sg(i,t){let e;switch(t){case r0:e="Linear";break;case a0:e="Reinhard";break;case o0:e="Cineon";break;case l0:e="ACESFilmic";break;case h0:e="AgX";break;case f0:e="Neutral";break;case c0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Oa=new J;function rg(){fe.getLuminanceCoefficients(Oa);const i=Oa.x.toFixed(4),t=Oa.y.toFixed(4),e=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ag(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function og(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ur(i){return i!==""}function hf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ff(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(i){return i.replace(cg,fg)}const hg=new Map;function fg(i,t){let e=ee[t];if(e===void 0){const n=hg.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return uc(e)}const ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(i){return i.replace(ug,dg)}function dg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function df(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function pg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===iu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Od?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xi&&(t="SHADOWMAP_TYPE_VSM"),t}function mg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ir:case sr:t="ENVMAP_TYPE_CUBE";break;case Mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===sr&&(t="ENVMAP_MODE_REFRACTION"),t}function vg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tc:t="ENVMAP_BLENDING_MULTIPLY";break;case i0:t="ENVMAP_BLENDING_MIX";break;case s0:t="ENVMAP_BLENDING_ADD";break}return t}function _g(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=pg(e),c=mg(e),h=gg(e),f=vg(e),p=_g(e),m=ag(e),x=og(r),g=s.createProgram();let d,u,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ur).join(`
`),d.length>0&&(d+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ur).join(`
`),u.length>0&&(u+=`
`)):(d=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),u=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?ee.tonemapping_pars_fragment:"",e.toneMapping!==Wi?sg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,ig("linearToOutputTexel",e.outputColorSpace),rg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ur).join(`
`)),o=uc(o),o=hf(o,e),o=ff(o,e),a=uc(a),a=hf(a,e),a=ff(a,e),o=uf(o),a=uf(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,u=["#define varying in",e.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const _=v+d+o,M=v+u+a,b=of(s,s.VERTEX_SHADER,_),w=of(s,s.FRAGMENT_SHADER,M);s.attachShader(g,b),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(k){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(g)||"",X=s.getShaderInfoLog(b)||"",et=s.getShaderInfoLog(w)||"",nt=z.trim(),st=X.trim(),at=et.trim();let it=!0,mt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(it=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,w);else{const yt=cf(s,b,"vertex"),Et=cf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+nt+`
`+yt+`
`+Et)}else nt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",nt):(st===""||at==="")&&(mt=!1);mt&&(k.diagnostics={runnable:it,programLog:nt,vertexShader:{log:st,prefix:d},fragmentShader:{log:at,prefix:u}})}s.deleteShader(b),s.deleteShader(w),I=new ja(s,g),T=lg(s,g)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,Q2)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=w,this}let Mg=0;class yg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new bg(t),e.set(t,n)),n}}class bg{constructor(t){this.id=Mg++,this.code=t,this.usedTimes=0}}function Sg(i,t,e,n,s,r,o){const a=new gu,l=new yg,c=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures;let m=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return c.add(T),T===0?"uv":`uv${T}`}function d(T,A,k,z,X){const et=z.fog,nt=X.geometry,st=T.isMeshStandardMaterial?z.environment:null,at=(T.isMeshStandardMaterial?e:t).get(T.envMap||st),it=at&&at.mapping===Mo?at.image.height:null,mt=x[T.type];T.precision!==null&&(m=s.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));const yt=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Et=yt!==void 0?yt.length:0;let Xt=0;nt.morphAttributes.position!==void 0&&(Xt=1),nt.morphAttributes.normal!==void 0&&(Xt=2),nt.morphAttributes.color!==void 0&&(Xt=3);let ne,te,zt,S;if(mt){const ie=ni[mt];ne=ie.vertexShader,te=ie.fragmentShader}else ne=T.vertexShader,te=T.fragmentShader,l.update(T),zt=l.getVertexShaderID(T),S=l.getFragmentShaderID(T);const R=i.getRenderTarget(),N=i.state.buffers.depth.getReversed(),B=X.isInstancedMesh===!0,F=X.isBatchedMesh===!0,V=!!T.map,j=!!T.matcap,y=!!at,O=!!T.aoMap,W=!!T.lightMap,D=!!T.bumpMap,H=!!T.normalMap,G=!!T.displacementMap,q=!!T.emissiveMap,ot=!!T.metalnessMap,vt=!!T.roughnessMap,xt=T.anisotropy>0,P=T.clearcoat>0,E=T.dispersion>0,$=T.iridescence>0,rt=T.sheen>0,Z=T.transmission>0,K=xt&&!!T.anisotropyMap,pt=P&&!!T.clearcoatMap,gt=P&&!!T.clearcoatNormalMap,It=P&&!!T.clearcoatRoughnessMap,Dt=$&&!!T.iridescenceMap,Mt=$&&!!T.iridescenceThicknessMap,Tt=rt&&!!T.sheenColorMap,Ht=rt&&!!T.sheenRoughnessMap,Ft=!!T.specularMap,Rt=!!T.specularColorMap,qt=!!T.specularIntensityMap,Y=Z&&!!T.transmissionMap,bt=Z&&!!T.thicknessMap,ut=!!T.gradientMap,_t=!!T.alphaMap,ht=T.alphaTest>0,lt=!!T.alphaHash,wt=!!T.extensions;let Gt=Wi;T.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Gt=i.toneMapping);const ae={shaderID:mt,shaderType:T.type,shaderName:T.name,vertexShader:ne,fragmentShader:te,defines:T.defines,customVertexShaderID:zt,customFragmentShaderID:S,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:F,batchingColor:F&&X._colorsTexture!==null,instancing:B,instancingColor:B&&X.instanceColor!==null,instancingMorph:B&&X.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:R===null?i.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:rr,alphaToCoverage:!!T.alphaToCoverage,map:V,matcap:j,envMap:y,envMapMode:y&&at.mapping,envMapCubeUVHeight:it,aoMap:O,lightMap:W,bumpMap:D,normalMap:H,displacementMap:p&&G,emissiveMap:q,normalMapObjectSpace:H&&T.normalMapType===m0,normalMapTangentSpace:H&&T.normalMapType===uu,metalnessMap:ot,roughnessMap:vt,anisotropy:xt,anisotropyMap:K,clearcoat:P,clearcoatMap:pt,clearcoatNormalMap:gt,clearcoatRoughnessMap:It,dispersion:E,iridescence:$,iridescenceMap:Dt,iridescenceThicknessMap:Mt,sheen:rt,sheenColorMap:Tt,sheenRoughnessMap:Ht,specularMap:Ft,specularColorMap:Rt,specularIntensityMap:qt,transmission:Z,transmissionMap:Y,thicknessMap:bt,gradientMap:ut,opaque:T.transparent===!1&&T.blending===Ks&&T.alphaToCoverage===!1,alphaMap:_t,alphaTest:ht,alphaHash:lt,combine:T.combine,mapUv:V&&g(T.map.channel),aoMapUv:O&&g(T.aoMap.channel),lightMapUv:W&&g(T.lightMap.channel),bumpMapUv:D&&g(T.bumpMap.channel),normalMapUv:H&&g(T.normalMap.channel),displacementMapUv:G&&g(T.displacementMap.channel),emissiveMapUv:q&&g(T.emissiveMap.channel),metalnessMapUv:ot&&g(T.metalnessMap.channel),roughnessMapUv:vt&&g(T.roughnessMap.channel),anisotropyMapUv:K&&g(T.anisotropyMap.channel),clearcoatMapUv:pt&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:gt&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&g(T.sheenRoughnessMap.channel),specularMapUv:Ft&&g(T.specularMap.channel),specularColorMapUv:Rt&&g(T.specularColorMap.channel),specularIntensityMapUv:qt&&g(T.specularIntensityMap.channel),transmissionMapUv:Y&&g(T.transmissionMap.channel),thicknessMapUv:bt&&g(T.thicknessMap.channel),alphaMapUv:_t&&g(T.alphaMap.channel),vertexTangents:!!nt.attributes.tangent&&(H||xt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!nt.attributes.uv&&(V||_t),fog:!!et,useFog:T.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:N,skinning:X.isSkinnedMesh===!0,morphTargets:nt.morphAttributes.position!==void 0,morphNormals:nt.morphAttributes.normal!==void 0,morphColors:nt.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Xt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:V&&T.map.isVideoTexture===!0&&fe.getTransfer(T.map.colorSpace)===ve,decodeVideoTextureEmissive:q&&T.emissiveMap.isVideoTexture===!0&&fe.getTransfer(T.emissiveMap.colorSpace)===ve,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Je,flipSided:T.side===vn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:wt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&T.extensions.multiDraw===!0||F)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ae.vertexUv1s=c.has(1),ae.vertexUv2s=c.has(2),ae.vertexUv3s=c.has(3),c.clear(),ae}function u(T){const A=[];if(T.shaderID?A.push(T.shaderID):(A.push(T.customVertexShaderID),A.push(T.customFragmentShaderID)),T.defines!==void 0)for(const k in T.defines)A.push(k),A.push(T.defines[k]);return T.isRawShaderMaterial===!1&&(v(A,T),_(A,T),A.push(i.outputColorSpace)),A.push(T.customProgramCacheKey),A.join()}function v(T,A){T.push(A.precision),T.push(A.outputColorSpace),T.push(A.envMapMode),T.push(A.envMapCubeUVHeight),T.push(A.mapUv),T.push(A.alphaMapUv),T.push(A.lightMapUv),T.push(A.aoMapUv),T.push(A.bumpMapUv),T.push(A.normalMapUv),T.push(A.displacementMapUv),T.push(A.emissiveMapUv),T.push(A.metalnessMapUv),T.push(A.roughnessMapUv),T.push(A.anisotropyMapUv),T.push(A.clearcoatMapUv),T.push(A.clearcoatNormalMapUv),T.push(A.clearcoatRoughnessMapUv),T.push(A.iridescenceMapUv),T.push(A.iridescenceThicknessMapUv),T.push(A.sheenColorMapUv),T.push(A.sheenRoughnessMapUv),T.push(A.specularMapUv),T.push(A.specularColorMapUv),T.push(A.specularIntensityMapUv),T.push(A.transmissionMapUv),T.push(A.thicknessMapUv),T.push(A.combine),T.push(A.fogExp2),T.push(A.sizeAttenuation),T.push(A.morphTargetsCount),T.push(A.morphAttributeCount),T.push(A.numDirLights),T.push(A.numPointLights),T.push(A.numSpotLights),T.push(A.numSpotLightMaps),T.push(A.numHemiLights),T.push(A.numRectAreaLights),T.push(A.numDirLightShadows),T.push(A.numPointLightShadows),T.push(A.numSpotLightShadows),T.push(A.numSpotLightShadowsWithMaps),T.push(A.numLightProbes),T.push(A.shadowMapType),T.push(A.toneMapping),T.push(A.numClippingPlanes),T.push(A.numClipIntersection),T.push(A.depthPacking)}function _(T,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),A.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),T.push(a.mask)}function M(T){const A=x[T.type];let k;if(A){const z=ni[A];k=$0.clone(z.uniforms)}else k=T.uniforms;return k}function b(T,A){let k;for(let z=0,X=h.length;z<X;z++){const et=h[z];if(et.cacheKey===A){k=et,++k.usedTimes;break}}return k===void 0&&(k=new xg(i,A,T,r),h.push(k)),k}function w(T){if(--T.usedTimes===0){const A=h.indexOf(T);h[A]=h[h.length-1],h.pop(),T.destroy()}}function C(T){l.remove(T)}function I(){l.dispose()}return{getParameters:d,getProgramCacheKey:u,getUniforms:M,acquireProgram:b,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:I}}function wg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Eg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mf(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,p,m,x,g,d){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:p,material:m,groupOrder:x,renderOrder:f.renderOrder,z:g,group:d},i[t]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=m,u.groupOrder=x,u.renderOrder=f.renderOrder,u.z=g,u.group=d),t++,u}function a(f,p,m,x,g,d){const u=o(f,p,m,x,g,d);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function l(f,p,m,x,g,d){const u=o(f,p,m,x,g,d);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function c(f,p){e.length>1&&e.sort(f||Eg),n.length>1&&n.sort(p||pf),s.length>1&&s.sort(p||pf)}function h(){for(let f=t,p=i.length;f<p;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Tg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new mf,i.set(n,[o])):s>=r.length?(o=new mf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ag(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new J,color:new Zt};break;case"SpotLight":e={position:new J,direction:new J,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function Rg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Cg=0;function Pg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Lg(i){const t=new Ag,e=Rg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new J);const s=new J,r=new Se,o=new Se;function a(c){let h=0,f=0,p=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let m=0,x=0,g=0,d=0,u=0,v=0,_=0,M=0,b=0,w=0,C=0;c.sort(Pg);for(let T=0,A=c.length;T<A;T++){const k=c[T],z=k.color,X=k.intensity,et=k.distance,nt=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)h+=z.r*X,f+=z.g*X,p+=z.b*X;else if(k.isLightProbe){for(let st=0;st<9;st++)n.probe[st].addScaledVector(k.sh.coefficients[st],X);C++}else if(k.isDirectionalLight){const st=t.get(k);if(st.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const at=k.shadow,it=e.get(k);it.shadowIntensity=at.intensity,it.shadowBias=at.bias,it.shadowNormalBias=at.normalBias,it.shadowRadius=at.radius,it.shadowMapSize=at.mapSize,n.directionalShadow[m]=it,n.directionalShadowMap[m]=nt,n.directionalShadowMatrix[m]=k.shadow.matrix,v++}n.directional[m]=st,m++}else if(k.isSpotLight){const st=t.get(k);st.position.setFromMatrixPosition(k.matrixWorld),st.color.copy(z).multiplyScalar(X),st.distance=et,st.coneCos=Math.cos(k.angle),st.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),st.decay=k.decay,n.spot[g]=st;const at=k.shadow;if(k.map&&(n.spotLightMap[b]=k.map,b++,at.updateMatrices(k),k.castShadow&&w++),n.spotLightMatrix[g]=at.matrix,k.castShadow){const it=e.get(k);it.shadowIntensity=at.intensity,it.shadowBias=at.bias,it.shadowNormalBias=at.normalBias,it.shadowRadius=at.radius,it.shadowMapSize=at.mapSize,n.spotShadow[g]=it,n.spotShadowMap[g]=nt,M++}g++}else if(k.isRectAreaLight){const st=t.get(k);st.color.copy(z).multiplyScalar(X),st.halfWidth.set(k.width*.5,0,0),st.halfHeight.set(0,k.height*.5,0),n.rectArea[d]=st,d++}else if(k.isPointLight){const st=t.get(k);if(st.color.copy(k.color).multiplyScalar(k.intensity),st.distance=k.distance,st.decay=k.decay,k.castShadow){const at=k.shadow,it=e.get(k);it.shadowIntensity=at.intensity,it.shadowBias=at.bias,it.shadowNormalBias=at.normalBias,it.shadowRadius=at.radius,it.shadowMapSize=at.mapSize,it.shadowCameraNear=at.camera.near,it.shadowCameraFar=at.camera.far,n.pointShadow[x]=it,n.pointShadowMap[x]=nt,n.pointShadowMatrix[x]=k.shadow.matrix,_++}n.point[x]=st,x++}else if(k.isHemisphereLight){const st=t.get(k);st.skyColor.copy(k.color).multiplyScalar(X),st.groundColor.copy(k.groundColor).multiplyScalar(X),n.hemi[u]=st,u++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;const I=n.hash;(I.directionalLength!==m||I.pointLength!==x||I.spotLength!==g||I.rectAreaLength!==d||I.hemiLength!==u||I.numDirectionalShadows!==v||I.numPointShadows!==_||I.numSpotShadows!==M||I.numSpotMaps!==b||I.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=g,n.rectArea.length=d,n.point.length=x,n.hemi.length=u,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,I.directionalLength=m,I.pointLength=x,I.spotLength=g,I.rectAreaLength=d,I.hemiLength=u,I.numDirectionalShadows=v,I.numPointShadows=_,I.numSpotShadows=M,I.numSpotMaps=b,I.numLightProbes=C,n.version=Cg++)}function l(c,h){let f=0,p=0,m=0,x=0,g=0;const d=h.matrixWorldInverse;for(let u=0,v=c.length;u<v;u++){const _=c[u];if(_.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),f++}else if(_.isSpotLight){const M=n.spot[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),m++}else if(_.isRectAreaLight){const M=n.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(d),o.identity(),r.copy(_.matrixWorld),r.premultiply(d),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){const M=n.point[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(d),p++}else if(_.isHemisphereLight){const M=n.hemi[g];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(d),g++}}}return{setup:a,setupView:l,state:n}}function gf(i){const t=new Lg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ig(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new gf(i),t.set(s,[a])):r>=o.length?(a=new gf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ug=`uniform sampler2D shadow_pass;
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
}`;function Ng(i,t,e){let n=new Nc;const s=new Jt,r=new Jt,o=new Ue,a=new sp({depthPacking:p0}),l=new rp,c={},h=e.maxTextureSize,f={[Yi]:vn,[vn]:Yi,[Je]:Je},p=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Dg,fragmentShader:Ug}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const x=new Be;x.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new be(x,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=iu;let u=this.type;this.render=function(w,C,I){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;const T=i.getRenderTarget(),A=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Gi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const X=u!==xi&&this.type===xi,et=u===xi&&this.type!==xi;for(let nt=0,st=w.length;nt<st;nt++){const at=w[nt],it=at.shadow;if(it===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;s.copy(it.mapSize);const mt=it.getFrameExtents();if(s.multiply(mt),r.copy(it.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/mt.x),s.x=r.x*mt.x,it.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/mt.y),s.y=r.y*mt.y,it.mapSize.y=r.y)),it.map===null||X===!0||et===!0){const Et=this.type!==xi?{minFilter:Tn,magFilter:Tn}:{};it.map!==null&&it.map.dispose(),it.map=new Ms(s.x,s.y,Et),it.map.texture.name=at.name+".shadowMap",it.camera.updateProjectionMatrix()}i.setRenderTarget(it.map),i.clear();const yt=it.getViewportCount();for(let Et=0;Et<yt;Et++){const Xt=it.getViewport(Et);o.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),z.viewport(o),it.updateMatrices(at,Et),n=it.getFrustum(),M(C,I,it.camera,at,this.type)}it.isPointLightShadow!==!0&&this.type===xi&&v(it,I),it.needsUpdate=!1}u=this.type,d.needsUpdate=!1,i.setRenderTarget(T,A,k)};function v(w,C){const I=t.update(g);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ms(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,I,p,g,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,I,m,g,null)}function _(w,C,I,T){let A=null;const k=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)A=k;else if(A=I.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const z=A.uuid,X=C.uuid;let et=c[z];et===void 0&&(et={},c[z]=et);let nt=et[X];nt===void 0&&(nt=A.clone(),et[X]=nt,C.addEventListener("dispose",b)),A=nt}if(A.visible=C.visible,A.wireframe=C.wireframe,T===xi?A.side=C.shadowSide!==null?C.shadowSide:C.side:A.side=C.shadowSide!==null?C.shadowSide:f[C.side],A.alphaMap=C.alphaMap,A.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,A.map=C.map,A.clipShadows=C.clipShadows,A.clippingPlanes=C.clippingPlanes,A.clipIntersection=C.clipIntersection,A.displacementMap=C.displacementMap,A.displacementScale=C.displacementScale,A.displacementBias=C.displacementBias,A.wireframeLinewidth=C.wireframeLinewidth,A.linewidth=C.linewidth,I.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const z=i.properties.get(A);z.light=I}return A}function M(w,C,I,T,A){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===xi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);const X=t.update(w),et=w.material;if(Array.isArray(et)){const nt=X.groups;for(let st=0,at=nt.length;st<at;st++){const it=nt[st],mt=et[it.materialIndex];if(mt&&mt.visible){const yt=_(w,mt,T,A);w.onBeforeShadow(i,w,C,I,X,yt,it),i.renderBufferDirect(I,null,X,yt,w,it),w.onAfterShadow(i,w,C,I,X,yt,it)}}}else if(et.visible){const nt=_(w,et,T,A);w.onBeforeShadow(i,w,C,I,X,nt,null),i.renderBufferDirect(I,null,X,nt,w,null),w.onAfterShadow(i,w,C,I,X,nt,null)}}const z=w.children;for(let X=0,et=z.length;X<et;X++)M(z[X],C,I,T,A)}function b(w){w.target.removeEventListener("dispose",b);for(const I in c){const T=c[I],A=w.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}const kg={[wl]:El,[Tl]:Cl,[Al]:Pl,[nr]:Rl,[El]:wl,[Cl]:Tl,[Pl]:Al,[Rl]:nr};function Fg(i,t){function e(){let Y=!1;const bt=new Ue;let ut=null;const _t=new Ue(0,0,0,0);return{setMask:function(ht){ut!==ht&&!Y&&(i.colorMask(ht,ht,ht,ht),ut=ht)},setLocked:function(ht){Y=ht},setClear:function(ht,lt,wt,Gt,ae){ae===!0&&(ht*=Gt,lt*=Gt,wt*=Gt),bt.set(ht,lt,wt,Gt),_t.equals(bt)===!1&&(i.clearColor(ht,lt,wt,Gt),_t.copy(bt))},reset:function(){Y=!1,ut=null,_t.set(-1,0,0,0)}}}function n(){let Y=!1,bt=!1,ut=null,_t=null,ht=null;return{setReversed:function(lt){if(bt!==lt){const wt=t.get("EXT_clip_control");lt?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),bt=lt;const Gt=ht;ht=null,this.setClear(Gt)}},getReversed:function(){return bt},setTest:function(lt){lt?R(i.DEPTH_TEST):N(i.DEPTH_TEST)},setMask:function(lt){ut!==lt&&!Y&&(i.depthMask(lt),ut=lt)},setFunc:function(lt){if(bt&&(lt=kg[lt]),_t!==lt){switch(lt){case wl:i.depthFunc(i.NEVER);break;case El:i.depthFunc(i.ALWAYS);break;case Tl:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Al:i.depthFunc(i.EQUAL);break;case Rl:i.depthFunc(i.GEQUAL);break;case Cl:i.depthFunc(i.GREATER);break;case Pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=lt}},setLocked:function(lt){Y=lt},setClear:function(lt){ht!==lt&&(bt&&(lt=1-lt),i.clearDepth(lt),ht=lt)},reset:function(){Y=!1,ut=null,_t=null,ht=null,bt=!1}}}function s(){let Y=!1,bt=null,ut=null,_t=null,ht=null,lt=null,wt=null,Gt=null,ae=null;return{setTest:function(ie){Y||(ie?R(i.STENCIL_TEST):N(i.STENCIL_TEST))},setMask:function(ie){bt!==ie&&!Y&&(i.stencilMask(ie),bt=ie)},setFunc:function(ie,en,Ze){(ut!==ie||_t!==en||ht!==Ze)&&(i.stencilFunc(ie,en,Ze),ut=ie,_t=en,ht=Ze)},setOp:function(ie,en,Ze){(lt!==ie||wt!==en||Gt!==Ze)&&(i.stencilOp(ie,en,Ze),lt=ie,wt=en,Gt=Ze)},setLocked:function(ie){Y=ie},setClear:function(ie){ae!==ie&&(i.clearStencil(ie),ae=ie)},reset:function(){Y=!1,bt=null,ut=null,_t=null,ht=null,lt=null,wt=null,Gt=null,ae=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},f={},p=new WeakMap,m=[],x=null,g=!1,d=null,u=null,v=null,_=null,M=null,b=null,w=null,C=new Zt(0,0,0),I=0,T=!1,A=null,k=null,z=null,X=null,et=null;const nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let st=!1,at=0;const it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(it)[1]),st=at>=1):it.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),st=at>=2);let mt=null,yt={};const Et=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),ne=new Ue().fromArray(Et),te=new Ue().fromArray(Xt);function zt(Y,bt,ut,_t){const ht=new Uint8Array(4),lt=i.createTexture();i.bindTexture(Y,lt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<ut;wt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(bt+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return lt}const S={};S[i.TEXTURE_2D]=zt(i.TEXTURE_2D,i.TEXTURE_2D,1),S[i.TEXTURE_CUBE_MAP]=zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),S[i.TEXTURE_2D_ARRAY]=zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),S[i.TEXTURE_3D]=zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),R(i.DEPTH_TEST),o.setFunc(nr),D(!1),H(mh),R(i.CULL_FACE),O(Gi);function R(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function N(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function B(Y,bt){return f[Y]!==bt?(i.bindFramebuffer(Y,bt),f[Y]=bt,Y===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=bt),Y===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function F(Y,bt){let ut=m,_t=!1;if(Y){ut=p.get(bt),ut===void 0&&(ut=[],p.set(bt,ut));const ht=Y.textures;if(ut.length!==ht.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,wt=ht.length;lt<wt;lt++)ut[lt]=i.COLOR_ATTACHMENT0+lt;ut.length=ht.length,_t=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ut)}function V(Y){return x!==Y?(i.useProgram(Y),x=Y,!0):!1}const j={[os]:i.FUNC_ADD,[zd]:i.FUNC_SUBTRACT,[Hd]:i.FUNC_REVERSE_SUBTRACT};j[Vd]=i.MIN,j[Gd]=i.MAX;const y={[Wd]:i.ZERO,[$d]:i.ONE,[Xd]:i.SRC_COLOR,[bl]:i.SRC_ALPHA,[Jd]:i.SRC_ALPHA_SATURATE,[Zd]:i.DST_COLOR,[Yd]:i.DST_ALPHA,[qd]:i.ONE_MINUS_SRC_COLOR,[Sl]:i.ONE_MINUS_SRC_ALPHA,[Kd]:i.ONE_MINUS_DST_COLOR,[jd]:i.ONE_MINUS_DST_ALPHA,[Qd]:i.CONSTANT_COLOR,[t0]:i.ONE_MINUS_CONSTANT_COLOR,[e0]:i.CONSTANT_ALPHA,[n0]:i.ONE_MINUS_CONSTANT_ALPHA};function O(Y,bt,ut,_t,ht,lt,wt,Gt,ae,ie){if(Y===Gi){g===!0&&(N(i.BLEND),g=!1);return}if(g===!1&&(R(i.BLEND),g=!0),Y!==Bd){if(Y!==d||ie!==T){if((u!==os||M!==os)&&(i.blendEquation(i.FUNC_ADD),u=os,M=os),ie)switch(Y){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yl:i.blendFunc(i.ONE,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}v=null,_=null,b=null,w=null,C.set(0,0,0),I=0,d=Y,T=ie}return}ht=ht||bt,lt=lt||ut,wt=wt||_t,(bt!==u||ht!==M)&&(i.blendEquationSeparate(j[bt],j[ht]),u=bt,M=ht),(ut!==v||_t!==_||lt!==b||wt!==w)&&(i.blendFuncSeparate(y[ut],y[_t],y[lt],y[wt]),v=ut,_=_t,b=lt,w=wt),(Gt.equals(C)===!1||ae!==I)&&(i.blendColor(Gt.r,Gt.g,Gt.b,ae),C.copy(Gt),I=ae),d=Y,T=!1}function W(Y,bt){Y.side===Je?N(i.CULL_FACE):R(i.CULL_FACE);let ut=Y.side===vn;bt&&(ut=!ut),D(ut),Y.blending===Ks&&Y.transparent===!1?O(Gi):O(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const _t=Y.stencilWrite;a.setTest(_t),_t&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),q(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?R(i.SAMPLE_ALPHA_TO_COVERAGE):N(i.SAMPLE_ALPHA_TO_COVERAGE)}function D(Y){A!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),A=Y)}function H(Y){Y!==kd?(R(i.CULL_FACE),Y!==k&&(Y===mh?i.cullFace(i.BACK):Y===Fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):N(i.CULL_FACE),k=Y}function G(Y){Y!==z&&(st&&i.lineWidth(Y),z=Y)}function q(Y,bt,ut){Y?(R(i.POLYGON_OFFSET_FILL),(X!==bt||et!==ut)&&(i.polygonOffset(bt,ut),X=bt,et=ut)):N(i.POLYGON_OFFSET_FILL)}function ot(Y){Y?R(i.SCISSOR_TEST):N(i.SCISSOR_TEST)}function vt(Y){Y===void 0&&(Y=i.TEXTURE0+nt-1),mt!==Y&&(i.activeTexture(Y),mt=Y)}function xt(Y,bt,ut){ut===void 0&&(mt===null?ut=i.TEXTURE0+nt-1:ut=mt);let _t=yt[ut];_t===void 0&&(_t={type:void 0,texture:void 0},yt[ut]=_t),(_t.type!==Y||_t.texture!==bt)&&(mt!==ut&&(i.activeTexture(ut),mt=ut),i.bindTexture(Y,bt||S[Y]),_t.type=Y,_t.texture=bt)}function P(){const Y=yt[mt];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function rt(){try{i.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Z(){try{i.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pt(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function gt(){try{i.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function It(){try{i.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Dt(){try{i.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{i.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Tt(Y){ne.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),ne.copy(Y))}function Ht(Y){te.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),te.copy(Y))}function Ft(Y,bt){let ut=c.get(bt);ut===void 0&&(ut=new WeakMap,c.set(bt,ut));let _t=ut.get(Y);_t===void 0&&(_t=i.getUniformBlockIndex(bt,Y.name),ut.set(Y,_t))}function Rt(Y,bt){const _t=c.get(bt).get(Y);l.get(bt)!==_t&&(i.uniformBlockBinding(bt,_t,Y.__bindingPointIndex),l.set(bt,_t))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},mt=null,yt={},f={},p=new WeakMap,m=[],x=null,g=!1,d=null,u=null,v=null,_=null,M=null,b=null,w=null,C=new Zt(0,0,0),I=0,T=!1,A=null,k=null,z=null,X=null,et=null,ne.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:R,disable:N,bindFramebuffer:B,drawBuffers:F,useProgram:V,setBlending:O,setMaterial:W,setFlipSided:D,setCullFace:H,setLineWidth:G,setPolygonOffset:q,setScissorTest:ot,activeTexture:vt,bindTexture:xt,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:$,texImage2D:Dt,texImage3D:Mt,updateUBOMapping:Ft,uniformBlockBinding:Rt,texStorage2D:gt,texStorage3D:It,texSubImage2D:rt,texSubImage3D:Z,compressedTexSubImage2D:K,compressedTexSubImage3D:pt,scissor:Tt,viewport:Ht,reset:qt}}function Og(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap;let f;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,E){return m?new OffscreenCanvas(P,E):oo("canvas")}function g(P,E,$){let rt=1;const Z=xt(P);if((Z.width>$||Z.height>$)&&(rt=$/Math.max(Z.width,Z.height)),rt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor(rt*Z.width),pt=Math.floor(rt*Z.height);f===void 0&&(f=x(K,pt));const gt=E?x(K,pt):f;return gt.width=K,gt.height=pt,gt.getContext("2d").drawImage(P,0,0,K,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+K+"x"+pt+")."),gt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),P;return P}function d(P){return P.generateMipmaps}function u(P){i.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,E,$,rt,Z=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=E;if(E===i.RED&&($===i.FLOAT&&(K=i.R32F),$===i.HALF_FLOAT&&(K=i.R16F),$===i.UNSIGNED_BYTE&&(K=i.R8)),E===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.R8UI),$===i.UNSIGNED_SHORT&&(K=i.R16UI),$===i.UNSIGNED_INT&&(K=i.R32UI),$===i.BYTE&&(K=i.R8I),$===i.SHORT&&(K=i.R16I),$===i.INT&&(K=i.R32I)),E===i.RG&&($===i.FLOAT&&(K=i.RG32F),$===i.HALF_FLOAT&&(K=i.RG16F),$===i.UNSIGNED_BYTE&&(K=i.RG8)),E===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.RG8UI),$===i.UNSIGNED_SHORT&&(K=i.RG16UI),$===i.UNSIGNED_INT&&(K=i.RG32UI),$===i.BYTE&&(K=i.RG8I),$===i.SHORT&&(K=i.RG16I),$===i.INT&&(K=i.RG32I)),E===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.RGB8UI),$===i.UNSIGNED_SHORT&&(K=i.RGB16UI),$===i.UNSIGNED_INT&&(K=i.RGB32UI),$===i.BYTE&&(K=i.RGB8I),$===i.SHORT&&(K=i.RGB16I),$===i.INT&&(K=i.RGB32I)),E===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),$===i.UNSIGNED_INT&&(K=i.RGBA32UI),$===i.BYTE&&(K=i.RGBA8I),$===i.SHORT&&(K=i.RGBA16I),$===i.INT&&(K=i.RGBA32I)),E===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),E===i.RGBA){const pt=Z?ro:fe.getTransfer(rt);$===i.FLOAT&&(K=i.RGBA32F),$===i.HALF_FLOAT&&(K=i.RGBA16F),$===i.UNSIGNED_BYTE&&(K=pt===ve?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(P,E){let $;return P?E===null||E===xs||E===$r?$=i.DEPTH24_STENCIL8:E===ai?$=i.DEPTH32F_STENCIL8:E===Wr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===xs||E===$r?$=i.DEPTH_COMPONENT24:E===ai?$=i.DEPTH_COMPONENT32F:E===Wr&&($=i.DEPTH_COMPONENT16),$}function b(P,E){return d(P)===!0||P.isFramebufferTexture&&P.minFilter!==Tn&&P.minFilter!==zn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function w(P){const E=P.target;E.removeEventListener("dispose",w),I(E),E.isVideoTexture&&h.delete(E)}function C(P){const E=P.target;E.removeEventListener("dispose",C),A(E)}function I(P){const E=n.get(P);if(E.__webglInit===void 0)return;const $=P.source,rt=p.get($);if(rt){const Z=rt[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&T(P),Object.keys(rt).length===0&&p.delete($)}n.remove(P)}function T(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const $=P.source,rt=p.get($);delete rt[E.__cacheKey],o.memory.textures--}function A(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(E.__webglFramebuffer[rt]))for(let Z=0;Z<E.__webglFramebuffer[rt].length;Z++)i.deleteFramebuffer(E.__webglFramebuffer[rt][Z]);else i.deleteFramebuffer(E.__webglFramebuffer[rt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[rt])}else{if(Array.isArray(E.__webglFramebuffer))for(let rt=0;rt<E.__webglFramebuffer.length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[rt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let rt=0;rt<E.__webglColorRenderbuffer.length;rt++)E.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[rt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const $=P.textures;for(let rt=0,Z=$.length;rt<Z;rt++){const K=n.get($[rt]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove($[rt])}n.remove(P)}let k=0;function z(){k=0}function X(){const P=k;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),k+=1,P}function et(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function nt(P,E){const $=n.get(P);if(P.isVideoTexture&&ot(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){const rt=P.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{S($,P,E);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+E)}function st(P,E){const $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){S($,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+E)}function at(P,E){const $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){S($,P,E);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+E)}function it(P,E){const $=n.get(P);if(P.version>0&&$.__version!==P.version){R($,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+E)}const mt={[Dl]:i.REPEAT,[us]:i.CLAMP_TO_EDGE,[Ul]:i.MIRRORED_REPEAT},yt={[Tn]:i.NEAREST,[u0]:i.NEAREST_MIPMAP_NEAREST,[da]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},Et={[g0]:i.NEVER,[b0]:i.ALWAYS,[v0]:i.LESS,[du]:i.LEQUAL,[_0]:i.EQUAL,[y0]:i.GEQUAL,[x0]:i.GREATER,[M0]:i.NOTEQUAL};function Xt(P,E){if(E.type===ai&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===zn||E.magFilter===Po||E.magFilter===da||E.magFilter===ds||E.minFilter===zn||E.minFilter===Po||E.minFilter===da||E.minFilter===ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,mt[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,mt[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,mt[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,yt[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,yt[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Et[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Tn||E.minFilter!==da&&E.minFilter!==ds||E.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ne(P,E){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",w));const rt=E.source;let Z=p.get(rt);Z===void 0&&(Z={},p.set(rt,Z));const K=et(E);if(K!==P.__cacheKey){Z[K]===void 0&&(Z[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),Z[K].usedTimes++;const pt=Z[P.__cacheKey];pt!==void 0&&(Z[P.__cacheKey].usedTimes--,pt.usedTimes===0&&T(E)),P.__cacheKey=K,P.__webglTexture=Z[K].texture}return $}function te(P,E,$){return Math.floor(Math.floor(P/$)/E)}function zt(P,E,$,rt){const K=P.updateRanges;if(K.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,$,rt,E.data);else{K.sort((Mt,Tt)=>Mt.start-Tt.start);let pt=0;for(let Mt=1;Mt<K.length;Mt++){const Tt=K[pt],Ht=K[Mt],Ft=Tt.start+Tt.count,Rt=te(Ht.start,E.width,4),qt=te(Tt.start,E.width,4);Ht.start<=Ft+1&&Rt===qt&&te(Ht.start+Ht.count-1,E.width,4)===Rt?Tt.count=Math.max(Tt.count,Ht.start+Ht.count-Tt.start):(++pt,K[pt]=Ht)}K.length=pt+1;const gt=i.getParameter(i.UNPACK_ROW_LENGTH),It=i.getParameter(i.UNPACK_SKIP_PIXELS),Dt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Mt=0,Tt=K.length;Mt<Tt;Mt++){const Ht=K[Mt],Ft=Math.floor(Ht.start/4),Rt=Math.ceil(Ht.count/4),qt=Ft%E.width,Y=Math.floor(Ft/E.width),bt=Rt,ut=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Y),e.texSubImage2D(i.TEXTURE_2D,0,qt,Y,bt,ut,$,rt,E.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,It),i.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function S(P,E,$){let rt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=i.TEXTURE_3D);const Z=ne(P,E),K=E.source;e.bindTexture(rt,P.__webglTexture,i.TEXTURE0+$);const pt=n.get(K);if(K.version!==pt.__version||Z===!0){e.activeTexture(i.TEXTURE0+$);const gt=fe.getPrimaries(fe.workingColorSpace),It=E.colorSpace===zi?null:fe.getPrimaries(E.colorSpace),Dt=E.colorSpace===zi||gt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Mt=g(E.image,!1,s.maxTextureSize);Mt=vt(E,Mt);const Tt=r.convert(E.format,E.colorSpace),Ht=r.convert(E.type);let Ft=_(E.internalFormat,Tt,Ht,E.colorSpace,E.isVideoTexture);Xt(rt,E);let Rt;const qt=E.mipmaps,Y=E.isVideoTexture!==!0,bt=pt.__version===void 0||Z===!0,ut=K.dataReady,_t=b(E,Mt);if(E.isDepthTexture)Ft=M(E.format===qr,E.type),bt&&(Y?e.texStorage2D(i.TEXTURE_2D,1,Ft,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,Ft,Mt.width,Mt.height,0,Tt,Ht,null));else if(E.isDataTexture)if(qt.length>0){Y&&bt&&e.texStorage2D(i.TEXTURE_2D,_t,Ft,qt[0].width,qt[0].height);for(let ht=0,lt=qt.length;ht<lt;ht++)Rt=qt[ht],Y?ut&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Rt.width,Rt.height,Tt,Ht,Rt.data):e.texImage2D(i.TEXTURE_2D,ht,Ft,Rt.width,Rt.height,0,Tt,Ht,Rt.data);E.generateMipmaps=!1}else Y?(bt&&e.texStorage2D(i.TEXTURE_2D,_t,Ft,Mt.width,Mt.height),ut&&zt(E,Mt,Tt,Ht)):e.texImage2D(i.TEXTURE_2D,0,Ft,Mt.width,Mt.height,0,Tt,Ht,Mt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Y&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Ft,qt[0].width,qt[0].height,Mt.depth);for(let ht=0,lt=qt.length;ht<lt;ht++)if(Rt=qt[ht],E.format!==Yn)if(Tt!==null)if(Y){if(ut)if(E.layerUpdates.size>0){const wt=$h(Rt.width,Rt.height,E.format,E.type);for(const Gt of E.layerUpdates){const ae=Rt.data.subarray(Gt*wt/Rt.data.BYTES_PER_ELEMENT,(Gt+1)*wt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Gt,Rt.width,Rt.height,1,Tt,ae)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Rt.width,Rt.height,Mt.depth,Tt,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,Ft,Rt.width,Rt.height,Mt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Rt.width,Rt.height,Mt.depth,Tt,Ht,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,Ft,Rt.width,Rt.height,Mt.depth,0,Tt,Ht,Rt.data)}else{Y&&bt&&e.texStorage2D(i.TEXTURE_2D,_t,Ft,qt[0].width,qt[0].height);for(let ht=0,lt=qt.length;ht<lt;ht++)Rt=qt[ht],E.format!==Yn?Tt!==null?Y?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,Rt.width,Rt.height,Tt,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,Ft,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?ut&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Rt.width,Rt.height,Tt,Ht,Rt.data):e.texImage2D(i.TEXTURE_2D,ht,Ft,Rt.width,Rt.height,0,Tt,Ht,Rt.data)}else if(E.isDataArrayTexture)if(Y){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Ft,Mt.width,Mt.height,Mt.depth),ut)if(E.layerUpdates.size>0){const ht=$h(Mt.width,Mt.height,E.format,E.type);for(const lt of E.layerUpdates){const wt=Mt.data.subarray(lt*ht/Mt.data.BYTES_PER_ELEMENT,(lt+1)*ht/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,Mt.width,Mt.height,1,Tt,Ht,wt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Tt,Ht,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,Mt.width,Mt.height,Mt.depth,0,Tt,Ht,Mt.data);else if(E.isData3DTexture)Y?(bt&&e.texStorage3D(i.TEXTURE_3D,_t,Ft,Mt.width,Mt.height,Mt.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Tt,Ht,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,Mt.width,Mt.height,Mt.depth,0,Tt,Ht,Mt.data);else if(E.isFramebufferTexture){if(bt)if(Y)e.texStorage2D(i.TEXTURE_2D,_t,Ft,Mt.width,Mt.height);else{let ht=Mt.width,lt=Mt.height;for(let wt=0;wt<_t;wt++)e.texImage2D(i.TEXTURE_2D,wt,Ft,ht,lt,0,Tt,Ht,null),ht>>=1,lt>>=1}}else if(qt.length>0){if(Y&&bt){const ht=xt(qt[0]);e.texStorage2D(i.TEXTURE_2D,_t,Ft,ht.width,ht.height)}for(let ht=0,lt=qt.length;ht<lt;ht++)Rt=qt[ht],Y?ut&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Tt,Ht,Rt):e.texImage2D(i.TEXTURE_2D,ht,Ft,Tt,Ht,Rt);E.generateMipmaps=!1}else if(Y){if(bt){const ht=xt(Mt);e.texStorage2D(i.TEXTURE_2D,_t,Ft,ht.width,ht.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Ht,Mt)}else e.texImage2D(i.TEXTURE_2D,0,Ft,Tt,Ht,Mt);d(E)&&u(rt),pt.__version=K.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function R(P,E,$){if(E.image.length!==6)return;const rt=ne(P,E),Z=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+$);const K=n.get(Z);if(Z.version!==K.__version||rt===!0){e.activeTexture(i.TEXTURE0+$);const pt=fe.getPrimaries(fe.workingColorSpace),gt=E.colorSpace===zi?null:fe.getPrimaries(E.colorSpace),It=E.colorSpace===zi||pt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const Dt=E.isCompressedTexture||E.image[0].isCompressedTexture,Mt=E.image[0]&&E.image[0].isDataTexture,Tt=[];for(let lt=0;lt<6;lt++)!Dt&&!Mt?Tt[lt]=g(E.image[lt],!0,s.maxCubemapSize):Tt[lt]=Mt?E.image[lt].image:E.image[lt],Tt[lt]=vt(E,Tt[lt]);const Ht=Tt[0],Ft=r.convert(E.format,E.colorSpace),Rt=r.convert(E.type),qt=_(E.internalFormat,Ft,Rt,E.colorSpace),Y=E.isVideoTexture!==!0,bt=K.__version===void 0||rt===!0,ut=Z.dataReady;let _t=b(E,Ht);Xt(i.TEXTURE_CUBE_MAP,E);let ht;if(Dt){Y&&bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,qt,Ht.width,Ht.height);for(let lt=0;lt<6;lt++){ht=Tt[lt].mipmaps;for(let wt=0;wt<ht.length;wt++){const Gt=ht[wt];E.format!==Yn?Ft!==null?Y?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,wt,0,0,Gt.width,Gt.height,Ft,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,wt,qt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,wt,0,0,Gt.width,Gt.height,Ft,Rt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,wt,qt,Gt.width,Gt.height,0,Ft,Rt,Gt.data)}}}else{if(ht=E.mipmaps,Y&&bt){ht.length>0&&_t++;const lt=xt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,qt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(Mt){Y?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Tt[lt].width,Tt[lt].height,Ft,Rt,Tt[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,qt,Tt[lt].width,Tt[lt].height,0,Ft,Rt,Tt[lt].data);for(let wt=0;wt<ht.length;wt++){const ae=ht[wt].image[lt].image;Y?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,wt+1,0,0,ae.width,ae.height,Ft,Rt,ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,wt+1,qt,ae.width,ae.height,0,Ft,Rt,ae.data)}}else{Y?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ft,Rt,Tt[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,qt,Ft,Rt,Tt[lt]);for(let wt=0;wt<ht.length;wt++){const Gt=ht[wt];Y?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,wt+1,0,0,Ft,Rt,Gt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,wt+1,qt,Ft,Rt,Gt.image[lt])}}}d(E)&&u(i.TEXTURE_CUBE_MAP),K.__version=Z.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function N(P,E,$,rt,Z,K){const pt=r.convert($.format,$.colorSpace),gt=r.convert($.type),It=_($.internalFormat,pt,gt,$.colorSpace),Dt=n.get(E),Mt=n.get($);if(Mt.__renderTarget=E,!Dt.__hasExternalTextures){const Tt=Math.max(1,E.width>>K),Ht=Math.max(1,E.height>>K);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,K,It,Tt,Ht,E.depth,0,pt,gt,null):e.texImage2D(Z,K,It,Tt,Ht,0,pt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),q(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,Z,Mt.__webglTexture,0,G(E)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,Z,Mt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function B(P,E,$){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const rt=E.depthTexture,Z=rt&&rt.isDepthTexture?rt.type:null,K=M(E.stencilBuffer,Z),pt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=G(E);q(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,K,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,P)}else{const rt=E.textures;for(let Z=0;Z<rt.length;Z++){const K=rt[Z],pt=r.convert(K.format,K.colorSpace),gt=r.convert(K.type),It=_(K.internalFormat,pt,gt,K.colorSpace),Dt=G(E);$&&q(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,It,E.width,E.height):q(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,It,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,It,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function F(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const rt=n.get(E.depthTexture);rt.__renderTarget=E,(!rt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),nt(E.depthTexture,0);const Z=rt.__webglTexture,K=G(E);if(E.depthTexture.format===Xr)q(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(E.depthTexture.format===qr)q(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function V(P){const E=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const rt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){const Z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",Z)};rt.addEventListener("dispose",Z),E.__depthDisposeCallback=Z}E.__boundDepthTexture=rt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const rt=P.texture.mipmaps;rt&&rt.length>0?F(E.__webglFramebuffer[0],P):F(E.__webglFramebuffer,P)}else if($){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=i.createRenderbuffer(),B(E.__webglDepthbuffer[rt],P,!1);else{const Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,K)}}else{const rt=P.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),B(E.__webglDepthbuffer,P,!1);else{const Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,K)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(P,E,$){const rt=n.get(P);E!==void 0&&N(rt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&V(P)}function y(P){const E=P.texture,$=n.get(P),rt=n.get(E);P.addEventListener("dispose",C);const Z=P.textures,K=P.isWebGLCubeRenderTarget===!0,pt=Z.length>1;if(pt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=E.version,o.memory.textures++),K){$.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[gt]=[];for(let It=0;It<E.mipmaps.length;It++)$.__webglFramebuffer[gt][It]=i.createFramebuffer()}else $.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let gt=0;gt<E.mipmaps.length;gt++)$.__webglFramebuffer[gt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(pt)for(let gt=0,It=Z.length;gt<It;gt++){const Dt=n.get(Z[gt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&q(P)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let gt=0;gt<Z.length;gt++){const It=Z[gt];$.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[gt]);const Dt=r.convert(It.format,It.colorSpace),Mt=r.convert(It.type),Tt=_(It.internalFormat,Dt,Mt,It.colorSpace,P.isXRRenderTarget===!0),Ht=G(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,Tt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,$.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),B($.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,E);for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0)for(let It=0;It<E.mipmaps.length;It++)N($.__webglFramebuffer[gt][It],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It);else N($.__webglFramebuffer[gt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);d(E)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){for(let gt=0,It=Z.length;gt<It;gt++){const Dt=Z[gt],Mt=n.get(Dt);let Tt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Tt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,Mt.__webglTexture),Xt(Tt,Dt),N($.__webglFramebuffer,P,Dt,i.COLOR_ATTACHMENT0+gt,Tt,0),d(Dt)&&u(Tt)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(gt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,rt.__webglTexture),Xt(gt,E),E.mipmaps&&E.mipmaps.length>0)for(let It=0;It<E.mipmaps.length;It++)N($.__webglFramebuffer[It],P,E,i.COLOR_ATTACHMENT0,gt,It);else N($.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,gt,0);d(E)&&u(gt),e.unbindTexture()}P.depthBuffer&&V(P)}function O(P){const E=P.textures;for(let $=0,rt=E.length;$<rt;$++){const Z=E[$];if(d(Z)){const K=v(P),pt=n.get(Z).__webglTexture;e.bindTexture(K,pt),u(K),e.unbindTexture()}}}const W=[],D=[];function H(P){if(P.samples>0){if(q(P)===!1){const E=P.textures,$=P.width,rt=P.height;let Z=i.COLOR_BUFFER_BIT;const K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(P),gt=E.length>1;if(gt)for(let Dt=0;Dt<E.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer);const It=P.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let Dt=0;Dt<E.length;Dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[Dt]);const Mt=n.get(E[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,$,rt,0,0,$,rt,Z,i.NEAREST),l===!0&&(W.length=0,D.length=0,W.push(i.COLOR_ATTACHMENT0+Dt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(W.push(K),D.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,W))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Dt=0;Dt<E.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[Dt]);const Mt=n.get(E[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function G(P){return Math.min(s.maxSamples,P.samples)}function q(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ot(P){const E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function vt(P,E){const $=P.colorSpace,rt=P.format,Z=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==rr&&$!==zi&&(fe.getTransfer($)===ve?(rt!==Yn||Z!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function xt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=z,this.setTexture2D=nt,this.setTexture2DArray=st,this.setTexture3D=at,this.setTextureCube=it,this.rebindTextures=j,this.setupRenderTarget=y,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=N,this.useMultisampledRTT=q}function Bg(i,t){function e(n,s=zi){let r;const o=fe.getTransfer(s);if(n===fi)return i.UNSIGNED_BYTE;if(n===Rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ru)return i.BYTE;if(n===au)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===Ac)return i.INT;if(n===xs)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===ia)return i.HALF_FLOAT;if(n===cu)return i.ALPHA;if(n===hu)return i.RGB;if(n===Yn)return i.RGBA;if(n===Xr)return i.DEPTH_COMPONENT;if(n===qr)return i.DEPTH_STENCIL;if(n===Pc)return i.RED;if(n===Lc)return i.RED_INTEGER;if(n===fu)return i.RG;if(n===Ic)return i.RG_INTEGER;if(n===Dc)return i.RGBA_INTEGER;if(n===$a||n===Xa||n===qa||n===Ya)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nl||n===kl||n===Fl||n===Ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bl||n===zl||n===Hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bl||n===zl)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vl||n===Gl||n===Wl||n===$l||n===Xl||n===ql||n===Yl||n===jl||n===Zl||n===Kl||n===Jl||n===Ql||n===tc||n===ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$l)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ql)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ql)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nc||n===ic||n===sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===nc)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rc||n===ac||n===oc||n===lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hg=`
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

}`;class Vg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Au(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ri({vertexShader:zg,fragmentShader:Hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new ra(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gg extends cr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,m=null,x=null;const g=typeof XRWebGLBinding<"u",d=new Vg,u={},v=e.getContextAttributes();let _=null,M=null;const b=[],w=[],C=new Jt;let I=null;const T=new Nn;T.viewport=new Ue;const A=new Nn;A.viewport=new Ue;const k=[T,A],z=new hp;let X=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(S){let R=b[S];return R===void 0&&(R=new Qo,b[S]=R),R.getTargetRaySpace()},this.getControllerGrip=function(S){let R=b[S];return R===void 0&&(R=new Qo,b[S]=R),R.getGripSpace()},this.getHand=function(S){let R=b[S];return R===void 0&&(R=new Qo,b[S]=R),R.getHandSpace()};function nt(S){const R=w.indexOf(S.inputSource);if(R===-1)return;const N=b[R];N!==void 0&&(N.update(S.inputSource,S.frame,c||o),N.dispatchEvent({type:S.type,data:S.inputSource}))}function st(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",st),s.removeEventListener("inputsourceschange",at);for(let S=0;S<b.length;S++){const R=w[S];R!==null&&(w[S]=null,b[S].disconnect(R))}X=null,et=null,d.reset();for(const S in u)delete u[S];t.setRenderTarget(_),m=null,p=null,f=null,s=null,M=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(S){r=S,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(S){a=S,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(S){c=S},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(S){if(s=S,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",st),s.addEventListener("inputsourceschange",at),v.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(C),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let N=null,B=null,F=null;v.depth&&(F=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,N=v.stencil?qr:Xr,B=v.stencil?$r:xs);const V={colorFormat:e.RGBA8,depthFormat:F,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(V),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Ms(p.textureWidth,p.textureHeight,{format:Yn,type:fi,depthTexture:new Tu(p.textureWidth,p.textureHeight,B,void 0,void 0,void 0,void 0,void 0,void 0,N),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const N={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,N),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Ms(m.framebufferWidth,m.framebufferHeight,{format:Yn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function at(S){for(let R=0;R<S.removed.length;R++){const N=S.removed[R],B=w.indexOf(N);B>=0&&(w[B]=null,b[B].disconnect(N))}for(let R=0;R<S.added.length;R++){const N=S.added[R];let B=w.indexOf(N);if(B===-1){for(let V=0;V<b.length;V++)if(V>=w.length){w.push(N),B=V;break}else if(w[V]===null){w[V]=N,B=V;break}if(B===-1)break}const F=b[B];F&&F.connect(N)}}const it=new J,mt=new J;function yt(S,R,N){it.setFromMatrixPosition(R.matrixWorld),mt.setFromMatrixPosition(N.matrixWorld);const B=it.distanceTo(mt),F=R.projectionMatrix.elements,V=N.projectionMatrix.elements,j=F[14]/(F[10]-1),y=F[14]/(F[10]+1),O=(F[9]+1)/F[5],W=(F[9]-1)/F[5],D=(F[8]-1)/F[0],H=(V[8]+1)/V[0],G=j*D,q=j*H,ot=B/(-D+H),vt=ot*-D;if(R.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(vt),S.translateZ(ot),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert(),F[10]===-1)S.projectionMatrix.copy(R.projectionMatrix),S.projectionMatrixInverse.copy(R.projectionMatrixInverse);else{const xt=j+ot,P=y+ot,E=G-vt,$=q+(B-vt),rt=O*y/P*xt,Z=W*y/P*xt;S.projectionMatrix.makePerspective(E,$,rt,Z,xt,P),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()}}function Et(S,R){R===null?S.matrixWorld.copy(S.matrix):S.matrixWorld.multiplyMatrices(R.matrixWorld,S.matrix),S.matrixWorldInverse.copy(S.matrixWorld).invert()}this.updateCamera=function(S){if(s===null)return;let R=S.near,N=S.far;d.texture!==null&&(d.depthNear>0&&(R=d.depthNear),d.depthFar>0&&(N=d.depthFar)),z.near=A.near=T.near=R,z.far=A.far=T.far=N,(X!==z.near||et!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),X=z.near,et=z.far),z.layers.mask=S.layers.mask|6,T.layers.mask=z.layers.mask&3,A.layers.mask=z.layers.mask&5;const B=S.parent,F=z.cameras;Et(z,B);for(let V=0;V<F.length;V++)Et(F[V],B);F.length===2?yt(z,T,A):z.projectionMatrix.copy(T.projectionMatrix),Xt(S,z,B)};function Xt(S,R,N){N===null?S.matrix.copy(R.matrixWorld):(S.matrix.copy(N.matrixWorld),S.matrix.invert(),S.matrix.multiply(R.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(R.projectionMatrix),S.projectionMatrixInverse.copy(R.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=hc*2*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(S){l=S,p!==null&&(p.fixedFoveation=S),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=S)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(z)},this.getCameraTexture=function(S){return u[S]};let ne=null;function te(S,R){if(h=R.getViewerPose(c||o),x=R,h!==null){const N=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let B=!1;N.length!==z.cameras.length&&(z.cameras.length=0,B=!0);for(let y=0;y<N.length;y++){const O=N[y];let W=null;if(m!==null)W=m.getViewport(O);else{const H=f.getViewSubImage(p,O);W=H.viewport,y===0&&(t.setRenderTargetTextures(M,H.colorTexture,H.depthStencilTexture),t.setRenderTarget(M))}let D=k[y];D===void 0&&(D=new Nn,D.layers.enable(y),D.viewport=new Ue,k[y]=D),D.matrix.fromArray(O.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(O.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(W.x,W.y,W.width,W.height),y===0&&(z.matrix.copy(D.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),B===!0&&z.cameras.push(D)}const F=s.enabledFeatures;if(F&&F.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();const y=f.getDepthInformation(N[0]);y&&y.isValid&&y.texture&&d.init(y,s.renderState)}if(F&&F.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let y=0;y<N.length;y++){const O=N[y].camera;if(O){let W=u[O];W||(W=new Au,u[O]=W);const D=f.getCameraImage(O);W.sourceTexture=D}}}}for(let N=0;N<b.length;N++){const B=w[N],F=b[N];B!==null&&F!==void 0&&F.update(B,R,c||o)}ne&&ne(S,R),R.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:R}),x=null}const zt=new Pu;zt.setAnimationLoop(te),this.setAnimationLoop=function(S){ne=S},this.dispose=function(){}}}const is=new ui,Wg=new Se;function $g(i,t){function e(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function n(d,u){u.color.getRGB(d.fogColor.value,Mu(i)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function s(d,u,v,_,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(d,u):u.isMeshToonMaterial?(r(d,u),f(d,u)):u.isMeshPhongMaterial?(r(d,u),h(d,u)):u.isMeshStandardMaterial?(r(d,u),p(d,u),u.isMeshPhysicalMaterial&&m(d,u,M)):u.isMeshMatcapMaterial?(r(d,u),x(d,u)):u.isMeshDepthMaterial?r(d,u):u.isMeshDistanceMaterial?(r(d,u),g(d,u)):u.isMeshNormalMaterial?r(d,u):u.isLineBasicMaterial?(o(d,u),u.isLineDashedMaterial&&a(d,u)):u.isPointsMaterial?l(d,u,v,_):u.isSpriteMaterial?c(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,e(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===vn&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,e(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===vn&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,e(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,e(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);const v=t.get(u),_=v.envMap,M=v.envMapRotation;_&&(d.envMap.value=_,is.copy(M),is.x*=-1,is.y*=-1,is.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),d.envMapRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(is)),d.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap&&(d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,d.lightMapTransform)),u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,d.aoMapTransform))}function o(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform))}function a(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function l(d,u,v,_){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*v,d.scale.value=_*.5,u.map&&(d.map.value=u.map,e(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function c(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function h(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function f(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function p(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,d.roughnessMapTransform)),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function m(d,u,v){d.ior.value=u.ior,u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===vn&&d.clearcoatNormalScale.value.negate())),u.dispersion>0&&(d.dispersion.value=u.dispersion),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,u){u.matcap&&(d.matcap.value=u.matcap)}function g(d,u){const v=t.get(u).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xg(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){const M=_.program;n.uniformBlockBinding(v,M)}function c(v,_){let M=s[v.id];M===void 0&&(x(v),M=h(v),s[v.id]=M,v.addEventListener("dispose",d));const b=_.program;n.updateUBOMapping(v,b);const w=t.render.frame;r[v.id]!==w&&(p(v),r[v.id]=w)}function h(v){const _=f();v.__bindingPointIndex=_;const M=i.createBuffer(),b=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,M),M}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){const _=s[v.id],M=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,C=M.length;w<C;w++){const I=Array.isArray(M[w])?M[w]:[M[w]];for(let T=0,A=I.length;T<A;T++){const k=I[T];if(m(k,w,T,b)===!0){const z=k.__offset,X=Array.isArray(k.value)?k.value:[k.value];let et=0;for(let nt=0;nt<X.length;nt++){const st=X[nt],at=g(st);typeof st=="number"||typeof st=="boolean"?(k.__data[0]=st,i.bufferSubData(i.UNIFORM_BUFFER,z+et,k.__data)):st.isMatrix3?(k.__data[0]=st.elements[0],k.__data[1]=st.elements[1],k.__data[2]=st.elements[2],k.__data[3]=0,k.__data[4]=st.elements[3],k.__data[5]=st.elements[4],k.__data[6]=st.elements[5],k.__data[7]=0,k.__data[8]=st.elements[6],k.__data[9]=st.elements[7],k.__data[10]=st.elements[8],k.__data[11]=0):(st.toArray(k.__data,et),et+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(v,_,M,b){const w=v.value,C=_+"_"+M;if(b[C]===void 0)return typeof w=="number"||typeof w=="boolean"?b[C]=w:b[C]=w.clone(),!0;{const I=b[C];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return b[C]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function x(v){const _=v.uniforms;let M=0;const b=16;for(let C=0,I=_.length;C<I;C++){const T=Array.isArray(_[C])?_[C]:[_[C]];for(let A=0,k=T.length;A<k;A++){const z=T[A],X=Array.isArray(z.value)?z.value:[z.value];for(let et=0,nt=X.length;et<nt;et++){const st=X[et],at=g(st),it=M%b,mt=it%at.boundary,yt=it+mt;M+=mt,yt!==0&&b-yt<at.storage&&(M+=b-yt),z.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=at.storage}}}const w=M%b;return w>0&&(M+=b-w),v.__size=M,v.__cache={},this}function g(v){const _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function d(v){const _=v.target;_.removeEventListener("dispose",d);const M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}class qg{constructor(t={}){const{canvas:e=w0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const x=new Uint32Array(4),g=new Int32Array(4);let d=null,u=null;const v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let b=!1;this._outputColorSpace=un;let w=0,C=0,I=null,T=-1,A=null;const k=new Ue,z=new Ue;let X=null;const et=new Zt(0);let nt=0,st=e.width,at=e.height,it=1,mt=null,yt=null;const Et=new Ue(0,0,st,at),Xt=new Ue(0,0,st,at);let ne=!1;const te=new Nc;let zt=!1,S=!1;const R=new Se,N=new J,B=new Ue,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let V=!1;function j(){return I===null?it:1}let y=n;function O(L,Q){return e.getContext(L,Q)}try{const L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ec}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",ht,!1),y===null){const Q="webgl2";if(y=O(Q,L),y===null)throw O(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let W,D,H,G,q,ot,vt,xt,P,E,$,rt,Z,K,pt,gt,It,Dt,Mt,Tt,Ht,Ft,Rt,qt;function Y(){W=new i2(y),W.init(),Ft=new Bg(y,W),D=new Zm(y,W,t,Ft),H=new Fg(y,W),D.reversedDepthBuffer&&p&&H.buffers.depth.setReversed(!0),G=new a2(y),q=new wg,ot=new Og(y,W,H,q,D,Ft,G),vt=new Jm(M),xt=new n2(M),P=new up(y),Rt=new Ym(y,P),E=new s2(y,P,G,Rt),$=new l2(y,E,P,G),Mt=new o2(y,D,ot),gt=new Km(q),rt=new Sg(M,vt,xt,W,D,Rt,gt),Z=new $g(M,q),K=new Tg,pt=new Ig(W),Dt=new qm(M,vt,xt,H,$,m,l),It=new Ng(M,$,D),qt=new Xg(y,G,D,H),Tt=new jm(y,W,G),Ht=new r2(y,W,G),G.programs=rt.programs,M.capabilities=D,M.extensions=W,M.properties=q,M.renderLists=K,M.shadowMap=It,M.state=H,M.info=G}Y();const bt=new Gg(M,y);this.xr=bt,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){const L=W.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=W.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(L){L!==void 0&&(it=L,this.setSize(st,at,!1))},this.getSize=function(L){return L.set(st,at)},this.setSize=function(L,Q,ct=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}st=L,at=Q,e.width=Math.floor(L*it),e.height=Math.floor(Q*it),ct===!0&&(e.style.width=L+"px",e.style.height=Q+"px"),this.setViewport(0,0,L,Q)},this.getDrawingBufferSize=function(L){return L.set(st*it,at*it).floor()},this.setDrawingBufferSize=function(L,Q,ct){st=L,at=Q,it=ct,e.width=Math.floor(L*ct),e.height=Math.floor(Q*ct),this.setViewport(0,0,L,Q)},this.getCurrentViewport=function(L){return L.copy(k)},this.getViewport=function(L){return L.copy(Et)},this.setViewport=function(L,Q,ct,ft){L.isVector4?Et.set(L.x,L.y,L.z,L.w):Et.set(L,Q,ct,ft),H.viewport(k.copy(Et).multiplyScalar(it).round())},this.getScissor=function(L){return L.copy(Xt)},this.setScissor=function(L,Q,ct,ft){L.isVector4?Xt.set(L.x,L.y,L.z,L.w):Xt.set(L,Q,ct,ft),H.scissor(z.copy(Xt).multiplyScalar(it).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(L){H.setScissorTest(ne=L)},this.setOpaqueSort=function(L){mt=L},this.setTransparentSort=function(L){yt=L},this.getClearColor=function(L){return L.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(L=!0,Q=!0,ct=!0){let ft=0;if(L){let tt=!1;if(I!==null){const St=I.texture.format;tt=St===Dc||St===Ic||St===Lc}if(tt){const St=I.texture.type,Pt=St===fi||St===xs||St===Wr||St===$r||St===Rc||St===Cc,Ot=Dt.getClearColor(),Nt=Dt.getClearAlpha(),Yt=Ot.r,jt=Ot.g,Wt=Ot.b;Pt?(x[0]=Yt,x[1]=jt,x[2]=Wt,x[3]=Nt,y.clearBufferuiv(y.COLOR,0,x)):(g[0]=Yt,g[1]=jt,g[2]=Wt,g[3]=Nt,y.clearBufferiv(y.COLOR,0,g))}else ft|=y.COLOR_BUFFER_BIT}Q&&(ft|=y.DEPTH_BUFFER_BIT),ct&&(ft|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Dt.dispose(),K.dispose(),pt.dispose(),q.dispose(),vt.dispose(),xt.dispose(),$.dispose(),Rt.dispose(),qt.dispose(),rt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Ze),bt.removeEventListener("sessionend",Jn),Zi.stop()};function ut(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const L=G.autoReset,Q=It.enabled,ct=It.autoUpdate,ft=It.needsUpdate,tt=It.type;Y(),G.autoReset=L,It.enabled=Q,It.autoUpdate=ct,It.needsUpdate=ft,It.type=tt}function ht(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function lt(L){const Q=L.target;Q.removeEventListener("dispose",lt),wt(Q)}function wt(L){Gt(L),q.remove(L)}function Gt(L){const Q=q.get(L).programs;Q!==void 0&&(Q.forEach(function(ct){rt.releaseProgram(ct)}),L.isShaderMaterial&&rt.releaseShaderCache(L))}this.renderBufferDirect=function(L,Q,ct,ft,tt,St){Q===null&&(Q=F);const Pt=tt.isMesh&&tt.matrixWorld.determinant()<0,Ot=id(L,Q,ct,ft,tt);H.setMaterial(ft,Pt);let Nt=ct.index,Yt=1;if(ft.wireframe===!0){if(Nt=E.getWireframeAttribute(ct),Nt===void 0)return;Yt=2}const jt=ct.drawRange,Wt=ct.attributes.position;let re=jt.start*Yt,ge=(jt.start+jt.count)*Yt;St!==null&&(re=Math.max(re,St.start*Yt),ge=Math.min(ge,(St.start+St.count)*Yt)),Nt!==null?(re=Math.max(re,0),ge=Math.min(ge,Nt.count)):Wt!=null&&(re=Math.max(re,0),ge=Math.min(ge,Wt.count));const De=ge-re;if(De<0||De===1/0)return;Rt.setup(tt,ft,Ot,ct,Nt);let we,xe=Tt;if(Nt!==null&&(we=P.get(Nt),xe=Ht,xe.setIndex(we)),tt.isMesh)ft.wireframe===!0?(H.setLineWidth(ft.wireframeLinewidth*j()),xe.setMode(y.LINES)):xe.setMode(y.TRIANGLES);else if(tt.isLine){let $t=ft.linewidth;$t===void 0&&($t=1),H.setLineWidth($t*j()),tt.isLineSegments?xe.setMode(y.LINES):tt.isLineLoop?xe.setMode(y.LINE_LOOP):xe.setMode(y.LINE_STRIP)}else tt.isPoints?xe.setMode(y.POINTS):tt.isSprite&&xe.setMode(y.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)Yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))xe.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const $t=tt._multiDrawStarts,Le=tt._multiDrawCounts,he=tt._multiDrawCount,_n=Nt?P.get(Nt).bytesPerElement:1,Ss=q.get(ft).currentProgram.getUniforms();for(let xn=0;xn<he;xn++)Ss.setValue(y,"_gl_DrawID",xn),xe.render($t[xn]/_n,Le[xn])}else if(tt.isInstancedMesh)xe.renderInstances(re,De,tt.count);else if(ct.isInstancedBufferGeometry){const $t=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Le=Math.min(ct.instanceCount,$t);xe.renderInstances(re,De,Le)}else xe.render(re,De)};function ae(L,Q,ct){L.transparent===!0&&L.side===Je&&L.forceSinglePass===!1?(L.side=vn,L.needsUpdate=!0,ha(L,Q,ct),L.side=Yi,L.needsUpdate=!0,ha(L,Q,ct),L.side=Je):ha(L,Q,ct)}this.compile=function(L,Q,ct=null){ct===null&&(ct=L),u=pt.get(ct),u.init(Q),_.push(u),ct.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Q.layers)&&(u.pushLight(tt),tt.castShadow&&u.pushShadow(tt))}),L!==ct&&L.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Q.layers)&&(u.pushLight(tt),tt.castShadow&&u.pushShadow(tt))}),u.setupLights();const ft=new Set;return L.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const St=tt.material;if(St)if(Array.isArray(St))for(let Pt=0;Pt<St.length;Pt++){const Ot=St[Pt];ae(Ot,ct,tt),ft.add(Ot)}else ae(St,ct,tt),ft.add(St)}),u=_.pop(),ft},this.compileAsync=function(L,Q,ct=null){const ft=this.compile(L,Q,ct);return new Promise(tt=>{function St(){if(ft.forEach(function(Pt){q.get(Pt).currentProgram.isReady()&&ft.delete(Pt)}),ft.size===0){tt(L);return}setTimeout(St,10)}W.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let ie=null;function en(L){ie&&ie(L)}function Ze(){Zi.stop()}function Jn(){Zi.start()}const Zi=new Pu;Zi.setAnimationLoop(en),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(L){ie=L,bt.setAnimationLoop(L),L===null?Zi.stop():Zi.start()},bt.addEventListener("sessionstart",Ze),bt.addEventListener("sessionend",Jn),this.render=function(L,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(Q),Q=bt.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,Q,I),u=pt.get(L,_.length),u.init(Q),_.push(u),R.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),te.setFromProjectionMatrix(R,oi,Q.reversedDepth),S=this.localClippingEnabled,zt=gt.init(this.clippingPlanes,S),d=K.get(L,v.length),d.init(),v.push(d),bt.enabled===!0&&bt.isPresenting===!0){const St=M.xr.getDepthSensingMesh();St!==null&&Ao(St,Q,-1/0,M.sortObjects)}Ao(L,Q,0,M.sortObjects),d.finish(),M.sortObjects===!0&&d.sort(mt,yt),V=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,V&&Dt.addToRenderList(d,L),this.info.render.frame++,zt===!0&&gt.beginShadows();const ct=u.state.shadowsArray;It.render(ct,L,Q),zt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ft=d.opaque,tt=d.transmissive;if(u.setupLights(),Q.isArrayCamera){const St=Q.cameras;if(tt.length>0)for(let Pt=0,Ot=St.length;Pt<Ot;Pt++){const Nt=St[Pt];rh(ft,tt,L,Nt)}V&&Dt.render(L);for(let Pt=0,Ot=St.length;Pt<Ot;Pt++){const Nt=St[Pt];sh(d,L,Nt,Nt.viewport)}}else tt.length>0&&rh(ft,tt,L,Q),V&&Dt.render(L),sh(d,L,Q);I!==null&&C===0&&(ot.updateMultisampleRenderTarget(I),ot.updateRenderTargetMipmap(I)),L.isScene===!0&&L.onAfterRender(M,L,Q),Rt.resetDefaultState(),T=-1,A=null,_.pop(),_.length>0?(u=_[_.length-1],zt===!0&&gt.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?d=v[v.length-1]:d=null};function Ao(L,Q,ct,ft){if(L.visible===!1)return;if(L.layers.test(Q.layers)){if(L.isGroup)ct=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Q);else if(L.isLight)u.pushLight(L),L.castShadow&&u.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||te.intersectsSprite(L)){ft&&B.setFromMatrixPosition(L.matrixWorld).applyMatrix4(R);const Pt=$.update(L),Ot=L.material;Ot.visible&&d.push(L,Pt,Ot,ct,B.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||te.intersectsObject(L))){const Pt=$.update(L),Ot=L.material;if(ft&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),B.copy(L.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),B.copy(Pt.boundingSphere.center)),B.applyMatrix4(L.matrixWorld).applyMatrix4(R)),Array.isArray(Ot)){const Nt=Pt.groups;for(let Yt=0,jt=Nt.length;Yt<jt;Yt++){const Wt=Nt[Yt],re=Ot[Wt.materialIndex];re&&re.visible&&d.push(L,Pt,re,ct,B.z,Wt)}}else Ot.visible&&d.push(L,Pt,Ot,ct,B.z,null)}}const St=L.children;for(let Pt=0,Ot=St.length;Pt<Ot;Pt++)Ao(St[Pt],Q,ct,ft)}function sh(L,Q,ct,ft){const tt=L.opaque,St=L.transmissive,Pt=L.transparent;u.setupLightsView(ct),zt===!0&&gt.setGlobalState(M.clippingPlanes,ct),ft&&H.viewport(k.copy(ft)),tt.length>0&&ca(tt,Q,ct),St.length>0&&ca(St,Q,ct),Pt.length>0&&ca(Pt,Q,ct),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function rh(L,Q,ct,ft){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[ft.id]===void 0&&(u.state.transmissionRenderTarget[ft.id]=new Ms(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?ia:fi,minFilter:ds,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const St=u.state.transmissionRenderTarget[ft.id],Pt=ft.viewport||k;St.setSize(Pt.z*M.transmissionResolutionScale,Pt.w*M.transmissionResolutionScale);const Ot=M.getRenderTarget(),Nt=M.getActiveCubeFace(),Yt=M.getActiveMipmapLevel();M.setRenderTarget(St),M.getClearColor(et),nt=M.getClearAlpha(),nt<1&&M.setClearColor(16777215,.5),M.clear(),V&&Dt.render(ct);const jt=M.toneMapping;M.toneMapping=Wi;const Wt=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),u.setupLightsView(ft),zt===!0&&gt.setGlobalState(M.clippingPlanes,ft),ca(L,ct,ft),ot.updateMultisampleRenderTarget(St),ot.updateRenderTargetMipmap(St),W.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let ge=0,De=Q.length;ge<De;ge++){const we=Q[ge],xe=we.object,$t=we.geometry,Le=we.material,he=we.group;if(Le.side===Je&&xe.layers.test(ft.layers)){const _n=Le.side;Le.side=vn,Le.needsUpdate=!0,ah(xe,ct,ft,$t,Le,he),Le.side=_n,Le.needsUpdate=!0,re=!0}}re===!0&&(ot.updateMultisampleRenderTarget(St),ot.updateRenderTargetMipmap(St))}M.setRenderTarget(Ot,Nt,Yt),M.setClearColor(et,nt),Wt!==void 0&&(ft.viewport=Wt),M.toneMapping=jt}function ca(L,Q,ct){const ft=Q.isScene===!0?Q.overrideMaterial:null;for(let tt=0,St=L.length;tt<St;tt++){const Pt=L[tt],Ot=Pt.object,Nt=Pt.geometry,Yt=Pt.group;let jt=Pt.material;jt.allowOverride===!0&&ft!==null&&(jt=ft),Ot.layers.test(ct.layers)&&ah(Ot,Q,ct,Nt,jt,Yt)}}function ah(L,Q,ct,ft,tt,St){L.onBeforeRender(M,Q,ct,ft,tt,St),L.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),tt.onBeforeRender(M,Q,ct,ft,L,St),tt.transparent===!0&&tt.side===Je&&tt.forceSinglePass===!1?(tt.side=vn,tt.needsUpdate=!0,M.renderBufferDirect(ct,Q,ft,tt,L,St),tt.side=Yi,tt.needsUpdate=!0,M.renderBufferDirect(ct,Q,ft,tt,L,St),tt.side=Je):M.renderBufferDirect(ct,Q,ft,tt,L,St),L.onAfterRender(M,Q,ct,ft,tt,St)}function ha(L,Q,ct){Q.isScene!==!0&&(Q=F);const ft=q.get(L),tt=u.state.lights,St=u.state.shadowsArray,Pt=tt.state.version,Ot=rt.getParameters(L,tt.state,St,Q,ct),Nt=rt.getProgramCacheKey(Ot);let Yt=ft.programs;ft.environment=L.isMeshStandardMaterial?Q.environment:null,ft.fog=Q.fog,ft.envMap=(L.isMeshStandardMaterial?xt:vt).get(L.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&L.envMap===null?Q.environmentRotation:L.envMapRotation,Yt===void 0&&(L.addEventListener("dispose",lt),Yt=new Map,ft.programs=Yt);let jt=Yt.get(Nt);if(jt!==void 0){if(ft.currentProgram===jt&&ft.lightsStateVersion===Pt)return lh(L,Ot),jt}else Ot.uniforms=rt.getUniforms(L),L.onBeforeCompile(Ot,M),jt=rt.acquireProgram(Ot,Nt),Yt.set(Nt,jt),ft.uniforms=Ot.uniforms;const Wt=ft.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Wt.clippingPlanes=gt.uniform),lh(L,Ot),ft.needsLights=rd(L),ft.lightsStateVersion=Pt,ft.needsLights&&(Wt.ambientLightColor.value=tt.state.ambient,Wt.lightProbe.value=tt.state.probe,Wt.directionalLights.value=tt.state.directional,Wt.directionalLightShadows.value=tt.state.directionalShadow,Wt.spotLights.value=tt.state.spot,Wt.spotLightShadows.value=tt.state.spotShadow,Wt.rectAreaLights.value=tt.state.rectArea,Wt.ltc_1.value=tt.state.rectAreaLTC1,Wt.ltc_2.value=tt.state.rectAreaLTC2,Wt.pointLights.value=tt.state.point,Wt.pointLightShadows.value=tt.state.pointShadow,Wt.hemisphereLights.value=tt.state.hemi,Wt.directionalShadowMap.value=tt.state.directionalShadowMap,Wt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Wt.spotShadowMap.value=tt.state.spotShadowMap,Wt.spotLightMatrix.value=tt.state.spotLightMatrix,Wt.spotLightMap.value=tt.state.spotLightMap,Wt.pointShadowMap.value=tt.state.pointShadowMap,Wt.pointShadowMatrix.value=tt.state.pointShadowMatrix),ft.currentProgram=jt,ft.uniformsList=null,jt}function oh(L){if(L.uniformsList===null){const Q=L.currentProgram.getUniforms();L.uniformsList=ja.seqWithValue(Q.seq,L.uniforms)}return L.uniformsList}function lh(L,Q){const ct=q.get(L);ct.outputColorSpace=Q.outputColorSpace,ct.batching=Q.batching,ct.batchingColor=Q.batchingColor,ct.instancing=Q.instancing,ct.instancingColor=Q.instancingColor,ct.instancingMorph=Q.instancingMorph,ct.skinning=Q.skinning,ct.morphTargets=Q.morphTargets,ct.morphNormals=Q.morphNormals,ct.morphColors=Q.morphColors,ct.morphTargetsCount=Q.morphTargetsCount,ct.numClippingPlanes=Q.numClippingPlanes,ct.numIntersection=Q.numClipIntersection,ct.vertexAlphas=Q.vertexAlphas,ct.vertexTangents=Q.vertexTangents,ct.toneMapping=Q.toneMapping}function id(L,Q,ct,ft,tt){Q.isScene!==!0&&(Q=F),ot.resetTextureUnits();const St=Q.fog,Pt=ft.isMeshStandardMaterial?Q.environment:null,Ot=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:rr,Nt=(ft.isMeshStandardMaterial?xt:vt).get(ft.envMap||Pt),Yt=ft.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,jt=!!ct.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),Wt=!!ct.morphAttributes.position,re=!!ct.morphAttributes.normal,ge=!!ct.morphAttributes.color;let De=Wi;ft.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(De=M.toneMapping);const we=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,xe=we!==void 0?we.length:0,$t=q.get(ft),Le=u.state.lights;if(zt===!0&&(S===!0||L!==A)){const an=L===A&&ft.id===T;gt.setState(ft,L,an)}let he=!1;ft.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Le.state.version||$t.outputColorSpace!==Ot||tt.isBatchedMesh&&$t.batching===!1||!tt.isBatchedMesh&&$t.batching===!0||tt.isBatchedMesh&&$t.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&$t.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&$t.instancing===!1||!tt.isInstancedMesh&&$t.instancing===!0||tt.isSkinnedMesh&&$t.skinning===!1||!tt.isSkinnedMesh&&$t.skinning===!0||tt.isInstancedMesh&&$t.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&$t.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&$t.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&$t.instancingMorph===!1&&tt.morphTexture!==null||$t.envMap!==Nt||ft.fog===!0&&$t.fog!==St||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==gt.numPlanes||$t.numIntersection!==gt.numIntersection)||$t.vertexAlphas!==Yt||$t.vertexTangents!==jt||$t.morphTargets!==Wt||$t.morphNormals!==re||$t.morphColors!==ge||$t.toneMapping!==De||$t.morphTargetsCount!==xe)&&(he=!0):(he=!0,$t.__version=ft.version);let _n=$t.currentProgram;he===!0&&(_n=ha(ft,Q,tt));let Ss=!1,xn=!1,mr=!1;const Ie=_n.getUniforms(),Cn=$t.uniforms;if(H.useProgram(_n.program)&&(Ss=!0,xn=!0,mr=!0),ft.id!==T&&(T=ft.id,xn=!0),Ss||A!==L){H.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ie.setValue(y,"projectionMatrix",L.projectionMatrix),Ie.setValue(y,"viewMatrix",L.matrixWorldInverse);const mn=Ie.map.cameraPosition;mn!==void 0&&mn.setValue(y,N.setFromMatrixPosition(L.matrixWorld)),D.logarithmicDepthBuffer&&Ie.setValue(y,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&Ie.setValue(y,"isOrthographic",L.isOrthographicCamera===!0),A!==L&&(A=L,xn=!0,mr=!0)}if(tt.isSkinnedMesh){Ie.setOptional(y,tt,"bindMatrix"),Ie.setOptional(y,tt,"bindMatrixInverse");const an=tt.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ie.setValue(y,"boneTexture",an.boneTexture,ot))}tt.isBatchedMesh&&(Ie.setOptional(y,tt,"batchingTexture"),Ie.setValue(y,"batchingTexture",tt._matricesTexture,ot),Ie.setOptional(y,tt,"batchingIdTexture"),Ie.setValue(y,"batchingIdTexture",tt._indirectTexture,ot),Ie.setOptional(y,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Ie.setValue(y,"batchingColorTexture",tt._colorsTexture,ot));const Pn=ct.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&Mt.update(tt,ct,_n),(xn||$t.receiveShadow!==tt.receiveShadow)&&($t.receiveShadow=tt.receiveShadow,Ie.setValue(y,"receiveShadow",tt.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(Cn.envMap.value=Nt,Cn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&Q.environment!==null&&(Cn.envMapIntensity.value=Q.environmentIntensity),xn&&(Ie.setValue(y,"toneMappingExposure",M.toneMappingExposure),$t.needsLights&&sd(Cn,mr),St&&ft.fog===!0&&Z.refreshFogUniforms(Cn,St),Z.refreshMaterialUniforms(Cn,ft,it,at,u.state.transmissionRenderTarget[L.id]),ja.upload(y,oh($t),Cn,ot)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(ja.upload(y,oh($t),Cn,ot),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&Ie.setValue(y,"center",tt.center),Ie.setValue(y,"modelViewMatrix",tt.modelViewMatrix),Ie.setValue(y,"normalMatrix",tt.normalMatrix),Ie.setValue(y,"modelMatrix",tt.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){const an=ft.uniformsGroups;for(let mn=0,Ro=an.length;mn<Ro;mn++){const Ki=an[mn];qt.update(Ki,_n),qt.bind(Ki,_n)}}return _n}function sd(L,Q){L.ambientLightColor.needsUpdate=Q,L.lightProbe.needsUpdate=Q,L.directionalLights.needsUpdate=Q,L.directionalLightShadows.needsUpdate=Q,L.pointLights.needsUpdate=Q,L.pointLightShadows.needsUpdate=Q,L.spotLights.needsUpdate=Q,L.spotLightShadows.needsUpdate=Q,L.rectAreaLights.needsUpdate=Q,L.hemisphereLights.needsUpdate=Q}function rd(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,Q,ct){const ft=q.get(L);ft.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),q.get(L.texture).__webglTexture=Q,q.get(L.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:ct,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Q){const ct=q.get(L);ct.__webglFramebuffer=Q,ct.__useDefaultFramebuffer=Q===void 0};const ad=y.createFramebuffer();this.setRenderTarget=function(L,Q=0,ct=0){I=L,w=Q,C=ct;let ft=!0,tt=null,St=!1,Pt=!1;if(L){const Nt=q.get(L);if(Nt.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(y.FRAMEBUFFER,null),ft=!1;else if(Nt.__webglFramebuffer===void 0)ot.setupRenderTarget(L);else if(Nt.__hasExternalTextures)ot.rebindTextures(L,q.get(L.texture).__webglTexture,q.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Wt=L.depthTexture;if(Nt.__boundDepthTexture!==Wt){if(Wt!==null&&q.has(Wt)&&(L.width!==Wt.image.width||L.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(L)}}const Yt=L.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Pt=!0);const jt=q.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(jt[Q])?tt=jt[Q][ct]:tt=jt[Q],St=!0):L.samples>0&&ot.useMultisampledRTT(L)===!1?tt=q.get(L).__webglMultisampledFramebuffer:Array.isArray(jt)?tt=jt[ct]:tt=jt,k.copy(L.viewport),z.copy(L.scissor),X=L.scissorTest}else k.copy(Et).multiplyScalar(it).floor(),z.copy(Xt).multiplyScalar(it).floor(),X=ne;if(ct!==0&&(tt=ad),H.bindFramebuffer(y.FRAMEBUFFER,tt)&&ft&&H.drawBuffers(L,tt),H.viewport(k),H.scissor(z),H.setScissorTest(X),St){const Nt=q.get(L.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Nt.__webglTexture,ct)}else if(Pt){const Nt=Q;for(let Yt=0;Yt<L.textures.length;Yt++){const jt=q.get(L.textures[Yt]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+Yt,jt.__webglTexture,ct,Nt)}}else if(L!==null&&ct!==0){const Nt=q.get(L.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Nt.__webglTexture,ct)}T=-1},this.readRenderTargetPixels=function(L,Q,ct,ft,tt,St,Pt,Ot=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=q.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt){H.bindFramebuffer(y.FRAMEBUFFER,Nt);try{const Yt=L.textures[Ot],jt=Yt.format,Wt=Yt.type;if(!D.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!D.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=L.width-ft&&ct>=0&&ct<=L.height-tt&&(L.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+Ot),y.readPixels(Q,ct,ft,tt,Ft.convert(jt),Ft.convert(Wt),St))}finally{const Yt=I!==null?q.get(I).__webglFramebuffer:null;H.bindFramebuffer(y.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(L,Q,ct,ft,tt,St,Pt,Ot=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=q.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt)if(Q>=0&&Q<=L.width-ft&&ct>=0&&ct<=L.height-tt){H.bindFramebuffer(y.FRAMEBUFFER,Nt);const Yt=L.textures[Ot],jt=Yt.format,Wt=Yt.type;if(!D.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!D.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,re),y.bufferData(y.PIXEL_PACK_BUFFER,St.byteLength,y.STREAM_READ),L.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+Ot),y.readPixels(Q,ct,ft,tt,Ft.convert(jt),Ft.convert(Wt),0);const ge=I!==null?q.get(I).__webglFramebuffer:null;H.bindFramebuffer(y.FRAMEBUFFER,ge);const De=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await E0(y,De,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,re),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,St),y.deleteBuffer(re),y.deleteSync(De),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Q=null,ct=0){const ft=Math.pow(2,-ct),tt=Math.floor(L.image.width*ft),St=Math.floor(L.image.height*ft),Pt=Q!==null?Q.x:0,Ot=Q!==null?Q.y:0;ot.setTexture2D(L,0),y.copyTexSubImage2D(y.TEXTURE_2D,ct,0,0,Pt,Ot,tt,St),H.unbindTexture()};const od=y.createFramebuffer(),ld=y.createFramebuffer();this.copyTextureToTexture=function(L,Q,ct=null,ft=null,tt=0,St=null){St===null&&(tt!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=tt,tt=0):St=0);let Pt,Ot,Nt,Yt,jt,Wt,re,ge,De;const we=L.isCompressedTexture?L.mipmaps[St]:L.image;if(ct!==null)Pt=ct.max.x-ct.min.x,Ot=ct.max.y-ct.min.y,Nt=ct.isBox3?ct.max.z-ct.min.z:1,Yt=ct.min.x,jt=ct.min.y,Wt=ct.isBox3?ct.min.z:0;else{const Pn=Math.pow(2,-tt);Pt=Math.floor(we.width*Pn),Ot=Math.floor(we.height*Pn),L.isDataArrayTexture?Nt=we.depth:L.isData3DTexture?Nt=Math.floor(we.depth*Pn):Nt=1,Yt=0,jt=0,Wt=0}ft!==null?(re=ft.x,ge=ft.y,De=ft.z):(re=0,ge=0,De=0);const xe=Ft.convert(Q.format),$t=Ft.convert(Q.type);let Le;Q.isData3DTexture?(ot.setTexture3D(Q,0),Le=y.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(ot.setTexture2DArray(Q,0),Le=y.TEXTURE_2D_ARRAY):(ot.setTexture2D(Q,0),Le=y.TEXTURE_2D),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,Q.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,Q.unpackAlignment);const he=y.getParameter(y.UNPACK_ROW_LENGTH),_n=y.getParameter(y.UNPACK_IMAGE_HEIGHT),Ss=y.getParameter(y.UNPACK_SKIP_PIXELS),xn=y.getParameter(y.UNPACK_SKIP_ROWS),mr=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,we.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,we.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Yt),y.pixelStorei(y.UNPACK_SKIP_ROWS,jt),y.pixelStorei(y.UNPACK_SKIP_IMAGES,Wt);const Ie=L.isDataArrayTexture||L.isData3DTexture,Cn=Q.isDataArrayTexture||Q.isData3DTexture;if(L.isDepthTexture){const Pn=q.get(L),an=q.get(Q),mn=q.get(Pn.__renderTarget),Ro=q.get(an.__renderTarget);H.bindFramebuffer(y.READ_FRAMEBUFFER,mn.__webglFramebuffer),H.bindFramebuffer(y.DRAW_FRAMEBUFFER,Ro.__webglFramebuffer);for(let Ki=0;Ki<Nt;Ki++)Ie&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,q.get(L).__webglTexture,tt,Wt+Ki),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,q.get(Q).__webglTexture,St,De+Ki)),y.blitFramebuffer(Yt,jt,Pt,Ot,re,ge,Pt,Ot,y.DEPTH_BUFFER_BIT,y.NEAREST);H.bindFramebuffer(y.READ_FRAMEBUFFER,null),H.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(tt!==0||L.isRenderTargetTexture||q.has(L)){const Pn=q.get(L),an=q.get(Q);H.bindFramebuffer(y.READ_FRAMEBUFFER,od),H.bindFramebuffer(y.DRAW_FRAMEBUFFER,ld);for(let mn=0;mn<Nt;mn++)Ie?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Pn.__webglTexture,tt,Wt+mn):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Pn.__webglTexture,tt),Cn?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,an.__webglTexture,St,De+mn):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,an.__webglTexture,St),tt!==0?y.blitFramebuffer(Yt,jt,Pt,Ot,re,ge,Pt,Ot,y.COLOR_BUFFER_BIT,y.NEAREST):Cn?y.copyTexSubImage3D(Le,St,re,ge,De+mn,Yt,jt,Pt,Ot):y.copyTexSubImage2D(Le,St,re,ge,Yt,jt,Pt,Ot);H.bindFramebuffer(y.READ_FRAMEBUFFER,null),H.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else Cn?L.isDataTexture||L.isData3DTexture?y.texSubImage3D(Le,St,re,ge,De,Pt,Ot,Nt,xe,$t,we.data):Q.isCompressedArrayTexture?y.compressedTexSubImage3D(Le,St,re,ge,De,Pt,Ot,Nt,xe,we.data):y.texSubImage3D(Le,St,re,ge,De,Pt,Ot,Nt,xe,$t,we):L.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,St,re,ge,Pt,Ot,xe,$t,we.data):L.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,St,re,ge,we.width,we.height,xe,we.data):y.texSubImage2D(y.TEXTURE_2D,St,re,ge,Pt,Ot,xe,$t,we);y.pixelStorei(y.UNPACK_ROW_LENGTH,he),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,_n),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Ss),y.pixelStorei(y.UNPACK_SKIP_ROWS,xn),y.pixelStorei(y.UNPACK_SKIP_IMAGES,mr),St===0&&Q.generateMipmaps&&y.generateMipmap(Le),H.unbindTexture()},this.initRenderTarget=function(L){q.get(L).__webglFramebuffer===void 0&&ot.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ot.setTextureCube(L,0):L.isData3DTexture?ot.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ot.setTexture2DArray(L,0):ot.setTexture2D(L,0),H.unbindTexture()},this.resetState=function(){w=0,C=0,I=null,H.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const je=[{name:"Old street",place:"The original",sky:"#ffdfaa",haze:"#ffd69f",earth:["#8D7965","#877261","#544944"],accent:"#dd512f",rim:["#aa5037","#ca6b43","#94412e"]},{name:"Goa",place:"Palm beach",sky:"#5ac6fa",haze:"#ffefd0",earth:["#E6DCC7","#d3cbbc","#a69987"],accent:"#159892",rim:["#926044","#b97751","#804535"]},{name:"Rajasthan",place:"Sandstone haveli",sky:"#85bfdf",haze:"#ffdea0",earth:["#C6A16B","#c29b64","#a4794b"],accent:"#b93d45",rim:["#d18e62","#eaa46c","#b76652"]},{name:"Kerala",place:"Backwater garden",sky:"#8ad9df",haze:"#fff7c5",earth:["#995D40","#915134","#733c2a"],accent:"#9bbe36",rim:["#7c4334","#a24d38","#d06b44"]},{name:"Punjab",place:"Wheat courtyard",sky:"#6cc7ec",haze:"#fff3b3",earth:["#B29A77","#aa8e65","#826140"],accent:"#ca4134",rim:["#ae5633","#c15e36","#944532"]},{name:"Himachal Pradesh",place:"Cedar terrace",sky:"#60acd9",haze:"#dbf5ff",earth:["#8B8274","#857e74","#645e53"],accent:"#287684",rim:["#707684","#987c6b","#586471"]}],Nu=i=>typeof i=="number"&&Number.isInteger(i)&&i>=0&&i<je.length?i:0,Qn=2*Math.PI,{sin:pe,cos:Me,abs:_i,PI:Yg}=Math;function jg(i,t){const e=je[i],n=[],s=[],r=new Map;let o=7231+i*521,a=0;function l(){return o=o*16807%2147483647,o/2147483647}const c=S=>S[Math.floor(l()*S.length)];function h(S,R,N,B,F=1){let V=r.get(B);V||(V=new Zt(B),r.set(B,V));for(const[j,y,O]of[S,R,N])a===0&&n.push(j,y,O),a===1&&n.push(O,y,-j),a===2&&n.push(-j,y,-O),a===3&&n.push(-O,y,j),s.push(V.r*F,V.g*F,V.b*F)}const{panel:f,shade:p,patch:m,crown:x,leaves:g,disk:d,r:u}=wc(h,2701+i*13);function v(S,R,N,B,F,V=1){h(S,R,N,F,V),h(S,N,B,F,V)}function _(S,R,N,B,F,V,j){const y=S-B/2,O=S+B/2,W=R+F/2,D=R-F/2,H=N+V/2,G=N-V/2;v([y,D,H],[O,D,H],[O,W,H],[y,W,H],j,.88),v([O,D,H],[O,D,G],[O,W,G],[O,W,H],j,.55),v([y,D,G],[y,D,H],[y,W,H],[y,W,G],j,1.06),v([O,D,G],[y,D,G],[y,W,G],[O,W,G],j,.69),v([y,W,H],[O,W,H],[O,W,G],[y,W,G],j,1.19),D>.05&&v([y,D,H],[y,D,G],[O,D,G],[O,D,H],j,.42)}function M(S,R,N,B,F,V=7,j=!0){const y=new J(...S),O=new J(...R),W=O.sub(y).normalize(),D=W.clone().cross(Math.abs(W.y)<.95?new J(0,1,0):new J(1,0,0)).normalize(),H=D.clone().cross(W);function G(q,ot,vt){const xt=Me(Qn*ot/V)*vt,P=pe(Qn*ot/V)*vt;return[q[0]+xt*D.x+P*H.x,q[1]+xt*D.y+P*H.y,q[2]+xt*D.z+P*H.z]}for(let q=0;q<V;q++){const ot=G(S,q,N),vt=G(S,q+1,N),xt=G(R,q,B),P=G(R,q+1,B),E=.78+.28*Me((q+.4)*Qn/V);N&&h(ot,vt,xt,F,E),B&&(h(xt,vt,P,F,E),j&&h(xt,P,R,F,1.12))}}function b(S,R,N,B,F,V,j,y=8){const O=W=>[S+Me(W*Qn/y)*B,R,N+pe(W*Qn/y)*V];for(let W=0;W<y;W++){const D=O(W),H=O(W+1),G=1-.19*Me(W*Qn/y);h(D,H,[S,R+F,N],j,G),F&&h(D,H,[S,R-F,N],j,G*.6)}}function w(S,R,N,B){b(S+.2,.015,R,N,B*.001,B,i===1?"#ca915b":i===5?"#715f57":"#8e523a")}function C(S,R,N,B){M([S,.03,R],[S+.17,N*.84,R],.17,.11,"#69442e");for(let F=0;F<8;F++){const V=Me(F*2.4),j=pe(F*2.4);F%3===0&&M([S+.1,N*.44,R],[S+V,N*.83,R+j],.082,.044,"#63452c",4,!1);const y=N*.78+l()*1.24;F<6&&x(S+V*.95,y,R+j*.85,1.37,1.1,1.34,F%3?B:"#7f9d42",6)}}function I(S,R,N,B){const F=["#8f5733","#a06a40","#805339"],V=D=>[S+B*(D+.22*pe(D*Math.PI)),N*D,R-.48*D*D];for(let D=0;D<10;D++)M(V(D/10),V(D/10+.104),.22-D*.009,.19-D*.009,F[D%3],6,!1);if(R>-15)for(let D=0;D<10;D++){const H=(D+.17)/10,G=.213-D*.009,[q,ot,vt]=V(H);f(q,ot,vt+G,G*1.39,.027,"#503d2c",.86,.044)}const[j,y,O]=V(1),W=n.length;for(let D=0;D<12;D++){const H=D*2.399,G=Me(H),q=pe(H),ot=(2.18+l()*.87)*N/5.6,vt=D%3===1?1.02:-1.03-l()*.61,xt=c(["#1a6247","#267545","#318447","#155643"]),P=c(["#69a044","#82a73d","#428543","#659442"]),E=(rt,Z)=>[j+G*ot*rt+q*Z,y+vt*rt+pe(rt*Math.PI)*.85-_i(Z)*.49,O+q*ot*rt-G*Z],$=R<-15?5:7;for(let rt=0;rt<$;rt++){const Z=rt/$,K=(rt+1)/$,pt=.44*pe((Z+.035)*Math.PI)**.61;for(const gt of[1,-1]){const It=E(Z,0),Dt=E(K,0),Mt=E(Z+.092,pt*gt*.92),Tt=E(K+.056,pt*gt*.63),Ht=gt>0?P:xt,Ft=1.17-.33*Z;h(It,Dt,Mt,Ht,Ft),h(Mt,Dt,Tt,Ht,Ft*.88),h(Dt,E(K+.133,pt*gt*(1.05+.14*pe(D+rt))),Tt,Ht,Ft*.82)}}}!a&&R>-15&&t?.take("palm",n,s,W,j,y,O);for(let D=0;D<5;D++)b(j+Me(D*1.3)*.31,y-.28-l()*.22,O+pe(D*1.3)*.29,.19,.285,.19,D%2?"#ed9b30":"#84512c")}function T(S,R,N){const B=n.length;M([S,0,R],[S,N,R],.11,.08,"#72992f");for(let F=0;F<9;F++){const V=F*2.4,j=Me(V),y=pe(V),O=F%3*.56,W=(D,H)=>[S+D*j*N*.65+H*y,N*.58+pe(D*2.67)*N*.44+D*O-.39*_i(H),R+D*y*N*.65-H*j];for(let D=0;D<5;D++)for(const H of[-1,1]){const G=D/5,q=G+.2,ot=H*(.37+.104*pe(F+2*D));v(W(G,0),W(q,0),W(q,ot*pe(q*Math.PI)),W(G+.044,ot*pe((G+.013)*Math.PI)),H>0?"#75a633":"#27723d",.79+F%3*.14)}}a||t?.take("banana",n,s,B,S,N,R)}function A(S,R,N,B){const F=n.length;b(S+.19,.199,R+.18,N*1.08,.004,.91,B?"#188594":"#136c63");for(const y of[-1,1])b(S+y*N*.4,.206,R+.86,.63,.001,.038,B?"#9bfff1":"#6ecba7");const V=n.length-F,j=(y,O,W)=>{const D=y/5;return[S+D*N,W+.43*D*D,R+O*(1-D*D)*.72+.23*D]};for(let y=-5;y<5;y++){for(const O of[-1,1])v(j(y,O*.7,.08),j(y+1,O*.7,.08),j(y+1,O,.62),j(y,O,.62),B?"#156480":"#5a3022",.8+.21*l()),v(j(y,O,.62),j(y+1,O,.62),j(y+1,O,.75),j(y,O,.75),B?"#f34e27":"#d38b37"),v(j(y,O,.75),j(y+1,O,.75),j(y+1,O*.91,.765),j(y,O*.91,.765),"#ffda87");v(j(y,-.92,.67),j(y+1,-.92,.67),j(y+1,.92,.67),j(y,.92,.67),"#412e2a")}for(const y of[-3,0,2])M(j(y,-1,.77),j(y,1,.77),.082,.082,"#eeb468",4);for(let y=-5;y<5;y++){const O=j(y,1.021,.49),W=j(y+1,1.021,.49);v(O,W,j(y+1,1.018,.526),j(y,1.018,.526),B?"#83d4ce":"#b38e62")}if(B){M([S-.66,.66,R],[S-.64,2.21,R],.056,.031,"#64442c"),h([S-.64,2.21,R],[S+.19,2.05,R],[S-.64,1.82,R],"#ec4629"),_(S+.74,.96,R,.53,.52,.55,"#eea527"),_(S+.74,1.22,R,.56,.075,.58,"#fff5ca");for(const y of[-.42,.06,.58])d(S+y,.393,R+.744,.174,.174,"#263740",9),d(S+y,.395,R+.751,.077,.074,"#175c6b",7),f(S+y,.649,R+.757,.028,.22,"#c7a680");M([S-1.32,1,R+.4],[S-2.27,.12,R+1.11],.055,.096,"#864829")}else{const y=(O,W)=>[S+O,.72+.76*pe(W*Math.PI),R+.62*Me(W*Math.PI)];for(let O=0;O<7;O++){const W=O/7,D=(O+1)/7;v(y(-1.01,W),y(1.21,W),y(1.21,D),y(-1.01,D),"#c38a49",.66+.39*pe(W*Math.PI));for(let H=-1;H<=1;H++){const G=H*.91+.1,q=(ot,vt)=>[S+G+ot,.72+.78*pe(vt*Math.PI),R+.641*Me(vt*Math.PI)];v(q(0,W),q(.05,W),q(.05,D),q(0,D),"#744826")}}for(let O=0;O<3;O++)f(S-.99+O*1.06,.876,R+.645,.048,.48,"#68432c");f(S+.1,.92,R+.647,2.22,.32,"#473525")}a||t?.take("boat",n,s,F,S,0,R,V)}function k(S,R,N,B,F,V){const j=n.length;for(let y=0;y<68;y++){const O=F+l()*(V-F),W=R-l()*N,D=.13+l()*(i===3?.84:1.18),H=i===3?1.8:1;v([O,S,W],[O+D,S,W-.036*H],[O+D*1.4,S,W+.05*H],[O+.2,S,W+.09*H],c(B))}a||t?.take("ripple",n,s,j)}function z(){const S=n.length,R=["#b5ead2","#6ae2d0","#29c4bf","#10acae","#1398aa","#157e9d","#136b94"],N=(F,V)=>[F*1.65,.054+V*.012,-9.73-.48*pe(F*.44)-.16*pe(F*2.5)-[0,.33,1.34,2.9,5.8,9,16,38][V]];for(let F=-27;F<27;F++)for(let V=0;V<7;V++){const j=N(F,V),y=N(F+1,V);if(v(j,y,N(F+1,V+1),N(F,V+1),R[V],.97+.043*pe(F*.55+V)),V===1&&_i(F)<10){const O=(W,D)=>[j[0]+1.65*W,.135,j[2]+W*(y[2]-j[2])+D];h(O(.11,-.27),O(.86,-.17),O(.69,-.28),"#ccede2")}(V===0||V===3)&&v([j[0],j[1]+.025,j[2]],[y[0],y[1]+.025,y[2]],[y[0],y[1]+.025,y[2]-.2*l()],[j[0],j[1]+.025,j[2]-.15],"#fffce5")}t?.take("wave",n,s,S);const B=n.length;for(let F=0;F<3;F++)for(let V=-18;V<18;V++){if((V*3+F)%7===0)continue;const j=(y,O)=>[y*.68,.176+O*.035,-10.58-F*2.79+.31*pe(y*.54+F*1.41)+O*.143];v(j(V,0),j(V+.99,0),j(V+.85,1),j(V+.16,.6),F?"#8af4ee":"#fffce6")}t?.take("foam",n,s,B),k(.18,-11,11,["#d7fff1","#91ece3","#84dada"],-16,16);for(let F=0;F<9;F++)x(-22+F*2,0,-28-l()*3,4.32,3.15-F*.28,3,"#639288",6);A(2.64,-11.65,2.5,!0),b(-9.56,.21,-13.11,4.63,.42,3.21,"#eadbc3",12),Nd(h,-9.87,-12.19);for(let F=0;F<11;F++){const V=(F%2?1:-1)*(7.72+u()*3.7),j=-10.28-u()*.85;b(V,.106,j,.73,.159,.43,"#e4d6b8",6),g(V,.21,j,.345+u()*.316,"#789345",7)}for(let F=0;F<66;F++){const V=u()*25-12.5,j=-18.55-u()*6,y=.03+u()*.05;h([V,.191,j],[V+.71+u(),.19,j],[V+.52,.19,j+y],"#76c4cf")}for(const[F,V,j]of[[-5.7,-11.6,4.3],[-8.2,-13,6.26],[8.8,-12.4,5.06]]){b(F,V<-12?.23:.206,V,2.38,.25,1.61,"#e6dac2",12),b(F,.315,V,2.16,.29,1.44,"#dbc9af",12);for(let y=0;y<7;y++)b(F+Me(y)*.87,.49,V+pe(y)*.75,.36,.29,.32,y%2?"#658836":"#437948");g(F-.45,.504,V+.2,.68,"#679948",10),I(F,V,j,F<0?1.22:-1.27)}for(let F=0;F<3;F++){const V=-2+F*5.65,j=-22-F*3.8;h([V,1,j],[V,2.73,j],[V-1.04,.89,j],"#fff9d5"),h([V+.1,1,j],[V+.1,2.2,j],[V+.82,.93,j],F%2?"#fc765c":"#ffd679"),v([V-1.31,.87,j],[V+1.01,.87,j],[V+.7,.39,j],[V-.82,.39,j],"#345574"),M([V,.28,j],[V,2.75,j],.027,.027,"#79573d",4),b(V,.202,j,1.16,.01,.48,"#318291")}}function X(S,R,N){M([S,0,R],[S,3,R],.055,.055,"#e4b77a");const B=(F,V=2.16)=>[S+1.83*Me(F*Qn/14),V,R+1.83*pe(F*Qn/14)];for(let F=0;F<14;F++){const V=F%2?N:"#fff5cd";h([S,3.01,R],B(F),B(F+1),V,.84+l()*.26),h(B(F),B(F+.5,1.91),B(F+1),V,.82)}for(const F of[-.86,.64])_(S+F,.33,R+.36,1,.2,1.6,"#854126"),_(S+F,.48,R+.36,.93,.16,1.49,N),_(S+F,.58,R-.12,.85,.16,.49,"#ffedcc")}function et(S,R,N,B){for(const F of[-1,1])for(const V of[-1,1]){const j=S+B*.41*F,y=R+B*.41*V;M([j,N,y],[j,N+1.34,y],.103,.09,"#ffc174"),_(j,N+1.22,y,.36,.18,.36,"#e79653")}_(S,N+1.42,R,B*1.23,.17,B*1.23,"#842e32"),_(S,N+1.6,R,B*1.13,.18,B*1.13,"#ffd083");for(let F=0;F<5;F++){const V=j=>B*.49*Me(j*Math.PI/10);M([S,N+1.7+F*.19,R],[S,N+1.89+F*.19,R],V(F),V(F+1),"#db6852",14)}M([S,N+2.63,R],[S,N+3.19,R],.2,0,"#ffbf29")}function nt(S,R,N,B){const F="#f9c88c",V="#a6583b",j="#492934";_(S,N*.5,R-1.46,6,N,3,B),_(S,.4,R+.08,6,.8,.31,V);for(const y of[N-.2,N-2.64,.81])_(S,y,R+.14,6.05,.16,.44,F);for(let y=0;y<3;y++){const O=S+(y-1)*1.88;p(O,N-2.17,R+.42,1.8,.47,"#813f35");for(const W of[-.53,.53]){const D=O+W;h([D-.15,N-2.12,R+.72],[D+.15,N-2.12,R+.72],[D+.07,N-2.59,R+.29],"#e09457"),h([D-.15,N-2.12,R+.72],[D+.07,N-2.59,R+.29],[D-.13,N-2.14,R+.22],"#93432e")}for(const W of[0,1]){const D=W?N-2.33:.36,H=W?.644:.73,G=W?1.11:1.6,q=R+(W?.65:.25);_(O,D+.74,(R+q)*.5,1.73,1.88,q-R,V),_(O,D+G*.5,q+.05,2*H,G,.13,j);for(const ot of[-1,1]){_(O+ot*(H+.082),D+G*.5,q+.13,.155,G,.22,F),_(O+ot*(H+.082),D+G-.04,q+.13,.27,.17,.26,"#ffd896");for(let vt=0;vt<10;vt++){const xt=$=>[O+ot*H*Me($*Math.PI/20),D+G+.52*pe($*Math.PI/20)+.11*($%2)+.13*($===10?1:0),q+.144],P=xt(vt),E=xt(vt+1);h([O,D+G-.012,q+.144],P,E,j),v(P,E,[E[0]+.075*ot,E[1]+.095,E[2]+.005],[P[0]+.075*ot,P[1]+.095,P[2]+.005],F)}}if(W){for(let ot=-3;ot<=3;ot++)if(f(O+.15*ot,D+.93,q+.178,.042,.91,"#98553e"),f(O,D+.87+.12*ot,q+.195,.99,.043,"#bc7050"),ot!==0)for(const vt of[0,1])d(O+ot*.15,D+.95+.28*vt,q+.2,.034,.04,F,4);_(O,D+.14,q+.18,1.6,.25,.31,"#ef9661");for(let ot=-3;ot<=3;ot++)_(O+.2*ot,D+.39,q+.18,.068,.45,.12,F);_(O,D+.61,q+.18,1.7,.1,.28,F),_(O,D+1.94,q,1.91,.13,1.1,"#fcad6d");for(const ot of[-1,1])h([O+ot*.24,D+2.12,q+.08],[O+ot*.57,D+2.12,q+.08],[O+ot*.4,D+2.28,q+.08],V)}else{const vt=(y+Math.round(S/6)+a)%3===1?"#286b6b":y%2?"#814139":"#643539";for(let xt=-2;xt<=2;xt++)f(O+.24*xt,D+.72,q+.14,.228,1.45,vt,.78+u()*.36);for(const xt of[-1,1]){for(const P of[0,1])f(O+xt*.33,D+.425+.47*P,q+.155,.46,.4,vt,1.47),f(O+xt*.33,D+.439+.47*P,q+.159,.393,.332,vt,.92);d(O+xt*.098,D+.76,q+.177,.044,.05,"#edb34d",6)}p(O,D+1.55,q+.164,1.17,.25,vt);for(let xt=-2;xt<=2;xt++)d(O+xt*.204,D+1.719+.11*Me(xt*1.27),q+.172,.062,.117,"#cf8158",4);for(const xt of[.21,1.17])_(O,D+xt,q+.15,1.33,.067,.057,"#eca454")}}}_(S,.184,R+.68,5.83,.36,1.45,"#bc7751");for(let y=-5;y<=5;y++){const O=S+y*.521;f(O,.177,R+1.414,.51,.32,"#d89364",.76+.25*u()),f(O,N-.408,R+.075,.512,.175,"#8f4935"),f(O,N-2.591,R+.381,.47,.086,"#ffd396"),d(O,N-.453,R+.19,.071,.111,"#f3bd78",4)}for(const y of[-1,1])_(S+y*2.92,N*.48,R+.16,.19,N*.94,.31,"#d08453");for(const y of[1,1.31,1.62,1.93,2.24,2.55,2.86,3.17,3.48,3.79,4.1,4.41,4.72])for(const O of[-1,1])f(S+O*2.92,y,R+.325,.2,.025,"#834332");p(S,N-.29,R+.103,5.84,.24,"#ab4632");for(let y=0;y<11;y++){const O=S+(y-5)*.536;_(O,N+.11,R,.395,.45,.34,V),h([O-.2,N+.33,R+.17],[O,N+.55,R+.17],[O+.2,N+.33,R+.17],V)}}function st(S,R,N,B){w(S,R,N*1.48,N*.91);const F=[.49,.89,1,.96,.75,.48,.48,.63,.63];for(let V=0;V<F.length-1;V++)M([S,N*.246*V,R],[S,N*.246*(V+1),R],F[V]*N,F[V+1]*N,V===3||V===6?"#e9b775":B,12,V===7);b(S,N*1.97+.007,R,.51*N,.002,.51*N,"#532631",12);for(let V=-4;V<=4;V++){const j=V*.319;d(S+.988*N*pe(j),N*.84,R+N*.982*Me(j),.077*N,.09*N,"#80342b",4)}}function at(S,R,N,B){const F=B?"#455f75":"#bd3f24",V=B?"#b6ada2":"#ffe9ac",j=B?"#6d3929":"#693327",y=B?"#e9d8a2":"#ffe0a4",O=3.3;_(S,N*.5,R-1.85,6.03,N,3.68,V),_(S,.34,R,6.33,.69,.42,B?"#736663":"#994430");for(let D=0;D<3;D++){const H=S+(D-1)*1.97;_(H,1.61,R+.05,1.51,2.17,.22,j),_(H,1.57,R+.19,1.23,1.94,.088,D===1?"#392439":B?"#fab33d":"#145946");for(let G=-1;G<=1;G++)_(H+G*.33,1.58,R+.246,.058,2,.04,j);if(D!==1){_(H,1.65,R+.27,1.28,.072,.059,j);for(const G of[-1,1]){const q=H+G*.594;f(q,1.62,R+.32,.285,1.84,j,1.28);for(let ot=0;ot<8;ot++)f(q,.87+ot*.199,R+.332,.248,.092,B?"#854633":"#964928")}f(H,1.1,R+.309,1.13,.053,j),f(H,2.12,R+.309,1.13,.053,j)}else{for(const G of[0,1,2,3]){const q=H-.455+G*.31;f(q,1.57,R+.28,.295,1.93,j,.76+.5*u());for(const ot of[1.14,2.02])f(q,ot,R+.289,.214,.677,"#3e2422")}d(H-.086,1.54,R+.302,.056,.07,"#ffd17d"),_(H,.34,R+1.982,2.02,.267,.46,B?"#84786d":"#b35c3b"),_(H,.165,R+2.26,2.21,.263,.48,B?"#908579":"#c2794f")}p(H,2.633,R+.352,1.5,.428,j)}if(B){for(let D=0;D<10;D++)_(S,.41+D*.39,R+.033,6.12,.081,.22,j);for(let D=0;D<5;D++)for(const H of[-1,1])m(S+H*(2.8-.023*(D%2)),.77+D*.342,R+.02,.14,"#9c8a76",!0);for(let D=-2;D<=2;D++)_(S+D*1.11,3.52,R+.284,.89,1.18,.146,"#ffc163"),_(S+D*1.11,3.52,R+.39,.09,1.18,.08,j);_(S,2.56,R+.79,6.38,.21,1.99,j);for(let D=-12;D<=12;D++)_(S+D*.25,3.07,R+1.52,.096,.95,.11,j);_(S,3.51,R+1.53,6.42,.14,.16,y)}else _(S,.29,R+.9,6.15,.58,1.86,"#c4623e"),_(S,.62,R+.9,6.25,.084,1.97,"#fff3c7");for(const D of[-3,-1,1,3])_(S+D,N/2,R+1.37,.17,N,.2,j),_(S+D,.78,R+1.37,.33,.4,.35,y),_(S+D,N-.28,R+1.37,.38,.46,.32,j);for(let D=-7;D<=7;D++){const H=S+.4*D;_(H,N-.148,R+1.78,.132,.14,.416,j),B||f(H,.307,R+1.842,.39,.392,"#9d482b",.87+u()*.38)}for(const D of[-3,-1,1,3])for(const H of[-1,1]){const G=S+D;_i(D+H*.5)>3.1||h([G,N-.49,R+1.499],[G+.56*H,N-.16,R+1.499],[G,N-.16,R+1.499],j,1.12)}if(B){_(S-1.74,N+1.36,R-.42,.46,2.24,.54,"#786e69"),_(S-1.74,N+2.49,R-.42,.603,.148,.691,"#465665");for(const D of[-2,1]){f(S+D,3.14,R+1.581,1.08,.571,D<0?"#a34034":"#30716c");for(const H of[2.944,3.018,3.337])f(S+D,H,R+1.59,1.08,.048,"#e2b96e")}}else{for(const D of[-2.81,2.77])g(S+D,.62,R+1.61,.85,"#3e7840");for(let D=-5;D<=5;D++)f(S+D*.523,2.791,R+.121,.428,.14,"#693229");p(S,N-.01,R+.08,6,.46,"#edb074")}const W=B?2.03:1.53;for(const D of[-1,1]){const H=O*(B?.91:.49),G=(q,ot)=>[S+(O+(H-O)*ot)*q,N+W*ot,R-1.12+D*3.18*(1-ot)];if(v(G(-1,0),G(1,0),G(1,1),G(-1,1),F,D===1?1:.76),h(G(D,0),G(D,1),[S+O*D,N,R-1.12-D*3.18],F,.68),D===1){const q=B?10:8,ot=B?17:25,vt=2/ot,xt=(P,E,$)=>{const rt=G(Math.max(-1,Math.min(1,P)),E);return rt[1]+=$,rt};for(let P=0;P<q;P++)for(let E=0;E<ot+P%2;E++){const $=-1+vt*(E-.5*(P%2)),rt=$+vt*.987,Z=P/q,K=(P+.99)/q,pt=B?"#546e81":"#d46137",gt=.73+u()*.48;v(xt($,Z,.034),xt(rt,Z,.034),xt(rt,K,.011),xt($,K,.011),pt,gt),B||h(xt($,Z,.04),xt($+vt*.26,Z,.043),xt($,K,.029),"#f69a5e",.86+u()*.22)}}for(const q of[-1,1])M(G(q,0),G(q,1),.114,.1,B?"#93b2bd":"#ff9357");M(G(-1,0),G(1,0),.128,.128,j,4)}_(S,N+W,R-1.12,B?6.26:3.76,.19,.25,B?"#cddedf":"#f28d50")}function it(){_(0,.092,-19.4,36,.082,19.9,"#258c84"),_(0,.26,-25.41,40,.48,12.21,"#32784a");for(let S=-10;S<=10;S++)b(S*1.95,.75,-20.1,2.35,1+l()*.73,1.45,S%2?"#458751":"#67a13e");for(const S of[-1,1])b((S<0?10.76:9.43)*S,.22,-13.01,3.87,.61,3.44,"#55923d");b(2.18,.21,-12.28,1.63,.4,1.34,"#729d3b"),_(-2.16,.146,-11,8.64,.034,3.11,"#41a999"),_(-2.44,.14,-14.36,12.61,.026,1.25,"#207f7b"),k(.177,-9.93,6.84,["#d7ffca","#77e0c1","#238479","#a2e8bf"],-7.92,1.18),A(-2.45,-13.56,2.54,!1);for(let S=0;S<43;S++){const R=-8.54+u()*8.99,N=-12.07-6.6*u(),B=.049+u()*.17;b(R,.184,N,B,.006,B*.71,S%2?"#68a251":"#477e42",6),S%7===0&&b(R,.215,N,B*.44,.11,B*.36,"#ffd6bf",5)}for(const S of[-7.52,-6.24,1.15,1.73])b(S,.212,-10.93,.96,.29,.71,"#3c693e"),g(S,.41,-10.85,1.13,"#659632");for(let S=0;S<16;S++){const R=-8.8+1.08*S;h([R,.16,-19.13],[R+.6,.17,-19.14],[R+.38,.36,-16+u()],"#315d50")}for(let S=-5;S<6;S++)C(S*2.4,-22,3.4+l()*2.29,"#40824d"),S%2===0&&I(S*2.9,-20.9,5.2+l()*2.61,1);at(5.13,-12.13,3.18,!1),I(-7.31,-12.91,5.18,1.55),I(1.51,-12.4,6.12,-1.11);for(const S of[-8,-6.49,1.51,8.33])T(S,-10.6,2.32);for(let S=-4;S<5;S++)_(.44+S*.287,.23,-10.51,.27,.14,2.29,"#885334");for(const S of[-1,1])M([.44+S*1.29,0,-11.62],[.44+S*1.29,.86,-11.62],.092,.094,"#623c29")}function mt(S){_(0,.28,-16,32,.49,10,"#da9623"),_(0,.73,-17,32,.6,9.7,"#f2b739");const R=n.length;for(let N=0;N<390;N++){const B=l()*24-12,F=-11.4-l()*3.65,V=1.14+l()*.62;if(_i(B-S)<3.43)continue;const j=c(["#ac792d","#da9d38","#e3b04b","#ffdf80"]),y=[B,.31,F],O=[B+.19,V,F];h(y,[B-.08,.31,F],O,"#b49123"),h(y,[B-.23,V*.66,F],[B+.03,V*.47,F],j),v([B+.08,V-.35,F],[B+.222,V-.19,F],[B+.276,V+.11,F],[B+.14,V-.086,F],j)}a||t?.take("wheat",n,s,R);for(let N=0;N<7;N++){const B=-9+N*3.2;_(B,.61,-10.71,.16,1.3,.2,"#723923");for(const F of[.39,.87])_(B+1.6,F,-10.79,3.25,.086,.1,"#a36635")}}function yt(S,R){w(S,R,2.18,1);for(const N of[-1,1]){M([S-1.76,.81,R+N*.79],[S+1.76,.81,R+N*.79],.11,.11,"#7a3724"),M([S+N*1.76,.81,R-.8],[S+N*1.76,.81,R+.8],.11,.11,"#963b26");for(const B of[-1,1]){const F=S+N*1.76,V=R+B*.79;M([F,0,V],[F,1.06,V],.115,.14,"#974626");for(let j=0;j<3;j++)M([F,.22+j*.29,V],[F,.33+j*.29,V],.14,.14,"#f6b449")}}for(let N=-11;N<=11;N++){const B=S+N*.143;for(let F=-5;F<=5;F++){const V=(_i(N)+_i(F))%6,j=.86-(1-(N/12)**2)*(1-(F/6)**2)*.11;v([B-.074,j,R+F*.143-.076],[B+.074,j,R+F*.143-.076],[B+.074,j,R+F*.143+.076],[B-.074,j,R+F*.143+.076],["#ec3549","#f3ae38","#eddf9b","#137d85","#12606a","#ffc043"][V])}}for(let N=-10;N<=10;N++)f(S+N*.15,.82,R+.912,.145,.146,N%3===0?"#ffe89b":N%3===1?"#c32749":"#157269");_(S+1.18,1,R,.62,.32,1.28,"#bd2f53");for(const N of[-.46,.46])_(S+1.18,1,R+N,.639,.334,.056,"#ffbd48")}function Et(S,R){_(S,1.86,R-1.4,6.5,3.72,3,"#dca369");for(const N of[-1,1])m(S+N*2.84,2.53,R+.108,.21,"#b16341"),m(S+N*1.07,.94,R+.108,.178,"#ae643e");for(let N=-5;N<=5;N++)f(S+N*.546,3.596,R+.203,.48,.163,"#7a4531");p(S,3.59,R+.119,6.42,.456,"#df8d4c"),_(S-1.23,4.404,R-1.75,3.243,1.604,2.22,"#be7052"),_(S-1.23,5.242,R-1.75,3.47,.198,2.55,"#f0d59a"),p(S-1.2,5.125,R-.618,3.18,.24,"#cb7752");for(let N=0;N<7;N++)f(S-2.55+.427*N,4.636,R-.619,.264,.27,"#603f30");for(const N of[3.92,4.08,4.24]){f(S,N,R+.219,6.47,.019,"#873f2e");for(let B=0;B<15;B++)f(S-3.17+B*.43+(N===4.08?.19:0),N+.079,R+.222,.019,.14,"#743c2c")}_(S,3.77,R-1.4,6.87,.19,3.6,"#fff2be"),_(S,4.09,R,6.56,.52,.41,"#b45834"),_(S,.38,R+.09,6.48,.76,.25,"#ae4627");for(const N of[-1,0,1]){const B=S+2.13*N;_(B,1.61,R+.15,1.59,2.67,.17,"#ffe4a0"),_(B,1.53,R+.28,1.27,2.54,.18,"#146069");const F=N===1?"#344c48":"#2f7972";for(let V=-2;V<=2;V++)f(B+V*.24,1.56,R+.42,.223,2.42,F,.73+.51*u());for(const V of[-1,1])f(B+.286*V,1.01,R+.451,.061,1.01,"#153e39",1,-V*.44),d(B+.091*V,1.32,R+.445,.043,.069,"#d5a764",6);p(B,2.767,R+.433,1.24,.24,F);for(const V of[.48,1.53,2.44])_(B,V,R+.428,1.24,.073,.088,"#13585a");for(const V of[-1,1])h([B+V*.18,3.27,R+.13],[B,3.1,R+.13],[B,3.44,R+.13],"#fff9bf")}_(S,.149,R+.55,6.5,.298,1.1,"#bf6b46")}function Xt(){for(let S=0;S<3;S++){const R=-37+S*6.3,N=[["#8aa8c6","#7493b9"],["#6b91ad","#4e7394"],["#436f81","#3a6076"]][S];for(let B=-5;B<=5;B++){const F=B*8+l()*3-1,V=6+l()*6,j=(9.5+l()*4.36)*(1-S*.294),y=R+l()*.71,O=[F,j,y],W=[F+.72-j*.17,j*.61,y+1.65],D=[F+1.63,-1,y+2];for(const H of[-1,1]){let G=O;for(let q=1;q<=6;q++){const ot=q/6,vt=[F+V*ot*H,j*(1-ot)+(.7-u()*1.5)*pe(ot*Yg),y+u()*.5],xt=N[H<0?0:1];if(h(G,vt,W,xt,.86+u()*.27),!S&&q<4){const P=($,rt)=>[$[0]+(W[0]-$[0])*rt,$[1]+(W[1]-$[1])*rt,$[2]+(W[2]-$[2])*rt+.034],E=H<0?"#fcf9e9":"#cbdfee";h(P(G,0),P(vt,0),P(G,.88-.224*q),E),h(P(G,.25),P(vt,.42-.118*q),P(vt,0),E)}G=vt}h(W,G,D,N[H<0?0:1],.9),h(W,[G[0]*.39+F*.61,.44,y+2.21],D,N[1],.88)}}}}function ne(S,R,N){const B=n.length,F=R<-16;M([S,.012,R],[S,N*.96,R],N*.026,.016,"#4e3f33",5,!1);for(let V=0;V<6;V++){const j=N*(.234-V*.031),y=N*(.201+V*.125),O=c(["#225a50","#1b6559","#174c43","#39715f"]),W=Array.from({length:18},l);if(F){const D=[S,y+N*.276,R],H=G=>[S+G*j*(.75+W[G+1]*.41),y,R-.34*j];h(D,H(-1),[S,y-j*.41,R+j*.8],O,1.29),h(D,H(1),[S,y-j*.41,R+j*.8],O,.84),h(D,H(-1),H(1),O,.67);continue}for(let D=0;D<8;D++){const H=D*Qn/8+V*2.39,G=j*(.74+.4*W[D]),q=.69-.31*Me(H),ot=($,rt,Z)=>[S+Me(H)*G*$+pe(H)*G*rt,y+N*Z,R+pe(H)*G*$-Me(H)*G*rt],vt=ot(.02,0,.194),xt=ot(1.11,0,.012+W[D+8]*.053),P=ot(.672,-.43,.01),E=ot(.79,.387,-.009);h(vt,P,xt,O,q*1.66),h(vt,xt,E,O,q*1.21),h(P,xt,ot(.913,-.31,-.048),O,q*.88),h(E,P,ot(.07,0,.029),O,q*.63)}}!a&&R>-16&&t?.take("cedar",n,s,B,S,N,R)}function te(){if(!a)z();else{for(let S=-4;S<=4;S++){const R=S*2.62;S%2===0&&I(R,-13-l(),4.6+l()*2.24,S%3?-1.16:1.73);for(let N=0;N<6;N++)x(R+l()*2,.62,-14-l(),1.42,1.27,1.33,c(["#257450","#5e9049","#8b9d3f"]),6)}X(-3,-11.82,"#f1573e"),X(3.55,-11.93,"#12a9ad")}}for(a=0;a<4;a++){if(i===1||i===4)for(const S of[-14,12]){const R=4.51+l()*1.29,N=n.length;for(let B=-3;B<=3;B++)b(S+B*1.86,R+Me(B)*.48,-35,3.26,.76+.32*Me(B),1.64,"#ffffeb");a||t?.take("cloud",n,s,N,S)}for(let S=0;S<go;S++){const R=((S+.5)*gs-ce)/Ee,N=-11.389999999999999/Ee,B=Or/Ee,F=.98+l()*.04,V=c(e.rim);_(R,B/2,N,(gs-.014)/Ee,B,.38/Ee,V);const j=(gs/2-.037)/Ee;if(v([R-j,B+.012,N-.154/Ee],[R+j,B+.012,N-.154/Ee],[R+j,B+.012,N+.154/Ee],[R-j,B+.012,N+.154/Ee],V,1.19*F),i===1)for(const y of[-.31,.31])b(R+y,B+.02,N,.034,.009,.036,"#664835");if(S%3===0){const y=R+l()*.42;for(let O=0;O<4;O++)b(y+l()*.51,.046,-8.37-l()*.26,.089,.062,.063,c(e.rim))}}if(!a&&(i===4||i===5)){_(0,.013,-8.83,25,.044,1.22,i===5?"#867b71":"#c28246");for(const S of[-1,1]){_(S*11.42,1.21,-8.22,4.65,2.42,.23,i===5?"#787981":"#ac5438"),_(S*11.42,2.42,-8.22,4.77,.13,.27,i===5?"#9ea4a8":"#deb061"),m(S*10.121,1.56,-8.09,.398,i===5?"#6f6866":"#a65332",i===5),m(S*9.668,.251,-8.09,.282,i===5?"#6e7068":"#ac552f",i===5);for(let R=0;R<6;R++)x(S*(9.38+R*.72),2.39,-8.69,.85,.62+.34*Me(R*2),.63,R%2?"#467248":"#65964a",6)}}if(i===1&&te(),i===2){for(let S=-1;S<=1;S++)nt(6*S,-12.31-_i(S)*.48,5.48+_i(S)*.41,S%2?"#c65a42":"#ed8952"),S%2&&et(6*S,-13,5.9,2.22);for(const S of[-1,1]){_(S*11,2.82,-13.65,4.15,5.64,2,"#e98148"),_(S*11,5.64,-13.65,4.39,.32,2.26,"#ffc677");for(const R of[.58,2.53,5.16])_(S*11,R,-12.55,4.14,.11,.22,"#ffbe79");for(const R of[1.56,3.86]){_(S*10.55,R,-12.54,1.91,1.46,.17,"#ffbe79"),_(S*10.55,R,-12.42,1.66,1.23,.17,"#943337");for(let N=-3;N<=3;N++)for(let B=-2;B<=2;B++){const F=S*10.55+N*.214,V=R+B*.21;v([F-.083,V,-12.31],[F,V+.087,-12.31],[F+.083,V,-12.31],[F,V-.087,-12.31],"#ffd487")}}}for(const[S,R]of[[-3.95,.55],[2.49,.38],[6.63,.64]])st(S,-9.83,R,S===2.49?"#a64e2d":"#bf5230"),st(S+.88,-9.51,.303,"#247875");for(const S of[-1,1]){for(const R of[1.02,2.14,2.9,4.95])m(S*(R>2?9.43:11.69),R,-12.617,.33,"#c6724c",!0);for(let R=0;R<14;R++){const N=.37+.36*R;f(S*11,N,-12.628,4.13,.012,"#be633a")}g(S*8.62,.08,-10.26,1.85,"#698242"),g(S*8.16,.03,-9.87,1.08,"#748944")}}if(i===3)if(a%2===0)it();else for(let S=-1;S<=1;S++)at(S*7.34,-12.34,3.1,!1),I(S*7+3,-14.1,5.07,-.94),T(S*7+3,-10.99,2.74);if(i===4){mt(a%2?3.74:-6.26);for(let S=-3;S<=3;S++)C(S*5,-18-l()*4,2.6+l()*3,"#69864d");for(let S=-6;S<=6;S++)x(S*2.1,1.63,-22.4,2.1,.64+u()*1.31,1.23,"#889348",6);Et(a%2?3.74:-6.26,-12.12),yt(a%2?-1.92:2.89,a?-9.94:-10.39);for(let S=0;S<3;S++){const R=a%2?-6.3:7.14;for(let N=0;N<34;N++){const B=Qn*N/34,F=1.33-S*.13,V=(y,O)=>[R+Me(B+O)*(F-.14*y),S*.61+y,j+pe(B+O)*(F-.14*y)],j=-11.15;h(V(.6,0),V(.062,.07),V(-u()*.097,-.036),N%3?"#cb8825":"#ffcb5f")}M([R,S*.61,-11.15],[R,(S+1)*.61,-11.15],1.32-S*.13,1.2-S*.13,"#dfa33a"),M([R,S*.61+.22,-11.15],[R,S*.61+.31,-11.15],1.35-S*.13,1.34-S*.13,"#995432")}}if(i===5){if(Xt(),!a)for(const S of[-8.7,6.7]){const R=n.length;for(let N=-4;N<=4;N++)b(S+N*1.39,6.18+Me(N*.73)*.43+(S<0?.21:-1.05),-23.54+N*.14,2.81,.45+.22*Me(N*1.9),1.54,"#cfe4ef",7);t?.take("cloud",n,s,R,S)}for(const S of[-9,-7,-5.18,-2.73,-1.32,2.78,5.45,8.65])g(S,.59,-10.87,.87+u()*.62,"#53804b",7);for(const S of[-7.05,6.3])for(const R of[-1,1])x(S+R,.85,-11.72,.77,.83,.71,"#426747",7);_(0,.094,-22.3,31,.16,23.9,"#6b9282");for(let S=-7;S<=7;S++)b(S*1.85,.312,-15.4,2.45,1.04+l()*.34,2.17,S%2?"#48786a":"#52847b");for(let S=-6;S<=6;S++)ne(S*2.32,-18.7-l()*2,2.2+l()*2.7);at(a%2?5.53:-6.67,-13.35,4.42,!0);for(const S of a%2?[-8,-4,-2.34,10.05]:[-11.26,-2.11,4.12,6.23,7.46])ne(S,-12.74-l()*1.4,4+l()*2.77);_(.18,.384,-10.304,22.18,.768,.503,"#4d4f54");for(let S=-12;S<=12;S++)for(let R=0;R<3;R++){const N=S*.87+.4*(R%2),B=.13+.26*R,F=c(e.rim);f(N,B,-10.037,.854,.25,F,.86+u()*.19),R===2&&v([N-.43,.78,-10.56],[N+.43,.78,-10.56],[N+.43,.78,-10.036],[N-.43,.78,-10.036],F,1.19);const V=N+.23-u()*.56;(S+R)%2===0&&f(V,B,-10.028,.021,.23,"#514f53",1,.039),R===2&&f(N,.742,-10.031,.824,.037,"#a99f95")}}if(i!==1&&i!==5)for(let S=0;S<7;S++){const R=l()*17-8.5,N=(a?-8.65:i===4?-10.69:i===3?-9.78:-10.32)-l()*.37;if(!(i===4&&R>0&&R<5||i===3&&R>-5.8&&R<1.27)){w(R,N,.55,.32);for(let B=0;B<10;B++){const F=B*2.4;h([R-.12,.03,N],[R+.13,.03,N],[R+.54*Me(F),.25+l()*.48,N+.51*pe(F)],c(["#427949","#6d8e2b","#acc535"]))}for(let B=0;B<4;B++)b(R+.33*Me(B*1.7),.32+l()*.25,N+.16*pe(B*1.7),.106,.118,.118,B%2?"#f64c63":"#ffc735",5)}}}const zt=new Be;return zt.setAttribute("position",new de(n,3)),zt.setAttribute("color",new de(s,3)),zt.scale(Ee,Ee,Ee),zt.computeVertexNormals(),zt}const ki=i=>typeof i=="number"&&Number.isSafeInteger(i)&&i>0?i:0;class Zg{constructor(t=null){U(this,"bag",Ad.map(()=>0));U(this,"stars",[0,0,0]);U(this,"round",0);U(this,"muted",!1);U(this,"music",Ja);U(this,"sfx",Qa);U(this,"arena",0);U(this,"skin",0);U(this,"stage",0);U(this,"cups",0);U(this,"run",0);U(this,"day","");U(this,"best",0);try{const e=JSON.parse(t||"{}");this.bag=this.bag.map((n,s)=>ki(e.bag?.[s])),this.stars=this.stars.map((n,s)=>Math.min(3,ki(e.stars?.[s]??e.done?.[s]))),(!e.version||e.version<5)&&this.stars.forEach((n,s)=>{n&&(this.bag[s+3]=Math.max(this.bag[s+3],1))}),this.round=ki(e.round),this.muted=!!e.muted,this.music=to(e.music,Ja),this.sfx=to(e.sfx,Qa),this.arena=Nu(e.arena),this.equip(ki(e.skin)),this.stage=Math.min(ki(e.stage),na.length),this.cups=ki(e.cups),this.run=ki(e.run),this.day=typeof e.day=="string"?e.day:"",this.best=Math.min(ki(e.best),3)}catch{}}encode(){const{bag:t,stars:e,round:n,muted:s,music:r,sfx:o,arena:a,skin:l,stage:c,cups:h,run:f,day:p,best:m}=this;return JSON.stringify({bag:t,stars:e,round:n,muted:s,music:r,sfx:o,arena:a,skin:l,stage:c,cups:h,run:f,day:p,best:m,done:e.map(x=>+!!x)})}newCup(){this.stage=0,this.run++}equip(t){return t===0||this.bag[t-1]>0?(this.skin=t,!0):!1}}const Hr=["Common","Uncommon","Rare","Epic","Legendary","Mythical"],Vr=["#d7e1e6","#97e9a8","#7fd7ff","#dab2ff","#ffcb50","#ff99ae"],Kg=[["Cat's Eye","#dea72a","#0b9068"],["Lemon Drop","#ffc918","#ffff82"],["Ink Swirl","#115ec7","#e9fbff"],["Cherry Glass","#bd1430","#ff7550"],["Sea Glass","#5bc3bc","#dcfff0"],["Peacock Feather","#068983","#ffd04a"],["Terracotta Twist","#b44628","#ffe2b1"],["Jungle Vine","#07623c","#83eb66"],["Honeycomb","#bf5f0c","#ffda48"],["Coral Reef","#1198a2","#ff7380"],["Goan Azure","#008aa8","#bbffef"],["Desert Rose","#ce6860","#ffd399"],["Backwater Pearl","#039565","#fdffe4"],["Golden Harvest","#ba711b","#ffdf64"],["Himalayan Quartz","#75b6dc","#f7fbff"],["Thunderheart","#461499","#ce85ff"],["Ember Core","#911410","#ff8817"],["Abyssal Spiral","#091b5d","#3dbbff"],["Aurora Ribbon","#4565be","#91ffb7"],["Sunburst","#d15911","#ffdb46"],["Dragon's Breath","#870c35","#ff9030"],["Midnight Lotus","#291047","#df78ff"],["Celestial Compass","#082c81","#ffda66"],["Eclipse Crown","#19162c","#ffbc2f"],["The Maharaja","#006355","#ffcd4f"],["The Sea's Promise","#007698","#54ffe1"],["The Mirage Heart","#c04610","#ffca44"],["The Monsoon Seed","#025549","#a4ff70"],["The Harvest Flame","#811929","#ff9326"],["The Silent Star","#162562","#8cddff"]],Jg=[["Goa","Years after a young fisherman lost his favourite marble to the tide, it washed ashore. A tiny ocean rolled inside, with a luminous sea turtle riding the curl."],["Rajasthan","A glassmaker caught a grain of golden light in a desert mirage. A little fox still chases it through the amber sand."],["Kerala","A buried marble slept under a tree through a hundred storms. When the roots gave it back, it held a forest, fireflies and a single emerald frog."],["Punjab","A village champion entered a tournament with her last marble. Each victory lit another spark until a stag of fire raised its golden antlers above the wheat."],["Himachal Pradesh","A child found a piece of night sky resting in the snow and polished it into glass. A silver-blue snow leopard walks between the stars."]],se=Kg.map(([i,t,e],n)=>({name:i,shell:t,core:e,id:n,tier:Math.floor(n/5)})),jr=[{name:"First strike",task:"Win a solo match.",gold:45,id:-1},{name:"Street regular",task:"Win five solo matches.",gold:90,id:19},{name:"Night hunter",task:"Finish a Hard Marble Hunt.",gold:125,id:23},{name:"Crowned",task:"Win the Street Cup.",gold:160,id:24},{name:"Last marble standing",task:"Win a Cup match from an empty bank against a full one, then win that Cup.",gold:240,id:28},{name:"Written in stars",task:"Get three stars on all three mastery challenges.",gold:220,id:29},{name:"Morning ritual",task:"Clear the daily shot.",gold:30,id:-1},{name:"Across India",task:"Win a solo match on each of the six courts.",gold:140,id:-1}],Hi=[6,11,14,5,7,9],Za=[45,70,105],wo=[30,65,125,220,380],Hc=i=>Math.floor(Date.parse(i+"T00:00:00Z")/864e5);function Qs(i,t){return Te(new Date((Hc(i)+t)*864e5))}function ji(i=Te()){const t=Hc(i),e=[t%3,3+t%2,5+t%5,10+(t+2)%5,15+t%4,20+t%3],n=t%3===0,s=n?26:10+(t+4)%5;return{day:i,stock:e,trade:s,cost:n?2:1}}function Zr(i=Te()){const t=Hc(i),e=[];function n(r,o,a,l,c,h){e.push({key:i+"-"+l,day:i,name:r,arena:o,style:a,prize:l,level:c,legs:h})}n(["Ravi","Nila","Dev","Kavi"][t%4],1+t%5,t%3,3+t%7,0,1),n(["Rani","Isha","Amar"][(t+1)%3],1+(t+2)%5,(t+1)%3,10+(t+2)%5,1,1);const s=[15,16,17,18,20,21,22][t%7];return n(["Neel","Meera","Arun","Zoya","Gita"][t%5],1+(t+3)%5,(t+2)%3,s,2,s<20?1:2),t%4===0&&n("Beach Collector",1,2,25,2,2),t%4===2&&n("Rainkeeper",3,0,27,2,3),e}function Qg(i,t=Te()){const e=jr.find(o=>o.id===i);if(e)return"Achievement · "+e.task;const n=i>=25,s=[];i<3&&s.push("Starter team"),Hi.includes(i)&&s.push(Hi.indexOf(i)<3?"Cup stage "+(Hi.indexOf(i)+1):"Trick "+(Hi.indexOf(i)-2)+" clear");const r=o=>o?"on "+Qs(t,o)+" UTC":"today";for(let o=0;o<=7;o++){const a=Qs(t,o),l=ji(a);if(l.trade===i&&i===26){s.push("Merchant · trade two spare copies of one design "+r(o));break}if(!n&&l.stock.includes(i)){s.push("Gold store · "+wo[se[i].tier]+" gold "+r(o));break}}for(let o=0;o<=7;o++){const a=Zr(Qs(t,o)).find(l=>l.prize===i);if(a){s.push("Defeat "+a.name+" · "+a.legs+" stage"+(a.legs===1?"":"s")+" "+r(o));break}}return s.join(" · ")}const Ar=i=>typeof i=="number"&&Number.isSafeInteger(i)&&i>0?i:0,vf=i=>typeof i=="string"&&/^\d{4}-\d\d-\d\d$/.test(i)?i:"",Ba=[2,1,7,11,10,0,12],_f=["Starter","Earlier edition","Gold store","Merchant","Solo match","Street Cup","Trick shot","Marble Hunt","Achievement"];class ku extends Zg{constructor(e=null,n=Te()){super(e);U(this,"owned",se.map(()=>0));U(this,"first",se.map(()=>null));U(this,"lineup",[0,1,2]);U(this,"gold",0);U(this,"wins",0);U(this,"titles",jr.map(()=>!1));U(this,"courts",0);U(this,"expert",!1);U(this,"recovery",!1);U(this,"recoveredCup",!1);U(this,"tour",{});U(this,"receipts",new Set);U(this,"lastReward",[]);U(this,"goals",[1,5,1,1,1,9,1,6]);let s;try{s=JSON.parse(e||"{}")||{}}catch{s={}}if(s.version===5||s.version===6){this.owned=this.owned.map((o,a)=>Ar(s.owned?.[a])),this.first=this.first.map((o,a)=>{const l=s.first?.[a];return this.owned[a]?{from:_f.includes(l?.from)?l.from:_f[1],day:vf(l?.day)}:null}),this.gold=Ar(s.gold),this.wins=Ar(s.wins),this.courts=Ar(s.courts)&63,this.expert=!!s.expert,this.recovery=!!s.recovery,this.recoveredCup=!!s.recoveredCup,this.titles=this.titles.map((o,a)=>!!s.titles?.[a]);for(const[o,a]of Object.entries(s.tour??{}))/^\d{4}-\d\d-\d\d-\d{1,2}$/.test(o)&&(this.tour[o]=Math.min(Ar(a),3));if(Array.isArray(s.receipts))for(const o of s.receipts)typeof o=="string"&&this.receipts.add(o)}else this.bag.forEach((o,a)=>{o&&this.add(Ba[a+1],"Earlier edition","",o)}),this.skin&&this.owned[Ba[this.skin]]&&(this.lineup=[Ba[this.skin],...[0,1,2].filter(o=>o!==Ba[this.skin]).slice(0,2)]);for(const o of[0,1,2])this.owned[o]||this.add(o,"Starter",n);const r=s.lineup;Array.isArray(r)&&r.length===3&&r.every(o=>Number.isInteger(o)&&this.owned[o]>=r.filter(a=>a===o).length)&&(this.lineup=r.slice()),this.day=vf(this.day),this.check(n),this.lastReward=[]}encode(){const{gold:e,wins:n,owned:s,first:r,lineup:o,courts:a,expert:l,recovery:c,recoveredCup:h,tour:f,titles:p}=this;return JSON.stringify({...JSON.parse(super.encode()),version:6,gold:e,wins:n,owned:s,first:r,lineup:o,courts:a,expert:l,recovery:c,recoveredCup:h,tour:f,titles:p,receipts:[...this.receipts]})}newCup(){super.newCup(),this.recovery=!1}add(e,n,s,r=1){var o;(o=this.first)[e]??(o[e]={from:n,day:s}),this.owned[e]+=r,this.lastReward.push(e)}outfit(e,n){if(![0,1,2].includes(e)||!this.owned[n])return!1;const s=this.lineup.indexOf(n);return this.lineup.filter(r=>r===n).length>=this.owned[n]&&(this.lineup[s]=this.lineup[e]),this.lineup[e]=n,!0}spare(e){return(this.owned[e]??0)-Math.max(1,this.lineup.filter(n=>n===e).length)}buy(e,n=Te()){const s=wo[se[e]?.tier];return!ji(n).stock.includes(e)||!s||s>this.gold?!1:(this.gold-=s,this.add(e,"Gold store",n),!0)}trade(e,n,s=Te()){const r=ji(s);return e===n||r.trade!==n||this.spare(e)<r.cost?!1:(this.owned[e]-=r.cost,this.add(n,"Merchant",s),!0)}leg(e){return Math.min(this.tour[e.key]||0,e.legs)}values(){return[this.wins,Math.min(this.wins,5),+this.expert,this.cups,+this.recoveredCup,this.stars.reduce((e,n)=>e+n,0),+!!this.best,this.courts.toString(2).split("1").length-1]}check(e){const n=this.values(),s=[];return jr.forEach((r,o)=>{n[o]<this.goals[o]||this.titles[o]||(this.titles[o]=!0,this.gold+=r.gold,s.push(r.name),r.id>=0&&this.add(r.id,"Achievement",e))}),s}record(e,n=e.receipt,s=1,r=this.arena,o=Te()){if(this.lastReward=[],e.phase!=="end"||this.receipts.has(n)||e.mode==="local"||e.mode==="lesson")return"";if(this.receipts.add(n),e.timed&&this.round++,e.winner!==0)return"No gold earned. Your collection is safe.";const a=this.gold;if(e.mode==="solo"&&(this.courts|=1<<Nu(r),this.gold+=Za[s]??Za[1],this.add(3+this.wins%7,"Solo match",o),this.wins++),e.mode==="cup"&&this.stage===e.trial&&this.stage<3&&(this.gold+=[45,70,105][this.stage],this.recovery||(this.recovery=e.comeback),this.add(Hi[this.stage++],"Street Cup",o),this.stage===3&&(this.cups++,this.recoveredCup||(this.recoveredCup=this.recovery))),e.hunt){const c=e.hunt;this.leg(c)===e.leg&&e.leg<c.legs&&(this.tour[c.key]=e.leg+1,this.gold+=Za[e.opponent.level],this.leg(c)===c.legs&&(this.add(c.prize,"Marble Hunt",o),this.expert||(this.expert=c.level===2)))}e.mode==="trial"&&(this.stars[e.trial]||this.add(Hi[3+e.trial],"Trick shot",o),this.stars[e.trial]=Math.max(this.stars[e.trial],e.stars)),e.daily&&e.daily.day>=this.day&&(this.day!==e.daily.day&&(this.day=e.daily.day,this.best=0),this.best=Math.min(this.best||4,4-e.stars));const l=this.check(o);return[this.gold>a?"+"+(this.gold-a)+" gold":"",...this.lastReward.map(c=>se[c].name+" ×"+this.owned[c]),...l.map(c=>"★ "+c)].filter(Boolean).join(" · ")}}const{sin:Kt,cos:Ae,PI:ps}=Math,gn=ps*2;class t3{constructor(t){U(this,"c");this.c=t}path(t,e="",n="",s=1){const r=this.c;r.beginPath(),t.forEach(([o,a],l)=>l?r.lineTo(o,a):r.moveTo(o,a)),e&&(r.closePath(),r.fillStyle=e,r.fill()),n&&(r.lineWidth=s,r.strokeStyle=n,r.stroke())}curve(t,e="",n="",s=1){const r=new Path2D(t),o=this.c;e&&(o.fillStyle=e,o.fill(r)),n&&(o.strokeStyle=n,o.lineWidth=s,o.stroke(r))}oval(t,e,n,s,r,o=0,a="",l=1){const c=this.c;c.beginPath(),c.ellipse(t,e,n,s,o,0,gn),r&&(c.fillStyle=r,c.fill()),a&&(c.strokeStyle=a,c.lineWidth=l,c.stroke())}line(t,e,n,s){this.path([t,e],"",s,n)}dot(t,e,n){this.oval(...t,e,e,n)}grad(t,e,n,s,...r){const o=this.c.createLinearGradient(t,e,n,s);return r.forEach((a,l)=>o.addColorStop(l/(r.length-1),a)),o}light(t,e,n,...s){const r=this.c.createRadialGradient(t,e,0,t,e,n);return s.forEach((o,a)=>r.addColorStop(a/(s.length-1),o)),r}glow(t,e,n,s){this.oval(t,e,n,n,this.light(t,e,n,s,s.slice(0,7)+"00"))}spark(t,e,n,s="#fffdd1"){this.glow(t,e,n*2.6,s+"69"),this.path(Array.from({length:8},(r,o)=>[t+Ae(o*ps/4)*n*(o%2?.19:.77),e+Kt(o*ps/4)*n*(o%2?.19:1)]),s)}at(t,e,n,s){const r=this.c;r.save(),r.translate(t,e),r.rotate(n),s(),r.restore()}}function e3(i,t,e,n){const s=i.c,r=t===25,o=t===26,a=t===27,l=t===28,c=r?"#75ffff":o?"#fff09c":a?"#c8fc74":l?"#ffb329":"#9ddcff",h=n*.7;s.save(),s.beginPath(),s.arc(0,0,87,0,gn),s.clip(),i.oval(0,0,91,91,i.grad(0,-85,0,87,...r?["#092154","#047f9e","#23d6b5","#073051"]:o?["#651735","#f16c1c","#ffb22e","#871729"]:a?["#062138","#048368","#34892a","#062645"]:l?["#3b0c35","#c12411","#f19121","#54102a"]:["#0f1234","#2a4586","#5c93c1","#1a2d64"]));const f=-33+21*Kt(n),p=-43+3*Ae(h);if(i.glow(f,p,49,c+"a0"),!a&&!r&&i.oval(f,p,o?17:12,o?17:12,"#fff5c9"),r||a)for(let g=0;g<6;g++)i.path([[-90+g*34,-87],[-78+g*34,-87],[-32+g*31+Kt(e+g)*12,43],[-55+g*31,43]],"#c6ffe81a");if(a)for(let g=0;g<15;g++){const d=(g%2?1:-1)*(47+g*3.3)+12*Kt(h+g),u=-58+g*7.2;i.line([d*1.42,82],[d,u],3,"#113a3f"),i.oval(d,u,18,6,g%2?"#0d5842":"#0a7060",.74*Kt(g+e*.7),"#65a745",.8)}if(!r&&!a)for(let g=0;g<3;g++){const d=[[-99,87]];for(let u=-7;u<=7;u++){const v=u*16+10*Kt(h+g),_=(o?19:l?16:6)+g*12+(o?Kt(u*.72+g+Kt(e*.4)*.7)*15:Kt(u*3.7+g)*16)-Math.abs(v)*.31;d.push([v,_]),!o&&!l&&i.path([[v,_],[v+8,_+10],[v-8,_+5]],"#b2dbff")}d.push([99,87]),i.path(d,(o?["#fb9134","#d3551e","#903232"]:l?["#b34523","#963029","#6d1821"]:["#4e6ba0","#2a427b","#1f2f6d"])[g])}if(r){for(let g=0;g<4;g++)i.at(-7+6*Kt(e+g+h),g*9-13,0,()=>{i.curve("M-100 7Q-52 70 1 40C82 12 46 -63 14 -26C27 -82 103 -57 96 6L100 93H-99Z",g===0?"#d9fff8":g===1?"#48fbe1":g===2?"#0abda4":"#027790","#abfff7",1)});for(let g=0;g<21;g++){const d=Kt(g*7.71+h)*72,u=74-(g*61+e*9)%148;i.oval(d,u,1+g%4,1+g%4,"#a5fffc1c",0,"#99ffffb0",.68)}}if(a)for(let g=0;g<4;g++){const d=(g-1.5)*39+Kt(e+g+h)*5,u=36+g%2*16+2*Ae(e+g);i.oval(d,u+5,30,11,"#043432",-.12),i.oval(d,u,30,10,"#9fc83c",-.12,"#e1f480",1),i.line([d,u],[d+26,u-4],1.5,"#519948")}if(l)for(let g=0;g<45;g++){const d=-88+4*g+Kt(h)*8,u=48-22*Ae(g*2.67)-.21*Math.abs(d),v=4*Kt(e*1.77+d*.051);i.line([d,90],[d+v,u],1,"#f2a434");for(let _=0;_<5;_++)i.oval(d+v+(_%2?1:-1),u+_*2,1.1,3,g%2?"#ffc762":"#ec7422",_%2?.54:-.54)}if(!r&&!o&&!a&&!l&&(i.curve("M-93 21 Q-72 37 -18 28 T94 33 V90 H-93Z","#79bde1"),i.curve("M-93 44 Q-50 26 4 38 T94 21 V90 H-93Z","#c5e8ff")),o)for(let g=0;g<3;g++)i.oval(0,17+g*11,79-g*6,14,"",-.2+.11*Kt(e*1.5+g+h),"#ffce66",1.1);const m=l?10*Kt(e*.88):a?16*Kt(e*1.23-.14):7*Kt(.93*e),x=a?-26*Math.pow(Math.max(0,Kt(e*2.46)),1.36):r?7*Kt(e*1.7):l?4*Ae(e*.88):1.7*Ae(e*(o?8:5));if(s.save(),s.translate(m+Kt(n)*6,x+(a?7:0)),s.scale((l?.83+.075*Ae(.88*e):.93)*(.9+.1*Ae(n)),l?.87+.075*Ae(.88*e):.93),s.rotate(.06*Kt(n)+(r?-.29+.08*Kt(e):0)),s.shadowColor=c,s.shadowBlur=s.canvas.width*.029,i.glow(0,-2,59,c+"a4"),s.shadowBlur=0,r?n3(i,e):a?i3(i,e):s3(i,t,e,n),s.restore(),r||o)for(let g=0;g<3;g++){const d=54+Kt(e*1.56+h+g)*6+g*5;i.curve("M-91 "+d+" Q-38 "+(d+24)+" 0 "+d+" T94 "+(d-21),"",g===0?c:"#ffffc199",1.6)}for(let g=0;g<46;g++){const d=Kt(g*17.31+h)*73+4*Ae(e*.87+g),u=((g*57.13+e*(l?19:a?6:11))%166-83)*(t===29?1:-1),v=.67+g%5*.32+.57*Kt(e*2+g*5);g%5===0?i.spark(d,u,v*2,c):i.dot([d,u],v,g%2?c:"#fff9dc")}s.restore()}function Vc(i,t,e,n){i.dot([t,e],n,"#ffe380"),i.dot([t+.3,e+.1],n*.76,"#151731"),i.dot([t+n*.28,e-n*.31],n*.29,"#fff")}function n3(i,t){const e="#76ffcc",n=Kt(t*2.38),s=(r,o,a,l)=>i.at(r,o,a,()=>{i.c.scale(l,l),i.curve("M0 -8 Q18 -15 37 7 Q46 20 40 29 Q13 13 0 9Z","#179e92",e,1.8);for(let c=0;c<6;c++)i.oval(6+c*6,-4+c*3,3,2,"#073c58",.6)});s(14,-9,-1.6+n*.42,.88),s(-25,-4,2.76-n*.34,.61),i.line([20,0],[51,-9+2*n],17,e),i.oval(49,-10+2*n,16,12,"#38d7b0",-.1,e,2),i.oval(52,-6+2*n,11,5,"#96ffce",-.09),Vc(i,54,-13+2*n,4.2),i.oval(-6,1,41,24,i.light(-17,-14,52,"#82ffb4","#12bf8a","#074f60"),0,"#afffe4",2);for(let r=-1;r<=1;r++)for(let o=-2;o<3;o++){const a=o*15+(r?7:0)-6,l=r*13;Math.hypot((a+6)/35,l/21)>.95||(i.path(Array.from({length:6},(c,h)=>[a+8.58*Kt(h*gn/6),l+8*Ae(h*gn/6)]),r?"#117974":"#0b5664","#8affce",1.5),i.oval(a-1,l-2,4,2,"#45d492",-.36))}s(-28,12,1.92-n*.27,.66),s(19,12,.5+n*.48,1.06)}function i3(i,t){const e=Math.max(0,Kt(t*2.46)),n="#aff63e",s="#30bc57";for(const r of[-1,1]){const o=[r*35,1+13*e],a=[r*(30+12*e),30+12*e];i.line([r*15,16],o,17,s),i.line(o,a,8,n);for(let l=-1;l<=1;l++){const c=[a[0]+9*l,a[1]+(l?4:9)];i.line(a,c,2.6,"#ffa538"),i.dot(c,3,"#ffaf3b")}}i.oval(0,2,28,24,s,0,n,2),i.oval(0,11,20,16,"#e9ffb6"),i.oval(0,-16,35,22,i.grad(0,-38,0,8,n,s,"#08764a"),0,"#d4ff87",1.6);for(const r of[-1,1]){const o=r*21;i.dot([o,-33],14,n),Vc(i,o,-34,11.5),i.dot([o,-11],3,"#ffc639");const a=[r*11,28-e*18];i.line([r*22,3],a,7,n);for(let l=-1;l<=1;l++)i.dot([a[0]+l*4.8,a[1]+3],2.9,"#ff9c29")}i.curve("M-14 -9 Q0 0 14 -9","","#103e32",2.1)}function s3(i,t,e,n){const s=t===26,r=t===28,o=t===29,a=e*(s?6.14:r?4.4:2.72),l=s?"#ffefac":r?"#ffe67c":"#f5fdff",c=s?"#ff9b11":r?"#fa5015":"#b6e3ff",h=s?"#9a260d":r?"#95112d":"#2b5186",f=o?"#1a2d58":"#521934",p=(s?-12:r?-29:-5)+2*Kt(a*2),m=s?34:r?29:39,x=[];for(let d=0;d<=18;d++){const u=d/18;x.push([-24-(r?18:o?55:48)*u+(o?24:5)*u*u*u,-2+(o?19:6)*Kt(u*4)-u*(s?18:r?22:4)+u*6*Kt(a*.72+u*3)])}for(let d=1;d<x.length;d++){const u=(s?5+18*Kt(d*.17):o?9:6)*(1-.29*d/18);i.line(x[d-1],x[d],u,s&&d>13?l:o&&d%3===0?h:c)}i.oval(0,r?43:33,44,4,"#280e2644");function g(d,u){const v=a+(d<0?Math.PI:0)+(u>0?Math.PI:0),_=u*21+d*3*Kt(n),M=r?42:32,b=[_+(s?18:12)*Ae(v),M-(s?13:9)*Math.max(0,Kt(v))],w=[_+6*Ae(v)-u*5,16+3*Kt(v)],C=d<0?h:c;i.oval(_,4,r?7:9,11,C,.2*Ae(v)),i.line([_,0],w,r?8:11,C),i.line(w,b,r?4.2:7,d<0?h:s?"#7c332b":l),i.oval(b[0]+1.6,b[1],r?3.9:6,2.6,o?l:f)}for(const d of[-1,1])g(-1,d);i.oval(0,0,34,o?14:16,i.grad(0,-17,0,18,l,c,c,h),0,l,1),i.oval(7,6,21,7,l,-.11),i.line([18,-1],[m,p],r?17:21,c),i.line([25,2],[m+2,p],7,l);for(const d of[-1,1])g(1,d);if(o)for(let d=0;d<19;d++){const u=-25+d%7*7.3+2.6*Kt(d*5.1),v=-9+Math.floor(d/7)*6.7+1.6*Ae(d*3.2);i.oval(u,v,2.3,1.82,"",d*.73,h,1.33)}if(i.at(m,p,.04*Ae(a),()=>{for(const d of[-1,1])if(o?i.oval(d*9,-10,6,6,l,0,h,1.6):i.path([[d*3,-7],[d*(r?19:15),r?-19:-36],[d*13,1]],c,l,1.4),s&&i.path([[d*6,-9],[d*13,-28],[d*11,-4]],"#8a3328"),r){const u=[d*6,-9],v=[d*14,-23],_=[d*10,-38];i.path([u,v,_],"","#ffcf37",3.5),i.path([[d*10,-16],[d*23,-25],[d*24,-32]],"",l,2.2),i.line([d*13,-26],[d*19,-37],2.2,l),i.line([d*13,-25],[d*5,-31],2,l),i.spark(..._,3)}if(i.oval(0,0,o?16:14,13,i.grad(0,-13,0,13,c,c,l),0,l,1.4),i.oval(9,5,12,6,l,-.1),s&&(i.path([[-16,0],[0,6],[22,2],[3,13]],l),i.path([[5,-5],[20,1],[13,3],[5,2]],c)),o)for(const d of[4,6,8])i.line([11,d],[24,d*1.54-3],.6,"#f2fcff");if(o)for(let d=-2;d<3;d++)i.dot([d*4,-8+d%2*2],1.61,h);Vc(i,5,-2,3.6),i.oval(19,3,3.7,2.6,f)}),r)for(let d=0;d<11;d++){const u=-29+d*4,v=-10+3*Ae(e*4+d);i.path([[u-3,v+5],[u-7,v-8-6*Kt(d*3+e*4)],[u+4,v+1]],d%2?l:"#ff8b11")}}function Eo(i,t,e=0,n=0,s=!0){const r=i.getContext("2d"),o=i.width,a=new t3(r),{shell:l,core:c}=se[t];r.setTransform(o/200,0,0,o/200,o*.5,o*.5),r.clearRect(-100,-100,200,200),r.lineCap="round",r.lineJoin="round",r.save(),r.beginPath(),r.arc(0,0,99.5,0,gn),r.clip(),a.oval(0,0,100,100,a.light(-12,26,130,c,l,l,"#0b1529")),a.oval(0,0,100,100,a.light(0,-16,122,"#0d0d290d","#06133526","#061527ac","#a9ffffb8"));const h="#fff6bd",f="#fffdea";r.save(),r.rotate(n);const p=(g,d,u,v,_)=>{a.at(0,g,d,()=>{r.scale(1,u),a.curve("M-112 -7 Q-46 -70 13 -20 T116 7 Q45 76 -12 24 T-112 -7",a.grad(0,-39,0,43,_,v,f,v,_)),a.curve("M-104 -8 Q-49 -58 7 -11 T108 6","",f+"92",1.7)})},m=(g,d,u,v=0)=>{const _=Array.from({length:201},(M,b)=>{const w=b*.46,C=b*g*gn/200+v;return[w*Ae(C),w*Kt(C)*.8]});a.path(_,"",d,u)},x=(g,d,u,v)=>a.path(Array.from({length:2*g},(_,M)=>{const b=M*ps/g,w=M%2?u:d;return[Kt(b)*w,Ae(b)*w]}),v);if(t===0&&(p(0,-1.28,.79,c,"#064632"),p(0,-.88,.37,"#80d92b","#296118")),t===1){for(let g=0;g<10;g++)a.at(0,0,g*gn/10,()=>a.curve("M0 7L-17 58Q0 68 17 58Z","#ffe944","#fff59c",1.6));a.oval(0,0,68,68,"",0,"#fff6af",6),a.glow(0,0,54,h)}if(t===2&&(m(1.26,f,11),m(1.26,"#46ccff",6,ps),p(-4,.59,.46,"#e0fbff","#128ade")),t===3&&(a.oval(0,1,48,60,a.light(-24,-27,90,"#ffc490","#ff1937","#6c0c29"),.58,"#ff8675",2),a.oval(-19,-28,14,6,"#ffc2b6",-.56)),t===4){a.oval(0,0,88,88,"#d2ffff53");for(let g=0;g<112;g++)a.dot([83*Kt(g*4.6)*Ae(g),81*Ae(g*4.6)],.8+g%4*.43,"#efffffa8");p(13,-.32,.55,"#c5f6eb","#45b7af")}if(t===5&&a.at(1,-6,.52,()=>{for(let g=0;g<19;g++)for(const d of[-1,1])a.curve("M0 "+(94-g*5)+" q"+d*64+" -36 "+d*49+" -78","",g%3?"#1ed6ad":c,1.8);a.oval(0,-18,33,46,"#d0ac26",0,c,2),a.oval(0,-23,26,33,"#23e7ca"),a.oval(0,-27,18,23,"#0c2864"),a.line([0,19],[0,99],3,c)}),t===6)for(let g=-1;g<2;g++)p(g*32,-.56,.37,g?"#e3b181":c,"#a13318");if(t===7)for(let g=0;g<2;g++)a.at(0,0,ps*g,()=>{a.curve("M-60 92 Q-67 -8 0 4 C65 22 60 -92 7 -67 Q-17 -52 7 -32","",c,4.4);for(let d=0;d<8;d++)a.oval(-47+d*12,18+Ae(d*.85)*15,15,6,d%2?"#69c942":"#dcfc55",-d*.71)});if(t===8)for(let g=-3;g<=3;g++)for(let d=-3;d<=3;d++){const u=30*g,v=(2*d+g%2)*17.32;Math.hypot(u,v)>86||a.path(Array.from({length:6},(_,M)=>[u+19*Ae(M*gn/6),v+19*Kt(M*gn/6)]),g===0&&d===0?c:"#c477126e",h,2.2)}if(t===9)for(let g=-2;g<=2;g++)a.at(0,75,g*.35,()=>{const d=144-Math.abs(g)*22;a.curve("M0 2 Q16 -63 0 -"+d,"",c,8);for(let u=0;u<6;u++){const v=u%2?1:-1;a.path([[5,-24-u*14],[v*14,-39-u*14],[v*17,-59-u*14]],"",u%2?"#ffcb9c":"#fc5279",6)}});if(t===10)for(let g=0;g<4;g++)a.at(0,g*17-17,0,()=>{a.curve("M-98 -23 Q-5 50 23 -16 C45 -56 0 -76 -22 -44 C-9 -91 68 -88 101 -13 L100 79 L-100 72Z",["#79f7eb","#16ccb9","#0478a6","#044978"][g],g%2?c:f,3)});if(t===11)for(let g=-5;g<=5;g++)a.at(0,16*g,-.21,()=>a.curve("M-119 9 Q-40 -25 2 -3 T120 -12","",g%2?c:"#a73c50",g%2?10:6));if(t===12){for(let g=0;g<4;g++)a.oval(0,0,79,34,"",g*.8,"#70ec96",2.2);a.oval(0,0,44,44,a.light(-15,-19,71,"#fff","#fafbd7","#c1d6ce","#ad65a2","#fff"))}if(t===13)for(let g=-1;g<2;g++)a.at(0,63,g*.49,()=>{a.line([0,0],[0,-118],3,c);for(let d=0;d<6;d++)for(const u of[-1,1])a.oval(u*7,-49-d*12,5,11,d%2?c:h,-u*.55)});if(t===14)for(let g=-1;g<2;g++)a.at(0,56,g*.66,()=>{a.path([[0,-133],[21,-96],[17,-7],[0,7],[-18,-1],[-21,-96]],"#a9e6ff",f,1.75),a.path([[0,-130],[18,-95],[15,-7],[0,-26]],"#488ccb"),a.path([[0,-133],[-19,-96],[0,-81],[19,-95]],f)});if(t===15)for(let g=0;g<6;g++)a.at(0,0,g*gn/6,()=>{const d=[[0,0],[8,31],[-13,29],[6,66],[1,64],[16,96]];a.path(d,"","#ad5dff",11),a.path(d,"","#eebcff",5),a.path(d,"",f,2.3),a.glow(0,0,28,"#defeff")});if(t===16){a.oval(0,0,47,47,a.light(0,0,47,h,"#ffc610","#ff520a","#b6190c"));for(let g=0;g<11;g++)a.at(0,0,g*gn/11,()=>a.curve("M0 42Q-23 63 -14 87Q-21 64 6 42Z",g%2?c:"#ff4923"))}if(t===17){for(let g=0;g<4;g++)m(.84,["#27caee","#116bc1","#599dff","#273aab"][g],9,g*ps/2);a.oval(0,0,24,24,"#040e34")}if(t===18)for(let g=0;g<5;g++)p(g*21-43,.28,.33,["#bbfffa","#a3ffb3","#fff4bc","#ffa5cc","#bebcff"][g],"#6c52bd");if(t===19&&(x(18,91,34,"#ffa51b"),x(8,75,26,h),x(5,49,23,c),a.glow(0,0,28,"#ffffff")),t===20){for(let g=0;g<3;g++)m(1.23,["#ff3a0a",c,h][g],[20,11,3][g],e*.31+.15*g);for(let g=0;g<8;g++)a.at(0,0,g*gn/8+e*.31,()=>a.curve("M0 37 Q-47 24 -56 54 Q-29 35 0 64Z",g%2?"#ff6e18":"#ffb828"));a.glow(0,0,31,"#fff4aa")}if(t===21){for(let g=0;g<2;g++)for(let d=-4;d<=4;d++)a.at(0,30-g*2,d*(.41-g*.076),()=>{a.c.scale(1,1-g*.32),a.curve("M0 0 Q-39 -32 0 -87 Q38 -38 0 0Z",a.grad(0,-87,0,0,g?"#fdf1ffbf":"#db84ff88","#8412e29e","#2b0c55c9"),g?"#fac2ff":"#d271fb",1.8)});a.glow(0,17,30,"#ffecdb"),a.spark(0,15,11)}if(t===22){for(const g of[47,66,73])a.oval(0,0,g,g,"",0,c,g===66?4:1.6);for(let g=0;g<32;g++)a.at(0,0,g*gn/32,()=>a.line([0,66],[0,g%4?58:47],2,c));a.at(0,0,-.59+e*.13,()=>{x(8,62,15,c),x(4,60,11,h)}),a.oval(0,0,19,19,a.light(-6,-10,29,"#e1fcff","#2697ff","#140d6c"),0,c,3)}if(t===23&&(a.oval(0,0,93,93,"#100b24"),a.glow(0,0,92,c),x(22,79,48,c),a.oval(0,0,58,58,"#0a0923",0,h,4),a.glow(37,-46,27,"#fffbb1"),a.spark(37,-46,13)),t===24){for(let g=0;g<10;g++)a.at(0,0,g*gn/10+e*.063,()=>{a.curve("M0 13 C-38 45 0 51 0 80 C0 51 38 45 0 13Z","#067659",c,2.4),a.oval(0,40,6,12,"#30d78d",0,h,1.6),a.dot([0,76],3.3,c),a.curve("M-17 24 Q-44 65 0 71","",c,1.8)});x(10,31,19,c),a.oval(0,0,15,15,a.light(-6,-6,23,"#e2ffe3","#28db7c","#003b35"),0,h,2)}if(t>=25&&e3(a,t,e,n),r.restore(),t>=20){a.oval(0,0,96,96,a.light(0,0,97,c+"00",c+"00",c+"08",c+"12",c+"ac"));for(let g=0;g<19;g++){const d=54+g%5*8,u=g*2.4+e*.115;a.spark(d*Ae(u),d*Kt(u),.98+(1+Ae(e*2+g))*(1.68+g%3*.65))}}s&&(a.oval(0,0,99,99,a.light(0,0,99,"#02062b00","#06082700","#010d2600","#04082538","#01052398","#a4feff61")),a.oval(-8,-42,76,43,a.grad(0,-86,0,4,"#f1fdff69","#d4f8ff21","#ffffff00"),-.33),a.oval(-37,-60,25,9,"#fffffff5",-.59),a.oval(-63,-31,6,5,"#fdfdffde",-.68),a.oval(55,51,16,3,"#fffee6d4",-.67),a.curve("M-83 20 Q-69 83 3 86","","#ffffff63",4),a.curve("M-87 -25 Q-51 -115 42 -77","","#ffffffb3",1.6),a.oval(0,0,98,98,"",0,"#edfdffc7",1.5)),r.restore()}function r3(i,t=194,e=!0){const n=document.createElement("canvas");return n.width=n.height=t,Eo(n,i,0,0,e),n}const a3={settings:'<path d="M3 6h4m5 0h9M3 17h10m5 0h3"/><circle cx="9" cy="6" r="2.7"/><circle cx="15" cy="17" r="2.7"/>',touch:'<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 17h2m-9-9a9 9 0 0 0 0 8m16-8a9 9 0 0 1 0 8"/>',shop:'<path d="M4 10v11h16V10M2 10l2-7h16l2 7c0 4-5 4-5 0 0 4-5 4-5 0 0 4-5 4-5 0 0 4-5 4-5 0M10 21v-6h5v6"/>',cup:'<path d="M6 4h12v5a6 6 0 1 1-12 0zM6 6H2c0 4 1 6 5 6m11-6h4c0 4-1 6-5 6m-5 3v5m-5 1h10"/>',days:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5"/>',next:'<path d="M9 4l8 8-8 8"/>',prev:'<path d="M15 4l-8 8 8 8"/>',replay:'<path d="M5 4v6h6M5 10a8 8 0 1 1 1 8"/><path d="M11 10l5 3-5 3Z"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',wind:'<path d="M3 8h11c4 0 3-6 0-5-1 0-1.7.6-2 1.4M2 12h17c4 0 3-5 0-4M5 16h9c3 0 3 5 0 5-1.4 0-2-.7-2.3-1.7"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',silent:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',pause:'<rect x="5" y="4" width="5" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4" width="5" height="16" rx="1" fill="currentColor" stroke="none"/>',two:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-9 14-9 14 0M16 5a3.5 3.5 0 0 1 0 7m2 3q4 1 4 5"/>',solo:'<circle cx="14.5" cy="14.5" r="6.5"/><path d="M11.5 14q.5-2.5 3-3M3 11h3M4 6h6M9 2h7"/>',trick:'<path d="m12 2 3 6.4 7 1-5 5 .9 7L12 18l-6.3 3.4 1.3-7-5-5 7-1z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.82c-.8.3-1 1-1 2M12 17v.2"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',award:'<circle cx="12" cy="9" r="6.7"/><path d="m8 14-2 8 6-3 6 3-2-8M12 6v6M9 9h6"/>',aim:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/>',bag:'<path d="M6 8h12l3 7q2 7-9 7T3 15zM8 8 6 2l6 2 6-2-2 6"/>',check:'<path d="m4 12 5 5L20 6"/>',rotate:'<rect x="4" y="8" width="16" height="9" rx="2"/><path d="M4 4h8m0 16h8"/>'};function Qe(i){return'<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+a3[i]+"</svg>"}const Rr=(i,t,e)=>`<g transform="translate(${i} ${t}) scale(${e})"><path d="M-5 2Q-14 24-11 54h-6Q-16 23-8 2" fill="#794328"/><path d="M-6 4Q-32 4-28 19Q-22 6-6 8Q-18 16-14 28Q-10 12-3 8Q11 15 12 24Q17 11 3 4Q21 1 27 11Q24-6 3 0Q11-13 22-10Q13-17 0-10L-5-2Q-15-17-30-5Q-11-11-6 4" fill="#155a44"/><path d="M-6 3Q-20-10-33 9L-7 5Q1-9 23-5Q10-15-6 3" fill="#70aa32"/></g>`,za=(i,t,e)=>`<path transform="translate(${i} ${t}) scale(${e})" d="M0-41L-9-20H-5L-12-11H-7L-15 0H14L7-11H11L5-20H9Z" fill="#1c5551"/>`,o3=['<path fill="#d0643e" d="M0 12H41V54H0z"/><path fill="#16958d" d="M42 23H105V56H42z"/><path fill="#eeac3d" d="M104 8H160V56H104z"/><path fill="#442d3c" d="M7 19h21v15H7zM51 31h15v23H51zM111 18h20v16h-20zM136 23h13v12h-13z"/><path stroke="#fff3b3" stroke-width="6" d="M0 37h46m0-11h58m0 13h56"/><path stroke="#cb4041" stroke-width="7" stroke-dasharray="6 5" d="M0 38h44m60 2h56"/><path fill="#172c37" d="M78 42L90 32H115L124 58H72z"/><path fill="#ffb817" d="M79 43H123V54H74z"/><circle cx="83" cy="57" r="5"/><circle cx="114" cy="57" r="5"/>','<path fill="#117fa5" d="M0 30H160V65H0z"/><path fill="#25d4ce" d="M0 38H160V52L0 62z"/><path stroke="#fff8da" stroke-width="2" d="M0 62l160-10M5 43h19m52-5h22m35 7h25"/><path fill="#163e60" d="M64 42Q91 50 122 40L115 51H70Z"/><path d="M64 42Q91 50 122 40" fill="none" stroke="#ec4824" stroke-width="4"/><path stroke="#704031" stroke-width="2" d="M88 46V21"/><path fill="#fe4631" d="M89 20L104 25L89 29Z"/>'+Rr(41,13,1.06)+Rr(143,9,.88),'<path d="M0 36H160V60H0zM17 19H52V59H17zM108 19H143V59H108z" fill="#d9633c"/><path fill="#ffd481" d="M12 18h46v5H12zm90 0h46v5h-46zM0 33h160v4H0z"/><path fill="#ac4339" d="M17 18Q19 0 35 3Q51 3 52 18M108 18Q110 1 126 3Q142 3 143 18"/>'+[3,29,55,81,107,133].map(i=>`<path transform="translate(${i} 37)" d="M1 22V8Q2 1 7 4L11 0L15 4Q21 1 21 8V22" stroke="#ffcf71" stroke-width="2.7" fill="#6e2d32"/>`).join("")+'<ellipse cx="48" cy="57" rx="8" ry="9" fill="#d43a1e"/><ellipse cx="46" cy="49" rx="6" ry="2" fill="#642c24"/>','<path fill="#429871" d="M0 23L160 35V55H0z"/><path fill="#3bb695" d="M0 43H160V55H0z"/><path fill="#fff3c8" d="M73 23h63v26H73z"/><path d="M61 32L88 11H123L147 32Z" fill="#d63d22"/><path d="M61 32H147M81 45h8m9 0h11m9 0h10" stroke="#63342a" stroke-width="6"/> '+Rr(28,16,.85)+Rr(143,9,.8)+Rr(53,10,.74)+'<path fill="#4d2a24" d="M5 46Q33 51 59 44L52 51H10Z"/>','<path fill="#829839" d="M0 41L63 25L160 37V59H0z"/><path fill="#faae22" d="M0 38L160 34V55L0 60Z"/><path fill="#cc5830" d="M0 21h54v33H0z"/><path stroke="#fff2b3" stroke-width="5" d="M0 20H56"/><path stroke="#194748" stroke-width="16" d="M17 30v24m22 0V30"/><path stroke="#fce271" stroke-width="8" stroke-dasharray="3 4" d="M56 39L160 35"/><path stroke="#7a3f30" stroke-width="4" d="M74 50v16m57 0V46m-60 10h63"/><path stroke="#d82c4a" stroke-width="8" d="M73 52h59"/><path stroke="#fff499" stroke-width="8" stroke-dasharray="4" d="M73 52H132"/>','<path fill="#91b5d7" d="M0 23L28 6L84 29L112 1L160 31V63H0Z"/><path fill="#fff" d="M9 18L28 6L50 15L32 13L26 16L20 13ZM87 20L112 1L135 15L116 11L109 17L105 13Z"/><path fill="#457a95" d="M0 17L80 42L160 20V57H0Z"/>'+za(15,54,1.18)+za(86,53,.7)+za(136,50,1.09)+za(150,53,1.26)+'<path fill="#944930" d="M29 34H75V55H29Z"/><path fill="#2f4356" d="M19 36L36 19H68L84 36Z"/><path stroke="#ffcc63" stroke-width="7" stroke-dasharray="7 5" d="M37 45H69"/>'];function aa(i){const t=je[i];return`<svg viewBox="0 0 160 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="160" height="70" fill="${t.sky}"/><circle cx="76" cy="19" r="12" fill="#fff6bf"/><path fill="${t.earth[1]}" d="M0 42H160V70H0z"/>${o3[i]}</svg>`}function l3(i){const t=i.secured[0].length,e=i.opening?0:i.qualifying?1:Math.min(4,2+t);let n=["Opening toss","Qualifying","First claim","Bonus shot","Final strike"][e],s=["Pull down and a little left. Release toward the far pit.","Pull down until you see Pot. Hits cannot score yet.","Aim at the rival. Release on Strike to take one from their bank.","Shoot from your new spot. Hit again to empty their bank.","Their bank is empty. Hit the striker once more to win."][e];return i.resetting?(n=i.ai?"Rival returns before your bonus":"Pit return",s="Toss from the line. Your rival keeps the bonus shot."):i.bitta?s="Too close? Use Bitta once to slide back a span, or flick.":i.ai?(s="",n=i.opening?"Deepest pot starts. Last toss wins a tie.":i.qualifying?"No captures until someone sinks.":"A miss passes the turn."):i.hunting&&!i.bonus&&t===1&&(n="Second claim",s="Hit again to empty their bank. A miss passes the turn."),{stage:e,title:n,tip:s}}const dt=i=>document.getElementById(i),kt=(i,t,e="",n="")=>`<button data-do="${i}" class="${n}">${e?Qe(e):""}${t}</button>`,An=(i,t,e)=>`<button class="round" data-do="${i}" aria-label="${t}" title="${t}">${Qe(e)}</button>`,c3=An("home","Back to menu","close"),h3=`
<div id="menu"></div>
<section id="hud" hidden>
  <header id="score"></header>
  <div id="goal" role="status"></div>
  <button id="leaveLesson" class="light" data-do="skipLesson" hidden>Skip lesson</button>
  <div id="message" aria-live="polite"></div>
  <div id="aim">
    <div id="loft" class="widget"><strong>Loft</strong><input id="arc" type="range" min="0" max="100" value="25" aria-label="Opening toss loft"><span id="arcVal">25%</span></div>
    <div id="english" class="widget">
      <span id="spinLabel">Spin</span>
      <button id="spin" aria-label="Strike point. Drag up for topspin, down for backspin, left or right for side spin."><i id="dot"></i></button>
    </div>
    <button id="bitta" class="gold" data-do="bitta" hidden>${Qe("prev")}<span>Bitta<small>Slide back</small></span></button>
    <div id="tip"></div>
    <span id="keyPower" class="assist" role="status"></span><div id="power" hidden><div><b id="strength"></b><span id="landing"></span></div><div id="gauge"><i id="fill"></i></div></div>
    <div id="elastic" hidden></div>
  </div>
  <div id="transfer" aria-hidden="true"></div>
  <div id="pause">${An("pause","Pause game","pause")}</div>
</section>
<div id="modal" hidden></div>
<div id="watch" hidden><b>Winning shot</b>${kt("skip","Skip","next","light")}</div><div id="sound"></div>`;function Gc(i){const t=dt("sound").contains(document.activeElement);dt("sound").innerHTML=An("sound",i?"Turn sound on":"Mute sound",i?"silent":"sound"),t&&dt("sound").querySelector("button")?.focus({preventScroll:!0})}const xf='<svg class="flare" viewBox="0 0 64 24" fill="currentColor" aria-hidden="true"><path d="M0 13 40 9l-5 5zM13 4l29 1-4 2zM18 20l18-4 3 2zM51 0q1 9 12 12-11 2-12 12-1-10-11-12Q50 9 51 0"/></svg>';let Wc=!0;function f3(i){Wc=i,document.documentElement.classList.toggle("still",!i)}function u3(i,t,e,n,s="",r=8,o=17){const a=(h,f,p)=>`<label class="mix-row">
    <span>${f}</span><input type="range" min="0" max="100" step="1" value="${p}" data-mix="${h}" aria-label="${f} volume" aria-valuetext="${p}%">
    <span id="${h}Value" aria-hidden="true">${p}%</span></label>`,l=(h,f,p,m,x)=>`<button class="choice" data-do="${h}" role="switch" aria-checked="${m}">${Qe(p)}<span><b>${f}</b><small>${x}</small></span><em>${m?"On":"Off"}</em></button>`,c=n?"pauseMenu":"home";Rn(Ge("On this device","Settings")+'<div class="preferences"><div class="mix">'+l("sound","All sound",i?"silent":"sound",!i,i?"Muted · levels saved":"Music and sound effects")+a("music","Music",r)+a("sfx","Effects",o)+"</div>"+l("motion","Reduced motion","wind",!Wc,"Still scenery and fewer effects")+(t?l("touch","Haptics","touch",e,"Short taps for your key shots"):"")+"</div>"+kt(c,"Done","check","gold wide"),An(c,"Close settings","close")),s&&dt("modal").querySelector('[data-do="'+s+'"]')?.focus({preventScroll:!0})}function d3(i,t=0,e=!1,n=!1){const s=n?kt("friends","Friends","two","mint start"):`<button type="button" class="start friends-soon" disabled aria-disabled="true" aria-label="Friends online, coming soon">
      <span>${Qe("two")}Friends</span><strong>COMING SOON</strong>
    </button>`;dt("leaveLesson").hidden=!0,dt("menu").inert=!1,dt("hud").hidden=!0,dt("menu").hidden=!1,dt("modal").hidden=!0,dt("watch").hidden=!0,dt("menu").innerHTML=`<div class="home-wrap">
    <div class="wordmark"><h1>GADDHA</h1><div class="sub">${xf}GOTYA${xf}</div></div>
    <p class="tag">One striker. Two in the bank.</p>
    <div class="nav"><div class="row opening-row">${kt("solo","Play","solo","gold start")}${s}</div>
      <div class="row">${kt("cup","Street Cup","cup","mint")}${kt("hunts","Marble Hunt","aim","cream")}</div>
      <div class="row">${kt("trials","Challenges","trick","cream")}${kt("bag","Collection","bag","cream")}</div>
      <div class="row">${kt("shop","Store","shop","cream")}${kt("awards","Achievements","award","cream")}</div>
      <div class="options">${kt("learn",e?"Learn to play":"How to play","help","light"+(e?" suggested":""))}${kt("settings","Settings","settings","light")}</div>
    </div>
  </div>
  <div class="collection">
    <button data-do="arenas" class="location glass" aria-label="Choose arena, ${je[i].name}"><span class="mini">${aa(i)}</span><span><small>India map</small>${je[i].name}</span>${Qe("next")}</button>
    <button data-do="shop" class="glass bag purse" aria-label="Store · ${t} gold"><i></i>${t}</button>
  </div>`}function p3(i){dt("modal").hidden=!0,dt("menu").inert=!1,dt("menu").innerHTML=`<div class="tour">
    ${kt("arenas","All arenas","prev","light")}
    <div class="tour-title">${An("prev","Previous arena","prev")}<span><small>${je[i].place} · ${i+1} / 6</small>${je[i].name}</span>${An("next","Next arena","next")}</div>
    ${kt("use","Use arena","check","gold")}
  </div>`}function Rn(i,t=c3){dt("modal").scrollTop=0,dt("modal").hidden=!1,dt("menu").inert=!0,dt("hud").inert=!0;const e=dt("modal").contains(document.activeElement)?document.activeElement?.dataset.do:"";dt("modal").innerHTML=`<div class="card" role="dialog" aria-modal="true" tabindex="-1">${t}${i}</div>`;const n=dt("modal").firstElementChild;n.setAttribute("aria-label",n.querySelector("h2")?.textContent||"Gaddha"),(e&&Array.from(n.querySelectorAll("button[data-do]")).find(r=>r.dataset.do===e)||n).focus({preventScroll:!0})}const Ge=(i,t)=>`<div class="eyebrow">${i}</div><h2>${t}</h2>`;function Mf(i,t,e){return`<div class="switch">${t.map((n,s)=>`<button data-do="${i}${s}" aria-pressed="${s===e}">${n}</button>`).join("")}</div>`}function Oe(i,t=104){return`<canvas class="orb" data-id="${i}" width="${t}" height="${t}" style="--halo:${i>=20?se[i].core:"transparent"}" aria-hidden="true"></canvas>`}function Ci(){document.querySelectorAll("canvas.orb[data-id]").forEach(i=>{Eo(i,Number(i.dataset.id)),i.removeAttribute("data-id")})}const Fu=i=>`<span class="stars" aria-label="${i} out of 3 stars">${[1,2,3].map(t=>`<i class="${t<=i?"bright":""}">${Qe("trick")}</i>`).join("")}</span>`,Ou=(i,t=!1)=>`<div class="roles">${i.map((e,n)=>{const s=n?"Bank "+n:"Striker",r=se[e].name;return`<button data-do="${t?"guest":"lead"}${n}" aria-pressed="${!n}" aria-label="${s} · ${r}">${Oe(e)}<span><small>${s}</small>${r}</span></button>`}).join("")}</div>`,$c=["Full guide","Short guide","No guide"];function cl(i,t,e,n=!1){Rn(Ge("Striker Hunt · "+je[e.arena].name,"Choose your striker")+`
    ${Ou(e.lineup)}
    <div class="chooser"><span>Tap a bank marble to swap.</span>${kt("bag","Collection","bag","light")}</div>
    <h3>Rival style</h3>${Mf("style",bc,t)}
    <h3>Difficulty · ${$c[i]} · ${Za[i]} gold</h3>${Mf("level",xo,i)}
    <div class="row startrow">${kt("play","Play solo","solo","gold")}${kt("guestSetup","Two players","two")}</div>
    <small class="explain">Easy keeps the full guide. Medium shows five short dots. Hard and two players have no guide.</small>
    ${n?kt("learn","Try a guided match","help","light invitation"):""}`),Ci()}function yf(i){Rn(Ge("Pass and play · Guest set","P2 striker")+`
    ${Ou(i,!0)}<p>Tap to swap your striker. Toss once each. If both miss, the closest tries first. One pot opens Hunt for both. No guide.</p>
    ${kt("local","Start local match","two","gold wide")}
    <small class="explain">Match prizes only. No inventory changes or gold earned.</small>`,An("solo","Back","close")),Ci()}function m3(i){Rn(Ge("Three rivals","Street Cup")+`<div class="cup-list">${na.map((t,e)=>`<div class="${i.stage===e?"current":""}"><span class="mini">${aa(t.arena)}</span><span><b>${t.name} · ${je[t.arena].name}</b><small>${bc[t.style]} · ${xo[t.level]} · ${$c[t.level]} · ${se[Hi[e]].name}</small></span>${e<i.stage?Qe("check"):i.stage===e?Qe("next"):Qe("lock")}</div>`).join("")}</div>
   <p>${i.stage===3?"Cup won! Play again from Goa.":"Win three duels. Retry a loss at that stop. Win a match from an empty bank against a full bank, then take the Cup for The Harvest Flame."}</p>
   ${kt("cupStart",i.stage===3?"New Cup":i.stage?"Continue · "+(i.stage+1)+"/3":"Start Cup","cup","gold wide")}`)}function g3(i){const t=Jf();Rn(Ge(t.day+" · UTC","Daily shot")+`<div class="daily-card">${aa(t.arena)}<b>${je[t.arena].name}</b></div>
     <p><b>${li[t.index].title}</b> · ${li[t.index].task}</p>
     <p>Three flicks per try. New shot at midnight UTC.</p>
     <small class="next-toss">Personal best · ${i.day===t.day&&i.best?i.best+" flick"+(i.best===1?"":"s"):"No clear yet"}</small>
     ${kt("day"+t.day,"Play daily","days","gold wide")}`)}function v3(i){Rn(Ge("Three-star mastery","Challenges")+`<p>Earn three stars in one flick, two in two, or one in three.</p><div class="list">${li.map((t,e)=>kt("trial"+e,`<span>${t.title}<small>${t.task} · ${se[Hi[3+e]].name}</small></span>${Fu(i[e])}`,"","cream task")).join("")}${kt("daily","Daily shot","days","mint")}</div>`)}function _3(i){Rn(Ge("Guided match · No clock","How to play")+`
    <div class="lesson-kit"><span>${Oe(i[0])}<b>1 striker</b></span><i>+</i><span>${Oe(i[1])}${Oe(i[2])}<b>2 in the bank</b></span></div>
    <div class="lesson-rules">
      <p>${Qe("solo")}<span><b>Pull back, then release.</b> Pull farther for power. Loft lifts your toss. Move the spin dot down to slow a full pull.</span></p>
      <p>${Qe("aim")}<span><b>Toss once each.</b> Deepest pot hunts first. Exact tie? Last tied thrower wins. No repeat toss.</span></p>
      <p>${Qe("two")}<span><b>Both missed?</b> Closest tries first. Take turns aiming for the pit. The first to sink hunts first and opens Hunt for both.</span></p>
    </div>
    <p class="quick-rule"><b>Hunt</b> · Hit to take one and shoot again. Miss and pass the turn. Clear both bank marbles, then hit the striker to win.</p>
    ${kt("lesson","Start practice","solo","gold wide")}
    <small class="explain">Your collection and gold stay the same.</small>
    <details><summary>Hunt rules &amp; controls</summary><div class="rules">
      <p><b>Hunt</b><span>Keep both strikers where they stop. Take your bonus shot from that new spot. Your captured marbles are safe until the round ends.</span></p>
      <p><b>Reset</b><span>Knock their striker into the pit and they toss from the line before your bonus. That return scores nothing. An out returns to the nearest edge.</span></p>
      <p><b>Bitta</b><span>After a close hit you can slide your striker back one hand span, once, before the bonus.</span></p>
      <p><b>Keys</b><span>Left and right turn the hand. Up and down change power. Press Enter to flick or Escape to cancel. Tab to spin and use the arrows. Space centers spin.</span></p>
    </div></details>`),dt("modal").firstElementChild.classList.add("lesson-card"),Ci()}function Xc(i){Rn(Ge(i.hunt?"Marble Hunt":i.opponent?"Street Cup · "+(i.trial+1)+"/3":i.daily?"Daily shot":i.challenge?"Trick shot":"Striker Hunt","Paused")+`<p>${i.challenge?li[i.trial].task:i.resetting?"Return from the line. No claim on this toss. The attacker plays next.":i.qualifying?"Qualifying · Sink your striker to open Hunt for everyone and hunt first. Hits earn nothing. A miss passes the turn.":i.hunting?"Hunt is open for everyone. Hit to take one bank marble and shoot again. An empty bank makes the next hit decisive.":"Toss once each. A pot opens Hunt. Deepest starts. If both miss, closest tries to sink first. Exact ties favor the second thrower."}</p>
  <p>Slide the spin dot up for extra reach on a long shot. Pull back to lift the marble, then release to flick.</p>
  ${i.challenge?"":i.qualifying?"<p>Knocking their striker into the pit does not open Hunt. Keep playing from where the marbles stop.</p>":"<p>In Hunt, a potted opponent returns from the line before the bonus. Out of bounds returns to the edge. Bitta lets you slide back once after a close hit.</p>"}
  <div class="list">${kt("resume","Resume","","gold")} ${kt("restart",i.mode==="lesson"?"Restart lesson":"Restart")}<div class="options">${kt("home","Main menu","","light")}${kt("settings","Settings","settings","light")}</div></div>`,An("resume","Resume game","close"))}function x3(i,t,e){const n=i.winner===0||i.mode==="local",s=n||i.timed,r=i.hunt?kt(n?t.leg(i.hunt)<i.hunt.legs?"continueHunt":"hunts":"again",n?t.leg(i.hunt)<i.hunt.legs?"Next stage":"More hunts":"Retry stage","aim","gold"):i.mode==="cup"?kt("cupStart",n?i.trial===2?"New Cup":"Next rival":"Retry rival","cup","gold"):i.mode==="lesson"?kt("solo","Choose a rival","solo","gold"):i.mode==="trial"&&n&&i.trial<2?kt("trial"+(i.trial+1),"Next trick","trick","gold"):kt("again",i.challenge?"Retry":"Rematch","","gold"),o=i.mode==="lesson"?kt("lesson","Practice again"):i.mode==="trial"?kt("trials","Challenges"):i.mode==="cup"?kt("cup","Cup route"):i.mode==="daily"?kt("daily","Daily shot"):"";let a=i.result,l=i.mode==="lesson"?"Practice":i.challenge?li[i.trial].title:"Striker Hunt · "+i.turn+" turns",c=i.detail,h="";i.mode==="lesson"?(l="Practice · No gold or inventory changes",c=n?"You took two from the bank, then the striker. In a match you have 15 seconds per turn.":"Your rival took the final striker. Try again without a clock.",n||(a="Practice over")):i.hunt?(l="Marble Hunt · "+(i.leg+1)+" / "+i.hunt.legs,c=n?t.leg(i.hunt)===i.hunt.legs?"Hunt complete!":"Stage won. The next rival plays harder.":"Retry against "+i.hunt.name+"."):i.mode==="cup"?(l="Street Cup · "+(i.trial+1)+"/3",n&&t.stage===3?(a="Cup champion!",c="Mira, Kabir and Tara defeated. Cups won · "+t.cups):c=n?i.name(1)+" defeated. Next up, "+na[t.stage%3].name+".":"Retry against "+i.name(1)+". Your progress is safe."):i.timed?(c=i.mode==="solo"?n?"You claimed both bank marbles and the striker.":"Your rival claimed your last striker.":"Final striker captured!",h=(i.mode==="solo"?i.starter?"You toss first":"Rival tosses first":i.name(1-i.starter)+" tosses first")+" in the rematch."):i.challenge&&(i.daily&&(l="Daily · "+i.daily.day+" UTC"),n&&(c=4-i.stars+" flick"+(i.stars===3?"":"s")+(i.daily?" · Best today "+t.best:" · Best "+t.stars[i.trial]+"/3")));const f=i.challenge?"":M3(i);Rn(`${i.challenge?Fu(i.stars):'<div class="medal">'+Qe(i.mode==="cup"&&n?"cup":n?"award":"aim")+"</div>"}`+Ge(l,a)+`${f}<p>${c}${e?"<br><b>"+e+"</b>":""}</p>${h?'<small class="next-toss">'+h+"</small>":""}
    <div class="list">${r}
    <div class="row">${s?kt("watch","Replay","replay"):""}${i.mode==="trial"&&n&&i.trial<2?kt("again","Retry"):""}${o}</div>
    ${kt("home","Main menu","","light")}</div>`,""),dt("modal").firstElementChild.classList.add("results"),n&&Bu(),Ci()}function Bu(){if(!Wc)return;const i=dt("modal").firstElementChild;if(!i||i.querySelector(".festival"))return;const t=document.createElement("div");t.className="festival",t.setAttribute("aria-hidden","true"),t.innerHTML=Array.from({length:18},(e,n)=>`<i style="--drift:${(n%2?1:-1)*(42+n*79%112)}px;--fall:${37+n*31%131}px;--delay:${n*43%146}ms;--tilt:${n*107%360}deg"></i>`).join(""),i.appendChild(t),setTimeout(()=>t.remove(),1600)}function M3(i){return`<div class="trophy-row">${i.secured[i.winner].map(e=>Oe(e,92)).join("")}<span>Match only · ${i.secured[0].length} – ${i.secured[1].length}</span></div>`}function y3(i){Rn(Ge("Pass the screen",i.name(i.next)+" to play")+`<p>${i.resetting?"Return your striker from the line. The attacker keeps the bonus shot.":i.opening?"Toss toward the pit. A pot opens Hunt.":i.qualifying?"Qualifying · Sink your striker to start Hunt for everyone. No captures yet.":i.bank[1-i.next].length?"Hit their striker to take a bank marble and play again.":"Their bank is empty. Hit their striker to win."} Your 15 seconds start when you’re ready.</p>${kt("ready","Ready","","gold wide")}`,"")}function bf(i,t){const e=i.name(t),n=e==="Beach Collector"?"Collector":e,s=i.bank[t].length,r=i.secured[t].length,o=a=>{const l=a?a>2-s:i.leftOn(t)>0,c=i.sets[t][a],h=(a?"Bank "+a:"Striker")+" · "+(l?se[c].name:"Claimed");return`<span class="pocket ${a?"":"shooter"}" id="slot${t}-${a}" role="img" aria-label="${h}" title="${h}">${l?Oe(c,76):""}</span>`};return`<div class="ledger side${t} ${i.active===t?"acting":""}">
    <div class="owner"><b>${n}</b><span id="tally${t}" aria-label="${e} secured ${r}">Won ${r}</span></div>
    <div class="pockets">${o(0)}<small>Bank</small>${o(1)}${o(2)}</div></div>`}function b3(i,t){const e=dt("transfer");e.replaceChildren();const n=i.claim;if(!n||!t||i.phase==="end"||!e.animate)return;const s=dt("slot"+n.from+"-"+n.slot).getBoundingClientRect(),r=dt("tally"+n.to).getBoundingClientRect(),o=m=>[m.x+m.width/2,m.y+m.height/2],[a,l]=o(s),[c,h]=o(r);e.innerHTML=Oe(n.id,100);const f=e.firstElementChild,p=(m,x,g)=>"translate("+m+"px,"+x+"px) translate(-50%,-50%) scale("+g+")";f.animate([{transform:p(a,l,.7)},{transform:p((a+c)/2,l+25,1.2),offset:.5},{transform:p(c,h,.42)}],{duration:690,easing:"ease-in-out"}).onfinish=()=>f.remove()}function Sf(i,t){const e=String(Math.ceil(t));i.textContent!==e&&(i.textContent=e);const n=String(Math.round(t*24))+"deg";i.style.getPropertyValue("--left")!==n&&i.style.setProperty("--left",n),i.classList.toggle("urgent",t<=4)}function S3(i,t=!0,e=1){const n=i.phase==="aim",s=i.mode==="lesson";dt("hud").inert=!1,dt("hud").hidden=!1,dt("menu").hidden=!0,dt("modal").hidden=!0,dt("hud").classList.toggle("practice",s),dt("leaveLesson").hidden=!s||i.phase==="end",dt("score").className=i.challenge?"":"duel",dt("score").innerHTML=i.challenge?`<div class="heading">${i.daily?"Daily":li[i.trial].title} · ${i.left} left</div>`:bf(i,0)+`<div id="clock">${s?"∞":n?Math.ceil(i.time):"•"}</div>`+bf(i,1);const r=i.resetting?"Pit reset · Toss from the line":i.opening?"Toss "+(i.toss+1)+"/2 · Aim for the pit":i.qualifying?"Qualifying · Sink your striker":i.bank[i.targetIndex].length?"Hit the other striker":"Final hit wins",o=i.ai?i.name(1)+(i.resetting?" · Return toss":i.opening?"’s toss":i.qualifying?" · Qualifying":i.bonus?" · Bonus turn":"’s shot"):(i.bonus?"Bonus turn · ":"")+r,a=i.hunt?(i.qualifying?"Stage ":"Hunt ")+(i.leg+1)+"/"+i.hunt.legs+" · ":i.mode==="cup"?"Cup "+(i.trial+1)+"/3 · ":s?"Practice · ":"";dt("goal").textContent=i.challenge?li[i.trial].task:a+o,dt("goal").hidden=!n,dt("aim").hidden=!n||i.ai,dt("loft").hidden=!i.tossing,dt("bitta").hidden=!i.bitta||i.ai,dt("message").hidden=i.phase!=="report"&&i.phase!=="knockout",dt("message").classList.toggle("impact",i.phase==="knockout"),i.phase==="knockout"&&(dt("message").innerHTML="<b>"+(i.challenge?"Bank shot!":"Final strike!")+"</b>"),i.phase==="report"&&(dt("message").innerHTML=`<b>${i.result}</b><span>${i.detail}</span>`);const l=i.mode==="local"?"No guide":$c[e];if(dt("tip").textContent=i.resetting?"Free return · Auto-toss at zero":i.qualifying?"First to sink hunts first · No captures yet":i.bitta?"Too close? Use Bitta or flick":i.challenge&&i.trial===1?"Try side spin on the marble widget":i.opening?l+" · Pull back, release to flick":i.challenge?"Drag back to aim · Release to flick":i.current.y<.15?"Flick from the pit · Pull for power":i.bank[i.targetIndex].length?"Hit to claim · "+l:"Their bank is empty",s&&n){const c=l3(i);dt("goal").innerHTML="<strong>Lesson "+(c.stage+1)+"/5</strong> "+c.title,dt("tip").textContent=c.tip}dt("tip").hidden=!1,dt("spin").classList.toggle("red",!!i.active),b3(i,t),Ci()}function dr(i,t="hall",e="home"){Rn(i,An(e,e==="home"?"Back to menu":"Back","close")),dt("modal").firstElementChild.classList.add(t),Ci()}function qc(i){return i?`<div class="news" role="status">${i}</div>`:""}const zu=i=>`<b style="color:${Vr[se[i].tier]}">${Hr[se[i].tier]}</b>`,Hu=i=>`<p class="schedule">${i} · Changes at 00:00 UTC</p>`,Vu=["Striker","Bank 1","Bank 2"];function hl(i,t,e=""){const n=i.lineup.map((o,a)=>`<button data-do="inspect${o}">${Oe(o)}<span><small>${Vu[a]}</small>${se[o].name}</span></button>`).join(""),s=Hr.map((o,a)=>`<button data-do="tier${a}" aria-pressed="${a===t}">${o}</button>`).join(""),r=se.filter(o=>o.tier===t).map(o=>{const a=o.id,l=i.owned[a];return`<button data-do="inspect${a}" class="showcase">
      ${Oe(a,176)}<b>${o.name}</b>
      <small>${l?"Owned ×"+l:"Preview"}${i.lineup.includes(a)?" · Active":""}</small></button>`}).join("");dr(Ge(i.owned.filter(Boolean).length+" of 30 designs · "+i.gold+" gold","Collection")+qc(e)+`
    <div class="lineup">${n}</div>
    <div class="tiers">${s}</div>
    <div class="showcases">${r}</div>
    <small class="explain">Inspect any marble to see its source. Equip a striker and two bank marbles. Match captures never change ownership.</small>
    <div class="row startrow">${kt("solo","Play","solo","gold")}${kt("shop","Store","shop","cream")}</div>`)}let vs;function Gu(i,t,e){if(!vs)return;const n=vs;if(!n.canvas.isConnected||dt("modal").hidden){vs=void 0;return}e&&(n.time+=Math.min(.08,t)),!(!n.dirty&&(!e||n.id<20||i<n.next))&&(n.dirty=!1,n.next=i+40,Eo(n.canvas,n.id,n.time,n.angle))}function w3(i,t,e,n){const{name:s,core:r,shell:o}=se[t],a=Jg[t-25],l=i.first[t],c=i.owned[t],h=i.lineup,f=l?`Owned ×${c} · ${l.from} · ${l.day?l.day+" UTC":"original date unknown"}`:"Locked · Preview",p=Vu.map((b,w)=>`<button data-do="wear${t}-${w}" aria-pressed="${t===h[w]}">${b}</button>`).join(""),m=e==="shop"&&ji(n).stock.includes(t),x=wo[se[t].tier],g=m?`<button class="gold wide" data-do="buy${t}" ${i.gold<x?"disabled":""}>${i.gold<x?"Need "+(x-i.gold)+" more gold":"Buy one · "+x+" gold"}</button><small class="explain">Balance · ${i.gold} gold</small>`:"";dr(`<section class="cabinet" style="--lamp:${r};--enamel:${o}">
    <div class="relic"><canvas width="580" height="580" id="lens" aria-label="${s} glass miniature"></canvas></div>
    <div class="zoom">${kt("rotate","Turn","rotate","light")}<label>Zoom <input id="zoom" type="range" min="100" max="192" value="100" aria-label="Zoom marble"></label></div>
    <small>Drag the glass to rotate</small>
    </section><section class="story"><div class="grade">${zu(t)} ${a?"· "+a[0]:""}</div>
    <h2>${s}</h2><small>${f}</small>
    ${a?`<p>${a[1]}</p>`:""}
    <div class="clue">${Qg(t)}</div>
    ${g}
    ${c&&!m?`<h3>Equip or swap</h3><div class="switch">${p}</div>`:""}
    <div class="row startrow">${kt("inspect"+(t+29)%30,"Previous","prev","light")}${kt("inspect"+(t+1)%30,"Next","next","light")}</div>
    </section>`,"inspection",e);const d=dt("lens"),u=vs={canvas:d,id:t,angle:0,time:0,next:0,dirty:!0};let v=-1,_=0;d.onpointerdown=b=>{v=b.pointerId,_=b.clientX,d.setPointerCapture(v)},d.onpointermove=b=>{b.pointerId===v&&(u.angle+=(b.clientX-_)*.017,u.dirty=!0,_=b.clientX)},d.onlostpointercapture=d.onpointerup=d.onpointercancel=()=>{v=-1};const M=dt("zoom");M.oninput=()=>{d.style.transform="scale("+Number(M.value)/100+")"},Gu(0,0,!1)}function E3(){vs&&(vs.angle+=Math.PI/6,vs.dirty=!0)}function fl(i,t,e=""){const n=ji(t),s=n.stock.map(a=>`<button class="showcase" data-do="inspect${a}">${Oe(a,128)}<b>${se[a].name}</b><small>${wo[se[a].tier]} gold · ×${i.owned[a]}</small></button>`).join(""),r=se.filter(a=>a.id!==n.trade&&i.spare(a.id)>=n.cost),o=Qs(t,[0,1,2].find(a=>ji(Qs(t,a)).trade===26));dr(Ge("Earned balance · "+i.gold+" gold","Store")+qc(e)+Hu(t)+`
    <div class="showcases goods">${s}</div>
    <small class="explain">Initial prices · Tap to inspect and confirm. Win solo, Cup or Hunt matches and complete achievements to earn gold.</small>
    <div class="trader"><button class="offer" data-do="inspect${n.trade}">${Oe(n.trade,142)}<span>Merchant · ${zu(n.trade)}<b>${se[n.trade].name} ×1</b></span></button>
    <p>Give ${n.cost===2?"two spare copies of one design":"one spare copy"}. Keep at least one of each design and all equipped copies.</p>
    ${r.length?`<div class="swaps">${r.map(a=>kt("offer"+a.id,"Give "+a.name+" ×"+n.cost+" · "+i.spare(a.id)+" spare","","light")).join("")}</div>`:"<small>No eligible duplicates yet.</small>"}
    ${n.trade===26?"":`<small>Mirage Heart trade returns ${o} UTC.</small>`}</div>`)}function T3(i,t,e){const{trade:n,cost:s}=ji(t);dr(Ge("Merchant","Confirm exchange")+`<div class="exchange">${Oe(e)}${Qe("next")}${Oe(n)}</div>
  <p>Give <b>${se[e].name} ×${s}</b> and receive <b>${se[n].name} ×1</b>.</p>
  <p>You will keep ${i.owned[e]-s} of the offered marble. No gold changes hands.</p>
  ${kt("trade"+e,"Confirm trade","check","gold wide")}`,"trade","shop")}function A3(i){const t=i.values();dr(Ge(i.titles.filter(Boolean).length+" of "+jr.length+" earned","Achievements")+`<div class="achieves">${jr.map((e,n)=>`<div class="${i.titles[n]?"done":""}">
      ${e.id<0?Qe(i.titles[n]?"check":"award"):`<button class="peek" data-do="inspect${e.id}" aria-label="Inspect ${se[e.id].name}">${Oe(e.id)}</button>`}
      <span><b>${e.name}</b><small>${e.task}</small><strong>${e.gold} gold${e.id>=0?" · "+se[e.id].name:""}</strong></span>
      <em>${i.titles[n]?"Earned":Math.min(i.goals[n],t[n])+" / "+i.goals[n]}</em>
    </div>`).join("")}</div>`)}function Ha(i,t,e=""){const n=Zr(t),s=r=>[1,2,3,4].map(o=>Qs(t,o)).find(o=>Zr(o).some(a=>a.prize===r));dr(Ge("Visiting rivals","Marble Hunt")+Hu(t)+qc(e)+`<div class="encounters">${n.map((r,o)=>{const a=i.leg(r);return`<article>
        <button class="peek" data-do="inspect${r.prize}" aria-label="Inspect ${se[r.prize].name}">${Oe(r.prize,160)}</button>
        <span><b>${r.name} · ${je[r.arena].name}</b>
        <strong>${se[r.prize].name} ×1</strong>
        <small>${bc[r.style]} · ${Array.from({length:r.legs},(l,c)=>xo[r.level-r.legs+1+c]).join(" / ")}</small></span>
        ${a>=r.legs?"<em>Won</em>":kt("hunt"+o,r.legs>1?"Stage "+(a+1)+"/"+r.legs:"Play","","gold")}
      </article>`}).join("")}</div>
    <p>Win every stage for the prize. A loss keeps your stage. Easy has the full guide, Medium has five dots and Hard has none.</p>
    <small class="explain">Next Beach Collector · Goa · ${s(25)} UTC<br>Next Rainkeeper · Kerala · ${s(27)} UTC</small>`)}const To=19,dc=["#62e2ff","#ff806d","#a5fc70","#e6a6ff","#ffcb51","#ff94cd"];class Hn extends nu{constructor(e,n=0){super("local");U(this,"sets");U(this,"bank");U(this,"secured");U(this,"names");U(this,"gone");U(this,"threw");U(this,"focus",1);U(this,"victim",-1);U(this,"orphanReturn",!1);U(this,"spanFrom",-1);U(this,"version",1);this.sets=e.map(s=>s.set.slice()),this.names=e.map(s=>s.name),this.bank=this.sets.map(s=>s.slice(1)),this.secured=e.map(()=>[]),this.gone=e.map(()=>!1),this.threw=e.map(()=>!1),this.world={arena:n,openEdges:!0,posts:[],balls:e.map((s,r)=>ri(gc[r],ii,!1))},this.begin(0)}get opening(){return this.threw.some((e,n)=>!e&&!this.gone[n])}get targetIndex(){return this.focus}name(e=this.active){return this.names[e]}leftOn(e){return this.gone[e]?0:this.bank[e].length+1}remaining(){return this.names.map((e,n)=>n).filter(e=>!this.gone[e])}clockwise(e){for(let n=1;n<=this.names.length;n++){const s=(e+n)%this.names.length;if(!this.gone[s])return s}return-1}nearest(e){return this.remaining().filter(n=>n!==e).sort((n,s)=>En(this.world.balls[e],this.world.balls[n])-En(this.world.balls[e],this.world.balls[s]))[0]??(e?0:1)}get bitta(){const e=this.spanFrom;if(this.phase!=="aim"||!this.bonus||this.usedSpan||e<0||this.gone[e]||!this.hunting)return;const n=Qf(this.current,this.world.balls[e]);if(!n)return;const s=this.current,r=n.x-s.x,o=n.z-s.z,a=Math.hypot(r,o);let l=a;for(const[c,h]of this.world.balls.entries()){if(!h.live||c===this.active||c===e)continue;const f=((h.x-s.x)*r+(h.z-s.z)*o)/a,p=Math.abs((h.x-s.x)*o-(h.z-s.z)*r)/a,m=2*Lt+.004;f>0&&p<m&&(l=Math.min(l,f-Math.sqrt(m*m-p*p)))}if(l>=.01)return{x:s.x+r*l/a,z:s.z+o*l/a}}takeBitta(){return super.takeBitta()?(this.version++,!0):!1}begin(e){this.active=this.next=e,this.phase="aim",this.time=Ml,this.hit=!1,this.claim=void 0,this.flick=void 0,this.victim=-1,this.ticks=0,this.exits=[],delete this.world.anchor,this.tossing&&Object.assign(this.current,this.line(e)),this.resetting&&!this.orphanReturn&&(this.world.anchor=this.bonusOwner),this.focus=this.bonus&&this.spanFrom>=0&&!this.gone[this.spanFrom]?this.spanFrom:this.nearest(e),this.version++}shoot(e){if(!super.shoot(e))return!1;const n=this.world.balls[this.nearest(this.active)];return this.flick=vo(this.current,{...e,loft:this.tossing?e.loft:0},n?.live?n:void 0,this.world.arena),this.version++,!0}motion(){return this.phase!=="rolling"||this.driveFinger()?!1:(io(this.world,e=>{const n=e.pair;if(this.hunting&&this.victim===-1&&n?.includes(this.active)){const s=n[0]+n[1]-this.active;this.gone[s]||(this.hit=!0,this.victim=s)}this.onSound?.(e)}),this.onRoll?.(this.world.balls,this.turn),++this.ticks>=yc||Mc(this.world))}advance(e=He){this.phase==="rolling"?this.motion()&&(this.exits=so(this.world),this.finishShot(!1)):this.phase==="report"?(this.time-=e,this.time<1e-6&&(this.turn++,this.begin(this.next))):this.phase==="aim"&&(this.time-=e,this.time<1e-6&&(this.resetting?this.shoot({angle:this.bearing,power:.46,loft:.25,roll:0,side:0}):this.finishShot(!0)))}finishShot(e){this.bonus=!1,this.usedSpan=!1,this.version++,this.phase="report",this.time=1.45;const n=this.active,s=this.victim;if(this.next=this.clockwise(n),this.resetting)this.next=this.bonusOwner,this.bonusOwner=-1,this.bonus=!this.orphanReturn,this.orphanReturn=!1,this.result="Return settled",this.detail=this.name(this.next)+(this.bonus?" gets the bonus shot":" to hunt");else if(this.opening)this.threw[n]=!0,this.toss++,this.result=e?"Time’s up":Fn(this.current)?"In the pit":"Toss settled",this.detail=this.name(this.next)+" tosses next",this.opening||(this.finishOpening(this.remaining()),this.time=2);else if(this.qualifying)this.finishQualifying(e),this.time=1.82;else if(this.hunting&&!e&&s>=0)if(this.claim=eu(this.sets,this.bank,this.secured,s,n),this.spanFrom=-1,this.focus=s,this.bonus=!0,this.next=n,this.result=this.name(n)+" · Bonus turn",this.detail="One from "+this.name(s)+"’s bank",this.claim.slot===0){if(this.gone[s]=!0,this.world.balls[s].live=!1,this.remaining().length===1){this.end(n,this.name(n)+" wins!","Final striker captured");return}this.detail=this.name(s)+" eliminated · Final striker captured"}else En(this.current,this.world.balls[s])<=Sc&&(this.spanFrom=s),Fn(this.world.balls[s])&&(this.next=s,this.bonus=!1,this.bonusOwner=n,this.time=2.15,this.result="Pit reset",this.detail=this.name(s)+" returns before "+this.name(n)+"’s bonus");else this.result=e?"Time’s up":"Missed",this.detail=this.name(this.next)+" to hunt";this.exits.length&&(this.detail+=" · Returned to edge")}forfeit(e){if(this.phase!=="aim"||!e.some(o=>!this.gone[o]))return;const n=this.opening,s=this.resetting?this.active:-1;for(const o of e)this.gone[o]=!0,this.world.balls[o].live=!1;this.version++;const r=this.remaining();if(r.length<2){this.end(r[0]??-1,r.length?this.name(r[0])+" wins!":"Draw","Disconnected or left");return}if(this.resetting&&this.gone[this.bonusOwner]&&(this.bonusOwner=-1,delete this.world.anchor,!this.gone[this.active])){this.bonusOwner=this.clockwise(this.active),this.orphanReturn=!0;return}this.gone[this.active]?(this.bonus=!this.orphanReturn&&s>=0&&this.bonusOwner>=0&&!this.gone[this.bonusOwner],this.orphanReturn=!1,this.next=this.bonus?this.bonusOwner:this.clockwise(this.active),this.bonusOwner=-1,delete this.world.anchor,n&&!this.opening&&this.finishOpening(this.remaining()),this.turn++,this.begin(this.next)):this.gone[this.focus]&&(this.focus=this.nearest(this.active))}snapshot(){const{world:e,active:n,turn:s,phase:r,toss:o,huntOpen:a,time:l,next:c,bonusOwner:h,bonus:f,winner:p,result:m,detail:x,version:g,bank:d,secured:u,threw:v,gone:_,claim:M,flick:b,ticks:w,focus:C,victim:I,hit:T,usedSpan:A,spanFrom:k,exits:z}=this;return{world:e,active:n,turn:s,phase:r,toss:o,huntOpen:a,time:l,next:c,bonusOwner:h,bonus:f,winner:p,result:m,detail:x,version:g,bank:d,secured:u,threw:v,gone:_,claim:M??null,flick:b??null,ticks:w,focus:C,victim:I,hit:T,usedSpan:A,spanFrom:k,exits:z}}sync(e){Object.assign(this,e,{huntOpen:e.huntOpen===!0,claim:e.claim??void 0,flick:e.flick??void 0})}}const wf=i=>i.map(t=>({...t}));class R3{constructor(){U(this,"frames",[]);U(this,"rotations",[]);U(this,"data");U(this,"impact",-1);U(this,"playhead",0);U(this,"duration",0);U(this,"running",!1)}begin(t,e=t.world.balls.map(()=>new ci)){this.running=!1,this.impact=-1,this.frames=[wf(t.world.balls)],this.rotations=[t.world.balls.map((n,s)=>e[s]?.clone()??new ci)],this.data={pose:this.rotations[0],world:{arena:t.world.arena,balls:this.frames[0],posts:t.world.posts.map(n=>({...n}))},phase:"rolling",ticks:0,turn:t.turn,view:t.view,hunting:t.hunting,active:t.striker,target:t.targetIndex,flick:t.flick?{...t.flick}:void 0}}capture(t){if(!this.data)return;t.phase==="knockout"&&this.impact<0&&(this.impact=this.frames.length);const e=this.frames.at(-1),n=this.rotations.at(-1);this.rotations.push(t.world.balls.map((s,r)=>{const o=s.x-e[r].x,a=s.z-e[r].z,l=new J(a,0,-o),c=l.length()/Lt;return c>0?new ci().setFromAxisAngle(l.normalize(),c).multiply(n[r]):n[r]})),this.frames.push(wf(t.world.balls))}fromRoom(t){const e=t.finalShot,n=t.game?.claim;if(!e||e.turn!==t.game?.turn||!n||n.slot!==0)return!1;const s=new Hn(t.seats,t.arena);s.sync(structuredClone(e)),s.focus=n.from,this.begin(s);for(let r=0;r<1300;r++){const o=s.motion();if(s.victim>=0&&this.impact<0&&(this.impact=this.frames.length),this.capture(s),o)break}return this.impact>=0&&s.victim===n.from}start(){return!this.data||this.frames.length<2?!1:(this.playhead=0,this.duration=Math.min(4.6,Math.max(1.7,(this.frames.length-1)*He*1.78)),this.running=!0,!0)}skip(){this.running=!1}sample(t,e){if(!this.running||!this.data)return;const n=this.playhead===0?0:this.data.ticks+1;this.playhead+=t;const s=Math.min(1,this.playhead/this.duration),r=this.impact<0?s*(this.frames.length-1):s<.57?this.impact*s/.57:this.impact+(this.frames.length-1-this.impact)*(s-.57)/.43,o=Math.min(this.frames.length-1,Math.round(r));if(e)for(let a=n;a<=o;a++)e(this.frames[a],this.data.turn);return this.data.world.balls=this.frames[o],this.data.pose=this.rotations[o],this.data.ticks=o,this.data.flick&&(this.data.flick.tick=o),s>=1&&(this.running=!1),this.data}}const Wu=[[249,304],[214,363],[211,191],[248,438],[234,130],[259,113]],C3=[[-1,"M492,484 489,486 492,492 493,488ZM490,483 489,482 489,484ZM485,473 484,474 486,475 486,474ZM488,473 487,473 488,474ZM487,469 486,470 487,473 488,472ZM482,468 481,469 483,470 482,469ZM478,456 476,455 476,456ZM473,429 471,431 471,435 474,434ZM475,420 474,422 474,423 476,422ZM470,420 469,419 469,420ZM480,413 479,413 481,415ZM476,409 475,415 474,415 474,414 473,416 476,421 477,419 476,418 477,418 476,419 475,418 477,415 476,414 476,415 476,416 475,416 477,413ZM480,411 481,411 481,410ZM477,408 476,409 477,412 477,410 478,410ZM480,406 479,399 478,399 479,399 478,401 478,400 477,400 477,401 477,402 476,401 476,408 479,408 477,407 478,407 477,406 479,407ZM476,398 475,400 475,401 476,400ZM478,395 478,400 479,398 478,397 478,396 479,398 480,397 481,394 480,394 479,393 481,392 480,389 478,391Z"],[-1,"M363,306 362,308 360,308 359,311 355,312 353,311 351,308 351,309 349,306 346,309 344,308 346,310 340,313 341,317 337,316 335,319 333,315 330,323 326,322 321,326 311,327 310,328 317,332 311,335 310,337 304,337 303,338 306,339 306,341 301,337 298,339 297,343 295,342 288,345 287,350 284,349 281,353 276,352 272,355 257,354 258,359 256,361 258,365 257,368 253,367 254,369 253,374 256,376 255,379 260,378 261,380 262,378 263,380 261,381 262,383 262,385 261,383 255,380 257,384 256,387 258,387 259,384 262,385 262,388 266,387 268,384 272,385 271,388 276,389 275,393 278,394 277,400 275,399 273,403 275,404 278,402 280,397 286,398 287,395 290,395 290,393 295,395 299,391 298,390 301,391 300,381 301,374 299,367 302,358 308,355 311,357 316,348 322,348 330,345 330,337 356,318 365,307Z"],[-1,"M527,154 523,151 519,153 514,158 505,156 503,153 497,157 493,163 485,163 483,168 476,171 476,173 474,176 469,175 465,177 460,175 460,179 466,181 468,190 475,188 487,189 492,187 498,180 497,179 500,180 516,174 522,174 519,177 520,182 522,183 520,184 515,184 511,187 512,193 525,184 532,182 538,187 535,179 541,175 542,170 531,166 528,168 526,167 531,161 529,157 524,160 523,157Z"],[-1,"M481,227 487,213 485,210 491,203 491,206 494,204 494,200 498,195 498,196 500,193 514,186 515,184 520,184 522,183 520,182 519,177 522,174 516,174 500,180 497,179 498,180 488,189 480,189 475,188 467,190 448,191 444,189 436,192 436,197 435,198 435,199 434,198 434,200 436,204 436,211 438,209 437,207 440,203 451,204 452,206 455,205 455,207 459,205 460,203 461,204 464,201 465,203 470,202 468,208 471,207 475,209 474,211 477,215 473,216 473,220 469,219 469,229 472,229 473,231 477,225 478,227Z"],[-1,"M356,180 352,181 352,183 355,190 358,190 360,194 355,193 353,196 356,197 356,199 354,200 355,202 363,207 355,207 352,211 345,215 347,225 354,223 356,226 358,225 361,229 365,225 367,227 369,227 377,224 378,221 383,221 388,227 390,224 397,224 401,215 403,215 404,213 408,214 407,211 411,211 411,208 407,204 414,198 413,195 410,198 408,196 401,198 397,196 397,194 392,197 387,194 380,194 377,190 371,192 371,190 363,187 363,183Z"],[-1,"M254,132 252,132 253,133Z"],[-1,"M345,232 342,235 337,234 333,236 321,234 322,237 321,240 325,240 329,243 328,246 325,247 321,255 314,256 312,262 311,261 308,267 308,274 304,275 307,288 304,289 306,292 304,296 306,296 311,301 309,304 306,302 304,304 302,308 303,311 301,312 308,317 308,320 312,320 312,326 317,326 319,319 329,309 329,302 326,300 327,296 324,294 324,292 329,293 331,295 334,295 334,296 336,295 336,293 332,292 331,280 333,281 335,276 343,276 344,272 346,273 345,270 348,265 349,260 354,257 354,254 359,250 355,246 354,238 351,239 350,236Z"],[-1,"M201,288 199,289 200,291 203,292 203,290 201,291ZM199,287 198,286 197,287Z"],[-1,"M257,160 254,165 259,167 261,165 261,162Z"],[1,"M212,356 210,357 211,362 212,363 213,366 213,367 215,368 215,369 216,369 217,369 218,367 218,365 218,364 219,364 218,361 218,360 218,358 217,358 214,359 213,357Z"],[-1,"M198,268 195,269 194,270ZM187,222 172,223 172,226 174,227 169,230 166,229 166,227 158,230 152,229 142,230 141,228 141,233 134,234 133,239 135,239 136,237 140,235 137,240 140,243 140,244 139,245 151,251 160,247 161,249 160,247 162,245 171,245 164,248 165,249 160,256 155,257 154,256 146,260 147,257 144,257 145,256 143,258 161,277 170,283 188,275 190,269 189,264 194,260 198,259 197,261 194,260 193,264 196,263 194,268 195,268 199,268 194,272 196,271 195,276 197,279 199,284 196,291 201,288 201,291 206,290 206,282 210,285 213,282 213,278 208,275 211,275 213,272 218,271 212,271 211,266 216,264 215,258 218,257 215,255 219,253 220,249 215,244 209,241 209,239 205,236 205,231 203,233 201,230 203,228 201,226 199,228 194,225 192,227 189,224 191,224Z"],[-1,"M254,130 255,137 252,137 250,142 248,140 245,141 245,145 243,147 234,146 231,150 231,146 225,143 221,144 221,146 223,147 222,153 226,152 229,155 234,154 236,164 243,171 241,171 243,172 242,175 245,176 244,173 247,173 246,170 249,171 250,174 254,170 256,171 254,178 256,178 257,176 259,176 264,174 263,167 261,165 258,167 254,164 255,161 259,160 258,147 264,137 259,136 258,133 255,129Z"],[5,"M253,94 239,100 241,102 240,105 241,107 237,109 236,112 241,114 245,123 247,121 248,124 251,125 251,128 258,133 259,136 264,137 268,135 266,132 269,126 275,124 284,126 280,121 282,119 280,116 281,113 276,109 276,105 274,106 275,102 270,104 266,98 261,101 255,98Z"],[-1,"M222,67 215,67 214,70 210,71 209,75 206,74 209,97 219,101 224,100 224,106 228,106 235,109 241,104 240,99 241,100 248,95 253,94 248,90 245,90 246,87 242,83 240,84 238,80 234,79 229,69 227,71 222,69Z"],[-1,"M404,213 398,218 397,224 390,224 388,227 383,221 378,221 377,224 369,227 367,227 365,225 361,229 358,225 356,226 354,223 346,225 345,231 350,236 351,239 354,238 355,246 356,249 360,249 354,255 358,258 369,256 370,259 368,262 371,263 374,261 379,261 379,263 381,263 383,254 388,258 394,259 393,254 388,251 390,248 381,246 380,241 383,241 383,239 386,242 388,239 393,238 393,235 399,236 399,232 402,233 403,231 406,231 405,229 407,227 407,224 409,224 407,222 409,219 407,214Z"],[-1,"M261,316 258,321 255,320 255,324 252,325 252,328 249,327 247,329 247,333 241,333 237,331 237,339 232,339 231,340 227,339 227,341 224,342 224,344 221,343 218,345 221,351 219,352 220,352 219,356 215,358 218,358 219,364 215,371 218,372 223,385 226,402 233,404 234,409 240,414 244,413 244,415 251,419 254,419 256,416 262,417 263,414 265,414 266,410 263,410 265,407 264,403 266,403 268,400 273,402 275,399 277,400 278,395 278,393 275,393 276,389 271,388 272,385 269,386 270,384 263,388 259,384 258,387 256,387 257,384 255,380 261,383 262,385 261,381 263,379 261,378 261,380 258,378 258,380 255,379 256,376 253,374 254,369 253,367 257,368 258,365 256,361 258,358 256,355 263,354 263,349 264,349 259,346 263,344 263,338 261,335 266,331 262,329 265,323 264,322 264,319 261,318Z"],[3,"M228,401 226,402 231,413 232,413 233,415 234,416 235,417 236,417 240,426 250,459 256,467 258,468 260,465 258,458 262,450 258,449 259,438 256,440 254,438 255,431 251,429 253,427 252,425 248,425 250,423 245,421 245,419 248,418 248,417 236,411 234,409 234,405Z"],[-1,"M224,37 215,41 209,39 212,42 201,42 200,46 194,50 193,54 201,55 206,60 211,60 210,65 218,67 221,66 222,69 227,71 229,69 234,79 238,80 240,84 242,83 246,87 245,90 248,90 255,98 261,101 266,98 270,104 275,102 274,106 281,103 281,106 284,108 292,103 289,98 290,94 283,92 283,89 285,89 283,84 290,83 292,79 291,76 295,76 295,74 299,73 302,59 298,56 295,56 289,53 286,55 276,56 272,60 269,59 270,61 261,61 263,60 261,57 253,55 253,52 251,50 239,45 233,37 227,39Z"],[-1,"M200,469 201,469 201,468ZM209 442l1 1-1 1-1-1ZM195 435l1 1-1 1-1-1ZM210 431l1 1-1 1-1-1ZM189 430l1 1-1 1-1-1ZM196 426l1 1-1 1-1-1ZM197 424l1 1-1 1-1-1Z"],[-1,"M275,190 256,200 249,207 251,213 255,214 261,212 262,216 254,218 255,220 253,221 257,224 256,226 253,225 255,231 252,230 252,229 249,231 245,230 245,228 242,234 236,236 235,233 240,232 238,227 241,226 240,222 231,222 231,220 234,220 232,220 233,217 230,217 228,220 226,219 226,221 228,222 226,223 225,221 224,226 226,226 224,229 227,230 228,233 227,239 221,243 224,245 218,247 221,250 219,253 215,255 218,257 215,258 216,264 220,263 222,268 227,269 231,272 243,272 244,277 251,275 253,269 260,267 264,267 265,270 262,270 263,272 269,272 275,269 276,271 283,271 283,269 287,267 291,268 292,270 302,269 304,272 307,273 308,267 311,261 312,262 314,256 321,255 325,247 328,246 329,243 325,240 321,240 322,237 321,234 323,236 335,235 337,234 335,231 337,224 332,222 330,224 329,221 326,221 325,218 321,217 320,215 319,217 316,216 314,220 309,219 310,215 308,216 309,217 306,216 307,217 305,217 306,218 303,218 304,215 302,212 296,214 296,217 290,216 291,214 288,213 288,216 284,216 284,214 282,216 283,213 282,215 281,213 284,212 283,210 282,210 282,211 282,212 280,211 281,213 279,211 276,214 278,214 281,221 281,224 282,223 284,228 281,230 277,227 275,229 272,220 276,216 274,212 276,210 281,209 281,207 286,198 284,193Z"],[0,"M222,268 219,263 218,264 211,266 212,271 219,270 213,272 211,275 208,275 213,278 213,282 210,285 206,282 206,290 202,292 198,290 195,295 198,303 197,310 198,308 200,310 198,313 204,334 204,345 209,357 212,356 214,359 219,356 220,352 219,352 221,350 219,349 218,345 221,343 224,344 224,342 227,341 227,339 231,340 232,339 237,339 237,331 241,333 247,333 247,329 249,327 252,328 252,325 255,324 255,320 258,321 260,316 261,318 264,318 264,315 266,315 269,311 267,308 268,303 272,304 272,302 274,301 274,294 282,297 283,300 287,301 287,299 291,300 295,299 298,302 296,306 297,311 300,313 303,311 302,308 305,303 310,303 311,300 306,296 304,296 306,292 304,289 307,288 304,277 308,273 304,272 302,269 292,270 291,268 287,267 283,269 283,271 276,271 275,269 269,272 264,273 262,270 265,270 264,267 260,267 253,269 251,275 246,277 244,276 243,272 232,272 227,269Z"],[-1,"M486,214 481,222 480,231 496,236 504,217 502,215 504,211 502,210 502,208 498,211 491,210 489,215Z"],[-1,"M464,201 461,204 460,203 459,205 455,207 455,205 452,206 451,204 440,204 437,207 438,209 436,210 436,214 444,216 467,215 472,218 477,215 474,211 475,209 471,207 468,208 468,204 470,202 465,203Z"],[-1,"M477,225 473,231 470,229 470,236 474,263 476,261 479,264 483,259 482,247 484,248 485,246 486,238 485,232 480,231 480,227 478,227Z"],[-1,"M511,193 511,187 507,189 498,196 498,195 494,200 494,204 491,206 491,204 491,203 485,210 487,214 489,215 492,210 498,211 502,208 503,211 507,210 511,202 509,196Z"],[-1,"M383,254 381,263 379,263 379,261 373,261 371,263 368,262 370,259 369,256 358,258 354,255 354,257 349,260 348,265 345,270 346,273 344,272 342,276 335,276 333,281 331,280 332,292 336,293 336,295 331,295 329,293 324,292 324,294 327,296 326,300 329,302 329,309 319,319 317,326 326,322 330,323 333,315 335,319 337,316 341,317 340,313 346,310 344,308 346,309 349,306 353,311 358,311 360,308 363,307 362,306 365,307 373,299 387,294 393,288 393,285 397,282 395,282 394,275 398,270 403,269 403,267 398,263 396,265 396,262Z"],[-1,"M296,428 294,429 296,431ZM296,414 294,414 293,415 295,415Z"],[4,"M240,105 235,109 233,108 232,111 223,115 221,117 223,122 222,123 221,123 221,126 224,127 213,136 213,143 229,144 231,147 231,150 234,146 243,147 245,145 245,141 248,140 250,142 252,137 255,137 255,134 252,132 254,131 251,128 251,125 248,124 247,121 245,123 241,114 236,112 237,109 241,107Z"],[2,"M221,144 213,143 214,140 206,144 199,158 191,161 185,174 170,177 166,173 163,173 152,185 151,191 155,194 160,195 159,204 162,207 167,207 167,212 174,223 184,224 187,222 191,224 189,224 192,227 194,225 199,228 201,226 203,228 201,230 203,233 205,231 205,236 209,239 209,241 214,242 218,247 224,245 221,243 227,239 228,233 227,230 224,229 226,226 224,226 225,221 226,223 228,222 226,221 226,218 228,220 230,217 233,217 232,220 234,220 231,220 231,222 240,222 241,226 238,227 240,232 235,233 236,236 242,234 245,228 245,230 249,231 252,229 252,230 255,231 253,225 256,226 257,224 253,221 255,220 254,218 262,216 261,212 252,213 249,207 256,200 271,193 274,189 267,189 262,192 262,190 266,188 267,188 263,187 266,185 261,180 260,176 257,176 257,177 255,178 256,171 254,170 250,174 249,171 246,170 247,173 244,173 245,176 242,175 243,172 241,171 243,171 236,164 234,154 229,155 226,152 222,153 223,147 221,147Z"],[-1,"M419,172 412,174 413,176 410,185 411,186 416,187 423,184 421,180 422,175Z"],[-1,"M302,391 298,390 295,395 290,393 290,395 287,395 286,398 280,397 277,404 268,400 266,403 264,403 265,407 263,409 267,411 265,414 263,414 262,417 255,416 254,419 249,417 245,419 250,423 248,425 252,425 253,427 251,429 255,431 254,438 256,440 259,438 260,440 258,449 262,450 258,458 260,465 257,469 260,471 264,472 271,467 273,459 276,456 284,454 290,456 283,451 288,439 296,438 296,431 296,430 294,429 296,428 294,416 295,415 293,415 294,414 294,413 296,414 300,406Z"],[-1,"M275,295 274,301 272,302 272,304 268,303 267,308 269,311 263,316 265,323 262,329 266,331 261,335 263,338 263,344 259,346 264,348 263,352 265,355 272,355 276,352 281,353 284,349 287,350 288,345 295,342 297,343 298,339 301,337 306,341 306,339 303,338 304,337 310,337 311,335 317,332 310,328 313,326 312,326 312,320 308,320 308,317 305,314 297,311 297,301 287,299 287,301 283,300 282,297Z"],[-1,"M468,225 468,227 465,228 465,231 462,229 460,232 457,231 454,237 457,246 458,244 460,248 461,249 464,247 463,243 466,241 465,237 469,238 470,235 471,230Z"],[-1,"M290,128 285,121 283,124 284,126 275,124 269,126 266,132 267,135 264,137 269,139 266,145 270,149 275,146 277,147 283,151 280,153 283,156 286,156 290,160 296,160 297,162 302,156 303,147 311,140 313,140 302,135 301,132 296,128Z"],[-1,"M264,137 259,144 257,149 259,161 264,169 264,174 260,176 260,179 266,185 263,187 267,188 262,191 262,192 267,189 270,190 273,189 274,191 284,193 286,196 281,207 281,209 276,210 274,212 276,216 272,220 275,229 277,227 281,230 284,228 282,223 281,224 281,221 278,214 276,214 279,211 281,213 280,211 282,212 283,210 284,212 282,212 281,214 283,213 282,216 284,214 286,216 288,216 288,213 291,214 289,215 290,216 296,217 296,214 302,212 304,215 302,218 304,217 305,218 305,216 309,217 308,216 310,215 309,219 314,220 316,216 319,217 320,215 321,217 325,218 326,221 329,221 330,224 332,224 332,222 337,223 335,231 339,235 343,234 348,224 345,220 345,215 352,211 355,207 363,207 354,200 356,197 353,195 360,194 358,190 355,190 353,183 352,183 352,182 349,181 345,181 344,183 343,181 336,180 336,177 332,178 329,175 328,175 327,174 324,175 306,163 305,165 300,161 297,162 295,160 290,160 286,156 283,156 280,153 283,151 277,147 275,146 270,149 269,147 267,148 266,144 269,139Z"],[-1,"M420,270 420,268 420,267 420,269ZM416,269 416,267 415,267ZM417,266 415,266 416,269ZM419,268 418,266 418,269ZM412,265 411,266 411,268 412,268ZM419,264 418,265 418,266 419,266ZM423,264 421,264 422,268 423,267 425,269ZM424,263 423,264 424,264ZM410,185 413,191 411,195 413,195 414,198 407,204 411,210 407,212 408,214 407,216 409,219 407,222 409,224 407,224 407,227 405,229 406,231 403,231 402,233 399,232 399,236 393,235 393,238 388,239 386,242 383,239 379,244 385,248 390,248 388,251 393,254 394,259 392,261 396,262 396,265 399,264 403,269 407,267 413,262 412,260 410,260 409,259 413,260 414,270 414,266 416,266 416,264 418,265 419,263 421,263 420,267 420,268 421,268 421,267 420,266 421,266 422,269 421,264 423,263 425,264 425,261 422,248 424,245 420,244 421,241 418,238 418,235 421,233 420,229 415,227 410,223 412,219 416,219 416,215 423,216 424,214 422,213 421,210 418,210 411,204 412,201 417,198 415,196 416,193 420,198 419,199 425,199 423,197 424,196 426,201 432,204 436,194 436,192 432,191 426,191 420,185 416,187Z"]],P3=["Maharashtra","Goa","Rajasthan","Kerala","Punjab","Himachal Pradesh"],$u=[[431,320],[95,365],[82,211],[397,451],[102,87],[408,76]],L3=["#ffd491","#7bcad6","#ef945a","#75c59d","#e5b54e","#a3c6d6"],I3=["Old Street","Goa","Rajasthan","Kerala","Punjab","Himachal"];function D3(i,t){const e=Zr(t).map((n,s)=>({...n,i:s,done:i.leg(n),tier:se[n.prize].tier}));return Wu.map((n,s)=>{const r=e.filter(a=>a.arena===s).sort((a,l)=>l.tier-a.tier),o=r.filter(a=>a.done<a.legs);return{all:r,open:o,color:o.length?Vr[o[0].tier]:null}})}function U3(i){return`<svg class="chart" viewBox="0 0 600 530" aria-hidden="true">
    <defs>
      <pattern id="sea" width="57" height="50" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
        <path d="M0 0H57V50" stroke="#dbffff" stroke-opacity=".11" stroke-width="2" fill="none"/>
      </pattern>
      <linearGradient id="mica" x2="30%" y2="100%"><stop stop-color="#ffe4a5"/><stop offset="1" stop-color="#d49f66"/></linearGradient>
      <g id="land">${C3.map(([e,n])=>`<path d="${n}" fill="${L3[e]||"url(#mica)"}" ${e===i?'class="selected-state"':""} data-region="${e}"/>`).join("")}</g>
      <path id="wave" d="M-16 0q4 4 8 0t8 0t8 0t8 0m-24 6q4 4 8 0t8 0" fill="none" stroke="#8adecd" stroke-width="2.4"/>
    </defs>
    <path d="M0 0H600V530H0Z" fill="url(#sea)"/>
    <g opacity=".53"><use href="#wave" x="49" y="295"/><use href="#wave" x="140" y="441"/><use href="#wave" x="349" y="360"/><use href="#wave" x="531" y="265"/><use href="#wave" x="301" y="32"/></g>
    <g stroke-linejoin="round"><use href="#land" stroke="#5db5ac" stroke-opacity=".26" stroke-width="20" y="4"/>
      <use href="#land" stroke="#093147" stroke-width="6" y="8"/><use href="#land" stroke="#a86744" stroke-width="3" y="5"/>
      <use href="#land" stroke="#fff2bf" stroke-width="4"/><use href="#land" stroke="#aa704d" stroke-width="1.15"/></g>
    <g transform="translate(536 404)" fill="#ffd48a"><circle r="25" fill="none" stroke="#9ac9ba" stroke-width="2"/><circle r="30" fill="none" stroke="currentColor" stroke-dasharray="1 5" stroke-width="3"/>
    <path d="M0-32L7-6 26 0 7 6 0 29-7 6-26 0-7-6Z"/><path fill="#d87441" d="M0-32V0L7-6M0 0V29L-7 6"/><circle r="4" fill="#163648"/>
    <text y="-41" font-family="Barlow" font-weight="800" font-size="18" text-anchor="middle">N</text></g>
    <g fill="#ade2d8" font-family="Barlow" font-size="13" font-weight="800" letter-spacing="3.5" opacity=".84"><text x="56" y="461">ARABIAN</text><text x="84" y="478">SEA</text><text x="370" y="384">BAY OF</text><text x="366" y="401">BENGAL</text></g>
    ${Wu.map(([e,n],s)=>{const[r,o]=$u[s];return`<g><path d="M${e} ${n}L${r} ${o}" stroke="#203347" stroke-width="5"/><path d="M${e} ${n}L${r} ${o}" stroke="#fff2c6" stroke-width="2" stroke-dasharray="6 4"/><circle cx="${e}" cy="${n}" r="7" fill="#21354a" stroke="#ffe8ac" stroke-width="2.7"/><circle cx="${e}" cy="${n}" r="3.5" fill="#ffb53e"/></g>`}).join("")}
  </svg>`}function Yc(i,t,e=Te(),n=!1){const s=D3(i,e),r=$u.map(([a,l],c)=>{const{open:h,color:f,all:p}=s[c],m=p.map(x=>se[x.prize].name+", "+Hr[x.tier]+(x.done>=x.legs?" claimed":"")).join(" · ")||"No hunt today";return`<button type="button" class="pin ${f?"lit":""}" data-do="pin${c}" style="--x:${a/6}%;--y:${l/5.3}%;--color:${f||"#809f9d"}" aria-pressed="${c===t}" aria-label="${P3[c]}${c?"":" · Old Street"} · ${m}">
      <span class="stamp">${aa(c)}</span><b>${I3[c]}</b>
      <span class="badges">${h.map(x=>`<i style="--rarity:${Vr[x.tier]}">${Oe(x.prize,80)}</i>`).join("")}</span>
      <span class="chosen">${Qe("check")}</span>
    </button>`}).join("");Rn(`<div class="atlas-map"><strong>INDIA</strong>${U3(t)}${r}</div><section class="atlas-info">
    <div class="eyebrow">${n?"Friends · Host picks":"Hunt map"} · 6 courts</div>
    <div id="visitInfo" aria-live="polite"></div>
    <div class="atlas-key"><span>Hunt glow · Resets 00:00 UTC</span><div>${Hr.map((a,l)=>`<b style="color:${Vr[l]}">◆ ${a}</b>`).join("")}</div></div>
    <small class="credit">Simplified game map · Survey of India via indian_admin_boundaries (CC0)</small>
  </section>`,An(n?"netLobby":"home",n?"Back to room":"Back to menu","close")),dt("modal").firstElementChild.classList.add("atlas");function o(a){const l=je[a],c=s[a];dt("visitInfo").innerHTML=`<h2>${a?l.name:"Old Street"}</h2><div class="place">${a?l.place:"Fictional court · Maharashtra"}</div>
      <div class="pin-actions">${n?kt("netPick"+a,"Set court","check","gold"):kt("playAt"+a,"Play","solo","gold")+kt("visit"+a,"Look around","","light")}</div>
      <div class="pin-visitors">${c.all.map(h=>`<div>${Oe(h.prize)}
       <span><b>${se[h.prize].name}</b><small style="color:${Vr[h.tier]}">${Hr[h.tier]} · ${h.name}</small>
       <small>${h.legs>1?"Stage "+Math.min(h.done+1,h.legs)+"/"+h.legs+" · ":""}${xo[Math.min(h.level,h.level-h.legs+1+h.done)]}</small></span>
       ${h.done>=h.legs?"<em>Won</em>":n?"":kt("hunt"+h.i,"Hunt","","mint")}</div>`).join("")||'<div class="quiet">No visiting rival here today.</div>'}</div>`,Ci(),document.querySelectorAll(".chart path[data-region]").forEach(h=>h.classList.toggle("selected-state",h.getAttribute("data-region")===String(a)))}o(t);for(const a of document.querySelectorAll(".pin")){const l=Number(a.dataset.do.slice(3));a.onpointerenter=c=>{c.pointerType==="mouse"&&o(l)},a.onfocus=()=>o(l),a.onclick=()=>{document.querySelector(".pin[aria-pressed=true]")?.setAttribute("aria-pressed","false"),a.setAttribute("aria-pressed","true"),o(l)}}}class Va{constructor(){U(this,"readyState",0);U(this,"handle","");U(this,"onopen");U(this,"onclose");U(this,"onmessage");U(this,"hasPoll",!1);U(this,"error","");queueMicrotask(()=>{this.readyState===0&&(this.readyState=1,this.onopen?.())})}send(t){this.post(t)}async post(t){if(this.readyState!==1)return;const e=!t;e&&(this.hasPoll=!0);try{const n=await fetch("/rooms/sync",{method:"POST",mode:"same-origin",credentials:"omit",cache:"no-store",headers:{"Content-Type":"application/json","X-Gaddha":String(To),...this.handle?{"X-Room-Channel":this.handle}:{}},body:t,keepalive:!!t,signal:AbortSignal.timeout(e?15e3:8e3)});if(!n.ok){this.error=n.status===403?"Server rejected the connection. "+(await n.text()).slice(0,76):"Room server returned HTTP "+n.status,this.finish(n.status===410?4001:1006);return}const s=await n.json();if(this.readyState!==1)return;this.handle=s.handle;for(const r of s.messages??[]){if(this.readyState!==1)return;this.onmessage?.({data:r})}if(s.code){this.finish(s.code);return}e&&(this.hasPoll=!1),!this.hasPoll&&this.readyState===1&&this.post("")}catch{this.finish(1006)}}finish(t){this.readyState!==3&&(this.readyState=3,this.onclose?.({code:t}))}close(){this.readyState===1&&this.handle&&this.send('{"type":"disconnect"}'),this.finish(1e3)}}const N3=()=>/^https?:$/.test(location.protocol)&&!!document.querySelector(`meta[name="gaddha-rooms"][content="${To}"]`),ul="gaddha-seat-v"+To,Nr=()=>/^#join=([A-HJ-NP-Z2-9]{8})$/.exec(location.hash)?.[1]??"",Bi=i=>i.replace(/[<>&"']/g,""),In=i=>{const t=document.getElementById("netStatus");t&&(t.textContent=i)},Cr=(i,t="home")=>{Rn(i+(i.includes('id="netStatus"')?"":'<div id="netStatus" role="status"></div>'),t?An(t,"Close","close"):""),dt("modal").firstElementChild.classList.add("friends"),Ci()};function Ef(){Nr()&&history.replaceState(null,"",location.pathname+location.search)}function Tf(i,t){return Bi(i)+(t?" · You":"")}class k3{constructor(t,e,n){U(this,"enabled",N3());U(this,"progress");U(this,"onState");U(this,"onHome");U(this,"ws");U(this,"fallback",!1);U(this,"key");U(this,"s");U(this,"board");U(this,"me",-1);U(this,"pending",!1);U(this,"retry",0);U(this,"retryTimer",0);U(this,"connected",!1);U(this,"picking",!1);U(this,"confirming",!1);this.progress=t,this.onState=e,this.onHome=n}get mine(){return this.connected&&!this.pending&&!this.confirming&&this.board?.active===this.me&&this.board.phase==="aim"}init(){if(this.enabled){try{const t=JSON.parse(sessionStorage.getItem(ul)||"null");if(t&&(!Nr()||Nr()===t.code)&&/^[A-Z2-9]{8}$/.test(t.code)&&typeof t.token=="string"){this.key=t,this.reconnect();return}}catch{}Nr()&&this.entry()}}entry(t=""){if(!this.enabled)return;const e=this.progress();Cr(Ge("Private rooms · 2–6 players","Play with friends")+`<label>Display name<input id="netName" placeholder="Your nickname" maxlength="16" autocomplete="off" spellcheck="false"></label>
      <div class="net-kit">${e.lineup.map(n=>Oe(n)).join("")}<span>${se[e.lineup[0]].name}<small>Striker + two in the bank</small></span></div>
      ${kt("netCreate","Create room","two","gold wide")}
      <div class="or">or join a friend</div>
      <div class="join"><input id="netCode" autocomplete="off" spellcheck="false" maxlength="10" aria-label="Invite code" placeholder="Invite code" value="${Nr()}">${kt("netJoin","Join","next","mint")}</div>
      <div id="netStatus" role="status"></div>
      <small class="explain">One player per device or tab. No aim guide. All prizes stay in the match. Change your set in Collection.</small>`),In(t),dt("netName").onkeydown=n=>{n.key==="Enter"&&dt("netCode").focus()},dt("netCode").onkeydown=n=>{n.key==="Enter"&&this.action("netJoin")}}lobby(){const t=this.s;this.picking=!1;const e=this.me===t.host,n=t.seats[this.me].ready,s=t.seats.length>=2&&t.seats.every(o=>o.ready&&o.online),r=e?"Changing court resets readiness.":"Your host picks the court and starts.";Cr(`<div class="eyebrow">Invite code · ${t.seats.length}/6 players</div><h2 class="code">${t.code}</h2>
      <div class="row clipboard">${kt("netCode","Copy code","","light")}${kt("netLink","Copy link","","light")}</div>
      <div class="net-court"><span class="mini">${aa(t.arena)}</span><b>${je[t.arena].name}</b>${e?kt("netAtlas","Map","aim","light"):""}</div>
      <div class="seats">${this.rows()}</div>
      <div class="row startrow">${kt("netReady",n?"Ready ✓":"Ready up","",n?"cream":"mint")}${e?`<button class="gold" data-do="netStart" ${s?"":"disabled"}>Start match</button>`:""}</div>
      <div id="netStatus" role="status"></div>
      <small class="explain"><span title="${this.ws instanceof Va?"HTTP polling":"WebSocket"}">Connected</span> · ${r} Lobby closes in ${Math.ceil(t.remaining/6e4)} min. Rejoin within 45 seconds of disconnecting.</small>
      ${kt("netLeave","Leave room","","light exit-room")}`,""),s||In(t.seats.length<2?"Share the code to invite a friend.":"Waiting for everyone to be ready.")}rows(){const t=this.s,e=this.board;return t.seats.map((n,s)=>{const r=e?e.gone[s]?"Out":e.phase==="end"&&e.winner===s?"Winner":n.online?"In play":"Offline":n.online?n.ready?"Ready":"Waiting":"Offline";return`<div style="--team:${dc[s]}"><strong>${s+1}</strong>${Oe(n.set[0])}<span>${Tf(n.name,s===this.me)}<small>${t.host===s?"Host · ":""}${e?e.secured[s].length+" won":se[n.set[0]].name}</small></span><i>${(e?e.gone[s]?[]:e.bank[s]:n.set.slice(1)).map(o=>Oe(o)).join("")}</i><b>${r}</b></div>`}).join("")}send(t){return this.ws?.readyState!==1?!1:(this.ws.send(JSON.stringify(t)),!0)}move(t){if(!this.mine)return;const e=this.board;this.pending=this.send({type:t?"shot":"bitta",version:e.version,turn:e.turn,shot:t,focus:e.focus})}reconnect(){if(this.key){if(this.connected=!1,this.pending=!1,this.confirming=this.picking=!1,Cr(Ge("Friends","Reconnecting…")+"<p>The match clock continues. Your seat is held for 45 seconds.</p>"+kt("netLeave","Leave room","","light wide"),""),++this.retry>24){this.clear(),this.onHome(),this.entry("Could not reconnect. Check your network and try again.");return}this.connect({type:"resume",code:this.key.code,token:this.key.token})}}connect(t){if(!this.enabled)return;let e=!1;const n=this.ws=this.fallback?new Va:new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/rooms"),s=setTimeout(()=>{n===this.ws&&!this.connected&&n.close()},8500);n.onopen=()=>{n===this.ws&&(e=this.send({...t,protocol:To}))},n.onclose=r=>{if(clearTimeout(s),n===this.ws){if(this.ws=void 0,this.connected=!1,!this.fallback&&!e&&r.code===1006){this.fallback=!0,this.connect(t);return}if(r.code===4001){this.clear(),this.onHome(),this.entry("Room expired. Create a new one.");return}this.key?this.retryTimer=window.setTimeout(()=>this.reconnect(),Math.min(2300,360+this.retry*310)):In(n instanceof Va&&n.error||"Room server unavailable. Please retry.")}},n.onmessage=r=>{if(n!==this.ws)return;const o=JSON.parse(r.data);if(o.type==="error"){if(this.pending=!1,o.message==="Seat still connected."){n.close();return}this.connected?this.board?dt("goal").textContent=o.message:In(o.message):this.key?(this.clear(),this.onHome(),this.entry(o.message)):(this.ws=void 0,n.close(),In(o.message));return}if(o.type==="seat"){this.connected=!0,clearTimeout(s),this.key={code:o.code,name:o.name,token:o.token};try{sessionStorage.setItem(ul,JSON.stringify(this.key))}catch{}Ef();return}if(o.type!=="state"||!this.key||o.code!==this.key.code||o.seq<=(this.s?.seq??0))return;const a=o,l=this.s,c=!l||l.game?.version!==a.game?.version||l.game?.phase!==a.game?.phase||l.game?.huntOpen!==a.game?.huntOpen||this.retry>0,h=this.retry>0;if(this.retry=0,this.s=a,this.me=a.seats.findIndex(f=>f.name===this.key.name),a.game){this.picking=!1,c&&(this.pending=!1);const f=this.board??(this.board=new Hn(a.seats,a.arena)),p=f.focus;f.sync(structuredClone(a.game)),!c&&this.me===f.active&&f.hunting&&f.world.balls[p]?.live&&(f.focus=p),f.phase==="end"&&(this.confirming=!1);const m=a.seats.some((x,g)=>x.online!==l?.seats[g]?.online);this.onState(f,a,c),f.phase!=="end"&&!this.confirming&&(c||m)&&this.hud(),f.phase==="end"&&(dt("hud").hidden=!0),h&&f.phase==="aim"&&(dt("goal").textContent="Reconnected · "+dt("goal").textContent)}else(!this.picking||a.host!==this.me)&&(this.lobby(),h&&In("Reconnected · Ready when you are."))}}hud(){const t=this.s,e=this.board,n=e.phase==="aim";dt("menu").hidden=!0,dt("modal").hidden=!0,dt("hud").inert=!1,dt("hud").hidden=e.phase==="end",dt("score").className="online",dt("pause").innerHTML=An("netOptions","Room details","two"),dt("transfer").replaceChildren();const s=e.active===this.me?"You":Bi(e.name());dt("score").innerHTML=`<div class="net-roster">${t.seats.map((o,a)=>{const l=Tf(o.name,a===this.me),c=this.mine&&e.hunting&&a!==e.active&&!e.gone[a],h=l+" · "+(e.gone[a]?"Out":e.bank[a].length+" banked · "+e.secured[a].length+" won");return`<button style="--team:${dc[a]}" data-do="netFocus${a}" class="${a===e.active?"playing":""} ${e.gone[a]?"out":""}" ${c?"":"disabled"} aria-pressed="${e.hunting&&a===e.focus}" aria-label="${c?"Face ":""}${h}" title="${h}">
        ${Oe(o.set[0],80)}<span class="pname">${a+1} ${this.me===a?"You":Bi(o.name)}</span><small>${e.gone[a]?"Out":o.online?`<i></i><i></i><em>${e.secured[a].length}</em>`:"Away"}</small></button>`}).join("")}</div><div id="clock">${n?Math.ceil(e.time):"•"}</div>`,t.seats.forEach((o,a)=>document.querySelectorAll(".net-roster button:nth-child("+(a+1)+") i").forEach((l,c)=>l.classList.toggle("full",e.bank[a].length>c)));const r=e.resetting?"Pit return":e.opening?"Toss "+(e.toss+1)+"/"+(e.toss+e.remaining().filter(o=>!e.threw[o]).length):e.qualifying?"Qualifying · Sink first":e.bonus?"Bonus":"Hunt";dt("goal").hidden=!n,dt("goal").textContent=s+" · "+r+(e.hunting?" · Facing "+Bi(e.name(e.focus)):"")+(t.seats[e.active].online?"":" · Offline"),dt("aim").hidden=!this.mine,dt("loft").hidden=!e.tossing,dt("bitta").hidden=!e.bitta,dt("tip").hidden=!1,dt("tip").textContent=e.resetting?"Free return · Auto-toss at zero":e.opening?"Aim for the pit · No guide":e.qualifying?"Sink your own striker · No captures yet":e.bitta?"Bitta available · Or flick":t.seats.length>2?"Tap a rival above to face them":"Hit to claim · No guide",dt("message").hidden=e.phase!=="report",e.phase==="report"&&(dt("message").innerHTML="<b>"+Bi(e.result)+"</b><span>"+Bi(e.detail)+"</span>"),Ci()}results(t){Cr(Ge("Friends · Match only",Bi(this.board.result))+`<p>${Bi(this.board.detail)}. Your collection is safe.</p><div class="seats">${this.rows()}</div>
       <div class="row startrow">${t?kt("watch","Replay","replay"):""}${kt("netLeave","Main menu","","gold")}</div>`,"")}options(){this.confirming=!0,Cr(Ge("Clock still running","Room "+this.s.code)+`<div class="seats">${this.rows()}</div>
      <p>Toss once each. Deepest pot hunts first. Exact ties go to the last tied thrower. If all miss, closest tries first, then play goes clockwise. No captures until someone sinks their own striker. They hunt first and everyone can hunt from then on.</p><p>In Hunt, tap a rival to face them. A direct hit takes one bank marble and earns a bonus. Hit an empty bank to eliminate.</p>
      <small class="explain">Play continues clockwise. Reconnect in 45 seconds or forfeit. Leaving now forfeits immediately.</small>
      <div class="row startrow">${kt("netResume","Resume","","gold")}${kt("netLeave","Forfeit","","light")}</div>`,"netResume")}clear(){clearTimeout(this.retryTimer),this.connected&&(this.send({type:"leave"}),this.ws instanceof Va&&(this.ws.handle=""));const t=this.ws;this.ws=void 0,t?.close(),this.s=void 0,this.board=void 0,this.key=void 0,this.pending=this.picking=this.confirming=this.connected=!1,this.retry=0,this.me=-1;try{sessionStorage.removeItem(ul)}catch{}Ef(),dt("score").className="",dt("pause").innerHTML=An("pause","Pause game","pause")}action(t){if(!this.enabled)return;if(t==="friends"){this.entry();return}if(t==="netLeave"){this.clear(),this.onHome();return}if(t==="netCreate"||t==="netJoin"){if(this.ws)return;const n=dt("netName").value.trim(),s=dt("netCode").value.toUpperCase().replace(/[ -]/g,"");if(!n)return In("Enter a nickname first.");if(t==="netJoin"&&!/^[A-HJ-NP-Z2-9]{8}$/.test(s))return In("Enter the 8-character invite code.");const r=this.progress();In("Connecting…"),this.connect({type:t==="netCreate"?"create":"join",name:n,code:s,arena:r.arena,set:r.lineup});return}const e=this.s;if(e){if(t==="netOptions"&&this.options(),t==="netResume"&&(this.confirming=!1,this.hud()),t==="netCode"||t==="netLink"){const n=t==="netCode"?e.code:location.origin+"/#join="+e.code;navigator.clipboard?.writeText?navigator.clipboard.writeText(n).then(()=>In("Copied!"),()=>In(n)):In(n)}t==="netReady"&&this.send({type:"ready",ready:!e.seats[this.me].ready,arena:e.arena}),t==="netStart"&&this.send({type:"start"}),t==="netAtlas"&&(this.picking=!0,Yc(this.progress(),e.arena,Te(),!0)),t==="netLobby"&&this.lobby(),t.startsWith("netPick")&&(this.picking=!1,this.send({type:"arena",arena:Number(t.at(-1))})),t.startsWith("netFocus")&&this.mine&&this.board?.hunting&&(this.board.focus=Number(t.at(-1)),this.hud())}}}class F3{constructor(){U(this,"supported",typeof navigator<"u"&&typeof navigator.vibrate=="function");U(this,"enabled",!1);U(this,"last",-1/0);try{this.enabled=this.supported&&localStorage.getItem("gotya-haptics")==="on"}catch{}}toggle(){if(this.supported){this.enabled=!this.enabled;try{localStorage.setItem("gotya-haptics",this.enabled?"on":"off")}catch{}this.enabled&&this.pulse(9)}}pulse(t){if(!this.enabled||!this.supported||document.hidden)return;const e=performance.now();if(!(e-this.last<130)){this.last=e;try{navigator.vibrate(t)}catch{}}}}class Xu{constructor(t,e,n,s,r){U(this,"start",-1);U(this,"finish",-1);U(this,"inside",[]);U(this,"skipping",[]);U(this,"game");U(this,"seat");U(this,"sound");U(this,"touch");this.game=t,this.seat=e,this.sound=n,this.touch=s;const o=t.world.arena??0,a=()=>t.mode==="local"||t.active===this.seat;t.onContact=({s:l})=>{this.start!==t.turn&&(this.start=t.turn,this.inside=t.world.balls.map((c,h)=>h!==t.active&&Fn(c)),this.skipping.length=0,n.play("flick",.19+.54*l.power,.91+.24*l.power),r.kick(l.power,t.current),a()&&l.power>.22&&s.pulse(Math.round(4+6*l.power)))},t.onRoll=(l,c)=>{if(r.tracks.sample(l,c),o===5)for(let h=0;h<l.length;h++){const f=l[h],p=f.live&&!f.out&&f.vy>.12&&f.vy<=.91&&!!vc(f.x,f.z);p&&!this.skipping[h]&&n.play("pebble",.12+.29*f.vy,1+f.vy*.22),this.skipping[h]=p}},t.onSound=l=>{n.impact(l,o),l.force>.28&&r.burst(l),a()&&l.pair?.includes(t.striker)&&l.force>1.4&&s.pulse(Math.round(6+6*Bt(l.force/7)))}}settled(){const t=this.game;if(t.phase!=="end"&&t.phase!=="report"||this.finish===t.turn||this.start!==t.turn)return!1;this.finish=t.turn;const e=t.world.balls.some((r,o)=>!this.inside[o]&&Fn(r)),n=t.phase==="end"&&(t.mode==="local"||t.winner===this.seat),s=t.mode==="local"||t.active===this.seat;return e&&this.sound.play("sink",.68),t.claim&&this.sound.play("claim",.52,1,e?.115:0),n&&this.sound.play("win",.72,1,t.claim||e?.22:0),n?this.touch.pulse(22):s&&(t.claim||e)&&this.touch.pulse(t.claim?16:12),n}}function O3(i,t,e){const n=t===1||t===2,s=1024,r=document.createElement("canvas");r.width=r.height=s;const o=r.getContext("2d");if(typeof o.createImageData!="function")return;const a=o.createImageData(s,s);if(!a?.data)return;const l=new Float32Array(s*s),c=a.data,h=parseInt(qi[t].albedo.slice(1),16),f=h>>16,p=h&255,m=h>>8&255;for(const u of[4,9,19,43,98,225,479]){const v=Float32Array.from({length:(u+1)**2},()=>e()-.5),_=s/u,M=Math.pow(_,.45);for(let b=0;b<s;b++){const w=b/_,C=Math.floor(w),I=w-C,T=I*I*(3-2*I);for(let A=0;A<s;A++){const k=A/_,z=Math.floor(k),X=k-z,et=X*X*(3-2*X),nt=z+C*(u+1);l[b*s+A]+=((v[nt]*(1-et)+v[nt+1]*et)*(1-T)+(v[nt+u+1]*(1-et)+v[nt+u+2]*et)*T)*M}}}for(let u=0;u<s;u++)for(let v=0;v<s;v++){const _=u*s+v,M=_*4,b=(v+.5)/s*30-15,w=(u+.5)/s*30-15,C=l[_],I=l[_-1]+l[_-s]-l[_+1]-l[_+s]||0,T=(e()-.5)*(t===1?10:15);let A=C*(n?1.16:2.38)+I*(n?3.8:5.9)+T+fs(t,b,w)*84,k=0;if(n){k=t===1?ys(b,w):0;const X=t===1?w*20+b*4.1+1.55*Math.sin(b*2.1+w*1.4):w*24+b*6+2.94*Math.sin(b*1.22-w*.59),et=X+C*.13+.52*Math.sin(.41*X),nt=(.61+.38*Math.sin(b*1.3+w*.95+C*.24))*(1-k);if(A+=(Math.sin(et)+.43*Math.sin(2*et-.4))*nt*(t===1?9:17),t===1){const st=w-_l(b);A+=Math.cos(st*13+C*.24)*Math.max(0,1-Math.abs(st)*1.7)*6,A-=k*56}}t===3&&(A-=lr(b,w)*33),t===4&&(A+=Math.cos(b*8-w*3+C*.57)*2);const z=1-Math.min(t===1?.15:.27,Math.max(0,(Math.hypot(b,w)-7.3)*.032));c[M]=(f+A*(t===3?1.28:1)-k*9)*z,c[M+1]=(m+A)*z,c[M+2]=(p+A*(t===3?.78:.94)+k*7)*z,c[M+3]=255}o.putImageData(a,0,0),i.drawImage(r,-15,-15,30,30);const x=(u,v,_,M,b,w)=>{i.beginPath(),i.ellipse(u,v,_,M,b,0,Math.PI*2),i.fillStyle=w,i.fill()},g=(u,v,_,M,b,w)=>{x(u+_*.23,v+_*.28,_*1.19,_*.84,M,"#26161f51"),x(u,v,_,_*.79,M,b),x(u-_*.14,v-_*.21,_*.91,_*.61,M,w),x(u-_*.29,v-_*.4,_*.46,_*.19,M,"#fff8e760")},d=[1,.45,.63,.94,.65,1.55][t];for(let u=0;u<(t===5?710:430);u++){const v=(e()-.5)*24.6,_=(e()-.5)*24.6;if(!(Dn(v,_)<1.76))for(let M=0;M<3+u%6;M++){const b=v+(e()-.5)*.79,w=_+(e()-.5)*.49,C=(.009+Math.pow(e(),3)*.056)*d*(Dn(b,w)<5?.69:1.27),I=[["#433934","#686059","#9c9184"],["#85796a","#fff9f2","#ac9a89"],["#895031","#e2aa6f","#af7746"],["#622e20","#b85834","#df8c51"],["#604835","#978061","#d4b77d"],["#3f4245","#8d8b88","#c3b7a2"]][t];g(b,w,C,e()*3,I[0],I[1+(M&1)])}}if(i.save(),i.lineCap="round",t===0)for(let u=0;u<70;u++){let v=e()*23-11.5,_=e()*23-11.5,M=e()*6.28;if(!(Dn(v,_)<2.3)){i.beginPath(),i.moveTo(v,_);for(let b=0;b<9;b++)M+=e()*1.6-.8,v+=Math.cos(M)*.18,_+=Math.sin(M)*.18,i.lineTo(v,_),b%4===1&&(i.lineTo(v+Math.cos(M+1)*.22,_+Math.sin(M+1)*.22),i.moveTo(v,_));i.strokeStyle="#f2d9bc43",i.lineWidth=.032,i.stroke(),i.translate(.012,.021),i.strokeStyle="#362e2c88",i.lineWidth=.019,i.stroke(),i.translate(-.012,-.021)}}if(t===1){for(let u=0;u<196;u++){const v=e()*23-11.5,_=_l(v)+(e()-.5)*.44;x(v,_,.025+.083*e(),.011+.008*e(),.2*Math.cos(v),"#fcfaf57a")}for(let u=0;u<86;u++){const v=e()*23-11.5,_=e()*23-11.5;if(!(Dn(v,_)<2.3)){i.save(),i.translate(v,_),i.rotate(6*e()),i.beginPath(),i.moveTo(0,.043),i.arc(0,.043,.086,3.82,5.52),i.closePath(),i.fillStyle="#fff9e8cf",i.fill(),i.strokeStyle="#99857a88",i.lineWidth=.009,i.stroke();for(const M of[-1,0,1])i.beginPath(),i.moveTo(0,.04),i.lineTo(.031*M,-.032),i.stroke();i.restore()}}}if(t===2)for(let u=0;u<406;u++){const v=e()*25-12.5,_=e()*25-12.5;if(!(Dn(v,_)<2.2)){i.save(),i.translate(v,_),i.rotate(-.33+.1*e());for(let M=0;M<3;M++)i.beginPath(),i.moveTo(-.54,0),i.quadraticCurveTo(-.07,.13,.56,-.03),i.strokeStyle="#80472331",i.lineWidth=.017,i.stroke(),i.translate(0,-.027),i.strokeStyle="#fff0b866",i.lineWidth=.014,i.stroke(),i.translate(.01,.188);i.restore()}}if(t===4)for(let u=0;u<266;u++){const v=e()*24-12,_=e()*24-12;if(!(Dn(v,_)<2.15)){i.save(),i.translate(v,_),i.rotate(e()*6.28);for(let M=0;M<1+u%3;M++){const b=.09+.36*e();i.fillStyle="#7955297b",i.fillRect(.017,.012,b,.032),i.fillStyle=M?"#efcc83":"#d6a452",i.fillRect(0,0,b,.024),i.fillStyle="#fff5bb",i.fillRect(.008,0,b*.53,.01),i.translate(.07,.055),i.rotate(e()-.5)}i.restore()}}if(t===5)for(const[u,v,_]of xl){const M=(u+v)*.74;x(u+.04,v+.05,_*1.27,_*1.14,M,"#47393156"),x(u,v,_*1.02,_*.98,M,"#544d48");const b=i.createLinearGradient(u-_*.62,v-_*.75,u+_*.5,v+_*.8);b.addColorStop(0,"#cec7b6"),b.addColorStop(.17,"#aaa79f"),b.addColorStop(.66,"#7b7976"),b.addColorStop(1,"#555658"),i.beginPath(),i.ellipse(u-.012,v-.025,_*.973,_*.905,M,0,Math.PI*2),i.fillStyle=b,i.fill();for(let w=0;w<24;w++){const C=e()*6.28,I=_*Math.sqrt(e())*.82;x(u+I*Math.cos(C),v+I*Math.sin(C),e()*.025,.009,M,w%2?"#362e2938":"#f7f5eb66")}i.beginPath(),i.arc(u,v,_*.79,3.53,4.56),i.lineWidth=.017,i.strokeStyle="#f6eac587",i.stroke(),g(u-_,v+_*.72,.067,M,"#62594d","#9b8a79")}i.restore()}const{sin:kn,cos:dn,PI:ho}=Math,ms=ho*2,fo=["#ba7042","#9b5437","#c58052","#ad6333","#975434","#bf7e52"],Af=[["#2e9d95","#ea6847","#f8c042"],["#f16a46","#1995aa","#fff3bf"],["#a32f53","#139598","#ffb32c"],["#0c8480","#ea6439","#fff3c7"],["#153e63","#c8375e","#f5af31"],["#cb4434","#285878","#f1c050"]],ln="#222636",Pr="#332332",tr="#fff2c7";class B3{constructor(t){U(this,"batch");this.batch=t}block(t,e,n,s,r,o,a){const l=t-s/2,c=t+s/2,h=e-r/2,f=e+r/2,p=n+o/2,m=n-o/2,x=this.batch;x.quad([l,h,p],[c,h,p],[c,f,p],[l,f,p],a),x.quad([l,f,m],[c,f,m],[c,h,m],[l,h,m],a,.76),x.quad([l,f,p],[l,f,m],[c,f,m],[c,f,p],a,1.24),x.quad([l,h,p],[c,h,p],[c,h,m],[l,h,m],a,.59),x.quad([l,h,p],[l,h,m],[l,f,m],[l,f,p],a,.78),x.quad([c,h,p],[c,f,p],[c,f,m],[c,h,m],a,.84)}taper(t,e,n,s,r,o,a,l,c=7,h=!0){const f=(p,m)=>{const x=p*ms/c,g=m?a:1;return[t+s*dn(x)*g,e+(m?r:0),n+o*kn(x)*g]};for(let p=0;p<c;p++){const m=f(p,!1),x=f(p+1,!1),g=f(p,!0),d=f(p+1,!0);this.batch.quad(m,x,d,g,l,.87-.25*dn(ms*(p+.5)/c)),h&&this.batch.triangle(g,d,[t,e+r,n],l,1.2)}}egg(t,e,n,s,r,o,a,l=7){this.taper(t,e-r,n,s*.47,r,o*.47,2.11,a,l,!1),this.taper(t,e,n,s,r,o,.49,a,l)}shadow(t,e,n){for(let s=0;s<14;s++){const r=o=>[.09+t*dn(o*ms/14),.008,e*kn(o*ms/14)];this.batch.triangle(r(s),r(s+1),[.09,.008,0],n)}}}class qu extends B3{constructor(){super(...arguments);U(this,"joints",[]);U(this,"rootX",0);U(this,"rootY",0);U(this,"rootZ",0);U(this,"scale",1);U(this,"heading",0)}part(e){const n=this.batch.start;e();const s={first:n,last:this.batch.start,x:0,y:0,z:0,a:0};return this.joints.push(s),s}pose(e,n){const s=dn(this.heading),r=kn(this.heading),o=this.scale;for(let a=0;a<this.joints.length;a++){const l=this.joints[a],c=dn(l.a),h=kn(l.a);for(let f=l.first;f<l.last;f+=3){const p=(e[f]*c-e[f+1]*h+l.x)*o,m=(e[f+2]+l.z)*o;n[f]=this.rootX+s*p-r*m,n[f+1]=this.rootY+(e[f+1]*c+e[f]*h+l.y)*o,n[f+2]=this.rootZ+r*p+s*m}}}head(e,n,s,r,o){const a=this.batch.id,l=fo[(a+r)%fo.length];this.taper(e,n-.18,s,.078,.135,.082,.89,l),this.egg(e,n,s,.142,.167,.133,l),this.egg(e-.034,n+.093,s,.151,.107,.143,Pr),this.egg(e+.135,n-.018,s,.034,.029,.032,l,5);for(const c of[-1,1])this.egg(e-.025,n-.012,s+c*.13,.034,.041,.029,l,5),this.block(e+.102,n+.02,s+c*.09,.021,.022,.019,Pr);r?(this.egg(e-.145,n+.073,s,.084,.085,.077,Pr,6),this.taper(e-.154,n-.266,s,.048,.306,.052,1.65,Pr),this.taper(e-.155,n-.184,s,.068,.047,.068,1,o)):a===1?(this.taper(e,n+.12,s,.266,.027,.248,.99,"#f7d287",10),this.taper(e,n+.14,s,.168,.103,.167,.83,"#f2b453"),this.taper(e,n+.141,s,.174,.038,.175,1,"#c3402e")):a===4||a===2?(this.egg(e-.019,n+.156,s,.204,.137,.185,o),this.taper(e-.008,n+.112,s,.205,.044,.188,.96,a===2?"#e54927":"#ff9223"),this.egg(e-.02,n-.115,s,.142,.114,.141,Pr)):a===5&&(this.taper(e,n+.095,s,.182,.153,.181,1.04,"#583334"),this.taper(e,n+.135,s,.191,.083,.191,1,o),this.taper(e,n+.179,s,.196,.019,.194,1,"#126d66"))}}function $n(i,t,e,n,s,r=0){const o=i.start,a=i.id,l=new qu(i),c=Af[a][r],h=Af[a][2],f=a===3?tr:a===2?"#efb42f":a===5?"#2e354f":a===4?"#ffe6a4":"#244769",p=fo[(a+r)%fo.length];l.scale=(r?.902:.976)*(a===0?.95:1),l.rootY=.038,l.rootZ=n,l.part(()=>l.shadow(.355,.216,a===1?"#bc8552":a===5?"#5e5a59":"#7f4634"));const m=l.part(()=>{if(l.taper(0,-.083,0,.145,.257,.192,.885,c,8,!1),l.taper(0,.174,0,.128,.254,.17,1.163,c,8,!1),l.taper(.005,.428,0,.151,.088,.206,.54,c,8),!r&&a!==2&&a!==3&&a!==4&&l.taper(0,-.07,0,.149,.039,.196,.977,f,8),l.head(.032,.702,0,r,h),(r||a===2||a===3||a===4)&&(l.taper(-.015,-.246,0,.213,.353,.203,.67,a===3&&!r?tr:c,8),l.taper(-.015,-.235,0,.215,.036,.204,.972,h,8)),r||a===5||a===2){l.taper(.017,.46,0,.16,.083,.18,.91,h,8);for(const v of[-1,1]){const _=v*.19;i.quad([-.064,.508,_],[.07,.482,_],[.113,.192,_],[.042,.158,_],h,.93),i.quad([.042,.158,_],[.113,.192,_],[.109,.174,_],[.039,.14,_],tr)}}if(a===1||a===5)for(const v of[.322,.372])l.taper(0,v,0,.154,.019,.203,1,h,8,!1);a===5&&l.block(-.197,.225,0,.172,.399,.348,r?"#bd6337":"#22435f")}),x=[-1,1].map(v=>{const _=l.part(()=>l.taper(0,-.373,0,.067,.401,.075,1.32,f,7,!1)),M=l.part(()=>{l.taper(0,-.353,0,.049,.385,.057,1.35,a===1?p:f,7,!1),a===1&&l.taper(0,-.046,0,.086,.122,.083,1,f)}),b=l.part(()=>l.taper(.033,-.076,0,.122,.089,.062,.78,ln)),w=l.part(()=>{l.taper(0,-.28,0,.055,.237,.059,1.285,c,6,!1),l.taper(0,-.043,0,.071,.115,.076,.48,c,6),l.taper(0,-.258,0,.06,.035,.065,1.03,r||a===4?h:c,6,!1)}),C=l.part(()=>{l.taper(0,-.252,0,.041,.266,.043,1.32,a===5?c:p,6,!1),l.egg(.009,-.26,0,.051,.07,.051,p,6)});return _.z=M.z=b.z=.091*v,w.z=C.z=.208*v,{s:v,thigh:_,calf:M,foot:b,upper:w,hand:C}}),g=(t+e)*.5,d=(e-t)*.5,u=Math.round((e-t)/.55);i.bind("walker",o,(v,_,M)=>{const b=s+ms*v/(u*1.28),w=u*b+(r?.68:0),C=.772-.029*dn(2*w);l.rootX=g+d*(2/ho)*Math.asin(.994*kn(b)),l.heading=Math.atan2(.102*kn(b),dn(b)),m.y=C,m.a=-.035+.018*dn(2*w+.55),m.z=.018*kn(w);for(const{s:I,thigh:T,calf:A,foot:k,upper:z,hand:X}of x){const et=kn(w)*I,nt=dn(w)*I,at=d/(u*l.scale)*(et>=0?Math.asin(nt)*2/ho:nt),it=.077+(.12-.031*nt)*Math.max(0,-et),mt=Math.atan2(at,C-it),yt=Math.acos(Math.min(1,Math.hypot(at,C-it)/.724));T.y=C,T.a=mt+yt,A.x=.362*kn(T.a),A.y=C-.362*dn(T.a),A.a=mt-yt,k.x=at,k.y=it,k.a=-.15*Math.max(0,-et),z.x=.017,z.y=C+.416,z.a=-I*.343*dn(w-.12)-.108,z.z=X.z=.214*I+m.z,X.x=z.x+.263*kn(z.a),X.y=z.y-.263*dn(z.a),X.a=z.a+.345-.118*nt}l.pose(_,M)})}function z3(i){const t=new qu(i),e=i.id,n=e===4,s=e===5,r=n?"#da3c28":s?"#f2e1bd":"#249b9a",o=s?"#3b6683":"#f9ce66",a=i.start,l=-8.815,c=.053;t.part(()=>t.shadow(1.52,.506,s?"#514f50":n?"#7a4a32":"#65433e"));const h=t.part(()=>{if(t.block(0,.356,0,2.26,.175,.725,ln),n){t.block(.58,.662,0,1.16,.545,.768,r),t.block(.57,.941,0,1.21,.075,.77,"#fa6231"),t.block(1.183,.701,0,.052,.37,.65,ln),t.block(.887,1.22,-.194,.098,.707,.1,ln),t.block(.927,1.591,-.194,.181,.079,.101,"#6c4635"),t.block(-.67,.655,0,.34,.352,.4,ln),t.block(-.684,.981,0,.114,.476,.389,"#643222");for(const x of[-1,1]){t.block(-.723,1.036,x*.386,1.088,.094,.297,r),t.block(.594,.82,x*.39,1,.08,.039,tr),t.block(-.944,1.381,x*.347,.06,1.024,.069,ln),t.block(.039,1.357,x*.344,.044,.991,.044,ln),t.block(.383,.616,x*.392,.507,.168,.043,"#832e24");for(let g=0;g<5;g++){const d=.165+g*.099,u=x*.416;i.quad([d,.538,u],[d+.042,.538,u],[d+.079,.685,u],[d+.037,.685,u],"#ec6031")}t.block(-.2,.332,x*.457,.409,.066,.213,"#483732")}t.block(-.474,1.911,0,1.425,.112,1.01,"#ffdc85"),t.taper(-.431,.794,0,.146,.426,.17,1.15,"#168888"),t.head(-.399,1.4,0,0,"#ffb221"),t.block(-.223,1.103,0,.389,.116,.405,"#148276"),t.block(-.015,1.114,0,.072,.198,.414,ln)}else{const x=s?-1.252:-1.196,d=x-(s?-.087:-.244),u=s?.434:.258,v=.731,_=s?1.261:1.185,M="#254555",b=s?o:"#f8eed4";t.block(-.032,.504,0,2.643,.451,.953,r),t.block(1.014,.705,0,.601,.087,.903,r),t.block((d+u)*.5,_+.035,0,u-d+.109,.086,.91,b),i.quad([.808,v,-.454],[.808,v,.454],[u,_,.39],[u,_,-.39],"#507582"),i.quad([x,v,.454],[x,v,-.454],[d,_,-.39],[d,_,.39],M);for(const w of[-1,1]){const C=w*.454,I=w*.39,T=(A,k,z,X)=>{i.quad([A,v,w*.46],[A+z,v,w*.46],[k+z,_,w*.397],[k,_,w*.397],X)};i.quad([x,v,C],[.808,v,C],[u,_,I],[d,_,I],M),T(x,d,.086,r),T(-.648,-.633,.055,r),T(-.179,-.214,.074,r),T(.732,u-.076,.076,r),T(.113,-.094,.069,"#456779"),t.block(-.212,.723,w*.473,2.124,.046,.036,o),t.block(-.074,.395,w*.481,1.127,.088,.03,s?"#736759":"#16797c"),t.block(.689,.803,w*.514,.137,.094,.188,r);for(const A of[-.58,-.094])t.block(A,.629,w*.483,.12,.03,.024,ln);t.block(-1.337,.574,w*.44,.066,.195,.093,"#cd3829"),t.block(1.26,.64,w*.452,.115,.115,.056,tr)}if(t.block(1.307,.546,0,.052,.154,.396,ln),t.block(-1.356,.352,0,.14,.107,.963,"#838885"),s){t.block(-.343,1.388,0,1.58,.078,.782,ln),t.block(-.428,1.545,0,.974,.245,.66,"#b25a35");for(const w of[-.731,-.135])t.block(w,1.566,0,.068,.249,.678,tr);t.block(-1.331,.772,0,.156,.498,.48,ln)}}for(const x of[-1,1])t.block(n?1.22:1.3,.634,x*.306,.076,.115,.19,"#fff5a4");t.block(n?1.19:1.303,.36,0,.143,.119,.971,n?ln:"#bfcac9")}),f=[-1,1].map(x=>{const g=n?x<0?.479:.314:.274,d=t.part(()=>{for(const u of[-1,1]){const v=(_,M,b)=>[M*dn(_*ms/14),M*kn(_*ms/14),b*u];for(let _=0;_<14;_++)i.quad(v(_,g,.276),v(_+1,g,.276),v(_+1,g,.516),v(_,g,.516),ln,.85),i.quad(v(_,g,.516),v(_+1,g,.516),v(_+1,g*.52,.523),v(_,g*.52,.523),ln,_%2?.8:1.24),i.quad(v(_,g*.52,.523),v(_+1,g*.52,.523),v(_+1,g*.25,.529),v(_,g*.25,.529),n?"#ee9c28":"#bbc4be",_%2?.73:1.14),i.triangle(v(_,g*.25,.529),v(_+1,g*.25,.529),v(0,0,.54),n?"#864025":"#58636c")}});return d.x=x*(n?.744:.842),d.y=g,{w:d,rad:g}});t.rootZ=l,t.rootY=c;const p=s?-1:1;t.heading=p<0?ho:0;const m=n?2.14:s?2.65:3.22;i.bind("vehicle",a,(x,g,d)=>{const u=x*m+(n?9:s?8.25:9.42),v=u%32-12.8;t.rootX=p*Math.min(v,13.4),t.rootY=c-Math.min(3,Math.max(0,Math.abs(t.rootX)-10.31)*2.2),h.y=.014*kn(u*4.9)+.007*dn(u*8.18),h.a=.009*dn(u*5.13);for(const{w:_,rad:M}of f)_.a=-u/M;t.pose(g,d)})}function H3(i){const t=i.id;if(t===0&&($n(i,-5.87,2.1,-9.66,.83),$n(i,-6.87,1.1,-9.68,.83,1)),t===1&&($n(i,-6.05,6.84,-8.58,-.52),$n(i,-6.95,5.94,-8.59,-.52,1)),t===2){for(const[e,n,s]of[[-6.01,4.28,-11.28],[-1.88,3.86,-10.96],[1.88,3.86,-10.96],[6.01,4.28,-11.28]])i.banner(e,n,s,e<0?"#cb1e51":"#018798");$n(i,-6.76,6.35,-8.651,.22,1),$n(i,-7.6,5.51,-8.654,.22)}t===3&&($n(i,-6.1,6.5,-8.575,.74,1),$n(i,-7,5.6,-8.56,.74)),t===4&&$n(i,-6.1,.51,-9.81,-.15,1),t===5&&($n(i,-6.4,6.87,-9.673,.29),$n(i,-7.23,6.04,-9.661,.29,1)),(t===0||t===4||t===5)&&z3(i)}const{sin:Ve,cos:rs,min:dl,max:Rf}=Math,Lr=(i,t)=>Ve(1.37*i-t)+.33*Ve(2.53*i-.62*t)+.18*rs(.67*i+t);class V3{constructor(t){U(this,"id");U(this,"points",[]);U(this,"colors",[]);U(this,"spans",[]);U(this,"recipes",[]);U(this,"local");U(this,"actorsAt",0);U(this,"version",0);U(this,"clock",0);U(this,"enabled",!0);U(this,"sampleTime",-1);U(this,"rest");U(this,"positions");U(this,"mesh");U(this,"palette",new Map);this.id=t}get start(){return this.points.length}bind(t,e,n){e!==this.start&&(this.spans.push({effect:t,first:e,last:this.start}),this.recipes.push(n))}triangle(t,e,n,s,r=1){let o=this.palette.get(s);o||(o=new Zt(s),this.palette.set(s,o)),this.points.push(...t,...e,...n);for(let a=0;a<3;a++)this.colors.push(o.r*r,o.g*r,o.b*r)}quad(t,e,n,s,r,o=1){this.triangle(t,e,n,r,o),this.triangle(t,n,s,r,o)}take(t,e,n,s,r=0,o=0,a=0,l=0){const c=this.start;for(let h=s;h<e.length;h++)this.points.push(e[h]),this.colors.push(n[h]);if(e.length=n.length=s,t==="wave"||t==="foam"){const h=t==="foam";this.bind(t,c,(f,p,m,x,g)=>{for(let d=x;d<g;d+=3){const u=p[d],v=p[d+2],_=dl(1,Rf(0,(v+20)*.127)),M=Ve(1.56*f-v*1.72+u*.38)+.35*Ve(.84*f-u*.87-v*.71);m[d+1]=p[d+1]+_*(.032+.05*M),m[d+2]=v+_*(.22*Ve(f*1.56+u*.38)+.12*M+(h?.37*Ve(1.27*f-v*1.04+u*.5):0)),m[d]=u+_*(h?.253:.085)*Ve(.71*f+u*.48)}})}else if(t==="ripple")this.bind(t,c,(h,f,p,m,x)=>{for(let g=m;g<x;g+=18){const d=f[g]*1.88+f[g+2]*.81,u=.34*Ve(1.17*h+d),v=.17*rs(1.74*h+d),_=.77+.36*Ve(2.04*h+d);for(let M=g;M<g+18;M+=3)p[M]=f[g]+u+_*(f[M]-f[g]),p[M+2]=f[M+2]+v,p[M+1]=f[M+1]+(this.id===1?.049:.015)}});else if(t==="boat")this.bind(t,c,(h,f,p,m,x)=>{const g=this.id===1,d=(g?.173:.35)*Ve(h*.69),u=(g?.081:.046)*Ve(h*1.56+.21)+.012*Ve(h*2.9),v=(g?.042:.021)*Ve(h*1.58+1.51),_=rs(v),M=Ve(v),b=.063*rs(.91*h);for(let w=m;w<x;w+=3){if(w-m<l){p[w]=f[w]+d,p[w+2]=f[w+2]+b;continue}const C=f[w]-r,I=f[w+1]-.34;p[w]=r+d+C*_-I*M,p[w+1]=.34+I*_+C*M+u,p[w+2]=f[w+2]+b}});else if(t==="wheat")this.bind(t,c,(h,f,p,m,x)=>{for(let g=m;g<x;g+=36){const d=.104+.19*Lr(h*1.33,f[g]*.93+f[g+2]*.51);for(let u=g;u<g+36;u+=3){const v=Rf(0,(f[u+1]-.31)*.88);p[u]=f[u]+v*d,p[u+1]=f[u+1]-v*d*d*.4}}});else if(t==="cloud")this.bind(t,c,(h,f,p,m,x)=>{const g=4.62*Ve(h*.079+r*.51),d=.2*rs(h*.14+r);for(let u=m;u<x;u+=3)p[u]=f[u]+g,p[u+1]=f[u+1]+d});else{const h=t==="cedar",f=new Float32Array((this.start-c)/3);for(let p=c,m=0;p<this.start;p+=3,m++){const x=this.points[p]-r,g=this.points[p+2]-a;f[m]=h?dl(1,this.points[p+1]/o)**2:dl(1,Math.hypot(x,g)/(t==="palm"?2.47:1.43))**1.44}this.bind(t,c,(p,m,x,g,d)=>{const v=Lr(p,r*.62+a*.21)*(h?.155:.19),_=.075*Ve(p*1.42+r*.67),M=h?0:.125*Lr(p*1.12,r*.62+.71);for(let b=g,w=0;b<d;b+=3,w++){const C=f[w];x[b]=m[b]+C*v,x[b+1]=m[b+1]+C*(M-(m[b]-r)*v*.18),x[b+2]=m[b+2]+C*_}})}}pennant(t,e,n,s,r){const o=[t[0],t[1],t[2]],a=[e[0],e[1],e[2]],l=(o[0]+a[0])*.5,c=(o[1]+a[1])*.5,h=(o[2]+a[2])*.5,f=[l,c-s,h],p=this.start;this.triangle(o,a,f,n,.96),this.bind("flag",p,(m,x,g,d)=>{const u=.34+.49*Lr(m*1.33,r);g[d+6]=l+.71*s*Ve(u),g[d+7]=c-s*rs(u),g[d+8]=h+.7*s*Ve(u)})}banner(t,e,n,s){const r=this.start,o=(a,l)=>[t+a*.42,e-l*.14,n+.073*rs((a+1)*2.9)];for(let a=0;a<10;a++)for(let l=-2;l<2;l++){const c=l*.5,h=c+.5;this.quad(o(c,a),o(h,a),o(h,a+1),o(c,a+1),a===1||a===8?"#ffce64":s,l%2?.89:1.1)}for(const a of[-1,0,1]){const l=t+a*.22;this.triangle([l-.083,e-1.398,n],[l+.083,e-1.398,n],[l,e-1.59,n],"#ffbe36")}this.bind("banner",r,(a,l,c,h,f)=>{const p=Lr(a,t*.7);for(let m=h;m<f;m+=3){const x=(e-l[m+1])*.71,g=Ve(2.62*a-x*5.7+t*.83+(l[m]-t)*2.2);c[m]=l[m]+x*(.16+.13*p),c[m+1]=l[m+1]+x*x*(.072+.059*g),c[m+2]=l[m+2]+x*(.19+.18*g)}})}seal(t){this.actorsAt=this.start/3,H3(this),this.rest=new Float32Array(this.points),this.local=this.rest.slice();const e=new Be;return this.positions=new de(this.points,3).setUsage(Si),e.setAttribute("position",this.positions),e.setAttribute("color",new de(this.colors,3)),this.points=[],this.colors=[],this.mesh=new be(e,new jn({side:Je,vertexColors:!0})),this.mesh.name="Ambient scenery",this.mesh.frustumCulled=!1,t.add(this.mesh),this.sample(0),this}sample(t){if(t===this.sampleTime)return;this.sampleTime=t;for(let n=0;n<this.spans.length;n++){const{first:s,last:r}=this.spans[n];this.recipes[n](t,this.rest,this.local,s,r)}const e=this.positions.array;for(let n=0;n<this.local.length;n++)e[n]=this.local[n]*Ee;this.version++,this.positions.needsUpdate=!0}advance(t,e,n){const s=n<-ce+.77?this.actorsAt:this.positions.count;if(this.mesh.geometry.drawRange.count!==s&&(this.mesh.geometry.setDrawRange(0,s),this.version++),!this.enabled||t<=0)return;this.clock+=Math.min(t,.2);const r=e?15:30;this.sample(Math.floor(this.clock*r+1e-6)/r)}}function Cf(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Be;let c=0;for(let h=0;h<i.length;++h){const f=i[h];let p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0;const f=[];for(let p=0;p<i.length;++p){const m=i[p].index;for(let x=0;x<m.count;++x)f.push(m.getX(x)+h);h+=i[p].attributes.position.count}l.setIndex(f)}for(const h in r){const f=Pf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){const m=[];for(let g=0;g<o[h].length;++g)m.push(o[h][g][p]);const x=Pf(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function Pf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ne(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let p=0,m=h.count;p<m;p++)for(let x=0;x<e;x++){const g=h.getComponent(p,x);a.setComponent(p+f,x,g)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Ke=Math.PI*2;function Gr(i){return()=>(i=i*16807%2147483647,i/2147483647)}function jc(i,t){const e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"));const n=new kc(e);return n.colorSpace=un,n.anisotropy=4,n}const pc=["#0ca9cf","#ff5131"];function G3(i){const t=new Ri({uniforms:{painted:{value:0},lens:{value:null},tilt:{value:0},coral:{value:i},custom:{value:0},tint:{value:new Zt},vein:{value:new Zt}},vertexShader:`
      varying vec3 N;
      varying vec3 core;
      void main(){
        N=normalize(normalMatrix*normal);
        core=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
    varying vec3 N;
    varying vec3 core;
    uniform sampler2D lens;
    uniform float painted;
    uniform float tilt;
    uniform float coral;
    uniform float custom;
    uniform vec3 tint;
    uniform vec3 vein;
    float glint(vec2 p,vec2 c,vec2 size){
      vec2 t=p-c;
      return 1.-smoothstep(.75,1.,length(vec2(t.x*.79+t.y*.61,t.y*.79-t.x*.61)/size));
    }
    void main(){
      vec3 n=normalize(N);
      vec2 p=n.xy;
      float r=length(p);
      vec3 ocean=mix(vec3(.012,.21,.53),vec3(.83,.043,.016),coral);
      vec3 pale=mix(vec3(.09,.93,1.),vec3(1.,.47,.12),coral);
      vec3 dark=mix(vec3(.006,.026,.085),vec3(.19,.012,.018),coral);
      if(custom>.5){
        ocean=tint;
        pale=tint*1.36+vec3(.12,.20,.13);
        dark=tint*.094+vec3(.006,.004,.02);
      }
      vec3 col=mix(ocean,pale,smoothstep(-.2,.9,-p.y));
      col=mix(col,dark,.67*smoothstep(.05,.78,p.y));
      vec3 q=normalize(core);
      float k=q.x+.42*q.y+.34*sin(q.y*3.5+q.z*1.9)+.18*q.z;
      float stripe=smoothstep(-.39,-.34,k)-smoothstep(.24,.29,k);
      vec3 c1=mix(vec3(1.,.45,.016),vec3(1.,.8,.2),coral);
      vec3 c2=mix(vec3(.99,.066,.009),vec3(1.,.31,.025),coral);
      if(custom>.5){c1=vein*1.27+.18;c2=vein*.49;}
      vec3 ribbon=mix(c2,c1,smoothstep(-.34,.21,k));
      ribbon+=vec3(.25,.32,.16)*smoothstep(.14,.28,k);
      col=mix(col,ribbon,stripe*.98);
      col=mix(col,pale,.49*(smoothstep(.34,.38,k)-smoothstep(.41,.46,k)));
      col=mix(col,dark,.82*smoothstep(.67,.91,r));
      col+=pale*.48*exp(-pow(abs(r-.84)*14.,2.))*smoothstep(-.05,.8,-p.y);
      col+=pale*.5*exp(-pow(abs(r-.94)*38.,2.));
      col+=vec3(.35,.55,.68)*pow(1.-clamp(n.z,0.,1.),2.);
      float sky=smoothstep(.08,.18,p.y+.22*p.x-.07*sin(6.*p.x));
      col+=vec3(.34,.49,.65)*sky*(1.-r*.63)*.57;
      col+=vec3(.64,.92,1.)*glint(p,vec2(-.335,.48),vec2(.26,.109));
      col+=vec3(1.)*(glint(p,vec2(-.22,.55),vec2(.085,.075))+
        glint(p,vec2(-.59,.27),vec2(.059,.049))+.74*glint(p,vec2(.46,-.51),vec2(.12,.043)));
      col+=vec3(.31,.57,.63)*exp(-pow(abs(r-.87)*59.,2.))*smoothstep(.22,.7,p.y-.55*p.x);
      col+=vec3(.74,.62,.42)*glint(p,vec2(.32,-.64),vec2(.048,.019));
      col+=vec3(.44,.74,.87)*glint(p,vec2(.39,.58),vec2(.19,.027));
      col+=pale*.22*pow(max(0.,1.-abs(.56+p.y)),4.);
      // A thin dark band separates the transmitted inner color from the sunlit rim.
      float band=smoothstep(.777,.86,r)-smoothstep(.86,.935,r);
      col=mix(col,dark*.29,.76*band);
      if(painted>.5){
        vec2 l=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*p;
        vec3 gem=texture2D(lens,l*.489+.5).rgb;
        col=gem*(1.-smoothstep(.84,1.,r)*.38);
        col+=vec3(.66,.87,1.)*glint(p,vec2(-.335,.48),vec2(.25,.088));
        col+=vec3(.86)*glint(p,vec2(-.58,.27),vec2(.055,.064));
        col+=vec3(.9,.95,.99)*pow(r,17.)*.58;
        col+=vec3(.42,.64,.78)*smoothstep(.21,1.,p.y)*.27;
        col+=vec3(.84,.96,1.)*glint(p,vec2(.48,-.5),vec2(.19,.047))*.74;
      }
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`});return new be(new bo(Lt,48,32),t)}function W3(){return jc(128,i=>{const t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#ffffff"),t.addColorStop(.49,"#ffffffaf"),t.addColorStop(.77,"#ffffff4f"),t.addColorStop(1,"#ffffff00"),i.fillStyle=t,i.fillRect(0,0,128,128)})}function Lf(){const i=new Sn(1,1,.58,20,8),t=i.attributes.position,e=i.attributes.normal,n=[];for(let s=0;s<t.count;s++){const r=t.getX(s),o=t.getY(s),a=t.getZ(s),l=e.getY(s)>.5,c=new Zt(l?"#b5a796":Math.abs(o-.145)<.04?"#50d3bd":"#5e5657");c.multiplyScalar(.92+.1*Math.sin(r*11+a*8+o*21)+o*.55),n.push(c.r,c.g,c.b)}return i.setAttribute("color",new de(n,3)),new be(i,new fc({vertexColors:!0,flatShading:!0}))}const wn=36;function $3(i){const t=je[i],e=Gr(825);return jc(2048,n=>{n.translate(1024,1024),n.scale(2048/wn,2048/wn);const s=n.createRadialGradient(.4,0,.5,0,0,15);t.earth.forEach((f,p)=>s.addColorStop([0,.55,1][p],f)),n.fillStyle=s,n.fillRect(-wn/2,-wn/2,wn,wn);function r(f,p,m,x,g,d){n.fillStyle=d,n.beginPath(),n.ellipse(f,p,m,x,g,0,Ke),n.fill()}O3(n,i,Gr(770+i*47));for(let f=0;f<21400;f++){const p=e()*25-12.5,m=e()*25-12.5,x=.006+Math.pow(e(),4)*(i===1?.021:.031);r(p,m,x,x*.6,e()*3,e()>.55?"#fff7d957":"#35281e39")}function o(f,p,m=0,x=Ke){n.beginPath();for(let g=m;g<=x+.008;g+=.009){const d=f+.009*Math.sin(22*g)+.014*Math.sin(8*g)+.012*e();n.lineTo(Math.cos(g)*d,Math.sin(g)*d)}(i===1||i===2)&&(n.strokeStyle="#67513a85",n.lineWidth=p+.039,n.stroke()),n.strokeStyle=i===1?"#fffcdf":"#fff4c6db",n.lineWidth=p,n.stroke();for(let g=0;g<f*350;g++){const d=m+e()*(x-m),u=f+(e()-.5)*(p+.08);r(Math.cos(d)*u,Math.sin(d)*u,.018,.013,d,e()>.46?"#ffefc1a8":"#b7603238")}}n.save(),n.translate(me.x,me.z),o(ye+.47,.054),o(ye+.56,.018),n.restore(),o(fh,.046),n.save(),n.translate(me.x,me.z);for(let f=0;f<16;f++){const p=f*Ke/16;n.save(),n.rotate(p),n.translate(ye+.7,0),f%4===0?(n.fillStyle="#fff3cbdf",n.beginPath(),n.moveTo(-.082,0),n.lineTo(.03,-.063),n.lineTo(.172,0),n.lineTo(.03,.063),n.fill(),r(.25,0,.036,.036,0,"#fff3cb")):r(.008,0,.029,.029,0,"#fff3cbcc"),n.restore()}n.restore(),n.lineCap="round",n.strokeStyle="#fff0cde0",n.lineWidth=.066;for(let f=0;f<2;f++)n.beginPath(),n.moveTo(-6.96,ii+.28+f*.1),n.quadraticCurveTo(0,ii+.24+f*.1,6.96,ii+.29+f*.1),n.stroke(),n.lineWidth=.018;for(let f of gc)n.beginPath(),n.arc(f,ii,.32,Math.PI*.08,Math.PI*.92),n.stroke();for(let f=0;f<8;f++){n.save(),n.rotate((f+.5)*Ke/8),n.translate(fh+.49,0);for(let p=0;p<8;p++)n.rotate(Math.PI/4),r(.204,0,.118,.054,0,p%2?"#fff3cbb5":t.accent+"b0"),r(.348,0,.024,.024,0,"#fff4cedd");r(0,0,.081,.081,0,"#ffdd79"),n.restore()}const a=n.createLinearGradient(-10,8,11,-8);for(const[f,p]of[[0,"#39234344"],[.18,"#39234325"],[.28,"#ffe5bb0e"],[.49,"#fff4d713"],[.72,"#fff3d409"],[.84,"#43335239"],[1,"#38364f4d"]])a.addColorStop(f,p);n.fillStyle=a,n.fillRect(-wn/2,-wn/2,wn,wn),n.save(),n.scale(Ee,Ee);for(let f=0;f<4;f++)n.rotate(Math.PI*.5),n.fillStyle="#35213439",n.beginPath(),n.moveTo(-10,11),n.lineTo(-10,7.9),n.lineTo(-3.9,8.38),n.lineTo(1.35,10.4),n.lineTo(10,8.5),n.lineTo(11,12),n.fill();n.restore(),n.save(),n.translate(me.x,me.z);const l=n.createRadialGradient(-.18,-.07,.12,0,0,ye);l.addColorStop(0,"#221823f7"),l.addColorStop(.34,"#35232bec"),l.addColorStop(.68,i===1?"#534439ce":"#4f3025cb"),l.addColorStop(.94,"#4a322376"),l.addColorStop(1,"#943c1516"),n.save(),n.beginPath(),n.arc(0,0,ye,0,Ke),n.clip(),n.fillStyle=l,n.fillRect(-1,-1,2,2);const c=n.createLinearGradient(-.88,-.33,.88,.33);c.addColorStop(0,"#27132298"),c.addColorStop(.63,"#45212c00"),c.addColorStop(1,"#ffd28a99"),n.fillStyle=c,n.fillRect(-1,-1,2,2),n.restore();const h=Gr(400+i);for(let f=0;f<630;f++){const p=Ke*h(),m=ye+(h()-.66)*.51,x=Math.cos(p)*m,g=Math.sin(p)*m,d=.005+.031*h()**2;r(x,g,d,d*.62,p,h()<.54?"#481d1442":"#ffd18a61"),f%5===0&&r(x+.008,g+.009,d*.71,d*.36,p,"#4e271f5a")}for(let f=0;f<90;f++){const p=Ke*f/90+.031*h();n.beginPath(),n.arc(0,0,ye+h()*.033,p,p+.018+h()*.066),n.strokeStyle=h()>.24?"#ffe1a081":"#b16b3526",n.lineWidth=.012+.017*h(),n.stroke()}n.restore();for(let f=0;f<4;f++){n.rotate(Math.PI/2),n.fillStyle="#481c271e",n.fillRect(-ce-.24,ce-.15,ce*2+.55,.77);for(let p=0;p<go;p++)r((p+.58)*gs-ce,ce+.16,.89,.38,0,"#391b2437"),r((p+.71)*gs-ce,ce+.22,.89,.35,0,"#391b2453")}if(i===1||i===3)for(let f=0;f<4;f++){n.save(),n.rotate(f*Ke/4),n.translate(-6.87*Ee,-ce-.06),n.rotate(.47);for(let p=0;p<6;p++){n.rotate(-.59);for(let m=0;m<16;m++){const x=m/16,g=.51*Math.sin(x*Math.PI);for(const d of[-1,1])r(.27+m*.18,d*g*.61,.31,g*.18,d*.65,"#2e384329")}}n.restore()}for(let f=0;f<(i===1?0:i===3?48:30);f++){const p=e()*Ke,m=ce-2.04+e()*4.1,x=m*Math.cos(p),g=m*Math.sin(p);for(let d=0;d<68;d++){const u=e()*Ke,v=e()*1.65;r(x+Math.sin(u)*v,g+Math.cos(u)*v,.11+e()*.35,.055+e()*.12,u,"#40213b1c")}}})}function X3(i,t=0){const e=new V3(t),n=Gr(27071);if(i.background=new Zt(16768938),i.fog=new lo(16766623,.017),t){const y=je[t];i.background=jc(128,O=>{const W=O.createLinearGradient(0,0,0,48);W.addColorStop(0,y.sky),W.addColorStop(1,y.haze),O.fillStyle=W,O.fillRect(0,0,128,128)}),i.fog=new lo(y.haze,t===5?.009:.01)}const s=new ap(16775147,14786941,1.61),r=new cp(t?16773852:16770753,t===1?1.55:2.22);r.position.set(-8,11,-3),i.add(s,r);const o=[],a=[],l=[],c=[],h=104;Array.from({length:40},(y,O)=>O===24?ye:O*.035).concat(Array.from({length:42},(y,O)=>1.54+O*.29),[15,18,27]).forEach((y,O)=>{const W=Math.max(0,Math.min(1,(y-1.54)/16.46)),D=1-W*W*(3-2*W);for(let H=0;H<h;H++){const G=Ke*H/h,q=Math.cos(G)*y+me.x*D,ot=Math.sin(G)*y+me.z*D,vt=ue(t,q,ot);o.push(q,vt,ot),a.push(.5+q/wn,.5-ot/wn);const xt=y<ye?.78+.19*Math.sin(G-.36)*y+.08*y:1;if(l.push(xt*(t===1?.98:.995),xt*(t===1?1.04:1),xt*(t===1?1.16:1.045)),O>0){const P=(O-1)*h+H,E=(O-1)*h+(H+1)%h;c.push(P,E,P+h,E,E+h,P+h)}}});const p=new Be;p.setAttribute("position",new de(o,3)),p.setAttribute("uv",new de(a,2)),p.setAttribute("color",new de(l,3)),p.setIndex(c),p.computeVertexNormals();const m=$3(t);i.add(new be(p,new fc({map:m,bumpMap:m,bumpScale:t===1?.009:.016,vertexColors:!0})));const x=y=>{const O=y.attributes.color.array,W=y.attributes.position.array;for(let D=0;D<W.length;D+=3){const H=W[D+1],G=.79+.24*Math.min(1,Math.max(0,H)*1.45),q=.035*Math.sin(W[D]*3.1+W[D+2]*1.38+1.3*H);O[D]*=G+q,O[D+1]*=G+q*.86,O[D+2]*=.18+.84*G+q*.67}return y};if(t)return i.add(new be(x(Cf([jg(t,e),If(t)])),new jn({vertexColors:!0,side:Je}))),e.seal(i);const g=[],d=(y,O,W,D,H,G=0,q=0,ot=0)=>{const vt=y.index?y.toNonIndexed():y;vt.deleteAttribute("uv"),vt.rotateZ(ot),vt.rotateX(G),vt.rotateY(q),vt.translate(W,D,H);const xt=new Zt(O),P=new Float32Array(vt.attributes.position.count*3);for(let E=0;E<P.length;E+=3)P[E]=xt.r,P[E+1]=xt.g,P[E+2]=xt.b;vt.setAttribute("color",new Ne(P,3)),g.push(vt)};function u(y,O,W,D,H,G,q,ot=0,vt=0,xt=0){d(new fr(D,H,G),q,y,O,W,vt,ot,xt)}function v(y,O,W,D,H,G,q,ot=0){d(new Fc(1,0).scale(D,H,G),q,y,O,W,0,ot)}function _(y,O,W,D,H,G,q,ot,vt=!1){const xt=new J(D-y,H-O,G-W),P=new ci().setFromUnitVectors(new J(0,1,0),xt.clone().normalize());d(new Sn(q,q,xt.length(),vt?4:6,1,vt).applyQuaternion(P),ot,(y+D)/2,(O+H)/2,(W+G)/2)}const M=y=>y[Math.floor(n()*y.length)],b=["#aa5037","#b55a37","#98462e","#bd5732","#ca6b43","#94412e","#bd714b"];for(let y=0;y<4;y++){const O=y*Math.PI/2,W=Math.cos(O),D=Math.sin(O);for(let H=0;H<go;H++){const G=(H+.5)*gs-ce,q=ce+.2,ot=G*W+q*D,vt=-G*D+q*W,xt=Or,P=.976+n()*.048;u(ot,xt/2,vt,gs-.03,xt,.4,M(b),O),u(ot,xt-.004,vt,.8*P,.014,.27,"#d58355",O+n()*.059-.029,n()*.011-.004,n()*.004-.002);for(let E=0;E<3;E++)v(ot+(n()-.5)*.3,xt-.01,vt+(n()-.5)*.3,.078,.02,.049,M(b));H%3===1&&u(ot+D*.43,.109,vt+W*.43,.93,.246,.39,M(b),O+.13)}}for(let y=0;y<312;y++){const O=n()*Ke,W=1.9+n()*11.2,D=Math.cos(O)*W,H=Math.sin(O)*W,G=(n()*.057+.019)*(W<4?.64:1);v(D,.006+ue(0,D,H),H,G,G*.53,G*.65,M(["#c68049","#a55930","#e9b76f","#ba7540","#994422","#fac98b"]),O)}for(let y=0;y<48;y++){const O=y*2.4,W=3.35+n()*7.4,D=Math.sin(O)*W,H=Math.cos(O)*W;if(Math.abs(D)<1.8&&H>1.5)continue;const G=M(["#e6a72e","#afa03e","#d98421","#bd5f2e","#8d9332"]),q=ue(0,D,H);v(D,q+.024,H,.145,.026,.07,G,O),_(D,q+.049,H,D+.14*Math.cos(O),q+.024,H-.14*Math.sin(O),.008,"#a05728"),y%4===0&&(_(D,q+.028,H,D+.4,q+.035,H+.21,.023,"#683824"),_(D+.21,q+.035,H+.11,D+.43,q+.026,H+.041,.013,"#754129"))}for(const[y,O,W]of[[-2.7,2.2,"#2d8689"],[3.3,-1.45,"#d63335"],[2.94,3.29,"#d63335"],[-3.7,-2.1,"#2c777f"]]){const D=ue(0,y,O);d(new Sn(.133,.147,.073,16),W,y,D+.041,O),d(new Sn(.081,.081,.008,16),"#fff1bb",y,D+.081,O);for(let H=0;H<12;H++)u(y+.137*Math.sin(H*Ke/12),D+.033,O+.137*Math.cos(H*Ke/12),.026,.057,.023,"#d3b490",H*Ke/12)}const w=g.length;let C=0,I=0,T=1,A=0;const k=[],z=[],X=new Map;function et(y=0,O=0,W=0){C=y,I=O,T=Math.cos(W),A=Math.sin(W)}function nt(y,O,W,D,H=1){let G=X.get(D);G||(G=new Zt(D),X.set(D,G));for(const[q,ot,vt]of[y,O,W])k.push((C+q)*T+(I+vt)*A,ot,(I+vt)*T-(C+q)*A),z.push(G.r*H,G.g*H,G.b*H)}const{r:st,panel:at,shade:it,patch:mt,crown:yt,leaves:Et,disk:Xt}=wc(nt,75032),ne=["#d97b50","#e5b045","#58ada7","#eb8c7d","#e3bc8c","#92bcb5"],te=["#175362","#386866","#824634","#305878","#783039"],zt="#f4d9a2",S="#283c42";for(let y=0;y<4;y++){const O=y*Math.PI/2,W=Math.cos(O),D=Math.sin(O);for(let H=-2;H<=2;H++){let G=function(Z,K,pt,gt,It,Dt,Mt,Tt=0){u((q+Z)*W+(ot+pt)*D,K,-(q+Z)*D+(ot+pt)*W,gt,It,Dt,Mt,O,Tt)};const q=H*4.88-.22,ot=-11.26-n()*1.25,vt=4.15+n()*2.5,xt=ne[(y+H+8)%ne.length],P=M(te);et(q,ot,O),G(0,vt/2,-1.7,4.86,vt,3.4,xt);const E=(y+H+3)%4;mt(-2.05,.79,.014,.184,"#a36444"),E!==1&&mt(1.78,2.464,.014,.172,"#b57052");for(let Z=0;Z<7;Z++){const K=(st()-.5)*4.63;nt([K-.058,vt-.13,.021],[K+.065,vt-.13,.021],[K+.046,vt-.48-st()*.52,.021],xt,.76)}if(it(0,vt-.1,.028,4.83,.21,xt),it(0,2.79,.054,4.84,.36,xt),vt>5.36)for(const Z of[-1,1.15]){at(Z,vt-.59,.071,1.237,.45,zt),at(Z,vt-.59,.083,1.091,.32,S);for(let K=-2;K<=2;K++)at(Z+K*.18,vt-.59,.097,.062,.33,xt)}if(E===0||E===3){G(0,vt+.232,-.045,4.889,.38,.158,xt),G(0,vt+.45,-.044,5.08,.084,.263,zt);for(const Z of[-1.97,1.97])G(Z,vt+.271,-.012,.28,.59,.31,zt)}for(let Z=-6;Z<=6;Z++)at(Z*.371,.26,.169,.35,.446,P,.69+.54*st());for(let Z=0;Z<2;Z++){const K=-.9+(Z-.5)*.756;at(K,1.27,.304,.664,1.811,P,Z?.84:1.07);for(const pt of[0,1])at(K,.754+pt*.905,.318,.515,.674,S,.75),at(K,.736+pt*.905,.324,.452,.596,P,Z?1.04:1.23);at(K,2.035,.325,.498,.172,S)}if(E!==3){G(2.209,vt*.475,.155,.083,vt*.946,.093,"#825b48");for(let Z=0;Z<4;Z++)G(2.209,.934+Z*1.13,.166,.142,.059,.13,"#55433a")}G(0,.29,.04,4.88,.58,.14,P),G(0,vt,.02,5,.19,.54,zt),G(0,2.91,.13,4.96,.18,.52,zt),G(-.9,1.2,.11,1.82,2.41,.18,zt),G(-.9,1.12,.22,1.57,2.24,.14,P);for(let Z=0;Z<2;Z++)G(-.9,.105+Z*.18,.51-Z*.24,2.13,.21,1.02-Z*.27,Z?"#ad9076":"#c4a68e");for(const[Z,K]of[[1.24,1.54],[-1,3.91],[1.15,3.91]]){G(Z,K,.14,1.52,1.45,.14,zt),G(Z,K,.22,1.25,1.21,.13,S);for(let pt=-1;pt<=1;pt++)G(Z+pt*.29,K,.3,.038,1.25,.04,"#976740");G(Z,K-.67,.19,1.67,.14,.62,P),it(Z,K-.734,.1,1.66,.185,xt),at(Z,K+.311,.291,1.11,.484,E===1&&Z>0?"#dba568":"#385154"),at(Z,K+.482,.298,1.117,.171,"#22393b");for(const pt of[-1,1]){const gt=Z+pt*.761;G(gt,K,.27,.352,1.215,.184,P);for(let It=0;It<6;It++)at(gt,K-.466+It*.183,.372,.279,.088,P,.62),at(gt,K-.438+It*.183,.376,.262,.034,P,1.39);K>3&&E===1&&at(Z+pt*.362,K,.318,.235,1.131,"#c27549",.87,-pt*.18)}at(Z,K+.704,.268,1.59,.078,P),at(Z,K-.59,.501,1.668,.049,zt)}if(H%2===0){const Z=y%2?"#167b76":H===0?"#bf5239":"#cd742c";for(let K=0;K<10;K++){G(-2.024+K*.45,2.67,.67,.451,.094,1.19,K%2?zt:Z,.245);const pt=-2.024+K*.45,gt=K%2?zt:Z;at(pt,2.457,1.274,.45,.17,gt,.8),nt([pt-.225,2.378,1.274],[pt+.225,2.378,1.274],[pt,2.281,1.274],gt,.79),at(pt,2.5,1.278,.433,.02,gt,1.27)}}else{G(0,3.09,.49,4.45,.19,1.23,P);for(let pt=0;pt<16;pt++)G(-2.02+pt*.27,3.49,1,.056,.84,.062,P);G(0,3.92,1,4.22,.089,.09,P),at(0,3.434,1.061,4.14,.059,P);for(const pt of[-1.641,-.182,1.63])nt([pt-.071,3,1.041],[pt+.154,3,.925],[pt+.076,2.58,.257],P),at(pt,3.987,1.01,.13,.157,zt);const Z=E%3===0?-.78:.49,K=E%3===0?"#b5513f":"#ba7837";for(let pt=0;pt<8;pt++)at(Z+pt*.114,3.55,1.085,.116,.783-.029*Math.sin(pt),K,pt%2?.9:1.14);for(const pt of[3.26,3.332,3.881])at(Z+.398,pt,1.101,.898,.036,zt);it(0,2.851,.157,4.25,.456,xt)}G(-.9,2.31,.3,1.84,.092,.28,P),G(-.9,1.1,.319,.068,2.15,.058,"#543c34");for(let Z=0;Z<2;Z++)G(-1.02+Z*.24,1.1,.369,.048,.19,.076,"#edaf54");for(let Z=0;Z<5;Z++)G(1.24,1.08+Z*.23,.34,1.27,.023,.032,"#ad7041");for(let Z=0;Z<19;Z++){const K=Z/18;Xt(-1.75+K*1.7,2.38-.31*Math.sin(Math.PI*K),.493,.061,.062,Z%3?"#ffb62d":"#e25628",5)}if(H%2)for(let Z=0;Z<13;Z++){const K=1.79+n()*.44,pt=2.85+n()*.41,gt=1.09+n()*.27;yt(K,pt,gt,.21,.193,.17,Z%3?"#b74b63":"#4c7143",6)}const $=q+1.63,rt=ot+(y?1.22:.83);d(new Sn(.32,.21,.5,8),"#a94927",$*W+rt*D,.25,-$*D+rt*W),et($,rt);for(let Z=0;Z<6;Z++){const K=n()*.23-.115,pt=.45+n()*.56,gt=n()*.256-.128;Et(K,.424,gt,pt,M(["#63833b","#437043","#8aa537"]),3)}d(new Sn(.343,.335,.086,10),"#c76539",$*W+rt*D,.47,-$*D+rt*W),d(new Sn(.307,.305,.025,10),"#5e3628",$*W+rt*D,.514,-$*D+rt*W)}}et();for(const[y,O]of[[-7.79,-10.48],[9.43,-10.61],[-11.19,6.78],[11.18,8.55]]){_(y,0,O,y+.3,4.12,O,.21,"#674432");for(let W=0;W<7;W++){const D=n()*3-1.5,H=n()*3-1.5;_(y+.11,1.93,O,y+D,4.03,O+H,.087,"#785237");const G=4.266+n()*.84,q=M(["#477246","#9aab43","#527135","#769841"]),ot=y+D*.854,vt=O+H*.68;yt(ot,G,vt,1.3,1.28,.822,q);for(let xt=0;xt<7;xt++){const P=xt*2.42,E=ot+1.033*Math.cos(P),$=vt+.463*Math.sin(P),rt=Math.abs(ot)<8.15?Math.sign(O)*Math.max(8.89,Math.abs($)):$;yt(E,G+.45*Math.sin(P*3)-.39+st()*.49,rt,.497,.53,.359,xt%2?"#537931":q,6)}}for(let W=0;W<8;W++)Et(y+n()*1.7-.85,.027,O+n()*.529,.41+st()*.39,M(["#859631","#447032","#858b39"]),6)}const R=["#df4740","#f8bb2b","#128b86","#f8d890","#c93651","#2995ac"];for(let y=0;y<4;y++){const O=y*Math.PI/2,W=Math.cos(O),D=Math.sin(O),H=G=>{const q=G*20-10,ot=-10.27+.64*G;return[q*W+ot*D,4.48-1.46*Math.sin(G*3.14)+G*.34,-q*D+ot*W]};for(let G=0;G<28;G++){const q=H(G/28),ot=H((G+1)/28);_(...q,...ot,.022,S,!0),e.pennant(q,ot,R[G%R.length],.43+n()*.23,G*.37+y)}}u(0,.011,-8.78,23,.048,1.14,"#986044");for(const y of[-1,1]){u(y*11.46,1.26,-8.22,4.63,2.52,.23,"#be6a4c"),u(y*11.46,2.54,-8.22,4.72,.132,.27,zt),mt(y*9.73,.38,-8.087,.347,"#9c4e38"),mt(y*10.22,1.76,-8.087,.38,"#a95540"),it(y*11.53,2.477,-8.089,4.71,.248,"#ad5b44");for(let O=0;O<6;O++)yt(y*(9.64+.71*O),2.56,-8.73,.72,.87,.58,O%2?"#73963b":"#48774b")}const N=g.length,B=(y,O,W,D,H,G,q)=>u(4.19+y,O,-9.42+W,D,H,G,q),F="#f0a826";B(0,.64,0,2.47,.74,1.07,"#193b36"),B(-.95,.99,0,.63,.49,1.08,F),B(.05,1.97,0,2.37,.24,1.22,"#243335"),B(.72,1.43,0,.89,.98,1.04,"#3d5354"),B(.64,1.46,.532,.72,.56,.05,"#1e3c42"),B(.68,1,.55,1.17,.18,.08,F),B(-.95,1.5,0,.074,.79,1.05,"#315460");for(const y of[-1.13,-.19,1.12])B(y,1.45,.52,.066,.94,.066,F);for(const y of[3.06,4.92])d(new Sn(.335,.335,.26,16),"#222530",y,.32,-8.96,Math.PI/2),d(new Sn(.17,.17,.28,12),"#b6a58b",y,.32,-8.95,Math.PI/2);B(.01,.55,.561,2.36,.065,.036,"#f0b236"),B(.02,1.855,.608,2.31,.057,.03,"#f8cc71"),B(-.58,1.33,.44,.64,.23,.11,"#423741"),B(-1.16,.79,.55,.19,.16,.032,"#fff7ca"),B(.99,.73,.555,.19,.11,.034,"#e24836"),B(.39,1.35,.597,.19,.046,.04,zt),_(3.06,1.21,-8.95,3.23,1.86,-8.95,.044,F),_(3.04,1.55,-8.99,2.85,1.67,-8.75,.024,S),v(2.84,1.7,-8.75,.092,.119,.042,zt);for(const y of[3.06,4.92])d(new Sn(.083,.083,.31,12),"#654638",y,.32,-8.94,Math.PI/2),d(new Sn(.041,.041,.32,10),"#f6de96",y,.32,-8.93,Math.PI/2);et(4.19,-10.29),at(.697,1.496,.575,.688,.527,"#1f3439"),at(.665,1.573,.59,.498,.284,"#547271",1,.119),at(.431,1.543,.61,.13,.273,"#729490",1,.137),at(.047,1.956,.637,2.347,.098,"#48514a"),at(.07,.381,.557,2.127,.112,"#14221d");for(let y=0;y<9;y++){const O=y/9*Math.PI,W=(y+1)/9*Math.PI,D=(H,G)=>[-1.127+G*Math.cos(H),.308+Math.sin(H)*G,.747];nt(D(O,.357),D(W,.357),D(O,.413),F),nt(D(W,.357),D(O,.413),D(W,.413),F)}for(let y=0;y<5;y++)at(.948,.673+y*.052,.586,.351,.021,S);_(3.12,.032,-8.96,4.99,.032,-8.96,.03,"#553226");for(let y=N;y<g.length;y++)g[y].translate(0,0,-.87);et();for(let y=0;y<4;y++){let O=function(G){const q=20*G-10,ot=-9.15-.65*G;return[q*D+ot*H,3.75-.84*Math.sin(G*Math.PI*2+.37)+G*.36,-q*H+ot*D]};const W=y*Ke/4,D=Math.cos(W),H=Math.sin(W);for(let G=0;G<32;G++){const q=O(G/32);_(...q,...O((G+1)/32),.014,"#5f4736",!0),G%2===0&&d(new Oc(.083).scale(.77,1.18,.77),"#ffe6a6",q[0],q[1]-.081,q[2])}}const V=new Be;V.setAttribute("position",new de(k,3)),V.setAttribute("color",new de(z,3)),V.computeVertexNormals(),g.push(V);for(let y=w;y<g.length;y++)g[y].scale(Ee,Ee,Ee);const j=x(Cf([...g,If(t)]));return i.add(new be(j,new fc({vertexColors:!0,side:Je}))),e.seal(i)}function If(i){const t=Gr(132+i*731),e=[],n=[],s=[["#844b36","#ae7350","#d79358"],["#e8b568","#fdde9d","#dba869"],["#aa5138","#db8656","#f0b470"],["#78392b","#a35738","#85412d"],["#9e5834","#c27c46","#e5ae68"],["#66616a","#988581","#a49d91"]][i];for(const o of[-1,1])for(let a=0;a<7;a++){const l=ce+.75+t()*.52,c=(-6.8+a*2.16+t()*.56)*Ee;for(let h=0;h<5;h++){const f=h?ce+.59+t()*.86:l,p=c+(h?t()*.84-.38:0),m=.09+t()*.26,x=h?m:.49,g=h?m*(.55+.47*t()):.24+t()*.18,d=h?m*.81:.77,u=new Zt(h?s[Math.floor(t()*3)]:je[i].earth[2]),v=t()*3,_=(b,w)=>{const C=v+b*Ke/5,I=w?.72:1;return new J(o*(f+x*Math.sin(C)*I),w?g*.77:-.01,p+d*Math.cos(C)*I)},M=(b,w,C,I)=>{for(const T of[b,w,C])e.push(...T.toArray()),n.push(u.r*I,u.g*I,u.b*I)};for(let b=0;b<5;b++){const w=_(b,0),C=_(b+1,0),I=_(b,1),T=_(b+1,1),A=.63-.18*Math.cos(b*.785);M(w,C,I,A),M(I,T,C,A),M(I,T,new J(f*o,g*1.06,p),1.21)}}}const r=new Be;return r.setAttribute("position",new de(e,3)),r.setAttribute("color",new de(n,3)),r.computeVertexNormals(),r}const uo=2*Math.PI,Df=()=>document.createElement("canvas");function Fe(i,t,e,n,s,r,o){i.fillStyle=o,i.beginPath(),i.ellipse(t,e,n,s,r,0,uo),i.fill()}function q3(i){const t=i.createLinearGradient(0,-78,0,42);t.addColorStop(0,"#eaf7ff80"),t.addColorStop(.65,"#c7efff49"),t.addColorStop(1,"#fff0"),Fe(i,0,-36,79,55,-.16,t),Fe(i,-34,-53,25,10,-.62,"#ffffffed"),Fe(i,-27,-58,10,6,-.65,"#fff"),Fe(i,-62,-27,6,6,0,"#fff"),Fe(i,44,56,19,4,-.65,"#fffa"),Fe(i,33,66,6,2.4,-.55,"#fffee3aa"),i.beginPath(),i.arc(0,0,87,3.74,4.93),i.lineWidth=2.4,i.strokeStyle="#eeffff91",i.stroke(),i.beginPath(),i.arc(0,0,81,1.52,2.22),i.lineWidth=6,i.strokeStyle="#fff0b64d",i.stroke(),Fe(i,35,-63,21,2.1,.59,"#fff9"),i.beginPath(),i.arc(0,0,94,.5,2.64),i.lineWidth=3.7,i.strokeStyle="#e3feff77",i.stroke(),i.beginPath(),i.arc(0,0,98,0,uo),i.lineWidth=1.5,i.strokeStyle="#072839aa",i.stroke()}class Y3{constructor(t,e,n){U(this,"ctx");U(this,"bg",Df());U(this,"handLayer",Df());U(this,"handKey","");U(this,"handPixels");U(this,"handDepth");U(this,"ground");U(this,"rise",new Int8Array(256*256));U(this,"size");U(this,"props");U(this,"prev","");U(this,"revision",-1);U(this,"pixels");U(this,"live");U(this,"depth");U(this,"fixed");U(this,"fixedDepth");U(this,"rows",0);U(this,"path",[]);U(this,"good",!1);U(this,"short",!1);U(this,"arena");U(this,"sky");if(this.arena=n,e.background instanceof qe){const a=e.background.image;this.sky=new Uint32Array(a.getContext("2d").getImageData(0,0,1,a.height).data.buffer)}this.ctx=t.getContext("2d",{alpha:!1});const[s,r]=e.children.filter(a=>a instanceof be),o=s.material.map.image;this.size=o.width,this.ground=new Uint32Array(o.getContext("2d").getImageData(0,0,o.width,o.height).data.buffer),this.props=r.geometry;for(let a=0;a<256;a++)for(let l=0;l<256;l++)this.rise[a*256+l]=Math.round(fs(n,(l-128)/11,(a-128)/11)*1e3)}resize(t,e){const n=Math.min(1.5,Math.sqrt(125e4/(t*e)));this.ctx.canvas.width=this.bg.width=Math.floor(t*n),this.ctx.canvas.height=this.bg.height=Math.floor(e*n),this.prev=""}paint(t,e){const{camera:n}=t,s=this.bg.width,r=this.bg.height,o=n.matrixWorld.elements.concat(n.fov).map(u=>u.toFixed(3)).join(",")+e,a=this.prev!==o;if(!a&&t.motion.version===this.revision)return;this.prev=o,this.revision=t.motion.version;const l=e?.5:1,c=Math.round(s*l),h=Math.round(r*l),f=this.bg.getContext("2d",{alpha:!1});(!this.pixels||this.pixels.width!==c||this.pixels.height!==h)&&(this.pixels=f.createImageData(c,h),this.live=new Uint32Array(this.pixels.data.buffer),this.depth=new Float32Array(c*h),this.fixed=new Uint32Array(c*h),this.fixedDepth=new Float32Array(c*h));const p=this.live,m=this.depth,x=h*.5*n.projectionMatrix.elements[5],g=this.rows;a?(this.paintBase(n,p,m,c,h,x),this.drawGeometry(this.props,n,p,m,c,h,x,!1),e||(this.fixed.set(p),this.fixedDepth.set(m))):e?(this.paintBase(n,p,m,c,h,x),this.drawGeometry(this.props,n,p,m,c,h,x,!1)):(p.set(this.fixed.subarray(0,g*c)),m.set(this.fixedDepth.subarray(0,g*c))),this.rows=this.drawGeometry(t.motion.mesh.geometry,n,p,m,c,h,x,!0);const d=a||e?h:Math.max(this.rows,g);d&&f.putImageData(this.pixels,0,0,0,0,c,d),e&&f.drawImage(this.bg,0,0,c,h,0,0,s,r)}paintBase(t,e,n,s,r,o){const a=t.matrixWorld.elements,l=t.position,c=this.ground,h=this.size,f=h/wn,p=11/f,m=128-h*.5*p,x=h*.5+f*l.x,g=h*.5+f*l.z,d=.001/l.y,u=27+Math.hypot(l.x,l.y,l.z),v=h*.5,_=(27*f)**2;for(let M=0;M<r;M++){const b=this.sky?.[Math.floor(128*M/r)]??4289388031,w=(r*.5-M)/o,C=w*a[5]-a[9],I=-l.y/C;if(I<0||I>u){n.fill(0,M*s,(M+1)*s),e.fill(b,M*s,(M+1)*s);continue}const T=a[0]*I/o*f,A=a[2]*I/o*f;let k=h*.5+f*(l.x+I*(w*a[4]-a[8]))-T*s*.5,z=h*.5+f*(l.z+I*(w*a[6]-a[10]))-A*s*.5;for(let X=0,et=M*s;X<s;X++,et++,k+=T,z+=A){const nt=k*p+m|0,st=z*p+m|0,at=nt>=0&&nt<256&&st>=0&&st<256?this.rise[st*256+nt]*d:0,it=k+(x-k)*at,mt=z+(g-z)*at;if((it-v)**2+(mt-v)**2>_){e[et]=b,n[et]=0;continue}e[et]=c[Math.min(h-1,Math.max(0,mt|0))*h+Math.min(h-1,Math.max(0,it|0))],n[et]=1/(I*(1-at))}}}drawGeometry(t,e,n,s,r,o,a,l,c=!1){const h=t.attributes.position.array,f=t.attributes.normal?.array,p=t.attributes.color.array,m=Math.min(h.length,t.drawRange.count*3);let x=0;const g=e.matrixWorldInverse.elements,d=new Float32Array(9),u=Number.parseInt(je[this.arena].haze.slice(1),16),v=u>>16,_=u>>8&255,M=u&255,b=!c&&Math.abs(e.position.x)>ei+.07?Math.sign(e.position.x):0,w=!c&&Math.abs(e.position.z)>ei+.07?Math.sign(e.position.z):0;for(let C=0;C<m;C+=9){if(b&&h[C]*b>ei&&h[C+3]*b>ei&&h[C+6]*b>ei||w&&h[C+2]*w>ei&&h[C+5]*w>ei&&h[C+8]*w>ei)continue;let I=!0;for(let B=0;B<9;B+=3){const F=h[C+B],V=h[C+B+1],j=h[C+B+2],y=-(F*g[2]+V*g[6]+j*g[10]+g[14]);if(y<.08){I=!1;break}d[B]=r*.5+a*(F*g[0]+V*g[4]+j*g[8]+g[12])/y,d[B+1]=o*.5-a*(F*g[1]+V*g[5]+j*g[9]+g[13])/y,d[B+2]=1/y}if(!I)continue;const T=d[0],A=d[1],k=d[2],z=d[3],X=d[4],et=d[5],nt=d[6],st=d[7],at=d[8],it=Math.max(0,Math.ceil(Math.min(T,z,nt))),mt=Math.min(r-1,Math.floor(Math.max(T,z,nt))),yt=Math.max(0,Math.ceil(Math.min(A,X,st))),Et=Math.min(o-1,Math.floor(Math.max(A,X,st)));if(it>mt||yt>Et)continue;const Xt=(X-st)*(T-nt)+(nt-z)*(A-st);if(Math.abs(Xt)<1e-4)continue;Et>=x&&(x=Et+1);const ne=this.arena||l?1:Bt(.64+.19*f[C+1]+.6*Math.max(0,-f[C]*.57+f[C+1]*.78-f[C+2]*.21),.43,1.35),te=c?0:this.arena?Bt(16e-5/(k*k),0,.43):Bt((1/k-5)*.021,0,.42),zt=Math.min(255,255*Math.sqrt(ne*p[C])*(1-te)+v*te),S=Math.min(255,(this.arena?255:245)*Math.sqrt(ne*p[C+1])*(1-te)+_*te),N=4278190080|Math.min(255,(this.arena?255:234)*Math.sqrt(ne*p[C+2])*(1-te)+M*te)<<16|S<<8|zt;for(let B=yt;B<=Et;B++)for(let F=it,V=B*r+it;F<=mt;F++,V++){const j=((X-st)*(F-nt)+(nt-z)*(B-st))/Xt,y=((st-A)*(F-nt)+(T-nt)*(B-st))/Xt;if(j<-1e-5||y<-1e-5||j+y>1.00001)continue;const O=j*k+y*et+(1-j-y)*at;if(O>s[V])if(s[V]=O,c){const W=C/3*4,D=G=>p[W+G]*j+p[W+G+4]*y+p[W+G+8]*(1-j-y),H=G=>Math.min(255,255*Math.sqrt(D(G)));n[V]=Math.round(D(3)*255)<<24|H(2)<<16|H(1)<<8|H(0)}else n[V]=N}}return x}render(t,e){this.paint(t,e);const n=this.ctx,s=this.bg.width/t.width;n.setTransform(1,0,0,1,0,0),n.drawImage(this.bg,0,0),t.tracks.paint(n,t.camera,this.bg.width,this.bg.height),n.setTransform(s,0,0,s,0,0);const r=(l,c)=>c*t.h*.5*t.camera.projectionMatrix.elements[5]/-l.clone().applyMatrix4(t.camera.matrixWorldInverse).z;for(const l of t.posts)if(l.visible){const c=t.screen(l.position,l.position.y-.29),h=t.screen(l.position,l.position.y+.29),f=r(l.position,l.scale.x);if(f<=0)continue;Fe(n,c.x+f*.3,c.y,f*1.5,f*.55,0,"#71331d66");const p=n.createLinearGradient(c.x-f,0,c.x+f,0);p.addColorStop(0,"#887769"),p.addColorStop(.28,"#a69478"),p.addColorStop(1,"#352935"),n.fillStyle=p,n.fillRect(c.x-f,h.y,2*f,c.y-h.y),Fe(n,c.x,c.y,f,f*.34,0,p),Fe(n,h.x,h.y+f*.22,f,f*.49,0,"#328978"),Fe(n,h.x,h.y+f*.13,f,f*.49,0,"#54cfbb"),Fe(n,h.x,h.y,f,f*.5,0,"#edcd9e"),Fe(n,h.x,h.y,f*.91,f*.44,0,"#b9aa93");for(let m=0;m<21;m++)Fe(n,h.x+Math.cos(m*7)*f*(m%5)*.19,h.y+Math.sin(m*7)*f*(m%5)*.09,f*.072,f*.03,0,m%3?"#5e4d3a47":"#fff4d28c")}if(t.hand.mesh.visible){for(const c of t.hand.shadows){const h=c.at,f=t.screen(h,h.y),p=r(h,c.r);if(p<=0||!f.visible)continue;n.save(),n.translate(f.x,f.y),n.scale(1,Bt((t.camera.position.y-h.y)/t.camera.position.distanceTo(h),.24,.93));const m=n.createRadialGradient(0,0,0,0,0,p*1.52);m.addColorStop(0,"#431021"),m.addColorStop(1,"#43102100"),n.globalAlpha=c.alpha*t.hand.mesh.material.opacity,Fe(n,0,0,p*1.52,p*1.52,0,m),n.restore()}const l=t.hand.revision+"|"+this.prev+"|"+t.width+"|"+t.h;if(this.handKey!==l){this.handKey=l;const c=Math.min(1.6,Math.sqrt(82e4/(t.width*t.h))),h=Math.round(t.width*c),f=Math.round(t.h*c),p=this.handLayer.getContext("2d");(this.handLayer.width!==h||this.handLayer.height!==f||!this.handPixels)&&(this.handLayer.width=h,this.handLayer.height=f,this.handPixels=p.createImageData(h,f),this.handDepth=new Float32Array(h*f));const m=new Uint32Array(this.handPixels.data.buffer);m.fill(0),this.handDepth.fill(0);const x=f*.5*t.camera.projectionMatrix.elements[5];for(const g of t.balls)if(g.visible){const d=g.position,u=t.screen(d,d.y),v=-d.clone().applyMatrix4(t.camera.matrixWorldInverse).z,_=u.x*h/t.width,M=u.y*f/t.h;if(v<=Lt)continue;const b=Lt*x/v;for(let w=Math.max(0,Math.floor(M-b));w<=Math.min(f-1,M+b);w++)for(let C=Math.max(0,Math.floor(_-b));C<=Math.min(h-1,_+b);C++){const I=1-((C-_)**2+(w-M)**2)/(b*b);I>=0&&(this.handDepth[w*h+C]=1/(v-Lt*Math.sqrt(I)))}}this.drawGeometry(t.hand.geometry,t.camera,m,this.handDepth,h,f,x,!0,!0),p.putImageData(this.handPixels,0,0)}}const o=t.balls.map((l,c)=>c).sort((l,c)=>t.balls[c].position.distanceTo(t.camera.position)-t.balls[l].position.distanceTo(t.camera.position));for(const l of o){const c=t.balls[l];if(!c.visible)continue;const h=c.position,f=r(h,c.scale.x*Lt),p=t.screen(h,h.y),m=t.screen(h,ue(t.arena,h.x,h.z));if(!p.visible||f<=0)continue;const x=Bt((t.camera.position.y-h.y)/t.camera.position.distanceTo(h),.2,.94);n.save(),n.translate(m.x,m.y),n.scale(f/100,f*x/100),n.globalAlpha=Bt(1-(h.y-ue(t.arena,h.x,h.z)-Lt)*.87,.2,1);const g=n.createRadialGradient(39,0,8,43,0,181);if(g.addColorStop(0,"#371423cf"),g.addColorStop(.49,"#491c2399"),g.addColorStop(1,"#4c141700"),Fe(n,43,0,181,132,0,g),Fe(n,0,-1,82,78,0,"#51201755"),t.circles[l].visible){n.restore();const d=t.circles[l].position,u=t.screen(d,d.y),v=r(d,Lt);n.save(),n.translate(u.x,u.y),n.scale(v/100,v*x/100),n.lineWidth=(l===t.selected||l===t.marked?16:10)*Math.max(1,t.circles[l].scale.x*.78),n.strokeStyle=t.circles[l].material.color.getStyle()||pc[l],n.beginPath(),n.arc(0,0,t.circles[l].scale.x*122,0,uo),n.stroke()}if(n.restore(),n.save(),n.translate(p.x,p.y),n.scale(f/100,f/100),t.auras[l].visible){const d=n.createRadialGradient(0,0,87,0,0,145),u=se[t.designs[l]].core;d.addColorStop(0,u+"ad"),d.addColorStop(1,u+"00"),Fe(n,0,0,145,145,0,d)}n.save(),n.rotate(c.material.uniforms.tilt.value),n.drawImage(t.lenses[l].image,-100,-100,200,200),n.restore(),q3(n),n.restore()}t.hand.mesh.visible&&(n.save(),n.globalAlpha=t.hand.mesh.material.opacity,n.drawImage(this.handLayer,0,0,t.width,t.h),n.restore());const a=t.flash;if(a.visible){const l=a.position,c=t.screen(l,l.y),h=r(l,a.scale.x*.31);c.visible&&h>0&&(n.save(),n.globalAlpha=a.material.opacity,n.lineWidth=Math.max(1,h*.06),n.strokeStyle=a.material.color.getStyle(),n.beginPath(),n.ellipse(c.x,c.y,h,h*.84,0,0,uo),n.stroke(),n.restore())}for(const[l,c]of this.path.entries()){const h=t.screen(c,c.y-.08);if(!h.visible)continue;const f=Bt(r(new J(c.x,c.y,c.z),.047),2.2,13)*(this.short?1.22-.8*l/this.path.length:1);Fe(n,h.x,h.y,f+1,f+1,0,"#331d2b95"),Fe(n,h.x,h.y,f,f,0,this.good?"#88ffc9":"#fff6c7")}if(t.dust.mesh.visible){n.save();for(const l of t.dust.motes)if(l.t>0){const c=t.screen(l.pos,l.pos.y),h=Bt(r(l.pos,l.r),.75,13);n.globalAlpha=l.alpha*(l.fog?.71:1),c.visible&&Fe(n,c.x,c.y,h,h*(l.fog?.58:.86),0,l.color.getStyle())}n.restore()}}}const Ys=416,j3=()=>({x:0,z:0,alongX:0,alongZ:0,wideX:0,wideZ:0,age:0,opacity:0,life:0,seat:0,landing:!1}),Z3=[.41,.73,.72,.66,.37,.43],K3=[.42,.57,.54,.49,.39,.37];class J3{constructor(){U(this,"marks",Array.from({length:Ys},j3));U(this,"feet",Array.from({length:6},()=>({x:0,z:0,prevX:0,prevZ:0,down:!1,air:!1})));U(this,"cursor",0);U(this,"turn",-1);U(this,"arena",0);U(this,"revision",0);U(this,"sample",(t,e)=>{if(e!==this.turn){this.turn=e;for(const n of this.feet)n.down=n.air=!1}for(let n=0;n<t.length;n++){const s=t[n],r=this.feet[n],{x:o,z:a}=s;if(!s.live||s.out||Math.max(Math.abs(o),Math.abs(a))>ce-Lt*.72||Dn(o,a)<1.41||this.arena===5&&vc(o,a)){r.down=r.air=!1;continue}if(s.vy!==0||Math.abs(s.y-Lt-ue(this.arena,o,a))>.0015){r.air=!0,r.down=!1;continue}if(!r.down||Math.hypot(r.prevX-o,r.prevZ-a)>.135){r.air&&this.press(n,o,a,s.vx||1e-4,s.vz,!0),r.air=!1,r.down=!0,r.x=r.prevX=o,r.z=r.prevZ=a;continue}const l=o-r.x,c=a-r.z;r.prevX=o,r.prevZ=a;const h=l*l+c*c;h<.011&&!(h>35e-5&&s.vx*s.vx+s.vz*s.vz<.09)||(this.press(n,(r.x+o)/2,(r.z+a)/2,l,c,!1),r.x=o,r.z=a)}})}clear(t=this.arena){this.arena=t,this.turn=-1,this.cursor=0,this.revision++;for(const e of this.marks)e.opacity=0;for(const e of this.feet)e.down=e.air=!1}press(t,e,n,s,r,o){const a=this.arena,l=Math.hypot(s,r)||1,c=a===1?ys(e,n):0,h=s/l,f=r/l,p=this.marks[this.cursor],m=(this.cursor*137+43)%59/59,x=Lt*K3[a]*(.93+.14*m-.18*c)*(o?1.25:1),g=o?x*.91:l*.68;p.x=e,p.z=n,p.alongX=h*g,p.alongZ=f*g,p.wideX=-f*x,p.wideZ=h*x,p.opacity=Z3[a]*(.86+.14*m)*(1-.25*c),p.age=0,p.life=qi[a].fade*(.89+.11*m)+c*9,p.seat=t,p.landing=o,this.cursor=(this.cursor+1)%Ys,this.revision++}age(t){if(!(t<=0))for(const e of this.marks)e.opacity&&(e.age+=t,e.age>=e.life&&(e.opacity=0),e.age>1&&this.revision++)}alpha(t){const e=Math.max(0,(t.age-1)/(t.life-1));return t.opacity*(1-e)*(1-e*e)}}function Uf(i){const t=document.createElement("canvas");t.width=128,t.height=64;const e=t.getContext("2d"),n=e.createImageData(128,64),s=parseInt(qi[i].ink.slice(1),16),r=parseInt(qi[i].lip.slice(1),16);let o=133+i;const a=()=>((o=Math.imul(o,1664525)+1013904223)>>>0)/4294967296;for(let l=0;l<64;l++)for(let c=0;c<128;c++){const h=(c%64-31.5)/32,f=(l-31.5)/32,p=(c<64?f*.98:Math.hypot(h,f))+(a()-.5)*.15,m=Math.abs(p),x=m>.385&&m<.62,g=(l*128+c)*4,d=a(),u=x&&p>0||m>=.62&&d>.83,v=u?r:s,_=m<=.385?.66+.36*Math.sin(6.2*(p+.12)):x?u?.88:.34:d>.83?.83:0,M=Math.min(1,(1-Math.abs(h))*2,(1-Math.abs(f))*4);n.data[g]=v>>16,n.data[g+1]=v>>8&255,n.data[g+2]=v&255,n.data[g+3]=255*_*M*(.37+.63*a())}return e.putImageData(n,0,0),t}class Q3 extends J3{constructor(){super();U(this,"xyz",new Ne(new Float32Array(Ys*12),3).setUsage(Si));U(this,"uv",new Ne(new Float32Array(Ys*8),2).setUsage(Si));U(this,"tint",new Ne(new Float32Array(Ys*16).fill(1),4).setUsage(Si));U(this,"geometry",new Be().setAttribute("position",this.xyz).setAttribute("uv",this.uv).setAttribute("color",this.tint));U(this,"tex",new kc(Uf(0)));U(this,"drawn",-1);U(this,"lastAge",0);U(this,"mesh",new be(this.geometry,new jn({map:this.tex,vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,side:Je})));const e=[];for(let n=0;n<Ys*4;n+=4)e.push(n,n+2,n+1,n+2,n+3,n+1);this.geometry.setIndex(e),this.geometry.setDrawRange(0,0),this.tex.colorSpace=un,this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=-1,this.mesh.material.forceSinglePass=!0}clear(e=this.arena){this.arena!==e&&(this.tex.image=Uf(e),this.tex.needsUpdate=!0),super.clear(e),this.mesh.visible=!1,this.geometry.setDrawRange(0,0)}update(e,n){if(this.lastAge+=e,this.lastAge>.095&&(this.age(this.lastAge),this.lastAge=0),!n||this.drawn===this.revision)return;this.drawn=this.revision;let s=0;for(const r of this.marks){if(!r.opacity)continue;const o=this.alpha(r);for(let a=0;a<4;a++){const l=a&1?1:-1,c=a>1?1:-1,h=r.x+l*r.alongX+c*r.wideX,f=r.z+l*r.alongZ+c*r.wideZ;this.xyz.setXYZ(s,h,ue(this.arena,h,f)+.004,f),this.uv.setXY(s,((r.landing?1:0)+(a&1))*.5,a>1?0:1),this.tint.setW(s++,o)}}this.geometry.setDrawRange(0,s*1.5),this.mesh.visible=!!s,this.xyz.needsUpdate=this.uv.needsUpdate=this.tint.needsUpdate=!0}paint(e,n,s,r){const o=n.matrixWorldInverse.elements,a=r*.5*n.projectionMatrix.elements[5];e.save();for(const l of this.marks){if(!l.opacity)continue;const{x:c,z:h,alongX:f,alongZ:p,wideX:m,wideZ:x}=l,g=ue(this.arena,c,h),d=-(c*o[2]+g*o[6]+h*o[10]+o[14]);if(d<.1)continue;const u=a/d,v=(o[0]*c+o[4]*g+o[8]*h+o[12])*u,_=-(o[1]*c+o[5]*g+o[9]*h+o[13])*u;if(Math.abs(v)>s*.5+36||Math.abs(_)>r*.5+36)continue;const M=(o[0]*f+o[8]*p)*u+v*(o[2]*f+o[10]*p)/d,b=-(o[1]*f+o[9]*p)*u+_*(o[2]*f+o[10]*p)/d,w=(o[0]*m+o[8]*x)*u+v*(o[2]*m+o[10]*x)/d,C=-(o[1]*m+o[9]*x)*u+_*(o[2]*m+o[10]*x)/d;e.setTransform(M/32,b/32,w/32,C/32,s*.5+v,r*.5+_),e.globalAlpha=this.alpha(l),e.drawImage(this.tex.image,l.landing?64:0,0,64,64,-32,-32,64,64)}e.restore()}}const Ga=48,Nf=()=>new J;function tv(){const t=new Uint8Array(4096);for(let n=0;n<32;n++)for(let s=0;s<32;s++){const r=(n*32+s)*4,o=((s+.5)/16-1)**2+((n+.5)/16-1)**2;t[r]=t[r+1]=t[r+2]=255,t[r+3]=Math.round(255*Bt((1-o)*1.62)**1.8)}const e=new Eu(t,32,32);return e.magFilter=e.minFilter=zn,e.needsUpdate=!0,e}class ev{constructor(){U(this,"motes",Array.from({length:Ga},()=>({pos:Nf(),velocity:Nf(),color:new Zt,life:0,t:0,alpha:0,r:0,size:0,fog:!1})));U(this,"geometry",new Be);U(this,"mesh",new be(this.geometry,new jn({map:tv(),vertexColors:!0,transparent:!0,depthWrite:!1,side:Je,forceSinglePass:!0})));U(this,"xyz",new Ne(new Float32Array(Ga*12),3).setUsage(Si));U(this,"rgba",new Ne(new Float32Array(Ga*16),4).setUsage(Si));U(this,"air",47);U(this,"wait",0);const t=[],e=[];for(let n=0;n<Ga;n++){const s=4*n;t.push(s,s+1,s+2,s,s+2,s+3),e.push(0,0,1,0,1,1,0,1)}this.geometry.setIndex(t),this.geometry.setAttribute("uv",new de(e,2)),this.geometry.setAttribute("position",this.xyz),this.geometry.setAttribute("color",this.rgba),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.clear()}random(){return(this.air=Math.imul(this.air,1664525)+1013904223>>>0)/4294967296}clear(){this.mesh.visible=!1,this.wait=0;for(const t of this.motes)t.t=0}spawn(t,e,n=!1,s=!1){const{x:r,z:o}=t.at;if(Dn(r,o)<1.17||Math.max(Math.abs(r),Math.abs(o))>ce||s&&this.wait>0)return;const a=e===1||e===2,l=e===1?ys(r,o):e===3?.3+.5*lr(r,o):0;if(s&&(this.wait=a?.042:.077,l>.55))return;const c=Bt(t.force/6),h=ue(e,r,o),f=s?a?2:1:Math.round((n?5:4+c*7)*(a?1.4:1)*(1-.5*l));let p=0;for(const m of this.motes){if(m.t>0)continue;m.fog=!s&&p%4===0;const x=(p+++this.random()*.7)*2.4,g=(.36+this.random()*.88)*(.52+c*.91)*(m.fog?.52:1),d=m.fog?.28+this.random()*.37:(.43+this.random()*.78)*(1+c*.74);m.size=m.fog?.078+this.random()*.046:(.018+this.random()*.032)*(a?.9:1.14),m.pos.set(r+.065*Math.sin(x),h+.035,o+.065*Math.cos(x)),m.velocity.set(Math.sin(x)*g,d,Math.cos(x)*g);const u=qi[e];if(m.color.set(m.fog?u.lip:this.random()<.38?u.ink:this.random()<.5?u.albedo:u.lip),m.life=m.t=(m.fog?.36:.22)+this.random()*.14,p>=f)break}}update(t,e,n,s){this.wait-=t;const r=n.matrixWorld.elements;let o=0;for(const a of this.motes){if(a.t<=0)continue;const l=Math.min(t,a.t===a.life?.024:.061);if(a.t-=l,a.t<=0)continue;const c=a.t/a.life;a.pos.addScaledVector(a.velocity,l),a.velocity.y-=(a.fog?1.26:10.2)*l;const{x:h,y:f,z:p}=a.pos;if(f<ue(e,h,p)+.004){a.t=0;continue}if(a.alpha=Bt(c*2.25)*(a.fog?.23:.89),a.r=a.size*(a.fog?2.06-c:Bt(c*2.9)),s)for(let m=0;m<4;m++){const x=(m===1||m===2?1:-1)*a.r,g=(m<2?-1:1)*a.r*(a.fog?.6:.89);this.xyz.setXYZ(o*4+m,h+x*r[0]+g*r[4],f+x*r[1]+g*r[5],p+x*r[2]+g*r[6]),this.rgba.setXYZW(o*4+m,a.color.r,a.color.g,a.color.b,a.alpha)}o++}this.mesh.visible=o>0,this.geometry.setDrawRange(0,o*6),s&&o&&(this.xyz.needsUpdate=this.rgba.needsUpdate=!0)}}const fn=(i=0,t=0,e=0)=>new J(i,t,e),bn=(i,t,e)=>i.clone().lerp(t,e),Ws=(i,t)=>t.clone().sub(i).normalize(),Ir=(i,t)=>fn().crossVectors(i,t).normalize(),nv=Math.PI*2,iv=fn(-.44,.79,.38).normalize(),sv=fn(.41,.45,-.78).normalize();class kf{constructor(t){U(this,"base",[]);U(this,"faces",[]);U(this,"fine",[]);U(this,"hubs",[]);U(this,"edges",[]);U(this,"links",[]);U(this,"edgeIndex",new Map);U(this,"nails",[]);U(this,"points",[]);U(this,"normals",[]);U(this,"colors",[]);U(this,"lights",[]);U(this,"warmth",[]);U(this,"signs");U(this,"count",0);this.signs=t?-1:1}vertex(t,e=1,n=0){const s=this.count++;if(s===this.base.length)this.base.push({p:t,c:e,w:n});else{const r=this.base[s];r.p=t,r.c=e,r.w=n}return s}strip(t,e,n=!1){if(!this.fine.length)for(let s=0;s<t.length;s++){if(n&&(s===8||s===9))continue;const r=(s+1)%t.length;this.faces.push([t[s],e[s],e[r],t[r]])}}sculpt(t,e,n,s,r){this.count=0,this.nails.length=0;let o=[],a=[];for(let f=0;f<t.length;f++){const[p,m,x,g=1]=t[f],d=[],u=Ws(t[Math.max(f-1,0)][0],f+1<t.length?t[f+1][0]:bn(e[1].j[0],e[2].j[0],.5)),v=Ir(r,u).multiplyScalar(this.signs),_=Ir(u,v).multiplyScalar(this.signs);v.dot(s)<0&&(v.negate(),_.negate());const M=Bt((f-2)/3);for(let b=0;b<20;b++){const w=b<9?(b-4)/4:b===9?1:b===19?-1:(14-b)/4,C=b<9?1:b<10||b===19?0:-1,I=w*(1.31-.31*w*w-M*.22*(1-w*w)),T=Math.sqrt(Math.max(.02,1-I*I*.89)),A=M*(C<0?.26*Math.abs(w):b%2?.128:-.079),k=p.clone().addScaledVector(v,m*I*(C?.962:1.05)).addScaledVector(_,C*x*(T+A)+(.086-.11*w*w)*M);f>2&&b>=8&&b<=10&&k.addScaledVector(_,this.signs>0?-.156:-.036).addScaledVector(v,this.signs>0?-.132:0),d.push(this.vertex(k,g*(C<0?.932:C>0&&b%2?1+.055*M:1-.065*M),C<0?.44:.04))}f&&this.strip(o,d,f===4||f===5),f>=3&&a.push(d),o=d}const l=[],c=[],h=[];for(let f=0;f<=8;f++){const p=Math.floor(f/2),m=e[Math.max(0,p-(f%2?0:1))],x=e[Math.min(3,p)],g=(m.r+x.r)/2,d=bn(m.j[0],x.j[0],.5),u=bn(m.j[1],x.j[1],.5),v=bn(d,u,f%2?.035:.148);(!f||f===8)&&v.addScaledVector(s,(f?1:-1)*g*.99);const _=f%2?1.27:.802;if(l.push(this.vertex(v.clone().addScaledVector(r,g*_),f%2?1.008:.948,.22)),c.push(this.vertex(v.clone().addScaledVector(r,-g*_),f%2?.926:.876,.59)),!(f%2)){const M=bn(v,u,f&&f<8?.2:0);(!f||f===8)&&M.addScaledVector(s,(f?1:-1)*g*.29),h.push(this.vertex(M,f&&f<8?.69:.96,.67))}}this.strip(o,l.concat(h[4],c.slice().reverse(),h[0]));for(let f=0;f<4;f++){const p=f*2;this.digit([l[p+1],l[p+2],h[f+1],c[p+2],c[p+1],c[p],h[f],l[p]],e[f],!1)}this.digit([a[0][9],a[0][10],a[1][10],a[2][10],a[2][9],a[2][8],a[1][8],a[0][8]],n,!0),this.fine.length||this.connect()}digit(t,{j:[e,n,s,r],r:o,n:a},l){const c=Ws(e,n),h=Ws(n,s),f=Ws(s,r),p=c.clone().add(h).normalize(),m=h.clone().add(f).normalize(),x=I=>r.clone().addScaledVector(f,o*I),g=[];let d=t;const u=[c,c,p,h,m,f,f,f,f],v=[],_=[];for(let I=8;I>=0;I--){const T=u[I];_[I]=I===8?Ir(a,T).multiplyScalar(this.signs):_[I+1].clone().applyQuaternion(new ci().setFromUnitVectors(u[I+1],T)),v[I]=Ir(T,_[I]).multiplyScalar(this.signs)}const M=this.base[t[0]].p.clone().sub(this.base[t[4]].p),b=Math.atan2(M.dot(_[0]),M.dot(v[0])),w=(I,T,A,k,z)=>{const X=g.length,et=[],nt=b*Math.pow(Math.max(0,1-(X+1)/(l?6:4)),1.7);for(let st=0;st<8;st++){const at=st*nv/8+nt,it=Math.sin(at),mt=Math.cos(at),yt=mt<0?1.055:1,Et=o*(st%2?1.16:1.055),Xt=I.clone().addScaledVector(_[X],it*Et*T).addScaledVector(v[X],mt*Et*A*yt);et.push(this.vertex(Xt,k*(1+.048*mt),z-.24*mt))}this.strip(d,et),d=et,g.push(et)};w(bn(e,n,l?.34:.32),l?1.15:1.146,l?1.17:1.144,.961,.19),w(bn(e,n,.747),.981,.982,1.012,.16),w(n.clone().addScaledVector(v[2],o*.104),1.163,1.136,.925,.69),w(bn(n,s,.37),.926,.912,.995,.29),w(s.clone().addScaledVector(v[4],o*.069),1.026,1.073,.93,.689),w(bn(s,r,.516),.924,.903,1.02,.51),w(x(0),.985,.92,1.022,.64),w(x(.632),.863,.796,1.012,.81),w(x(.975),.446,.404,1.026,.77);const C=this.vertex(x(1.032),1,.85);if(!this.fine.length)for(let I=0;I<8;I+=2)this.faces.push([d[I],C,d[(I+2)%8],d[I+1]]);this.nails.push({rows:g.slice(5),creases:[g[2],g[4]]})}edge(t,e){return Math.min(t,e)*4096+Math.max(t,e)}connect(){this.hubs=this.base.map(()=>({edges:[],faces:[]})),this.faces.forEach((e,n)=>{const s=[];e.forEach((r,o)=>{const a=e[(o+1)%4],l=this.edge(r,a);this.hubs[r].faces.push(n);let c=this.edgeIndex.get(l);c===void 0?(c=this.edges.length,this.edges.push({a:r,b:a,l:n,r:-1}),this.hubs[r].edges.push(c),this.hubs[a].edges.push(c),this.edgeIndex.set(l,c)):this.edges[c].r=n,s.push(this.base.length+this.faces.length+c)}),this.links.push(s),e.forEach((r,o)=>this.fine.push([r,s[o],this.base.length+n,s[(o+3)%4]]))});const t=this.base.length+this.faces.length+this.edges.length;this.points=Array.from({length:t},()=>fn()),this.normals=this.points.map(()=>fn()),this.colors=this.points.map(()=>fn())}refine(){const t=this.points,e=this.base,n=e.length,s=n+this.faces.length,r=this.lights,o=this.warmth;for(let a=0;a<this.faces.length;a++){const[l,c,h,f]=this.faces[a],p=n+a;t[p].copy(e[l].p).add(e[c].p).add(e[h].p).add(e[f].p).multiplyScalar(.25),r[p]=(e[l].c+e[c].c+e[h].c+e[f].c)*.25,o[p]=(e[l].w+e[c].w+e[h].w+e[f].w)*.25}for(let a=0;a<this.edges.length;a++){const{a:l,b:c,l:h,r:f}=this.edges[a],p=s+a;t[p].copy(e[l].p).add(e[c].p),f>=0?t[p].add(t[n+h]).add(t[n+f]).multiplyScalar(.25):t[p].multiplyScalar(.5),r[p]=(e[l].c+e[c].c)*.5,o[p]=(e[l].w+e[c].w)*.5}for(let a=0;a<n;a++){const{faces:l,edges:c}=this.hubs[a],h=c.length;if(r[a]=e[a].c,o[a]=e[a].w,!h||h!==l.length){t[a].copy(e[a].p);continue}t[a].set(0,0,0);for(const f of l)t[a].add(t[n+f]);for(const f of c){const{a:p,b:m}=this.edges[f];t[a].add(e[a===p?m:p].p)}t[a].multiplyScalar(1/(h*h)).addScaledVector(e[a].p,1-2/h)}}finish(t,e,n){this.refine();const s=this.points,r=this.normals,o=this.colors,a=this.warmth,l=this.lights,c=fn(),h=fn(),f=fn();for(let m=0;m<s.length;m++)l[m]*=t(s[m]),r[m].set(0,0,0);for(const[m,x,g,d]of this.fine)f.crossVectors(c.subVectors(s[g],s[m]),h.subVectors(s[d],s[x])).normalize().multiplyScalar(this.signs),r[m].add(f),r[x].add(f),r[g].add(f),r[d].add(f);for(let m=0;m<s.length;m++){const x=r[m].normalize(),g=a[m],d=s[m],u=Bt(.52+.48*x.y),v=Bt(x.dot(iv)*.82+.18),_=(.261+.337*u+.449*v+.236*Bt(x.dot(sv))**3)*l[m]*e(d,x),M=(.102*v**16+.027*u**6)*_;o[m].set((.576+.047*g)*_+M,(.249-.042*g)*_**1.12+M*.88,(.136-.014*g)*_**1.05+M*.84)}const p=m=>n(s[m],o[m]);for(const[m,x,g,d]of this.fine)p(m),p(x),p(g),p(m),p(g),p(d);if(this.signs>0){const m=(g,d)=>{const u=20+d,v=40+d,_=[.805,.827,.874,.899,.928,.984,1.023,1.07,1.096][g],M=_>1?bn(s[v],s[60+d],_-1):bn(s[u],s[v],_);M.addScaledVector(r[v],[.008,.038,.042,.029,.044,.055,.044,.038,.005][g]);const b=g===2||g===6?fn(.86,.403,.057):g===3||g===8?fn(.188,.013,.009):fn(.602,.038,.028);return{p:M,c:b.multiplyScalar(o[v].x/.578)}};let x=Array.from({length:20},(g,d)=>m(0,d));for(let g=1;g<9;g++){const d=x.map((u,v)=>m(g,v));for(let u=0;u<20;u++){const v=(u+1)%20,_=x[u],M=x[v],b=d[u],w=d[v];n(_.p,_.c),n(M.p,M.c),n(b.p,b.c),n(b.p,b.c),n(M.p,M.c),n(w.p,w.c)}x=d}}for(const{rows:m,creases:x}of this.nails){const g=(v,_)=>this.base.length+this.faces.length+this.edgeIndex.get(this.edge(v,_));for(const v of x){const _=[v[7],g(v[7],v[0]),v[0],g(v[0],v[1]),v[1]],M=Ws(s[_[0]],s[_[4]]),b=fn(),w=fn();for(let C=0;C<4;C++){const I=_[C],T=_[C+1],A=s[I].clone().addScaledVector(r[I],.0028),k=s[T].clone().addScaledVector(r[T],.0028),z=Ir(M,r[T]),X=A.clone().addScaledVector(z,C?.009:.002),et=k.clone().addScaledVector(z,C===3?.002:.009);this.signs>0&&(t(A),t(k),t(X),t(et)),b.copy(o[I]).multiplyScalar(C?.68:.93),w.copy(o[T]).multiplyScalar(C===3?.93:.68),n(A,b),n(X,b),n(k,w),n(k,w),n(X,b),n(et,w)}}let d=[],u=[];for(let v=0;v<6;v++){const _=m[Math.floor(v/2)],M=m[Math.floor(v/2)+1],b=[],w=[],C=v%2?g(_[0],M[0]):_[0];for(let I=-2;I<=2;I++){const T=I<0?7:1,A=v%2?g(_[T],M[T]):_[T],k=Math.abs(I),z=[.463,.754,.867,.859,.787,.55][v]*k/2,X=bn(r[C],r[A],z).normalize(),et=bn(s[C],s[A],z),nt=.004+(v%2?.004:0)+.014*z*(1-z)*4;et.addScaledVector(X,nt),(v===0||v===5)&&et.addScaledVector(Ws(s[m[0][0]],s[m[3][0]]),(v?1:-1)*(.01-.004*k)),t(et);const st=Bt(.45+.55*X.y),at=.162+o[C].x/.714,it=(v===5?.295:v===4?.079:0)+.081*st**5*(I===-1?1:.25),mt=(v===0?.803:v===1?.947:1)*(k===2?.901:1),yt=fn(.712+it,.356+it,.264+it).multiplyScalar(at*mt);if(b.push(et),w.push(yt),v&&I>-2){const Et=I+2;n(d[Et-1],u[Et-1]),n(d[Et],u[Et]),n(et,yt),n(d[Et-1],u[Et-1]),n(et,yt),n(b[Et-1],w[Et-1])}}d=b,u=w}}}}const ti=(i=0,t=0,e=0)=>new J(i,t,e),pl=(i,t,e)=>i.clone().lerp(t,e),Xn=(i,t,e)=>{const n=Bt((e-i)/(t-i));return n*n*(3-2*n)},ml=9e3;class rv{constructor(){U(this,"pos",new Ne(new Float32Array(9*ml),3).setUsage(Si));U(this,"rgb",new Ne(new Float32Array(9*ml),3).setUsage(Si));U(this,"paint",new Ne(new Float32Array(12*ml),4).setUsage(Si));U(this,"geometry",new Be().setAttribute("position",this.pos).setAttribute("color",this.paint));U(this,"mesh",new be(this.geometry,new jn({vertexColors:!0,side:Je})));U(this,"depth",new be(this.geometry,new jn({colorWrite:!1,side:Je})));U(this,"contact",ti());U(this,"joints",[]);U(this,"supports",[]);U(this,"pinch",[]);U(this,"shadows",[]);U(this,"count",0);U(this,"key","");U(this,"revision",0);U(this,"bridgeCount",0);U(this,"grip",ti());U(this,"arena",0);U(this,"striker");U(this,"rival");U(this,"opticsKey","");U(this,"brace",new kf(!1));U(this,"hold",new kf(!0));U(this,"put",(t,e)=>{this.pos.setXYZ(this.count,t.x,t.y,t.z),this.rgb.setXYZ(this.count,e.x,e.y,e.z),this.paint.setXYZW(this.count++,e.x,e.y,e.z,1)});U(this,"surface",t=>{const e=this.floor(t)+8e-4;t.y=Math.max(t.y,e);const n=s=>{const r=t.x-s.x,o=t.y-s.y,a=t.z-s.z,l=Lt+.001,c=r*r+o*o+a*a;if(c<l*l&&c>0){const h=l/Math.sqrt(c);t.set(s.x+h*r,s.y+h*o,s.z+h*a)}};return this.striker&&n(this.striker),this.rival&&n(this.rival),t.y=Math.max(t.y,this.floor(t)+8e-4),.724+.276*Bt((t.y-e)*4)});U(this,"blockers",[]);U(this,"ao",(t,e)=>{let n=0;for(let s=0;s<this.blockers.length;s++){const{p:r,r:o}=this.blockers[s],a=r.x-t.x,l=r.y-t.y,c=r.z-t.z,h=a*a+l*l+c*c;if(h>.92)continue;const f=e.x*a+e.y*l+e.z*c;f>0&&(n+=Math.min(.37,o*o*f/(h*Math.sqrt(h))*.68)*(.92-h))}return 1-Math.min(.43,n)});this.mesh.material.forceSinglePass=!0,this.depth.visible=this.depth.frustumCulled=!1,this.depth.renderOrder=2,this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=3,this.geometry.setDrawRange(0,0)}floor(t){return ue(this.arena,t.x,t.z)}sightline(t,e=!1,n,s=[],r=!1){if(!this.mesh.visible||!n)return;const o=[this.revision,n.x,n.y,n.z,t,+r,+e,...s.flatMap(u=>u.toArray())].join(",");if(this.opticsKey===o)return;this.opticsKey=o;const a=Math.acos(Bt(Math.cos(t),-1,1)),l=[],c=(u,v,_)=>{const M=u.clone().sub(n),b=M.length();M.normalize(),l.push({x:M.x,y:M.y,z:M.z,d:b,size:(b/v)**2,light:_})};r&&c(ti(0,.022,0),.805,.22);for(const u of s)!this.striker||this.grip.distanceToSquared(u)>1e-4?c(u,.29,.17):a>.23&&c(u,.19,1-.765*Xn(.23,.54,a));const h=this.grip.clone().sub(n),f=h.length();h.normalize();const p=Xn(.28,.72,a),m=1-.205*Xn(.71,1.49,a),x=this.pos.array,g=this.paint.array;let d=!1;for(let u=0,v=3;u<this.count*3;u+=3,v+=4){const _=x[u]-n.x,M=x[u+1]-n.y,b=x[u+2]-n.z,w=h.x*_+h.y*M+h.z*b;let C=m*Xn(.104+.219*p,.357+.421*p,w/f);if(f>11){const T=x[u]-this.grip.x,A=x[u+1]-this.grip.y,k=x[u+2]-this.grip.z;C*=1-Xn(11,14,f)*Xn(36,81,T*T+A*A+k*k)}const I=_*_+M*M+b*b;for(let T=0;T<l.length;T++){const A=l[T],k=A.x*_+A.y*M+A.z*b;if(k<=0||k>=A.d)continue;const z=(I-k*k)*A.size;z>k*k*2.9||(C=Math.min(C,A.light+(1-A.light)*Xn(.53,2.9,z/(k*k))))}C<.995&&(d=!0),g[v]=C}this.paint.needsUpdate=!0,this.depth.visible=d,this.mesh.material.transparent!==d&&(this.mesh.material.transparent=d,this.mesh.material.needsUpdate=!0)}hide(){this.depth.visible=!1,this.mesh.visible&&(this.mesh.visible=!1,this.key="",this.revision++)}shade(t,e,n){this.shadows.push({at:ti(t.x,this.floor(t)+.01,t.z),r:e,alpha:n})}pose(t,e=!0,n,s){if(t.tick>=no||!e&&t.tick>Ce+6){this.hide();return}const{origin:r,s:o}=t;this.arena=t.arena;const a=_o(t),l=Math.sin(o.angle),c=Math.cos(o.angle),h=s?.matrixWorld.elements;let f=0;if(a.lift>0){const ut=h?(h[12]-a.x)*h[8]+(h[13]-r.y)*h[9]+(h[14]-a.z)*h[10]:7.4;f=Math.round(Bt(a.lift*(h?c*h[10]-l*h[8]:.8)/Math.max(2,ut),-.34,.34)*5e3)/5e3}const p=xc(t,t.tick,h?f:void 0),m=[+!!h,f,t.arena,r.x,r.y,r.z,o.angle,o.power,o.side,o.roll,o.loft,t.tick,+e,n?.x,n?.y,n?.z].join(",");if(m===this.key)return;this.key=m,this.revision++,this.count=0,this.shadows=[],this.joints=[],this.supports=[],this.blockers=[],this.grip.set(a.x,a.y,a.z),this.striker=t.tick<=Ce?this.grip:void 0,this.rival=n?ti(n.x,n.y,n.z):void 0;const x=Bt((t.tick-Ce)/(no-Ce)),g=e?Xn(.08,.95,x):0,d=Math.sin(Math.PI*Bt(x*2.45))*o.power,u=ti(c,0,l),v=(ut,_t,ht)=>ti(c*ut-l*ht,_t,l*ut+c*ht),_=this.floor(ti(r.x,0,r.z)),M=ti(r.x,Math.max(_,-.104),r.z),b=(ut,_t,ht)=>v(ut,_t,ht).add(M),w=a.load,C=Bt(a.lift/1.627),I=v(3.48*g,2.62*g,1.63*g),T=(ut,_t,ht)=>{const lt=b(ut,0,_t);if(this.rival&&Math.abs(this.rival.y-this.floor(lt))<.56){const wt=lt.clone().sub(this.rival);wt.y=0,wt.length()<Lt+ht+.045&&(wt.lengthSq()<.002&&wt.copy(u),wt.setLength(Lt+ht+.045),lt.x=this.rival.x+wt.x,lt.z=this.rival.z+wt.z)}return lt.y=this.floor(lt)+ht*.692,this.supports.push(lt),this.shade(lt,ht*2.39,.686*(1-g)),this.supports.length<=3&&this.shade(lt,ht*1.132,.83*(1-g)),lt.add(I)},A=(ut,_t,ht)=>{this.joints.push(ut);for(let lt=1;lt<4;lt++)this.blockers.push({p:ut[lt],r:_t});return{j:ut,r:_t,n:ht.normalize()}},k=Bt(.67*w+.33*C),z=.448*k-.105*d,X=(ut,_t,ht)=>b(ut,_t,ht).add(I),et=(ut,_t,ht)=>X(ut-.085*k,_t+.262*C-.082*d,ht+z),nt=(ut,_t,ht)=>X(ut,_t+.048*k,ht+z*.34),st=T(1.018,2.841,.178),at=T(.387,3.007,.186),it=T(1.465,2.695,.154),mt=T(.015,3.871,.226),yt=A([et(.897,.974,1.874),nt(.847,.55,2.012),X(.846,.191,2.403),st],.178,v(-.243,-.86,-.43)),Et=A([et(.466,1.013,1.912),nt(.419,.591,2.056),X(.407,.218,2.573),at],.186,v(-.294,-.869,-.41)),Xt=A([et(1.311,.892,1.991),nt(1.261,.542,2.009),X(1.284,.184,2.351),it],.154,v(.211,-.86,-.12)),ne=A([X(.595,.868,3.689+z*.395),X(.399,.615,3.692),X(.21,.394,3.758),mt],.226,v(-.33,.596,.716));this.contact.set(p.x,p.y,p.z);const te=this.contact.clone().add(I).add(v(0,.064*d,-.094*d)),zt=1.982+.545*k-.105*d,S=zt+l*(a.x-r.x)-c*(a.z-r.z),R=Math.max(.358,a.y-M.y-f*S),N=X(0,R-.082*d,zt);N.addScaledVector(u,u.dot(te.clone().sub(N)));const B=pl(N,te,.404).add(v(0,.032+.036*k,0)),F=pl(N,te,.743).add(v(0,.019+.022*k,0));B.y=Math.max(B.y,this.floor(B)+.19),F.y=Math.max(F.y,this.floor(F)+.168);const V=A([N,B,F,te],.172,v(-.106,.99,.054)),j=(ut,_t,ht,lt)=>X(ut-.085*k*lt,_t+(.262*C-.082*d)*lt,ht+z*lt),y=[[j(4.957,2.386,8.43,.05),.994,.783],[j(2.24,1.353,4.865,.248),.813,.645],[j(1.616,1.068,3.949,.426),.711,.461,.86],[j(1.296,1.05,3.594,.552),.812,.476],[j(.969,1.065,3.136,.736),1.008,.516],[j(.79,1.027+.24*(R-1),2.516,.895),.986,.419]];this.brace.sculpt(y,[Xt,yt,Et,V],ne,v(-.89,.018,.456).normalize(),v(-.07,.987,-.063).normalize()),this.shade(X(.726,0,3.008),1.255,.503*(1-g));const O=1-Xn(0,.063,o.power),W=Xn(0,Ce*.925,t.tick),D=e?Xn(.017,.999,x):0,H=v(-3.69*D,2.71*D,1.13*D),G=(ut,_t,ht)=>v(ut-.814*W-.137*O,_t+.53*W+.08*O,ht-.171*W).add(H).add(this.grip),q=Bt(-_-.65*a.lift,0,.62),ot=(ut,_t,ht)=>G(ut,_t+q,ht),vt=$f(t),xt=ti(vt.x,vt.y,vt.z),P=v(1,.493,0);P.addScaledVector(xt,-xt.dot(P)).normalize();const E=.165,$=.143,rt=((Lt+E)**2+(Lt+Un)**2-(E+Un+.033)**2)/(2*(Lt+E)*(Lt+Un));P.multiplyScalar(Math.sqrt(1-rt*rt)).addScaledVector(xt,rt);const Z=(ut,_t)=>{const ht=this.grip.clone().addScaledVector(P,ut*(Lt+_t));ht.addScaledVector(ut>0?v(-.428,1.028,.18):v(-.913,.516,-.408),W),ut>0&&ht.addScaledVector(u,.367*Math.sin(Math.PI*W)),ht.addScaledVector(P,ut*O*.134).add(H),ht.y=Math.max(ht.y,this.floor(ht)+_t*.95);const lt=ht.clone().sub(this.grip);if(W)lt.length()<Lt+_t&&ht.copy(this.grip).add(lt.setLength(Lt+_t));else for(let wt=0;wt<5;wt++){const Gt=Math.max(lt.y,this.floor(ht)+_t*.96-this.grip.y),ae=Math.sqrt(Math.max(0,(Lt+_t+O*.134)**2-Gt*Gt))/Math.max(1e-5,Math.hypot(lt.x,lt.z));lt.set(lt.x*ae,Gt,lt.z*ae),ht.copy(this.grip).add(lt)}return ht},K=Z(-1,$),pt=Z(1,E);this.pinch=[pt,K];const gt=[];for(let ut=0;ut<3;ut++){const _t=-1.696+ut*.353,ht=.766+ut*.097,lt=-.171+.196*ut,wt=ut*.03+w*.052,Gt=.136+ut*.014,ae=ot(_t,ht,lt),ie=ot(_t+.052,ht-.163-ut*.018,lt-.488-ut*.099),en=ot(_t+.052,ht-.47-ut*.039+wt,lt-.559-ut*.117),Ze=ot(_t-.037,ht-.368-ut*.03+wt*1.33,lt-.234-ut*.118);for(const Jn of[ie,en,Ze])Jn.y=Math.max(Jn.y,this.floor(Jn)+Gt*1.12);gt.push(A([ae,ie,en,Ze],Gt,v(-.297,-.911,.322)))}const It=K.clone().add(v(-.173,.315,-.106)),Dt=ot(-.597,1.019,.216),Mt=pl(Dt,It,.58).add(v(-.115,.021,-.211)),Tt=A([Dt,Mt,It,K],.171,v(-.64,-.483,-.697)),Ht=pt.clone().add(v(.168-.312*W,.378-.149*W,.095)),Ft=A([ot(-.486,1.282,.941),ot(.194,.972,.58),Ht,pt],.199,v(.253,-.285,.944)),Rt=[[ot(-6.85,4.937,2.715),.871,.778],[ot(-2.996,2.79,1.963),.636,.571],[ot(-1.907,2.024,1.384),.499,.352,.883],[ot(-1.768,1.81,1.162),.581,.378],[ot(-1.465,1.525,.781),.773,.428],[ot(-1.277,1.252,.354),.832,.361]];this.hold.sculpt(Rt,[...gt,Tt],Ft,v(.823,.24,.556).normalize(),v(-.212,.854,-.542).normalize()),this.shade(ot(-.819,.25,-.418),1.05,(.262-.127*C)*(1-D)),this.striker&&this.blockers.push({p:this.grip,r:Lt*1.15});const qt=Ht.clone().sub(pt),Y=1/qt.lengthSq(),bt=ut=>{const _t=ut.x-pt.x,ht=ut.y-pt.y,lt=ut.z-pt.z;if(_t*_t+ht*ht+lt*lt<.46){const wt=Bt((_t*qt.x+ht*qt.y+lt*qt.z)*Y),Gt=_t-qt.x*wt,ae=ht-qt.y*wt,ie=lt-qt.z*wt,en=Gt*Gt+ae*ae+ie*ie,Ze=.225+.018*wt;if(en<Ze*Ze&&en>0){const Jn=Ze/Math.sqrt(en)-1;ut.x+=Gt*Jn,ut.y+=ae*Jn,ut.z+=ie*Jn}}return this.surface(ut)};if(this.brace.finish(bt,this.ao,this.put),this.bridgeCount=this.count,this.hold.finish(this.surface,this.ao,this.put),this.count>this.pos.count)throw Error("Grip geometry budget exceeded");this.geometry.setDrawRange(0,this.count),this.pos.needsUpdate=this.rgb.needsUpdate=this.paint.needsUpdate=!0,this.mesh.visible=!0}}const cn=(i=0,t=0,e=0)=>new J(i,t,e),av=cn(0,1,0);function ov(i,t,e,n){const s=t/e>1.03,r=i.current,o=i.world.balls[i.targetIndex],a=Math.hypot(r.x-i.target.x,r.z-i.target.z),l=Bt(1-a/3.25),c=!i.challenge&&i.hunting,h=i.hunting?Bt((1.55-a)*1.6):0,f=c&&o.live&&o.y<.15,p=c||f?Math.max(0,a-3)*(f?.32:r.y<.15?.24:.07):0,m=s?.31:Bt((1.19-t/e)*3.28,.65,2.6),x=5.99-l*.29-h*.43+p+m*.72,g=Math.max(4.83+l*.56+h*.42+m*.83,f?o.y+.59*(x+a):0),d=Math.atan2(g-r.y,x);let u=d+(s?.018:.011)-(n?.028:0)+l*.058+h*.083,v=(s?48:52)+(n?3:0);if(c||i.tossing||i.qualifying){const _=x+a*Math.cos(i.view-i.bearing),M=g-(c||f?o.y:.02),b=Math.atan2(M,_)-Math.asin(Lt/Math.hypot(M,_)),w=d+Math.asin(Lt/Math.hypot(g-r.y,x)),C=1-2*Bt((e<=520?116:e<=680?144:155)/e,.16,.375),I=1-2*Bt((e<=520?65:92)/e,.1,.21);let T=Math.tan(v*Math.PI/360);for(;b+Math.atan(T*C)<w-Math.atan(T*I)&&v<72;)v+=1,T=Math.tan(v*Math.PI/360);u=Bt(u,w-Math.atan(T*I),b+Math.atan(T*C))}return{back:x,h:g,pitch:u,fov:v}}class lv{constructor(t,e=0,n=0){U(this,"scene",new Fh);U(this,"tracks",new Q3);U(this,"fringe",[new bi(cn(1,0,0),100),new bi(cn(0,0,1),100)]);U(this,"camera",new Nn(45,1,.04,96));U(this,"engine");U(this,"cpu");U(this,"balls",Array.from({length:6},(t,e)=>G3(e%2)));U(this,"designs",[0,3]);U(this,"lenses",[]);U(this,"painted",-1);U(this,"drawn");U(this,"hand",new rv);U(this,"selected",-1);U(this,"marked",-1);U(this,"shade",W3());U(this,"auras",this.balls.map(()=>new J0(new Su({map:this.shade,transparent:!0,opacity:.6,depthWrite:!1,blending:yl}))));U(this,"fingerShadows",Array.from({length:10},()=>this.shadow(4792362,.31)));U(this,"shadows",this.balls.map(()=>this.shadow(4396326,.66)));U(this,"blurs",this.balls.map(()=>this.shadow(4530214,.39)));U(this,"circles",this.balls.map((t,e)=>this.ring(pc[e%2],.28,.311)));U(this,"posts",[Lf(),Lf()]);U(this,"path",new tp(new bo(.041,8,6),new jn({color:16774350,depthTest:!1,transparent:!0,depthWrite:!1}),224));U(this,"cursor",this.ring("#fff4ce",.21,.245));U(this,"point",cn());U(this,"face",cn());U(this,"focus",cn());U(this,"direction",0);U(this,"dust",new ev);U(this,"last",this.balls.map(()=>cn()));U(this,"flash",this.ring("#ffffd6",.29,.329));U(this,"flashAge",0);U(this,"prevPhase","");U(this,"lastTurn",0);U(this,"ratio",1);U(this,"width",0);U(this,"h",0);U(this,"time",0);U(this,"arena",-1);U(this,"skin",0);U(this,"canvas");U(this,"env");U(this,"tour",!1);U(this,"motion");U(this,"motionEnabled",!0);U(this,"frozen",!1);this.canvas=t;const s=t.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"});s&&(this.engine=new qg({canvas:t,context:s,alpha:!1,antialias:!0})),this.engine&&(this.engine.localClippingEnabled=!0),this.engine?.setPixelRatio(Math.min(devicePixelRatio||1,1.65)),this.setArena(e),this.setStrikers(n,3),this.path.frustumCulled=!1,this.path.count=0,this.path.renderOrder=4,this.cursor.visible=!1,this.cursor.renderOrder=5,this.scene.add(this.tracks.mesh,this.hand.depth,this.hand.mesh,...this.fingerShadows,...this.balls,...this.auras,...this.shadows,...this.blurs,...this.posts,...this.circles,this.path,this.cursor,this.flash,this.dust.mesh),this.resize()}setArena(t){if(t===this.arena)return;if(this.env){for(const s of this.env.children)s instanceof be&&(s.material.map?.dispose(),s.material.dispose(),s.geometry.dispose());this.scene.background instanceof qe&&this.scene.background.dispose(),this.scene.remove(this.env),this.cpu=void 0}this.env=new Fh,this.motion=X3(this.env,t),this.motion.enabled=this.motionEnabled,this.arena=t,this.tracks.clear(t),this.dust.clear(),this.scene.add(this.env);const[,e,n]=this.env.children.filter(s=>s instanceof be);if(this.engine)for(const s of[e,n])s.material.clippingPlanes=this.fringe;this.scene.background=this.env.background,this.scene.fog=this.env.fog,this.canvas.setAttribute("aria-label",je[t].name+" court in "+(this.engine?"WebGL 2":"Canvas mode")),this.engine||(this.cpu=new Y3(this.canvas,this.env,t)),this.resize()}setStrikers(t,e,...n){for(const[s,r]of[t,e,...n].entries()){if(this.lenses[s]&&this.designs[s]===r)continue;this.designs[s]=r;const o=se[r],a=r3(r,384,!1);this.lenses[s]?.dispose();const l=new kc(a);l.colorSpace=un,r>=20&&(l.minFilter=zn,l.generateMipmaps=!1),this.lenses[s]=l;const c=this.balls[s].material.uniforms;c.painted.value=1,c.lens.value=l,c.tint.value.set(o.shell),c.vein.value.set(o.core),this.auras[s].material.color.set(o.core)}}shadow(t,e){const n=new be(new ra(1,1),new jn({map:this.shade,color:t,opacity:e,transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n}ring(t,e,n){const s=new be(new Bc(e,n,54),new jn({color:t,transparent:!0,depthWrite:!1,side:Je}));return s.rotation.x=-Math.PI/2,s}resize(){this.width=innerWidth,this.h=innerHeight,this.ratio=this.width/this.h,this.camera.aspect=this.ratio,this.cpu?.resize(this.width,this.h),this.engine?.setSize(this.width,this.h,!1),this.camera.updateProjectionMatrix()}plot(t,e=!1,n=!1){if(this.cpu&&(this.cpu.path=t,this.cpu.good=e,this.cpu.short=n),this.path.count=Math.min(t.length,224),this.cursor.visible=!n&&!!t.length,!t.length)return;const s=new Se;for(let o=0;o<this.path.count;o++){const a=t[o],l=n?1.22-.8*o/this.path.count:1.08;this.path.setMatrixAt(o,s.makeScale(l,l,l).setPosition(a.x,a.y-.068,a.z))}this.path.instanceMatrix.needsUpdate=!0;const r=t[t.length-1];this.cursor.position.set(r.x,ue(this.arena??0,r.x,r.z)+.035,r.z),this.path.material.color.set(e?10092473:16773573),this.cursor.material.color.copy(this.path.material.color)}kick(t,e){this.burst({kind:"wall",at:e,force:1.3+t*2.2},!0)}burst(t,e=!1){if(!this.motionEnabled||this.frozen)return;const n=t.kind==="glass";!e&&(n||t.force>2.6)&&(this.flashAge=.214,this.flash.position.set(t.at.x,ue(this.arena,t.at.x,t.at.z)+.045,t.at.z),this.flash.material.color.set(n?"#fffde8":"#ffd78d")),this.dust.spawn(t,this.arena,e)}screen(t,e){const n=cn(t.x,e,t.z).project(this.camera);return{x:(n.x+1)*this.width/2,y:(1-n.y)*this.h/2,visible:n.z<1&&n.z>0}}draw(t,e,n){this.time+=e,this.tracks.update(this.frozen?0:e,!!this.engine);const s=this.ratio>1.03,r=!t,o=t?.phase==="rolling"&&(t.flick?.tick??Ce+1)>Ce||t?.phase==="knockout"||t?.phase==="report"||t?.phase==="pass"||t?.phase==="end",a=t&&this.lastTurn!==t.turn,l=this.camera;let c=44,h=1;if(n){const d=n.world.balls[n.active],u=n.world.balls[n.target],v=n.view-.48,_=u.live?Math.min(32,Math.hypot(u.x-d.x,u.z-d.z)):0,M=3.12+_*(s?.87:1.17),b=3.36+_*.48,w=.32+.16*Bt((_-5)/6);this.face.set(d.x+(u.live?w:0)*(u.x-d.x),.11,d.z+(u.live?w:0)*(u.z-d.z)),this.point.copy(this.face).add(cn(-Math.sin(v)*b,M,Math.cos(v)*b)),c=s?45:52}else if(!t&&this.tour)this.lastTurn=0,this.point.set(s?1.01:.22,s?3.3:3.15,s?6.15:7.01),this.point.multiplyScalar(Ee),this.face.set(0,.36,-5.92*Ee),c=s?52:62;else if(t){const d=t.current;(a||!o)&&(this.direction=t.view);const u=Math.sin(this.direction),v=-Math.cos(this.direction);if(this.lastTurn=t.turn,o){const _=t.world.balls[t.targetIndex],M=t.resetting&&t.claim?t.line(t.next):t.hunting&&_.live?_:me,b=Math.hypot(d.x-M.x,d.z-M.z),w=Math.abs((M.x-d.x)*v-(M.z-d.z)*u);let C=Math.max(b*1.17+3.7,w/this.ratio*1.22+2.15),I=d.x*.51+M.x*.49,T=d.z*.51+M.z*.49;if(!t.challenge&&t.turn<=t.sets.length&&t.phase==="report"){let z=me.z*u-me.x*v,X=z,et=me.z*v+me.x*u,nt=et;for(const it of t.world.balls)if(it.live){const mt=it.z*u-it.x*v,yt=it.z*v+it.x*u;z=Math.min(z,mt),X=Math.max(X,mt),et=Math.max(et,yt),nt=Math.min(nt,yt)}const st=(z+X)*.5,at=(et+nt)*.5;I=at*u-st*v,T=at*v+st*u,C=Math.max(12,(et-nt)*1.19+4,(X-z+2.3)/this.ratio*1.1)}const A=Bt(C,t.phase==="knockout"?5.65:7.95,55);this.point.set(I-u*4.28,A,T-v*4.28),this.face.set(I,0,T),c=s?53:57;const k=t.phase==="rolling"?Bt(t.ticks/32):1;h=1-Math.exp(-e*(1.6+3.8*k*k*(3-2*k)))}else{const _=ov(t,this.width,this.h,this.arena),{back:M,h:b,pitch:w}=_,C=!s&&t.tossing?Bt(-.23*d.x,-.62,.62):0;this.point.set(d.x-u*M+C,b,d.z-v*M),this.face.copy(this.point).add(cn(u*4,-Math.tan(w)*4,v*4)),c=_.fov,this.prevPhase&&this.prevPhase!=="home"&&(h=1-Math.exp(-e*8.1))}}else{this.lastTurn=0;const d=s?-.88:-.35,u=s?1.87:2.04,v=this.arena?s?.231:.369:s?.27:.44,_=s?5.05:5.92;this.point.set(d+(this.cpu?0:Math.sin(this.motion.clock*.2)*.067),u,_),this.face.copy(this.point).add(cn(0,-Math.tan(v)*4,-4)),c=s?44:53}this.motionEnabled||(h=1),this.prevPhase=t?.phase||"home",l.position.lerp(this.point,h),this.focus.lerp(this.face,h),l.fov+=(c-l.fov)*h,l.lookAt(this.focus),l.updateProjectionMatrix(),l.updateMatrixWorld();const f=n??t,p=f?.world.balls[t instanceof Hn?t.nearest(t.active):1-(f?.active??0)],m=n?n.flick:t?.phase==="aim"?vo(t.current,this.drawn??{angle:t.view,power:0,side:0,roll:0,loft:0},p?.live?p:void 0,this.arena):t?.phase==="rolling"||t?.phase==="knockout"?t.flick:void 0;m?this.hand.pose(m,this.motionEnabled,p?.live?p:void 0,l):this.hand.hide();for(const[d,u]of this.fingerShadows.entries()){const v=this.hand.shadows[d];u.visible=this.hand.mesh.visible&&!!v,u.visible&&(u.position.copy(v.at),u.material.opacity=v.alpha*this.hand.mesh.material.opacity,u.scale.set(v.r*2.9,v.r*2.3,1))}this.selected=n?.active??t?.striker??-1,this.marked=n?.target??(t?.hunting?t.targetIndex:-1),this.motion.enabled=this.motionEnabled,this.motion.advance(this.frozen?0:e,!!this.cpu,l.position.z);const x=Math.floor(this.motion.clock*12);for(const[d,u]of this.balls.entries()){const v=(n??t)?.world.balls[d],_=this.shadows[d],M=this.blurs[d],b=this.circles[d],w=!!(r?!this.tour&&d<2:v?.live),C=this.auras[d],I=this.designs[d];if(u.visible=_.visible=M.visible=w,C.visible=w&&I>=20,b.visible=w&&!n&&!r,!w)continue;if(x!==this.painted&&I>=20){const st=this.lenses[d];Eo(st.image,I,x/12,0,!1),st.needsUpdate=!0}const T=r?s?(d?.435:.588)*(this.h<=570?.91:1):(d?.314:.401)*(this.h<=700?.91:1):Lt,A=T/Lt;if(v){u.position.set(v.x,v.y,v.z);const st=m&&this.selected===d&&m.tick<Ce?_o(m):null;if(st&&u.position.set(st.x,st.y,st.z),!n&&t?.resetting&&t.claim?.from===d&&t.phase==="report"){const it=t.line(d),mt=this.motionEnabled?Bt((1.78-t.time)/1.17):1;u.position.lerp(cn(it.x,it.y,it.z),mt*mt*(3-2*mt)),u.position.y+=Math.sin(Math.PI*mt)*1.24}const at=cn().subVectors(u.position,this.last[d]);if(n)u.quaternion.copy(n.pose[d]);else if((!m||d!==this.selected||m.tick>Ce)&&at.lengthSq()<.24&&at.lengthSq()>1e-7){const it=cn().crossVectors(av,at).normalize();u.rotateOnWorldAxis(it,at.length()/Lt)}!n&&!v.out&&this.motionEnabled&&!v.vy&&Ai(v)>2.15&&v.y<ue(this.arena??0,v.x,v.z)+Lt+.04&&!this.frozen&&this.dust.spawn({kind:"drop",at:v,force:.51},this.arena,!1,!0)}else{if(s){const st=Math.min(this.ratio,2.8);u.position.set((d?.145:.58)*st*(d?1:1.18)-.88,T,(d?1.27:2.16)-(this.h<=570?.23:0))}else u.position.set(d?-.51:.035,T,(d?1.46:2.13)-(this.h<=700?.29:0));u.position.y+=ue(this.arena,u.position.x,u.position.z),u.rotation.set(d?.155:-.13,(d?.12:-.63)+Math.cos(this.motion.clock*.26)*.17,d?-.94:.34)}u.material.uniforms.tilt.value=u.rotation.z+.36*u.rotation.y,C.position.copy(u.position),C.scale.setScalar(T*(r?3.38:2.96)),C.material.opacity=(r?.71:.42)+.09*Math.sin(this.motion.clock*2),u.scale.setScalar(A),this.last[d].copy(u.position);const{x:k,z}=u.position,X=ue(this.arena,k,z);_.position.set(k,X+.014,z),M.position.set(k+T*.63,X+.012,z+T*.31),_.scale.set(T*2.65,T*2.23,1),M.scale.set(T*4.45,T*2.75,1),_.material.opacity=.76*Bt(1-(u.position.y-T-X)*1.23,.23,1),m&&d===this.selected&&m.tick<=Ce?b.position.set(m.origin.x,ue(this.arena??0,m.origin.x,m.origin.z)+.029,m.origin.z):b.position.set(k,X+.029,z);const et=-cn(k,X,z).applyMatrix4(l.matrixWorldInverse).z,nt=Bt((d===this.marked?17:13)*et/(.3*this.h*l.projectionMatrix.elements[5]),1,3.5);b.scale.setScalar(Math.max(nt,d===this.selected?1.23+Math.sin(this.motion.clock*4)*.041:d===this.marked?1.18:1.04)),b.material.opacity=o?.95:.86,b.material.color.set(t instanceof Hn?dc[d]:d===this.selected?"#ffdf5d":pc[d%2])}m&&this.hand.sightline(m.s.angle-(n?.view??t.view),!!n,l.position,this.balls.filter(d=>d.visible).map(d=>d.position),!!(t?.tossing||t?.qualifying)&&!n),this.painted=x,this.posts.forEach((d,u)=>{const v=(n??t)?.world.posts[u];d.visible=!!v,v&&(d.position.set(v.x,.29+ue(this.arena,v.x,v.z),v.z),d.scale.set(v.r,1,v.r))}),(!this.motionEnabled||!t||n)&&((this.flashAge>0||this.dust.mesh.visible)&&this.dust.clear(),this.flashAge=0);const g=this.frozen?0:e;if(this.flashAge-=g,this.flash.visible=this.flashAge>0,this.flash.material.opacity=.62*Bt(this.flashAge/.214),this.flash.scale.setScalar(.84+(.214-this.flashAge)*6.6),this.dust.update(g,this.arena,l,!!this.engine),this.engine)for(const[d,u]of["x","z"].entries()){const v=l.position[u],_=this.fringe[d];_.normal[u]=v>0?-1:1,_.constant=Math.abs(v)>ei+.07?ei:100}this.engine?.render(this.scene,l),this.cpu?.render(this,!!n||!!o&&t?.phase!=="end"||l.position.distanceTo(this.point)>.01)}}const cv={press:.056,flick:.125,glass:.236,bank:.161,land:.146,pebble:.11,sink:.397,claim:.324,win:.754},as=24e3;function hv(){let i=1317;return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/2147483648-1)}function fv(i,t=!1){const e=hv();if(i==="grit"||i==="sand"||i==="loam"||i==="stone"){const o=new Float32Array(Math.round(as*1.37)),[a,l,c,h,f]={sand:[.167,.83,.22,.43,.87],loam:[.028,.93,.19,.32,.29],stone:[.009,.946,.105,.91,.74],grit:[.043,.883,.145,.6,.58]}[i];let p=0,m=0;for(let x=0;x<o.length;x++){p=Math.abs(e())>1-a?Math.abs(e()):p*l,m+=(e()-m)*f;const g=.89+.079*Math.sin(x*6*Math.PI/o.length)+.03*Math.sin(x*38*Math.PI/o.length);o[x]=m*(c+h*p)*g*Math.min(1,x/70,(o.length-1-x)/70)}return o}const n=new Float32Array(Math.round(as*cv[i]));function s(o,a,l,c,h=0,f=0){let p=0,m=0;const x=Math.round(as*o);for(let g=x;g<Math.min(n.length,x+as*c*7);g++){const d=(g-x)/as,u=Math.exp(-d/c),v=1+h*(1-Math.exp(-4*d/c));m+=2*Math.PI*a*v/as,p+=f*(e()-p),n[g]+=l*Math.min(1,d*1700)*u*(f?p:Math.sin(m))}}const r=(o,a,l,c=!1)=>{s(o,1479*a,.45*l,.031,.004),s(o,2840*a,.21*l,.019,-.005),s(o,521*a,.32*l,.009,-.14),s(o,0,.46*l,.003,0,.77),s(o+.0011,1812*a,(c?.38:.23)*l,c?.037:.017,-.004),s(o+.0015,3755*a,(c?.16:.062)*l,.014,.003),c&&s(o+.002,4698*a,.087*l,.007)};switch(i){case"press":s(0,418,.49,.008,-.33),s(0,0,.51,.006,0,.31);break;case"flick":s(0,0,.6,.008,0,.65),s(.001,524,.59,.008,-.54),s(.003,187,.51,.022,-.4),s(.005,0,.49,.021,0,.3),s(.002,1740,.18,.009,-.038),s(.001,2925,.074,.004);break;case"glass":r(0,t?1:.91,t?1.03:.89,t);break;case"bank":s(0,0,.78,.006,0,.75),s(0,662,.42,.009,-.052),s(.001,328,.55,.023,-.14),s(.002,1327,.145,.012,-.017),s(.008,0,.67,.027,0,.32),s(.014,176,.28,.021,-.16);break;case"land":s(0,0,.91,.027,0,.26),s(.001,264,.51,.022,-.57),s(.016,0,.4,.022,0,.47);break;case"pebble":s(0,0,.55,.007,0,.75),s(0,1210,.42,.009,-.09),s(.011,621,.34,.017,-.1);break;case"sink":s(0,0,.67,.045,0,.24),s(.004,496,.34,.041,-.69),s(.045,0,.46,.036,0,.135),s(.057,260,.48,.042,-.52),s(.063,144,.42,.051,-.14),s(.121,327,.25,.031,-.22),s(.136,0,.44,.04,0,.11);break;case"claim":r(0,.77,.62),s(.013,244,.37,.031,-.34),r(.092,1.12,.45),s(.111,2196,.11,.045),s(.118,0,.28,.039,0,.21);break;case"win":s(0,0,.5,.097,0,.18),s(.017,212,.46,.067,-.52);for(const[o,a,l]of[[.033,.91,.71],[.092,1.13,.46],[.129,.86,.38],[.223,1.18,.46],[.315,1.06,.24],[.43,.79,.19]])r(o,a,l);s(.21,0,.38,.088,0,.16),s(.218,2359,.08,.068);break}for(let o=0;o<n.length;o++)n[o]=Math.tanh(n[o])*Math.min(1,(n.length-1-o)/100);return n}const uv=[[765,.12,1],[1240,.104,.84],[1410,.119,.76],[590,.114,.7],[725,.107,1.1],[1060,.17,1.18]],dv=["grit","sand","sand","loam","loam","stone"];function pv(i,t){let e=0,n=0,s=0;for(const h of i){if(!h.live||h.out||Math.abs(h.vy)>.03||h.y>ue(t,h.x,h.z)+Lt+.009)continue;const f=Ai(h);f>e&&(e=f,n=h.x,s=h.z)}const[r,o,a]=uv[t],l=t===1?ys(n,s):t===3?lr(n,s)*.75:0,c=Bt((e-.16)/8);return{texture:dv[t],gain:o*c*(1-.45*l),hz:r*(.53+.76*c)*(1-.54*l),pitch:a*(.72+.55*c)}}const mv={press:.07,flick:.075,land:.095,bank:.066,pebble:.1,glass:.053,sink:.19,claim:.16,win:.68};function gv(i){const t=Math.abs(i);return t<=.66?i:Math.sign(i)*(.66+.24*Math.tanh((t-.66)/.24))}class vv{constructor(t=""){U(this,"ctx");U(this,"musicUrl");U(this,"score");U(this,"volume");U(this,"grit");U(this,"filter");U(this,"bed");U(this,"texture");U(this,"cache",new Map);U(this,"live",new Map);U(this,"after",new Map);U(this,"mixAt",0);U(this,"muted",!1);U(this,"hidden",!1);U(this,"music",Ja);U(this,"sfx",Qa);this.musicUrl=t}buffer(t,e=!1){const n=e?"hardGlass":t;let s=this.cache.get(n);if(!s){const r=fv(t,e);s=this.ctx.createBuffer(1,r.length,as),s.getChannelData(0).set(r),this.cache.set(n,s)}return s}setLevels(t,e){this.music=to(t,Ja),this.sfx=to(e,Qa),this.mix(),this.sfx||this.hush()}mix(){if(!this.ctx||!this.volume)return;const t=this.muted||this.hidden;this.volume.gain.setTargetAtTime(t?0:hh(this.sfx),this.ctx.currentTime,.008),this.score?.set(t?0:ch(this.music))}unlock(){if(!(this.muted||this.hidden||!(this.sfx||this.music)))try{if(!this.ctx||this.ctx.state==="closed"){const e=globalThis.AudioContext??globalThis.webkitAudioContext;if(!e)return;const n=new e({latencyHint:"interactive"});let s=n.destination;if(n.createWaveShaper){const r=n.createWaveShaper();r.curve=Float32Array.from({length:4097},(o,a)=>gv(a/2048-1)),r.connect(s),s=r}this.volume=n.createGain(),this.volume.gain.value=hh(this.sfx),this.volume.connect(s),this.filter=n.createBiquadFilter(),this.filter.type="bandpass",this.filter.frequency.value=680,this.filter.Q.value=.73,this.grit=n.createGain(),this.grit.gain.value=0,this.filter.connect(this.grit),this.grit.connect(this.volume),this.cache.clear(),this.live.clear(),this.after.clear(),this.bed=void 0,this.mixAt=0,this.musicUrl&&(this.score=new ud(n,s,this.musicUrl)),this.ctx=n,n.onstatechange=()=>{this.ctx===n&&n.state==="running"&&this.mix()},this.mix()}const t=this.ctx;t.state!=="running"?t.resume().then(()=>this.mix()).catch(()=>{}):this.score?.set(ch(this.music))}catch{}}stopBed(t){this.bed&&(this.grit.gain.setTargetAtTime(0,t,.012),this.bed.stop(t+.07),this.bed=void 0)}hush(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const[e,n]of this.live)n.gain.setTargetAtTime(0,t,.005),e.stop(t+.035);this.live.clear(),this.after.clear(),this.stopBed(t),this.mixAt=0}quiet(t=this.hidden){this.hidden=t,this.hush(),this.mix()}toggle(){this.muted=!this.muted,this.quiet()}roll(t,e=0){if(!this.grit||!this.filter||!this.ctx||this.ctx.state!=="running"||this.muted||this.hidden||!this.sfx)return;const n=this.ctx.currentTime;if(t&&n<this.mixAt)return;this.mixAt=n+.032;const s=t&&pv(t,e);if(!s?.gain){this.stopBed(n);return}if(this.bed&&this.texture!==s.texture&&this.stopBed(n),!this.bed){const r=this.bed=this.ctx.createBufferSource();r.buffer=this.buffer(s.texture),r.loop=!0,this.texture=s.texture,r.connect(this.filter),r.onended=()=>r.disconnect(),r.start()}this.grit.gain.setTargetAtTime(s.gain,n,.032),this.filter.frequency.setTargetAtTime(s.hz,n,.035),this.bed.playbackRate.setTargetAtTime(s.pitch,n,.035)}play(t,e=1,n=1,s=0,r=!1){const o=this.ctx;if(!o||o.state!=="running"||!this.volume||this.muted||this.hidden||!this.sfx||e<=0)return;const a=o.currentTime+s;if(a<(this.after.get(t)??-1)||this.live.size>=9)return;this.after.set(t,a+mv[t]);const l=o.createBufferSource(),c=o.createGain();l.buffer=this.buffer(t,t==="glass"&&r),l.playbackRate.value=n,c.gain.value=Bt(e),l.connect(c),c.connect(this.volume),this.live.set(l,c),l.onended=()=>{this.live.delete(l),l.disconnect(),c.disconnect()},l.start(a)}impact(t,e){const n=Bt((t.force-.09)/7);if(n)if(t.kind==="glass")this.play("glass",.19+.64*Math.sqrt(n),.937+.106*n,0,t.force>=3.4);else if(t.kind==="wall")this.play("bank",.16+.53*Math.sqrt(n),.89+.15*n);else{const s=e===1||e===2||e===3;this.play("land",(.17+.5*n)*(s?.78:1),s?.83:1.09)}}}const _s=-2;function _v(i,t,e,n,s,r){if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t)||i.active&&i.pointer!==_s)return!1;i.active||i.begin(_s,e*.5,n*.42);const o=Math.hypot(i.dx,i.dy),a=(o?Math.atan2(-i.dx,i.dy):0)+(+(t==="ArrowRight")-+(t==="ArrowLeft"))*(r?.25:1)*Math.PI/180,l=Bt((o?o/s:.48)+(+(t==="ArrowUp")-+(t==="ArrowDown"))*(r?.005:.02),.08,1);return i.move(_s,i.x-Math.sin(a)*l*s,i.y+Math.cos(a)*l*s),!0}function Yu(i,t){return Math.min(258,Math.max(104,Math.min(i,t)*.36))}class xv{constructor(){U(this,"pointer",-1);U(this,"x",0);U(this,"y",0);U(this,"dx",0);U(this,"dy",0)}get active(){return this.pointer!==-1}begin(t,e,n){return this.active?!1:(this.pointer=t,this.x=e,this.y=n,this.dx=this.dy=0,!0)}move(t,e,n){return this.pointer!==t?!1:(this.dx=e-this.x,this.dy=n-this.y,!0)}shot(t,e,n,s,r){const o=Math.hypot(this.dx,this.dy);return{angle:t+Math.atan2(-this.dx,this.dy),power:o<7?0:Bt(o/e),side:n,roll:s,loft:r}}cancel(t=this.pointer){return this.pointer!==t?!1:(this.pointer=-1,this.dx=this.dy=0,!0)}}function ju(i,t){const e=Math.hypot(i,t),n=e<.13?0:1/Math.max(1,e);return{side:i*n,roll:t*n}}function Mv(i,t){return t?i.slice(1,18):i.slice(1)}function yv(i,t){return i==="local"?"off":["daily","lesson","trial"].includes(i)||t===0?"full":t===1?"short":"off"}function bv(i,t,e=0){return[.49,.7,.91,1.12,1.33].map(n=>{const s=i.x+n*Math.sin(t.angle),r=i.z-n*Math.cos(t.angle);return{...i,x:s,z:r,y:ue(e,s,r)+Lt}})}function Sv(i,t,e){const n=yv(i.mode,i.opponent?.level??t),s=e.power>=.04&&i.phase==="aim"&&!i.ai,r=s&&n==="full"?Kf(i.world,i.striker,e):void 0,o=!!r&&!i.tossing&&e.power>.04&&(i.hunting?r.targets.length>0&&(!i.challenge||r.beforeHit):r.pot&&i.spinReady(e.side)),a=s?i.tossing?"Toss power":r?i.spinReady(e.side)?o?i.hunting?"Strike":"Pot":r.entered&&!i.hunting?"Rim out":r.banked?"Bank":"Power":"Add spin":"Power":"Drag to aim",l=s?r?Mv(r.path,i.tossing):n==="short"?bv(i.current,e,i.world.arena):[]:[];return{label:a,good:o,path:l,elastic:s&&n==="full",short:n!=="full"||i.tossing}}const Zn=dt("street");dt("app").innerHTML=h3;const le=new vv(document.querySelector('meta[name="gaddha-music"]')?.content),Pe=new xv,Kr=new F3;let Jr,er=!1;try{er=localStorage.getItem("gotya-lesson")==="done"}catch{}function Zu(){er=!0;try{localStorage.setItem("gotya-lesson","done")}catch{}}const Ku=()=>d3(Ut.arena,Ut.gold,!Ut.round&&!er,Re.enabled),Wa=(i="")=>u3(le.muted,Kr.supported,Kr.enabled,pn,i,le.music,le.sfx);function po(i){i.isTrusted&&le.unlock()}for(const i of["pointerdown","touchend","keydown"])document.addEventListener(i,po,{capture:!0,passive:!0});const Re=new k3(()=>Ut,wv,Mi);let Zc=null;try{Zc=localStorage.getItem("gotya-v1")}catch{}let Ut=new ku(Zc);const rn=new R3;function Ju(){le.muted=Ut.muted,le.setLevels(Ut.music,Ut.sfx),le.muted&&le.quiet()}le.hidden=document.hidden;Ju();const Vt=new lv(Zn,Ut.arena,Ut.lineup[0]),Qu=matchMedia("(prefers-reduced-motion: reduce)");let Qr=null;try{Qr=localStorage.getItem("gotya-scenery")}catch{}function Kc(){Vt.motionEnabled=Qr===null?!Qu.matches:Qr==="on",f3(Vt.motionEnabled)}Qu.addEventListener?.("change",Kc);Kc();const ta=dt("arc");let At=null,pn=!1,cs,Vi=1,kr=0,Kn=-1,Ei=0,Ti=0,mc=Zc,Dr=0,Fi="bag",ke=Te();function oa(){try{const i=localStorage.getItem("gotya-v1");i&&i!==mc&&(Ut=new ku(i),mc=i,Ju(),Gc(le.muted))}catch{}}function qn(){const i=Ut.encode();try{localStorage.setItem("gotya-v1",i),mc=i}catch{}}let Ka=[3,4,6];function mo(){Vt.setStrikers(Ut.lineup[0],3)}function or(){At&&S3(At,Vt.motionEnabled,At.opponent?.level??Vi)}mo();qn();Ku();Gc(le.muted);function Jc(){dt("dot").style.left=50+Ei*39+"%",dt("dot").style.top=50-Ti*39+"%",dt("spinLabel").textContent=Math.abs(Ei)>.23?Ei<0?"Left":"Right":Ti>.13?"Topspin":Ti<-.13?"Backspin":"Spin"}function la(){Kn=-1,Ei=Ti=0,ta.value="25",dt("arcVal").textContent="25%",Jc(),tn()}function Oi(i,t=0,e=0,n,s){pn=!1,js=0,cs=void 0,la(),rn.skip(),dt("watch").hidden=!0,At=new nu(i,t,e,n,s,s?Ut.leg(s):0,Ut.lineup,i==="local"?Ka:void 0),Vt.setStrikers(At.sets[0][0],At.sets[1][0]),Vt.tour=!1,Vt.prevPhase="",Vt.lastTurn=0;const r=At.opponent?.arena??At.daily?.arena??Ut.arena;At.setCourt(r),Vt.setArena(r),Vt.tracks.clear(),le.quiet(),yi=0,ea=performance.now(),rn.frames=[],Vt.flashAge=0,Vt.dust.clear(),Jr=new Xu(At,0,le,Kr,Vt),or(),Zn.focus({preventScroll:!0})}let Fr=!1;function wv(i,t,e){if(At!==i&&(At=i,pn=!1,Vt.tour=!1,Vt.setArena(t.arena),Vt.setStrikers(i.sets[0][0],i.sets[1][0],...i.sets.slice(2).map(s=>s[0])),Vt.prevPhase="",Vt.lastTurn=0,rn.frames=[],rn.skip(),Vt.flashAge=0,Vt.dust.clear(),Vt.tracks.clear(),Jr=new Xu(i,Re.me,le,Kr,Vt),dt("hud").classList.remove("practice")),!e)return;Fr=!1,yi=0,ea=performance.now(),la(),le.roll();const n=Jr?.settled();i.phase==="end"&&(Re.results(rn.fromRoom(t)),n&&Bu())}function Qc(){if(At instanceof Hn){tn();return}!At||At.phase==="end"||At.phase==="pass"||pn||(pn=!0,tn(),le.quiet(),Xc(At))}function td(){pn=!1,dt("modal").hidden=!0,dt("hud").inert=!1}function Mi(){(Re.ws||Re.key)&&Re.clear(),Vt.tracks.clear(),Jr=void 0,At=null,pn=!1,la(),rn.skip(),le.quiet(),Vt.tour=!1,oa(),mo(),Vt.setArena(Ut.arena),Ku()}function th(){rn.skip(),dt("watch").hidden=!0,dt("modal").hidden=!1,dt("modal").querySelector('button[data-do="watch"]')?.focus({preventScroll:!0})}function Ff(i){Vt.tour=!0,Vt.setArena(i),p3(i)}dt("app").addEventListener("input",i=>{const t=i.target;if(!(t instanceof HTMLInputElement))return;const e=t.dataset.mix;if(e!=="music"&&e!=="sfx")return;oa(),Ut[e]=t.valueAsNumber,le.setLevels(Ut.music,Ut.sfx),po(i);const n=le[e]+"%";t.setAttribute("aria-valuetext",n),dt(e+"Value").textContent=n,qn()});dt("app").addEventListener("change",i=>{i.target instanceof HTMLInputElement&&i.target.dataset.mix==="sfx"&&le.play("glass",.4)});dt("app").addEventListener("click",i=>{const t=i.target.closest("button[data-do]");if(!t||t.disabled)return;const e=t.dataset.do,n=e.startsWith("net")||e==="friends";if(!(n&&!Re.enabled)){if(oa(),po(i),e==="settings"){Wa();return}if(e==="pauseMenu"&&At&&pn){Xc(At);return}if(e==="skipLesson"&&At?.mode==="lesson"){Zu(),Mi();return}if(e==="touch"){Kr.toggle(),Wa("touch");return}if(e==="motion"){Qr=Vt.motionEnabled?"off":"on";try{localStorage.setItem("gotya-scenery",Qr)}catch{}Kc(),Wa("motion");return}if(e==="sound"){le.toggle(),po(i),Gc(le.muted),Ut.muted=le.muted,qn(),t.classList.contains("choice")&&Wa("sound"),le.muted||le.play("press",.34);return}if(le.play("press",.21),n){tn(),Re.action(e);return}if(At instanceof Hn&&e==="bitta"){Pe.active||(Re.move(),tn());return}if(!(At instanceof Hn&&!["skip","watch"].includes(e))){if(!At&&e.startsWith("pin")){Re.picking||(Ut.arena=Number(e.at(-1)),qn(),Vt.tour=!1);return}if(!At&&e.startsWith("playAt")){Ut.arena=Number(e.at(-1)),qn(),Vt.tour=!1,Vt.setArena(Ut.arena),cl(Vi,kr,Ut,!er&&!Ut.round);return}if(e==="home"){Mi();return}if(e==="rotate"){E3();return}if(!At&&e==="guestSetup"){yf(Ka);return}if(!At&&/^(guest|lead)[012]$/.test(e)){const s=Number(e.at(-1)),r=e.startsWith("guest"),o=r?Ka:Ut.lineup;[o[0],o[s]]=[o[s],o[0]],r?yf(Ka):(qn(),mo(),cl(Vi,kr,Ut,!er&&!Ut.round));return}if(!At||At.phase==="end"){if(e==="continueHunt"&&At?.hunt){if(At.hunt.day!==Te()){Mi(),Fi="hunts",Ha(Ut,ke=Te(),"The visiting rivals changed.");return}Ut.leg(At.hunt)<At.hunt.legs&&Oi("hunt",0,0,ke,At.hunt);return}if(e==="bag"){Fi="bag",hl(Ut,Dr);return}if(e==="shop"){Fi="shop",fl(Ut,ke=Te());return}if(e==="awards"){Fi="awards",A3(Ut);return}if(e==="hunts"){At&&Mi(),Fi="hunts",Ha(Ut,ke=Te());return}if(e.startsWith("tier")){Dr=Number(e.slice(4)),hl(Ut,Dr);return}if(e.startsWith("inspect")){const s=Number(e.slice(7));Dr=se[s].tier,w3(Ut,s,Fi,ke);return}if(e.startsWith("wear")){const[s,r]=e.slice(4).split("-").map(Number);Ut.outfit(r,s)&&(qn(),mo(),Fi="bag",hl(Ut,Dr,se[s].name+" equipped · "+(r?"Bank "+r:"Striker")));return}if(/^(buy|offer|trade)/.test(e)){if(ke!==Te()){fl(Ut,ke=Te(),"New stock arrived. Please review the offer.");return}const s=Number(e.match(/\d+$/)[0]),r=ji(ke);if(e.startsWith("offer")&&Ut.spare(s)>=r.cost){T3(Ut,ke,s);return}const o=e.startsWith("buy"),a=o?Ut.buy(s,ke):e.startsWith("trade")&&Ut.trade(s,r.trade,ke);a&&qn();const l=o?s:r.trade;fl(Ut,ke,a?se[l].name+" added · Owned ×"+Ut.owned[l]:"Offer unavailable. Check your balance and equipped copies.");return}if(/^hunt\d+$/.test(e)){if(ke!==Te()){Ha(Ut,ke=Te(),"New visitors arrived.");return}const s=Zr(ke)[Number(e.slice(4))];s&&Ut.leg(s)<s.legs&&Oi("hunt",0,0,ke,s);return}}if(e==="watch"&&At?.phase==="end"&&rn.start()){dt("hud").hidden=!0,dt("modal").hidden=!0,dt("watch").hidden=!1,le.quiet(),Vt.tracks.clear(),Vt.dust.clear(),Vt.flashAge=0,dt("watch").querySelector("button")?.focus({preventScroll:!0});return}if(e==="skip"){th();return}if((!At||At.phase==="end")&&e==="cup"){m3(Ut);return}if((!At||At.phase==="end")&&e==="cupStart"){Ut.stage===na.length&&(Ut.newCup(),qn()),Oi("cup",Ut.stage);return}if(e==="daily"){g3(Ut);return}if(e.startsWith("day")){Oi("daily",0,0,e.slice(3));return}if(!At){if(e==="arenas"){Yc(Ut,Ut.arena,ke=Te());return}if(e.startsWith("visit")){Ff(Number(e.at(-1)));return}if(e==="prev"||e==="next"){Ff((Vt.arena+(e==="prev"?5:1))%6);return}if(e==="use"){Ut.arena=Vt.arena,qn(),Mi();return}}if(e==="learn"){_3(Ut.lineup);return}if(e==="trials"){v3(Ut.stars);return}if(e.startsWith("trial")){Oi("trial",Number(e.at(-1)));return}if(e==="play"){Oi("solo");return}if(e==="lesson"||e==="local"){Oi(e);return}if(e==="bitta"&&At&&pr()&&!Pe.active&&Kn===-1&&At.takeBitta()){tn(),or();return}if(e==="pause"){Qc();return}if(e==="resume"){td();return}if(e==="ready"&&At?.phase==="pass"){At.ready(),la(),or();return}if((e==="again"||e==="restart")&&At){if(At.hunt&&(At.hunt.day!==Te()||Ut.leg(At.hunt)===At.hunt.legs)){Mi(),Fi="hunts",Ha(Ut,ke=Te());return}Oi(At.mode,At.trial,e==="again"&&At.timed?1-At.starter:At.starter,At.daily?.day,At.hunt);return}e.startsWith("level")&&(Vi=Number(e.at(-1))),e.startsWith("style")&&(kr=Number(e.at(-1))),(e==="solo"||e.startsWith("level")||e.startsWith("style"))&&(At&&Mi(),cl(Vi,kr,Ut,!er&&!Ut.round))}}});ta.oninput=()=>{dt("arcVal").textContent=ta.value+"%"};function eh(){return Pe.shot(At.view,Yu(innerWidth,innerHeight),Ei,Ti,At?.tossing?Number(ta.value)/100:0)}function tn(){Pe.cancel(),dt("keyPower").textContent="",dt("tip").hidden=!1,dt("power").hidden=!0,dt("elastic").hidden=!0,Vt.plot([]),Vt.drawn=void 0}function nh(i){if(At instanceof Hn){Re.move(i),tn();return}!At||pn||!At.shoot(i)||(rn.begin(At,Vt.balls.map(t=>t.quaternion)),tn(),or())}function ih(){if(!Pe.active||!At||At.phase!=="aim")return;const i=eh(),t=Sv(At,Vi,i);Vt.drawn=i;const{label:e,good:n}=t;dt("tip").hidden=!0,dt("power").hidden=!1,dt("landing").textContent=e,dt("strength").textContent=Math.round(i.power*100)+"%",Pe.pointer===_s&&(dt("keyPower").textContent=e+" "+dt("strength").textContent),dt("power").classList.toggle("good",n),dt("fill").style.width=i.power*100+"%";const s=dt("elastic");s.hidden=!t.elastic,s.style.left=Pe.x+"px",s.style.top=Pe.y+"px",s.style.width=Math.hypot(Pe.dx,Pe.dy)+"px",s.style.transform="rotate("+Math.atan2(Pe.dy,Pe.dx)+"rad)",Vt.plot(t.path,n,t.short)}function pr(){return At&&!pn&&At.phase==="aim"&&!At.ai&&(!(At instanceof Hn)||Re.mine)}Zn.onpointerdown=i=>{!pr()||i.button!==0||Kn!==-1||(Pe.pointer===_s&&tn(),Pe.begin(i.pointerId,i.clientX,i.clientY)&&(Zn.focus({preventScroll:!0}),Zn.setPointerCapture(i.pointerId),ih()))};Zn.onpointermove=i=>{Pe.move(i.pointerId,i.clientX,i.clientY)&&ih()};Zn.onpointerup=i=>{if(!Pe.move(i.pointerId,i.clientX,i.clientY)||!pr())return;const t=eh();tn(),t.power>=.04&&nh(t)};Zn.onlostpointercapture=Zn.onpointercancel=i=>{i.pointerId===Pe.pointer&&tn()};Zn.oncontextmenu=i=>i.preventDefault();const Xi=dt("spin");function ed(i){const t=Xi.getBoundingClientRect(),e=ju((i.clientX-t.left-t.width/2)/(t.width*.4),(t.top+t.height/2-i.clientY)/(t.height*.4));Ei=e.side,Ti=e.roll,Jc()}Xi.onpointerdown=i=>{!pr()||Pe.active||Kn!==-1||(Kn=i.pointerId,Xi.setPointerCapture(i.pointerId),ed(i))};Xi.onpointermove=i=>{Kn===i.pointerId&&ed(i)};Xi.onlostpointercapture=Xi.onpointerup=Xi.onpointercancel=i=>{Kn===i.pointerId&&(Kn=-1)};Xi.onkeydown=i=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," "].includes(i.key)||!pr()||Pe.active)return;i.preventDefault();const t=ju(Ei+ +(i.key==="ArrowRight")*.25-+(i.key==="ArrowLeft")*.25,Ti+ +(i.key==="ArrowUp")*.25-+(i.key==="ArrowDown")*.25);Ei=i.key===" "?0:t.side,Ti=i.key===" "?0:t.roll,Jc()};window.onkeydown=i=>{if(!(i.defaultPrevented||i.metaKey||i.altKey||i.ctrlKey)){if(i.key==="Tab"&&Pe.pointer===_s&&tn(),i.key==="Tab"&&!dt("modal").hidden){const t=Array.from(dt("modal").querySelectorAll('button:enabled,input:enabled,summary,[tabindex="0"]')).filter(n=>n.offsetWidth>0),e=t.indexOf(document.activeElement);t.length&&(i.shiftKey?e<=0:e===t.length-1)&&(i.preventDefault(),t[i.shiftKey?t.length-1:0].focus());return}if(pr()&&Kn===-1&&dt("modal").hidden&&(i.target===Zn||i.target===document.body)){if(_v(Pe,i.key,innerWidth,innerHeight,Yu(innerWidth,innerHeight),i.shiftKey)){i.preventDefault(),ih();return}if(i.key==="Enter"&&Pe.pointer===_s){i.preventDefault();const t=eh();tn(),t.power>=.04&&nh(t);return}}i.key==="Escape"&&(rn.running?th():Pe.active?tn():Re.picking?Re.lobby():At instanceof Hn?At.phase==="end"?Re.action("netLeave"):Re.connected&&Re.action(Re.confirming?"netResume":"netOptions"):Re.s?Re.action("netLeave"):pn&&At&&document.querySelector(".preferences")?Xc(At):pn?td():!At||At.phase==="end"?Mi():Qc())}};window.onresize=()=>{tn(),Kn=-1,Vt.resize()};window.onblur=()=>{tn(),Kn=-1};window.addEventListener("pagehide",()=>le.quiet(!0));window.addEventListener("pageshow",()=>{le.hidden!==document.hidden&&le.quiet(document.hidden)});document.onvisibilitychange=()=>{le.quiet(document.hidden),document.hidden&&Qc(),ea=performance.now()};let ea=performance.now(),gl=0,yi=0,js=0;function Ev(i){if(tn(),le.roll(),js=0,cs=void 0,i.phase==="aim"&&la(),i.phase==="rolling"&&i.resetting&&rn.begin(i,Vt.balls.map(t=>t.quaternion)),or(),i.phase==="pass"&&y3(i),Jr?.settled(),i.phase==="end"){oa();const t=Ut.record(i,i.receipt,Vi,Vt.arena);qn(),x3(i,Ut,t),i.mode==="lesson"&&Zu()}}function nd(i){requestAnimationFrame(nd);const t=Bt((i-ea)/1e3,0,1);ea=i,Gu(i,t,Vt.motionEnabled&&!document.hidden);const e=At;if(Vt.frozen=pn||document.hidden||!!e&&!rn.running&&(e.phase==="pass"||e.phase==="end"),rn.running){const s=rn.sample(t,Vt.tracks.sample);Vt.draw(e,t,s),gl=i,rn.running||th();return}if(e instanceof Hn)if(e.phase==="aim"){e.time=Math.max(0,e.time-t);const s=dt("clock");s&&Sf(s,e.time)}else if(e.phase==="rolling"&&!Fr){for(yi+=t;yi>=He&&(Fr=e.motion(),yi-=He,!(Fr||e.flick?.tick===Ce)););le.roll(Fr?void 0:e.world.balls,Vt.arena)}else e.phase==="report"&&(e.time=Math.max(0,e.time-t));else if(e&&!pn&&e.phase!=="end"){for(e.phase==="aim"&&e.ai&&(js+=t,cs||(e.bitta&&e.takeBitta()&&or(),cs=Id(e,e.opponent?.level??Vi,e.opponent?.style??kr,(Ut.round+1)*277+e.turn*907)),Vt.drawn={...cs,power:cs.power*Bt((js-.39)/.59)},js>=1.14&&(js=0,nh(cs))),yi+=t;yi>=He;){const s=e.phase;if(e.advance(He),yi-=He,(s==="rolling"||s==="knockout")&&rn.capture(e),e.phase!==s){Ev(e),yi=0;break}if(s==="rolling"&&e.flick?.tick===Ce)break}e.phase==="aim"&&e.timed&&Sf(dt("clock"),e.time),e.phase==="rolling"&&le.roll(e.world.balls,Vt.arena)}if(!e&&!dt("modal").hidden)return;const n=i-gl;(!e||pn||e.phase==="end"||e.phase==="pass")&&n<(Vt.cpu?65:32)||Vt.cpu&&n<30&&e?.flick?.tick!==Ce||(e?.phase==="aim"&&!e.ai&&!Pe.active&&(Vt.drawn=e instanceof Hn&&!Re.mine?void 0:{power:0,angle:e.view,side:Ei,roll:Ti,loft:e.tossing?Number(ta.value)/100:0}),Vt.draw(e,Math.min(.2,n/1e3)),gl=i)}Re.init();requestAnimationFrame(nd);setInterval(()=>{!dt("modal").hidden&&document.querySelector(".card.atlas")&&ke!==Te()&&(ke=Te(),oa(),Yc(Ut,Re.picking?Re.s.arena:Ut.arena,ke,Re.picking))},5e3);
