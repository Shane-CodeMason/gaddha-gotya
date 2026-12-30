var Xd=Object.defineProperty;var qd=(i,t,e)=>t in i?Xd(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var P=(i,t,e)=>qd(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const xa=.32,Xo=53.43875,ho=8,fo=17;function uo(i,t){return typeof i=="number"&&Number.isFinite(i)?Math.max(0,Math.min(100,Math.round(i))):t}const Ch=i=>.8*i/100,Ph=i=>.62*i/100;async function Yd(i){const t="data:audio/mpeg;base64,";if(i.startsWith(t)){const n=atob(i.slice(t.length)),s=new Uint8Array(n.length);for(let r=0;r<n.length;r++)s[r]=n.charCodeAt(r);return s.buffer}const e=await fetch(i,{credentials:"same-origin"});if(!e.ok)throw Error("Music unavailable");return e.arrayBuffer()}class jd{constructor(t,e,n){P(this,"url");P(this,"c");P(this,"volume");P(this,"clip");P(this,"source");P(this,"loading",!1);P(this,"retryAt",0);P(this,"gain",0);P(this,"at",0);P(this,"offset",0);P(this,"release");this.url=n,this.c=t,this.volume=t.createGain(),this.volume.gain.value=0,this.volume.connect(e)}set(t){if(this.c.state==="closed")return;const e=this.c.currentTime;if(t!==this.gain&&(this.gain=t,this.source&&this.volume.gain.setTargetAtTime(t,e,t?.045:.017)),!t){this.source&&this.release===void 0&&(this.release=setTimeout(()=>{this.release=void 0,!(this.gain||!this.source)&&(this.offset=(this.offset+Math.max(0,this.c.currentTime-this.at))%Xo,this.source.stop(),this.source.disconnect(),this.source=void 0)},165));return}if(this.release!==void 0&&(clearTimeout(this.release),this.release=void 0),!(this.source||this.loading||this.c.state!=="running"||e<this.retryAt)){if(this.clip){this.begin();return}this.loading=!0,Yd(this.url).then(n=>this.c.decodeAudioData(n)).then(n=>{if(n.duration<xa+Xo)throw Error("Incomplete music");this.clip=n,this.begin()}).catch(()=>{this.retryAt=this.c.currentTime+8}).finally(()=>{this.loading=!1})}}begin(){if(!this.clip||this.source||!this.gain||this.c.state!=="running")return;const t=this.c.createBufferSource();t.buffer=this.clip,t.loop=!0,t.loopStart=xa,t.loopEnd=xa+Xo,this.at=this.c.currentTime;const e=this.volume.gain;e.cancelScheduledValues(this.at),e.value=0,e.setTargetAtTime(this.gain,this.at,.12),t.connect(this.volume),t.start(this.at,xa+this.offset),this.source=t}}const fe=11.2,Lh=9.36,ri=8.52,Ks=2,oe=Object.freeze({x:0,z:-3.75}),vn=(i,t)=>Math.hypot(i-oe.x,t-oe.z),ii=fe+.78,Ae=fe/7.8,Xr=.25,Do=22,Ms=2*fe/Do,Dc=[-Ks,Ks,-4,4,-6,6],Zd=Dc.map(i=>Array.from({length:13},(t,e)=>(e+1)*.5*Math.sign(i)).sort((t,e)=>Math.abs(t-i)-Math.abs(e-i)||Math.abs(t)-Math.abs(e))),Se=.8415,qr=Se+.26;function Ul(i){return i>=qr?0:i>=Se?.024*(1+Math.cos((i-Se)*Math.PI/(qr-Se))):.048-.312*(1+Math.cos(i*Math.PI/Se))}const po=3.04,Ri=[{name:"Basalt dust",albedo:"#8D7965",roll:1,bounce:.225,land:.964,fade:20,ink:"#443631",lip:"#dcc9aa"},{name:"Colva sand",albedo:"#E6DCC7",roll:.72,bounce:.142,land:.939,fade:17,ink:"#806b58",lip:"#fffaf1"},{name:"Thar sand",albedo:"#C6A16B",roll:.65,bounce:.105,land:.928,fade:8,ink:"#784828",lip:"#fff1c1"},{name:"Laterite",albedo:"#995D40",roll:.82,bounce:.117,land:.936,fade:31,ink:"#411f17",lip:"#ce8560"},{name:"Alluvial loam",albedo:"#B29A77",roll:1.1,bounce:.24,land:.97,fade:16,ink:"#60442d",lip:"#f8dfad"},{name:"Mountain earth",albedo:"#8B8274",roll:.78,bounce:.214,land:.952,fade:19,ink:"#403b3b",lip:"#dfd4bf"}];function er(i){return i<=0?0:i>=1?1:i*i*(3-2*i)}function Nl(i){return i/=Ae,Ae*(-2.16+.28*Math.sin(1.25*i)+.52*Math.sin(.56*i)+.044*i*i+.072*Math.cos(3.15*i))}function Es(i,t){return er((Nl(i)-t+.41)/.82)}function pr(i,t){return er(.19+.43*Math.cos(.97*i+.37*t)+.25*Math.sin(1.48*t-.3*i)+.13*Math.cos(2.54*i-.86*t))}function mu(i,t,e){return i===1?.72+.18*Es(t,e):i===3?.82-.034*pr(t,e)*er((fe-1.4-Math.abs(e))/1.3):Ri[i].roll}const kl=[[-2.47,3.48,.27],[2.65,1.76,.255],[-4.12,-.54,.31],[3.62,-2.92,.285],[-2.38,-3.41,.26],[-5.07,2.48,.245],[2.26,-4.27,.28],[5.37,.81,.29],[4.53,4.06,.315],[-3.11,-4.56,.26],[-1.48,5.06,.235],[3.32,-5.43,.25],[-7.42,3.16,.29],[6.64,6.28,.25],[-5.68,-7.41,.295],[6.89,-6.96,.26],[8.15,-1.08,.29],[-8.27,-3.54,.275],[1.96,-8.13,.28],[-7.51,7.27,.25]];function Uc(i,t){for(let e=0;e<kl.length;e++){const n=kl[e],s=i-n[0];if(Math.abs(s)>n[2])continue;const r=t-n[1];if(s*s+r*r<n[2]*n[2])return n}}const gu=[],gs=192;function Kd(i){const t=new Float32Array((gs+1)**2);for(let e=0;e<=gs;e++)for(let n=0;n<=gs;n++){const s=n/8-12,r=e/8-12,o=er((vn(s,r)-1.37)/1.22)*er((fe-1.5-Math.max(Math.abs(s),Math.abs(r)))/1.65),a=Math.sin(s*.78+r*.45)*Math.cos(.93*r-.31*s)+.27*Math.sin(1.73*s-.89*r);let l=0;i===0&&(l=.026*er((Math.abs(s)-2.68)/1.1)*a),i===1&&(l=.027*a*(1-Es(s,r))+.022*r/5+.013*Math.sin(r*2.9+s*.76)),i===2&&(l=.053*a+.016*Math.sin(r*3.14+.65*Math.sin(s*2)+s)),i===3&&(l=.029*a-.025*pr(s,r)),i===4&&(l=.012*a),i===5&&(l=.067*a+.017*Math.cos(2.9*s+1.43*r)),t[e*(gs+1)+n]=o*l}return gu[i]=t}function vs(i,t,e){if(Math.abs(t)>fe-1.45||Math.abs(e)>fe-1.45||i===0&&Math.abs(t)<2.54)return 0;const n=gu[i]??Kd(i),s=t*8+96,r=e*8+96,o=s|0,a=r|0,l=a*(gs+1)+o,c=s-o,h=r-a;return(n[l]*(1-c)+n[l+1]*c)*(1-h)+(n[l+gs+1]*(1-c)+n[l+gs+2]*c)*h}function ie(i,t,e,n=vn(t,e)){return n<=1.25?Ul(n):vs(i,t,e)}function Jd(i,t,e){let n=0;for(let s=0;s<8;s++){const r=(s+.5)/8;n+=1/mu(i,t.x+(e.x-t.x)*r,t.z+(e.z-t.z)*r)}return po*n/8}const we=9,mo=41,kn=.14,vu=12.35,Lt=.23,Ve=1/120,_u=Math.PI/(2*we*Ve),Ih=2.7,Qd=.47,xu=(1+Qd)*Ih/(1+Ih),Hn=i=>Math.max(0,Math.min(1,i)),t0=i=>Hn((i-.68)/.32),Nc=i=>8.85*i*(.92+.08*i),Mu=i=>Nc(i)+(vu-8.85)*t0(i)**2;function yu(i,t){const e=i>.68?Mu(i)/Nc(i)-1:0;return{phase:(t+e*t*(t-1))*Math.PI*.5,rate:1+e*(2*t-1)}}function e0(i){let t=0,e=1;for(let n=0;n<16;n++){const s=(t+e)*.5;Mu(s)<i?t=s:e=s}return(t+e)*.5}function Uo(i,t,e,n=0){const s=u=>Math.max(-1,Math.min(1,u)),r={angle:t.angle,power:Hn(t.power),side:s(t.side),roll:s(t.roll),loft:Hn(t.loft)},o=Math.sin(r.angle),a=Math.cos(r.angle),l=r.loft*.54,c=Math.hypot(1,l),h={x:o/c,y:l/c,z:-a/c},f=r.side*.295;let p=r.roll*.235;const m=()=>{const u=Math.sqrt(Math.max(0,1-f*f-p*p));return{x:o*u-a*f,y:-p,z:-a*u-o*f}};let v=m();if(n||vn(i.x,i.z)<1.68||Math.abs(i.x)>2.22){const u=Lt+kn;for(;p<.81&&i.y+u*p<ie(n,i.x-u*v.x,i.z-u*v.z)+kn+.021;)p+=.027,v=m()}const g=Nc(r.power)*c/(xu*_u),d=e&&Math.hypot(e.x-i.x,e.z-i.z)<1.68?{x:e.x,y:e.y,z:e.z}:void 0;return{arena:n,origin:{x:i.x,y:i.y,z:i.z},s:r,normal:v,along:h,draw:g,tick:0,neighbor:d}}function No(i,t=i.tick){const{origin:e,along:n,s}=i;if(t>=we||s.power===0)return{...e,lift:0,load:0};const r=Math.cos(yu(s.power,t/we).phase),o=r*r*s.power,a=s.power>=.225?1:(s.power/.225)**2*(3-2*s.power/.225),l=i.draw*r*r+.789*o;let c=e.x-n.x*l,h=e.z-n.z*l,f=Math.max(e.y+(.699*a+.975*s.power)*r*r,ie(i.arena,c,h)+Lt);const p=i.neighbor;if(p){const m=Math.hypot(c-p.x,f-p.y,h-p.z);if(m<2*Lt){const v=2*Lt/Math.max(m,1e-8);c=p.x+(c-p.x)*v,h=p.z+(h-p.z)*v,f=Math.max(p.y+(f-p.y)*v,ie(i.arena,c,h)+Lt)}}return{x:c,y:f,z:h,lift:f-e.y,load:o}}function bu(i,t=i.tick,e=!1,n){const s=i.normal,r=1-Hn(t/(we-.5)),o=r*r*(3-2*r)*(e?1:Hn(i.s.power/.12));if(!o)return{x:-s.x,y:-s.y,z:-s.z};const{angle:a}=i.s,l=Math.sin(a),c=Math.cos(a),h=-(1-o)*s.x+o*(e?-l:.104*c-.934*l),f=-(1-o)*s.y-o*(e?n??.186*Hn(i.s.power/.96):.343),p=-(1-o)*s.z+o*(e?c:.104*l+.934*c),m=Math.hypot(h,f,p);return{x:h/m,y:f/m,z:p/m}}function kc(i,t=i.tick,e){const{origin:n,along:s,s:r,draw:o}=i,a=bu(i,t,!0,e),{phase:l,rate:c}=yu(r.power,Hn(t/we)),h=Hn((t-we)/(mo-we)),f=h*h*(3-2*h),p=.119*r.power*Math.sin(Math.PI*Math.min(1,h*2.9)),m=Math.cos(l),v=No(i,t),g=.002+.055*Math.max(0,1-13*r.power),d=-o*m*(1-m)-g*m*m+p-.33*f,u=v.lift+f*.78;let _=v.x+a.x*(Lt+kn)+s.x*d+Math.cos(r.angle)*f*.34,x=v.z+a.z*(Lt+kn)+s.z*d+Math.sin(r.angle)*f*.34,M=Math.max(ie(i.arena,_,x)+kn,n.y+a.y*(Lt+kn)+s.y*d+u);if(t<we){const b=Lt+kn+g*m*m;for(let S=0;S<4;S++){const R=_-v.x,I=x-v.z,T=M-v.y;if(R*R+T*T+I*I>=b*b-1e-13)break;const w=Math.sqrt(b*b-T*T)/Math.max(1e-8,Math.hypot(R,I));_=v.x+R*w,x=v.z+I*w,M=Math.max(M,ie(i.arena,_,x)+kn)}}return{x:_,y:M,z:x,speed:o*_u*c*Math.sin(l),back:f}}function n0(i){const t=kc(i),e=No(i);return Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z)<=Lt+kn+1e-9}function Su(i,t){if(t.fired||t.tick!==we||!n0(t))return!1;t.fired=!0;const{normal:e,along:n,s}=t,o=kc(t).speed*xu;i.vx=n.x*o,i.vy=n.y*o,i.vz=n.z*o;const a=Lt*o,l=a*(-e.z*Math.sin(s.angle)-e.x*Math.cos(s.angle)),c=a*s.roll*.235;i.side=o?l/(a*.295):0,i.roll=o?c/(a*.235):0;const h=Hn((s.power-.84)/.16)*Hn((i.roll-.55)/.45);h>0?i.follow=h:delete i.follow;const f=Hn((s.power-.9)/.1)*Hn((-i.roll-.5)/.5);return f>0?i.skid=f:delete i.skid,!0}const Yr=17,Pt=(i,t=0,e=1)=>Math.max(t,Math.min(i,e)),fi=i=>vn(i.x,i.z),Rn=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),i0=(i,t)=>Math.atan2(t.x-i.x,i.z-t.z),Ci=i=>Math.hypot(i.vx,i.vz,i.vy),zn=i=>i.live&&fi(i)<Se*.88&&Ci(i)<.01&&i.y<Lt-.06;function wu(i){return i>=qr?0:i>=Se?-.024*Math.PI/(qr-Se)*Math.sin((i-Se)*Math.PI/(qr-Se)):.312*Math.PI/Se*Math.sin(i*Math.PI/Se)}function Eu(i){const t=wu(i);return Yr*.72*Math.abs(t)/(1+t*t)<=po*1.15}function oi(i,t,e=!0,n=0){return{x:i,z:t,y:ie(n,i,t)+Lt,vx:0,vy:0,vz:0,side:0,roll:0,live:e}}function s0(i,t,e=0){const n=Uo(i,t,void 0,e);n.tick=we,Su(i,n)}function Tu(i,t,e,n){i&&e>.022&&i({kind:t,force:e,at:{x:n.x,z:n.z}})}function r0(i,t,e,n,s){i.x+=t*n,i.z+=e*n;const r=i.vx*t+i.vz*e;if(r<0){const o=1.71-.012*Math.min(9,-r),a=i.side*r*.071;i.vx-=o*r*t+a*e,i.vz-=o*r*e-a*t,i.side*=-.48,delete i.follow,delete i.skid,Tu(s,"wall",-r,i)}}const Ma=.84,Zs=fe-Lt;function Dh(i,t,e){if(Math.max(Math.abs(i.x),Math.abs(i.z))<=Zs)return;let n=0,s=0;for(const c of["x","z"]){const h=Math.sign(i[c]),f=Math.abs(i[c])-Zs;if(f<=0)continue;const p=(c==="x"?i.vx:i.vz)*h;if(t&&p>0&&i.y>=Xr+Lt){const v=Math.min(Ve,f/p),g=Math.max(0,(Lt-f)/p);if(i.y-i.vy*v>=Xr+Lt&&i.y+(i.vy-Yr*(g+Ve)*.5)*g>=Xr+Lt){if(f>=Lt){i.out=!0,i.vx=i.vy=i.vz=0;return}continue}}const m=Pt(p*Ve,0,f);i[c]=h*(Zs-Ma*m),!(p<=0)&&(c==="x"?n=h:s=h)}if(!n&&!s)return;const r=i.vx,o=i.vz,a=Math.hypot(n*r,s*o),l=(c,h)=>{const f=Math.hypot(c,a*Math.sqrt(1-Ma**2));return Pt(c+h,-f,f)};i.vx=n?-Ma*r:l(r,-i.side*o*.045),i.vz=s?-Ma*o:l(o,i.side*r*.045),i.side*=-.48,delete i.follow,delete i.skid,e&&a>.022&&e({kind:"wall",force:a,at:{x:n?n*Zs:i.x,z:s?s*Zs:i.z}})}function a0(i,t,e,n=!1,s){if(!i.live||i.out)return;const r=fi(i),o=ie(t,i.x,i.z,r)+Lt;if(Ci(i)===0&&i.y<=o+1e-4&&Eu(r)){Math.max(Math.abs(i.x),Math.abs(i.z))>Zs&&Dh(i,n,s);return}const a=i.y<=o+1e-4&&i.vy<=0;if(a){const f=wu(r),p=-Yr*.72*f/((1+f*f)*Math.max(.001,r)),m=i.x-oe.x,v=i.z-oe.z;if(i.vx+=p*m*Ve,i.vz+=p*v*Ve,r>1.25&&(t!==0||Math.abs(i.x)>2.45)){const w=(vs(t,i.x+.0625,i.z)-vs(t,i.x-.0625,i.z))/.125,F=(vs(t,i.x,i.z+.0625)-vs(t,i.x,i.z-.0625))/(2*.0625),z=Yr*.72*Ve/(1+w*w+F*F);i.vx-=w*z,i.vz-=F*z}const g=Math.hypot(i.vx,i.vz),d=Math.abs(m*i.vz-v*i.vx)/(Math.max(.01,r)*Math.max(.01,g)),u=r<Se?g*(.13+.65*(1-r/Se))*(1-.32*d):0,x=(r<=1.25?po:po/mu(t,i.x,i.z))*(1-(.59+1.25*(i.skid??0))*i.roll)+.029*g+u,M=Math.max(0,g-x*Ve)/(g||1),b=i.side*(.63+.059*g)*Ve,S=Math.cos(b),R=Math.sin(b),I=i.vx;i.vx=(I*S-i.vz*R)*M,i.vz=(I*R+i.vz*S)*M,i.side*=.9925,i.roll*=.995+.0049*(i.follow??0),i.vy=0}else i.vy-=Yr*Ve;const l=i.x,c=i.z;if(i.x+=i.vx*Ve,i.z+=i.vz*Ve,i.y+=i.vy*Ve,Dh(i,n,s),i.out)return;for(const f of e){const p=Rn(i,f);p<f.r+Lt&&r0(i,(i.x-f.x)/(p||1),(i.z-f.z)/(p||1),f.r+Lt-p,s)}const h=ie(t,i.x,i.z)+Lt;if(a&&i.vy<=0||i.y<=h)if(i.y=h,i.vy<-.6&&Tu(s,"drop",-i.vy,i),a){if(t===5){const f=Uc(i.x,i.z);if(f&&Math.hypot(l-f[0],c-f[1])>=f[2]){const p=Math.hypot(i.vx,i.vz);if(p>1.35){const m=Pt(((i.x-f[0])*i.vz-(i.z-f[1])*i.vx)/(p*f[2]),-1,1),v=Math.sqrt(1-m*m),g=Math.min(.91,.16*p)*v,d=.071*m*v,u=Math.sqrt(1-(g/p)**2)*(1-.024*v),_=i.vx;i.vx=u*(_*Math.cos(d)+i.vz*Math.sin(d)),i.vz=u*(i.vz*Math.cos(d)-_*Math.sin(d)),i.vy=g}}}}else{const f=t===1?Es(i.x,i.z):0,p=t===3?pr(i.x,i.z):0,m=Ri[t].land+f*.024-p*.016;i.vx*=m,i.vz*=m,i.vy=i.vy<-1.4?-i.vy*(Ri[t].bounce+f*.06-p*.044):0}}function Au(i){const t=i.balls.length===2?i.balls:i.balls.filter(a=>a.live);if(t.length!==2)return!1;const[e,n]=t;if(!e.live||!n.live||e.vy||n.vy||Ci(e)+Ci(n)>.058)return!1;const s=fi(e),r=fi(n);if(s>.46||r>.46||(e.x-oe.x)*(n.x-oe.x)+(e.z-oe.z)*(n.z-oe.z)>=0)return!1;const o=Math.hypot(e.x-n.x,e.y-n.y,e.z-n.z);return Math.abs(o-2*Lt)<6e-4&&e.y<=Ul(s)+Lt+.001&&n.y<=Ul(r)+Lt+.001}function go(i,t){const e=i.balls;if(!(Au(i)&&e.every(n=>Ci(n)===0))){for(const[n,s]of e.entries())n!==i.anchor&&a0(s,i.arena??0,i.posts,i.openEdges,t);for(let n=0;n<e.length;n++)if(e[n].live)for(let s=n+1;s<e.length;s++)o0(e[n],e[s],n,s,i.arena??0,t);i.anchor!==void 0&&Ci(e[i.anchor])>0&&delete i.anchor}}function o0(i,t,e,n,s,r){if(!i.live||!t.live||i.out||t.out)return;const o=t.y-i.y,a=Math.hypot(t.x-i.x,t.z-i.z),l=Math.sqrt(Math.max(0,4*Lt*Lt-o*o));if(a>=l)return;const c=a?(t.x-i.x)/a:1,h=a?(t.z-i.z)/a:0,f=(l-a+5e-5)/2;i.x-=c*f,i.z-=h*f,t.x+=c*f,t.z+=h*f;const p=(i.vx-t.vx)*c+(i.vz-t.vz)*h;if(p>0){const m=p*(.957-.003*Math.min(p,9)),v=(i.vz-t.vz)*c-(i.vx-t.vx)*h,g=Pt(.039*v+.067*p*(i.side+t.side),-.1*p,.1*p),d=m*c-g*h,u=m*h+g*c;i.vx-=d,i.vz-=u,t.vx+=d,t.vz+=u;const _=(i.side-t.side)*.19;i.side-=_,t.side+=_;for(const x of[i,t]){const M=x.roll*p*.34*(x===i?1:-1);x.vx+=M*c,x.vz+=M*h,x.roll*=.35,delete x.follow,delete x.skid}r&&p>.022&&r({kind:"glass",force:p,at:{x:i.x,z:i.z},pair:[e,n]})}for(const m of[i,t])m.x=Pt(m.x,Lt-fe,fe-Lt),m.z=Pt(m.z,Lt-fe,fe-Lt),m.vy||(m.y=ie(s,m.x,m.z)+Lt)}const Fc=i=>Au(i)||i.balls.every((t,e)=>e===i.anchor||!t.live||t.out||Ci(t)<.01&&Eu(fi(t))&&t.y<=Lt+ie(i.arena??0,t.x,t.z)+.001);function l0(i,t){const e=(Array.isArray(t)?t:t?[t]:[]).filter(o=>o.live&&!o.out),n=fe-Lt-.003,s=2*Lt+.004,r=[];for(const o of[!1,!0])for(const a of[-n,n]){const l=o?"z":"x",c=o?"x":"z",h=Pt(i[c],-n,n),f=p=>{if(Math.abs(p)>n)return;const m=o?{z:a,x:p}:{x:a,z:p};e.every(v=>Rn(m,v)>=s-1e-8)&&r.push(m)};f(h);for(const p of e){const m=Math.sqrt(Math.max(0,s*s-(p[l]-a)**2));f(p[c]-m),f(p[c]+m)}}return r.sort((o,a)=>Rn(o,i)-Rn(a,i))[0]}function vo(i){delete i.anchor;const t=[];for(const[e,n]of i.balls.entries()){const s=n.out||i.openEdges&&Math.max(Math.abs(n.x),Math.abs(n.z))>fe,r=s?l0(n,i.balls.filter(o=>o!==n)):n;s&&t.push(e),delete n.out,delete n.follow,delete n.skid,Object.assign(n,oi(r.x,r.z,n.live,i.arena))}return t}const Oc=1200;function Ru(i,t,e,n=!0){const s={...i,balls:i.balls.map(m=>({...m}))},r=s.balls[t],o=[];let a=!1,l=!1,c=!1,h=!1;const f=new Set,p=m=>{m.pair?.includes(t)&&f.add(m.pair[0]+m.pair[1]-t),m.kind==="glass"&&!a&&(a=!0,h=l),m.kind==="wall"&&(l=!0)};s0(r,e,i.arena);for(let m=0;m<Oc&&(go(s,p),fi(r)<Se&&(c=!0),n&&!a&&(!o.length||Rn(r,o[o.length-1])>.205)&&o.push({...r}),!Fc(s));m++);return vo(s),{path:o,balls:s.balls,pot:zn(r),hit:a,targets:[...f].filter(m=>m%2!==t%2),banked:l,beforeHit:h,entered:c}}const ha=[{name:"Mira",arena:1,style:1,level:0},{name:"Kabir",arena:2,style:0,level:1},{name:"Tara",arena:5,style:2,level:2}],hi=[{title:"The narrow gate",task:"Pot between the two posts."},{title:"Bend it in",task:"Use side spin to curve past the post and pot."},{title:"Off the wall",task:"Bank off the boundary before hitting Coral."}],c0=3,Re=(i=new Date)=>i.toISOString().slice(0,10);function Cu(i=Re()){let t=Number(i.replaceAll("-",""))>>>0;const e=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);return e(),e(),{day:i,index:Math.floor(e()*3),arena:Math.floor(e()*6),sign:e()<.5?-1:1,angle:e()*Math.PI*2,length:5.97+e()*.57,offset:(e()-.5)*.38,spread:.79+e()*.2}}function Uh(i,t,e=0){if(i===2){const h=(fe-2.44+(t?3.1*(t.spread-.89):0))*(t?.sign??1),f=2*(t?.offset??0);return{arena:e,balls:[oi(h,3.6+f,!0,e),oi(h,-3.08+f+(t?t.length-6.25:0),!0,e)],posts:[]}}const n=t?.angle??0,s=Math.cos(n),r=Math.sin(n),o=t?.length??6.38,a=(h,f)=>({x:oe.x+h*s+f*r,z:oe.z+f*s-h*r,r:.41}),l=t?.spread??.78,c=t?.offset??0;return{arena:e,balls:[oi(oe.x+r*o,oe.z+s*o,!0,e),oi(oe.x,oe.z,!1,e)],posts:i===0?[a(c-l,o*.492),a(c+l,o*.492)]:[a(c,o*.541)]}}const zc=["Striker","Pot-first","Tactician"],ko=["Easy","Medium","Hard"],h0=["Mango swirl","Monsoon jade","Gulal glass","Indigo eye","Lime twist","Sunset pearl"],f0=oe,Fl=15,u0=1.55,Bc=2*Lt+.24;function Pu(i,t){const e=Rn(i,t);if(e>Bc||e<.001)return;const n=(i.x-t.x)/e,s=(i.z-t.z)/e,r=fe-Lt-.003,o=(l,c)=>Math.abs(c)<1e-10?1/0:(Math.sign(c)*r-l)/c,a=Math.min(u0,o(i.x,n),o(i.z,s));if(!(a<.01))return{x:i.x+a*n,z:i.z+a*s}}function Lu(i,t){const e=t.filter(a=>zn(i.balls[a])),n=e.length?e:t,s=a=>e.length?i.balls[a].y:fi(i.balls[a]),r=Math.min(...n.map(s)),o=n.filter(a=>s(a)-r<=1e-8);return{first:o[o.length-1],tie:o.length>1,pots:e.length}}function Iu(i,t,e,n,s){const r=t[n].length?3-t[n].length:0,o=t[n].shift()??i[n][0];return e[s].push(o),{from:n,to:s,id:o,slot:r}}function d0(i,t){const{first:e,tie:n,pots:s}=Lu(i,[t,1-t]);return{first:e,why:n?"Exact tie. The second throw wins.":s===1?"Only one striker settled in the pit.":s?"Both in. The deeper striker wins.":"Closer to the pit."}}const p0=(i,t)=>d0(i,t).first;class Du{constructor(t,e=0,n=0,s,r,o=0,a=[0,1,2],l=[r?.prize??3,4,6]){P(this,"receipt",globalThis.crypto?.randomUUID?.()??Date.now()+"-"+Math.random());P(this,"mode");P(this,"trial");P(this,"starter");P(this,"world",{balls:[oi(-Ks,ri),oi(Ks,ri,!1)],posts:[],openEdges:!0});P(this,"phase","aim");P(this,"active",0);P(this,"toss",0);P(this,"huntOpen",!1);P(this,"turn",1);P(this,"time",Fl);P(this,"left",0);P(this,"ticks",0);P(this,"winner",-1);P(this,"hit",!1);P(this,"entered",!1);P(this,"banked",!1);P(this,"bankFirst",!1);P(this,"result","");P(this,"detail","");P(this,"next",0);P(this,"onSound");P(this,"daily");P(this,"hunt");P(this,"leg",0);P(this,"comeback",!1);P(this,"spun",!1);P(this,"sets");P(this,"bank");P(this,"secured",[[],[]]);P(this,"claim");P(this,"bonus",!1);P(this,"flick");P(this,"onContact");P(this,"onRoll");P(this,"exits",[]);P(this,"bonusOwner",-1);P(this,"closeHit",!1);P(this,"usedSpan",!1);if(this.hunt=r,this.leg=o,this.mode=t,this.trial=e,this.starter=n,this.active=n,this.sets=Object.freeze([a,l].map(c=>Object.freeze(c.slice(0,3)))),this.bank=this.sets.map(c=>c.slice(1)),!this.challenge){this.world.balls.forEach((c,h)=>c.live=h===n);return}this.toss=2,t==="daily"&&(this.daily=Cu(s),this.trial=this.daily.index),this.left=c0,this.world=Uh(this.trial,this.daily)}get resetting(){return this.bonusOwner!==-1}get tossing(){return this.opening||this.resetting}get bitta(){if(!(this.phase!=="aim"||!this.bonus||this.usedSpan||!this.closeHit||!this.hunting||this.challenge))return Pu(this.current,this.target)}takeBitta(){const t=this.bitta;return t?(Object.assign(this.current,oi(t.x,t.z,!0,this.world.arena)),this.usedSpan=!0,!0):!1}line(t){for(const e of Zd[t]){const n=oi(e,ri,!0,this.world.arena);if(this.world.balls.every((s,r)=>r===t||!s.live||Rn(n,s)>=.49))return n}throw Error("No free toss mark")}get opening(){return this.toss<2}get challenge(){return this.mode==="trial"||this.mode==="daily"}get timed(){return!this.challenge&&this.mode!=="lesson"}get striker(){return this.active}get targetIndex(){return 1-this.active}get current(){return this.world.balls[this.striker]}get qualifying(){return!this.challenge&&!this.opening&&!this.huntOpen}get hunting(){return this.challenge?this.trial===2:this.huntOpen&&!this.tossing}get target(){return this.hunting?this.world.balls[this.targetIndex]:f0}get bearing(){return i0(this.current,this.target)}get view(){return this.tossing?this.bearing-Pt(this.bearing,-Math.atan2(Ks,ri-oe.z),Math.atan2(Ks,ri-oe.z)):this.mode==="lesson"?this.bearing:this.bearing+(this.hunting?-.18*(this.daily?.sign??1):this.trial===1&&this.challenge?0:.08)}get opponent(){if(this.mode==="cup")return ha[this.trial];if(this.hunt)return{...this.hunt,level:Math.max(0,this.hunt.level-this.hunt.legs+1+this.leg)}}get ai(){return this.mode!=="local"&&!this.challenge&&this.active===1}get stars(){return this.challenge&&this.winner===0?1+this.left:0}leftOn(t){return 3-this.secured[1-t].length}name(t=this.active){return this.mode==="local"?["P1","P2"][t]:t?this.opponent?.name??"Rival":"You"}setCourt(t){if(this.phase!=="aim"||this.turn!==1||this.ticks)throw Error("Court already in play");this.world.arena=t;for(const e of this.world.balls)e.y=ie(t,e.x,e.z)+Lt;return this}spinReady(t){return!this.challenge||this.trial!==1||this.spun||Math.abs(t)>=.12}shoot(t){if(this.phase!=="aim"||t.power<.04)return!1;this.spun||(this.spun=Math.abs(t.side)>=.12),this.hit=this.banked=this.bankFirst=this.entered=!1,this.bonus=!1,this.claim=void 0,this.phase="rolling",this.ticks=0,this.exits=[];const e=this.world.balls[this.targetIndex];return this.flick=Uo(this.current,{...t,loft:this.tossing?t.loft:0},e?.live?e:void 0,this.world.arena),!0}driveFinger(){if(this.flick&&this.flick.tick<mo){const t=this.flick;if(t.tick++,t.tick<we)return!0;if(t.tick===we){if(!Su(this.current,t))throw Error("Invalid finger contact");return this.onContact?.(t),this.onRoll?.(this.world.balls,this.turn),!0}}return!1}advance(t){if(this.phase==="aim"&&this.timed)this.time=Math.max(0,this.time-t),this.time<=1e-6&&(this.hit=this.bonus=!1,this.claim=void 0,this.resetting?this.shoot({angle:this.bearing,power:.46,loft:.25,roll:0,side:0}):this.resolve(!0));else if(this.phase==="rolling"){if(this.driveFinger())return;go(this.world,e=>{e.kind==="wall"&&(this.banked=!0),!this.qualifying&&e.pair?.includes(this.striker)&&e.pair.includes(this.targetIndex)&&(this.hit||(this.bankFirst=this.banked),this.hit=!0),this.onSound?.(e)}),this.onRoll?.(this.world.balls,this.turn),fi(this.current)<Se&&(this.entered=!0),this.ticks++,this.hit&&this.hunting&&(this.challenge?this.bankFirst:!this.bank[this.targetIndex].length)?(this.challenge||this.capture(),this.phase="knockout",this.time=this.challenge?.57:.82):(Fc(this.world)||this.ticks>=Oc)&&(this.exits=vo(this.world),this.resolve(!1))}else this.phase==="knockout"?(go(this.world),this.onRoll?.(this.world.balls,this.turn),this.time-=t,this.time<=0&&(vo(this.world),this.resolve(!1))):this.phase==="report"&&(this.time-=t,this.time<=0&&(this.mode==="local"&&this.next!==this.active?this.phase="pass":this.ready()))}ready(){this.phase!=="pass"&&this.phase!=="report"||(this.active=this.next,this.turn++,this.phase="aim",this.time=Fl,this.claim=void 0,this.flick=void 0,this.exits=[],this.tossing&&Object.assign(this.current,this.line(this.active)),this.resetting&&(this.world.anchor=this.bonusOwner))}finishOpening(t){const{first:e,tie:n,pots:s}=Lu(this.world,t);this.next=e,this.huntOpen=s>0;const r=this.name(e);this.huntOpen?(this.result=r+(r==="You"?" hunt first":" hunts first"),this.detail=n?"Equal depth. Last tied toss wins.":s===1?"One striker in the pit.":"Deepest in the pit."):(this.result="Qualifying · "+r+" first",this.detail=n?"Tied. Last tied thrower tries to sink first.":"Closest tries to sink first. No captures yet.")}finishQualifying(t){this.hit=this.bonus=!1,this.claim=void 0,!t&&zn(this.current)?(this.huntOpen=!0,this.next=this.active,this.result="Hunt unlocked",this.detail=this.name()+(this.name()==="You"?" hunt first.":" hunts first.")+" Everyone can hunt now."):(this.result=t?"Time’s up · Qualifying":"Still qualifying",this.detail=this.name(this.next)+(this.name(this.next)==="You"?" try":" tries")+" to sink next. No captures yet.")}capture(){this.claim||!this.hunting||this.challenge||!this.hit||(this.claim=Iu(this.sets,this.bank,this.secured,this.targetIndex,this.active),this.leftOn(0)===1&&this.leftOn(1)===3&&(this.comeback=!0))}end(t,e,n){this.winner=t,this.phase="end",this.result=e,this.detail=n}resolve(t){const e=this.active,n=1-e,s=this.current;if(this.challenge){if(this.left--,this.trial===2?this.hit&&this.bankFirst:zn(s)&&this.spinReady(0)){this.end(0,"Trick shot!",hi[this.trial].title);return}if(!this.left){this.end(1,"Out of flicks",hi[this.trial].task);return}(this.trial===2||zn(s))&&(this.world=Uh(this.trial,this.daily,this.world.arena)),this.result=this.left===1?"One flick left":"Two flicks left",this.detail=hi[this.trial].task,this.next=0,this.phase="report",this.time=1.4;return}this.next=n;let r=1.2;if(this.resetting)this.next=this.bonusOwner,this.bonusOwner=-1,this.bonus=!0,this.result=this.mode!=="local"&&!this.next?"Your bonus turn!":this.name(this.next)+" · Bonus turn!",this.detail="Return settled. Play from the new positions.",r=1.52;else if(this.opening)this.toss++,this.opening?(this.result=t?"Time’s up":zn(s)?"In the pit":"Toss settled",this.detail=n===0&&this.mode!=="local"?"Your toss next.":this.name(n)+" to toss."):(this.finishOpening([this.starter,1-this.starter]),r=2);else if(this.qualifying)this.finishQualifying(t),r=1.82;else if(this.hunting&&this.hit&&!t){if(this.capture(),this.leftOn(n)===0){this.world.balls[n].live=!1,this.end(e,this.mode==="lesson"?"Lesson complete":this.name(e)+(this.mode!=="local"&&!e?" win!":" wins!"),"Final striker captured");return}this.closeHit=Rn(s,this.world.balls[n])<=Bc,this.usedSpan=!1,zn(this.world.balls[n])?(this.bonusOwner=e,this.result="Pit reset",this.detail="One claimed. "+this.name(n)+" must toss before the bonus shot.",r=2.15):(this.bonus=!0,this.next=e,this.result=(this.ai||this.mode==="local"?this.name()+" · ":"")+"Bonus turn!",this.detail=this.ai?this.bank[n].length?"Your rival secured one bank marble.":"Your bank is empty. One more hit ends the match.":this.bank[n].length?"One bank marble claimed. Shoot again.":"Bank empty. One more hit wins.",r=1.52)}else this.result=t?"Time’s up":"Missed",this.detail=n===0&&this.mode!=="local"?"Your turn to hunt.":this.name(n)+" to hunt.";this.exits.length&&(this.detail+=" Out of bounds. Returned to the nearest edge.",r+=.75),this.phase="report",this.time=r}}function m0(i,t,e,n){const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296);if(i.resetting)return{power:.53+t*.055,angle:i.bearing+(i.current.x<0?1:-1)*(.69+s()*.23),loft:.18,side:0,roll:0};if(i.mode==="lesson"&&!i.qualifying)return{power:i.opening?.39:.18,angle:i.bearing+(i.opening?.19:1.65),loft:i.opening?.25:0,side:0,roll:0};const r=Rn(i.current,i.target),o=i.hunting,a=Jd(i.world.arena??0,i.current,i.target),l=Math.sqrt(2*(a+.11)*r),c=e0(l)+.016,h=e===0?1:e===1?-1:0;let f=-1/0,p={power:c,angle:i.bearing,loft:0,side:0,roll:0};for(let v=0;v<9+t*6;v++){const d=v>=4&&(e===2||v%3===0)?(s()-.5)*(e===2?1.5:1):0,u=l>vu*.98?1:o?.28*h:-.11+.18*h,_=i.opening?Pt(.31+.13*h+(s()-.5)*.29):0,x=o?.22+h*.06:u*-.14,M=Pt(c+x+(v===0?0:(s()-.5)*.23),.14,1),b=i.bearing-d*Pt(.076*r,.09,.48)+(v===0?0:(s()-.5)*.22),S={power:M,angle:b,side:d,roll:u,loft:_},R=Ru(i.world,i.striker,S,!1),I=R.balls[i.striker],T=R.balls[i.targetIndex],w=Rn(I,T),F=i.qualifying?(R.pot?100:0)-fi(I)*4-Math.abs(M-c)*2:o?(R.targets.length?90+R.targets.length*4:0)-w+M*(e===0?2:.36):(R.pot?70:0)-Math.abs(fi(I)-Se)*2-Math.abs(M-c-x)*7-(zn(T)?24:0)-(R.hit&&e===1?3:0),$=(i.toss===1&&p0({...i.world,balls:R.balls},i.starter)===i.active?95:0)+F+(i.qualifying?-.33*Math.abs(d):e===2?Math.abs(d)*.53+(o?0:w*.12):-.32*Math.abs(d));$>f&&(p=S,f=$)}const m=()=>s()+s()-1;return p.angle+=m()*[.49,.28,.175][t]*(o?.86:1),p.power=Pt(p.power+m()*[.25,.15,.1][t],.14,1),p}const{sin:Rs,cos:br,PI:g0}=Math,Sr=g0*2;function v0(i){return()=>(i=i*16807%2147483647,i/2147483647)}function Hc(i,t){const e=v0(t);function n(c,h,f,p,m,v,g=1,d=0){const u=[c-p/2,h-m/2,f],_=[c+p/2,h-m/2,f],x=[c-p/2+d,h+m/2,f],M=[c+p/2+d,h+m/2,f];i(u,_,M,v,g),i(u,M,x,v,g)}function s(c,h,f,p,m,v=!1){const g=p*(v?.49:.42);for(let d=0;d<3;d++){const u=2+(e()*2|0)-(d===2?1:0);let _=c-p*(u*.51+.3*(d%2));for(let x=0;x<u;x++){const M=p*(.71+e()*.45),b=_+M/2,S=h+g*d;n(b,S,f,M+.013,g*1.04,m,.56),n(b,S+.008,f+.005,M-.014,g*.85,m,.69+e()*.47),n(b,S+g*.39,f+.009,M*.82,g*.085,m,1.38),_+=M}}}function r(c,h,f,p,m,v){i([c-p/2,h,f],[c+p/2,h,f],[c+p/2+m*.54,h-m,f],v,.53),i([c-p/2,h,f],[c+p/2+m*.54,h-m,f],[c-p/2+m*.54,h-m,f],v,.53)}function o(c,h,f,p,m,v,g,d=8){const u=[c-p*.16,h+m*.79,f],_=[c+p*.06,h-m*.7,f],x=Array.from({length:d},(M,b)=>{const S=b*Sr/d,R=.71+.4*e();return[c+p*br(S)*R,h+(.57*e()-.23)*m,f+v*Rs(S)*R]});for(let M=0;M<d;M++){const b=x[M],S=x[(M+1)%d],R=.92-.24*br((M+.5)*Sr/d)+e()*.25;i(b,S,u,g,R),i(S,b,_,g,.48*R);const I=[b[0]*.72+S[0]*.28,b[1]+m*.23,b[2]*.72+S[2]*.28],T=[c+(b[0]-c)*1.27,b[1]-.34*m,f+(b[2]-f)*1.27];i(I,T,[(c+b[0])*.5,h+m*.26,(f+b[2])*.5],g,R*.87)}}function a(c,h,f,p,m,v=13){for(let g=0;g<v;g++){const d=g*2.4+c,u=p*(.55+e()*.55),_=u*(.064+.072*e()),x=br(d)*u,M=Rs(d)*u,b=[c,h,f],S=[c+x*.27,h+u*.66,f+M*.27],R=[c+x*.7,h+u*(.53+.43*Rs(d*.44)),f+M*.7];for(const I of[-1,1]){const T=[S[0]+_*Rs(d)*I,S[1]-.09*u,S[2]-_*br(d)*I],w=(I>0?.95:.58)+e()*.42;i(b,T,S,m,.69*w),i(S,T,R,m,w)}}}function l(c,h,f,p,m,v,g=10){for(let d=0;d<g;d++){const u=_=>[c+p*br(_*Sr/g),h+m*Rs(_*Sr/g),f];i([c,h,f],u(d),u(d+1),v,1+.14*Rs(d*Sr/g))}}return{r:e,panel:n,patch:s,shade:r,crown:o,leaves:a,disk:l}}function _0(i,t,e){const{r:n,panel:s,shade:r,leaves:o}=Hc(i,2591),a=2.28;s(t,1.24,e,3.41,1.91,"#694933"),s(t,1.85,e+.016,3.47,.7,"#3c3a32");for(let h=-7;h<=7;h++){const f=t+h*.22;s(f,.715,e+.024,.21,.77,h%3?"#389898":"#368182",.81+.31*n())}for(const h of[-1.71,-.34,1.72]){s(t+h,1.18,e+.62,.115,2.18,"#724428"),s(t+h-.025,1.18,e+.63,.033,2.16,"#c0864b");for(const f of[.86,1.9])s(t+h,f,e+.64,.134,.064,"#e9b36a")}s(t,1.11,e+.05,3.51,.09,"#d89858"),r(t,1.04,e+.058,3.48,.15,"#267671"),s(t,2.04,e+.7,4.17,.19,"#72462e");const l=h=>[t+h*a,2.17,e+.95],c=h=>[t+h*1.39,3.02,e-.31];for(let h=-15;h<15;h++){const f=h/15,p=(h+1)/15,m=l(f),v=l(p),g=c(f),d=c(p),u=.7+.45*n();i(m,v,d,"#ce924d",u),i(m,d,g,"#d49e59",u),i(m,v,[m[0]+.094,m[1]-.13-n()*.17,m[2]+.043],"#ac6e39",u),i(m,[v[0],2.15,v[2]],[d[0],d[1]+.04,d[2]],"#f7cc77",.93)}for(const h of[-1,1])i(l(h),c(h),[t+a*h,2.17,e-2.09],"#8e6035"),o(t+h*1.95,.24,e+.72,.99,"#5c823e")}const Vc="180",x0=0,Nh=1,M0=2,Gc=1,y0=2,Mi=3,Ji=0,_n=1,Qe=2,Yi=0,nr=1,_o=2,kh=3,Fh=4,b0=5,ds=100,S0=101,w0=102,E0=103,T0=104,A0=200,R0=201,C0=202,P0=203,Ol=204,zl=205,L0=206,I0=207,D0=208,U0=209,N0=210,k0=211,F0=212,O0=213,z0=214,Bl=0,Hl=1,Vl=2,or=3,Gl=4,Wl=5,$l=6,Xl=7,Wc=0,B0=1,H0=2,ji=0,V0=1,G0=2,W0=3,$0=4,X0=5,q0=6,Y0=7,Uu=300,lr=301,cr=302,ql=303,Yl=304,Fo=306,xo=1e3,Wi=1001,jl=1002,Cn=1003,j0=1004,ya=1005,An=1006,qo=1007,$i=1008,ui=1009,Nu=1010,ku=1011,Jr=1012,$c=1013,Ss=1014,li=1015,fa=1016,Xc=1017,qc=1018,Qr=1020,Fu=35902,Ou=35899,zu=1021,Bu=1022,Vn=1023,ta=1026,ea=1027,Yc=1028,jc=1029,Hu=1030,Zc=1031,Kc=1033,eo=33776,no=33777,io=33778,so=33779,Zl=35840,Kl=35841,Jl=35842,Ql=35843,tc=36196,ec=37492,nc=37496,ic=37808,sc=37809,rc=37810,ac=37811,oc=37812,lc=37813,cc=37814,hc=37815,fc=37816,uc=37817,dc=37818,pc=37819,mc=37820,gc=37821,vc=36492,_c=36494,xc=36495,Mc=36283,yc=36284,bc=36285,Sc=36286,Z0=3200,K0=3201,Vu=0,J0=1,Gi="",rn="srgb",hr="srgb-linear",Mo="linear",_e="srgb",Cs=7680,Oh=519,Q0=512,tp=513,ep=514,Gu=515,np=516,ip=517,sp=518,rp=519,wc=35044,Zn=35048,zh="300 es",ci=2e3,yo=2001;class mr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yo=Math.PI/180,Ec=180/Math.PI;function Zi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function ap(i,t){return(i%t+t)%t}function jo(i,t,e){return(1-e)*i+e*t}function ai(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Qt{constructor(t=0,e=0){Qt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const p=r[o+0],m=r[o+1],v=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=m,t[e+2]=v,t[e+3]=g;return}if(f!==g||l!==p||c!==m||h!==v){let d=1-a;const u=l*p+c*m+h*v+f*g,_=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){const b=Math.sqrt(x),S=Math.atan2(b,u*_);d=Math.sin(d*S)/b,a=Math.sin(a*S)/b}const M=a*_;if(l=l*d+p*M,c=c*d+m*M,h=h*d+v*M,f=f*d+g*M,d===1-a){const b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],p=r[o+1],m=r[o+2],v=r[o+3];return t[e]=a*v+h*f+l*m-c*p,t[e+1]=l*v+h*p+c*f-a*m,t[e+2]=c*v+h*m+a*p-l*f,t[e+3]=h*v-a*f-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),p=l(n/2),m=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*m*v,this._y=c*m*f-p*h*v,this._z=c*h*v+p*m*f,this._w=c*h*f-p*m*v;break;case"YXZ":this._x=p*h*f+c*m*v,this._y=c*m*f-p*h*v,this._z=c*h*v-p*m*f,this._w=c*h*f+p*m*v;break;case"ZXY":this._x=p*h*f-c*m*v,this._y=c*m*f+p*h*v,this._z=c*h*v+p*m*f,this._w=c*h*f-p*m*v;break;case"ZYX":this._x=p*h*f-c*m*v,this._y=c*m*f+p*h*v,this._z=c*h*v-p*m*f,this._w=c*h*f+p*m*v;break;case"YZX":this._x=p*h*f+c*m*v,this._y=c*m*f+p*h*v,this._z=c*h*v-p*m*f,this._w=c*h*f-p*m*v;break;case"XZY":this._x=p*h*f-c*m*v,this._y=c*m*f-p*h*v,this._z=c*h*v+p*m*f,this._w=c*h*f+p*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=n+a+f;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>f){const m=2*Math.sqrt(1+n-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){const m=2*Math.sqrt(1+a-n-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(t=0,e=0,n=0){J.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zo.copy(this).projectOnVector(t),this.sub(Zo)}reflect(t){return this.sub(Zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zo=new J,Bh=new dn;class ne{constructor(t,e,n,s,r,o,a,l,c){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],m=n[5],v=n[8],g=s[0],d=s[3],u=s[6],_=s[1],x=s[4],M=s[7],b=s[2],S=s[5],R=s[8];return r[0]=o*g+a*_+l*b,r[3]=o*d+a*x+l*S,r[6]=o*u+a*M+l*R,r[1]=c*g+h*_+f*b,r[4]=c*d+h*x+f*S,r[7]=c*u+h*M+f*R,r[2]=p*g+m*_+v*b,r[5]=p*d+m*x+v*S,r[8]=p*u+m*M+v*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,p=a*l-h*r,m=c*r-o*l,v=e*f+n*p+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=f*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=p*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=m*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ko.makeScale(t,e)),this}rotate(t){return this.premultiply(Ko.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ko=new ne;function Wu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function op(){const i=bo("canvas");return i.style.display="block",i}const Hh={};function na(i){i in Hh||(Hh[i]=!0,console.warn(i))}function lp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Vh=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){const i={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?Mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return na("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return na("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hr]:{primaries:t,whitePoint:n,transfer:Mo,toXYZ:Vh,fromXYZ:Gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Vh,fromXYZ:Gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}const de=cp();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ps;class hp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ps===void 0&&(Ps=bo("canvas")),Ps.width=t.width,Ps.height=t.height;const s=Ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=bo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let fp=0;class Jc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jo(s[o].image)):r.push(Jo(s[o]))}else r=Jo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Jo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let up=0;const Qo=new J;class Ye extends mr{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=Wi,s=Wi,r=An,o=$i,a=Vn,l=ui,c=Ye.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Zi(),this.name="",this.source=new Jc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qo).x}get height(){return this.source.getSize(Qo).y}get depth(){return this.source.getSize(Qo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xo:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case jl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xo:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case jl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Uu;Ye.DEFAULT_ANISOTROPY=1;class ke{constructor(t=0,e=0,n=0,s=1){ke.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],m=l[5],v=l[9],g=l[2],d=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-g)<.01&&Math.abs(v-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+g)<.1&&Math.abs(v+d)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(m+1)/2,b=(u+1)/2,S=(h+p)/4,R=(f+g)/4,I=(v+d)/4;return x>M&&x>b?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=R/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=I/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=R/r,s=I/r),this.set(n,s,r,e),this}let _=Math.sqrt((d-v)*(d-v)+(f-g)*(f-g)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(d-v)/_,this.y=(f-g)/_,this.z=(p-h)/_,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dp extends mr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Ye(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Jc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ws extends dp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class $u extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pp extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ts{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(t.matrixWorld),this.union(ba)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wr),Sa.subVectors(this.max,wr),Ls.subVectors(t.a,wr),Is.subVectors(t.b,wr),Ds.subVectors(t.c,wr),Li.subVectors(Is,Ls),Ii.subVectors(Ds,Is),ns.subVectors(Ls,Ds);let e=[0,-Li.z,Li.y,0,-Ii.z,Ii.y,0,-ns.z,ns.y,Li.z,0,-Li.x,Ii.z,0,-Ii.x,ns.z,0,-ns.x,-Li.y,Li.x,0,-Ii.y,Ii.x,0,-ns.y,ns.x,0];return!tl(e,Ls,Is,Ds,Sa)||(e=[1,0,0,0,1,0,0,0,1],!tl(e,Ls,Is,Ds,Sa))?!1:(wa.crossVectors(Li,Ii),e=[wa.x,wa.y,wa.z],tl(e,Ls,Is,Ds,Sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const pi=[new J,new J,new J,new J,new J,new J,new J,new J],Wn=new J,ba=new Ts,Ls=new J,Is=new J,Ds=new J,Li=new J,Ii=new J,ns=new J,wr=new J,Sa=new J,wa=new J,is=new J;function tl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){is.fromArray(i,r);const a=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=t.dot(is),c=e.dot(is),h=n.dot(is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const mp=new Ts,Er=new J,el=new J;class ua{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):mp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);const e=Er.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(el.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(el)),this.expandByPoint(Er.copy(t.center).sub(el))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const mi=new J,nl=new J,Ea=new J,Di=new J,il=new J,Ta=new J,sl=new J;class gp{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nl.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(nl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ea),a=Di.dot(this.direction),l=-Di.dot(Ea),c=Di.lengthSq(),h=Math.abs(1-o*o);let f,p,m,v;if(h>0)if(f=o*l-a,p=o*a-l,v=r*h,f>=0)if(p>=-v)if(p<=v){const g=1/h;f*=g,p*=g,m=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p<=-v?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c):p<=v?(f=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(nl).addScaledVector(Ea,p),m}intersectSphere(t,e){mi.subVectors(t.center,this.origin);const n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,s,r){il.subVectors(e,t),Ta.subVectors(n,t),sl.crossVectors(il,Ta);let o=this.direction.dot(sl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,t);const l=a*this.direction.dot(Ta.crossVectors(Di,Ta));if(l<0)return null;const c=a*this.direction.dot(il.cross(Di));if(c<0||l+c>o)return null;const h=-a*Di.dot(sl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee{constructor(t,e,n,s,r,o,a,l,c,h,f,p,m,v,g,d){Ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,p,m,v,g,d)}set(t,e,n,s,r,o,a,l,c,h,f,p,m,v,g,d){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=p,u[3]=m,u[7]=v,u[11]=g,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),o=1/Us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const p=o*h,m=o*f,v=a*h,g=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+v*c,e[5]=p-g*c,e[9]=-a*l,e[2]=g-p*c,e[6]=v+m*c,e[10]=o*l}else if(t.order==="YXZ"){const p=l*h,m=l*f,v=c*h,g=c*f;e[0]=p+g*a,e[4]=v*a-m,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-v,e[6]=g+p*a,e[10]=o*l}else if(t.order==="ZXY"){const p=l*h,m=l*f,v=c*h,g=c*f;e[0]=p-g*a,e[4]=-o*f,e[8]=v+m*a,e[1]=m+v*a,e[5]=o*h,e[9]=g-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const p=o*h,m=o*f,v=a*h,g=a*f;e[0]=l*h,e[4]=v*c-m,e[8]=p*c+g,e[1]=l*f,e[5]=g*c+p,e[9]=m*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const p=o*l,m=o*c,v=a*l,g=a*c;e[0]=l*h,e[4]=g-p*f,e[8]=v*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*f+v,e[10]=p-g*f}else if(t.order==="XZY"){const p=o*l,m=o*c,v=a*l,g=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+g,e[5]=o*h,e[9]=m*f-v,e[2]=v*f-m,e[6]=a*h,e[10]=g*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vp,t,_p)}lookAt(t,e,n){const s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ui.crossVectors(n,bn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ui.crossVectors(n,bn)),Ui.normalize(),Aa.crossVectors(bn,Ui),s[0]=Ui.x,s[4]=Aa.x,s[8]=bn.x,s[1]=Ui.y,s[5]=Aa.y,s[9]=bn.y,s[2]=Ui.z,s[6]=Aa.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],m=n[13],v=n[2],g=n[6],d=n[10],u=n[14],_=n[3],x=n[7],M=n[11],b=n[15],S=s[0],R=s[4],I=s[8],T=s[12],w=s[1],F=s[5],z=s[9],$=s[13],nt=s[2],Q=s[6],rt=s[10],at=s[14],it=s[3],gt=s[7],ut=s[11],wt=s[15];return r[0]=o*S+a*w+l*nt+c*it,r[4]=o*R+a*F+l*Q+c*gt,r[8]=o*I+a*z+l*rt+c*ut,r[12]=o*T+a*$+l*at+c*wt,r[1]=h*S+f*w+p*nt+m*it,r[5]=h*R+f*F+p*Q+m*gt,r[9]=h*I+f*z+p*rt+m*ut,r[13]=h*T+f*$+p*at+m*wt,r[2]=v*S+g*w+d*nt+u*it,r[6]=v*R+g*F+d*Q+u*gt,r[10]=v*I+g*z+d*rt+u*ut,r[14]=v*T+g*$+d*at+u*wt,r[3]=_*S+x*w+M*nt+b*it,r[7]=_*R+x*F+M*Q+b*gt,r[11]=_*I+x*z+M*rt+b*ut,r[15]=_*T+x*$+M*at+b*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],m=t[14],v=t[3],g=t[7],d=t[11],u=t[15];return v*(+r*l*f-s*c*f-r*a*p+n*c*p+s*a*m-n*l*m)+g*(+e*l*m-e*c*p+r*o*p-s*o*m+s*c*h-r*l*h)+d*(+e*c*f-e*a*m-r*o*f+n*o*m+r*a*h-n*c*h)+u*(-s*a*h-e*l*f+e*a*p+s*o*f-n*o*p+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],m=t[11],v=t[12],g=t[13],d=t[14],u=t[15],_=f*d*c-g*p*c+g*l*m-a*d*m-f*l*u+a*p*u,x=v*p*c-h*d*c-v*l*m+o*d*m+h*l*u-o*p*u,M=h*g*c-v*f*c+v*a*m-o*g*m-h*a*u+o*f*u,b=v*f*l-h*g*l-v*a*p+o*g*p+h*a*d-o*f*d,S=e*_+n*x+s*M+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/S;return t[0]=_*R,t[1]=(g*p*r-f*d*r-g*s*m+n*d*m+f*s*u-n*p*u)*R,t[2]=(a*d*r-g*l*r+g*s*c-n*d*c-a*s*u+n*l*u)*R,t[3]=(f*l*r-a*p*r-f*s*c+n*p*c+a*s*m-n*l*m)*R,t[4]=x*R,t[5]=(h*d*r-v*p*r+v*s*m-e*d*m-h*s*u+e*p*u)*R,t[6]=(v*l*r-o*d*r-v*s*c+e*d*c+o*s*u-e*l*u)*R,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*m+e*l*m)*R,t[8]=M*R,t[9]=(v*f*r-h*g*r-v*n*m+e*g*m+h*n*u-e*f*u)*R,t[10]=(o*g*r-v*a*r+v*n*c-e*g*c-o*n*u+e*a*u)*R,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*m-e*a*m)*R,t[12]=b*R,t[13]=(h*g*s-v*f*s+v*n*p-e*g*p-h*n*d+e*f*d)*R,t[14]=(v*a*s-o*g*s-v*n*l+e*g*l+o*n*d-e*a*d)*R,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*p+e*a*p)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,p=r*c,m=r*h,v=r*f,g=o*h,d=o*f,u=a*f,_=l*c,x=l*h,M=l*f,b=n.x,S=n.y,R=n.z;return s[0]=(1-(g+u))*b,s[1]=(m+M)*b,s[2]=(v-x)*b,s[3]=0,s[4]=(m-M)*S,s[5]=(1-(p+u))*S,s[6]=(d+_)*S,s[7]=0,s[8]=(v+x)*R,s[9]=(d-_)*R,s[10]=(1-(p+g))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Us.set(s[0],s[1],s[2]).length();const o=Us.set(s[4],s[5],s[6]).length(),a=Us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$n.copy(this);const c=1/r,h=1/o,f=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,e.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ci,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),m=(n+s)/(n-s);let v,g;if(l)v=r/(o-r),g=o*r/(o-r);else if(a===ci)v=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===yo)v=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ci,l=!1){const c=this.elements,h=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),m=-(n+s)/(n-s);let v,g;if(l)v=1/(o-r),g=o/(o-r);else if(a===ci)v=-2/(o-r),g=-(o+r)/(o-r);else if(a===yo)v=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Us=new J,$n=new Ee,vp=new J(0,0,0),_p=new J(1,1,1),Ui=new J,Aa=new J,bn=new J,Wh=new Ee,$h=new dn;class Qn{constructor(t=0,e=0,n=0,s=Qn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $h.setFromEuler(this),this.setFromQuaternion($h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qn.DEFAULT_ORDER="XYZ";class Xu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let xp=0;const Xh=new J,Ns=new dn,gi=new Ee,Ra=new J,Tr=new J,Mp=new J,yp=new dn,qh=new J(1,0,0),Yh=new J(0,1,0),jh=new J(0,0,1),Zh={type:"added"},bp={type:"removed"},ks={type:"childadded",child:null},rl={type:"childremoved",child:null};class je extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new J,e=new Qn,n=new dn,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ne}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis(jh,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis(jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ra.copy(t):Ra.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Tr,Ra,this.up):gi.lookAt(Ra,Tr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(gi),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zh),ks.child=t,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bp),rl.child=t,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zh),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,Mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),m=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}je.DEFAULT_UP=new J(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xn=new J,vi=new J,al=new J,_i=new J,Fs=new J,Os=new J,Kh=new J,ol=new J,ll=new J,cl=new J,hl=new ke,fl=new ke,ul=new ke;class Bn{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),vi.subVectors(n,e),al.subVectors(t,e);const o=Xn.dot(Xn),a=Xn.dot(vi),l=Xn.dot(al),c=vi.dot(vi),h=vi.dot(al),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const p=1/f,m=(c*l-a*h)*p,v=(o*h-a*l)*p;return r.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(o,_i.y),l.addScaledVector(a,_i.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return hl.setScalar(0),fl.setScalar(0),ul.setScalar(0),hl.fromBufferAttribute(t,e),fl.fromBufferAttribute(t,n),ul.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hl,r.x),o.addScaledVector(fl,r.y),o.addScaledVector(ul,r.z),o}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),vi.subVectors(t,e),Xn.cross(vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Xn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Bn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Fs.subVectors(s,n),Os.subVectors(r,n),ol.subVectors(t,n);const l=Fs.dot(ol),c=Os.dot(ol);if(l<=0&&c<=0)return e.copy(n);ll.subVectors(t,s);const h=Fs.dot(ll),f=Os.dot(ll);if(h>=0&&f<=h)return e.copy(s);const p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Fs,o);cl.subVectors(t,r);const m=Fs.dot(cl),v=Os.dot(cl);if(v>=0&&m<=v)return e.copy(r);const g=m*c-l*v;if(g<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(Os,a);const d=h*v-m*f;if(d<=0&&f-h>=0&&m-v>=0)return Kh.subVectors(r,s),a=(f-h)/(f-h+(m-v)),e.copy(s).addScaledVector(Kh,a);const u=1/(d+g+p);return o=g*u,a=p*u,e.copy(n).addScaledVector(Fs,o).addScaledVector(Os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function dl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=ap(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=dl(o,r,t+1/3),this.g=dl(o,r,t),this.b=dl(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){const n=qu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return de.workingToColorSpace(sn.copy(this),t),Math.round(le(sn.r*255,0,255))*65536+Math.round(le(sn.g*255,0,255))*256+Math.round(le(sn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(sn.copy(this),e);const n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=rn){de.workingToColorSpace(sn.copy(this),t);const e=sn.r,n=sn.g,s=sn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(Ca);const n=jo(Ni.h,Ca.h,e),s=jo(Ni.s,Ca.s,e),r=jo(Ni.l,Ca.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new Yt;Yt.NAMES=qu;let Sp=0;class gr extends mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=nr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=zl,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==Ji&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ol&&(n.blendSrc=this.blendSrc),this.blendDst!==zl&&(n.blendDst=this.blendDst),this.blendEquation!==ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Kn extends gr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new J,Pa=new Qt;let wp=0;class Le{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wc,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pa.fromBufferAttribute(this,e),Pa.applyMatrix3(t),this.setXY(e,Pa.x,Pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ai(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ai(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ai(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ai(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wc&&(t.usage=this.usage),t}}class Yu extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ju extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class pe extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ep=0;const Un=new Ee,pl=new je,zs=new J,Sn=new Ts,Ar=new Ts,qe=new J;class Be extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wu(t)?ju:Yu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return pl.lookAt(t),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ua);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(Sn.min,Ar.min),Sn.expandByPoint(qe),qe.addVectors(Sn.max,Ar.max),Sn.expandByPoint(qe)):(Sn.expandByPoint(Ar.min),Sn.expandByPoint(Ar.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qe.fromBufferAttribute(a,c),l&&(zs.fromBufferAttribute(t,c),qe.add(zs)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new J,l[I]=new J;const c=new J,h=new J,f=new J,p=new Qt,m=new Qt,v=new Qt,g=new J,d=new J;function u(I,T,w){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,w),p.fromBufferAttribute(r,I),m.fromBufferAttribute(r,T),v.fromBufferAttribute(r,w),h.sub(c),f.sub(c),m.sub(p),v.sub(p);const F=1/(m.x*v.y-v.x*m.y);isFinite(F)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(F),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(F),a[I].add(g),a[T].add(g),a[w].add(g),l[I].add(d),l[T].add(d),l[w].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,T=_.length;I<T;++I){const w=_[I],F=w.start,z=w.count;for(let $=F,nt=F+z;$<nt;$+=3)u(t.getX($+0),t.getX($+1),t.getX($+2))}const x=new J,M=new J,b=new J,S=new J;function R(I){b.fromBufferAttribute(s,I),S.copy(b);const T=a[I];x.copy(T),x.sub(b.multiplyScalar(b.dot(T))).normalize(),M.crossVectors(S,T);const F=M.dot(l[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,F)}for(let I=0,T=_.length;I<T;++I){const w=_[I],F=w.start,z=w.count;for(let $=F,nt=F+z;$<nt;$+=3)R(t.getX($+0)),R(t.getX($+1)),R(t.getX($+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const s=new J,r=new J,o=new J,a=new J,l=new J,c=new J,h=new J,f=new J;if(t)for(let p=0,m=t.count;p<m;p+=3){const v=t.getX(p+0),g=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,d),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h);let m=0,v=0;for(let g=0,d=l.length;g<d;g++){a.isInterleavedBufferAttribute?m=l[g]*a.data.stride+a.offset:m=l[g]*h;for(let u=0;u<h;u++)p[v++]=c[m++]}return new Le(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){const p=c[h],m=t(p,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){const m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let p=0,m=f.length;p<m;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jh=new Ee,ss=new gp,La=new ua,Qh=new J,Ia=new J,Da=new J,Ua=new J,ml=new J,Na=new J,tf=new J,ka=new J;class be extends je{constructor(t=new Be,e=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],f=r[l];h!==0&&(ml.fromBufferAttribute(f,t),o?Na.addScaledVector(ml,h):Na.addScaledVector(ml.sub(e),h))}e.add(Na)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(La.containsPoint(ss.origin)===!1&&(ss.intersectSphere(La,Qh)===null||ss.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(Jh.copy(r).invert(),ss.copy(t.ray).applyMatrix4(Jh),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=p.length;v<g;v++){const d=p[v],u=o[d.materialIndex],_=Math.max(d.start,m.start),x=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let M=_,b=x;M<b;M+=3){const S=a.getX(M),R=a.getX(M+1),I=a.getX(M+2);s=Fa(this,u,t,n,c,h,f,S,R,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let d=v,u=g;d<u;d+=3){const _=a.getX(d),x=a.getX(d+1),M=a.getX(d+2);s=Fa(this,o,t,n,c,h,f,_,x,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,g=p.length;v<g;v++){const d=p[v],u=o[d.materialIndex],_=Math.max(d.start,m.start),x=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let M=_,b=x;M<b;M+=3){const S=M,R=M+1,I=M+2;s=Fa(this,u,t,n,c,h,f,S,R,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let d=v,u=g;d<u;d+=3){const _=d,x=d+1,M=d+2;s=Fa(this,o,t,n,c,h,f,_,x,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}}function Tp(i,t,e,n,s,r,o,a){let l;if(t.side===_n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ji,a),l===null)return null;ka.copy(a),ka.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ka);return c<e.near||c>e.far?null:{distance:c,point:ka.clone(),object:i}}function Fa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ia),i.getVertexPosition(l,Da),i.getVertexPosition(c,Ua);const h=Tp(i,t,e,n,Ia,Da,Ua,tf);if(h){const f=new J;Bn.getBarycoord(tf,Ia,Da,Ua,f),s&&(h.uv=Bn.getInterpolatedAttribute(s,a,l,c,f,new Qt)),r&&(h.uv1=Bn.getInterpolatedAttribute(r,a,l,c,f,new Qt)),o&&(h.normal=Bn.getInterpolatedAttribute(o,a,l,c,f,new J),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new J,materialIndex:0};Bn.getNormal(Ia,Da,Ua,p.normal),h.face=p,h.barycoord=f}return h}class vr extends Be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],f=[];let p=0,m=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(f,2));function v(g,d,u,_,x,M,b,S,R,I,T){const w=M/R,F=b/I,z=M/2,$=b/2,nt=S/2,Q=R+1,rt=I+1;let at=0,it=0;const gt=new J;for(let ut=0;ut<rt;ut++){const wt=ut*F-$;for(let kt=0;kt<Q;kt++){const Xt=kt*w-z;gt[g]=Xt*_,gt[d]=wt*x,gt[u]=nt,c.push(gt.x,gt.y,gt.z),gt[g]=0,gt[d]=0,gt[u]=S>0?1:-1,h.push(gt.x,gt.y,gt.z),f.push(kt/R),f.push(1-ut/I),at+=1}}for(let ut=0;ut<I;ut++)for(let wt=0;wt<R;wt++){const kt=p+wt+Q*ut,Xt=p+wt+Q*(ut+1),te=p+(wt+1)+Q*(ut+1),Ht=p+(wt+1)+Q*ut;l.push(kt,Xt,Ht),l.push(Xt,te,Ht),it+=6}a.addGroup(m,it,T),m+=it,p+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fn(i){const t={};for(let e=0;e<i.length;e++){const n=fr(i[e]);for(const s in n)t[s]=n[s]}return t}function Ap(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const Ku={clone:fr,merge:fn};var Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends gr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=Ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ju extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new J,ef=new Qt,nf=new Qt;class Fn extends Ju{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ec*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ec*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,ef,nf),e.subVectors(nf,ef)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Yo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bs=-90,Hs=1;class Pp extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Fn(Bs,Hs,t,e);s.layers=this.layers,this.add(s);const r=new Fn(Bs,Hs,t,e);r.layers=this.layers,this.add(r);const o=new Fn(Bs,Hs,t,e);o.layers=this.layers,this.add(o);const a=new Fn(Bs,Hs,t,e);a.layers=this.layers,this.add(a);const l=new Fn(Bs,Hs,t,e);l.layers=this.layers,this.add(l);const c=new Fn(Bs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,p,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Qu extends Ye{constructor(t=[],e=lr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Lp extends ws{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vr(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Yi});r.uniforms.tEquirect.value=e;const o=new be(s,r),a=e.minFilter;return e.minFilter===$i&&(e.minFilter=An),new Pp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Oa extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ip={type:"move"};class gl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const d=e.getJointPose(g,n),u=this._getHandJoint(c,g);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),m=.02,v=.005;c.inputState.pinching&&p>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Oa;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class So{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new So(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class sf extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Dp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wc,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ln=new J;class wo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ai(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ai(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ai(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ai(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new wo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class td extends gr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Vs;const Rr=new J,Gs=new J,Ws=new J,$s=new Qt,Cr=new Qt,ed=new Ee,za=new J,Pr=new J,Ba=new J,rf=new Qt,vl=new Qt,af=new Qt;class Up extends je{constructor(t=new td){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new Be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dp(e,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new wo(n,3,0,!1)),Vs.setAttribute("uv",new wo(n,2,3,!1))}this.geometry=Vs,this.material=t,this.center=new Qt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),ed.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Ws.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ha(za.set(-.5,-.5,0),Ws,o,Gs,s,r),Ha(Pr.set(.5,-.5,0),Ws,o,Gs,s,r),Ha(Ba.set(.5,.5,0),Ws,o,Gs,s,r),rf.set(0,0),vl.set(1,0),af.set(1,1);let a=t.ray.intersectTriangle(za,Pr,Ba,!1,Rr);if(a===null&&(Ha(Pr.set(-.5,.5,0),Ws,o,Gs,s,r),vl.set(0,1),a=t.ray.intersectTriangle(za,Ba,Pr,!1,Rr),a===null))return;const l=t.ray.origin.distanceTo(Rr);l<t.near||l>t.far||e.push({distance:l,point:Rr.clone(),uv:Bn.getInterpolation(Rr,za,Pr,Ba,rf,vl,af,new Qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ha(i,t,e,n,s,r){$s.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Cr.x=r*$s.x-s*$s.y,Cr.y=s*$s.x+r*$s.y):Cr.copy($s),i.copy(t),i.x+=Cr.x,i.y+=Cr.y,i.applyMatrix4(ed)}class Qc extends Ye{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Cn,h=Cn,f,p){super(null,o,a,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class of extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Xs=new Ee,lf=new Ee,Va=[],cf=new Ts,Np=new Ee,Lr=new be,Ir=new ua;class kp extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new of(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Np)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),cf.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(cf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ua),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Ir.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),t.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),lf.multiplyMatrices(n,Xs),Lr.matrixWorld=lf,Lr.raycast(t,Va);for(let o=0,a=Va.length;o<a;o++){const l=Va[o];l.instanceId=r,l.object=this,e.push(l)}Va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new of(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qc(new Float32Array(s*this.count),s,this.count,Yc,li));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const _l=new J,Fp=new J,Op=new ne;class Si{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=_l.subVectors(n,e).cross(Fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(_l),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Op.getNormalMatrix(t),s=this.coplanarPoint(_l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const rs=new ua,zp=new Qt(.5,.5),Ga=new J;class th{constructor(t=new Si,e=new Si,n=new Si,s=new Si,r=new Si,o=new Si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],m=r[7],v=r[8],g=r[9],d=r[10],u=r[11],_=r[12],x=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-o,m-h,u-v,b-_).normalize(),s[1].setComponents(c+o,m+h,u+v,b+_).normalize(),s[2].setComponents(c+a,m+f,u+g,b+x).normalize(),s[3].setComponents(c-a,m-f,u-g,b-x).normalize(),n)s[4].setComponents(l,p,d,M).normalize(),s[5].setComponents(c-l,m-p,u-d,b-M).normalize();else if(s[4].setComponents(c-l,m-p,u-d,b-M).normalize(),e===ci)s[5].setComponents(c+l,m+p,u+d,b+M).normalize();else if(e===yo)s[5].setComponents(l,p,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);const e=zp.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ga.x=s.normal.x>0?t.max.x:t.min.x,Ga.y=s.normal.y>0?t.max.y:t.min.y,Ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class da extends Ye{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nd extends Ye{constructor(t,e,n=Ss,s,r,o,a=Cn,l=Cn,c,h=ta,f=1){if(h!==ta&&h!==ea)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:f};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class id extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class En extends Be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],p=[],m=[];let v=0;const g=[],d=n/2;let u=0;_(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(p,3)),this.setAttribute("uv",new pe(m,2));function _(){const M=new J,b=new J;let S=0;const R=(e-t)/n;for(let I=0;I<=r;I++){const T=[],w=I/r,F=w*(e-t)+t;for(let z=0;z<=s;z++){const $=z/s,nt=$*l+a,Q=Math.sin(nt),rt=Math.cos(nt);b.x=F*Q,b.y=-w*n+d,b.z=F*rt,f.push(b.x,b.y,b.z),M.set(Q,R,rt).normalize(),p.push(M.x,M.y,M.z),m.push($,1-w),T.push(v++)}g.push(T)}for(let I=0;I<s;I++)for(let T=0;T<r;T++){const w=g[T][I],F=g[T+1][I],z=g[T+1][I+1],$=g[T][I+1];(t>0||T!==0)&&(h.push(w,F,$),S+=3),(e>0||T!==r-1)&&(h.push(F,z,$),S+=3)}c.addGroup(u,S,0),u+=S}function x(M){const b=v,S=new Qt,R=new J;let I=0;const T=M===!0?t:e,w=M===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,d*w,0),p.push(0,w,0),m.push(.5,.5),v++;const F=v;for(let z=0;z<=s;z++){const nt=z/s*l+a,Q=Math.cos(nt),rt=Math.sin(nt);R.x=T*rt,R.y=d*w,R.z=T*Q,f.push(R.x,R.y,R.z),p.push(0,w,0),S.x=Q*.5+.5,S.y=rt*.5*w+.5,m.push(S.x,S.y),v++}for(let z=0;z<s;z++){const $=b+z,nt=F+z;M===!0?h.push(nt,nt+1,$):h.push(nt+1,nt,$),I+=3}c.addGroup(u,I,M===!0?1:2),u+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Oo extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const x=new J,M=new J,b=new J;for(let S=0;S<e.length;S+=3)m(e[S+0],x),m(e[S+1],M),m(e[S+2],b),l(x,M,b,_)}function l(_,x,M,b){const S=b+1,R=[];for(let I=0;I<=S;I++){R[I]=[];const T=_.clone().lerp(M,I/S),w=x.clone().lerp(M,I/S),F=S-I;for(let z=0;z<=F;z++)z===0&&I===S?R[I][z]=T:R[I][z]=T.clone().lerp(w,z/F)}for(let I=0;I<S;I++)for(let T=0;T<2*(S-I)-1;T++){const w=Math.floor(T/2);T%2===0?(p(R[I][w+1]),p(R[I+1][w]),p(R[I][w])):(p(R[I][w+1]),p(R[I+1][w+1]),p(R[I+1][w]))}}function c(_){const x=new J;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(_),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){const _=new J;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];const M=d(_)/2/Math.PI+.5,b=u(_)/Math.PI+.5;o.push(M,1-b)}v(),f()}function f(){for(let _=0;_<o.length;_+=6){const x=o[_+0],M=o[_+2],b=o[_+4],S=Math.max(x,M,b),R=Math.min(x,M,b);S>.9&&R<.1&&(x<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function m(_,x){const M=_*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function v(){const _=new J,x=new J,M=new J,b=new J,S=new Qt,R=new Qt,I=new Qt;for(let T=0,w=0;T<r.length;T+=9,w+=6){_.set(r[T+0],r[T+1],r[T+2]),x.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),S.set(o[w+0],o[w+1]),R.set(o[w+2],o[w+3]),I.set(o[w+4],o[w+5]),b.copy(_).add(x).add(M).divideScalar(3);const F=d(b);g(S,w+0,_,F),g(R,w+2,x,F),g(I,w+4,M,F)}}function g(_,x,M,b){b<0&&_.x===1&&(o[x]=_.x-1),M.x===0&&M.z===0&&(o[x]=b/2/Math.PI+.5)}function d(_){return Math.atan2(_.z,-_.x)}function u(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oo(t.vertices,t.indices,t.radius,t.details)}}class eh extends Oo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new eh(t.radius,t.detail)}}class nh extends Oo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new nh(t.radius,t.detail)}}class ur extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,p=e/l,m=[],v=[],g=[],d=[];for(let u=0;u<h;u++){const _=u*p-o;for(let x=0;x<c;x++){const M=x*f-r;v.push(M,-_,0),g.push(0,0,1),d.push(x/a),d.push(1-u/l)}}for(let u=0;u<l;u++)for(let _=0;_<a;_++){const x=_+c*u,M=_+c*(u+1),b=_+1+c*(u+1),S=_+1+c*u;m.push(x,M,S),m.push(M,b,S)}this.setIndex(m),this.setAttribute("position",new pe(v,3)),this.setAttribute("normal",new pe(g,3)),this.setAttribute("uv",new pe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ur(t.width,t.height,t.widthSegments,t.heightSegments)}}class ih extends Be{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let f=t;const p=(e-t)/s,m=new J,v=new Qt;for(let g=0;g<=s;g++){for(let d=0;d<=n;d++){const u=r+d/n*o;m.x=f*Math.cos(u),m.y=f*Math.sin(u),l.push(m.x,m.y,m.z),c.push(0,0,1),v.x=(m.x/e+1)/2,v.y=(m.y/e+1)/2,h.push(v.x,v.y)}f+=p}for(let g=0;g<s;g++){const d=g*(n+1);for(let u=0;u<n;u++){const _=u+d,x=_,M=_+n+1,b=_+n+2,S=_+1;a.push(x,M,S),a.push(M,b,S)}}this.setIndex(a),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ih(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class zo extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new J,p=new J,m=[],v=[],g=[],d=[];for(let u=0;u<=n;u++){const _=[],x=u/n;let M=0;u===0&&o===0?M=.5/e:u===n&&l===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){const S=b/e;f.x=-t*Math.cos(s+S*r)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(s+S*r)*Math.sin(o+x*a),v.push(f.x,f.y,f.z),p.copy(f).normalize(),g.push(p.x,p.y,p.z),d.push(S+M,1-x),_.push(c++)}h.push(_)}for(let u=0;u<n;u++)for(let _=0;_<e;_++){const x=h[u][_+1],M=h[u][_],b=h[u+1][_],S=h[u+1][_+1];(u!==0||o>0)&&m.push(x,M,S),(u!==n-1||l<Math.PI)&&m.push(M,b,S)}this.setIndex(m),this.setAttribute("position",new pe(v,3)),this.setAttribute("normal",new pe(g,3)),this.setAttribute("uv",new pe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Tc extends gr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vu,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Bp extends gr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hp extends gr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class sd extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Vp extends sd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const xl=new Ee,hf=new J,ff=new J;class Gp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new th,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(hf),ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ff),e.updateMatrixWorld(),xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class rd extends Ju{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Wp extends Gp{constructor(){super(new rd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ad extends sd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Wp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class $p extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function uf(i,t,e,n){const s=Xp(n);switch(e){case zu:return i*t;case Yc:return i*t/s.components*s.byteLength;case jc:return i*t/s.components*s.byteLength;case Hu:return i*t*2/s.components*s.byteLength;case Zc:return i*t*2/s.components*s.byteLength;case Bu:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case Kc:return i*t*4/s.components*s.byteLength;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:case Ql:return Math.max(i,16)*Math.max(t,8)/4;case Zl:case Jl:return Math.max(i,8)*Math.max(t,8)/2;case tc:case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vc:case _c:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mc:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case bc:case Sc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xp(i){switch(i){case ui:case Nu:return{byteLength:1,components:1};case Jr:case ku:case fa:return{byteLength:2,components:1};case Xc:case qc:return{byteLength:2,components:4};case Ss:case $c:case li:return{byteLength:4,components:1};case Fu:case Ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vc);function od(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qp(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((m,v)=>m.start-v.start);let p=0;for(let m=1;m<f.length;m++){const v=f[p],g=f[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++p,f[p]=g)}f.length=p+1;for(let m=0,v=f.length;m<v;m++){const g=f[m];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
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
#endif`,Zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t1=`#ifdef USE_AOMAP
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
#endif`,e1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n1=`#ifdef USE_BATCHING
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
#endif`,i1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o1=`#ifdef USE_IRIDESCENCE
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
#endif`,l1=`#ifdef USE_BUMPMAP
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
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v1=`#define PI 3.141592653589793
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
} // validated`,_1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x1=`vec3 transformedNormal = objectNormal;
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
#endif`,M1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w1="gl_FragColor = linearToOutputTexel( gl_FragColor );",E1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N1=`#ifdef USE_GRADIENTMAP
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
}`,k1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z1=`uniform bool receiveShadow;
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
#endif`,B1=`#ifdef USE_ENVMAP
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
#endif`,H1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$1=`PhysicalMaterial material;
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
#endif`,X1=`struct PhysicalMaterial {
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
}`,q1=`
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
#endif`,Y1=`#if defined( RE_IndirectDiffuse )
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
#endif`,j1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,im=`#if defined( USE_POINTS_UV )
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
#endif`,sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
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
#endif`,hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gm=`#ifdef USE_NORMALMAP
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
#endif`,vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Im=`float getShadowMask() {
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
}`,Dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ym=`uniform sampler2D t2D;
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`#include <common>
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
}`,t2=`#if DEPTH_PACKING == 3200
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
}`,e2=`#define DISTANCE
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
}`,n2=`#define DISTANCE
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
}`,i2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r2=`uniform float scale;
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
}`,a2=`uniform vec3 diffuse;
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
}`,o2=`#include <common>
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
}`,l2=`uniform vec3 diffuse;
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
}`,c2=`#define LAMBERT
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
}`,h2=`#define LAMBERT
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
}`,f2=`#define MATCAP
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
}`,u2=`#define MATCAP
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
}`,d2=`#define NORMAL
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
}`,p2=`#define NORMAL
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
}`,m2=`#define PHONG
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
}`,g2=`#define PHONG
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
}`,v2=`#define STANDARD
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
}`,_2=`#define STANDARD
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
}`,x2=`#define TOON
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
}`,M2=`#define TOON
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
}`,y2=`uniform float size;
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
}`,b2=`uniform vec3 diffuse;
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
}`,S2=`#include <common>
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
}`,w2=`uniform vec3 color;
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
}`,E2=`uniform float rotation;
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
}`,T2=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Yp,alphahash_pars_fragment:jp,alphamap_fragment:Zp,alphamap_pars_fragment:Kp,alphatest_fragment:Jp,alphatest_pars_fragment:Qp,aomap_fragment:t1,aomap_pars_fragment:e1,batching_pars_vertex:n1,batching_vertex:i1,begin_vertex:s1,beginnormal_vertex:r1,bsdfs:a1,iridescence_fragment:o1,bumpmap_pars_fragment:l1,clipping_planes_fragment:c1,clipping_planes_pars_fragment:h1,clipping_planes_pars_vertex:f1,clipping_planes_vertex:u1,color_fragment:d1,color_pars_fragment:p1,color_pars_vertex:m1,color_vertex:g1,common:v1,cube_uv_reflection_fragment:_1,defaultnormal_vertex:x1,displacementmap_pars_vertex:M1,displacementmap_vertex:y1,emissivemap_fragment:b1,emissivemap_pars_fragment:S1,colorspace_fragment:w1,colorspace_pars_fragment:E1,envmap_fragment:T1,envmap_common_pars_fragment:A1,envmap_pars_fragment:R1,envmap_pars_vertex:C1,envmap_physical_pars_fragment:B1,envmap_vertex:P1,fog_vertex:L1,fog_pars_vertex:I1,fog_fragment:D1,fog_pars_fragment:U1,gradientmap_pars_fragment:N1,lightmap_pars_fragment:k1,lights_lambert_fragment:F1,lights_lambert_pars_fragment:O1,lights_pars_begin:z1,lights_toon_fragment:H1,lights_toon_pars_fragment:V1,lights_phong_fragment:G1,lights_phong_pars_fragment:W1,lights_physical_fragment:$1,lights_physical_pars_fragment:X1,lights_fragment_begin:q1,lights_fragment_maps:Y1,lights_fragment_end:j1,logdepthbuf_fragment:Z1,logdepthbuf_pars_fragment:K1,logdepthbuf_pars_vertex:J1,logdepthbuf_vertex:Q1,map_fragment:tm,map_pars_fragment:em,map_particle_fragment:nm,map_particle_pars_fragment:im,metalnessmap_fragment:sm,metalnessmap_pars_fragment:rm,morphinstance_vertex:am,morphcolor_vertex:om,morphnormal_vertex:lm,morphtarget_pars_vertex:cm,morphtarget_vertex:hm,normal_fragment_begin:fm,normal_fragment_maps:um,normal_pars_fragment:dm,normal_pars_vertex:pm,normal_vertex:mm,normalmap_pars_fragment:gm,clearcoat_normal_fragment_begin:vm,clearcoat_normal_fragment_maps:_m,clearcoat_pars_fragment:xm,iridescence_pars_fragment:Mm,opaque_fragment:ym,packing:bm,premultiplied_alpha_fragment:Sm,project_vertex:wm,dithering_fragment:Em,dithering_pars_fragment:Tm,roughnessmap_fragment:Am,roughnessmap_pars_fragment:Rm,shadowmap_pars_fragment:Cm,shadowmap_pars_vertex:Pm,shadowmap_vertex:Lm,shadowmask_pars_fragment:Im,skinbase_vertex:Dm,skinning_pars_vertex:Um,skinning_vertex:Nm,skinnormal_vertex:km,specularmap_fragment:Fm,specularmap_pars_fragment:Om,tonemapping_fragment:zm,tonemapping_pars_fragment:Bm,transmission_fragment:Hm,transmission_pars_fragment:Vm,uv_pars_fragment:Gm,uv_pars_vertex:Wm,uv_vertex:$m,worldpos_vertex:Xm,background_vert:qm,background_frag:Ym,backgroundCube_vert:jm,backgroundCube_frag:Zm,cube_vert:Km,cube_frag:Jm,depth_vert:Qm,depth_frag:t2,distanceRGBA_vert:e2,distanceRGBA_frag:n2,equirect_vert:i2,equirect_frag:s2,linedashed_vert:r2,linedashed_frag:a2,meshbasic_vert:o2,meshbasic_frag:l2,meshlambert_vert:c2,meshlambert_frag:h2,meshmatcap_vert:f2,meshmatcap_frag:u2,meshnormal_vert:d2,meshnormal_frag:p2,meshphong_vert:m2,meshphong_frag:g2,meshphysical_vert:v2,meshphysical_frag:_2,meshtoon_vert:x2,meshtoon_frag:M2,points_vert:y2,points_frag:b2,shadow_vert:S2,shadow_frag:w2,sprite_vert:E2,sprite_frag:T2},At={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},si={basic:{uniforms:fn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:fn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:fn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:fn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:fn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:fn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:fn([At.points,At.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:fn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:fn([At.common,At.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:fn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:fn([At.sprite,At.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:fn([At.common,At.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:fn([At.lights,At.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};si.physical={uniforms:fn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const Wa={r:0,b:0,g:0},as=new Qn,A2=new Ee;function R2(i,t,e,n,s,r,o){const a=new Yt(0);let l=r===!0?0:1,c,h,f=null,p=0,m=null;function v(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function g(x){let M=!1;const b=v(x);b===null?u(a,l):b&&b.isColor&&(u(b,1),M=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(x,M){const b=v(M);b&&(b.isCubeTexture||b.mapping===Fo)?(h===void 0&&(h=new be(new vr(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:fr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),as.copy(M.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(A2.makeRotationFromEuler(as)),h.material.toneMapped=de.getTransfer(b.colorSpace)!==_e,(f!==b||p!==b.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=b,p=b.version,m=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new be(new ur(2,2),new di({name:"BackgroundMaterial",uniforms:fr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=de.getTransfer(b.colorSpace)!==_e,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||p!==b.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=b,p=b.version,m=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function u(x,M){x.getRGB(Wa,Zu(i)),n.buffers.color.setClear(Wa.r,Wa.g,Wa.b,M,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),l=M,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,u(a,l)},render:g,addToRenderList:d,dispose:_}}function C2(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,o=!1;function a(w,F,z,$,nt){let Q=!1;const rt=f($,z,F);r!==rt&&(r=rt,c(r.object)),Q=m(w,$,z,nt),Q&&v(w,$,z,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,M(w,F,z,$),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function f(w,F,z){const $=z.wireframe===!0;let nt=n[w.id];nt===void 0&&(nt={},n[w.id]=nt);let Q=nt[F.id];Q===void 0&&(Q={},nt[F.id]=Q);let rt=Q[$];return rt===void 0&&(rt=p(l()),Q[$]=rt),rt}function p(w){const F=[],z=[],$=[];for(let nt=0;nt<e;nt++)F[nt]=0,z[nt]=0,$[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:z,attributeDivisors:$,object:w,attributes:{},index:null}}function m(w,F,z,$){const nt=r.attributes,Q=F.attributes;let rt=0;const at=z.getAttributes();for(const it in at)if(at[it].location>=0){const ut=nt[it];let wt=Q[it];if(wt===void 0&&(it==="instanceMatrix"&&w.instanceMatrix&&(wt=w.instanceMatrix),it==="instanceColor"&&w.instanceColor&&(wt=w.instanceColor)),ut===void 0||ut.attribute!==wt||wt&&ut.data!==wt.data)return!0;rt++}return r.attributesNum!==rt||r.index!==$}function v(w,F,z,$){const nt={},Q=F.attributes;let rt=0;const at=z.getAttributes();for(const it in at)if(at[it].location>=0){let ut=Q[it];ut===void 0&&(it==="instanceMatrix"&&w.instanceMatrix&&(ut=w.instanceMatrix),it==="instanceColor"&&w.instanceColor&&(ut=w.instanceColor));const wt={};wt.attribute=ut,ut&&ut.data&&(wt.data=ut.data),nt[it]=wt,rt++}r.attributes=nt,r.attributesNum=rt,r.index=$}function g(){const w=r.newAttributes;for(let F=0,z=w.length;F<z;F++)w[F]=0}function d(w){u(w,0)}function u(w,F){const z=r.newAttributes,$=r.enabledAttributes,nt=r.attributeDivisors;z[w]=1,$[w]===0&&(i.enableVertexAttribArray(w),$[w]=1),nt[w]!==F&&(i.vertexAttribDivisor(w,F),nt[w]=F)}function _(){const w=r.newAttributes,F=r.enabledAttributes;for(let z=0,$=F.length;z<$;z++)F[z]!==w[z]&&(i.disableVertexAttribArray(z),F[z]=0)}function x(w,F,z,$,nt,Q,rt){rt===!0?i.vertexAttribIPointer(w,F,z,nt,Q):i.vertexAttribPointer(w,F,z,$,nt,Q)}function M(w,F,z,$){g();const nt=$.attributes,Q=z.getAttributes(),rt=F.defaultAttributeValues;for(const at in Q){const it=Q[at];if(it.location>=0){let gt=nt[at];if(gt===void 0&&(at==="instanceMatrix"&&w.instanceMatrix&&(gt=w.instanceMatrix),at==="instanceColor"&&w.instanceColor&&(gt=w.instanceColor)),gt!==void 0){const ut=gt.normalized,wt=gt.itemSize,kt=t.get(gt);if(kt===void 0)continue;const Xt=kt.buffer,te=kt.type,Ht=kt.bytesPerElement,E=te===i.INT||te===i.UNSIGNED_INT||gt.gpuType===$c;if(gt.isInterleavedBufferAttribute){const C=gt.data,O=C.stride,k=gt.offset;if(C.isInstancedInterleavedBuffer){for(let N=0;N<it.locationSize;N++)u(it.location+N,C.meshPerAttribute);w.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let N=0;N<it.locationSize;N++)d(it.location+N);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let N=0;N<it.locationSize;N++)x(it.location+N,wt/it.locationSize,te,ut,O*Ht,(k+wt/it.locationSize*N)*Ht,E)}else{if(gt.isInstancedBufferAttribute){for(let C=0;C<it.locationSize;C++)u(it.location+C,gt.meshPerAttribute);w.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let C=0;C<it.locationSize;C++)d(it.location+C);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let C=0;C<it.locationSize;C++)x(it.location+C,wt/it.locationSize,te,ut,wt*Ht,wt/it.locationSize*C*Ht,E)}}else if(rt!==void 0){const ut=rt[at];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(it.location,ut);break;case 3:i.vertexAttrib3fv(it.location,ut);break;case 4:i.vertexAttrib4fv(it.location,ut);break;default:i.vertexAttrib1fv(it.location,ut)}}}}_()}function b(){I();for(const w in n){const F=n[w];for(const z in F){const $=F[z];for(const nt in $)h($[nt].object),delete $[nt];delete F[z]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;const F=n[w.id];for(const z in F){const $=F[z];for(const nt in $)h($[nt].object),delete $[nt];delete F[z]}delete n[w.id]}function R(w){for(const F in n){const z=n[F];if(z[w.id]===void 0)continue;const $=z[w.id];for(const nt in $)h($[nt].object),delete $[nt];delete z[w.id]}}function I(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:d,disableUnusedAttributes:_}}function P2(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v];e.update(m,n,1)}function l(c,h,f,p){if(f===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)o(c[v],h[v],p[v]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g]*p[g];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function L2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Vn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const I=R===fa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ui&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==li&&!I)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=v>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:b,maxSamples:S}}function I2(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Si,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const m=f.length!==0||p||n!==0||s;return s=p,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,m){const v=f.clippingPlanes,g=f.clipIntersection,d=f.clipShadows,u=i.get(f);if(!s||v===null||v.length===0||r&&!d)r?h(null):c();else{const _=r?0:n,x=_*4;let M=u.clippingState||null;l.value=M,M=h(v,p,x,m);for(let b=0;b!==x;++b)M[b]=e[b];u.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,m,v){const g=f!==null?f.length:0;let d=null;if(g!==0){if(d=l.value,v!==!0||d===null){const u=m+g*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(d===null||d.length<u)&&(d=new Float32Array(u));for(let x=0,M=m;x!==g;++x,M+=4)o.copy(f[x]).applyMatrix4(_,a),o.normal.toArray(d,M),d[M+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,d}}function D2(i){let t=new WeakMap;function e(o,a){return a===ql?o.mapping=lr:a===Yl&&(o.mapping=cr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ql||a===Yl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Lp(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Js=4,df=[.125,.215,.35,.446,.526,.582],ps=20,Ml=new rd,pf=new Yt;let yl=null,bl=0,Sl=0,wl=!1;const hs=(1+Math.sqrt(5))/2,qs=1/hs,mf=[new J(-hs,qs,0),new J(hs,qs,0),new J(-qs,0,hs),new J(qs,0,hs),new J(0,hs,-qs),new J(0,hs,qs),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],U2=new J;class gf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=U2}=r;yl=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yl,bl,Sl),this._renderer.xr.enabled=wl,t.scissorTest=!1,$a(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===lr||t.mapping===cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yl=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:fa,format:Vn,colorSpace:hr,depthBuffer:!1},s=vf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vf(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N2(r)),this._blurMaterial=k2(r,t,e)}return s}_compileMaterial(t){const e=new be(this._lodPlanes[0],t);this._renderer.compile(e,Ml)}_sceneToCubeUV(t,e,n,s,r){const l=new Fn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,m=f.toneMapping;f.getClearColor(pf),f.toneMapping=ji,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const g=new Kn({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),d=new be(new vr,g);let u=!1;const _=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,u=!0):(g.color.copy(pf),u=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):M===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));const b=this._cubeSize;$a(s,M*b,x>2?b:0,b,b),f.setRenderTarget(s),u&&f.render(d,l),f.render(t,l)}d.geometry.dispose(),d.material.dispose(),f.toneMapping=m,f.autoClear=p,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===lr||t.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_f());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;$a(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ml)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=mf[(s-r-1)%mf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new be(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ps-1),g=r/v,d=isFinite(r)?1+Math.floor(h*g):ps;d>ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${ps}`);const u=[];let _=0;for(let R=0;R<ps;++R){const I=R/g,T=Math.exp(-I*I/2);u.push(T),R===0?_+=T:R<d&&(_+=2*T)}for(let R=0;R<u.length;R++)u[R]=u[R]/_;p.envMap.value=t.texture,p.samples.value=d,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:x}=this;p.dTheta.value=v,p.mipInt.value=x-n;const M=this._sizeLods[s],b=3*M*(s>x-Js?s-x+Js:0),S=4*(this._cubeSize-M);$a(e,b,S,3*M,2*M),l.setRenderTarget(e),l.render(f,Ml)}}function N2(i){const t=[],e=[],n=[];let s=i;const r=i-Js+1+df.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Js?l=df[o-i+Js-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,v=6,g=3,d=2,u=1,_=new Float32Array(g*v*m),x=new Float32Array(d*v*m),M=new Float32Array(u*v*m);for(let S=0;S<m;S++){const R=S%3*2/3-1,I=S>2?0:-1,T=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];_.set(T,g*v*S),x.set(p,d*v*S);const w=[S,S,S,S,S,S];M.set(w,u*v*S)}const b=new Be;b.setAttribute("position",new Le(_,g)),b.setAttribute("uv",new Le(x,d)),b.setAttribute("faceIndex",new Le(M,u)),t.push(b),s>Js&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vf(i,t,e){const n=new ws(i,t,e);return n.texture.mapping=Fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $a(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function k2(i,t,e){const n=new Float32Array(ps),s=new J(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sh(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function _f(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function xf(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function sh(){return`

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
	`}function F2(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ql||l===Yl,h=l===lr||l===cr;if(c||h){let f=t.get(a);const p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new gf(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new gf(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function O2(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&na("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function z2(i,t,e,n){const s={},r=new WeakMap;function o(f){const p=f.target;p.index!==null&&t.remove(p.index);for(const v in p.attributes)t.remove(p.attributes[v]);p.removeEventListener("dispose",o),delete s[p.id];const m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(f){const p=f.attributes;for(const m in p)t.update(p[m],i.ARRAY_BUFFER)}function c(f){const p=[],m=f.index,v=f.attributes.position;let g=0;if(m!==null){const _=m.array;g=m.version;for(let x=0,M=_.length;x<M;x+=3){const b=_[x+0],S=_[x+1],R=_[x+2];p.push(b,S,S,R,R,b)}}else if(v!==void 0){const _=v.array;g=v.version;for(let x=0,M=_.length/3-1;x<M;x+=3){const b=x+0,S=x+1,R=x+2;p.push(b,S,S,R,R,b)}}else return;const d=new(Wu(p)?ju:Yu)(p,1);d.version=g;const u=r.get(f);u&&t.remove(u),r.set(f,d)}function h(f){const p=r.get(f);if(p){const m=f.index;m!==null&&p.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function B2(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,m){i.drawElements(n,m,r,p*o),e.update(m,n,1)}function c(p,m,v){v!==0&&(i.drawElementsInstanced(n,m,r,p*o,v),e.update(m,n,v))}function h(p,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,v);let d=0;for(let u=0;u<v;u++)d+=m[u];e.update(d,n,1)}function f(p,m,v,g){if(v===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<p.length;u++)c(p[u]/o,m[u],g[u]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,g,0,v);let u=0;for(let _=0;_<v;_++)u+=m[_]*g[_];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function H2(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function V2(i,t,e){const n=new WeakMap,s=new ke;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let p=n.get(a);if(p===void 0||p.count!==f){let w=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var m=w;p!==void 0&&p.texture.dispose();const v=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;v===!0&&(M=1),g===!0&&(M=2),d===!0&&(M=3);let b=a.attributes.position.count*M,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const R=new Float32Array(b*S*4*f),I=new $u(R,b,S,f);I.type=li,I.needsUpdate=!0;const T=M*4;for(let F=0;F<f;F++){const z=u[F],$=_[F],nt=x[F],Q=b*S*4*F;for(let rt=0;rt<z.count;rt++){const at=rt*T;v===!0&&(s.fromBufferAttribute(z,rt),R[Q+at+0]=s.x,R[Q+at+1]=s.y,R[Q+at+2]=s.z,R[Q+at+3]=0),g===!0&&(s.fromBufferAttribute($,rt),R[Q+at+4]=s.x,R[Q+at+5]=s.y,R[Q+at+6]=s.z,R[Q+at+7]=0),d===!0&&(s.fromBufferAttribute(nt,rt),R[Q+at+8]=s.x,R[Q+at+9]=s.y,R[Q+at+10]=s.z,R[Q+at+11]=nt.itemSize===4?s.w:1)}}p={count:f,texture:I,size:new Qt(b,S)},n.set(a,p),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let v=0;for(let d=0;d<c.length;d++)v+=c[d];const g=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function G2(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const ld=new Ye,Mf=new nd(1,1),cd=new $u,hd=new pp,fd=new Qu,yf=[],bf=[],Sf=new Float32Array(16),wf=new Float32Array(9),Ef=new Float32Array(4);function _r(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=yf[s];if(r===void 0&&(r=new Float32Array(s),yf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Bo(i,t){let e=bf[t];e===void 0&&(e=new Int32Array(t),bf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function W2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function X2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function q2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function Y2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if($e(e,n))return;Ef.set(n),i.uniformMatrix2fv(this.addr,!1,Ef),Xe(e,n)}}function j2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if($e(e,n))return;wf.set(n),i.uniformMatrix3fv(this.addr,!1,wf),Xe(e,n)}}function Z2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if($e(e,n))return;Sf.set(n),i.uniformMatrix4fv(this.addr,!1,Sf),Xe(e,n)}}function K2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function J2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function Q2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function eg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mf.compareFunction=Gu,r=Mf):r=ld,e.setTexture2D(t||r,s)}function ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hd,s)}function og(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||fd,s)}function lg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cd,s)}function cg(i){switch(i){case 5126:return W2;case 35664:return $2;case 35665:return X2;case 35666:return q2;case 35674:return Y2;case 35675:return j2;case 35676:return Z2;case 5124:case 35670:return K2;case 35667:case 35671:return J2;case 35668:case 35672:return Q2;case 35669:case 35673:return tg;case 5125:return eg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return lg}}function hg(i,t){i.uniform1fv(this.addr,t)}function fg(i,t){const e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function ug(i,t){const e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function dg(i,t){const e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function pg(i,t){const e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mg(i,t){const e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gg(i,t){const e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vg(i,t){i.uniform1iv(this.addr,t)}function _g(i,t){i.uniform2iv(this.addr,t)}function xg(i,t){i.uniform3iv(this.addr,t)}function Mg(i,t){i.uniform4iv(this.addr,t)}function yg(i,t){i.uniform1uiv(this.addr,t)}function bg(i,t){i.uniform2uiv(this.addr,t)}function Sg(i,t){i.uniform3uiv(this.addr,t)}function wg(i,t){i.uniform4uiv(this.addr,t)}function Eg(i,t,e){const n=this.cache,s=t.length,r=Bo(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ld,r[o])}function Tg(i,t,e){const n=this.cache,s=t.length,r=Bo(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||hd,r[o])}function Ag(i,t,e){const n=this.cache,s=t.length,r=Bo(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||fd,r[o])}function Rg(i,t,e){const n=this.cache,s=t.length,r=Bo(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cd,r[o])}function Cg(i){switch(i){case 5126:return hg;case 35664:return fg;case 35665:return ug;case 35666:return dg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return vg;case 35667:case 35671:return _g;case 35668:case 35672:return xg;case 35669:case 35673:return Mg;case 5125:return yg;case 36294:return bg;case 36295:return Sg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Rg}}class Pg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cg(e.type)}}class Lg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cg(e.type)}}class Ig{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const El=/(\w+)(\])?(\[|\.)?/g;function Tf(i,t){i.seq.push(t),i.map[t.id]=t}function Dg(i,t,e){const n=i.name,s=n.length;for(El.lastIndex=0;;){const r=El.exec(n),o=El.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Tf(e,c===void 0?new Pg(a,i,t):new Lg(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Ig(a),Tf(e,f)),e=f}}}class ro{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Dg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Af(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ug=37297;let Ng=0;function kg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Rf=new ne;function Fg(i){de._getMatrix(Rf,de.workingColorSpace,i);const t=`mat3( ${Rf.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Mo:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+kg(i.getShaderSource(t),a)}else return r}function Og(i,t){const e=Fg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zg(i,t){let e;switch(t){case V0:e="Linear";break;case G0:e="Reinhard";break;case W0:e="Cineon";break;case $0:e="ACESFilmic";break;case q0:e="AgX";break;case Y0:e="Neutral";break;case X0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xa=new J;function Bg(){de.getLuminanceCoefficients(Xa);const i=Xa.x.toFixed(4),t=Xa.y.toFixed(4),e=Xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function Vg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Hr(i){return i!==""}function Pf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(i){return i.replace(Wg,Xg)}const $g=new Map;function Xg(i,t){let e=ee[t];if(e===void 0){const n=$g.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ac(e)}const qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(i){return i.replace(qg,Yg)}function Yg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Df(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function jg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===y0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mi&&(t="SHADOWMAP_TYPE_VSM"),t}function Zg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case lr:case cr:t="ENVMAP_TYPE_CUBE";break;case Fo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Kg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===cr&&(t="ENVMAP_MODE_REFRACTION"),t}function Jg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wc:t="ENVMAP_BLENDING_MULTIPLY";break;case B0:t="ENVMAP_BLENDING_MIX";break;case H0:t="ENVMAP_BLENDING_ADD";break}return t}function Qg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function t3(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=jg(e),c=Zg(e),h=Kg(e),f=Jg(e),p=Qg(e),m=Hg(e),v=Vg(r),g=s.createProgram();let d,u,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Hr).join(`
`),d.length>0&&(d+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Hr).join(`
`),u.length>0&&(u+=`
`)):(d=[Df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),u=[Df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ji?"#define TONE_MAPPING":"",e.toneMapping!==ji?ee.tonemapping_pars_fragment:"",e.toneMapping!==ji?zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Og("linearToOutputTexel",e.outputColorSpace),Bg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hr).join(`
`)),o=Ac(o),o=Pf(o,e),o=Lf(o,e),a=Ac(a),a=Pf(a,e),a=Lf(a,e),o=If(o),a=If(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,u=["#define varying in",e.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const x=_+d+o,M=_+u+a,b=Af(s,s.VERTEX_SHADER,x),S=Af(s,s.FRAGMENT_SHADER,M);s.attachShader(g,b),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(F){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(g)||"",$=s.getShaderInfoLog(b)||"",nt=s.getShaderInfoLog(S)||"",Q=z.trim(),rt=$.trim(),at=nt.trim();let it=!0,gt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(it=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,S);else{const ut=Cf(s,b,"vertex"),wt=Cf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+Q+`
`+ut+`
`+wt)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(rt===""||at==="")&&(gt=!1);gt&&(F.diagnostics={runnable:it,programLog:Q,vertexShader:{log:rt,prefix:d},fragmentShader:{log:at,prefix:u}})}s.deleteShader(b),s.deleteShader(S),I=new ro(s,g),T=Gg(s,g)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,Ug)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ng++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}let e3=0;class n3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new i3(t),e.set(t,n)),n}}class i3{constructor(t){this.id=e3++,this.code=t,this.usedTimes=0}}function s3(i,t,e,n,s,r,o){const a=new Xu,l=new n3,c=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures;let m=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return c.add(T),T===0?"uv":`uv${T}`}function d(T,w,F,z,$){const nt=z.fog,Q=$.geometry,rt=T.isMeshStandardMaterial?z.environment:null,at=(T.isMeshStandardMaterial?e:t).get(T.envMap||rt),it=at&&at.mapping===Fo?at.image.height:null,gt=v[T.type];T.precision!==null&&(m=s.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));const ut=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,wt=ut!==void 0?ut.length:0;let kt=0;Q.morphAttributes.position!==void 0&&(kt=1),Q.morphAttributes.normal!==void 0&&(kt=2),Q.morphAttributes.color!==void 0&&(kt=3);let Xt,te,Ht,E;if(gt){const ce=si[gt];Xt=ce.vertexShader,te=ce.fragmentShader}else Xt=T.vertexShader,te=T.fragmentShader,l.update(T),Ht=l.getVertexShaderID(T),E=l.getFragmentShaderID(T);const C=i.getRenderTarget(),O=i.state.buffers.depth.getReversed(),k=$.isInstancedMesh===!0,N=$.isBatchedMesh===!0,H=!!T.map,Y=!!T.matcap,y=!!at,B=!!T.aoMap,X=!!T.lightMap,U=!!T.bumpMap,V=!!T.normalMap,W=!!T.displacementMap,q=!!T.emissiveMap,ot=!!T.metalnessMap,vt=!!T.roughnessMap,Mt=T.anisotropy>0,L=T.clearcoat>0,A=T.dispersion>0,j=T.iridescence>0,st=T.sheen>0,Z=T.transmission>0,K=Mt&&!!T.anisotropyMap,_t=L&&!!T.clearcoatMap,xt=L&&!!T.clearcoatNormalMap,It=L&&!!T.clearcoatRoughnessMap,Ft=j&&!!T.iridescenceMap,yt=j&&!!T.iridescenceThicknessMap,Et=st&&!!T.sheenColorMap,Gt=st&&!!T.sheenRoughnessMap,Dt=!!T.specularMap,Rt=!!T.specularColorMap,Kt=!!T.specularIntensityMap,G=Z&&!!T.transmissionMap,mt=Z&&!!T.thicknessMap,dt=!!T.gradientMap,bt=!!T.alphaMap,pt=T.alphaTest>0,ft=!!T.alphaHash,Ut=!!T.extensions;let jt=ji;T.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(jt=i.toneMapping);const ge={shaderID:gt,shaderType:T.type,shaderName:T.name,vertexShader:Xt,fragmentShader:te,defines:T.defines,customVertexShaderID:Ht,customFragmentShaderID:E,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:N,batchingColor:N&&$._colorsTexture!==null,instancing:k,instancingColor:k&&$.instanceColor!==null,instancingMorph:k&&$.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:C===null?i.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:hr,alphaToCoverage:!!T.alphaToCoverage,map:H,matcap:Y,envMap:y,envMapMode:y&&at.mapping,envMapCubeUVHeight:it,aoMap:B,lightMap:X,bumpMap:U,normalMap:V,displacementMap:p&&W,emissiveMap:q,normalMapObjectSpace:V&&T.normalMapType===J0,normalMapTangentSpace:V&&T.normalMapType===Vu,metalnessMap:ot,roughnessMap:vt,anisotropy:Mt,anisotropyMap:K,clearcoat:L,clearcoatMap:_t,clearcoatNormalMap:xt,clearcoatRoughnessMap:It,dispersion:A,iridescence:j,iridescenceMap:Ft,iridescenceThicknessMap:yt,sheen:st,sheenColorMap:Et,sheenRoughnessMap:Gt,specularMap:Dt,specularColorMap:Rt,specularIntensityMap:Kt,transmission:Z,transmissionMap:G,thicknessMap:mt,gradientMap:dt,opaque:T.transparent===!1&&T.blending===nr&&T.alphaToCoverage===!1,alphaMap:bt,alphaTest:pt,alphaHash:ft,combine:T.combine,mapUv:H&&g(T.map.channel),aoMapUv:B&&g(T.aoMap.channel),lightMapUv:X&&g(T.lightMap.channel),bumpMapUv:U&&g(T.bumpMap.channel),normalMapUv:V&&g(T.normalMap.channel),displacementMapUv:W&&g(T.displacementMap.channel),emissiveMapUv:q&&g(T.emissiveMap.channel),metalnessMapUv:ot&&g(T.metalnessMap.channel),roughnessMapUv:vt&&g(T.roughnessMap.channel),anisotropyMapUv:K&&g(T.anisotropyMap.channel),clearcoatMapUv:_t&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:xt&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&g(T.sheenRoughnessMap.channel),specularMapUv:Dt&&g(T.specularMap.channel),specularColorMapUv:Rt&&g(T.specularColorMap.channel),specularIntensityMapUv:Kt&&g(T.specularIntensityMap.channel),transmissionMapUv:G&&g(T.transmissionMap.channel),thicknessMapUv:mt&&g(T.thicknessMap.channel),alphaMapUv:bt&&g(T.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(V||Mt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!Q.attributes.uv&&(H||bt),fog:!!nt,useFog:T.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:O,skinning:$.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:kt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:jt,decodeVideoTexture:H&&T.map.isVideoTexture===!0&&de.getTransfer(T.map.colorSpace)===_e,decodeVideoTextureEmissive:q&&T.emissiveMap.isVideoTexture===!0&&de.getTransfer(T.emissiveMap.colorSpace)===_e,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Qe,flipSided:T.side===_n,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ut&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&T.extensions.multiDraw===!0||N)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ge.vertexUv1s=c.has(1),ge.vertexUv2s=c.has(2),ge.vertexUv3s=c.has(3),c.clear(),ge}function u(T){const w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(const F in T.defines)w.push(F),w.push(T.defines[F]);return T.isRawShaderMaterial===!1&&(_(w,T),x(w,T),w.push(i.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function _(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function x(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function M(T){const w=v[T.type];let F;if(w){const z=si[w];F=Ku.clone(z.uniforms)}else F=T.uniforms;return F}function b(T,w){let F;for(let z=0,$=h.length;z<$;z++){const nt=h[z];if(nt.cacheKey===w){F=nt,++F.usedTimes;break}}return F===void 0&&(F=new t3(i,w,T,r),h.push(F)),F}function S(T){if(--T.usedTimes===0){const w=h.indexOf(T);h[w]=h[h.length-1],h.pop(),T.destroy()}}function R(T){l.remove(T)}function I(){l.dispose()}return{getParameters:d,getProgramCacheKey:u,getUniforms:M,acquireProgram:b,releaseProgram:S,releaseShaderCache:R,programs:h,dispose:I}}function r3(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function a3(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Uf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nf(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,p,m,v,g,d){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:p,material:m,groupOrder:v,renderOrder:f.renderOrder,z:g,group:d},i[t]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=m,u.groupOrder=v,u.renderOrder=f.renderOrder,u.z=g,u.group=d),t++,u}function a(f,p,m,v,g,d){const u=o(f,p,m,v,g,d);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function l(f,p,m,v,g,d){const u=o(f,p,m,v,g,d);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function c(f,p){e.length>1&&e.sort(f||a3),n.length>1&&n.sort(p||Uf),s.length>1&&s.sort(p||Uf)}function h(){for(let f=t,p=i.length;f<p;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function o3(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Nf,i.set(n,[o])):s>=r.length?(o=new Nf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function l3(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new J,color:new Yt};break;case"SpotLight":e={position:new J,direction:new J,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function c3(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let h3=0;function f3(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function u3(i){const t=new l3,e=c3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new J);const s=new J,r=new Ee,o=new Ee;function a(c){let h=0,f=0,p=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let m=0,v=0,g=0,d=0,u=0,_=0,x=0,M=0,b=0,S=0,R=0;c.sort(f3);for(let T=0,w=c.length;T<w;T++){const F=c[T],z=F.color,$=F.intensity,nt=F.distance,Q=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=z.r*$,f+=z.g*$,p+=z.b*$;else if(F.isLightProbe){for(let rt=0;rt<9;rt++)n.probe[rt].addScaledVector(F.sh.coefficients[rt],$);R++}else if(F.isDirectionalLight){const rt=t.get(F);if(rt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const at=F.shadow,it=e.get(F);it.shadowIntensity=at.intensity,it.shadowBias=at.bias,it.shadowNormalBias=at.normalBias,it.shadowRadius=at.radius,it.shadowMapSize=at.mapSize,n.directionalShadow[m]=it,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=F.shadow.matrix,_++}n.directional[m]=rt,m++}else if(F.isSpotLight){const rt=t.get(F);rt.position.setFromMatrixPosition(F.matrixWorld),rt.color.copy(z).multiplyScalar($),rt.distance=nt,rt.coneCos=Math.cos(F.angle),rt.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),rt.decay=F.decay,n.spot[g]=rt;const at=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,at.updateMatrices(F),F.castShadow&&S++),n.spotLightMatrix[g]=at.matrix,F.castShadow){const it=e.get(F);it.shadowIntensity=at.intensity,it.shadowBias=at.bias,it.shadowNormalBias=at.normalBias,it.shadowRadius=at.radius,it.shadowMapSize=at.mapSize,n.spotShadow[g]=it,n.spotShadowMap[g]=Q,M++}g++}else if(F.isRectAreaLight){const rt=t.get(F);rt.color.copy(z).multiplyScalar($),rt.halfWidth.set(F.width*.5,0,0),rt.halfHeight.set(0,F.height*.5,0),n.rectArea[d]=rt,d++}else if(F.isPointLight){const rt=t.get(F);if(rt.color.copy(F.color).multiplyScalar(F.intensity),rt.distance=F.distance,rt.decay=F.decay,F.castShadow){const at=F.shadow,it=e.get(F);it.shadowIntensity=at.intensity,it.shadowBias=at.bias,it.shadowNormalBias=at.normalBias,it.shadowRadius=at.radius,it.shadowMapSize=at.mapSize,it.shadowCameraNear=at.camera.near,it.shadowCameraFar=at.camera.far,n.pointShadow[v]=it,n.pointShadowMap[v]=Q,n.pointShadowMatrix[v]=F.shadow.matrix,x++}n.point[v]=rt,v++}else if(F.isHemisphereLight){const rt=t.get(F);rt.skyColor.copy(F.color).multiplyScalar($),rt.groundColor.copy(F.groundColor).multiplyScalar($),n.hemi[u]=rt,u++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;const I=n.hash;(I.directionalLength!==m||I.pointLength!==v||I.spotLength!==g||I.rectAreaLength!==d||I.hemiLength!==u||I.numDirectionalShadows!==_||I.numPointShadows!==x||I.numSpotShadows!==M||I.numSpotMaps!==b||I.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=g,n.rectArea.length=d,n.point.length=v,n.hemi.length=u,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=R,I.directionalLength=m,I.pointLength=v,I.spotLength=g,I.rectAreaLength=d,I.hemiLength=u,I.numDirectionalShadows=_,I.numPointShadows=x,I.numSpotShadows=M,I.numSpotMaps=b,I.numLightProbes=R,n.version=h3++)}function l(c,h){let f=0,p=0,m=0,v=0,g=0;const d=h.matrixWorldInverse;for(let u=0,_=c.length;u<_;u++){const x=c[u];if(x.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),f++}else if(x.isSpotLight){const M=n.spot[m];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),m++}else if(x.isRectAreaLight){const M=n.rectArea[v];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(d),o.identity(),r.copy(x.matrixWorld),r.premultiply(d),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(x.isPointLight){const M=n.point[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(d),p++}else if(x.isHemisphereLight){const M=n.hemi[g];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(d),g++}}}return{setup:a,setupView:l,state:n}}function kf(i){const t=new u3(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function d3(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new kf(i),t.set(s,[a])):r>=o.length?(a=new kf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const p3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m3=`uniform sampler2D shadow_pass;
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
}`;function g3(i,t,e){let n=new th;const s=new Qt,r=new Qt,o=new ke,a=new Bp({depthPacking:K0}),l=new Hp,c={},h=e.maxTextureSize,f={[Ji]:_n,[_n]:Ji,[Qe]:Qe},p=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:p3,fragmentShader:m3}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const v=new Be;v.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new be(v,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gc;let u=this.type;this.render=function(S,R,I){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;const T=i.getRenderTarget(),w=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Yi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const $=u!==Mi&&this.type===Mi,nt=u===Mi&&this.type!==Mi;for(let Q=0,rt=S.length;Q<rt;Q++){const at=S[Q],it=at.shadow;if(it===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;s.copy(it.mapSize);const gt=it.getFrameExtents();if(s.multiply(gt),r.copy(it.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/gt.x),s.x=r.x*gt.x,it.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/gt.y),s.y=r.y*gt.y,it.mapSize.y=r.y)),it.map===null||$===!0||nt===!0){const wt=this.type!==Mi?{minFilter:Cn,magFilter:Cn}:{};it.map!==null&&it.map.dispose(),it.map=new ws(s.x,s.y,wt),it.map.texture.name=at.name+".shadowMap",it.camera.updateProjectionMatrix()}i.setRenderTarget(it.map),i.clear();const ut=it.getViewportCount();for(let wt=0;wt<ut;wt++){const kt=it.getViewport(wt);o.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),z.viewport(o),it.updateMatrices(at,wt),n=it.getFrustum(),M(R,I,it.camera,at,this.type)}it.isPointLightShadow!==!0&&this.type===Mi&&_(it,I),it.needsUpdate=!1}u=this.type,d.needsUpdate=!1,i.setRenderTarget(T,w,F)};function _(S,R){const I=t.update(g);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ws(s.x,s.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(R,null,I,p,g,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(R,null,I,m,g,null)}function x(S,R,I,T){let w=null;const F=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)w=F;else if(w=I.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const z=w.uuid,$=R.uuid;let nt=c[z];nt===void 0&&(nt={},c[z]=nt);let Q=nt[$];Q===void 0&&(Q=w.clone(),nt[$]=Q,R.addEventListener("dispose",b)),w=Q}if(w.visible=R.visible,w.wireframe=R.wireframe,T===Mi?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:f[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const z=i.properties.get(w);z.light=I}return w}function M(S,R,I,T,w){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Mi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);const $=t.update(S),nt=S.material;if(Array.isArray(nt)){const Q=$.groups;for(let rt=0,at=Q.length;rt<at;rt++){const it=Q[rt],gt=nt[it.materialIndex];if(gt&&gt.visible){const ut=x(S,gt,T,w);S.onBeforeShadow(i,S,R,I,$,ut,it),i.renderBufferDirect(I,null,$,ut,S,it),S.onAfterShadow(i,S,R,I,$,ut,it)}}}else if(nt.visible){const Q=x(S,nt,T,w);S.onBeforeShadow(i,S,R,I,$,Q,null),i.renderBufferDirect(I,null,$,Q,S,null),S.onAfterShadow(i,S,R,I,$,Q,null)}}const z=S.children;for(let $=0,nt=z.length;$<nt;$++)M(z[$],R,I,T,w)}function b(S){S.target.removeEventListener("dispose",b);for(const I in c){const T=c[I],w=S.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}const v3={[Bl]:Hl,[Vl]:$l,[Gl]:Xl,[or]:Wl,[Hl]:Bl,[$l]:Vl,[Xl]:Gl,[Wl]:or};function _3(i,t){function e(){let G=!1;const mt=new ke;let dt=null;const bt=new ke(0,0,0,0);return{setMask:function(pt){dt!==pt&&!G&&(i.colorMask(pt,pt,pt,pt),dt=pt)},setLocked:function(pt){G=pt},setClear:function(pt,ft,Ut,jt,ge){ge===!0&&(pt*=jt,ft*=jt,Ut*=jt),mt.set(pt,ft,Ut,jt),bt.equals(mt)===!1&&(i.clearColor(pt,ft,Ut,jt),bt.copy(mt))},reset:function(){G=!1,dt=null,bt.set(-1,0,0,0)}}}function n(){let G=!1,mt=!1,dt=null,bt=null,pt=null;return{setReversed:function(ft){if(mt!==ft){const Ut=t.get("EXT_clip_control");ft?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),mt=ft;const jt=pt;pt=null,this.setClear(jt)}},getReversed:function(){return mt},setTest:function(ft){ft?C(i.DEPTH_TEST):O(i.DEPTH_TEST)},setMask:function(ft){dt!==ft&&!G&&(i.depthMask(ft),dt=ft)},setFunc:function(ft){if(mt&&(ft=v3[ft]),bt!==ft){switch(ft){case Bl:i.depthFunc(i.NEVER);break;case Hl:i.depthFunc(i.ALWAYS);break;case Vl:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case Gl:i.depthFunc(i.EQUAL);break;case Wl:i.depthFunc(i.GEQUAL);break;case $l:i.depthFunc(i.GREATER);break;case Xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=ft}},setLocked:function(ft){G=ft},setClear:function(ft){pt!==ft&&(mt&&(ft=1-ft),i.clearDepth(ft),pt=ft)},reset:function(){G=!1,dt=null,bt=null,pt=null,mt=!1}}}function s(){let G=!1,mt=null,dt=null,bt=null,pt=null,ft=null,Ut=null,jt=null,ge=null;return{setTest:function(ce){G||(ce?C(i.STENCIL_TEST):O(i.STENCIL_TEST))},setMask:function(ce){mt!==ce&&!G&&(i.stencilMask(ce),mt=ce)},setFunc:function(ce,xn,ei){(dt!==ce||bt!==xn||pt!==ei)&&(i.stencilFunc(ce,xn,ei),dt=ce,bt=xn,pt=ei)},setOp:function(ce,xn,ei){(ft!==ce||Ut!==xn||jt!==ei)&&(i.stencilOp(ce,xn,ei),ft=ce,Ut=xn,jt=ei)},setLocked:function(ce){G=ce},setClear:function(ce){ge!==ce&&(i.clearStencil(ce),ge=ce)},reset:function(){G=!1,mt=null,dt=null,bt=null,pt=null,ft=null,Ut=null,jt=null,ge=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},f={},p=new WeakMap,m=[],v=null,g=!1,d=null,u=null,_=null,x=null,M=null,b=null,S=null,R=new Yt(0,0,0),I=0,T=!1,w=null,F=null,z=null,$=null,nt=null;const Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let rt=!1,at=0;const it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(it)[1]),rt=at>=1):it.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),rt=at>=2);let gt=null,ut={};const wt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),Xt=new ke().fromArray(wt),te=new ke().fromArray(kt);function Ht(G,mt,dt,bt){const pt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(G,ft),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<dt;Ut++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(mt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return ft}const E={};E[i.TEXTURE_2D]=Ht(i.TEXTURE_2D,i.TEXTURE_2D,1),E[i.TEXTURE_CUBE_MAP]=Ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),E[i.TEXTURE_2D_ARRAY]=Ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),E[i.TEXTURE_3D]=Ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),C(i.DEPTH_TEST),o.setFunc(or),U(!1),V(Nh),C(i.CULL_FACE),B(Yi);function C(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function O(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function k(G,mt){return f[G]!==mt?(i.bindFramebuffer(G,mt),f[G]=mt,G===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=mt),G===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function N(G,mt){let dt=m,bt=!1;if(G){dt=p.get(mt),dt===void 0&&(dt=[],p.set(mt,dt));const pt=G.textures;if(dt.length!==pt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Ut=pt.length;ft<Ut;ft++)dt[ft]=i.COLOR_ATTACHMENT0+ft;dt.length=pt.length,bt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(dt)}function H(G){return v!==G?(i.useProgram(G),v=G,!0):!1}const Y={[ds]:i.FUNC_ADD,[S0]:i.FUNC_SUBTRACT,[w0]:i.FUNC_REVERSE_SUBTRACT};Y[E0]=i.MIN,Y[T0]=i.MAX;const y={[A0]:i.ZERO,[R0]:i.ONE,[C0]:i.SRC_COLOR,[Ol]:i.SRC_ALPHA,[N0]:i.SRC_ALPHA_SATURATE,[D0]:i.DST_COLOR,[L0]:i.DST_ALPHA,[P0]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[U0]:i.ONE_MINUS_DST_COLOR,[I0]:i.ONE_MINUS_DST_ALPHA,[k0]:i.CONSTANT_COLOR,[F0]:i.ONE_MINUS_CONSTANT_COLOR,[O0]:i.CONSTANT_ALPHA,[z0]:i.ONE_MINUS_CONSTANT_ALPHA};function B(G,mt,dt,bt,pt,ft,Ut,jt,ge,ce){if(G===Yi){g===!0&&(O(i.BLEND),g=!1);return}if(g===!1&&(C(i.BLEND),g=!0),G!==b0){if(G!==d||ce!==T){if((u!==ds||M!==ds)&&(i.blendEquation(i.FUNC_ADD),u=ds,M=ds),ce)switch(G){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFunc(i.ONE,i.ONE);break;case kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}_=null,x=null,b=null,S=null,R.set(0,0,0),I=0,d=G,T=ce}return}pt=pt||mt,ft=ft||dt,Ut=Ut||bt,(mt!==u||pt!==M)&&(i.blendEquationSeparate(Y[mt],Y[pt]),u=mt,M=pt),(dt!==_||bt!==x||ft!==b||Ut!==S)&&(i.blendFuncSeparate(y[dt],y[bt],y[ft],y[Ut]),_=dt,x=bt,b=ft,S=Ut),(jt.equals(R)===!1||ge!==I)&&(i.blendColor(jt.r,jt.g,jt.b,ge),R.copy(jt),I=ge),d=G,T=!1}function X(G,mt){G.side===Qe?O(i.CULL_FACE):C(i.CULL_FACE);let dt=G.side===_n;mt&&(dt=!dt),U(dt),G.blending===nr&&G.transparent===!1?B(Yi):B(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const bt=G.stencilWrite;a.setTest(bt),bt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),q(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?C(i.SAMPLE_ALPHA_TO_COVERAGE):O(i.SAMPLE_ALPHA_TO_COVERAGE)}function U(G){w!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),w=G)}function V(G){G!==x0?(C(i.CULL_FACE),G!==F&&(G===Nh?i.cullFace(i.BACK):G===M0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):O(i.CULL_FACE),F=G}function W(G){G!==z&&(rt&&i.lineWidth(G),z=G)}function q(G,mt,dt){G?(C(i.POLYGON_OFFSET_FILL),($!==mt||nt!==dt)&&(i.polygonOffset(mt,dt),$=mt,nt=dt)):O(i.POLYGON_OFFSET_FILL)}function ot(G){G?C(i.SCISSOR_TEST):O(i.SCISSOR_TEST)}function vt(G){G===void 0&&(G=i.TEXTURE0+Q-1),gt!==G&&(i.activeTexture(G),gt=G)}function Mt(G,mt,dt){dt===void 0&&(gt===null?dt=i.TEXTURE0+Q-1:dt=gt);let bt=ut[dt];bt===void 0&&(bt={type:void 0,texture:void 0},ut[dt]=bt),(bt.type!==G||bt.texture!==mt)&&(gt!==dt&&(i.activeTexture(dt),gt=dt),i.bindTexture(G,mt||E[G]),bt.type=G,bt.texture=mt)}function L(){const G=ut[gt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xt(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function It(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ft(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(G){Xt.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Xt.copy(G))}function Gt(G){te.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),te.copy(G))}function Dt(G,mt){let dt=c.get(mt);dt===void 0&&(dt=new WeakMap,c.set(mt,dt));let bt=dt.get(G);bt===void 0&&(bt=i.getUniformBlockIndex(mt,G.name),dt.set(G,bt))}function Rt(G,mt){const bt=c.get(mt).get(G);l.get(mt)!==bt&&(i.uniformBlockBinding(mt,bt,G.__bindingPointIndex),l.set(mt,bt))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},gt=null,ut={},f={},p=new WeakMap,m=[],v=null,g=!1,d=null,u=null,_=null,x=null,M=null,b=null,S=null,R=new Yt(0,0,0),I=0,T=!1,w=null,F=null,z=null,$=null,nt=null,Xt.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:C,disable:O,bindFramebuffer:k,drawBuffers:N,useProgram:H,setBlending:B,setMaterial:X,setFlipSided:U,setCullFace:V,setLineWidth:W,setPolygonOffset:q,setScissorTest:ot,activeTexture:vt,bindTexture:Mt,unbindTexture:L,compressedTexImage2D:A,compressedTexImage3D:j,texImage2D:Ft,texImage3D:yt,updateUBOMapping:Dt,uniformBlockBinding:Rt,texStorage2D:xt,texStorage3D:It,texSubImage2D:st,texSubImage3D:Z,compressedTexSubImage2D:K,compressedTexSubImage3D:_t,scissor:Et,viewport:Gt,reset:Kt}}function x3(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,h=new WeakMap;let f;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,A){return m?new OffscreenCanvas(L,A):bo("canvas")}function g(L,A,j){let st=1;const Z=Mt(L);if((Z.width>j||Z.height>j)&&(st=j/Math.max(Z.width,Z.height)),st<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const K=Math.floor(st*Z.width),_t=Math.floor(st*Z.height);f===void 0&&(f=v(K,_t));const xt=A?v(K,_t):f;return xt.width=K,xt.height=_t,xt.getContext("2d").drawImage(L,0,0,K,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+K+"x"+_t+")."),xt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),L;return L}function d(L){return L.generateMipmaps}function u(L){i.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(L,A,j,st,Z=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let K=A;if(A===i.RED&&(j===i.FLOAT&&(K=i.R32F),j===i.HALF_FLOAT&&(K=i.R16F),j===i.UNSIGNED_BYTE&&(K=i.R8)),A===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(K=i.R8UI),j===i.UNSIGNED_SHORT&&(K=i.R16UI),j===i.UNSIGNED_INT&&(K=i.R32UI),j===i.BYTE&&(K=i.R8I),j===i.SHORT&&(K=i.R16I),j===i.INT&&(K=i.R32I)),A===i.RG&&(j===i.FLOAT&&(K=i.RG32F),j===i.HALF_FLOAT&&(K=i.RG16F),j===i.UNSIGNED_BYTE&&(K=i.RG8)),A===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(K=i.RG8UI),j===i.UNSIGNED_SHORT&&(K=i.RG16UI),j===i.UNSIGNED_INT&&(K=i.RG32UI),j===i.BYTE&&(K=i.RG8I),j===i.SHORT&&(K=i.RG16I),j===i.INT&&(K=i.RG32I)),A===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(K=i.RGB8UI),j===i.UNSIGNED_SHORT&&(K=i.RGB16UI),j===i.UNSIGNED_INT&&(K=i.RGB32UI),j===i.BYTE&&(K=i.RGB8I),j===i.SHORT&&(K=i.RGB16I),j===i.INT&&(K=i.RGB32I)),A===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),j===i.UNSIGNED_INT&&(K=i.RGBA32UI),j===i.BYTE&&(K=i.RGBA8I),j===i.SHORT&&(K=i.RGBA16I),j===i.INT&&(K=i.RGBA32I)),A===i.RGB&&(j===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),A===i.RGBA){const _t=Z?Mo:de.getTransfer(st);j===i.FLOAT&&(K=i.RGBA32F),j===i.HALF_FLOAT&&(K=i.RGBA16F),j===i.UNSIGNED_BYTE&&(K=_t===_e?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(L,A){let j;return L?A===null||A===Ss||A===Qr?j=i.DEPTH24_STENCIL8:A===li?j=i.DEPTH32F_STENCIL8:A===Jr&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ss||A===Qr?j=i.DEPTH_COMPONENT24:A===li?j=i.DEPTH_COMPONENT32F:A===Jr&&(j=i.DEPTH_COMPONENT16),j}function b(L,A){return d(L)===!0||L.isFramebufferTexture&&L.minFilter!==Cn&&L.minFilter!==An?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function S(L){const A=L.target;A.removeEventListener("dispose",S),I(A),A.isVideoTexture&&h.delete(A)}function R(L){const A=L.target;A.removeEventListener("dispose",R),w(A)}function I(L){const A=n.get(L);if(A.__webglInit===void 0)return;const j=L.source,st=p.get(j);if(st){const Z=st[A.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&T(L),Object.keys(st).length===0&&p.delete(j)}n.remove(L)}function T(L){const A=n.get(L);i.deleteTexture(A.__webglTexture);const j=L.source,st=p.get(j);delete st[A.__cacheKey],o.memory.textures--}function w(L){const A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(A.__webglFramebuffer[st]))for(let Z=0;Z<A.__webglFramebuffer[st].length;Z++)i.deleteFramebuffer(A.__webglFramebuffer[st][Z]);else i.deleteFramebuffer(A.__webglFramebuffer[st]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[st])}else{if(Array.isArray(A.__webglFramebuffer))for(let st=0;st<A.__webglFramebuffer.length;st++)i.deleteFramebuffer(A.__webglFramebuffer[st]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let st=0;st<A.__webglColorRenderbuffer.length;st++)A.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[st]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const j=L.textures;for(let st=0,Z=j.length;st<Z;st++){const K=n.get(j[st]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(j[st])}n.remove(L)}let F=0;function z(){F=0}function $(){const L=F;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),F+=1,L}function nt(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function Q(L,A){const j=n.get(L);if(L.isVideoTexture&&ot(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){const st=L.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{E(j,L,A);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+A)}function rt(L,A){const j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){E(j,L,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+A)}function at(L,A){const j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){E(j,L,A);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+A)}function it(L,A){const j=n.get(L);if(L.version>0&&j.__version!==L.version){C(j,L,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+A)}const gt={[xo]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[jl]:i.MIRRORED_REPEAT},ut={[Cn]:i.NEAREST,[j0]:i.NEAREST_MIPMAP_NEAREST,[ya]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[qo]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},wt={[Q0]:i.NEVER,[rp]:i.ALWAYS,[tp]:i.LESS,[Gu]:i.LEQUAL,[ep]:i.EQUAL,[sp]:i.GEQUAL,[np]:i.GREATER,[ip]:i.NOTEQUAL};function kt(L,A){if(A.type===li&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===An||A.magFilter===qo||A.magFilter===ya||A.magFilter===$i||A.minFilter===An||A.minFilter===qo||A.minFilter===ya||A.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,gt[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,gt[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,gt[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ut[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ut[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,wt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Cn||A.minFilter!==ya&&A.minFilter!==$i||A.type===li&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Xt(L,A){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",S));const st=A.source;let Z=p.get(st);Z===void 0&&(Z={},p.set(st,Z));const K=nt(A);if(K!==L.__cacheKey){Z[K]===void 0&&(Z[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),Z[K].usedTimes++;const _t=Z[L.__cacheKey];_t!==void 0&&(Z[L.__cacheKey].usedTimes--,_t.usedTimes===0&&T(A)),L.__cacheKey=K,L.__webglTexture=Z[K].texture}return j}function te(L,A,j){return Math.floor(Math.floor(L/j)/A)}function Ht(L,A,j,st){const K=L.updateRanges;if(K.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,j,st,A.data);else{K.sort((yt,Et)=>yt.start-Et.start);let _t=0;for(let yt=1;yt<K.length;yt++){const Et=K[_t],Gt=K[yt],Dt=Et.start+Et.count,Rt=te(Gt.start,A.width,4),Kt=te(Et.start,A.width,4);Gt.start<=Dt+1&&Rt===Kt&&te(Gt.start+Gt.count-1,A.width,4)===Rt?Et.count=Math.max(Et.count,Gt.start+Gt.count-Et.start):(++_t,K[_t]=Gt)}K.length=_t+1;const xt=i.getParameter(i.UNPACK_ROW_LENGTH),It=i.getParameter(i.UNPACK_SKIP_PIXELS),Ft=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let yt=0,Et=K.length;yt<Et;yt++){const Gt=K[yt],Dt=Math.floor(Gt.start/4),Rt=Math.ceil(Gt.count/4),Kt=Dt%A.width,G=Math.floor(Dt/A.width),mt=Rt,dt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),e.texSubImage2D(i.TEXTURE_2D,0,Kt,G,mt,dt,j,st,A.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,It),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ft)}}function E(L,A,j){let st=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(st=i.TEXTURE_3D);const Z=Xt(L,A),K=A.source;e.bindTexture(st,L.__webglTexture,i.TEXTURE0+j);const _t=n.get(K);if(K.version!==_t.__version||Z===!0){e.activeTexture(i.TEXTURE0+j);const xt=de.getPrimaries(de.workingColorSpace),It=A.colorSpace===Gi?null:de.getPrimaries(A.colorSpace),Ft=A.colorSpace===Gi||xt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let yt=g(A.image,!1,s.maxTextureSize);yt=vt(A,yt);const Et=r.convert(A.format,A.colorSpace),Gt=r.convert(A.type);let Dt=x(A.internalFormat,Et,Gt,A.colorSpace,A.isVideoTexture);kt(st,A);let Rt;const Kt=A.mipmaps,G=A.isVideoTexture!==!0,mt=_t.__version===void 0||Z===!0,dt=K.dataReady,bt=b(A,yt);if(A.isDepthTexture)Dt=M(A.format===ea,A.type),mt&&(G?e.texStorage2D(i.TEXTURE_2D,1,Dt,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,yt.width,yt.height,0,Et,Gt,null));else if(A.isDataTexture)if(Kt.length>0){G&&mt&&e.texStorage2D(i.TEXTURE_2D,bt,Dt,Kt[0].width,Kt[0].height);for(let pt=0,ft=Kt.length;pt<ft;pt++)Rt=Kt[pt],G?dt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Rt.width,Rt.height,Et,Gt,Rt.data):e.texImage2D(i.TEXTURE_2D,pt,Dt,Rt.width,Rt.height,0,Et,Gt,Rt.data);A.generateMipmaps=!1}else G?(mt&&e.texStorage2D(i.TEXTURE_2D,bt,Dt,yt.width,yt.height),dt&&Ht(A,yt,Et,Gt)):e.texImage2D(i.TEXTURE_2D,0,Dt,yt.width,yt.height,0,Et,Gt,yt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){G&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Dt,Kt[0].width,Kt[0].height,yt.depth);for(let pt=0,ft=Kt.length;pt<ft;pt++)if(Rt=Kt[pt],A.format!==Vn)if(Et!==null)if(G){if(dt)if(A.layerUpdates.size>0){const Ut=uf(Rt.width,Rt.height,A.format,A.type);for(const jt of A.layerUpdates){const ge=Rt.data.subarray(jt*Ut/Rt.data.BYTES_PER_ELEMENT,(jt+1)*Ut/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,jt,Rt.width,Rt.height,1,Et,ge)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Rt.width,Rt.height,yt.depth,Et,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,Dt,Rt.width,Rt.height,yt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Rt.width,Rt.height,yt.depth,Et,Gt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,Dt,Rt.width,Rt.height,yt.depth,0,Et,Gt,Rt.data)}else{G&&mt&&e.texStorage2D(i.TEXTURE_2D,bt,Dt,Kt[0].width,Kt[0].height);for(let pt=0,ft=Kt.length;pt<ft;pt++)Rt=Kt[pt],A.format!==Vn?Et!==null?G?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Rt.width,Rt.height,Et,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,Dt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?dt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Rt.width,Rt.height,Et,Gt,Rt.data):e.texImage2D(i.TEXTURE_2D,pt,Dt,Rt.width,Rt.height,0,Et,Gt,Rt.data)}else if(A.isDataArrayTexture)if(G){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Dt,yt.width,yt.height,yt.depth),dt)if(A.layerUpdates.size>0){const pt=uf(yt.width,yt.height,A.format,A.type);for(const ft of A.layerUpdates){const Ut=yt.data.subarray(ft*pt/yt.data.BYTES_PER_ELEMENT,(ft+1)*pt/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,yt.width,yt.height,1,Et,Gt,Ut)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Et,Gt,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,yt.width,yt.height,yt.depth,0,Et,Gt,yt.data);else if(A.isData3DTexture)G?(mt&&e.texStorage3D(i.TEXTURE_3D,bt,Dt,yt.width,yt.height,yt.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Et,Gt,yt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,yt.width,yt.height,yt.depth,0,Et,Gt,yt.data);else if(A.isFramebufferTexture){if(mt)if(G)e.texStorage2D(i.TEXTURE_2D,bt,Dt,yt.width,yt.height);else{let pt=yt.width,ft=yt.height;for(let Ut=0;Ut<bt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,Dt,pt,ft,0,Et,Gt,null),pt>>=1,ft>>=1}}else if(Kt.length>0){if(G&&mt){const pt=Mt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,bt,Dt,pt.width,pt.height)}for(let pt=0,ft=Kt.length;pt<ft;pt++)Rt=Kt[pt],G?dt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Et,Gt,Rt):e.texImage2D(i.TEXTURE_2D,pt,Dt,Et,Gt,Rt);A.generateMipmaps=!1}else if(G){if(mt){const pt=Mt(yt);e.texStorage2D(i.TEXTURE_2D,bt,Dt,pt.width,pt.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Gt,yt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,Et,Gt,yt);d(A)&&u(st),_t.__version=K.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function C(L,A,j){if(A.image.length!==6)return;const st=Xt(L,A),Z=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+j);const K=n.get(Z);if(Z.version!==K.__version||st===!0){e.activeTexture(i.TEXTURE0+j);const _t=de.getPrimaries(de.workingColorSpace),xt=A.colorSpace===Gi?null:de.getPrimaries(A.colorSpace),It=A.colorSpace===Gi||_t===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const Ft=A.isCompressedTexture||A.image[0].isCompressedTexture,yt=A.image[0]&&A.image[0].isDataTexture,Et=[];for(let ft=0;ft<6;ft++)!Ft&&!yt?Et[ft]=g(A.image[ft],!0,s.maxCubemapSize):Et[ft]=yt?A.image[ft].image:A.image[ft],Et[ft]=vt(A,Et[ft]);const Gt=Et[0],Dt=r.convert(A.format,A.colorSpace),Rt=r.convert(A.type),Kt=x(A.internalFormat,Dt,Rt,A.colorSpace),G=A.isVideoTexture!==!0,mt=K.__version===void 0||st===!0,dt=Z.dataReady;let bt=b(A,Gt);kt(i.TEXTURE_CUBE_MAP,A);let pt;if(Ft){G&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Kt,Gt.width,Gt.height);for(let ft=0;ft<6;ft++){pt=Et[ft].mipmaps;for(let Ut=0;Ut<pt.length;Ut++){const jt=pt[Ut];A.format!==Vn?Dt!==null?G?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ut,0,0,jt.width,jt.height,Dt,jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ut,Kt,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ut,0,0,jt.width,jt.height,Dt,Rt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ut,Kt,jt.width,jt.height,0,Dt,Rt,jt.data)}}}else{if(pt=A.mipmaps,G&&mt){pt.length>0&&bt++;const ft=Mt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Kt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(yt){G?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Et[ft].width,Et[ft].height,Dt,Rt,Et[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Kt,Et[ft].width,Et[ft].height,0,Dt,Rt,Et[ft].data);for(let Ut=0;Ut<pt.length;Ut++){const ge=pt[Ut].image[ft].image;G?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ut+1,0,0,ge.width,ge.height,Dt,Rt,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ut+1,Kt,ge.width,ge.height,0,Dt,Rt,ge.data)}}else{G?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Dt,Rt,Et[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Kt,Dt,Rt,Et[ft]);for(let Ut=0;Ut<pt.length;Ut++){const jt=pt[Ut];G?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ut+1,0,0,Dt,Rt,jt.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ut+1,Kt,Dt,Rt,jt.image[ft])}}}d(A)&&u(i.TEXTURE_CUBE_MAP),K.__version=Z.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function O(L,A,j,st,Z,K){const _t=r.convert(j.format,j.colorSpace),xt=r.convert(j.type),It=x(j.internalFormat,_t,xt,j.colorSpace),Ft=n.get(A),yt=n.get(j);if(yt.__renderTarget=A,!Ft.__hasExternalTextures){const Et=Math.max(1,A.width>>K),Gt=Math.max(1,A.height>>K);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,K,It,Et,Gt,A.depth,0,_t,xt,null):e.texImage2D(Z,K,It,Et,Gt,0,_t,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),q(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Z,yt.__webglTexture,0,W(A)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,Z,yt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function k(L,A,j){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){const st=A.depthTexture,Z=st&&st.isDepthTexture?st.type:null,K=M(A.stencilBuffer,Z),_t=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=W(A);q(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,K,A.width,A.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,K,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,K,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,L)}else{const st=A.textures;for(let Z=0;Z<st.length;Z++){const K=st[Z],_t=r.convert(K.format,K.colorSpace),xt=r.convert(K.type),It=x(K.internalFormat,_t,xt,K.colorSpace),Ft=W(A);j&&q(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,It,A.width,A.height):q(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,It,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,It,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function N(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(A.depthTexture);st.__renderTarget=A,(!st.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Q(A.depthTexture,0);const Z=st.__webglTexture,K=W(A);if(A.depthTexture.format===ta)q(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(A.depthTexture.format===ea)q(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function H(L){const A=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const st=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),st){const Z=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,st.removeEventListener("dispose",Z)};st.addEventListener("dispose",Z),A.__depthDisposeCallback=Z}A.__boundDepthTexture=st}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");const st=L.texture.mipmaps;st&&st.length>0?N(A.__webglFramebuffer[0],L):N(A.__webglFramebuffer,L)}else if(j){A.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[st]),A.__webglDepthbuffer[st]===void 0)A.__webglDepthbuffer[st]=i.createRenderbuffer(),k(A.__webglDepthbuffer[st],L,!1);else{const Z=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,K)}}else{const st=L.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),k(A.__webglDepthbuffer,L,!1);else{const Z=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,K)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(L,A,j){const st=n.get(L);A!==void 0&&O(st.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&H(L)}function y(L){const A=L.texture,j=n.get(L),st=n.get(A);L.addEventListener("dispose",R);const Z=L.textures,K=L.isWebGLCubeRenderTarget===!0,_t=Z.length>1;if(_t||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=A.version,o.memory.textures++),K){j.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer[xt]=[];for(let It=0;It<A.mipmaps.length;It++)j.__webglFramebuffer[xt][It]=i.createFramebuffer()}else j.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer=[];for(let xt=0;xt<A.mipmaps.length;xt++)j.__webglFramebuffer[xt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(_t)for(let xt=0,It=Z.length;xt<It;xt++){const Ft=n.get(Z[xt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&q(L)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let xt=0;xt<Z.length;xt++){const It=Z[xt];j.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[xt]);const Ft=r.convert(It.format,It.colorSpace),yt=r.convert(It.type),Et=x(It.internalFormat,Ft,yt,It.colorSpace,L.isXRRenderTarget===!0),Gt=W(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Et,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,j.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),k(j.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),kt(i.TEXTURE_CUBE_MAP,A);for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0)for(let It=0;It<A.mipmaps.length;It++)O(j.__webglFramebuffer[xt][It],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It);else O(j.__webglFramebuffer[xt],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);d(A)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let xt=0,It=Z.length;xt<It;xt++){const Ft=Z[xt],yt=n.get(Ft);let Et=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Et=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,yt.__webglTexture),kt(Et,Ft),O(j.__webglFramebuffer,L,Ft,i.COLOR_ATTACHMENT0+xt,Et,0),d(Ft)&&u(Et)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(xt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,st.__webglTexture),kt(xt,A),A.mipmaps&&A.mipmaps.length>0)for(let It=0;It<A.mipmaps.length;It++)O(j.__webglFramebuffer[It],L,A,i.COLOR_ATTACHMENT0,xt,It);else O(j.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,xt,0);d(A)&&u(xt),e.unbindTexture()}L.depthBuffer&&H(L)}function B(L){const A=L.textures;for(let j=0,st=A.length;j<st;j++){const Z=A[j];if(d(Z)){const K=_(L),_t=n.get(Z).__webglTexture;e.bindTexture(K,_t),u(K),e.unbindTexture()}}}const X=[],U=[];function V(L){if(L.samples>0){if(q(L)===!1){const A=L.textures,j=L.width,st=L.height;let Z=i.COLOR_BUFFER_BIT;const K=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(L),xt=A.length>1;if(xt)for(let Ft=0;Ft<A.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer);const It=L.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Ft=0;Ft<A.length;Ft++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Ft]);const yt=n.get(A[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,j,st,0,0,j,st,Z,i.NEAREST),l===!0&&(X.length=0,U.length=0,X.push(i.COLOR_ATTACHMENT0+Ft),L.depthBuffer&&L.resolveDepthBuffer===!1&&(X.push(K),U.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,X))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Ft=0;Ft<A.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Ft]);const yt=n.get(A[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function W(L){return Math.min(s.maxSamples,L.samples)}function q(L){const A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ot(L){const A=o.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function vt(L,A){const j=L.colorSpace,st=L.format,Z=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==hr&&j!==Gi&&(de.getTransfer(j)===_e?(st!==Vn||Z!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),A}function Mt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=z,this.setTexture2D=Q,this.setTexture2DArray=rt,this.setTexture3D=at,this.setTextureCube=it,this.rebindTextures=Y,this.setupRenderTarget=y,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=V,this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=O,this.useMultisampledRTT=q}function M3(i,t){function e(n,s=Gi){let r;const o=de.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===Xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nu)return i.BYTE;if(n===ku)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===$c)return i.INT;if(n===Ss)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===fa)return i.HALF_FLOAT;if(n===zu)return i.ALPHA;if(n===Bu)return i.RGB;if(n===Vn)return i.RGBA;if(n===ta)return i.DEPTH_COMPONENT;if(n===ea)return i.DEPTH_STENCIL;if(n===Yc)return i.RED;if(n===jc)return i.RED_INTEGER;if(n===Hu)return i.RG;if(n===Zc)return i.RG_INTEGER;if(n===Kc)return i.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zl||n===Kl||n===Jl||n===Ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tc||n===ec||n===nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tc||n===ec)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===fc||n===uc||n===dc||n===pc||n===mc||n===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ic)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===_c||n===xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vc)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===yc||n===bc||n===Sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const y3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b3=`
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

}`;class S3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new id(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new di({vertexShader:y3,fragmentShader:b3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new ur(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class w3 extends mr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,m=null,v=null;const g=typeof XRWebGLBinding<"u",d=new S3,u={},_=e.getContextAttributes();let x=null,M=null;const b=[],S=[],R=new Qt;let I=null;const T=new Fn;T.viewport=new ke;const w=new Fn;w.viewport=new ke;const F=[T,w],z=new $p;let $=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let C=b[E];return C===void 0&&(C=new gl,b[E]=C),C.getTargetRaySpace()},this.getControllerGrip=function(E){let C=b[E];return C===void 0&&(C=new gl,b[E]=C),C.getGripSpace()},this.getHand=function(E){let C=b[E];return C===void 0&&(C=new gl,b[E]=C),C.getHandSpace()};function Q(E){const C=S.indexOf(E.inputSource);if(C===-1)return;const O=b[C];O!==void 0&&(O.update(E.inputSource,E.frame,c||o),O.dispatchEvent({type:E.type,data:E.inputSource}))}function rt(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",rt),s.removeEventListener("inputsourceschange",at);for(let E=0;E<b.length;E++){const C=S[E];C!==null&&(S[E]=null,b[E].disconnect(C))}$=null,nt=null,d.reset();for(const E in u)delete u[E];t.setRenderTarget(x),m=null,p=null,f=null,s=null,M=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){a=E,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(E){c=E},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(E){if(s=E,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",rt),s.addEventListener("inputsourceschange",at),_.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(R),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let O=null,k=null,N=null;_.depth&&(N=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=_.stencil?ea:ta,k=_.stencil?Qr:Ss);const H={colorFormat:e.RGBA8,depthFormat:N,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(H),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new ws(p.textureWidth,p.textureHeight,{format:Vn,type:ui,depthTexture:new nd(p.textureWidth,p.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const O={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new ws(m.framebufferWidth,m.framebufferHeight,{format:Vn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function at(E){for(let C=0;C<E.removed.length;C++){const O=E.removed[C],k=S.indexOf(O);k>=0&&(S[k]=null,b[k].disconnect(O))}for(let C=0;C<E.added.length;C++){const O=E.added[C];let k=S.indexOf(O);if(k===-1){for(let H=0;H<b.length;H++)if(H>=S.length){S.push(O),k=H;break}else if(S[H]===null){S[H]=O,k=H;break}if(k===-1)break}const N=b[k];N&&N.connect(O)}}const it=new J,gt=new J;function ut(E,C,O){it.setFromMatrixPosition(C.matrixWorld),gt.setFromMatrixPosition(O.matrixWorld);const k=it.distanceTo(gt),N=C.projectionMatrix.elements,H=O.projectionMatrix.elements,Y=N[14]/(N[10]-1),y=N[14]/(N[10]+1),B=(N[9]+1)/N[5],X=(N[9]-1)/N[5],U=(N[8]-1)/N[0],V=(H[8]+1)/H[0],W=Y*U,q=Y*V,ot=k/(-U+V),vt=ot*-U;if(C.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(vt),E.translateZ(ot),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),N[10]===-1)E.projectionMatrix.copy(C.projectionMatrix),E.projectionMatrixInverse.copy(C.projectionMatrixInverse);else{const Mt=Y+ot,L=y+ot,A=W-vt,j=q+(k-vt),st=B*y/L*Mt,Z=X*y/L*Mt;E.projectionMatrix.makePerspective(A,j,st,Z,Mt,L),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}}function wt(E,C){C===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(C.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(s===null)return;let C=E.near,O=E.far;d.texture!==null&&(d.depthNear>0&&(C=d.depthNear),d.depthFar>0&&(O=d.depthFar)),z.near=w.near=T.near=C,z.far=w.far=T.far=O,($!==z.near||nt!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),$=z.near,nt=z.far),z.layers.mask=E.layers.mask|6,T.layers.mask=z.layers.mask&3,w.layers.mask=z.layers.mask&5;const k=E.parent,N=z.cameras;wt(z,k);for(let H=0;H<N.length;H++)wt(N[H],k);N.length===2?ut(z,T,w):z.projectionMatrix.copy(T.projectionMatrix),kt(E,z,k)};function kt(E,C,O){O===null?E.matrix.copy(C.matrixWorld):(E.matrix.copy(O.matrixWorld),E.matrix.invert(),E.matrix.multiply(C.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(C.projectionMatrix),E.projectionMatrixInverse.copy(C.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=Ec*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(E){l=E,p!==null&&(p.fixedFoveation=E),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=E)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(z)},this.getCameraTexture=function(E){return u[E]};let Xt=null;function te(E,C){if(h=C.getViewerPose(c||o),v=C,h!==null){const O=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let k=!1;O.length!==z.cameras.length&&(z.cameras.length=0,k=!0);for(let y=0;y<O.length;y++){const B=O[y];let X=null;if(m!==null)X=m.getViewport(B);else{const V=f.getViewSubImage(p,B);X=V.viewport,y===0&&(t.setRenderTargetTextures(M,V.colorTexture,V.depthStencilTexture),t.setRenderTarget(M))}let U=F[y];U===void 0&&(U=new Fn,U.layers.enable(y),U.viewport=new ke,F[y]=U),U.matrix.fromArray(B.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(B.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(X.x,X.y,X.width,X.height),y===0&&(z.matrix.copy(U.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),k===!0&&z.cameras.push(U)}const N=s.enabledFeatures;if(N&&N.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();const y=f.getDepthInformation(O[0]);y&&y.isValid&&y.texture&&d.init(y,s.renderState)}if(N&&N.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let y=0;y<O.length;y++){const B=O[y].camera;if(B){let X=u[B];X||(X=new id,u[B]=X);const U=f.getCameraImage(B);X.sourceTexture=U}}}}for(let O=0;O<b.length;O++){const k=S[O],N=b[O];k!==null&&N!==void 0&&N.update(k,C,c||o)}Xt&&Xt(E,C),C.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:C}),v=null}const Ht=new od;Ht.setAnimationLoop(te),this.setAnimationLoop=function(E){Xt=E},this.dispose=function(){}}}const os=new Qn,E3=new Ee;function T3(i,t){function e(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function n(d,u){u.color.getRGB(d.fogColor.value,Zu(i)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function s(d,u,_,x,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(d,u):u.isMeshToonMaterial?(r(d,u),f(d,u)):u.isMeshPhongMaterial?(r(d,u),h(d,u)):u.isMeshStandardMaterial?(r(d,u),p(d,u),u.isMeshPhysicalMaterial&&m(d,u,M)):u.isMeshMatcapMaterial?(r(d,u),v(d,u)):u.isMeshDepthMaterial?r(d,u):u.isMeshDistanceMaterial?(r(d,u),g(d,u)):u.isMeshNormalMaterial?r(d,u):u.isLineBasicMaterial?(o(d,u),u.isLineDashedMaterial&&a(d,u)):u.isPointsMaterial?l(d,u,_,x):u.isSpriteMaterial?c(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,e(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===_n&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,e(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===_n&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,e(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,e(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);const _=t.get(u),x=_.envMap,M=_.envMapRotation;x&&(d.envMap.value=x,os.copy(M),os.x*=-1,os.y*=-1,os.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),d.envMapRotation.value.setFromMatrix4(E3.makeRotationFromEuler(os)),d.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap&&(d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,d.lightMapTransform)),u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,d.aoMapTransform))}function o(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform))}function a(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function l(d,u,_,x){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*_,d.scale.value=x*.5,u.map&&(d.map.value=u.map,e(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function c(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function h(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function f(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function p(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,d.roughnessMapTransform)),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function m(d,u,_){d.ior.value=u.ior,u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===_n&&d.clearcoatNormalScale.value.negate())),u.dispersion>0&&(d.dispersion.value=u.dispersion),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,u){u.matcap&&(d.matcap.value=u.matcap)}function g(d,u){const _=t.get(u).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A3(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){const M=x.program;n.uniformBlockBinding(_,M)}function c(_,x){let M=s[_.id];M===void 0&&(v(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",d));const b=x.program;n.updateUBOMapping(_,b);const S=t.render.frame;r[_.id]!==S&&(p(_),r[_.id]=S)}function h(_){const x=f();_.__bindingPointIndex=x;const M=i.createBuffer(),b=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,M),M}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){const x=s[_.id],M=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,R=M.length;S<R;S++){const I=Array.isArray(M[S])?M[S]:[M[S]];for(let T=0,w=I.length;T<w;T++){const F=I[T];if(m(F,S,T,b)===!0){const z=F.__offset,$=Array.isArray(F.value)?F.value:[F.value];let nt=0;for(let Q=0;Q<$.length;Q++){const rt=$[Q],at=g(rt);typeof rt=="number"||typeof rt=="boolean"?(F.__data[0]=rt,i.bufferSubData(i.UNIFORM_BUFFER,z+nt,F.__data)):rt.isMatrix3?(F.__data[0]=rt.elements[0],F.__data[1]=rt.elements[1],F.__data[2]=rt.elements[2],F.__data[3]=0,F.__data[4]=rt.elements[3],F.__data[5]=rt.elements[4],F.__data[6]=rt.elements[5],F.__data[7]=0,F.__data[8]=rt.elements[6],F.__data[9]=rt.elements[7],F.__data[10]=rt.elements[8],F.__data[11]=0):(rt.toArray(F.__data,nt),nt+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(_,x,M,b){const S=_.value,R=x+"_"+M;if(b[R]===void 0)return typeof S=="number"||typeof S=="boolean"?b[R]=S:b[R]=S.clone(),!0;{const I=b[R];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return b[R]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function v(_){const x=_.uniforms;let M=0;const b=16;for(let R=0,I=x.length;R<I;R++){const T=Array.isArray(x[R])?x[R]:[x[R]];for(let w=0,F=T.length;w<F;w++){const z=T[w],$=Array.isArray(z.value)?z.value:[z.value];for(let nt=0,Q=$.length;nt<Q;nt++){const rt=$[nt],at=g(rt),it=M%b,gt=it%at.boundary,ut=it+gt;M+=gt,ut!==0&&b-ut<at.storage&&(M+=b-ut),z.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=at.storage}}}const S=M%b;return S>0&&(M+=b-S),_.__size=M,_.__cache={},this}function g(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function d(_){const x=_.target;x.removeEventListener("dispose",d);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function u(){for(const _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}class R3{constructor(t={}){const{canvas:e=op(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const v=new Uint32Array(4),g=new Int32Array(4);let d=null,u=null;const _=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let b=!1;this._outputColorSpace=rn;let S=0,R=0,I=null,T=-1,w=null;const F=new ke,z=new ke;let $=null;const nt=new Yt(0);let Q=0,rt=e.width,at=e.height,it=1,gt=null,ut=null;const wt=new ke(0,0,rt,at),kt=new ke(0,0,rt,at);let Xt=!1;const te=new th;let Ht=!1,E=!1;const C=new Ee,O=new J,k=new ke,N={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let H=!1;function Y(){return I===null?it:1}let y=n;function B(D,tt){return e.getContext(D,tt)}try{const D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vc}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),y===null){const tt="webgl2";if(y=B(tt,D),y===null)throw B(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let X,U,V,W,q,ot,vt,Mt,L,A,j,st,Z,K,_t,xt,It,Ft,yt,Et,Gt,Dt,Rt,Kt;function G(){X=new O2(y),X.init(),Dt=new M3(y,X),U=new L2(y,X,t,Dt),V=new _3(y,X),U.reversedDepthBuffer&&p&&V.buffers.depth.setReversed(!0),W=new H2(y),q=new r3,ot=new x3(y,X,V,q,U,Dt,W),vt=new D2(M),Mt=new F2(M),L=new qp(y),Rt=new C2(y,L),A=new z2(y,L,W,Rt),j=new G2(y,A,L,W),yt=new V2(y,U,ot),xt=new I2(q),st=new s3(M,vt,Mt,X,U,Rt,xt),Z=new T3(M,q),K=new o3,_t=new d3(X),Ft=new R2(M,vt,Mt,V,j,m,l),It=new g3(M,j,U),Kt=new A3(y,W,U,V),Et=new P2(y,X,W),Gt=new B2(y,X,W),W.programs=st.programs,M.capabilities=U,M.extensions=X,M.properties=q,M.renderLists=K,M.shadowMap=It,M.state=V,M.info=W}G();const mt=new w3(M,y);this.xr=mt,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){const D=X.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=X.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(D){D!==void 0&&(it=D,this.setSize(rt,at,!1))},this.getSize=function(D){return D.set(rt,at)},this.setSize=function(D,tt,lt=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}rt=D,at=tt,e.width=Math.floor(D*it),e.height=Math.floor(tt*it),lt===!0&&(e.style.width=D+"px",e.style.height=tt+"px"),this.setViewport(0,0,D,tt)},this.getDrawingBufferSize=function(D){return D.set(rt*it,at*it).floor()},this.setDrawingBufferSize=function(D,tt,lt){rt=D,at=tt,it=lt,e.width=Math.floor(D*lt),e.height=Math.floor(tt*lt),this.setViewport(0,0,D,tt)},this.getCurrentViewport=function(D){return D.copy(F)},this.getViewport=function(D){return D.copy(wt)},this.setViewport=function(D,tt,lt,ct){D.isVector4?wt.set(D.x,D.y,D.z,D.w):wt.set(D,tt,lt,ct),V.viewport(F.copy(wt).multiplyScalar(it).round())},this.getScissor=function(D){return D.copy(kt)},this.setScissor=function(D,tt,lt,ct){D.isVector4?kt.set(D.x,D.y,D.z,D.w):kt.set(D,tt,lt,ct),V.scissor(z.copy(kt).multiplyScalar(it).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(D){V.setScissorTest(Xt=D)},this.setOpaqueSort=function(D){gt=D},this.setTransparentSort=function(D){ut=D},this.getClearColor=function(D){return D.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(D=!0,tt=!0,lt=!0){let ct=0;if(D){let et=!1;if(I!==null){const St=I.texture.format;et=St===Kc||St===Zc||St===jc}if(et){const St=I.texture.type,Ct=St===ui||St===Ss||St===Jr||St===Qr||St===Xc||St===qc,Bt=Ft.getClearColor(),Ot=Ft.getClearAlpha(),qt=Bt.r,Zt=Bt.g,Wt=Bt.b;Ct?(v[0]=qt,v[1]=Zt,v[2]=Wt,v[3]=Ot,y.clearBufferuiv(y.COLOR,0,v)):(g[0]=qt,g[1]=Zt,g[2]=Wt,g[3]=Ot,y.clearBufferiv(y.COLOR,0,g))}else ct|=y.COLOR_BUFFER_BIT}tt&&(ct|=y.DEPTH_BUFFER_BIT),lt&&(ct|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Ft.dispose(),K.dispose(),_t.dispose(),q.dispose(),vt.dispose(),Mt.dispose(),j.dispose(),Rt.dispose(),Kt.dispose(),st.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",ei),mt.removeEventListener("sessionend",Sh),ts.stop()};function dt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const D=W.autoReset,tt=It.enabled,lt=It.autoUpdate,ct=It.needsUpdate,et=It.type;G(),W.autoReset=D,It.enabled=tt,It.autoUpdate=lt,It.needsUpdate=ct,It.type=et}function pt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ft(D){const tt=D.target;tt.removeEventListener("dispose",ft),Ut(tt)}function Ut(D){jt(D),q.remove(D)}function jt(D){const tt=q.get(D).programs;tt!==void 0&&(tt.forEach(function(lt){st.releaseProgram(lt)}),D.isShaderMaterial&&st.releaseShaderCache(D))}this.renderBufferDirect=function(D,tt,lt,ct,et,St){tt===null&&(tt=N);const Ct=et.isMesh&&et.matrixWorld.determinant()<0,Bt=Bd(D,tt,lt,ct,et);V.setMaterial(ct,Ct);let Ot=lt.index,qt=1;if(ct.wireframe===!0){if(Ot=A.getWireframeAttribute(lt),Ot===void 0)return;qt=2}const Zt=lt.drawRange,Wt=lt.attributes.position;let re=Zt.start*qt,ve=(Zt.start+Zt.count)*qt;St!==null&&(re=Math.max(re,St.start*qt),ve=Math.min(ve,(St.start+St.count)*qt)),Ot!==null?(re=Math.max(re,0),ve=Math.min(ve,Ot.count)):Wt!=null&&(re=Math.max(re,0),ve=Math.min(ve,Wt.count));const Ne=ve-re;if(Ne<0||Ne===1/0)return;Rt.setup(et,ct,Bt,lt,Ot);let Te,Me=Et;if(Ot!==null&&(Te=L.get(Ot),Me=Gt,Me.setIndex(Te)),et.isMesh)ct.wireframe===!0?(V.setLineWidth(ct.wireframeLinewidth*Y()),Me.setMode(y.LINES)):Me.setMode(y.TRIANGLES);else if(et.isLine){let $t=ct.linewidth;$t===void 0&&($t=1),V.setLineWidth($t*Y()),et.isLineSegments?Me.setMode(y.LINES):et.isLineLoop?Me.setMode(y.LINE_LOOP):Me.setMode(y.LINE_STRIP)}else et.isPoints?Me.setMode(y.POINTS):et.isSprite&&Me.setMode(y.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)na("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))Me.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const $t=et._multiDrawStarts,De=et._multiDrawCounts,ue=et._multiDrawCount,Mn=Ot?L.get(Ot).bytesPerElement:1,As=q.get(ct).currentProgram.getUniforms();for(let yn=0;yn<ue;yn++)As.setValue(y,"_gl_DrawID",yn),Me.render($t[yn]/Mn,De[yn])}else if(et.isInstancedMesh)Me.renderInstances(re,Ne,et.count);else if(lt.isInstancedBufferGeometry){const $t=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,De=Math.min(lt.instanceCount,$t);Me.renderInstances(re,Ne,De)}else Me.render(re,Ne)};function ge(D,tt,lt){D.transparent===!0&&D.side===Qe&&D.forceSinglePass===!1?(D.side=_n,D.needsUpdate=!0,_a(D,tt,lt),D.side=Ji,D.needsUpdate=!0,_a(D,tt,lt),D.side=Qe):_a(D,tt,lt)}this.compile=function(D,tt,lt=null){lt===null&&(lt=D),u=_t.get(lt),u.init(tt),x.push(u),lt.traverseVisible(function(et){et.isLight&&et.layers.test(tt.layers)&&(u.pushLight(et),et.castShadow&&u.pushShadow(et))}),D!==lt&&D.traverseVisible(function(et){et.isLight&&et.layers.test(tt.layers)&&(u.pushLight(et),et.castShadow&&u.pushShadow(et))}),u.setupLights();const ct=new Set;return D.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const St=et.material;if(St)if(Array.isArray(St))for(let Ct=0;Ct<St.length;Ct++){const Bt=St[Ct];ge(Bt,lt,et),ct.add(Bt)}else ge(St,lt,et),ct.add(St)}),u=x.pop(),ct},this.compileAsync=function(D,tt,lt=null){const ct=this.compile(D,tt,lt);return new Promise(et=>{function St(){if(ct.forEach(function(Ct){q.get(Ct).currentProgram.isReady()&&ct.delete(Ct)}),ct.size===0){et(D);return}setTimeout(St,10)}X.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let ce=null;function xn(D){ce&&ce(D)}function ei(){ts.stop()}function Sh(){ts.start()}const ts=new od;ts.setAnimationLoop(xn),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(D){ce=D,mt.setAnimationLoop(D),D===null?ts.stop():ts.start()},mt.addEventListener("sessionstart",ei),mt.addEventListener("sessionend",Sh),this.render=function(D,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(tt),tt=mt.getCamera()),D.isScene===!0&&D.onBeforeRender(M,D,tt,I),u=_t.get(D,x.length),u.init(tt),x.push(u),C.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),te.setFromProjectionMatrix(C,ci,tt.reversedDepth),E=this.localClippingEnabled,Ht=xt.init(this.clippingPlanes,E),d=K.get(D,_.length),d.init(),_.push(d),mt.enabled===!0&&mt.isPresenting===!0){const St=M.xr.getDepthSensingMesh();St!==null&&Wo(St,tt,-1/0,M.sortObjects)}Wo(D,tt,0,M.sortObjects),d.finish(),M.sortObjects===!0&&d.sort(gt,ut),H=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,H&&Ft.addToRenderList(d,D),this.info.render.frame++,Ht===!0&&xt.beginShadows();const lt=u.state.shadowsArray;It.render(lt,D,tt),Ht===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=d.opaque,et=d.transmissive;if(u.setupLights(),tt.isArrayCamera){const St=tt.cameras;if(et.length>0)for(let Ct=0,Bt=St.length;Ct<Bt;Ct++){const Ot=St[Ct];Eh(ct,et,D,Ot)}H&&Ft.render(D);for(let Ct=0,Bt=St.length;Ct<Bt;Ct++){const Ot=St[Ct];wh(d,D,Ot,Ot.viewport)}}else et.length>0&&Eh(ct,et,D,tt),H&&Ft.render(D),wh(d,D,tt);I!==null&&R===0&&(ot.updateMultisampleRenderTarget(I),ot.updateRenderTargetMipmap(I)),D.isScene===!0&&D.onAfterRender(M,D,tt),Rt.resetDefaultState(),T=-1,w=null,x.pop(),x.length>0?(u=x[x.length-1],Ht===!0&&xt.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,_.pop(),_.length>0?d=_[_.length-1]:d=null};function Wo(D,tt,lt,ct){if(D.visible===!1)return;if(D.layers.test(tt.layers)){if(D.isGroup)lt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(tt);else if(D.isLight)u.pushLight(D),D.castShadow&&u.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||te.intersectsSprite(D)){ct&&k.setFromMatrixPosition(D.matrixWorld).applyMatrix4(C);const Ct=j.update(D),Bt=D.material;Bt.visible&&d.push(D,Ct,Bt,lt,k.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||te.intersectsObject(D))){const Ct=j.update(D),Bt=D.material;if(ct&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),k.copy(D.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),k.copy(Ct.boundingSphere.center)),k.applyMatrix4(D.matrixWorld).applyMatrix4(C)),Array.isArray(Bt)){const Ot=Ct.groups;for(let qt=0,Zt=Ot.length;qt<Zt;qt++){const Wt=Ot[qt],re=Bt[Wt.materialIndex];re&&re.visible&&d.push(D,Ct,re,lt,k.z,Wt)}}else Bt.visible&&d.push(D,Ct,Bt,lt,k.z,null)}}const St=D.children;for(let Ct=0,Bt=St.length;Ct<Bt;Ct++)Wo(St[Ct],tt,lt,ct)}function wh(D,tt,lt,ct){const et=D.opaque,St=D.transmissive,Ct=D.transparent;u.setupLightsView(lt),Ht===!0&&xt.setGlobalState(M.clippingPlanes,lt),ct&&V.viewport(F.copy(ct)),et.length>0&&va(et,tt,lt),St.length>0&&va(St,tt,lt),Ct.length>0&&va(Ct,tt,lt),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function Eh(D,tt,lt,ct){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[ct.id]===void 0&&(u.state.transmissionRenderTarget[ct.id]=new ws(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?fa:ui,minFilter:$i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const St=u.state.transmissionRenderTarget[ct.id],Ct=ct.viewport||F;St.setSize(Ct.z*M.transmissionResolutionScale,Ct.w*M.transmissionResolutionScale);const Bt=M.getRenderTarget(),Ot=M.getActiveCubeFace(),qt=M.getActiveMipmapLevel();M.setRenderTarget(St),M.getClearColor(nt),Q=M.getClearAlpha(),Q<1&&M.setClearColor(16777215,.5),M.clear(),H&&Ft.render(lt);const Zt=M.toneMapping;M.toneMapping=ji;const Wt=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),u.setupLightsView(ct),Ht===!0&&xt.setGlobalState(M.clippingPlanes,ct),va(D,lt,ct),ot.updateMultisampleRenderTarget(St),ot.updateRenderTargetMipmap(St),X.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let ve=0,Ne=tt.length;ve<Ne;ve++){const Te=tt[ve],Me=Te.object,$t=Te.geometry,De=Te.material,ue=Te.group;if(De.side===Qe&&Me.layers.test(ct.layers)){const Mn=De.side;De.side=_n,De.needsUpdate=!0,Th(Me,lt,ct,$t,De,ue),De.side=Mn,De.needsUpdate=!0,re=!0}}re===!0&&(ot.updateMultisampleRenderTarget(St),ot.updateRenderTargetMipmap(St))}M.setRenderTarget(Bt,Ot,qt),M.setClearColor(nt,Q),Wt!==void 0&&(ct.viewport=Wt),M.toneMapping=Zt}function va(D,tt,lt){const ct=tt.isScene===!0?tt.overrideMaterial:null;for(let et=0,St=D.length;et<St;et++){const Ct=D[et],Bt=Ct.object,Ot=Ct.geometry,qt=Ct.group;let Zt=Ct.material;Zt.allowOverride===!0&&ct!==null&&(Zt=ct),Bt.layers.test(lt.layers)&&Th(Bt,tt,lt,Ot,Zt,qt)}}function Th(D,tt,lt,ct,et,St){D.onBeforeRender(M,tt,lt,ct,et,St),D.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),et.onBeforeRender(M,tt,lt,ct,D,St),et.transparent===!0&&et.side===Qe&&et.forceSinglePass===!1?(et.side=_n,et.needsUpdate=!0,M.renderBufferDirect(lt,tt,ct,et,D,St),et.side=Ji,et.needsUpdate=!0,M.renderBufferDirect(lt,tt,ct,et,D,St),et.side=Qe):M.renderBufferDirect(lt,tt,ct,et,D,St),D.onAfterRender(M,tt,lt,ct,et,St)}function _a(D,tt,lt){tt.isScene!==!0&&(tt=N);const ct=q.get(D),et=u.state.lights,St=u.state.shadowsArray,Ct=et.state.version,Bt=st.getParameters(D,et.state,St,tt,lt),Ot=st.getProgramCacheKey(Bt);let qt=ct.programs;ct.environment=D.isMeshStandardMaterial?tt.environment:null,ct.fog=tt.fog,ct.envMap=(D.isMeshStandardMaterial?Mt:vt).get(D.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&D.envMap===null?tt.environmentRotation:D.envMapRotation,qt===void 0&&(D.addEventListener("dispose",ft),qt=new Map,ct.programs=qt);let Zt=qt.get(Ot);if(Zt!==void 0){if(ct.currentProgram===Zt&&ct.lightsStateVersion===Ct)return Rh(D,Bt),Zt}else Bt.uniforms=st.getUniforms(D),D.onBeforeCompile(Bt,M),Zt=st.acquireProgram(Bt,Ot),qt.set(Ot,Zt),ct.uniforms=Bt.uniforms;const Wt=ct.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Wt.clippingPlanes=xt.uniform),Rh(D,Bt),ct.needsLights=Vd(D),ct.lightsStateVersion=Ct,ct.needsLights&&(Wt.ambientLightColor.value=et.state.ambient,Wt.lightProbe.value=et.state.probe,Wt.directionalLights.value=et.state.directional,Wt.directionalLightShadows.value=et.state.directionalShadow,Wt.spotLights.value=et.state.spot,Wt.spotLightShadows.value=et.state.spotShadow,Wt.rectAreaLights.value=et.state.rectArea,Wt.ltc_1.value=et.state.rectAreaLTC1,Wt.ltc_2.value=et.state.rectAreaLTC2,Wt.pointLights.value=et.state.point,Wt.pointLightShadows.value=et.state.pointShadow,Wt.hemisphereLights.value=et.state.hemi,Wt.directionalShadowMap.value=et.state.directionalShadowMap,Wt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Wt.spotShadowMap.value=et.state.spotShadowMap,Wt.spotLightMatrix.value=et.state.spotLightMatrix,Wt.spotLightMap.value=et.state.spotLightMap,Wt.pointShadowMap.value=et.state.pointShadowMap,Wt.pointShadowMatrix.value=et.state.pointShadowMatrix),ct.currentProgram=Zt,ct.uniformsList=null,Zt}function Ah(D){if(D.uniformsList===null){const tt=D.currentProgram.getUniforms();D.uniformsList=ro.seqWithValue(tt.seq,D.uniforms)}return D.uniformsList}function Rh(D,tt){const lt=q.get(D);lt.outputColorSpace=tt.outputColorSpace,lt.batching=tt.batching,lt.batchingColor=tt.batchingColor,lt.instancing=tt.instancing,lt.instancingColor=tt.instancingColor,lt.instancingMorph=tt.instancingMorph,lt.skinning=tt.skinning,lt.morphTargets=tt.morphTargets,lt.morphNormals=tt.morphNormals,lt.morphColors=tt.morphColors,lt.morphTargetsCount=tt.morphTargetsCount,lt.numClippingPlanes=tt.numClippingPlanes,lt.numIntersection=tt.numClipIntersection,lt.vertexAlphas=tt.vertexAlphas,lt.vertexTangents=tt.vertexTangents,lt.toneMapping=tt.toneMapping}function Bd(D,tt,lt,ct,et){tt.isScene!==!0&&(tt=N),ot.resetTextureUnits();const St=tt.fog,Ct=ct.isMeshStandardMaterial?tt.environment:null,Bt=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:hr,Ot=(ct.isMeshStandardMaterial?Mt:vt).get(ct.envMap||Ct),qt=ct.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Zt=!!lt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Wt=!!lt.morphAttributes.position,re=!!lt.morphAttributes.normal,ve=!!lt.morphAttributes.color;let Ne=ji;ct.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ne=M.toneMapping);const Te=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Me=Te!==void 0?Te.length:0,$t=q.get(ct),De=u.state.lights;if(Ht===!0&&(E===!0||D!==w)){const on=D===w&&ct.id===T;xt.setState(ct,D,on)}let ue=!1;ct.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==De.state.version||$t.outputColorSpace!==Bt||et.isBatchedMesh&&$t.batching===!1||!et.isBatchedMesh&&$t.batching===!0||et.isBatchedMesh&&$t.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&$t.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&$t.instancing===!1||!et.isInstancedMesh&&$t.instancing===!0||et.isSkinnedMesh&&$t.skinning===!1||!et.isSkinnedMesh&&$t.skinning===!0||et.isInstancedMesh&&$t.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&$t.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&$t.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&$t.instancingMorph===!1&&et.morphTexture!==null||$t.envMap!==Ot||ct.fog===!0&&$t.fog!==St||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==xt.numPlanes||$t.numIntersection!==xt.numIntersection)||$t.vertexAlphas!==qt||$t.vertexTangents!==Zt||$t.morphTargets!==Wt||$t.morphNormals!==re||$t.morphColors!==ve||$t.toneMapping!==Ne||$t.morphTargetsCount!==Me)&&(ue=!0):(ue=!0,$t.__version=ct.version);let Mn=$t.currentProgram;ue===!0&&(Mn=_a(ct,tt,et));let As=!1,yn=!1,yr=!1;const Ue=Mn.getUniforms(),In=$t.uniforms;if(V.useProgram(Mn.program)&&(As=!0,yn=!0,yr=!0),ct.id!==T&&(T=ct.id,yn=!0),As||w!==D){V.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ue.setValue(y,"projectionMatrix",D.projectionMatrix),Ue.setValue(y,"viewMatrix",D.matrixWorldInverse);const mn=Ue.map.cameraPosition;mn!==void 0&&mn.setValue(y,O.setFromMatrixPosition(D.matrixWorld)),U.logarithmicDepthBuffer&&Ue.setValue(y,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Ue.setValue(y,"isOrthographic",D.isOrthographicCamera===!0),w!==D&&(w=D,yn=!0,yr=!0)}if(et.isSkinnedMesh){Ue.setOptional(y,et,"bindMatrix"),Ue.setOptional(y,et,"bindMatrixInverse");const on=et.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Ue.setValue(y,"boneTexture",on.boneTexture,ot))}et.isBatchedMesh&&(Ue.setOptional(y,et,"batchingTexture"),Ue.setValue(y,"batchingTexture",et._matricesTexture,ot),Ue.setOptional(y,et,"batchingIdTexture"),Ue.setValue(y,"batchingIdTexture",et._indirectTexture,ot),Ue.setOptional(y,et,"batchingColorTexture"),et._colorsTexture!==null&&Ue.setValue(y,"batchingColorTexture",et._colorsTexture,ot));const Dn=lt.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&yt.update(et,lt,Mn),(yn||$t.receiveShadow!==et.receiveShadow)&&($t.receiveShadow=et.receiveShadow,Ue.setValue(y,"receiveShadow",et.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(In.envMap.value=Ot,In.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&tt.environment!==null&&(In.envMapIntensity.value=tt.environmentIntensity),yn&&(Ue.setValue(y,"toneMappingExposure",M.toneMappingExposure),$t.needsLights&&Hd(In,yr),St&&ct.fog===!0&&Z.refreshFogUniforms(In,St),Z.refreshMaterialUniforms(In,ct,it,at,u.state.transmissionRenderTarget[D.id]),ro.upload(y,Ah($t),In,ot)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(ro.upload(y,Ah($t),In,ot),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Ue.setValue(y,"center",et.center),Ue.setValue(y,"modelViewMatrix",et.modelViewMatrix),Ue.setValue(y,"normalMatrix",et.normalMatrix),Ue.setValue(y,"modelMatrix",et.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const on=ct.uniformsGroups;for(let mn=0,$o=on.length;mn<$o;mn++){const es=on[mn];Kt.update(es,Mn),Kt.bind(es,Mn)}}return Mn}function Hd(D,tt){D.ambientLightColor.needsUpdate=tt,D.lightProbe.needsUpdate=tt,D.directionalLights.needsUpdate=tt,D.directionalLightShadows.needsUpdate=tt,D.pointLights.needsUpdate=tt,D.pointLightShadows.needsUpdate=tt,D.spotLights.needsUpdate=tt,D.spotLightShadows.needsUpdate=tt,D.rectAreaLights.needsUpdate=tt,D.hemisphereLights.needsUpdate=tt}function Vd(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(D,tt,lt){const ct=q.get(D);ct.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),q.get(D.texture).__webglTexture=tt,q.get(D.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:lt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,tt){const lt=q.get(D);lt.__webglFramebuffer=tt,lt.__useDefaultFramebuffer=tt===void 0};const Gd=y.createFramebuffer();this.setRenderTarget=function(D,tt=0,lt=0){I=D,S=tt,R=lt;let ct=!0,et=null,St=!1,Ct=!1;if(D){const Ot=q.get(D);if(Ot.__useDefaultFramebuffer!==void 0)V.bindFramebuffer(y.FRAMEBUFFER,null),ct=!1;else if(Ot.__webglFramebuffer===void 0)ot.setupRenderTarget(D);else if(Ot.__hasExternalTextures)ot.rebindTextures(D,q.get(D.texture).__webglTexture,q.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Wt=D.depthTexture;if(Ot.__boundDepthTexture!==Wt){if(Wt!==null&&q.has(Wt)&&(D.width!==Wt.image.width||D.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(D)}}const qt=D.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ct=!0);const Zt=q.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Zt[tt])?et=Zt[tt][lt]:et=Zt[tt],St=!0):D.samples>0&&ot.useMultisampledRTT(D)===!1?et=q.get(D).__webglMultisampledFramebuffer:Array.isArray(Zt)?et=Zt[lt]:et=Zt,F.copy(D.viewport),z.copy(D.scissor),$=D.scissorTest}else F.copy(wt).multiplyScalar(it).floor(),z.copy(kt).multiplyScalar(it).floor(),$=Xt;if(lt!==0&&(et=Gd),V.bindFramebuffer(y.FRAMEBUFFER,et)&&ct&&V.drawBuffers(D,et),V.viewport(F),V.scissor(z),V.setScissorTest($),St){const Ot=q.get(D.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ot.__webglTexture,lt)}else if(Ct){const Ot=tt;for(let qt=0;qt<D.textures.length;qt++){const Zt=q.get(D.textures[qt]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+qt,Zt.__webglTexture,lt,Ot)}}else if(D!==null&&lt!==0){const Ot=q.get(D.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Ot.__webglTexture,lt)}T=-1},this.readRenderTargetPixels=function(D,tt,lt,ct,et,St,Ct,Bt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=q.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ot=Ot[Ct]),Ot){V.bindFramebuffer(y.FRAMEBUFFER,Ot);try{const qt=D.textures[Bt],Zt=qt.format,Wt=qt.type;if(!U.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!U.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=D.width-ct&&lt>=0&&lt<=D.height-et&&(D.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+Bt),y.readPixels(tt,lt,ct,et,Dt.convert(Zt),Dt.convert(Wt),St))}finally{const qt=I!==null?q.get(I).__webglFramebuffer:null;V.bindFramebuffer(y.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(D,tt,lt,ct,et,St,Ct,Bt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=q.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ot=Ot[Ct]),Ot)if(tt>=0&&tt<=D.width-ct&&lt>=0&&lt<=D.height-et){V.bindFramebuffer(y.FRAMEBUFFER,Ot);const qt=D.textures[Bt],Zt=qt.format,Wt=qt.type;if(!U.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,re),y.bufferData(y.PIXEL_PACK_BUFFER,St.byteLength,y.STREAM_READ),D.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+Bt),y.readPixels(tt,lt,ct,et,Dt.convert(Zt),Dt.convert(Wt),0);const ve=I!==null?q.get(I).__webglFramebuffer:null;V.bindFramebuffer(y.FRAMEBUFFER,ve);const Ne=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await lp(y,Ne,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,re),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,St),y.deleteBuffer(re),y.deleteSync(Ne),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,tt=null,lt=0){const ct=Math.pow(2,-lt),et=Math.floor(D.image.width*ct),St=Math.floor(D.image.height*ct),Ct=tt!==null?tt.x:0,Bt=tt!==null?tt.y:0;ot.setTexture2D(D,0),y.copyTexSubImage2D(y.TEXTURE_2D,lt,0,0,Ct,Bt,et,St),V.unbindTexture()};const Wd=y.createFramebuffer(),$d=y.createFramebuffer();this.copyTextureToTexture=function(D,tt,lt=null,ct=null,et=0,St=null){St===null&&(et!==0?(na("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=et,et=0):St=0);let Ct,Bt,Ot,qt,Zt,Wt,re,ve,Ne;const Te=D.isCompressedTexture?D.mipmaps[St]:D.image;if(lt!==null)Ct=lt.max.x-lt.min.x,Bt=lt.max.y-lt.min.y,Ot=lt.isBox3?lt.max.z-lt.min.z:1,qt=lt.min.x,Zt=lt.min.y,Wt=lt.isBox3?lt.min.z:0;else{const Dn=Math.pow(2,-et);Ct=Math.floor(Te.width*Dn),Bt=Math.floor(Te.height*Dn),D.isDataArrayTexture?Ot=Te.depth:D.isData3DTexture?Ot=Math.floor(Te.depth*Dn):Ot=1,qt=0,Zt=0,Wt=0}ct!==null?(re=ct.x,ve=ct.y,Ne=ct.z):(re=0,ve=0,Ne=0);const Me=Dt.convert(tt.format),$t=Dt.convert(tt.type);let De;tt.isData3DTexture?(ot.setTexture3D(tt,0),De=y.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(ot.setTexture2DArray(tt,0),De=y.TEXTURE_2D_ARRAY):(ot.setTexture2D(tt,0),De=y.TEXTURE_2D),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,tt.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,tt.unpackAlignment);const ue=y.getParameter(y.UNPACK_ROW_LENGTH),Mn=y.getParameter(y.UNPACK_IMAGE_HEIGHT),As=y.getParameter(y.UNPACK_SKIP_PIXELS),yn=y.getParameter(y.UNPACK_SKIP_ROWS),yr=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,Te.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Te.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,qt),y.pixelStorei(y.UNPACK_SKIP_ROWS,Zt),y.pixelStorei(y.UNPACK_SKIP_IMAGES,Wt);const Ue=D.isDataArrayTexture||D.isData3DTexture,In=tt.isDataArrayTexture||tt.isData3DTexture;if(D.isDepthTexture){const Dn=q.get(D),on=q.get(tt),mn=q.get(Dn.__renderTarget),$o=q.get(on.__renderTarget);V.bindFramebuffer(y.READ_FRAMEBUFFER,mn.__webglFramebuffer),V.bindFramebuffer(y.DRAW_FRAMEBUFFER,$o.__webglFramebuffer);for(let es=0;es<Ot;es++)Ue&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,q.get(D).__webglTexture,et,Wt+es),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,q.get(tt).__webglTexture,St,Ne+es)),y.blitFramebuffer(qt,Zt,Ct,Bt,re,ve,Ct,Bt,y.DEPTH_BUFFER_BIT,y.NEAREST);V.bindFramebuffer(y.READ_FRAMEBUFFER,null),V.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(et!==0||D.isRenderTargetTexture||q.has(D)){const Dn=q.get(D),on=q.get(tt);V.bindFramebuffer(y.READ_FRAMEBUFFER,Wd),V.bindFramebuffer(y.DRAW_FRAMEBUFFER,$d);for(let mn=0;mn<Ot;mn++)Ue?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Dn.__webglTexture,et,Wt+mn):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Dn.__webglTexture,et),In?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,on.__webglTexture,St,Ne+mn):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,on.__webglTexture,St),et!==0?y.blitFramebuffer(qt,Zt,Ct,Bt,re,ve,Ct,Bt,y.COLOR_BUFFER_BIT,y.NEAREST):In?y.copyTexSubImage3D(De,St,re,ve,Ne+mn,qt,Zt,Ct,Bt):y.copyTexSubImage2D(De,St,re,ve,qt,Zt,Ct,Bt);V.bindFramebuffer(y.READ_FRAMEBUFFER,null),V.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else In?D.isDataTexture||D.isData3DTexture?y.texSubImage3D(De,St,re,ve,Ne,Ct,Bt,Ot,Me,$t,Te.data):tt.isCompressedArrayTexture?y.compressedTexSubImage3D(De,St,re,ve,Ne,Ct,Bt,Ot,Me,Te.data):y.texSubImage3D(De,St,re,ve,Ne,Ct,Bt,Ot,Me,$t,Te):D.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,St,re,ve,Ct,Bt,Me,$t,Te.data):D.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,St,re,ve,Te.width,Te.height,Me,Te.data):y.texSubImage2D(y.TEXTURE_2D,St,re,ve,Ct,Bt,Me,$t,Te);y.pixelStorei(y.UNPACK_ROW_LENGTH,ue),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Mn),y.pixelStorei(y.UNPACK_SKIP_PIXELS,As),y.pixelStorei(y.UNPACK_SKIP_ROWS,yn),y.pixelStorei(y.UNPACK_SKIP_IMAGES,yr),St===0&&tt.generateMipmaps&&y.generateMipmap(De),V.unbindTexture()},this.initRenderTarget=function(D){q.get(D).__webglFramebuffer===void 0&&ot.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?ot.setTextureCube(D,0):D.isData3DTexture?ot.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?ot.setTexture2DArray(D,0):ot.setTexture2D(D,0),V.unbindTexture()},this.resetState=function(){S=0,R=0,I=null,V.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}const Ze=[{name:"Old street",place:"The original",sky:"#ffdfaa",haze:"#ffd69f",earth:["#8D7965","#877261","#544944"],accent:"#dd512f",rim:["#aa5037","#ca6b43","#94412e"]},{name:"Goa",place:"Palm beach",sky:"#5ac6fa",haze:"#ffefd0",earth:["#E6DCC7","#d3cbbc","#a69987"],accent:"#159892",rim:["#926044","#b97751","#804535"]},{name:"Rajasthan",place:"Sandstone haveli",sky:"#85bfdf",haze:"#ffdea0",earth:["#C6A16B","#c29b64","#a4794b"],accent:"#b93d45",rim:["#d18e62","#eaa46c","#b76652"]},{name:"Kerala",place:"Backwater garden",sky:"#8ad9df",haze:"#fff7c5",earth:["#995D40","#915134","#733c2a"],accent:"#9bbe36",rim:["#7c4334","#a24d38","#d06b44"]},{name:"Punjab",place:"Wheat courtyard",sky:"#6cc7ec",haze:"#fff3b3",earth:["#B29A77","#aa8e65","#826140"],accent:"#ca4134",rim:["#ae5633","#c15e36","#944532"]},{name:"Himachal Pradesh",place:"Cedar terrace",sky:"#60acd9",haze:"#dbf5ff",earth:["#8B8274","#857e74","#645e53"],accent:"#287684",rim:["#707684","#987c6b","#586471"]}],ud=i=>typeof i=="number"&&Number.isInteger(i)&&i>=0&&i<Ze.length?i:0,ni=2*Math.PI,{sin:me,cos:ye,abs:xi,PI:C3}=Math;function P3(i,t){const e=Ze[i],n=[],s=[],r=new Map;let o=7231+i*521,a=0;function l(){return o=o*16807%2147483647,o/2147483647}const c=E=>E[Math.floor(l()*E.length)];function h(E,C,O,k,N=1){let H=r.get(k);H||(H=new Yt(k),r.set(k,H));for(const[Y,y,B]of[E,C,O])a===0&&n.push(Y,y,B),a===1&&n.push(B,y,-Y),a===2&&n.push(-Y,y,-B),a===3&&n.push(-B,y,Y),s.push(H.r*N,H.g*N,H.b*N)}const{panel:f,shade:p,patch:m,crown:v,leaves:g,disk:d,r:u}=Hc(h,2701+i*13);function _(E,C,O,k,N,H=1){h(E,C,O,N,H),h(E,O,k,N,H)}function x(E,C,O,k,N,H,Y){const y=E-k/2,B=E+k/2,X=C+N/2,U=C-N/2,V=O+H/2,W=O-H/2;_([y,U,V],[B,U,V],[B,X,V],[y,X,V],Y,.88),_([B,U,V],[B,U,W],[B,X,W],[B,X,V],Y,.55),_([y,U,W],[y,U,V],[y,X,V],[y,X,W],Y,1.06),_([B,U,W],[y,U,W],[y,X,W],[B,X,W],Y,.69),_([y,X,V],[B,X,V],[B,X,W],[y,X,W],Y,1.19),U>.05&&_([y,U,V],[y,U,W],[B,U,W],[B,U,V],Y,.42)}function M(E,C,O,k,N,H=7,Y=!0){const y=new J(...E),B=new J(...C),X=B.sub(y).normalize(),U=X.clone().cross(Math.abs(X.y)<.95?new J(0,1,0):new J(1,0,0)).normalize(),V=U.clone().cross(X);function W(q,ot,vt){const Mt=ye(ni*ot/H)*vt,L=me(ni*ot/H)*vt;return[q[0]+Mt*U.x+L*V.x,q[1]+Mt*U.y+L*V.y,q[2]+Mt*U.z+L*V.z]}for(let q=0;q<H;q++){const ot=W(E,q,O),vt=W(E,q+1,O),Mt=W(C,q,k),L=W(C,q+1,k),A=.78+.28*ye((q+.4)*ni/H);O&&h(ot,vt,Mt,N,A),k&&(h(Mt,vt,L,N,A),Y&&h(Mt,L,C,N,1.12))}}function b(E,C,O,k,N,H,Y,y=8){const B=X=>[E+ye(X*ni/y)*k,C,O+me(X*ni/y)*H];for(let X=0;X<y;X++){const U=B(X),V=B(X+1),W=1-.19*ye(X*ni/y);h(U,V,[E,C+N,O],Y,W),N&&h(U,V,[E,C-N,O],Y,W*.6)}}function S(E,C,O,k){b(E+.2,.015,C,O,k*.001,k,i===1?"#ca915b":i===5?"#715f57":"#8e523a")}function R(E,C,O,k){M([E,.03,C],[E+.17,O*.84,C],.17,.11,"#69442e");for(let N=0;N<8;N++){const H=ye(N*2.4),Y=me(N*2.4);N%3===0&&M([E+.1,O*.44,C],[E+H,O*.83,C+Y],.082,.044,"#63452c",4,!1);const y=O*.78+l()*1.24;N<6&&v(E+H*.95,y,C+Y*.85,1.37,1.1,1.34,N%3?k:"#7f9d42",6)}}function I(E,C,O,k){const N=["#8f5733","#a06a40","#805339"],H=U=>[E+k*(U+.22*me(U*Math.PI)),O*U,C-.48*U*U];for(let U=0;U<10;U++)M(H(U/10),H(U/10+.104),.22-U*.009,.19-U*.009,N[U%3],6,!1);if(C>-15)for(let U=0;U<10;U++){const V=(U+.17)/10,W=.213-U*.009,[q,ot,vt]=H(V);f(q,ot,vt+W,W*1.39,.027,"#503d2c",.86,.044)}const[Y,y,B]=H(1),X=n.length;for(let U=0;U<12;U++){const V=U*2.399,W=ye(V),q=me(V),ot=(2.18+l()*.87)*O/5.6,vt=U%3===1?1.02:-1.03-l()*.61,Mt=c(["#1a6247","#267545","#318447","#155643"]),L=c(["#69a044","#82a73d","#428543","#659442"]),A=(st,Z)=>[Y+W*ot*st+q*Z,y+vt*st+me(st*Math.PI)*.85-xi(Z)*.49,B+q*ot*st-W*Z],j=C<-15?5:7;for(let st=0;st<j;st++){const Z=st/j,K=(st+1)/j,_t=.44*me((Z+.035)*Math.PI)**.61;for(const xt of[1,-1]){const It=A(Z,0),Ft=A(K,0),yt=A(Z+.092,_t*xt*.92),Et=A(K+.056,_t*xt*.63),Gt=xt>0?L:Mt,Dt=1.17-.33*Z;h(It,Ft,yt,Gt,Dt),h(yt,Ft,Et,Gt,Dt*.88),h(Ft,A(K+.133,_t*xt*(1.05+.14*me(U+st))),Et,Gt,Dt*.82)}}}!a&&C>-15&&t?.take("palm",n,s,X,Y,y,B);for(let U=0;U<5;U++)b(Y+ye(U*1.3)*.31,y-.28-l()*.22,B+me(U*1.3)*.29,.19,.285,.19,U%2?"#ed9b30":"#84512c")}function T(E,C,O){const k=n.length;M([E,0,C],[E,O,C],.11,.08,"#72992f");for(let N=0;N<9;N++){const H=N*2.4,Y=ye(H),y=me(H),B=N%3*.56,X=(U,V)=>[E+U*Y*O*.65+V*y,O*.58+me(U*2.67)*O*.44+U*B-.39*xi(V),C+U*y*O*.65-V*Y];for(let U=0;U<5;U++)for(const V of[-1,1]){const W=U/5,q=W+.2,ot=V*(.37+.104*me(N+2*U));_(X(W,0),X(q,0),X(q,ot*me(q*Math.PI)),X(W+.044,ot*me((W+.013)*Math.PI)),V>0?"#75a633":"#27723d",.79+N%3*.14)}}a||t?.take("banana",n,s,k,E,O,C)}function w(E,C,O,k){const N=n.length;b(E+.19,.199,C+.18,O*1.08,.004,.91,k?"#188594":"#136c63");for(const y of[-1,1])b(E+y*O*.4,.206,C+.86,.63,.001,.038,k?"#9bfff1":"#6ecba7");const H=n.length-N,Y=(y,B,X)=>{const U=y/5;return[E+U*O,X+.43*U*U,C+B*(1-U*U)*.72+.23*U]};for(let y=-5;y<5;y++){for(const B of[-1,1])_(Y(y,B*.7,.08),Y(y+1,B*.7,.08),Y(y+1,B,.62),Y(y,B,.62),k?"#156480":"#5a3022",.8+.21*l()),_(Y(y,B,.62),Y(y+1,B,.62),Y(y+1,B,.75),Y(y,B,.75),k?"#f34e27":"#d38b37"),_(Y(y,B,.75),Y(y+1,B,.75),Y(y+1,B*.91,.765),Y(y,B*.91,.765),"#ffda87");_(Y(y,-.92,.67),Y(y+1,-.92,.67),Y(y+1,.92,.67),Y(y,.92,.67),"#412e2a")}for(const y of[-3,0,2])M(Y(y,-1,.77),Y(y,1,.77),.082,.082,"#eeb468",4);for(let y=-5;y<5;y++){const B=Y(y,1.021,.49),X=Y(y+1,1.021,.49);_(B,X,Y(y+1,1.018,.526),Y(y,1.018,.526),k?"#83d4ce":"#b38e62")}if(k){M([E-.66,.66,C],[E-.64,2.21,C],.056,.031,"#64442c"),h([E-.64,2.21,C],[E+.19,2.05,C],[E-.64,1.82,C],"#ec4629"),x(E+.74,.96,C,.53,.52,.55,"#eea527"),x(E+.74,1.22,C,.56,.075,.58,"#fff5ca");for(const y of[-.42,.06,.58])d(E+y,.393,C+.744,.174,.174,"#263740",9),d(E+y,.395,C+.751,.077,.074,"#175c6b",7),f(E+y,.649,C+.757,.028,.22,"#c7a680");M([E-1.32,1,C+.4],[E-2.27,.12,C+1.11],.055,.096,"#864829")}else{const y=(B,X)=>[E+B,.72+.76*me(X*Math.PI),C+.62*ye(X*Math.PI)];for(let B=0;B<7;B++){const X=B/7,U=(B+1)/7;_(y(-1.01,X),y(1.21,X),y(1.21,U),y(-1.01,U),"#c38a49",.66+.39*me(X*Math.PI));for(let V=-1;V<=1;V++){const W=V*.91+.1,q=(ot,vt)=>[E+W+ot,.72+.78*me(vt*Math.PI),C+.641*ye(vt*Math.PI)];_(q(0,X),q(.05,X),q(.05,U),q(0,U),"#744826")}}for(let B=0;B<3;B++)f(E-.99+B*1.06,.876,C+.645,.048,.48,"#68432c");f(E+.1,.92,C+.647,2.22,.32,"#473525")}a||t?.take("boat",n,s,N,E,0,C,H)}function F(E,C,O,k,N,H){const Y=n.length;for(let y=0;y<68;y++){const B=N+l()*(H-N),X=C-l()*O,U=.13+l()*(i===3?.84:1.18),V=i===3?1.8:1;_([B,E,X],[B+U,E,X-.036*V],[B+U*1.4,E,X+.05*V],[B+.2,E,X+.09*V],c(k))}a||t?.take("ripple",n,s,Y)}function z(){const E=n.length,C=["#b5ead2","#6ae2d0","#29c4bf","#10acae","#1398aa","#157e9d","#136b94"],O=(N,H)=>[N*1.65,.054+H*.012,-9.73-.48*me(N*.44)-.16*me(N*2.5)-[0,.33,1.34,2.9,5.8,9,16,38][H]];for(let N=-27;N<27;N++)for(let H=0;H<7;H++){const Y=O(N,H),y=O(N+1,H);if(_(Y,y,O(N+1,H+1),O(N,H+1),C[H],.97+.043*me(N*.55+H)),H===1&&xi(N)<10){const B=(X,U)=>[Y[0]+1.65*X,.135,Y[2]+X*(y[2]-Y[2])+U];h(B(.11,-.27),B(.86,-.17),B(.69,-.28),"#ccede2")}(H===0||H===3)&&_([Y[0],Y[1]+.025,Y[2]],[y[0],y[1]+.025,y[2]],[y[0],y[1]+.025,y[2]-.2*l()],[Y[0],Y[1]+.025,Y[2]-.15],"#fffce5")}t?.take("wave",n,s,E);const k=n.length;for(let N=0;N<3;N++)for(let H=-18;H<18;H++){if((H*3+N)%7===0)continue;const Y=(y,B)=>[y*.68,.176+B*.035,-10.58-N*2.79+.31*me(y*.54+N*1.41)+B*.143];_(Y(H,0),Y(H+.99,0),Y(H+.85,1),Y(H+.16,.6),N?"#8af4ee":"#fffce6")}t?.take("foam",n,s,k),F(.18,-11,11,["#d7fff1","#91ece3","#84dada"],-16,16);for(let N=0;N<9;N++)v(-22+N*2,0,-28-l()*3,4.32,3.15-N*.28,3,"#639288",6);w(2.64,-11.65,2.5,!0),b(-9.56,.21,-13.11,4.63,.42,3.21,"#eadbc3",12),_0(h,-9.87,-12.19);for(let N=0;N<11;N++){const H=(N%2?1:-1)*(7.72+u()*3.7),Y=-10.28-u()*.85;b(H,.106,Y,.73,.159,.43,"#e4d6b8",6),g(H,.21,Y,.345+u()*.316,"#789345",7)}for(let N=0;N<66;N++){const H=u()*25-12.5,Y=-18.55-u()*6,y=.03+u()*.05;h([H,.191,Y],[H+.71+u(),.19,Y],[H+.52,.19,Y+y],"#76c4cf")}for(const[N,H,Y]of[[-5.7,-11.6,4.3],[-8.2,-13,6.26],[8.8,-12.4,5.06]]){b(N,H<-12?.23:.206,H,2.38,.25,1.61,"#e6dac2",12),b(N,.315,H,2.16,.29,1.44,"#dbc9af",12);for(let y=0;y<7;y++)b(N+ye(y)*.87,.49,H+me(y)*.75,.36,.29,.32,y%2?"#658836":"#437948");g(N-.45,.504,H+.2,.68,"#679948",10),I(N,H,Y,N<0?1.22:-1.27)}for(let N=0;N<3;N++){const H=-2+N*5.65,Y=-22-N*3.8;h([H,1,Y],[H,2.73,Y],[H-1.04,.89,Y],"#fff9d5"),h([H+.1,1,Y],[H+.1,2.2,Y],[H+.82,.93,Y],N%2?"#fc765c":"#ffd679"),_([H-1.31,.87,Y],[H+1.01,.87,Y],[H+.7,.39,Y],[H-.82,.39,Y],"#345574"),M([H,.28,Y],[H,2.75,Y],.027,.027,"#79573d",4),b(H,.202,Y,1.16,.01,.48,"#318291")}}function $(E,C,O){M([E,0,C],[E,3,C],.055,.055,"#e4b77a");const k=(N,H=2.16)=>[E+1.83*ye(N*ni/14),H,C+1.83*me(N*ni/14)];for(let N=0;N<14;N++){const H=N%2?O:"#fff5cd";h([E,3.01,C],k(N),k(N+1),H,.84+l()*.26),h(k(N),k(N+.5,1.91),k(N+1),H,.82)}for(const N of[-.86,.64])x(E+N,.33,C+.36,1,.2,1.6,"#854126"),x(E+N,.48,C+.36,.93,.16,1.49,O),x(E+N,.58,C-.12,.85,.16,.49,"#ffedcc")}function nt(E,C,O,k){for(const N of[-1,1])for(const H of[-1,1]){const Y=E+k*.41*N,y=C+k*.41*H;M([Y,O,y],[Y,O+1.34,y],.103,.09,"#ffc174"),x(Y,O+1.22,y,.36,.18,.36,"#e79653")}x(E,O+1.42,C,k*1.23,.17,k*1.23,"#842e32"),x(E,O+1.6,C,k*1.13,.18,k*1.13,"#ffd083");for(let N=0;N<5;N++){const H=Y=>k*.49*ye(Y*Math.PI/10);M([E,O+1.7+N*.19,C],[E,O+1.89+N*.19,C],H(N),H(N+1),"#db6852",14)}M([E,O+2.63,C],[E,O+3.19,C],.2,0,"#ffbf29")}function Q(E,C,O,k){const N="#f9c88c",H="#a6583b",Y="#492934";x(E,O*.5,C-1.46,6,O,3,k),x(E,.4,C+.08,6,.8,.31,H);for(const y of[O-.2,O-2.64,.81])x(E,y,C+.14,6.05,.16,.44,N);for(let y=0;y<3;y++){const B=E+(y-1)*1.88;p(B,O-2.17,C+.42,1.8,.47,"#813f35");for(const X of[-.53,.53]){const U=B+X;h([U-.15,O-2.12,C+.72],[U+.15,O-2.12,C+.72],[U+.07,O-2.59,C+.29],"#e09457"),h([U-.15,O-2.12,C+.72],[U+.07,O-2.59,C+.29],[U-.13,O-2.14,C+.22],"#93432e")}for(const X of[0,1]){const U=X?O-2.33:.36,V=X?.644:.73,W=X?1.11:1.6,q=C+(X?.65:.25);x(B,U+.74,(C+q)*.5,1.73,1.88,q-C,H),x(B,U+W*.5,q+.05,2*V,W,.13,Y);for(const ot of[-1,1]){x(B+ot*(V+.082),U+W*.5,q+.13,.155,W,.22,N),x(B+ot*(V+.082),U+W-.04,q+.13,.27,.17,.26,"#ffd896");for(let vt=0;vt<10;vt++){const Mt=j=>[B+ot*V*ye(j*Math.PI/20),U+W+.52*me(j*Math.PI/20)+.11*(j%2)+.13*(j===10?1:0),q+.144],L=Mt(vt),A=Mt(vt+1);h([B,U+W-.012,q+.144],L,A,Y),_(L,A,[A[0]+.075*ot,A[1]+.095,A[2]+.005],[L[0]+.075*ot,L[1]+.095,L[2]+.005],N)}}if(X){for(let ot=-3;ot<=3;ot++)if(f(B+.15*ot,U+.93,q+.178,.042,.91,"#98553e"),f(B,U+.87+.12*ot,q+.195,.99,.043,"#bc7050"),ot!==0)for(const vt of[0,1])d(B+ot*.15,U+.95+.28*vt,q+.2,.034,.04,N,4);x(B,U+.14,q+.18,1.6,.25,.31,"#ef9661");for(let ot=-3;ot<=3;ot++)x(B+.2*ot,U+.39,q+.18,.068,.45,.12,N);x(B,U+.61,q+.18,1.7,.1,.28,N),x(B,U+1.94,q,1.91,.13,1.1,"#fcad6d");for(const ot of[-1,1])h([B+ot*.24,U+2.12,q+.08],[B+ot*.57,U+2.12,q+.08],[B+ot*.4,U+2.28,q+.08],H)}else{const vt=(y+Math.round(E/6)+a)%3===1?"#286b6b":y%2?"#814139":"#643539";for(let Mt=-2;Mt<=2;Mt++)f(B+.24*Mt,U+.72,q+.14,.228,1.45,vt,.78+u()*.36);for(const Mt of[-1,1]){for(const L of[0,1])f(B+Mt*.33,U+.425+.47*L,q+.155,.46,.4,vt,1.47),f(B+Mt*.33,U+.439+.47*L,q+.159,.393,.332,vt,.92);d(B+Mt*.098,U+.76,q+.177,.044,.05,"#edb34d",6)}p(B,U+1.55,q+.164,1.17,.25,vt);for(let Mt=-2;Mt<=2;Mt++)d(B+Mt*.204,U+1.719+.11*ye(Mt*1.27),q+.172,.062,.117,"#cf8158",4);for(const Mt of[.21,1.17])x(B,U+Mt,q+.15,1.33,.067,.057,"#eca454")}}}x(E,.184,C+.68,5.83,.36,1.45,"#bc7751");for(let y=-5;y<=5;y++){const B=E+y*.521;f(B,.177,C+1.414,.51,.32,"#d89364",.76+.25*u()),f(B,O-.408,C+.075,.512,.175,"#8f4935"),f(B,O-2.591,C+.381,.47,.086,"#ffd396"),d(B,O-.453,C+.19,.071,.111,"#f3bd78",4)}for(const y of[-1,1])x(E+y*2.92,O*.48,C+.16,.19,O*.94,.31,"#d08453");for(const y of[1,1.31,1.62,1.93,2.24,2.55,2.86,3.17,3.48,3.79,4.1,4.41,4.72])for(const B of[-1,1])f(E+B*2.92,y,C+.325,.2,.025,"#834332");p(E,O-.29,C+.103,5.84,.24,"#ab4632");for(let y=0;y<11;y++){const B=E+(y-5)*.536;x(B,O+.11,C,.395,.45,.34,H),h([B-.2,O+.33,C+.17],[B,O+.55,C+.17],[B+.2,O+.33,C+.17],H)}}function rt(E,C,O,k){S(E,C,O*1.48,O*.91);const N=[.49,.89,1,.96,.75,.48,.48,.63,.63];for(let H=0;H<N.length-1;H++)M([E,O*.246*H,C],[E,O*.246*(H+1),C],N[H]*O,N[H+1]*O,H===3||H===6?"#e9b775":k,12,H===7);b(E,O*1.97+.007,C,.51*O,.002,.51*O,"#532631",12);for(let H=-4;H<=4;H++){const Y=H*.319;d(E+.988*O*me(Y),O*.84,C+O*.982*ye(Y),.077*O,.09*O,"#80342b",4)}}function at(E,C,O,k){const N=k?"#455f75":"#bd3f24",H=k?"#b6ada2":"#ffe9ac",Y=k?"#6d3929":"#693327",y=k?"#e9d8a2":"#ffe0a4",B=3.3;x(E,O*.5,C-1.85,6.03,O,3.68,H),x(E,.34,C,6.33,.69,.42,k?"#736663":"#994430");for(let U=0;U<3;U++){const V=E+(U-1)*1.97;x(V,1.61,C+.05,1.51,2.17,.22,Y),x(V,1.57,C+.19,1.23,1.94,.088,U===1?"#392439":k?"#fab33d":"#145946");for(let W=-1;W<=1;W++)x(V+W*.33,1.58,C+.246,.058,2,.04,Y);if(U!==1){x(V,1.65,C+.27,1.28,.072,.059,Y);for(const W of[-1,1]){const q=V+W*.594;f(q,1.62,C+.32,.285,1.84,Y,1.28);for(let ot=0;ot<8;ot++)f(q,.87+ot*.199,C+.332,.248,.092,k?"#854633":"#964928")}f(V,1.1,C+.309,1.13,.053,Y),f(V,2.12,C+.309,1.13,.053,Y)}else{for(const W of[0,1,2,3]){const q=V-.455+W*.31;f(q,1.57,C+.28,.295,1.93,Y,.76+.5*u());for(const ot of[1.14,2.02])f(q,ot,C+.289,.214,.677,"#3e2422")}d(V-.086,1.54,C+.302,.056,.07,"#ffd17d"),x(V,.34,C+1.982,2.02,.267,.46,k?"#84786d":"#b35c3b"),x(V,.165,C+2.26,2.21,.263,.48,k?"#908579":"#c2794f")}p(V,2.633,C+.352,1.5,.428,Y)}if(k){for(let U=0;U<10;U++)x(E,.41+U*.39,C+.033,6.12,.081,.22,Y);for(let U=0;U<5;U++)for(const V of[-1,1])m(E+V*(2.8-.023*(U%2)),.77+U*.342,C+.02,.14,"#9c8a76",!0);for(let U=-2;U<=2;U++)x(E+U*1.11,3.52,C+.284,.89,1.18,.146,"#ffc163"),x(E+U*1.11,3.52,C+.39,.09,1.18,.08,Y);x(E,2.56,C+.79,6.38,.21,1.99,Y);for(let U=-12;U<=12;U++)x(E+U*.25,3.07,C+1.52,.096,.95,.11,Y);x(E,3.51,C+1.53,6.42,.14,.16,y)}else x(E,.29,C+.9,6.15,.58,1.86,"#c4623e"),x(E,.62,C+.9,6.25,.084,1.97,"#fff3c7");for(const U of[-3,-1,1,3])x(E+U,O/2,C+1.37,.17,O,.2,Y),x(E+U,.78,C+1.37,.33,.4,.35,y),x(E+U,O-.28,C+1.37,.38,.46,.32,Y);for(let U=-7;U<=7;U++){const V=E+.4*U;x(V,O-.148,C+1.78,.132,.14,.416,Y),k||f(V,.307,C+1.842,.39,.392,"#9d482b",.87+u()*.38)}for(const U of[-3,-1,1,3])for(const V of[-1,1]){const W=E+U;xi(U+V*.5)>3.1||h([W,O-.49,C+1.499],[W+.56*V,O-.16,C+1.499],[W,O-.16,C+1.499],Y,1.12)}if(k){x(E-1.74,O+1.36,C-.42,.46,2.24,.54,"#786e69"),x(E-1.74,O+2.49,C-.42,.603,.148,.691,"#465665");for(const U of[-2,1]){f(E+U,3.14,C+1.581,1.08,.571,U<0?"#a34034":"#30716c");for(const V of[2.944,3.018,3.337])f(E+U,V,C+1.59,1.08,.048,"#e2b96e")}}else{for(const U of[-2.81,2.77])g(E+U,.62,C+1.61,.85,"#3e7840");for(let U=-5;U<=5;U++)f(E+U*.523,2.791,C+.121,.428,.14,"#693229");p(E,O-.01,C+.08,6,.46,"#edb074")}const X=k?2.03:1.53;for(const U of[-1,1]){const V=B*(k?.91:.49),W=(q,ot)=>[E+(B+(V-B)*ot)*q,O+X*ot,C-1.12+U*3.18*(1-ot)];if(_(W(-1,0),W(1,0),W(1,1),W(-1,1),N,U===1?1:.76),h(W(U,0),W(U,1),[E+B*U,O,C-1.12-U*3.18],N,.68),U===1){const q=k?10:8,ot=k?17:25,vt=2/ot,Mt=(L,A,j)=>{const st=W(Math.max(-1,Math.min(1,L)),A);return st[1]+=j,st};for(let L=0;L<q;L++)for(let A=0;A<ot+L%2;A++){const j=-1+vt*(A-.5*(L%2)),st=j+vt*.987,Z=L/q,K=(L+.99)/q,_t=k?"#546e81":"#d46137",xt=.73+u()*.48;_(Mt(j,Z,.034),Mt(st,Z,.034),Mt(st,K,.011),Mt(j,K,.011),_t,xt),k||h(Mt(j,Z,.04),Mt(j+vt*.26,Z,.043),Mt(j,K,.029),"#f69a5e",.86+u()*.22)}}for(const q of[-1,1])M(W(q,0),W(q,1),.114,.1,k?"#93b2bd":"#ff9357");M(W(-1,0),W(1,0),.128,.128,Y,4)}x(E,O+X,C-1.12,k?6.26:3.76,.19,.25,k?"#cddedf":"#f28d50")}function it(){x(0,.092,-19.4,36,.082,19.9,"#258c84"),x(0,.26,-25.41,40,.48,12.21,"#32784a");for(let E=-10;E<=10;E++)b(E*1.95,.75,-20.1,2.35,1+l()*.73,1.45,E%2?"#458751":"#67a13e");for(const E of[-1,1])b((E<0?10.76:9.43)*E,.22,-13.01,3.87,.61,3.44,"#55923d");b(2.18,.21,-12.28,1.63,.4,1.34,"#729d3b"),x(-2.16,.146,-11,8.64,.034,3.11,"#41a999"),x(-2.44,.14,-14.36,12.61,.026,1.25,"#207f7b"),F(.177,-9.93,6.84,["#d7ffca","#77e0c1","#238479","#a2e8bf"],-7.92,1.18),w(-2.45,-13.56,2.54,!1);for(let E=0;E<43;E++){const C=-8.54+u()*8.99,O=-12.07-6.6*u(),k=.049+u()*.17;b(C,.184,O,k,.006,k*.71,E%2?"#68a251":"#477e42",6),E%7===0&&b(C,.215,O,k*.44,.11,k*.36,"#ffd6bf",5)}for(const E of[-7.52,-6.24,1.15,1.73])b(E,.212,-10.93,.96,.29,.71,"#3c693e"),g(E,.41,-10.85,1.13,"#659632");for(let E=0;E<16;E++){const C=-8.8+1.08*E;h([C,.16,-19.13],[C+.6,.17,-19.14],[C+.38,.36,-16+u()],"#315d50")}for(let E=-5;E<6;E++)R(E*2.4,-22,3.4+l()*2.29,"#40824d"),E%2===0&&I(E*2.9,-20.9,5.2+l()*2.61,1);at(5.13,-12.13,3.18,!1),I(-7.31,-12.91,5.18,1.55),I(1.51,-12.4,6.12,-1.11);for(const E of[-8,-6.49,1.51,8.33])T(E,-10.6,2.32);for(let E=-4;E<5;E++)x(.44+E*.287,.23,-10.51,.27,.14,2.29,"#885334");for(const E of[-1,1])M([.44+E*1.29,0,-11.62],[.44+E*1.29,.86,-11.62],.092,.094,"#623c29")}function gt(E){x(0,.28,-16,32,.49,10,"#da9623"),x(0,.73,-17,32,.6,9.7,"#f2b739");const C=n.length;for(let O=0;O<390;O++){const k=l()*24-12,N=-11.4-l()*3.65,H=1.14+l()*.62;if(xi(k-E)<3.43)continue;const Y=c(["#ac792d","#da9d38","#e3b04b","#ffdf80"]),y=[k,.31,N],B=[k+.19,H,N];h(y,[k-.08,.31,N],B,"#b49123"),h(y,[k-.23,H*.66,N],[k+.03,H*.47,N],Y),_([k+.08,H-.35,N],[k+.222,H-.19,N],[k+.276,H+.11,N],[k+.14,H-.086,N],Y)}a||t?.take("wheat",n,s,C);for(let O=0;O<7;O++){const k=-9+O*3.2;x(k,.61,-10.71,.16,1.3,.2,"#723923");for(const N of[.39,.87])x(k+1.6,N,-10.79,3.25,.086,.1,"#a36635")}}function ut(E,C){S(E,C,2.18,1);for(const O of[-1,1]){M([E-1.76,.81,C+O*.79],[E+1.76,.81,C+O*.79],.11,.11,"#7a3724"),M([E+O*1.76,.81,C-.8],[E+O*1.76,.81,C+.8],.11,.11,"#963b26");for(const k of[-1,1]){const N=E+O*1.76,H=C+k*.79;M([N,0,H],[N,1.06,H],.115,.14,"#974626");for(let Y=0;Y<3;Y++)M([N,.22+Y*.29,H],[N,.33+Y*.29,H],.14,.14,"#f6b449")}}for(let O=-11;O<=11;O++){const k=E+O*.143;for(let N=-5;N<=5;N++){const H=(xi(O)+xi(N))%6,Y=.86-(1-(O/12)**2)*(1-(N/6)**2)*.11;_([k-.074,Y,C+N*.143-.076],[k+.074,Y,C+N*.143-.076],[k+.074,Y,C+N*.143+.076],[k-.074,Y,C+N*.143+.076],["#ec3549","#f3ae38","#eddf9b","#137d85","#12606a","#ffc043"][H])}}for(let O=-10;O<=10;O++)f(E+O*.15,.82,C+.912,.145,.146,O%3===0?"#ffe89b":O%3===1?"#c32749":"#157269");x(E+1.18,1,C,.62,.32,1.28,"#bd2f53");for(const O of[-.46,.46])x(E+1.18,1,C+O,.639,.334,.056,"#ffbd48")}function wt(E,C){x(E,1.86,C-1.4,6.5,3.72,3,"#dca369");for(const O of[-1,1])m(E+O*2.84,2.53,C+.108,.21,"#b16341"),m(E+O*1.07,.94,C+.108,.178,"#ae643e");for(let O=-5;O<=5;O++)f(E+O*.546,3.596,C+.203,.48,.163,"#7a4531");p(E,3.59,C+.119,6.42,.456,"#df8d4c"),x(E-1.23,4.404,C-1.75,3.243,1.604,2.22,"#be7052"),x(E-1.23,5.242,C-1.75,3.47,.198,2.55,"#f0d59a"),p(E-1.2,5.125,C-.618,3.18,.24,"#cb7752");for(let O=0;O<7;O++)f(E-2.55+.427*O,4.636,C-.619,.264,.27,"#603f30");for(const O of[3.92,4.08,4.24]){f(E,O,C+.219,6.47,.019,"#873f2e");for(let k=0;k<15;k++)f(E-3.17+k*.43+(O===4.08?.19:0),O+.079,C+.222,.019,.14,"#743c2c")}x(E,3.77,C-1.4,6.87,.19,3.6,"#fff2be"),x(E,4.09,C,6.56,.52,.41,"#b45834"),x(E,.38,C+.09,6.48,.76,.25,"#ae4627");for(const O of[-1,0,1]){const k=E+2.13*O;x(k,1.61,C+.15,1.59,2.67,.17,"#ffe4a0"),x(k,1.53,C+.28,1.27,2.54,.18,"#146069");const N=O===1?"#344c48":"#2f7972";for(let H=-2;H<=2;H++)f(k+H*.24,1.56,C+.42,.223,2.42,N,.73+.51*u());for(const H of[-1,1])f(k+.286*H,1.01,C+.451,.061,1.01,"#153e39",1,-H*.44),d(k+.091*H,1.32,C+.445,.043,.069,"#d5a764",6);p(k,2.767,C+.433,1.24,.24,N);for(const H of[.48,1.53,2.44])x(k,H,C+.428,1.24,.073,.088,"#13585a");for(const H of[-1,1])h([k+H*.18,3.27,C+.13],[k,3.1,C+.13],[k,3.44,C+.13],"#fff9bf")}x(E,.149,C+.55,6.5,.298,1.1,"#bf6b46")}function kt(){for(let E=0;E<3;E++){const C=-37+E*6.3,O=[["#8aa8c6","#7493b9"],["#6b91ad","#4e7394"],["#436f81","#3a6076"]][E];for(let k=-5;k<=5;k++){const N=k*8+l()*3-1,H=6+l()*6,Y=(9.5+l()*4.36)*(1-E*.294),y=C+l()*.71,B=[N,Y,y],X=[N+.72-Y*.17,Y*.61,y+1.65],U=[N+1.63,-1,y+2];for(const V of[-1,1]){let W=B;for(let q=1;q<=6;q++){const ot=q/6,vt=[N+H*ot*V,Y*(1-ot)+(.7-u()*1.5)*me(ot*C3),y+u()*.5],Mt=O[V<0?0:1];if(h(W,vt,X,Mt,.86+u()*.27),!E&&q<4){const L=(j,st)=>[j[0]+(X[0]-j[0])*st,j[1]+(X[1]-j[1])*st,j[2]+(X[2]-j[2])*st+.034],A=V<0?"#fcf9e9":"#cbdfee";h(L(W,0),L(vt,0),L(W,.88-.224*q),A),h(L(W,.25),L(vt,.42-.118*q),L(vt,0),A)}W=vt}h(X,W,U,O[V<0?0:1],.9),h(X,[W[0]*.39+N*.61,.44,y+2.21],U,O[1],.88)}}}}function Xt(E,C,O){const k=n.length,N=C<-16;M([E,.012,C],[E,O*.96,C],O*.026,.016,"#4e3f33",5,!1);for(let H=0;H<6;H++){const Y=O*(.234-H*.031),y=O*(.201+H*.125),B=c(["#225a50","#1b6559","#174c43","#39715f"]),X=Array.from({length:18},l);if(N){const U=[E,y+O*.276,C],V=W=>[E+W*Y*(.75+X[W+1]*.41),y,C-.34*Y];h(U,V(-1),[E,y-Y*.41,C+Y*.8],B,1.29),h(U,V(1),[E,y-Y*.41,C+Y*.8],B,.84),h(U,V(-1),V(1),B,.67);continue}for(let U=0;U<8;U++){const V=U*ni/8+H*2.39,W=Y*(.74+.4*X[U]),q=.69-.31*ye(V),ot=(j,st,Z)=>[E+ye(V)*W*j+me(V)*W*st,y+O*Z,C+me(V)*W*j-ye(V)*W*st],vt=ot(.02,0,.194),Mt=ot(1.11,0,.012+X[U+8]*.053),L=ot(.672,-.43,.01),A=ot(.79,.387,-.009);h(vt,L,Mt,B,q*1.66),h(vt,Mt,A,B,q*1.21),h(L,Mt,ot(.913,-.31,-.048),B,q*.88),h(A,L,ot(.07,0,.029),B,q*.63)}}!a&&C>-16&&t?.take("cedar",n,s,k,E,O,C)}function te(){if(!a)z();else{for(let E=-4;E<=4;E++){const C=E*2.62;E%2===0&&I(C,-13-l(),4.6+l()*2.24,E%3?-1.16:1.73);for(let O=0;O<6;O++)v(C+l()*2,.62,-14-l(),1.42,1.27,1.33,c(["#257450","#5e9049","#8b9d3f"]),6)}$(-3,-11.82,"#f1573e"),$(3.55,-11.93,"#12a9ad")}}for(a=0;a<4;a++){if(i===1||i===4)for(const E of[-14,12]){const C=4.51+l()*1.29,O=n.length;for(let k=-3;k<=3;k++)b(E+k*1.86,C+ye(k)*.48,-35,3.26,.76+.32*ye(k),1.64,"#ffffeb");a||t?.take("cloud",n,s,O,E)}for(let E=0;E<Do;E++){const C=((E+.5)*Ms-fe)/Ae,O=-11.389999999999999/Ae,k=Xr/Ae,N=.98+l()*.04,H=c(e.rim);x(C,k/2,O,(Ms-.014)/Ae,k,.38/Ae,H);const Y=(Ms/2-.037)/Ae;if(_([C-Y,k+.012,O-.154/Ae],[C+Y,k+.012,O-.154/Ae],[C+Y,k+.012,O+.154/Ae],[C-Y,k+.012,O+.154/Ae],H,1.19*N),i===1)for(const y of[-.31,.31])b(C+y,k+.02,O,.034,.009,.036,"#664835");if(E%3===0){const y=C+l()*.42;for(let B=0;B<4;B++)b(y+l()*.51,.046,-8.37-l()*.26,.089,.062,.063,c(e.rim))}}if(!a&&(i===4||i===5)){x(0,.013,-8.83,25,.044,1.22,i===5?"#867b71":"#c28246");for(const E of[-1,1]){x(E*11.42,1.21,-8.22,4.65,2.42,.23,i===5?"#787981":"#ac5438"),x(E*11.42,2.42,-8.22,4.77,.13,.27,i===5?"#9ea4a8":"#deb061"),m(E*10.121,1.56,-8.09,.398,i===5?"#6f6866":"#a65332",i===5),m(E*9.668,.251,-8.09,.282,i===5?"#6e7068":"#ac552f",i===5);for(let C=0;C<6;C++)v(E*(9.38+C*.72),2.39,-8.69,.85,.62+.34*ye(C*2),.63,C%2?"#467248":"#65964a",6)}}if(i===1&&te(),i===2){for(let E=-1;E<=1;E++)Q(6*E,-12.31-xi(E)*.48,5.48+xi(E)*.41,E%2?"#c65a42":"#ed8952"),E%2&&nt(6*E,-13,5.9,2.22);for(const E of[-1,1]){x(E*11,2.82,-13.65,4.15,5.64,2,"#e98148"),x(E*11,5.64,-13.65,4.39,.32,2.26,"#ffc677");for(const C of[.58,2.53,5.16])x(E*11,C,-12.55,4.14,.11,.22,"#ffbe79");for(const C of[1.56,3.86]){x(E*10.55,C,-12.54,1.91,1.46,.17,"#ffbe79"),x(E*10.55,C,-12.42,1.66,1.23,.17,"#943337");for(let O=-3;O<=3;O++)for(let k=-2;k<=2;k++){const N=E*10.55+O*.214,H=C+k*.21;_([N-.083,H,-12.31],[N,H+.087,-12.31],[N+.083,H,-12.31],[N,H-.087,-12.31],"#ffd487")}}}for(const[E,C]of[[-3.95,.55],[2.49,.38],[6.63,.64]])rt(E,-9.83,C,E===2.49?"#a64e2d":"#bf5230"),rt(E+.88,-9.51,.303,"#247875");for(const E of[-1,1]){for(const C of[1.02,2.14,2.9,4.95])m(E*(C>2?9.43:11.69),C,-12.617,.33,"#c6724c",!0);for(let C=0;C<14;C++){const O=.37+.36*C;f(E*11,O,-12.628,4.13,.012,"#be633a")}g(E*8.62,.08,-10.26,1.85,"#698242"),g(E*8.16,.03,-9.87,1.08,"#748944")}}if(i===3)if(a%2===0)it();else for(let E=-1;E<=1;E++)at(E*7.34,-12.34,3.1,!1),I(E*7+3,-14.1,5.07,-.94),T(E*7+3,-10.99,2.74);if(i===4){gt(a%2?3.74:-6.26);for(let E=-3;E<=3;E++)R(E*5,-18-l()*4,2.6+l()*3,"#69864d");for(let E=-6;E<=6;E++)v(E*2.1,1.63,-22.4,2.1,.64+u()*1.31,1.23,"#889348",6);wt(a%2?3.74:-6.26,-12.12),ut(a%2?-1.92:2.89,a?-9.94:-10.39);for(let E=0;E<3;E++){const C=a%2?-6.3:7.14;for(let O=0;O<34;O++){const k=ni*O/34,N=1.33-E*.13,H=(y,B)=>[C+ye(k+B)*(N-.14*y),E*.61+y,Y+me(k+B)*(N-.14*y)],Y=-11.15;h(H(.6,0),H(.062,.07),H(-u()*.097,-.036),O%3?"#cb8825":"#ffcb5f")}M([C,E*.61,-11.15],[C,(E+1)*.61,-11.15],1.32-E*.13,1.2-E*.13,"#dfa33a"),M([C,E*.61+.22,-11.15],[C,E*.61+.31,-11.15],1.35-E*.13,1.34-E*.13,"#995432")}}if(i===5){if(kt(),!a)for(const E of[-8.7,6.7]){const C=n.length;for(let O=-4;O<=4;O++)b(E+O*1.39,6.18+ye(O*.73)*.43+(E<0?.21:-1.05),-23.54+O*.14,2.81,.45+.22*ye(O*1.9),1.54,"#cfe4ef",7);t?.take("cloud",n,s,C,E)}for(const E of[-9,-7,-5.18,-2.73,-1.32,2.78,5.45,8.65])g(E,.59,-10.87,.87+u()*.62,"#53804b",7);for(const E of[-7.05,6.3])for(const C of[-1,1])v(E+C,.85,-11.72,.77,.83,.71,"#426747",7);x(0,.094,-22.3,31,.16,23.9,"#6b9282");for(let E=-7;E<=7;E++)b(E*1.85,.312,-15.4,2.45,1.04+l()*.34,2.17,E%2?"#48786a":"#52847b");for(let E=-6;E<=6;E++)Xt(E*2.32,-18.7-l()*2,2.2+l()*2.7);at(a%2?5.53:-6.67,-13.35,4.42,!0);for(const E of a%2?[-8,-4,-2.34,10.05]:[-11.26,-2.11,4.12,6.23,7.46])Xt(E,-12.74-l()*1.4,4+l()*2.77);x(.18,.384,-10.304,22.18,.768,.503,"#4d4f54");for(let E=-12;E<=12;E++)for(let C=0;C<3;C++){const O=E*.87+.4*(C%2),k=.13+.26*C,N=c(e.rim);f(O,k,-10.037,.854,.25,N,.86+u()*.19),C===2&&_([O-.43,.78,-10.56],[O+.43,.78,-10.56],[O+.43,.78,-10.036],[O-.43,.78,-10.036],N,1.19);const H=O+.23-u()*.56;(E+C)%2===0&&f(H,k,-10.028,.021,.23,"#514f53",1,.039),C===2&&f(O,.742,-10.031,.824,.037,"#a99f95")}}if(i!==1&&i!==5)for(let E=0;E<7;E++){const C=l()*17-8.5,O=(a?-8.65:i===4?-10.69:i===3?-9.78:-10.32)-l()*.37;if(!(i===4&&C>0&&C<5||i===3&&C>-5.8&&C<1.27)){S(C,O,.55,.32);for(let k=0;k<10;k++){const N=k*2.4;h([C-.12,.03,O],[C+.13,.03,O],[C+.54*ye(N),.25+l()*.48,O+.51*me(N)],c(["#427949","#6d8e2b","#acc535"]))}for(let k=0;k<4;k++)b(C+.33*ye(k*1.7),.32+l()*.25,O+.16*me(k*1.7),.106,.118,.118,k%2?"#f64c63":"#ffc735",5)}}}const Ht=new Be;return Ht.setAttribute("position",new pe(n,3)),Ht.setAttribute("color",new pe(s,3)),Ht.scale(Ae,Ae,Ae),Ht.computeVertexNormals(),Ht}const Fi=i=>typeof i=="number"&&Number.isSafeInteger(i)&&i>0?i:0;class L3{constructor(t=null){P(this,"bag",h0.map(()=>0));P(this,"stars",[0,0,0]);P(this,"round",0);P(this,"muted",!1);P(this,"music",ho);P(this,"sfx",fo);P(this,"arena",0);P(this,"skin",0);P(this,"stage",0);P(this,"cups",0);P(this,"run",0);P(this,"day","");P(this,"best",0);try{const e=JSON.parse(t||"{}");this.bag=this.bag.map((n,s)=>Fi(e.bag?.[s])),this.stars=this.stars.map((n,s)=>Math.min(3,Fi(e.stars?.[s]??e.done?.[s]))),(!e.version||e.version<5)&&this.stars.forEach((n,s)=>{n&&(this.bag[s+3]=Math.max(this.bag[s+3],1))}),this.round=Fi(e.round),this.muted=!!e.muted,this.music=uo(e.music,ho),this.sfx=uo(e.sfx,fo),this.arena=ud(e.arena),this.equip(Fi(e.skin)),this.stage=Math.min(Fi(e.stage),ha.length),this.cups=Fi(e.cups),this.run=Fi(e.run),this.day=typeof e.day=="string"?e.day:"",this.best=Math.min(Fi(e.best),3)}catch{}}encode(){const{bag:t,stars:e,round:n,muted:s,music:r,sfx:o,arena:a,skin:l,stage:c,cups:h,run:f,day:p,best:m}=this;return JSON.stringify({bag:t,stars:e,round:n,muted:s,music:r,sfx:o,arena:a,skin:l,stage:c,cups:h,run:f,day:p,best:m,done:e.map(v=>+!!v)})}newCup(){this.stage=0,this.run++}equip(t){return t===0||this.bag[t-1]>0?(this.skin=t,!0):!1}}const jr=["Common","Uncommon","Rare","Epic","Legendary","Mythical"],Zr=["#d7e1e6","#97e9a8","#7fd7ff","#dab2ff","#ffcb50","#ff99ae"],I3=[["Cat's Eye","#dea72a","#0b9068"],["Lemon Drop","#ffc918","#ffff82"],["Ink Swirl","#115ec7","#e9fbff"],["Cherry Glass","#bd1430","#ff7550"],["Sea Glass","#5bc3bc","#dcfff0"],["Peacock Feather","#068983","#ffd04a"],["Terracotta Twist","#b44628","#ffe2b1"],["Jungle Vine","#07623c","#83eb66"],["Honeycomb","#bf5f0c","#ffda48"],["Coral Reef","#1198a2","#ff7380"],["Goan Azure","#008aa8","#bbffef"],["Desert Rose","#ce6860","#ffd399"],["Backwater Pearl","#039565","#fdffe4"],["Golden Harvest","#ba711b","#ffdf64"],["Himalayan Quartz","#75b6dc","#f7fbff"],["Thunderheart","#461499","#ce85ff"],["Ember Core","#911410","#ff8817"],["Abyssal Spiral","#091b5d","#3dbbff"],["Aurora Ribbon","#4565be","#91ffb7"],["Sunburst","#d15911","#ffdb46"],["Dragon's Breath","#870c35","#ff9030"],["Midnight Lotus","#291047","#df78ff"],["Celestial Compass","#082c81","#ffda66"],["Eclipse Crown","#19162c","#ffbc2f"],["The Maharaja","#006355","#ffcd4f"],["The Sea's Promise","#007698","#54ffe1"],["The Mirage Heart","#c04610","#ffca44"],["The Monsoon Seed","#025549","#a4ff70"],["The Harvest Flame","#811929","#ff9326"],["The Silent Star","#162562","#8cddff"]],D3=[["Goa","Years after a young fisherman lost his favourite marble to the tide, it washed ashore. A tiny ocean rolled inside, with a luminous sea turtle riding the curl."],["Rajasthan","A glassmaker caught a grain of golden light in a desert mirage. A little fox still chases it through the amber sand."],["Kerala","A buried marble slept under a tree through a hundred storms. When the roots gave it back, it held a forest, fireflies and a single emerald frog."],["Punjab","A village champion entered a tournament with her last marble. Each victory lit another spark until a stag of fire raised its golden antlers above the wheat."],["Himachal Pradesh","A child found a piece of night sky resting in the snow and polished it into glass. A silver-blue snow leopard walks between the stars."]],se=I3.map(([i,t,e],n)=>({name:i,shell:t,core:e,id:n,tier:Math.floor(n/5)})),ia=[{name:"First strike",task:"Win a solo match.",gold:45,id:-1},{name:"Street regular",task:"Win five solo matches.",gold:90,id:19},{name:"Night hunter",task:"Finish a Hard Marble Hunt.",gold:125,id:23},{name:"Crowned",task:"Win the Street Cup.",gold:160,id:24},{name:"Last marble standing",task:"Win a Cup match from an empty bank against a full one, then win that Cup.",gold:240,id:28},{name:"Written in stars",task:"Get three stars on all three mastery challenges.",gold:220,id:29},{name:"Morning ritual",task:"Clear the daily shot.",gold:30,id:-1},{name:"Across India",task:"Win a solo match on each of the six courts.",gold:140,id:-1}],Xi=[6,11,14,5,7,9],ao=[45,70,105],Ho=[30,65,125,220,380],rh=i=>Math.floor(Date.parse(i+"T00:00:00Z")/864e5);function sr(i,t){return Re(new Date((rh(i)+t)*864e5))}function Qi(i=Re()){const t=rh(i),e=[t%3,3+t%2,5+t%5,10+(t+2)%5,15+t%4,20+t%3],n=t%3===0,s=n?26:10+(t+4)%5;return{day:i,stock:e,trade:s,cost:n?2:1}}function sa(i=Re()){const t=rh(i),e=[];function n(r,o,a,l,c,h){e.push({key:i+"-"+l,day:i,name:r,arena:o,style:a,prize:l,level:c,legs:h})}n(["Ravi","Nila","Dev","Kavi"][t%4],1+t%5,t%3,3+t%7,0,1),n(["Rani","Isha","Amar"][(t+1)%3],1+(t+2)%5,(t+1)%3,10+(t+2)%5,1,1);const s=[15,16,17,18,20,21,22][t%7];return n(["Neel","Meera","Arun","Zoya","Gita"][t%5],1+(t+3)%5,(t+2)%3,s,2,s<20?1:2),t%4===0&&n("Beach Collector",1,2,25,2,2),t%4===2&&n("Rainkeeper",3,0,27,2,3),e}function U3(i,t=Re()){const e=ia.find(o=>o.id===i);if(e)return"Achievement · "+e.task;const n=i>=25,s=[];i<3&&s.push("Starter team"),Xi.includes(i)&&s.push(Xi.indexOf(i)<3?"Cup stage "+(Xi.indexOf(i)+1):"Trick "+(Xi.indexOf(i)-2)+" clear");const r=o=>o?"on "+sr(t,o)+" UTC":"today";for(let o=0;o<=7;o++){const a=sr(t,o),l=Qi(a);if(l.trade===i&&i===26){s.push("Merchant · trade two spare copies of one design "+r(o));break}if(!n&&l.stock.includes(i)){s.push("Gold store · "+Ho[se[i].tier]+" gold "+r(o));break}}for(let o=0;o<=7;o++){const a=sa(sr(t,o)).find(l=>l.prize===i);if(a){s.push("Defeat "+a.name+" · "+a.legs+" stage"+(a.legs===1?"":"s")+" "+r(o));break}}return s.join(" · ")}const Dr=i=>typeof i=="number"&&Number.isSafeInteger(i)&&i>0?i:0,Ff=i=>typeof i=="string"&&/^\d{4}-\d\d-\d\d$/.test(i)?i:"",qa=[2,1,7,11,10,0,12],Of=["Starter","Earlier edition","Gold store","Merchant","Solo match","Street Cup","Trick shot","Marble Hunt","Achievement"];class dd extends L3{constructor(e=null,n=Re()){super(e);P(this,"owned",se.map(()=>0));P(this,"first",se.map(()=>null));P(this,"lineup",[0,1,2]);P(this,"gold",0);P(this,"wins",0);P(this,"titles",ia.map(()=>!1));P(this,"courts",0);P(this,"expert",!1);P(this,"recovery",!1);P(this,"recoveredCup",!1);P(this,"tour",{});P(this,"receipts",new Set);P(this,"lastReward",[]);P(this,"goals",[1,5,1,1,1,9,1,6]);let s;try{s=JSON.parse(e||"{}")||{}}catch{s={}}if(s.version===5||s.version===6){this.owned=this.owned.map((o,a)=>Dr(s.owned?.[a])),this.first=this.first.map((o,a)=>{const l=s.first?.[a];return this.owned[a]?{from:Of.includes(l?.from)?l.from:Of[1],day:Ff(l?.day)}:null}),this.gold=Dr(s.gold),this.wins=Dr(s.wins),this.courts=Dr(s.courts)&63,this.expert=!!s.expert,this.recovery=!!s.recovery,this.recoveredCup=!!s.recoveredCup,this.titles=this.titles.map((o,a)=>!!s.titles?.[a]);for(const[o,a]of Object.entries(s.tour??{}))/^\d{4}-\d\d-\d\d-\d{1,2}$/.test(o)&&(this.tour[o]=Math.min(Dr(a),3));if(Array.isArray(s.receipts))for(const o of s.receipts)typeof o=="string"&&this.receipts.add(o)}else this.bag.forEach((o,a)=>{o&&this.add(qa[a+1],"Earlier edition","",o)}),this.skin&&this.owned[qa[this.skin]]&&(this.lineup=[qa[this.skin],...[0,1,2].filter(o=>o!==qa[this.skin]).slice(0,2)]);for(const o of[0,1,2])this.owned[o]||this.add(o,"Starter",n);const r=s.lineup;Array.isArray(r)&&r.length===3&&r.every(o=>Number.isInteger(o)&&this.owned[o]>=r.filter(a=>a===o).length)&&(this.lineup=r.slice()),this.day=Ff(this.day),this.check(n),this.lastReward=[]}encode(){const{gold:e,wins:n,owned:s,first:r,lineup:o,courts:a,expert:l,recovery:c,recoveredCup:h,tour:f,titles:p}=this;return JSON.stringify({...JSON.parse(super.encode()),version:6,gold:e,wins:n,owned:s,first:r,lineup:o,courts:a,expert:l,recovery:c,recoveredCup:h,tour:f,titles:p,receipts:[...this.receipts]})}newCup(){super.newCup(),this.recovery=!1}add(e,n,s,r=1){var o;(o=this.first)[e]??(o[e]={from:n,day:s}),this.owned[e]+=r,this.lastReward.push(e)}outfit(e,n){if(![0,1,2].includes(e)||!this.owned[n])return!1;const s=this.lineup.indexOf(n);return this.lineup.filter(r=>r===n).length>=this.owned[n]&&(this.lineup[s]=this.lineup[e]),this.lineup[e]=n,!0}spare(e){return(this.owned[e]??0)-Math.max(1,this.lineup.filter(n=>n===e).length)}buy(e,n=Re()){const s=Ho[se[e]?.tier];return!Qi(n).stock.includes(e)||!s||s>this.gold?!1:(this.gold-=s,this.add(e,"Gold store",n),!0)}trade(e,n,s=Re()){const r=Qi(s);return e===n||r.trade!==n||this.spare(e)<r.cost?!1:(this.owned[e]-=r.cost,this.add(n,"Merchant",s),!0)}leg(e){return Math.min(this.tour[e.key]||0,e.legs)}values(){return[this.wins,Math.min(this.wins,5),+this.expert,this.cups,+this.recoveredCup,this.stars.reduce((e,n)=>e+n,0),+!!this.best,this.courts.toString(2).split("1").length-1]}check(e){const n=this.values(),s=[];return ia.forEach((r,o)=>{n[o]<this.goals[o]||this.titles[o]||(this.titles[o]=!0,this.gold+=r.gold,s.push(r.name),r.id>=0&&this.add(r.id,"Achievement",e))}),s}record(e,n=e.receipt,s=1,r=this.arena,o=Re()){if(this.lastReward=[],e.phase!=="end"||this.receipts.has(n)||e.mode==="local"||e.mode==="lesson")return"";if(this.receipts.add(n),e.timed&&this.round++,e.winner!==0)return"No gold earned. Your collection is safe.";const a=this.gold;if(e.mode==="solo"&&(this.courts|=1<<ud(r),this.gold+=ao[s]??ao[1],this.add(3+this.wins%7,"Solo match",o),this.wins++),e.mode==="cup"&&this.stage===e.trial&&this.stage<3&&(this.gold+=[45,70,105][this.stage],this.recovery||(this.recovery=e.comeback),this.add(Xi[this.stage++],"Street Cup",o),this.stage===3&&(this.cups++,this.recoveredCup||(this.recoveredCup=this.recovery))),e.hunt){const c=e.hunt;this.leg(c)===e.leg&&e.leg<c.legs&&(this.tour[c.key]=e.leg+1,this.gold+=ao[e.opponent.level],this.leg(c)===c.legs&&(this.add(c.prize,"Marble Hunt",o),this.expert||(this.expert=c.level===2)))}e.mode==="trial"&&(this.stars[e.trial]||this.add(Xi[3+e.trial],"Trick shot",o),this.stars[e.trial]=Math.max(this.stars[e.trial],e.stars)),e.daily&&e.daily.day>=this.day&&(this.day!==e.daily.day&&(this.day=e.daily.day,this.best=0),this.best=Math.min(this.best||4,4-e.stars));const l=this.check(o);return[this.gold>a?"+"+(this.gold-a)+" gold":"",...this.lastReward.map(c=>se[c].name+" ×"+this.owned[c]),...l.map(c=>"★ "+c)].filter(Boolean).join(" · ")}}const{sin:Jt,cos:Ce,PI:_s}=Math,gn=_s*2;class N3{constructor(t){P(this,"c");this.c=t}path(t,e="",n="",s=1){const r=this.c;r.beginPath(),t.forEach(([o,a],l)=>l?r.lineTo(o,a):r.moveTo(o,a)),e&&(r.closePath(),r.fillStyle=e,r.fill()),n&&(r.lineWidth=s,r.strokeStyle=n,r.stroke())}curve(t,e="",n="",s=1){const r=new Path2D(t),o=this.c;e&&(o.fillStyle=e,o.fill(r)),n&&(o.strokeStyle=n,o.lineWidth=s,o.stroke(r))}oval(t,e,n,s,r,o=0,a="",l=1){const c=this.c;c.beginPath(),c.ellipse(t,e,n,s,o,0,gn),r&&(c.fillStyle=r,c.fill()),a&&(c.strokeStyle=a,c.lineWidth=l,c.stroke())}line(t,e,n,s){this.path([t,e],"",s,n)}dot(t,e,n){this.oval(...t,e,e,n)}grad(t,e,n,s,...r){const o=this.c.createLinearGradient(t,e,n,s);return r.forEach((a,l)=>o.addColorStop(l/(r.length-1),a)),o}light(t,e,n,...s){const r=this.c.createRadialGradient(t,e,0,t,e,n);return s.forEach((o,a)=>r.addColorStop(a/(s.length-1),o)),r}glow(t,e,n,s){this.oval(t,e,n,n,this.light(t,e,n,s,s.slice(0,7)+"00"))}spark(t,e,n,s="#fffdd1"){this.glow(t,e,n*2.6,s+"69"),this.path(Array.from({length:8},(r,o)=>[t+Ce(o*_s/4)*n*(o%2?.19:.77),e+Jt(o*_s/4)*n*(o%2?.19:1)]),s)}at(t,e,n,s){const r=this.c;r.save(),r.translate(t,e),r.rotate(n),s(),r.restore()}}function k3(i,t,e,n){const s=i.c,r=t===25,o=t===26,a=t===27,l=t===28,c=r?"#75ffff":o?"#fff09c":a?"#c8fc74":l?"#ffb329":"#9ddcff",h=n*.7;s.save(),s.beginPath(),s.arc(0,0,87,0,gn),s.clip(),i.oval(0,0,91,91,i.grad(0,-85,0,87,...r?["#092154","#047f9e","#23d6b5","#073051"]:o?["#651735","#f16c1c","#ffb22e","#871729"]:a?["#062138","#048368","#34892a","#062645"]:l?["#3b0c35","#c12411","#f19121","#54102a"]:["#0f1234","#2a4586","#5c93c1","#1a2d64"]));const f=-33+21*Jt(n),p=-43+3*Ce(h);if(i.glow(f,p,49,c+"a0"),!a&&!r&&i.oval(f,p,o?17:12,o?17:12,"#fff5c9"),r||a)for(let g=0;g<6;g++)i.path([[-90+g*34,-87],[-78+g*34,-87],[-32+g*31+Jt(e+g)*12,43],[-55+g*31,43]],"#c6ffe81a");if(a)for(let g=0;g<15;g++){const d=(g%2?1:-1)*(47+g*3.3)+12*Jt(h+g),u=-58+g*7.2;i.line([d*1.42,82],[d,u],3,"#113a3f"),i.oval(d,u,18,6,g%2?"#0d5842":"#0a7060",.74*Jt(g+e*.7),"#65a745",.8)}if(!r&&!a)for(let g=0;g<3;g++){const d=[[-99,87]];for(let u=-7;u<=7;u++){const _=u*16+10*Jt(h+g),x=(o?19:l?16:6)+g*12+(o?Jt(u*.72+g+Jt(e*.4)*.7)*15:Jt(u*3.7+g)*16)-Math.abs(_)*.31;d.push([_,x]),!o&&!l&&i.path([[_,x],[_+8,x+10],[_-8,x+5]],"#b2dbff")}d.push([99,87]),i.path(d,(o?["#fb9134","#d3551e","#903232"]:l?["#b34523","#963029","#6d1821"]:["#4e6ba0","#2a427b","#1f2f6d"])[g])}if(r){for(let g=0;g<4;g++)i.at(-7+6*Jt(e+g+h),g*9-13,0,()=>{i.curve("M-100 7Q-52 70 1 40C82 12 46 -63 14 -26C27 -82 103 -57 96 6L100 93H-99Z",g===0?"#d9fff8":g===1?"#48fbe1":g===2?"#0abda4":"#027790","#abfff7",1)});for(let g=0;g<21;g++){const d=Jt(g*7.71+h)*72,u=74-(g*61+e*9)%148;i.oval(d,u,1+g%4,1+g%4,"#a5fffc1c",0,"#99ffffb0",.68)}}if(a)for(let g=0;g<4;g++){const d=(g-1.5)*39+Jt(e+g+h)*5,u=36+g%2*16+2*Ce(e+g);i.oval(d,u+5,30,11,"#043432",-.12),i.oval(d,u,30,10,"#9fc83c",-.12,"#e1f480",1),i.line([d,u],[d+26,u-4],1.5,"#519948")}if(l)for(let g=0;g<45;g++){const d=-88+4*g+Jt(h)*8,u=48-22*Ce(g*2.67)-.21*Math.abs(d),_=4*Jt(e*1.77+d*.051);i.line([d,90],[d+_,u],1,"#f2a434");for(let x=0;x<5;x++)i.oval(d+_+(x%2?1:-1),u+x*2,1.1,3,g%2?"#ffc762":"#ec7422",x%2?.54:-.54)}if(!r&&!o&&!a&&!l&&(i.curve("M-93 21 Q-72 37 -18 28 T94 33 V90 H-93Z","#79bde1"),i.curve("M-93 44 Q-50 26 4 38 T94 21 V90 H-93Z","#c5e8ff")),o)for(let g=0;g<3;g++)i.oval(0,17+g*11,79-g*6,14,"",-.2+.11*Jt(e*1.5+g+h),"#ffce66",1.1);const m=l?10*Jt(e*.88):a?16*Jt(e*1.23-.14):7*Jt(.93*e),v=a?-26*Math.pow(Math.max(0,Jt(e*2.46)),1.36):r?7*Jt(e*1.7):l?4*Ce(e*.88):1.7*Ce(e*(o?8:5));if(s.save(),s.translate(m+Jt(n)*6,v+(a?7:0)),s.scale((l?.83+.075*Ce(.88*e):.93)*(.9+.1*Ce(n)),l?.87+.075*Ce(.88*e):.93),s.rotate(.06*Jt(n)+(r?-.29+.08*Jt(e):0)),s.shadowColor=c,s.shadowBlur=s.canvas.width*.029,i.glow(0,-2,59,c+"a4"),s.shadowBlur=0,r?F3(i,e):a?O3(i,e):z3(i,t,e,n),s.restore(),r||o)for(let g=0;g<3;g++){const d=54+Jt(e*1.56+h+g)*6+g*5;i.curve("M-91 "+d+" Q-38 "+(d+24)+" 0 "+d+" T94 "+(d-21),"",g===0?c:"#ffffc199",1.6)}for(let g=0;g<46;g++){const d=Jt(g*17.31+h)*73+4*Ce(e*.87+g),u=((g*57.13+e*(l?19:a?6:11))%166-83)*(t===29?1:-1),_=.67+g%5*.32+.57*Jt(e*2+g*5);g%5===0?i.spark(d,u,_*2,c):i.dot([d,u],_,g%2?c:"#fff9dc")}s.restore()}function ah(i,t,e,n){i.dot([t,e],n,"#ffe380"),i.dot([t+.3,e+.1],n*.76,"#151731"),i.dot([t+n*.28,e-n*.31],n*.29,"#fff")}function F3(i,t){const e="#76ffcc",n=Jt(t*2.38),s=(r,o,a,l)=>i.at(r,o,a,()=>{i.c.scale(l,l),i.curve("M0 -8 Q18 -15 37 7 Q46 20 40 29 Q13 13 0 9Z","#179e92",e,1.8);for(let c=0;c<6;c++)i.oval(6+c*6,-4+c*3,3,2,"#073c58",.6)});s(14,-9,-1.6+n*.42,.88),s(-25,-4,2.76-n*.34,.61),i.line([20,0],[51,-9+2*n],17,e),i.oval(49,-10+2*n,16,12,"#38d7b0",-.1,e,2),i.oval(52,-6+2*n,11,5,"#96ffce",-.09),ah(i,54,-13+2*n,4.2),i.oval(-6,1,41,24,i.light(-17,-14,52,"#82ffb4","#12bf8a","#074f60"),0,"#afffe4",2);for(let r=-1;r<=1;r++)for(let o=-2;o<3;o++){const a=o*15+(r?7:0)-6,l=r*13;Math.hypot((a+6)/35,l/21)>.95||(i.path(Array.from({length:6},(c,h)=>[a+8.58*Jt(h*gn/6),l+8*Ce(h*gn/6)]),r?"#117974":"#0b5664","#8affce",1.5),i.oval(a-1,l-2,4,2,"#45d492",-.36))}s(-28,12,1.92-n*.27,.66),s(19,12,.5+n*.48,1.06)}function O3(i,t){const e=Math.max(0,Jt(t*2.46)),n="#aff63e",s="#30bc57";for(const r of[-1,1]){const o=[r*35,1+13*e],a=[r*(30+12*e),30+12*e];i.line([r*15,16],o,17,s),i.line(o,a,8,n);for(let l=-1;l<=1;l++){const c=[a[0]+9*l,a[1]+(l?4:9)];i.line(a,c,2.6,"#ffa538"),i.dot(c,3,"#ffaf3b")}}i.oval(0,2,28,24,s,0,n,2),i.oval(0,11,20,16,"#e9ffb6"),i.oval(0,-16,35,22,i.grad(0,-38,0,8,n,s,"#08764a"),0,"#d4ff87",1.6);for(const r of[-1,1]){const o=r*21;i.dot([o,-33],14,n),ah(i,o,-34,11.5),i.dot([o,-11],3,"#ffc639");const a=[r*11,28-e*18];i.line([r*22,3],a,7,n);for(let l=-1;l<=1;l++)i.dot([a[0]+l*4.8,a[1]+3],2.9,"#ff9c29")}i.curve("M-14 -9 Q0 0 14 -9","","#103e32",2.1)}function z3(i,t,e,n){const s=t===26,r=t===28,o=t===29,a=e*(s?6.14:r?4.4:2.72),l=s?"#ffefac":r?"#ffe67c":"#f5fdff",c=s?"#ff9b11":r?"#fa5015":"#b6e3ff",h=s?"#9a260d":r?"#95112d":"#2b5186",f=o?"#1a2d58":"#521934",p=(s?-12:r?-29:-5)+2*Jt(a*2),m=s?34:r?29:39,v=[];for(let d=0;d<=18;d++){const u=d/18;v.push([-24-(r?18:o?55:48)*u+(o?24:5)*u*u*u,-2+(o?19:6)*Jt(u*4)-u*(s?18:r?22:4)+u*6*Jt(a*.72+u*3)])}for(let d=1;d<v.length;d++){const u=(s?5+18*Jt(d*.17):o?9:6)*(1-.29*d/18);i.line(v[d-1],v[d],u,s&&d>13?l:o&&d%3===0?h:c)}i.oval(0,r?43:33,44,4,"#280e2644");function g(d,u){const _=a+(d<0?Math.PI:0)+(u>0?Math.PI:0),x=u*21+d*3*Jt(n),M=r?42:32,b=[x+(s?18:12)*Ce(_),M-(s?13:9)*Math.max(0,Jt(_))],S=[x+6*Ce(_)-u*5,16+3*Jt(_)],R=d<0?h:c;i.oval(x,4,r?7:9,11,R,.2*Ce(_)),i.line([x,0],S,r?8:11,R),i.line(S,b,r?4.2:7,d<0?h:s?"#7c332b":l),i.oval(b[0]+1.6,b[1],r?3.9:6,2.6,o?l:f)}for(const d of[-1,1])g(-1,d);i.oval(0,0,34,o?14:16,i.grad(0,-17,0,18,l,c,c,h),0,l,1),i.oval(7,6,21,7,l,-.11),i.line([18,-1],[m,p],r?17:21,c),i.line([25,2],[m+2,p],7,l);for(const d of[-1,1])g(1,d);if(o)for(let d=0;d<19;d++){const u=-25+d%7*7.3+2.6*Jt(d*5.1),_=-9+Math.floor(d/7)*6.7+1.6*Ce(d*3.2);i.oval(u,_,2.3,1.82,"",d*.73,h,1.33)}if(i.at(m,p,.04*Ce(a),()=>{for(const d of[-1,1])if(o?i.oval(d*9,-10,6,6,l,0,h,1.6):i.path([[d*3,-7],[d*(r?19:15),r?-19:-36],[d*13,1]],c,l,1.4),s&&i.path([[d*6,-9],[d*13,-28],[d*11,-4]],"#8a3328"),r){const u=[d*6,-9],_=[d*14,-23],x=[d*10,-38];i.path([u,_,x],"","#ffcf37",3.5),i.path([[d*10,-16],[d*23,-25],[d*24,-32]],"",l,2.2),i.line([d*13,-26],[d*19,-37],2.2,l),i.line([d*13,-25],[d*5,-31],2,l),i.spark(...x,3)}if(i.oval(0,0,o?16:14,13,i.grad(0,-13,0,13,c,c,l),0,l,1.4),i.oval(9,5,12,6,l,-.1),s&&(i.path([[-16,0],[0,6],[22,2],[3,13]],l),i.path([[5,-5],[20,1],[13,3],[5,2]],c)),o)for(const d of[4,6,8])i.line([11,d],[24,d*1.54-3],.6,"#f2fcff");if(o)for(let d=-2;d<3;d++)i.dot([d*4,-8+d%2*2],1.61,h);ah(i,5,-2,3.6),i.oval(19,3,3.7,2.6,f)}),r)for(let d=0;d<11;d++){const u=-29+d*4,_=-10+3*Ce(e*4+d);i.path([[u-3,_+5],[u-7,_-8-6*Jt(d*3+e*4)],[u+4,_+1]],d%2?l:"#ff8b11")}}function Vo(i,t,e=0,n=0,s=!0){const r=i.getContext("2d"),o=i.width,a=new N3(r),{shell:l,core:c}=se[t];r.setTransform(o/200,0,0,o/200,o*.5,o*.5),r.clearRect(-100,-100,200,200),r.lineCap="round",r.lineJoin="round",r.save(),r.beginPath(),r.arc(0,0,99.5,0,gn),r.clip(),a.oval(0,0,100,100,a.light(-12,26,130,c,l,l,"#0b1529")),a.oval(0,0,100,100,a.light(0,-16,122,"#0d0d290d","#06133526","#061527ac","#a9ffffb8"));const h="#fff6bd",f="#fffdea";r.save(),r.rotate(n);const p=(g,d,u,_,x)=>{a.at(0,g,d,()=>{r.scale(1,u),a.curve("M-112 -7 Q-46 -70 13 -20 T116 7 Q45 76 -12 24 T-112 -7",a.grad(0,-39,0,43,x,_,f,_,x)),a.curve("M-104 -8 Q-49 -58 7 -11 T108 6","",f+"92",1.7)})},m=(g,d,u,_=0)=>{const x=Array.from({length:201},(M,b)=>{const S=b*.46,R=b*g*gn/200+_;return[S*Ce(R),S*Jt(R)*.8]});a.path(x,"",d,u)},v=(g,d,u,_)=>a.path(Array.from({length:2*g},(x,M)=>{const b=M*_s/g,S=M%2?u:d;return[Jt(b)*S,Ce(b)*S]}),_);if(t===0&&(p(0,-1.28,.79,c,"#064632"),p(0,-.88,.37,"#80d92b","#296118")),t===1){for(let g=0;g<10;g++)a.at(0,0,g*gn/10,()=>a.curve("M0 7L-17 58Q0 68 17 58Z","#ffe944","#fff59c",1.6));a.oval(0,0,68,68,"",0,"#fff6af",6),a.glow(0,0,54,h)}if(t===2&&(m(1.26,f,11),m(1.26,"#46ccff",6,_s),p(-4,.59,.46,"#e0fbff","#128ade")),t===3&&(a.oval(0,1,48,60,a.light(-24,-27,90,"#ffc490","#ff1937","#6c0c29"),.58,"#ff8675",2),a.oval(-19,-28,14,6,"#ffc2b6",-.56)),t===4){a.oval(0,0,88,88,"#d2ffff53");for(let g=0;g<112;g++)a.dot([83*Jt(g*4.6)*Ce(g),81*Ce(g*4.6)],.8+g%4*.43,"#efffffa8");p(13,-.32,.55,"#c5f6eb","#45b7af")}if(t===5&&a.at(1,-6,.52,()=>{for(let g=0;g<19;g++)for(const d of[-1,1])a.curve("M0 "+(94-g*5)+" q"+d*64+" -36 "+d*49+" -78","",g%3?"#1ed6ad":c,1.8);a.oval(0,-18,33,46,"#d0ac26",0,c,2),a.oval(0,-23,26,33,"#23e7ca"),a.oval(0,-27,18,23,"#0c2864"),a.line([0,19],[0,99],3,c)}),t===6)for(let g=-1;g<2;g++)p(g*32,-.56,.37,g?"#e3b181":c,"#a13318");if(t===7)for(let g=0;g<2;g++)a.at(0,0,_s*g,()=>{a.curve("M-60 92 Q-67 -8 0 4 C65 22 60 -92 7 -67 Q-17 -52 7 -32","",c,4.4);for(let d=0;d<8;d++)a.oval(-47+d*12,18+Ce(d*.85)*15,15,6,d%2?"#69c942":"#dcfc55",-d*.71)});if(t===8)for(let g=-3;g<=3;g++)for(let d=-3;d<=3;d++){const u=30*g,_=(2*d+g%2)*17.32;Math.hypot(u,_)>86||a.path(Array.from({length:6},(x,M)=>[u+19*Ce(M*gn/6),_+19*Jt(M*gn/6)]),g===0&&d===0?c:"#c477126e",h,2.2)}if(t===9)for(let g=-2;g<=2;g++)a.at(0,75,g*.35,()=>{const d=144-Math.abs(g)*22;a.curve("M0 2 Q16 -63 0 -"+d,"",c,8);for(let u=0;u<6;u++){const _=u%2?1:-1;a.path([[5,-24-u*14],[_*14,-39-u*14],[_*17,-59-u*14]],"",u%2?"#ffcb9c":"#fc5279",6)}});if(t===10)for(let g=0;g<4;g++)a.at(0,g*17-17,0,()=>{a.curve("M-98 -23 Q-5 50 23 -16 C45 -56 0 -76 -22 -44 C-9 -91 68 -88 101 -13 L100 79 L-100 72Z",["#79f7eb","#16ccb9","#0478a6","#044978"][g],g%2?c:f,3)});if(t===11)for(let g=-5;g<=5;g++)a.at(0,16*g,-.21,()=>a.curve("M-119 9 Q-40 -25 2 -3 T120 -12","",g%2?c:"#a73c50",g%2?10:6));if(t===12){for(let g=0;g<4;g++)a.oval(0,0,79,34,"",g*.8,"#70ec96",2.2);a.oval(0,0,44,44,a.light(-15,-19,71,"#fff","#fafbd7","#c1d6ce","#ad65a2","#fff"))}if(t===13)for(let g=-1;g<2;g++)a.at(0,63,g*.49,()=>{a.line([0,0],[0,-118],3,c);for(let d=0;d<6;d++)for(const u of[-1,1])a.oval(u*7,-49-d*12,5,11,d%2?c:h,-u*.55)});if(t===14)for(let g=-1;g<2;g++)a.at(0,56,g*.66,()=>{a.path([[0,-133],[21,-96],[17,-7],[0,7],[-18,-1],[-21,-96]],"#a9e6ff",f,1.75),a.path([[0,-130],[18,-95],[15,-7],[0,-26]],"#488ccb"),a.path([[0,-133],[-19,-96],[0,-81],[19,-95]],f)});if(t===15)for(let g=0;g<6;g++)a.at(0,0,g*gn/6,()=>{const d=[[0,0],[8,31],[-13,29],[6,66],[1,64],[16,96]];a.path(d,"","#ad5dff",11),a.path(d,"","#eebcff",5),a.path(d,"",f,2.3),a.glow(0,0,28,"#defeff")});if(t===16){a.oval(0,0,47,47,a.light(0,0,47,h,"#ffc610","#ff520a","#b6190c"));for(let g=0;g<11;g++)a.at(0,0,g*gn/11,()=>a.curve("M0 42Q-23 63 -14 87Q-21 64 6 42Z",g%2?c:"#ff4923"))}if(t===17){for(let g=0;g<4;g++)m(.84,["#27caee","#116bc1","#599dff","#273aab"][g],9,g*_s/2);a.oval(0,0,24,24,"#040e34")}if(t===18)for(let g=0;g<5;g++)p(g*21-43,.28,.33,["#bbfffa","#a3ffb3","#fff4bc","#ffa5cc","#bebcff"][g],"#6c52bd");if(t===19&&(v(18,91,34,"#ffa51b"),v(8,75,26,h),v(5,49,23,c),a.glow(0,0,28,"#ffffff")),t===20){for(let g=0;g<3;g++)m(1.23,["#ff3a0a",c,h][g],[20,11,3][g],e*.31+.15*g);for(let g=0;g<8;g++)a.at(0,0,g*gn/8+e*.31,()=>a.curve("M0 37 Q-47 24 -56 54 Q-29 35 0 64Z",g%2?"#ff6e18":"#ffb828"));a.glow(0,0,31,"#fff4aa")}if(t===21){for(let g=0;g<2;g++)for(let d=-4;d<=4;d++)a.at(0,30-g*2,d*(.41-g*.076),()=>{a.c.scale(1,1-g*.32),a.curve("M0 0 Q-39 -32 0 -87 Q38 -38 0 0Z",a.grad(0,-87,0,0,g?"#fdf1ffbf":"#db84ff88","#8412e29e","#2b0c55c9"),g?"#fac2ff":"#d271fb",1.8)});a.glow(0,17,30,"#ffecdb"),a.spark(0,15,11)}if(t===22){for(const g of[47,66,73])a.oval(0,0,g,g,"",0,c,g===66?4:1.6);for(let g=0;g<32;g++)a.at(0,0,g*gn/32,()=>a.line([0,66],[0,g%4?58:47],2,c));a.at(0,0,-.59+e*.13,()=>{v(8,62,15,c),v(4,60,11,h)}),a.oval(0,0,19,19,a.light(-6,-10,29,"#e1fcff","#2697ff","#140d6c"),0,c,3)}if(t===23&&(a.oval(0,0,93,93,"#100b24"),a.glow(0,0,92,c),v(22,79,48,c),a.oval(0,0,58,58,"#0a0923",0,h,4),a.glow(37,-46,27,"#fffbb1"),a.spark(37,-46,13)),t===24){for(let g=0;g<10;g++)a.at(0,0,g*gn/10+e*.063,()=>{a.curve("M0 13 C-38 45 0 51 0 80 C0 51 38 45 0 13Z","#067659",c,2.4),a.oval(0,40,6,12,"#30d78d",0,h,1.6),a.dot([0,76],3.3,c),a.curve("M-17 24 Q-44 65 0 71","",c,1.8)});v(10,31,19,c),a.oval(0,0,15,15,a.light(-6,-6,23,"#e2ffe3","#28db7c","#003b35"),0,h,2)}if(t>=25&&k3(a,t,e,n),r.restore(),t>=20){a.oval(0,0,96,96,a.light(0,0,97,c+"00",c+"00",c+"08",c+"12",c+"ac"));for(let g=0;g<19;g++){const d=54+g%5*8,u=g*2.4+e*.115;a.spark(d*Ce(u),d*Jt(u),.98+(1+Ce(e*2+g))*(1.68+g%3*.65))}}s&&(a.oval(0,0,99,99,a.light(0,0,99,"#02062b00","#06082700","#010d2600","#04082538","#01052398","#a4feff61")),a.oval(-8,-42,76,43,a.grad(0,-86,0,4,"#f1fdff69","#d4f8ff21","#ffffff00"),-.33),a.oval(-37,-60,25,9,"#fffffff5",-.59),a.oval(-63,-31,6,5,"#fdfdffde",-.68),a.oval(55,51,16,3,"#fffee6d4",-.67),a.curve("M-83 20 Q-69 83 3 86","","#ffffff63",4),a.curve("M-87 -25 Q-51 -115 42 -77","","#ffffffb3",1.6),a.oval(0,0,98,98,"",0,"#edfdffc7",1.5)),r.restore()}function B3(i,t=194,e=!0){const n=document.createElement("canvas");return n.width=n.height=t,Vo(n,i,0,0,e),n}const H3={settings:'<path d="M3 6h4m5 0h9M3 17h10m5 0h3"/><circle cx="9" cy="6" r="2.7"/><circle cx="15" cy="17" r="2.7"/>',touch:'<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 17h2m-9-9a9 9 0 0 0 0 8m16-8a9 9 0 0 1 0 8"/>',shop:'<path d="M4 10v11h16V10M2 10l2-7h16l2 7c0 4-5 4-5 0 0 4-5 4-5 0 0 4-5 4-5 0 0 4-5 4-5 0M10 21v-6h5v6"/>',cup:'<path d="M6 4h12v5a6 6 0 1 1-12 0zM6 6H2c0 4 1 6 5 6m11-6h4c0 4-1 6-5 6m-5 3v5m-5 1h10"/>',days:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5"/>',next:'<path d="M9 4l8 8-8 8"/>',prev:'<path d="M15 4l-8 8 8 8"/>',replay:'<path d="M5 4v6h6M5 10a8 8 0 1 1 1 8"/><path d="M11 10l5 3-5 3Z"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',wind:'<path d="M3 8h11c4 0 3-6 0-5-1 0-1.7.6-2 1.4M2 12h17c4 0 3-5 0-4M5 16h9c3 0 3 5 0 5-1.4 0-2-.7-2.3-1.7"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',silent:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',pause:'<rect x="5" y="4" width="5" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4" width="5" height="16" rx="1" fill="currentColor" stroke="none"/>',two:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-9 14-9 14 0M16 5a3.5 3.5 0 0 1 0 7m2 3q4 1 4 5"/>',solo:'<circle cx="14.5" cy="14.5" r="6.5"/><path d="M11.5 14q.5-2.5 3-3M3 11h3M4 6h6M9 2h7"/>',trick:'<path d="m12 2 3 6.4 7 1-5 5 .9 7L12 18l-6.3 3.4 1.3-7-5-5 7-1z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.82c-.8.3-1 1-1 2M12 17v.2"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',award:'<circle cx="12" cy="9" r="6.7"/><path d="m8 14-2 8 6-3 6 3-2-8M12 6v6M9 9h6"/>',aim:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/>',bag:'<path d="M6 8h12l3 7q2 7-9 7T3 15zM8 8 6 2l6 2 6-2-2 6"/>',check:'<path d="m4 12 5 5L20 6"/>',rotate:'<rect x="4" y="8" width="16" height="9" rx="2"/><path d="M4 4h8m0 16h8"/>'};function tn(i){return'<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+H3[i]+"</svg>"}const Ur=(i,t,e)=>`<g transform="translate(${i} ${t}) scale(${e})"><path d="M-5 2Q-14 24-11 54h-6Q-16 23-8 2" fill="#794328"/><path d="M-6 4Q-32 4-28 19Q-22 6-6 8Q-18 16-14 28Q-10 12-3 8Q11 15 12 24Q17 11 3 4Q21 1 27 11Q24-6 3 0Q11-13 22-10Q13-17 0-10L-5-2Q-15-17-30-5Q-11-11-6 4" fill="#155a44"/><path d="M-6 3Q-20-10-33 9L-7 5Q1-9 23-5Q10-15-6 3" fill="#70aa32"/></g>`,Ya=(i,t,e)=>`<path transform="translate(${i} ${t}) scale(${e})" d="M0-41L-9-20H-5L-12-11H-7L-15 0H14L7-11H11L5-20H9Z" fill="#1c5551"/>`,V3=['<path fill="#d0643e" d="M0 12H41V54H0z"/><path fill="#16958d" d="M42 23H105V56H42z"/><path fill="#eeac3d" d="M104 8H160V56H104z"/><path fill="#442d3c" d="M7 19h21v15H7zM51 31h15v23H51zM111 18h20v16h-20zM136 23h13v12h-13z"/><path stroke="#fff3b3" stroke-width="6" d="M0 37h46m0-11h58m0 13h56"/><path stroke="#cb4041" stroke-width="7" stroke-dasharray="6 5" d="M0 38h44m60 2h56"/><path fill="#172c37" d="M78 42L90 32H115L124 58H72z"/><path fill="#ffb817" d="M79 43H123V54H74z"/><circle cx="83" cy="57" r="5"/><circle cx="114" cy="57" r="5"/>','<path fill="#117fa5" d="M0 30H160V65H0z"/><path fill="#25d4ce" d="M0 38H160V52L0 62z"/><path stroke="#fff8da" stroke-width="2" d="M0 62l160-10M5 43h19m52-5h22m35 7h25"/><path fill="#163e60" d="M64 42Q91 50 122 40L115 51H70Z"/><path d="M64 42Q91 50 122 40" fill="none" stroke="#ec4824" stroke-width="4"/><path stroke="#704031" stroke-width="2" d="M88 46V21"/><path fill="#fe4631" d="M89 20L104 25L89 29Z"/>'+Ur(41,13,1.06)+Ur(143,9,.88),'<path d="M0 36H160V60H0zM17 19H52V59H17zM108 19H143V59H108z" fill="#d9633c"/><path fill="#ffd481" d="M12 18h46v5H12zm90 0h46v5h-46zM0 33h160v4H0z"/><path fill="#ac4339" d="M17 18Q19 0 35 3Q51 3 52 18M108 18Q110 1 126 3Q142 3 143 18"/>'+[3,29,55,81,107,133].map(i=>`<path transform="translate(${i} 37)" d="M1 22V8Q2 1 7 4L11 0L15 4Q21 1 21 8V22" stroke="#ffcf71" stroke-width="2.7" fill="#6e2d32"/>`).join("")+'<ellipse cx="48" cy="57" rx="8" ry="9" fill="#d43a1e"/><ellipse cx="46" cy="49" rx="6" ry="2" fill="#642c24"/>','<path fill="#429871" d="M0 23L160 35V55H0z"/><path fill="#3bb695" d="M0 43H160V55H0z"/><path fill="#fff3c8" d="M73 23h63v26H73z"/><path d="M61 32L88 11H123L147 32Z" fill="#d63d22"/><path d="M61 32H147M81 45h8m9 0h11m9 0h10" stroke="#63342a" stroke-width="6"/> '+Ur(28,16,.85)+Ur(143,9,.8)+Ur(53,10,.74)+'<path fill="#4d2a24" d="M5 46Q33 51 59 44L52 51H10Z"/>','<path fill="#829839" d="M0 41L63 25L160 37V59H0z"/><path fill="#faae22" d="M0 38L160 34V55L0 60Z"/><path fill="#cc5830" d="M0 21h54v33H0z"/><path stroke="#fff2b3" stroke-width="5" d="M0 20H56"/><path stroke="#194748" stroke-width="16" d="M17 30v24m22 0V30"/><path stroke="#fce271" stroke-width="8" stroke-dasharray="3 4" d="M56 39L160 35"/><path stroke="#7a3f30" stroke-width="4" d="M74 50v16m57 0V46m-60 10h63"/><path stroke="#d82c4a" stroke-width="8" d="M73 52h59"/><path stroke="#fff499" stroke-width="8" stroke-dasharray="4" d="M73 52H132"/>','<path fill="#91b5d7" d="M0 23L28 6L84 29L112 1L160 31V63H0Z"/><path fill="#fff" d="M9 18L28 6L50 15L32 13L26 16L20 13ZM87 20L112 1L135 15L116 11L109 17L105 13Z"/><path fill="#457a95" d="M0 17L80 42L160 20V57H0Z"/>'+Ya(15,54,1.18)+Ya(86,53,.7)+Ya(136,50,1.09)+Ya(150,53,1.26)+'<path fill="#944930" d="M29 34H75V55H29Z"/><path fill="#2f4356" d="M19 36L36 19H68L84 36Z"/><path stroke="#ffcc63" stroke-width="7" stroke-dasharray="7 5" d="M37 45H69"/>'];function pa(i){const t=Ze[i];return`<svg viewBox="0 0 160 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="160" height="70" fill="${t.sky}"/><circle cx="76" cy="19" r="12" fill="#fff6bf"/><path fill="${t.earth[1]}" d="M0 42H160V70H0z"/>${V3[i]}</svg>`}function G3(i){const t=i.secured[0].length,e=i.opening?0:i.qualifying?1:Math.min(4,2+t);let n=["Opening toss","Qualifying","First claim","Bonus shot","Final strike"][e],s=["Pull down and a little left. Release toward the far pit.","Pull down until you see Pot. Hits cannot score yet.","Aim at the rival. Release on Strike to take one from their bank.","Shoot from your new spot. Hit again to empty their bank.","Their bank is empty. Hit the striker once more to win."][e];return i.resetting?(n=i.ai?"Rival returns before your bonus":"Pit return",s="Toss from the line. Your rival keeps the bonus shot."):i.bitta?s="Too close? Use Bitta once to slide back a span, or flick.":i.ai?(s="",n=i.opening?"Deepest pot starts. Last toss wins a tie.":i.qualifying?"No captures until someone sinks.":"A miss passes the turn."):i.hunting&&!i.bonus&&t===1&&(n="Second claim",s="Hit again to empty their bank. A miss passes the turn."),{stage:e,title:n,tip:s}}const ht=i=>document.getElementById(i),zt=(i,t,e="",n="")=>`<button data-do="${i}" class="${n}">${e?tn(e):""}${t}</button>`,Pn=(i,t,e)=>`<button class="round" data-do="${i}" aria-label="${t}" title="${t}">${tn(e)}</button>`,W3=Pn("home","Back to menu","close"),$3=`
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
    <button id="bitta" class="gold" data-do="bitta" hidden>${tn("prev")}<span>Bitta<small>Slide back</small></span></button>
    <div id="tip"></div>
    <span id="keyPower" class="assist" role="status"></span><div id="power" hidden><div><b id="strength"></b><span id="landing"></span></div><div id="gauge"><i id="fill"></i></div></div>
    <div id="elastic" hidden></div>
  </div>
  <div id="transfer" aria-hidden="true"></div>
  <div id="pause">${Pn("pause","Pause game","pause")}</div>
</section>
<div id="modal" hidden></div>
<div id="watch" hidden><b>Winning shot</b>${zt("skip","Skip","next","light")}</div><div id="sound"></div>`;function oh(i){const t=ht("sound").contains(document.activeElement);ht("sound").innerHTML=Pn("sound",i?"Turn sound on":"Mute sound",i?"silent":"sound"),t&&ht("sound").querySelector("button")?.focus({preventScroll:!0})}const zf='<svg class="flare" viewBox="0 0 64 24" fill="currentColor" aria-hidden="true"><path d="M0 13 40 9l-5 5zM13 4l29 1-4 2zM18 20l18-4 3 2zM51 0q1 9 12 12-11 2-12 12-1-10-11-12Q50 9 51 0"/></svg>';let lh=!0;function X3(i){lh=i,document.documentElement.classList.toggle("still",!i)}function q3(i,t,e,n,s="",r=8,o=17){const a=(h,f,p)=>`<label class="mix-row">
    <span>${f}</span><input type="range" min="0" max="100" step="1" value="${p}" data-mix="${h}" aria-label="${f} volume" aria-valuetext="${p}%">
    <span id="${h}Value" aria-hidden="true">${p}%</span></label>`,l=(h,f,p,m,v)=>`<button class="choice" data-do="${h}" role="switch" aria-checked="${m}">${tn(p)}<span><b>${f}</b><small>${v}</small></span><em>${m?"On":"Off"}</em></button>`,c=n?"pauseMenu":"home";Ln(We("On this device","Settings")+'<div class="preferences"><div class="mix">'+l("sound","All sound",i?"silent":"sound",!i,i?"Muted · levels saved":"Music and sound effects")+a("music","Music",r)+a("sfx","Effects",o)+"</div>"+l("motion","Reduced motion","wind",!lh,"Still scenery and fewer effects")+(t?l("touch","Haptics","touch",e,"Short taps for your key shots"):"")+"</div>"+zt(c,"Done","check","gold wide"),Pn(c,"Close settings","close")),s&&ht("modal").querySelector('[data-do="'+s+'"]')?.focus({preventScroll:!0})}function Y3(i,t=0,e=!1,n=!1){const s=n?zt("friends","Friends","two","mint start"):`<button type="button" class="start friends-soon" disabled aria-disabled="true" aria-label="Friends online, coming soon">
      <span>${tn("two")}Friends</span><strong>COMING SOON</strong>
    </button>`;ht("leaveLesson").hidden=!0,ht("menu").inert=!1,ht("hud").hidden=!0,ht("menu").hidden=!1,ht("modal").hidden=!0,ht("watch").hidden=!0,ht("menu").innerHTML=`<div class="home-wrap">
    <div class="wordmark"><h1>GADDHA</h1><div class="sub">${zf}GOTYA${zf}</div></div>
    <p class="tag">One striker. Two in the bank.</p>
    <div class="nav"><div class="row opening-row">${zt("solo","Play","solo","gold start")}${s}</div>
      <div class="row">${zt("cup","Street Cup","cup","mint")}${zt("hunts","Marble Hunt","aim","cream")}</div>
      <div class="row">${zt("trials","Challenges","trick","cream")}${zt("bag","Collection","bag","cream")}</div>
      <div class="row">${zt("shop","Store","shop","cream")}${zt("awards","Achievements","award","cream")}</div>
      <div class="options">${zt("learn",e?"Learn to play":"How to play","help","light"+(e?" suggested":""))}${zt("settings","Settings","settings","light")}</div>
    </div>
  </div>
  <div class="collection">
    <button data-do="arenas" class="location glass" aria-label="Choose arena, ${Ze[i].name}"><span class="mini">${pa(i)}</span><span><small>India map</small>${Ze[i].name}</span>${tn("next")}</button>
    <button data-do="shop" class="glass bag purse" aria-label="Store · ${t} gold"><i></i>${t}</button>
  </div>`}function j3(i){ht("modal").hidden=!0,ht("menu").inert=!1,ht("menu").innerHTML=`<div class="tour">
    ${zt("arenas","All arenas","prev","light")}
    <div class="tour-title">${Pn("prev","Previous arena","prev")}<span><small>${Ze[i].place} · ${i+1} / 6</small>${Ze[i].name}</span>${Pn("next","Next arena","next")}</div>
    ${zt("use","Use arena","check","gold")}
  </div>`}function Ln(i,t=W3){ht("modal").scrollTop=0,ht("modal").hidden=!1,ht("menu").inert=!0,ht("hud").inert=!0;const e=ht("modal").contains(document.activeElement)?document.activeElement?.dataset.do:"";ht("modal").innerHTML=`<div class="card" role="dialog" aria-modal="true" tabindex="-1">${t}${i}</div>`;const n=ht("modal").firstElementChild;n.setAttribute("aria-label",n.querySelector("h2")?.textContent||"Gaddha"),(e&&Array.from(n.querySelectorAll("button[data-do]")).find(r=>r.dataset.do===e)||n).focus({preventScroll:!0})}const We=(i,t)=>`<div class="eyebrow">${i}</div><h2>${t}</h2>`;function Bf(i,t,e){return`<div class="switch">${t.map((n,s)=>`<button data-do="${i}${s}" aria-pressed="${s===e}">${n}</button>`).join("")}</div>`}function ze(i,t=104){return`<canvas class="orb" data-id="${i}" width="${t}" height="${t}" style="--halo:${i>=20?se[i].core:"transparent"}" aria-hidden="true"></canvas>`}function Pi(){document.querySelectorAll("canvas.orb[data-id]").forEach(i=>{Vo(i,Number(i.dataset.id)),i.removeAttribute("data-id")})}const pd=i=>`<span class="stars" aria-label="${i} out of 3 stars">${[1,2,3].map(t=>`<i class="${t<=i?"bright":""}">${tn("trick")}</i>`).join("")}</span>`,md=(i,t=!1)=>`<div class="roles">${i.map((e,n)=>{const s=n?"Bank "+n:"Striker",r=se[e].name;return`<button data-do="${t?"guest":"lead"}${n}" aria-pressed="${!n}" aria-label="${s} · ${r}">${ze(e)}<span><small>${s}</small>${r}</span></button>`}).join("")}</div>`,ch=["Full guide","Short guide","No guide"];function Tl(i,t,e,n=!1){Ln(We("Striker Hunt · "+Ze[e.arena].name,"Choose your striker")+`
    ${md(e.lineup)}
    <div class="chooser"><span>Tap a bank marble to swap.</span>${zt("bag","Collection","bag","light")}</div>
    <h3>Rival style</h3>${Bf("style",zc,t)}
    <h3>Difficulty · ${ch[i]} · ${ao[i]} gold</h3>${Bf("level",ko,i)}
    <div class="row startrow">${zt("play","Play solo","solo","gold")}${zt("guestSetup","Two players","two")}</div>
    <small class="explain">Easy keeps the full guide. Medium shows five short dots. Hard and two players have no guide.</small>
    ${n?zt("learn","Try a guided match","help","light invitation"):""}`),Pi()}function Hf(i){Ln(We("Pass and play · Guest set","P2 striker")+`
    ${md(i,!0)}<p>Tap to swap your striker. Toss once each. If both miss, the closest tries first. One pot opens Hunt for both. No guide.</p>
    ${zt("local","Start local match","two","gold wide")}
    <small class="explain">Match prizes only. No inventory changes or gold earned.</small>`,Pn("solo","Back","close")),Pi()}function Z3(i){Ln(We("Three rivals","Street Cup")+`<div class="cup-list">${ha.map((t,e)=>`<div class="${i.stage===e?"current":""}"><span class="mini">${pa(t.arena)}</span><span><b>${t.name} · ${Ze[t.arena].name}</b><small>${zc[t.style]} · ${ko[t.level]} · ${ch[t.level]} · ${se[Xi[e]].name}</small></span>${e<i.stage?tn("check"):i.stage===e?tn("next"):tn("lock")}</div>`).join("")}</div>
   <p>${i.stage===3?"Cup won! Play again from Goa.":"Win three duels. Retry a loss at that stop. Win a match from an empty bank against a full bank, then take the Cup for The Harvest Flame."}</p>
   ${zt("cupStart",i.stage===3?"New Cup":i.stage?"Continue · "+(i.stage+1)+"/3":"Start Cup","cup","gold wide")}`)}function K3(i){const t=Cu();Ln(We(t.day+" · UTC","Daily shot")+`<div class="daily-card">${pa(t.arena)}<b>${Ze[t.arena].name}</b></div>
     <p><b>${hi[t.index].title}</b> · ${hi[t.index].task}</p>
     <p>Three flicks per try. New shot at midnight UTC.</p>
     <small class="next-toss">Personal best · ${i.day===t.day&&i.best?i.best+" flick"+(i.best===1?"":"s"):"No clear yet"}</small>
     ${zt("day"+t.day,"Play daily","days","gold wide")}`)}function J3(i){Ln(We("Three-star mastery","Challenges")+`<p>Earn three stars in one flick, two in two, or one in three.</p><div class="list">${hi.map((t,e)=>zt("trial"+e,`<span>${t.title}<small>${t.task} · ${se[Xi[3+e]].name}</small></span>${pd(i[e])}`,"","cream task")).join("")}${zt("daily","Daily shot","days","mint")}</div>`)}function Q3(i){Ln(We("Guided match · No clock","How to play")+`
    <div class="lesson-kit"><span>${ze(i[0])}<b>1 striker</b></span><i>+</i><span>${ze(i[1])}${ze(i[2])}<b>2 in the bank</b></span></div>
    <div class="lesson-rules">
      <p>${tn("solo")}<span><b>Pull back, then release.</b> Pull farther for power. Loft lifts your toss. Move the spin dot down to slow a full pull.</span></p>
      <p>${tn("aim")}<span><b>Toss once each.</b> Deepest pot hunts first. Exact tie? Last tied thrower wins. No repeat toss.</span></p>
      <p>${tn("two")}<span><b>Both missed?</b> Closest tries first. Take turns aiming for the pit. The first to sink hunts first and opens Hunt for both.</span></p>
    </div>
    <p class="quick-rule"><b>Hunt</b> · Hit to take one and shoot again. Miss and pass the turn. Clear both bank marbles, then hit the striker to win.</p>
    ${zt("lesson","Start practice","solo","gold wide")}
    <small class="explain">Your collection and gold stay the same.</small>
    <details><summary>Hunt rules &amp; controls</summary><div class="rules">
      <p><b>Hunt</b><span>Keep both strikers where they stop. Take your bonus shot from that new spot. Your captured marbles are safe until the round ends.</span></p>
      <p><b>Reset</b><span>Knock their striker into the pit and they toss from the line before your bonus. That return scores nothing. An out returns to the nearest edge.</span></p>
      <p><b>Bitta</b><span>After a close hit you can slide your striker back one hand span, once, before the bonus.</span></p>
      <p><b>Keys</b><span>Left and right turn the hand. Up and down change power. Press Enter to flick or Escape to cancel. Tab to spin and use the arrows. Space centers spin.</span></p>
    </div></details>`),ht("modal").firstElementChild.classList.add("lesson-card"),Pi()}function hh(i){Ln(We(i.hunt?"Marble Hunt":i.opponent?"Street Cup · "+(i.trial+1)+"/3":i.daily?"Daily shot":i.challenge?"Trick shot":"Striker Hunt","Paused")+`<p>${i.challenge?hi[i.trial].task:i.resetting?"Return from the line. No claim on this toss. The attacker plays next.":i.qualifying?"Qualifying · Sink your striker to open Hunt for everyone and hunt first. Hits earn nothing. A miss passes the turn.":i.hunting?"Hunt is open for everyone. Hit to take one bank marble and shoot again. An empty bank makes the next hit decisive.":"Toss once each. A pot opens Hunt. Deepest starts. If both miss, closest tries to sink first. Exact ties favor the second thrower."}</p>
  <p>Slide the spin dot up for extra reach on a long shot. Pull back to lift the marble, then release to flick.</p>
  ${i.challenge?"":i.qualifying?"<p>Knocking their striker into the pit does not open Hunt. Keep playing from where the marbles stop.</p>":"<p>In Hunt, a potted opponent returns from the line before the bonus. Out of bounds returns to the edge. Bitta lets you slide back once after a close hit.</p>"}
  <div class="list">${zt("resume","Resume","","gold")} ${zt("restart",i.mode==="lesson"?"Restart lesson":"Restart")}<div class="options">${zt("home","Main menu","","light")}${zt("settings","Settings","settings","light")}</div></div>`,Pn("resume","Resume game","close"))}function tv(i,t,e){const n=i.winner===0||i.mode==="local",s=n||i.timed,r=i.hunt?zt(n?t.leg(i.hunt)<i.hunt.legs?"continueHunt":"hunts":"again",n?t.leg(i.hunt)<i.hunt.legs?"Next stage":"More hunts":"Retry stage","aim","gold"):i.mode==="cup"?zt("cupStart",n?i.trial===2?"New Cup":"Next rival":"Retry rival","cup","gold"):i.mode==="lesson"?zt("solo","Choose a rival","solo","gold"):i.mode==="trial"&&n&&i.trial<2?zt("trial"+(i.trial+1),"Next trick","trick","gold"):zt("again",i.challenge?"Retry":"Rematch","","gold"),o=i.mode==="lesson"?zt("lesson","Practice again"):i.mode==="trial"?zt("trials","Challenges"):i.mode==="cup"?zt("cup","Cup route"):i.mode==="daily"?zt("daily","Daily shot"):"";let a=i.result,l=i.mode==="lesson"?"Practice":i.challenge?hi[i.trial].title:"Striker Hunt · "+i.turn+" turns",c=i.detail,h="";i.mode==="lesson"?(l="Practice · No gold or inventory changes",c=n?"You took two from the bank, then the striker. In a match you have 15 seconds per turn.":"Your rival took the final striker. Try again without a clock.",n||(a="Practice over")):i.hunt?(l="Marble Hunt · "+(i.leg+1)+" / "+i.hunt.legs,c=n?t.leg(i.hunt)===i.hunt.legs?"Hunt complete!":"Stage won. The next rival plays harder.":"Retry against "+i.hunt.name+"."):i.mode==="cup"?(l="Street Cup · "+(i.trial+1)+"/3",n&&t.stage===3?(a="Cup champion!",c="Mira, Kabir and Tara defeated. Cups won · "+t.cups):c=n?i.name(1)+" defeated. Next up, "+ha[t.stage%3].name+".":"Retry against "+i.name(1)+". Your progress is safe."):i.timed?(c=i.mode==="solo"?n?"You claimed both bank marbles and the striker.":"Your rival claimed your last striker.":"Final striker captured!",h=(i.mode==="solo"?i.starter?"You toss first":"Rival tosses first":i.name(1-i.starter)+" tosses first")+" in the rematch."):i.challenge&&(i.daily&&(l="Daily · "+i.daily.day+" UTC"),n&&(c=4-i.stars+" flick"+(i.stars===3?"":"s")+(i.daily?" · Best today "+t.best:" · Best "+t.stars[i.trial]+"/3")));const f=i.challenge?"":ev(i);Ln(`${i.challenge?pd(i.stars):'<div class="medal">'+tn(i.mode==="cup"&&n?"cup":n?"award":"aim")+"</div>"}`+We(l,a)+`${f}<p>${c}${e?"<br><b>"+e+"</b>":""}</p>${h?'<small class="next-toss">'+h+"</small>":""}
    <div class="list">${r}
    <div class="row">${s?zt("watch","Replay","replay"):""}${i.mode==="trial"&&n&&i.trial<2?zt("again","Retry"):""}${o}</div>
    ${zt("home","Main menu","","light")}</div>`,""),ht("modal").firstElementChild.classList.add("results"),n&&gd(),Pi()}function gd(){if(!lh)return;const i=ht("modal").firstElementChild;if(!i||i.querySelector(".festival"))return;const t=document.createElement("div");t.className="festival",t.setAttribute("aria-hidden","true"),t.innerHTML=Array.from({length:18},(e,n)=>`<i style="--drift:${(n%2?1:-1)*(42+n*79%112)}px;--fall:${37+n*31%131}px;--delay:${n*43%146}ms;--tilt:${n*107%360}deg"></i>`).join(""),i.appendChild(t),setTimeout(()=>t.remove(),1600)}function ev(i){return`<div class="trophy-row">${i.secured[i.winner].map(e=>ze(e,92)).join("")}<span>Match only · ${i.secured[0].length} – ${i.secured[1].length}</span></div>`}function nv(i){Ln(We("Pass the screen",i.name(i.next)+" to play")+`<p>${i.resetting?"Return your striker from the line. The attacker keeps the bonus shot.":i.opening?"Toss toward the pit. A pot opens Hunt.":i.qualifying?"Qualifying · Sink your striker to start Hunt for everyone. No captures yet.":i.bank[1-i.next].length?"Hit their striker to take a bank marble and play again.":"Their bank is empty. Hit their striker to win."} Your 15 seconds start when you’re ready.</p>${zt("ready","Ready","","gold wide")}`,"")}function Vf(i,t){const e=i.name(t),n=e==="Beach Collector"?"Collector":e,s=i.bank[t].length,r=i.secured[t].length,o=a=>{const l=a?a>2-s:i.leftOn(t)>0,c=i.sets[t][a],h=(a?"Bank "+a:"Striker")+" · "+(l?se[c].name:"Claimed");return`<span class="pocket ${a?"":"shooter"}" id="slot${t}-${a}" role="img" aria-label="${h}" title="${h}">${l?ze(c,76):""}</span>`};return`<div class="ledger side${t} ${i.active===t?"acting":""}">
    <div class="owner"><b>${n}</b><span id="tally${t}" aria-label="${e} secured ${r}">Won ${r}</span></div>
    <div class="pockets">${o(0)}<small>Bank</small>${o(1)}${o(2)}</div></div>`}function iv(i,t){const e=ht("transfer");e.replaceChildren();const n=i.claim;if(!n||!t||i.phase==="end"||!e.animate)return;const s=ht("slot"+n.from+"-"+n.slot).getBoundingClientRect(),r=ht("tally"+n.to).getBoundingClientRect(),o=m=>[m.x+m.width/2,m.y+m.height/2],[a,l]=o(s),[c,h]=o(r);e.innerHTML=ze(n.id,100);const f=e.firstElementChild,p=(m,v,g)=>"translate("+m+"px,"+v+"px) translate(-50%,-50%) scale("+g+")";f.animate([{transform:p(a,l,.7)},{transform:p((a+c)/2,l+25,1.2),offset:.5},{transform:p(c,h,.42)}],{duration:690,easing:"ease-in-out"}).onfinish=()=>f.remove()}function Gf(i,t){const e=String(Math.ceil(t));i.textContent!==e&&(i.textContent=e);const n=String(Math.round(t*24))+"deg";i.style.getPropertyValue("--left")!==n&&i.style.setProperty("--left",n),i.classList.toggle("urgent",t<=4)}function sv(i,t=!0,e=1){const n=i.phase==="aim",s=i.mode==="lesson";ht("hud").inert=!1,ht("hud").hidden=!1,ht("menu").hidden=!0,ht("modal").hidden=!0,ht("hud").classList.toggle("practice",s),ht("leaveLesson").hidden=!s||i.phase==="end",ht("score").className=i.challenge?"":"duel",ht("score").innerHTML=i.challenge?`<div class="heading">${i.daily?"Daily":hi[i.trial].title} · ${i.left} left</div>`:Vf(i,0)+`<div id="clock">${s?"∞":n?Math.ceil(i.time):"•"}</div>`+Vf(i,1);const r=i.resetting?"Pit reset · Toss from the line":i.opening?"Toss "+(i.toss+1)+"/2 · Aim for the pit":i.qualifying?"Qualifying · Sink your striker":i.bank[i.targetIndex].length?"Hit the other striker":"Final hit wins",o=i.ai?i.name(1)+(i.resetting?" · Return toss":i.opening?"’s toss":i.qualifying?" · Qualifying":i.bonus?" · Bonus turn":"’s shot"):(i.bonus?"Bonus turn · ":"")+r,a=i.hunt?(i.qualifying?"Stage ":"Hunt ")+(i.leg+1)+"/"+i.hunt.legs+" · ":i.mode==="cup"?"Cup "+(i.trial+1)+"/3 · ":s?"Practice · ":"";ht("goal").textContent=i.challenge?hi[i.trial].task:a+o,ht("goal").hidden=!n,ht("aim").hidden=!n||i.ai,ht("loft").hidden=!i.tossing,ht("bitta").hidden=!i.bitta||i.ai,ht("message").hidden=i.phase!=="report"&&i.phase!=="knockout",ht("message").classList.toggle("impact",i.phase==="knockout"),i.phase==="knockout"&&(ht("message").innerHTML="<b>"+(i.challenge?"Bank shot!":"Final strike!")+"</b>"),i.phase==="report"&&(ht("message").innerHTML=`<b>${i.result}</b><span>${i.detail}</span>`);const l=i.mode==="local"?"No guide":ch[e];if(ht("tip").textContent=i.resetting?"Free return · Auto-toss at zero":i.qualifying?"First to sink hunts first · No captures yet":i.bitta?"Too close? Use Bitta or flick":i.challenge&&i.trial===1?"Try side spin on the marble widget":i.opening?l+" · Pull back, release to flick":i.challenge?"Drag back to aim · Release to flick":i.current.y<.15?"Flick from the pit · Pull for power":i.bank[i.targetIndex].length?"Hit to claim · "+l:"Their bank is empty",s&&n){const c=G3(i);ht("goal").innerHTML="<strong>Lesson "+(c.stage+1)+"/5</strong> "+c.title,ht("tip").textContent=c.tip}ht("tip").hidden=!1,ht("spin").classList.toggle("red",!!i.active),iv(i,t),Pi()}function xr(i,t="hall",e="home"){Ln(i,Pn(e,e==="home"?"Back to menu":"Back","close")),ht("modal").firstElementChild.classList.add(t),Pi()}function fh(i){return i?`<div class="news" role="status">${i}</div>`:""}const vd=i=>`<b style="color:${Zr[se[i].tier]}">${jr[se[i].tier]}</b>`,_d=i=>`<p class="schedule">${i} · Changes at 00:00 UTC</p>`,xd=["Striker","Bank 1","Bank 2"];function Al(i,t,e=""){const n=i.lineup.map((o,a)=>`<button data-do="inspect${o}">${ze(o)}<span><small>${xd[a]}</small>${se[o].name}</span></button>`).join(""),s=jr.map((o,a)=>`<button data-do="tier${a}" aria-pressed="${a===t}">${o}</button>`).join(""),r=se.filter(o=>o.tier===t).map(o=>{const a=o.id,l=i.owned[a];return`<button data-do="inspect${a}" class="showcase">
      ${ze(a,176)}<b>${o.name}</b>
      <small>${l?"Owned ×"+l:"Preview"}${i.lineup.includes(a)?" · Active":""}</small></button>`}).join("");xr(We(i.owned.filter(Boolean).length+" of 30 designs · "+i.gold+" gold","Collection")+fh(e)+`
    <div class="lineup">${n}</div>
    <div class="tiers">${s}</div>
    <div class="showcases">${r}</div>
    <small class="explain">Inspect any marble to see its source. Equip a striker and two bank marbles. Match captures never change ownership.</small>
    <div class="row startrow">${zt("solo","Play","solo","gold")}${zt("shop","Store","shop","cream")}</div>`)}let ys;function Md(i,t,e){if(!ys)return;const n=ys;if(!n.canvas.isConnected||ht("modal").hidden){ys=void 0;return}e&&(n.time+=Math.min(.08,t)),!(!n.dirty&&(!e||n.id<20||i<n.next))&&(n.dirty=!1,n.next=i+40,Vo(n.canvas,n.id,n.time,n.angle))}function rv(i,t,e,n){const{name:s,core:r,shell:o}=se[t],a=D3[t-25],l=i.first[t],c=i.owned[t],h=i.lineup,f=l?`Owned ×${c} · ${l.from} · ${l.day?l.day+" UTC":"original date unknown"}`:"Locked · Preview",p=xd.map((b,S)=>`<button data-do="wear${t}-${S}" aria-pressed="${t===h[S]}">${b}</button>`).join(""),m=e==="shop"&&Qi(n).stock.includes(t),v=Ho[se[t].tier],g=m?`<button class="gold wide" data-do="buy${t}" ${i.gold<v?"disabled":""}>${i.gold<v?"Need "+(v-i.gold)+" more gold":"Buy one · "+v+" gold"}</button><small class="explain">Balance · ${i.gold} gold</small>`:"";xr(`<section class="cabinet" style="--lamp:${r};--enamel:${o}">
    <div class="relic"><canvas width="580" height="580" id="lens" aria-label="${s} glass miniature"></canvas></div>
    <div class="zoom">${zt("rotate","Turn","rotate","light")}<label>Zoom <input id="zoom" type="range" min="100" max="192" value="100" aria-label="Zoom marble"></label></div>
    <small>Drag the glass to rotate</small>
    </section><section class="story"><div class="grade">${vd(t)} ${a?"· "+a[0]:""}</div>
    <h2>${s}</h2><small>${f}</small>
    ${a?`<p>${a[1]}</p>`:""}
    <div class="clue">${U3(t)}</div>
    ${g}
    ${c&&!m?`<h3>Equip or swap</h3><div class="switch">${p}</div>`:""}
    <div class="row startrow">${zt("inspect"+(t+29)%30,"Previous","prev","light")}${zt("inspect"+(t+1)%30,"Next","next","light")}</div>
    </section>`,"inspection",e);const d=ht("lens"),u=ys={canvas:d,id:t,angle:0,time:0,next:0,dirty:!0};let _=-1,x=0;d.onpointerdown=b=>{_=b.pointerId,x=b.clientX,d.setPointerCapture(_)},d.onpointermove=b=>{b.pointerId===_&&(u.angle+=(b.clientX-x)*.017,u.dirty=!0,x=b.clientX)},d.onlostpointercapture=d.onpointerup=d.onpointercancel=()=>{_=-1};const M=ht("zoom");M.oninput=()=>{d.style.transform="scale("+Number(M.value)/100+")"},Md(0,0,!1)}function av(){ys&&(ys.angle+=Math.PI/6,ys.dirty=!0)}function Rl(i,t,e=""){const n=Qi(t),s=n.stock.map(a=>`<button class="showcase" data-do="inspect${a}">${ze(a,128)}<b>${se[a].name}</b><small>${Ho[se[a].tier]} gold · ×${i.owned[a]}</small></button>`).join(""),r=se.filter(a=>a.id!==n.trade&&i.spare(a.id)>=n.cost),o=sr(t,[0,1,2].find(a=>Qi(sr(t,a)).trade===26));xr(We("Earned balance · "+i.gold+" gold","Store")+fh(e)+_d(t)+`
    <div class="showcases goods">${s}</div>
    <small class="explain">Initial prices · Tap to inspect and confirm. Win solo, Cup or Hunt matches and complete achievements to earn gold.</small>
    <div class="trader"><button class="offer" data-do="inspect${n.trade}">${ze(n.trade,142)}<span>Merchant · ${vd(n.trade)}<b>${se[n.trade].name} ×1</b></span></button>
    <p>Give ${n.cost===2?"two spare copies of one design":"one spare copy"}. Keep at least one of each design and all equipped copies.</p>
    ${r.length?`<div class="swaps">${r.map(a=>zt("offer"+a.id,"Give "+a.name+" ×"+n.cost+" · "+i.spare(a.id)+" spare","","light")).join("")}</div>`:"<small>No eligible duplicates yet.</small>"}
    ${n.trade===26?"":`<small>Mirage Heart trade returns ${o} UTC.</small>`}</div>`)}function ov(i,t,e){const{trade:n,cost:s}=Qi(t);xr(We("Merchant","Confirm exchange")+`<div class="exchange">${ze(e)}${tn("next")}${ze(n)}</div>
  <p>Give <b>${se[e].name} ×${s}</b> and receive <b>${se[n].name} ×1</b>.</p>
  <p>You will keep ${i.owned[e]-s} of the offered marble. No gold changes hands.</p>
  ${zt("trade"+e,"Confirm trade","check","gold wide")}`,"trade","shop")}function lv(i){const t=i.values();xr(We(i.titles.filter(Boolean).length+" of "+ia.length+" earned","Achievements")+`<div class="achieves">${ia.map((e,n)=>`<div class="${i.titles[n]?"done":""}">
      ${e.id<0?tn(i.titles[n]?"check":"award"):`<button class="peek" data-do="inspect${e.id}" aria-label="Inspect ${se[e.id].name}">${ze(e.id)}</button>`}
      <span><b>${e.name}</b><small>${e.task}</small><strong>${e.gold} gold${e.id>=0?" · "+se[e.id].name:""}</strong></span>
      <em>${i.titles[n]?"Earned":Math.min(i.goals[n],t[n])+" / "+i.goals[n]}</em>
    </div>`).join("")}</div>`)}function ja(i,t,e=""){const n=sa(t),s=r=>[1,2,3,4].map(o=>sr(t,o)).find(o=>sa(o).some(a=>a.prize===r));xr(We("Visiting rivals","Marble Hunt")+_d(t)+fh(e)+`<div class="encounters">${n.map((r,o)=>{const a=i.leg(r);return`<article>
        <button class="peek" data-do="inspect${r.prize}" aria-label="Inspect ${se[r.prize].name}">${ze(r.prize,160)}</button>
        <span><b>${r.name} · ${Ze[r.arena].name}</b>
        <strong>${se[r.prize].name} ×1</strong>
        <small>${zc[r.style]} · ${Array.from({length:r.legs},(l,c)=>ko[r.level-r.legs+1+c]).join(" / ")}</small></span>
        ${a>=r.legs?"<em>Won</em>":zt("hunt"+o,r.legs>1?"Stage "+(a+1)+"/"+r.legs:"Play","","gold")}
      </article>`}).join("")}</div>
    <p>Win every stage for the prize. A loss keeps your stage. Easy has the full guide, Medium has five dots and Hard has none.</p>
    <small class="explain">Next Beach Collector · Goa · ${s(25)} UTC<br>Next Rainkeeper · Kerala · ${s(27)} UTC</small>`)}const Go=19,Rc=["#62e2ff","#ff806d","#a5fc70","#e6a6ff","#ffcb51","#ff94cd"];class Gn extends Du{constructor(e,n=0){super("local");P(this,"sets");P(this,"bank");P(this,"secured");P(this,"names");P(this,"gone");P(this,"threw");P(this,"focus",1);P(this,"victim",-1);P(this,"orphanReturn",!1);P(this,"spanFrom",-1);P(this,"version",1);this.sets=e.map(s=>s.set.slice()),this.names=e.map(s=>s.name),this.bank=this.sets.map(s=>s.slice(1)),this.secured=e.map(()=>[]),this.gone=e.map(()=>!1),this.threw=e.map(()=>!1),this.world={arena:n,openEdges:!0,posts:[],balls:e.map((s,r)=>oi(Dc[r],ri,!1))},this.begin(0)}get opening(){return this.threw.some((e,n)=>!e&&!this.gone[n])}get targetIndex(){return this.focus}name(e=this.active){return this.names[e]}leftOn(e){return this.gone[e]?0:this.bank[e].length+1}remaining(){return this.names.map((e,n)=>n).filter(e=>!this.gone[e])}clockwise(e){for(let n=1;n<=this.names.length;n++){const s=(e+n)%this.names.length;if(!this.gone[s])return s}return-1}nearest(e){return this.remaining().filter(n=>n!==e).sort((n,s)=>Rn(this.world.balls[e],this.world.balls[n])-Rn(this.world.balls[e],this.world.balls[s]))[0]??(e?0:1)}get bitta(){const e=this.spanFrom;if(this.phase!=="aim"||!this.bonus||this.usedSpan||e<0||this.gone[e]||!this.hunting)return;const n=Pu(this.current,this.world.balls[e]);if(!n)return;const s=this.current,r=n.x-s.x,o=n.z-s.z,a=Math.hypot(r,o);let l=a;for(const[c,h]of this.world.balls.entries()){if(!h.live||c===this.active||c===e)continue;const f=((h.x-s.x)*r+(h.z-s.z)*o)/a,p=Math.abs((h.x-s.x)*o-(h.z-s.z)*r)/a,m=2*Lt+.004;f>0&&p<m&&(l=Math.min(l,f-Math.sqrt(m*m-p*p)))}if(l>=.01)return{x:s.x+r*l/a,z:s.z+o*l/a}}takeBitta(){return super.takeBitta()?(this.version++,!0):!1}begin(e){this.active=this.next=e,this.phase="aim",this.time=Fl,this.hit=!1,this.claim=void 0,this.flick=void 0,this.victim=-1,this.ticks=0,this.exits=[],delete this.world.anchor,this.tossing&&Object.assign(this.current,this.line(e)),this.resetting&&!this.orphanReturn&&(this.world.anchor=this.bonusOwner),this.focus=this.bonus&&this.spanFrom>=0&&!this.gone[this.spanFrom]?this.spanFrom:this.nearest(e),this.version++}shoot(e){if(!super.shoot(e))return!1;const n=this.world.balls[this.nearest(this.active)];return this.flick=Uo(this.current,{...e,loft:this.tossing?e.loft:0},n?.live?n:void 0,this.world.arena),this.version++,!0}motion(){return this.phase!=="rolling"||this.driveFinger()?!1:(go(this.world,e=>{const n=e.pair;if(this.hunting&&this.victim===-1&&n?.includes(this.active)){const s=n[0]+n[1]-this.active;this.gone[s]||(this.hit=!0,this.victim=s)}this.onSound?.(e)}),this.onRoll?.(this.world.balls,this.turn),++this.ticks>=Oc||Fc(this.world))}advance(e=Ve){this.phase==="rolling"?this.motion()&&(this.exits=vo(this.world),this.finishShot(!1)):this.phase==="report"?(this.time-=e,this.time<1e-6&&(this.turn++,this.begin(this.next))):this.phase==="aim"&&(this.time-=e,this.time<1e-6&&(this.resetting?this.shoot({angle:this.bearing,power:.46,loft:.25,roll:0,side:0}):this.finishShot(!0)))}finishShot(e){this.bonus=!1,this.usedSpan=!1,this.version++,this.phase="report",this.time=1.45;const n=this.active,s=this.victim;if(this.next=this.clockwise(n),this.resetting)this.next=this.bonusOwner,this.bonusOwner=-1,this.bonus=!this.orphanReturn,this.orphanReturn=!1,this.result="Return settled",this.detail=this.name(this.next)+(this.bonus?" gets the bonus shot":" to hunt");else if(this.opening)this.threw[n]=!0,this.toss++,this.result=e?"Time’s up":zn(this.current)?"In the pit":"Toss settled",this.detail=this.name(this.next)+" tosses next",this.opening||(this.finishOpening(this.remaining()),this.time=2);else if(this.qualifying)this.finishQualifying(e),this.time=1.82;else if(this.hunting&&!e&&s>=0)if(this.claim=Iu(this.sets,this.bank,this.secured,s,n),this.spanFrom=-1,this.focus=s,this.bonus=!0,this.next=n,this.result=this.name(n)+" · Bonus turn",this.detail="One from "+this.name(s)+"’s bank",this.claim.slot===0){if(this.gone[s]=!0,this.world.balls[s].live=!1,this.remaining().length===1){this.end(n,this.name(n)+" wins!","Final striker captured");return}this.detail=this.name(s)+" eliminated · Final striker captured"}else Rn(this.current,this.world.balls[s])<=Bc&&(this.spanFrom=s),zn(this.world.balls[s])&&(this.next=s,this.bonus=!1,this.bonusOwner=n,this.time=2.15,this.result="Pit reset",this.detail=this.name(s)+" returns before "+this.name(n)+"’s bonus");else this.result=e?"Time’s up":"Missed",this.detail=this.name(this.next)+" to hunt";this.exits.length&&(this.detail+=" · Returned to edge")}forfeit(e){if(this.phase!=="aim"||!e.some(o=>!this.gone[o]))return;const n=this.opening,s=this.resetting?this.active:-1;for(const o of e)this.gone[o]=!0,this.world.balls[o].live=!1;this.version++;const r=this.remaining();if(r.length<2){this.end(r[0]??-1,r.length?this.name(r[0])+" wins!":"Draw","Disconnected or left");return}if(this.resetting&&this.gone[this.bonusOwner]&&(this.bonusOwner=-1,delete this.world.anchor,!this.gone[this.active])){this.bonusOwner=this.clockwise(this.active),this.orphanReturn=!0;return}this.gone[this.active]?(this.bonus=!this.orphanReturn&&s>=0&&this.bonusOwner>=0&&!this.gone[this.bonusOwner],this.orphanReturn=!1,this.next=this.bonus?this.bonusOwner:this.clockwise(this.active),this.bonusOwner=-1,delete this.world.anchor,n&&!this.opening&&this.finishOpening(this.remaining()),this.turn++,this.begin(this.next)):this.gone[this.focus]&&(this.focus=this.nearest(this.active))}snapshot(){const{world:e,active:n,turn:s,phase:r,toss:o,huntOpen:a,time:l,next:c,bonusOwner:h,bonus:f,winner:p,result:m,detail:v,version:g,bank:d,secured:u,threw:_,gone:x,claim:M,flick:b,ticks:S,focus:R,victim:I,hit:T,usedSpan:w,spanFrom:F,exits:z}=this;return{world:e,active:n,turn:s,phase:r,toss:o,huntOpen:a,time:l,next:c,bonusOwner:h,bonus:f,winner:p,result:m,detail:v,version:g,bank:d,secured:u,threw:_,gone:x,claim:M??null,flick:b??null,ticks:S,focus:R,victim:I,hit:T,usedSpan:w,spanFrom:F,exits:z}}sync(e){Object.assign(this,e,{huntOpen:e.huntOpen===!0,claim:e.claim??void 0,flick:e.flick??void 0})}}const Wf=i=>i.map(t=>({...t}));class cv{constructor(){P(this,"frames",[]);P(this,"rotations",[]);P(this,"data");P(this,"impact",-1);P(this,"playhead",0);P(this,"duration",0);P(this,"running",!1)}begin(t,e=t.world.balls.map(()=>new dn)){this.running=!1,this.impact=-1,this.frames=[Wf(t.world.balls)],this.rotations=[t.world.balls.map((n,s)=>e[s]?.clone()??new dn)],this.data={pose:this.rotations[0],world:{arena:t.world.arena,balls:this.frames[0],posts:t.world.posts.map(n=>({...n}))},phase:"rolling",ticks:0,turn:t.turn,view:t.view,hunting:t.hunting,active:t.striker,target:t.targetIndex,flick:t.flick?{...t.flick}:void 0}}capture(t){if(!this.data)return;t.phase==="knockout"&&this.impact<0&&(this.impact=this.frames.length);const e=this.frames.at(-1),n=this.rotations.at(-1);this.rotations.push(t.world.balls.map((s,r)=>{const o=s.x-e[r].x,a=s.z-e[r].z,l=new J(a,0,-o),c=l.length()/Lt;return c>0?new dn().setFromAxisAngle(l.normalize(),c).multiply(n[r]):n[r]})),this.frames.push(Wf(t.world.balls))}fromRoom(t){const e=t.finalShot,n=t.game?.claim;if(!e||e.turn!==t.game?.turn||!n||n.slot!==0)return!1;const s=new Gn(t.seats,t.arena);s.sync(structuredClone(e)),s.focus=n.from,this.begin(s);for(let r=0;r<1300;r++){const o=s.motion();if(s.victim>=0&&this.impact<0&&(this.impact=this.frames.length),this.capture(s),o)break}return this.impact>=0&&s.victim===n.from}start(){return!this.data||this.frames.length<2?!1:(this.playhead=0,this.duration=Math.min(4.6,Math.max(1.7,(this.frames.length-1)*Ve*1.78)),this.running=!0,!0)}skip(){this.running=!1}sample(t,e){if(!this.running||!this.data)return;const n=this.playhead===0?0:this.data.ticks+1;this.playhead+=t;const s=Math.min(1,this.playhead/this.duration),r=this.impact<0?s*(this.frames.length-1):s<.57?this.impact*s/.57:this.impact+(this.frames.length-1-this.impact)*(s-.57)/.43,o=Math.min(this.frames.length-1,Math.round(r));if(e)for(let a=n;a<=o;a++)e(this.frames[a],this.data.turn);return this.data.world.balls=this.frames[o],this.data.pose=this.rotations[o],this.data.ticks=o,this.data.flick&&(this.data.flick.tick=o),s>=1&&(this.running=!1),this.data}}const yd=[[249,304],[214,363],[211,191],[248,438],[234,130],[259,113]],hv=[[-1,"M492,484 489,486 492,492 493,488ZM490,483 489,482 489,484ZM485,473 484,474 486,475 486,474ZM488,473 487,473 488,474ZM487,469 486,470 487,473 488,472ZM482,468 481,469 483,470 482,469ZM478,456 476,455 476,456ZM473,429 471,431 471,435 474,434ZM475,420 474,422 474,423 476,422ZM470,420 469,419 469,420ZM480,413 479,413 481,415ZM476,409 475,415 474,415 474,414 473,416 476,421 477,419 476,418 477,418 476,419 475,418 477,415 476,414 476,415 476,416 475,416 477,413ZM480,411 481,411 481,410ZM477,408 476,409 477,412 477,410 478,410ZM480,406 479,399 478,399 479,399 478,401 478,400 477,400 477,401 477,402 476,401 476,408 479,408 477,407 478,407 477,406 479,407ZM476,398 475,400 475,401 476,400ZM478,395 478,400 479,398 478,397 478,396 479,398 480,397 481,394 480,394 479,393 481,392 480,389 478,391Z"],[-1,"M363,306 362,308 360,308 359,311 355,312 353,311 351,308 351,309 349,306 346,309 344,308 346,310 340,313 341,317 337,316 335,319 333,315 330,323 326,322 321,326 311,327 310,328 317,332 311,335 310,337 304,337 303,338 306,339 306,341 301,337 298,339 297,343 295,342 288,345 287,350 284,349 281,353 276,352 272,355 257,354 258,359 256,361 258,365 257,368 253,367 254,369 253,374 256,376 255,379 260,378 261,380 262,378 263,380 261,381 262,383 262,385 261,383 255,380 257,384 256,387 258,387 259,384 262,385 262,388 266,387 268,384 272,385 271,388 276,389 275,393 278,394 277,400 275,399 273,403 275,404 278,402 280,397 286,398 287,395 290,395 290,393 295,395 299,391 298,390 301,391 300,381 301,374 299,367 302,358 308,355 311,357 316,348 322,348 330,345 330,337 356,318 365,307Z"],[-1,"M527,154 523,151 519,153 514,158 505,156 503,153 497,157 493,163 485,163 483,168 476,171 476,173 474,176 469,175 465,177 460,175 460,179 466,181 468,190 475,188 487,189 492,187 498,180 497,179 500,180 516,174 522,174 519,177 520,182 522,183 520,184 515,184 511,187 512,193 525,184 532,182 538,187 535,179 541,175 542,170 531,166 528,168 526,167 531,161 529,157 524,160 523,157Z"],[-1,"M481,227 487,213 485,210 491,203 491,206 494,204 494,200 498,195 498,196 500,193 514,186 515,184 520,184 522,183 520,182 519,177 522,174 516,174 500,180 497,179 498,180 488,189 480,189 475,188 467,190 448,191 444,189 436,192 436,197 435,198 435,199 434,198 434,200 436,204 436,211 438,209 437,207 440,203 451,204 452,206 455,205 455,207 459,205 460,203 461,204 464,201 465,203 470,202 468,208 471,207 475,209 474,211 477,215 473,216 473,220 469,219 469,229 472,229 473,231 477,225 478,227Z"],[-1,"M356,180 352,181 352,183 355,190 358,190 360,194 355,193 353,196 356,197 356,199 354,200 355,202 363,207 355,207 352,211 345,215 347,225 354,223 356,226 358,225 361,229 365,225 367,227 369,227 377,224 378,221 383,221 388,227 390,224 397,224 401,215 403,215 404,213 408,214 407,211 411,211 411,208 407,204 414,198 413,195 410,198 408,196 401,198 397,196 397,194 392,197 387,194 380,194 377,190 371,192 371,190 363,187 363,183Z"],[-1,"M254,132 252,132 253,133Z"],[-1,"M345,232 342,235 337,234 333,236 321,234 322,237 321,240 325,240 329,243 328,246 325,247 321,255 314,256 312,262 311,261 308,267 308,274 304,275 307,288 304,289 306,292 304,296 306,296 311,301 309,304 306,302 304,304 302,308 303,311 301,312 308,317 308,320 312,320 312,326 317,326 319,319 329,309 329,302 326,300 327,296 324,294 324,292 329,293 331,295 334,295 334,296 336,295 336,293 332,292 331,280 333,281 335,276 343,276 344,272 346,273 345,270 348,265 349,260 354,257 354,254 359,250 355,246 354,238 351,239 350,236Z"],[-1,"M201,288 199,289 200,291 203,292 203,290 201,291ZM199,287 198,286 197,287Z"],[-1,"M257,160 254,165 259,167 261,165 261,162Z"],[1,"M212,356 210,357 211,362 212,363 213,366 213,367 215,368 215,369 216,369 217,369 218,367 218,365 218,364 219,364 218,361 218,360 218,358 217,358 214,359 213,357Z"],[-1,"M198,268 195,269 194,270ZM187,222 172,223 172,226 174,227 169,230 166,229 166,227 158,230 152,229 142,230 141,228 141,233 134,234 133,239 135,239 136,237 140,235 137,240 140,243 140,244 139,245 151,251 160,247 161,249 160,247 162,245 171,245 164,248 165,249 160,256 155,257 154,256 146,260 147,257 144,257 145,256 143,258 161,277 170,283 188,275 190,269 189,264 194,260 198,259 197,261 194,260 193,264 196,263 194,268 195,268 199,268 194,272 196,271 195,276 197,279 199,284 196,291 201,288 201,291 206,290 206,282 210,285 213,282 213,278 208,275 211,275 213,272 218,271 212,271 211,266 216,264 215,258 218,257 215,255 219,253 220,249 215,244 209,241 209,239 205,236 205,231 203,233 201,230 203,228 201,226 199,228 194,225 192,227 189,224 191,224Z"],[-1,"M254,130 255,137 252,137 250,142 248,140 245,141 245,145 243,147 234,146 231,150 231,146 225,143 221,144 221,146 223,147 222,153 226,152 229,155 234,154 236,164 243,171 241,171 243,172 242,175 245,176 244,173 247,173 246,170 249,171 250,174 254,170 256,171 254,178 256,178 257,176 259,176 264,174 263,167 261,165 258,167 254,164 255,161 259,160 258,147 264,137 259,136 258,133 255,129Z"],[5,"M253,94 239,100 241,102 240,105 241,107 237,109 236,112 241,114 245,123 247,121 248,124 251,125 251,128 258,133 259,136 264,137 268,135 266,132 269,126 275,124 284,126 280,121 282,119 280,116 281,113 276,109 276,105 274,106 275,102 270,104 266,98 261,101 255,98Z"],[-1,"M222,67 215,67 214,70 210,71 209,75 206,74 209,97 219,101 224,100 224,106 228,106 235,109 241,104 240,99 241,100 248,95 253,94 248,90 245,90 246,87 242,83 240,84 238,80 234,79 229,69 227,71 222,69Z"],[-1,"M404,213 398,218 397,224 390,224 388,227 383,221 378,221 377,224 369,227 367,227 365,225 361,229 358,225 356,226 354,223 346,225 345,231 350,236 351,239 354,238 355,246 356,249 360,249 354,255 358,258 369,256 370,259 368,262 371,263 374,261 379,261 379,263 381,263 383,254 388,258 394,259 393,254 388,251 390,248 381,246 380,241 383,241 383,239 386,242 388,239 393,238 393,235 399,236 399,232 402,233 403,231 406,231 405,229 407,227 407,224 409,224 407,222 409,219 407,214Z"],[-1,"M261,316 258,321 255,320 255,324 252,325 252,328 249,327 247,329 247,333 241,333 237,331 237,339 232,339 231,340 227,339 227,341 224,342 224,344 221,343 218,345 221,351 219,352 220,352 219,356 215,358 218,358 219,364 215,371 218,372 223,385 226,402 233,404 234,409 240,414 244,413 244,415 251,419 254,419 256,416 262,417 263,414 265,414 266,410 263,410 265,407 264,403 266,403 268,400 273,402 275,399 277,400 278,395 278,393 275,393 276,389 271,388 272,385 269,386 270,384 263,388 259,384 258,387 256,387 257,384 255,380 261,383 262,385 261,381 263,379 261,378 261,380 258,378 258,380 255,379 256,376 253,374 254,369 253,367 257,368 258,365 256,361 258,358 256,355 263,354 263,349 264,349 259,346 263,344 263,338 261,335 266,331 262,329 265,323 264,322 264,319 261,318Z"],[3,"M228,401 226,402 231,413 232,413 233,415 234,416 235,417 236,417 240,426 250,459 256,467 258,468 260,465 258,458 262,450 258,449 259,438 256,440 254,438 255,431 251,429 253,427 252,425 248,425 250,423 245,421 245,419 248,418 248,417 236,411 234,409 234,405Z"],[-1,"M224,37 215,41 209,39 212,42 201,42 200,46 194,50 193,54 201,55 206,60 211,60 210,65 218,67 221,66 222,69 227,71 229,69 234,79 238,80 240,84 242,83 246,87 245,90 248,90 255,98 261,101 266,98 270,104 275,102 274,106 281,103 281,106 284,108 292,103 289,98 290,94 283,92 283,89 285,89 283,84 290,83 292,79 291,76 295,76 295,74 299,73 302,59 298,56 295,56 289,53 286,55 276,56 272,60 269,59 270,61 261,61 263,60 261,57 253,55 253,52 251,50 239,45 233,37 227,39Z"],[-1,"M200,469 201,469 201,468ZM209 442l1 1-1 1-1-1ZM195 435l1 1-1 1-1-1ZM210 431l1 1-1 1-1-1ZM189 430l1 1-1 1-1-1ZM196 426l1 1-1 1-1-1ZM197 424l1 1-1 1-1-1Z"],[-1,"M275,190 256,200 249,207 251,213 255,214 261,212 262,216 254,218 255,220 253,221 257,224 256,226 253,225 255,231 252,230 252,229 249,231 245,230 245,228 242,234 236,236 235,233 240,232 238,227 241,226 240,222 231,222 231,220 234,220 232,220 233,217 230,217 228,220 226,219 226,221 228,222 226,223 225,221 224,226 226,226 224,229 227,230 228,233 227,239 221,243 224,245 218,247 221,250 219,253 215,255 218,257 215,258 216,264 220,263 222,268 227,269 231,272 243,272 244,277 251,275 253,269 260,267 264,267 265,270 262,270 263,272 269,272 275,269 276,271 283,271 283,269 287,267 291,268 292,270 302,269 304,272 307,273 308,267 311,261 312,262 314,256 321,255 325,247 328,246 329,243 325,240 321,240 322,237 321,234 323,236 335,235 337,234 335,231 337,224 332,222 330,224 329,221 326,221 325,218 321,217 320,215 319,217 316,216 314,220 309,219 310,215 308,216 309,217 306,216 307,217 305,217 306,218 303,218 304,215 302,212 296,214 296,217 290,216 291,214 288,213 288,216 284,216 284,214 282,216 283,213 282,215 281,213 284,212 283,210 282,210 282,211 282,212 280,211 281,213 279,211 276,214 278,214 281,221 281,224 282,223 284,228 281,230 277,227 275,229 272,220 276,216 274,212 276,210 281,209 281,207 286,198 284,193Z"],[0,"M222,268 219,263 218,264 211,266 212,271 219,270 213,272 211,275 208,275 213,278 213,282 210,285 206,282 206,290 202,292 198,290 195,295 198,303 197,310 198,308 200,310 198,313 204,334 204,345 209,357 212,356 214,359 219,356 220,352 219,352 221,350 219,349 218,345 221,343 224,344 224,342 227,341 227,339 231,340 232,339 237,339 237,331 241,333 247,333 247,329 249,327 252,328 252,325 255,324 255,320 258,321 260,316 261,318 264,318 264,315 266,315 269,311 267,308 268,303 272,304 272,302 274,301 274,294 282,297 283,300 287,301 287,299 291,300 295,299 298,302 296,306 297,311 300,313 303,311 302,308 305,303 310,303 311,300 306,296 304,296 306,292 304,289 307,288 304,277 308,273 304,272 302,269 292,270 291,268 287,267 283,269 283,271 276,271 275,269 269,272 264,273 262,270 265,270 264,267 260,267 253,269 251,275 246,277 244,276 243,272 232,272 227,269Z"],[-1,"M486,214 481,222 480,231 496,236 504,217 502,215 504,211 502,210 502,208 498,211 491,210 489,215Z"],[-1,"M464,201 461,204 460,203 459,205 455,207 455,205 452,206 451,204 440,204 437,207 438,209 436,210 436,214 444,216 467,215 472,218 477,215 474,211 475,209 471,207 468,208 468,204 470,202 465,203Z"],[-1,"M477,225 473,231 470,229 470,236 474,263 476,261 479,264 483,259 482,247 484,248 485,246 486,238 485,232 480,231 480,227 478,227Z"],[-1,"M511,193 511,187 507,189 498,196 498,195 494,200 494,204 491,206 491,204 491,203 485,210 487,214 489,215 492,210 498,211 502,208 503,211 507,210 511,202 509,196Z"],[-1,"M383,254 381,263 379,263 379,261 373,261 371,263 368,262 370,259 369,256 358,258 354,255 354,257 349,260 348,265 345,270 346,273 344,272 342,276 335,276 333,281 331,280 332,292 336,293 336,295 331,295 329,293 324,292 324,294 327,296 326,300 329,302 329,309 319,319 317,326 326,322 330,323 333,315 335,319 337,316 341,317 340,313 346,310 344,308 346,309 349,306 353,311 358,311 360,308 363,307 362,306 365,307 373,299 387,294 393,288 393,285 397,282 395,282 394,275 398,270 403,269 403,267 398,263 396,265 396,262Z"],[-1,"M296,428 294,429 296,431ZM296,414 294,414 293,415 295,415Z"],[4,"M240,105 235,109 233,108 232,111 223,115 221,117 223,122 222,123 221,123 221,126 224,127 213,136 213,143 229,144 231,147 231,150 234,146 243,147 245,145 245,141 248,140 250,142 252,137 255,137 255,134 252,132 254,131 251,128 251,125 248,124 247,121 245,123 241,114 236,112 237,109 241,107Z"],[2,"M221,144 213,143 214,140 206,144 199,158 191,161 185,174 170,177 166,173 163,173 152,185 151,191 155,194 160,195 159,204 162,207 167,207 167,212 174,223 184,224 187,222 191,224 189,224 192,227 194,225 199,228 201,226 203,228 201,230 203,233 205,231 205,236 209,239 209,241 214,242 218,247 224,245 221,243 227,239 228,233 227,230 224,229 226,226 224,226 225,221 226,223 228,222 226,221 226,218 228,220 230,217 233,217 232,220 234,220 231,220 231,222 240,222 241,226 238,227 240,232 235,233 236,236 242,234 245,228 245,230 249,231 252,229 252,230 255,231 253,225 256,226 257,224 253,221 255,220 254,218 262,216 261,212 252,213 249,207 256,200 271,193 274,189 267,189 262,192 262,190 266,188 267,188 263,187 266,185 261,180 260,176 257,176 257,177 255,178 256,171 254,170 250,174 249,171 246,170 247,173 244,173 245,176 242,175 243,172 241,171 243,171 236,164 234,154 229,155 226,152 222,153 223,147 221,147Z"],[-1,"M419,172 412,174 413,176 410,185 411,186 416,187 423,184 421,180 422,175Z"],[-1,"M302,391 298,390 295,395 290,393 290,395 287,395 286,398 280,397 277,404 268,400 266,403 264,403 265,407 263,409 267,411 265,414 263,414 262,417 255,416 254,419 249,417 245,419 250,423 248,425 252,425 253,427 251,429 255,431 254,438 256,440 259,438 260,440 258,449 262,450 258,458 260,465 257,469 260,471 264,472 271,467 273,459 276,456 284,454 290,456 283,451 288,439 296,438 296,431 296,430 294,429 296,428 294,416 295,415 293,415 294,414 294,413 296,414 300,406Z"],[-1,"M275,295 274,301 272,302 272,304 268,303 267,308 269,311 263,316 265,323 262,329 266,331 261,335 263,338 263,344 259,346 264,348 263,352 265,355 272,355 276,352 281,353 284,349 287,350 288,345 295,342 297,343 298,339 301,337 306,341 306,339 303,338 304,337 310,337 311,335 317,332 310,328 313,326 312,326 312,320 308,320 308,317 305,314 297,311 297,301 287,299 287,301 283,300 282,297Z"],[-1,"M468,225 468,227 465,228 465,231 462,229 460,232 457,231 454,237 457,246 458,244 460,248 461,249 464,247 463,243 466,241 465,237 469,238 470,235 471,230Z"],[-1,"M290,128 285,121 283,124 284,126 275,124 269,126 266,132 267,135 264,137 269,139 266,145 270,149 275,146 277,147 283,151 280,153 283,156 286,156 290,160 296,160 297,162 302,156 303,147 311,140 313,140 302,135 301,132 296,128Z"],[-1,"M264,137 259,144 257,149 259,161 264,169 264,174 260,176 260,179 266,185 263,187 267,188 262,191 262,192 267,189 270,190 273,189 274,191 284,193 286,196 281,207 281,209 276,210 274,212 276,216 272,220 275,229 277,227 281,230 284,228 282,223 281,224 281,221 278,214 276,214 279,211 281,213 280,211 282,212 283,210 284,212 282,212 281,214 283,213 282,216 284,214 286,216 288,216 288,213 291,214 289,215 290,216 296,217 296,214 302,212 304,215 302,218 304,217 305,218 305,216 309,217 308,216 310,215 309,219 314,220 316,216 319,217 320,215 321,217 325,218 326,221 329,221 330,224 332,224 332,222 337,223 335,231 339,235 343,234 348,224 345,220 345,215 352,211 355,207 363,207 354,200 356,197 353,195 360,194 358,190 355,190 353,183 352,183 352,182 349,181 345,181 344,183 343,181 336,180 336,177 332,178 329,175 328,175 327,174 324,175 306,163 305,165 300,161 297,162 295,160 290,160 286,156 283,156 280,153 283,151 277,147 275,146 270,149 269,147 267,148 266,144 269,139Z"],[-1,"M420,270 420,268 420,267 420,269ZM416,269 416,267 415,267ZM417,266 415,266 416,269ZM419,268 418,266 418,269ZM412,265 411,266 411,268 412,268ZM419,264 418,265 418,266 419,266ZM423,264 421,264 422,268 423,267 425,269ZM424,263 423,264 424,264ZM410,185 413,191 411,195 413,195 414,198 407,204 411,210 407,212 408,214 407,216 409,219 407,222 409,224 407,224 407,227 405,229 406,231 403,231 402,233 399,232 399,236 393,235 393,238 388,239 386,242 383,239 379,244 385,248 390,248 388,251 393,254 394,259 392,261 396,262 396,265 399,264 403,269 407,267 413,262 412,260 410,260 409,259 413,260 414,270 414,266 416,266 416,264 418,265 419,263 421,263 420,267 420,268 421,268 421,267 420,266 421,266 422,269 421,264 423,263 425,264 425,261 422,248 424,245 420,244 421,241 418,238 418,235 421,233 420,229 415,227 410,223 412,219 416,219 416,215 423,216 424,214 422,213 421,210 418,210 411,204 412,201 417,198 415,196 416,193 420,198 419,199 425,199 423,197 424,196 426,201 432,204 436,194 436,192 432,191 426,191 420,185 416,187Z"]],fv=["Maharashtra","Goa","Rajasthan","Kerala","Punjab","Himachal Pradesh"],bd=[[431,320],[95,365],[82,211],[397,451],[102,87],[408,76]],uv=["#ffd491","#7bcad6","#ef945a","#75c59d","#e5b54e","#a3c6d6"],dv=["Old Street","Goa","Rajasthan","Kerala","Punjab","Himachal"];function pv(i,t){const e=sa(t).map((n,s)=>({...n,i:s,done:i.leg(n),tier:se[n.prize].tier}));return yd.map((n,s)=>{const r=e.filter(a=>a.arena===s).sort((a,l)=>l.tier-a.tier),o=r.filter(a=>a.done<a.legs);return{all:r,open:o,color:o.length?Zr[o[0].tier]:null}})}function mv(i){return`<svg class="chart" viewBox="0 0 600 530" aria-hidden="true">
    <defs>
      <pattern id="sea" width="57" height="50" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
        <path d="M0 0H57V50" stroke="#dbffff" stroke-opacity=".11" stroke-width="2" fill="none"/>
      </pattern>
      <linearGradient id="mica" x2="30%" y2="100%"><stop stop-color="#ffe4a5"/><stop offset="1" stop-color="#d49f66"/></linearGradient>
      <g id="land">${hv.map(([e,n])=>`<path d="${n}" fill="${uv[e]||"url(#mica)"}" ${e===i?'class="selected-state"':""} data-region="${e}"/>`).join("")}</g>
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
    ${yd.map(([e,n],s)=>{const[r,o]=bd[s];return`<g><path d="M${e} ${n}L${r} ${o}" stroke="#203347" stroke-width="5"/><path d="M${e} ${n}L${r} ${o}" stroke="#fff2c6" stroke-width="2" stroke-dasharray="6 4"/><circle cx="${e}" cy="${n}" r="7" fill="#21354a" stroke="#ffe8ac" stroke-width="2.7"/><circle cx="${e}" cy="${n}" r="3.5" fill="#ffb53e"/></g>`}).join("")}
  </svg>`}function uh(i,t,e=Re(),n=!1){const s=pv(i,e),r=bd.map(([a,l],c)=>{const{open:h,color:f,all:p}=s[c],m=p.map(v=>se[v.prize].name+", "+jr[v.tier]+(v.done>=v.legs?" claimed":"")).join(" · ")||"No hunt today";return`<button type="button" class="pin ${f?"lit":""}" data-do="pin${c}" style="--x:${a/6}%;--y:${l/5.3}%;--color:${f||"#809f9d"}" aria-pressed="${c===t}" aria-label="${fv[c]}${c?"":" · Old Street"} · ${m}">
      <span class="stamp">${pa(c)}</span><b>${dv[c]}</b>
      <span class="badges">${h.map(v=>`<i style="--rarity:${Zr[v.tier]}">${ze(v.prize,80)}</i>`).join("")}</span>
      <span class="chosen">${tn("check")}</span>
    </button>`}).join("");Ln(`<div class="atlas-map"><strong>INDIA</strong>${mv(t)}${r}</div><section class="atlas-info">
    <div class="eyebrow">${n?"Friends · Host picks":"Hunt map"} · 6 courts</div>
    <div id="visitInfo" aria-live="polite"></div>
    <div class="atlas-key"><span>Hunt glow · Resets 00:00 UTC</span><div>${jr.map((a,l)=>`<b style="color:${Zr[l]}">◆ ${a}</b>`).join("")}</div></div>
    <small class="credit">Simplified game map · Survey of India via indian_admin_boundaries (CC0)</small>
  </section>`,Pn(n?"netLobby":"home",n?"Back to room":"Back to menu","close")),ht("modal").firstElementChild.classList.add("atlas");function o(a){const l=Ze[a],c=s[a];ht("visitInfo").innerHTML=`<h2>${a?l.name:"Old Street"}</h2><div class="place">${a?l.place:"Fictional court · Maharashtra"}</div>
      <div class="pin-actions">${n?zt("netPick"+a,"Set court","check","gold"):zt("playAt"+a,"Play","solo","gold")+zt("visit"+a,"Look around","","light")}</div>
      <div class="pin-visitors">${c.all.map(h=>`<div>${ze(h.prize)}
       <span><b>${se[h.prize].name}</b><small style="color:${Zr[h.tier]}">${jr[h.tier]} · ${h.name}</small>
       <small>${h.legs>1?"Stage "+Math.min(h.done+1,h.legs)+"/"+h.legs+" · ":""}${ko[Math.min(h.level,h.level-h.legs+1+h.done)]}</small></span>
       ${h.done>=h.legs?"<em>Won</em>":n?"":zt("hunt"+h.i,"Hunt","","mint")}</div>`).join("")||'<div class="quiet">No visiting rival here today.</div>'}</div>`,Pi(),document.querySelectorAll(".chart path[data-region]").forEach(h=>h.classList.toggle("selected-state",h.getAttribute("data-region")===String(a)))}o(t);for(const a of document.querySelectorAll(".pin")){const l=Number(a.dataset.do.slice(3));a.onpointerenter=c=>{c.pointerType==="mouse"&&o(l)},a.onfocus=()=>o(l),a.onclick=()=>{document.querySelector(".pin[aria-pressed=true]")?.setAttribute("aria-pressed","false"),a.setAttribute("aria-pressed","true"),o(l)}}}class Za{constructor(){P(this,"readyState",0);P(this,"handle","");P(this,"onopen");P(this,"onclose");P(this,"onmessage");P(this,"hasPoll",!1);P(this,"error","");queueMicrotask(()=>{this.readyState===0&&(this.readyState=1,this.onopen?.())})}send(t){this.post(t)}async post(t){if(this.readyState!==1)return;const e=!t;e&&(this.hasPoll=!0);try{const n=await fetch("/rooms/sync",{method:"POST",mode:"same-origin",credentials:"omit",cache:"no-store",headers:{"Content-Type":"application/json","X-Gaddha":String(Go),...this.handle?{"X-Room-Channel":this.handle}:{}},body:t,keepalive:!!t,signal:AbortSignal.timeout(e?15e3:8e3)});if(!n.ok){this.error=n.status===403?"Server rejected the connection. "+(await n.text()).slice(0,76):"Room server returned HTTP "+n.status,this.finish(n.status===410?4001:1006);return}const s=await n.json();if(this.readyState!==1)return;this.handle=s.handle;for(const r of s.messages??[]){if(this.readyState!==1)return;this.onmessage?.({data:r})}if(s.code){this.finish(s.code);return}e&&(this.hasPoll=!1),!this.hasPoll&&this.readyState===1&&this.post("")}catch{this.finish(1006)}}finish(t){this.readyState!==3&&(this.readyState=3,this.onclose?.({code:t}))}close(){this.readyState===1&&this.handle&&this.send('{"type":"disconnect"}'),this.finish(1e3)}}const gv=()=>/^https?:$/.test(location.protocol)&&!!document.querySelector(`meta[name="gaddha-rooms"][content="${Go}"]`),Cl="gaddha-seat-v"+Go,Vr=()=>/^#join=([A-HJ-NP-Z2-9]{8})$/.exec(location.hash)?.[1]??"",Bi=i=>i.replace(/[<>&"']/g,""),Nn=i=>{const t=document.getElementById("netStatus");t&&(t.textContent=i)},Nr=(i,t="home")=>{Ln(i+(i.includes('id="netStatus"')?"":'<div id="netStatus" role="status"></div>'),t?Pn(t,"Close","close"):""),ht("modal").firstElementChild.classList.add("friends"),Pi()};function $f(){Vr()&&history.replaceState(null,"",location.pathname+location.search)}function Xf(i,t){return Bi(i)+(t?" · You":"")}class vv{constructor(t,e,n){P(this,"enabled",gv());P(this,"progress");P(this,"onState");P(this,"onHome");P(this,"ws");P(this,"fallback",!1);P(this,"key");P(this,"s");P(this,"board");P(this,"me",-1);P(this,"pending",!1);P(this,"retry",0);P(this,"retryTimer",0);P(this,"connected",!1);P(this,"picking",!1);P(this,"confirming",!1);this.progress=t,this.onState=e,this.onHome=n}get mine(){return this.connected&&!this.pending&&!this.confirming&&this.board?.active===this.me&&this.board.phase==="aim"}init(){if(this.enabled){try{const t=JSON.parse(sessionStorage.getItem(Cl)||"null");if(t&&(!Vr()||Vr()===t.code)&&/^[A-Z2-9]{8}$/.test(t.code)&&typeof t.token=="string"){this.key=t,this.reconnect();return}}catch{}Vr()&&this.entry()}}entry(t=""){if(!this.enabled)return;const e=this.progress();Nr(We("Private rooms · 2–6 players","Play with friends")+`<label>Display name<input id="netName" placeholder="Your nickname" maxlength="16" autocomplete="off" spellcheck="false"></label>
      <div class="net-kit">${e.lineup.map(n=>ze(n)).join("")}<span>${se[e.lineup[0]].name}<small>Striker + two in the bank</small></span></div>
      ${zt("netCreate","Create room","two","gold wide")}
      <div class="or">or join a friend</div>
      <div class="join"><input id="netCode" autocomplete="off" spellcheck="false" maxlength="10" aria-label="Invite code" placeholder="Invite code" value="${Vr()}">${zt("netJoin","Join","next","mint")}</div>
      <div id="netStatus" role="status"></div>
      <small class="explain">One player per device or tab. No aim guide. All prizes stay in the match. Change your set in Collection.</small>`),Nn(t),ht("netName").onkeydown=n=>{n.key==="Enter"&&ht("netCode").focus()},ht("netCode").onkeydown=n=>{n.key==="Enter"&&this.action("netJoin")}}lobby(){const t=this.s;this.picking=!1;const e=this.me===t.host,n=t.seats[this.me].ready,s=t.seats.length>=2&&t.seats.every(o=>o.ready&&o.online),r=e?"Changing court resets readiness.":"Your host picks the court and starts.";Nr(`<div class="eyebrow">Invite code · ${t.seats.length}/6 players</div><h2 class="code">${t.code}</h2>
      <div class="row clipboard">${zt("netCode","Copy code","","light")}${zt("netLink","Copy link","","light")}</div>
      <div class="net-court"><span class="mini">${pa(t.arena)}</span><b>${Ze[t.arena].name}</b>${e?zt("netAtlas","Map","aim","light"):""}</div>
      <div class="seats">${this.rows()}</div>
      <div class="row startrow">${zt("netReady",n?"Ready ✓":"Ready up","",n?"cream":"mint")}${e?`<button class="gold" data-do="netStart" ${s?"":"disabled"}>Start match</button>`:""}</div>
      <div id="netStatus" role="status"></div>
      <small class="explain"><span title="${this.ws instanceof Za?"HTTP polling":"WebSocket"}">Connected</span> · ${r} Lobby closes in ${Math.ceil(t.remaining/6e4)} min. Rejoin within 45 seconds of disconnecting.</small>
      ${zt("netLeave","Leave room","","light exit-room")}`,""),s||Nn(t.seats.length<2?"Share the code to invite a friend.":"Waiting for everyone to be ready.")}rows(){const t=this.s,e=this.board;return t.seats.map((n,s)=>{const r=e?e.gone[s]?"Out":e.phase==="end"&&e.winner===s?"Winner":n.online?"In play":"Offline":n.online?n.ready?"Ready":"Waiting":"Offline";return`<div style="--team:${Rc[s]}"><strong>${s+1}</strong>${ze(n.set[0])}<span>${Xf(n.name,s===this.me)}<small>${t.host===s?"Host · ":""}${e?e.secured[s].length+" won":se[n.set[0]].name}</small></span><i>${(e?e.gone[s]?[]:e.bank[s]:n.set.slice(1)).map(o=>ze(o)).join("")}</i><b>${r}</b></div>`}).join("")}send(t){return this.ws?.readyState!==1?!1:(this.ws.send(JSON.stringify(t)),!0)}move(t){if(!this.mine)return;const e=this.board;this.pending=this.send({type:t?"shot":"bitta",version:e.version,turn:e.turn,shot:t,focus:e.focus})}reconnect(){if(this.key){if(this.connected=!1,this.pending=!1,this.confirming=this.picking=!1,Nr(We("Friends","Reconnecting…")+"<p>The match clock continues. Your seat is held for 45 seconds.</p>"+zt("netLeave","Leave room","","light wide"),""),++this.retry>24){this.clear(),this.onHome(),this.entry("Could not reconnect. Check your network and try again.");return}this.connect({type:"resume",code:this.key.code,token:this.key.token})}}connect(t){if(!this.enabled)return;let e=!1;const n=this.ws=this.fallback?new Za:new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/rooms"),s=setTimeout(()=>{n===this.ws&&!this.connected&&n.close()},8500);n.onopen=()=>{n===this.ws&&(e=this.send({...t,protocol:Go}))},n.onclose=r=>{if(clearTimeout(s),n===this.ws){if(this.ws=void 0,this.connected=!1,!this.fallback&&!e&&r.code===1006){this.fallback=!0,this.connect(t);return}if(r.code===4001){this.clear(),this.onHome(),this.entry("Room expired. Create a new one.");return}this.key?this.retryTimer=window.setTimeout(()=>this.reconnect(),Math.min(2300,360+this.retry*310)):Nn(n instanceof Za&&n.error||"Room server unavailable. Please retry.")}},n.onmessage=r=>{if(n!==this.ws)return;const o=JSON.parse(r.data);if(o.type==="error"){if(this.pending=!1,o.message==="Seat still connected."){n.close();return}this.connected?this.board?ht("goal").textContent=o.message:Nn(o.message):this.key?(this.clear(),this.onHome(),this.entry(o.message)):(this.ws=void 0,n.close(),Nn(o.message));return}if(o.type==="seat"){this.connected=!0,clearTimeout(s),this.key={code:o.code,name:o.name,token:o.token};try{sessionStorage.setItem(Cl,JSON.stringify(this.key))}catch{}$f();return}if(o.type!=="state"||!this.key||o.code!==this.key.code||o.seq<=(this.s?.seq??0))return;const a=o,l=this.s,c=!l||l.game?.version!==a.game?.version||l.game?.phase!==a.game?.phase||l.game?.huntOpen!==a.game?.huntOpen||this.retry>0,h=this.retry>0;if(this.retry=0,this.s=a,this.me=a.seats.findIndex(f=>f.name===this.key.name),a.game){this.picking=!1,c&&(this.pending=!1);const f=this.board??(this.board=new Gn(a.seats,a.arena)),p=f.focus;f.sync(structuredClone(a.game)),!c&&this.me===f.active&&f.hunting&&f.world.balls[p]?.live&&(f.focus=p),f.phase==="end"&&(this.confirming=!1);const m=a.seats.some((v,g)=>v.online!==l?.seats[g]?.online);this.onState(f,a,c),f.phase!=="end"&&!this.confirming&&(c||m)&&this.hud(),f.phase==="end"&&(ht("hud").hidden=!0),h&&f.phase==="aim"&&(ht("goal").textContent="Reconnected · "+ht("goal").textContent)}else(!this.picking||a.host!==this.me)&&(this.lobby(),h&&Nn("Reconnected · Ready when you are."))}}hud(){const t=this.s,e=this.board,n=e.phase==="aim";ht("menu").hidden=!0,ht("modal").hidden=!0,ht("hud").inert=!1,ht("hud").hidden=e.phase==="end",ht("score").className="online",ht("pause").innerHTML=Pn("netOptions","Room details","two"),ht("transfer").replaceChildren();const s=e.active===this.me?"You":Bi(e.name());ht("score").innerHTML=`<div class="net-roster">${t.seats.map((o,a)=>{const l=Xf(o.name,a===this.me),c=this.mine&&e.hunting&&a!==e.active&&!e.gone[a],h=l+" · "+(e.gone[a]?"Out":e.bank[a].length+" banked · "+e.secured[a].length+" won");return`<button style="--team:${Rc[a]}" data-do="netFocus${a}" class="${a===e.active?"playing":""} ${e.gone[a]?"out":""}" ${c?"":"disabled"} aria-pressed="${e.hunting&&a===e.focus}" aria-label="${c?"Face ":""}${h}" title="${h}">
        ${ze(o.set[0],80)}<span class="pname">${a+1} ${this.me===a?"You":Bi(o.name)}</span><small>${e.gone[a]?"Out":o.online?`<i></i><i></i><em>${e.secured[a].length}</em>`:"Away"}</small></button>`}).join("")}</div><div id="clock">${n?Math.ceil(e.time):"•"}</div>`,t.seats.forEach((o,a)=>document.querySelectorAll(".net-roster button:nth-child("+(a+1)+") i").forEach((l,c)=>l.classList.toggle("full",e.bank[a].length>c)));const r=e.resetting?"Pit return":e.opening?"Toss "+(e.toss+1)+"/"+(e.toss+e.remaining().filter(o=>!e.threw[o]).length):e.qualifying?"Qualifying · Sink first":e.bonus?"Bonus":"Hunt";ht("goal").hidden=!n,ht("goal").textContent=s+" · "+r+(e.hunting?" · Facing "+Bi(e.name(e.focus)):"")+(t.seats[e.active].online?"":" · Offline"),ht("aim").hidden=!this.mine,ht("loft").hidden=!e.tossing,ht("bitta").hidden=!e.bitta,ht("tip").hidden=!1,ht("tip").textContent=e.resetting?"Free return · Auto-toss at zero":e.opening?"Aim for the pit · No guide":e.qualifying?"Sink your own striker · No captures yet":e.bitta?"Bitta available · Or flick":t.seats.length>2?"Tap a rival above to face them":"Hit to claim · No guide",ht("message").hidden=e.phase!=="report",e.phase==="report"&&(ht("message").innerHTML="<b>"+Bi(e.result)+"</b><span>"+Bi(e.detail)+"</span>"),Pi()}results(t){Nr(We("Friends · Match only",Bi(this.board.result))+`<p>${Bi(this.board.detail)}. Your collection is safe.</p><div class="seats">${this.rows()}</div>
       <div class="row startrow">${t?zt("watch","Replay","replay"):""}${zt("netLeave","Main menu","","gold")}</div>`,"")}options(){this.confirming=!0,Nr(We("Clock still running","Room "+this.s.code)+`<div class="seats">${this.rows()}</div>
      <p>Toss once each. Deepest pot hunts first. Exact ties go to the last tied thrower. If all miss, closest tries first, then play goes clockwise. No captures until someone sinks their own striker. They hunt first and everyone can hunt from then on.</p><p>In Hunt, tap a rival to face them. A direct hit takes one bank marble and earns a bonus. Hit an empty bank to eliminate.</p>
      <small class="explain">Play continues clockwise. Reconnect in 45 seconds or forfeit. Leaving now forfeits immediately.</small>
      <div class="row startrow">${zt("netResume","Resume","","gold")}${zt("netLeave","Forfeit","","light")}</div>`,"netResume")}clear(){clearTimeout(this.retryTimer),this.connected&&(this.send({type:"leave"}),this.ws instanceof Za&&(this.ws.handle=""));const t=this.ws;this.ws=void 0,t?.close(),this.s=void 0,this.board=void 0,this.key=void 0,this.pending=this.picking=this.confirming=this.connected=!1,this.retry=0,this.me=-1;try{sessionStorage.removeItem(Cl)}catch{}$f(),ht("score").className="",ht("pause").innerHTML=Pn("pause","Pause game","pause")}action(t){if(!this.enabled)return;if(t==="friends"){this.entry();return}if(t==="netLeave"){this.clear(),this.onHome();return}if(t==="netCreate"||t==="netJoin"){if(this.ws)return;const n=ht("netName").value.trim(),s=ht("netCode").value.toUpperCase().replace(/[ -]/g,"");if(!n)return Nn("Enter a nickname first.");if(t==="netJoin"&&!/^[A-HJ-NP-Z2-9]{8}$/.test(s))return Nn("Enter the 8-character invite code.");const r=this.progress();Nn("Connecting…"),this.connect({type:t==="netCreate"?"create":"join",name:n,code:s,arena:r.arena,set:r.lineup});return}const e=this.s;if(e){if(t==="netOptions"&&this.options(),t==="netResume"&&(this.confirming=!1,this.hud()),t==="netCode"||t==="netLink"){const n=t==="netCode"?e.code:location.origin+"/#join="+e.code;navigator.clipboard?.writeText?navigator.clipboard.writeText(n).then(()=>Nn("Copied!"),()=>Nn(n)):Nn(n)}t==="netReady"&&this.send({type:"ready",ready:!e.seats[this.me].ready,arena:e.arena}),t==="netStart"&&this.send({type:"start"}),t==="netAtlas"&&(this.picking=!0,uh(this.progress(),e.arena,Re(),!0)),t==="netLobby"&&this.lobby(),t.startsWith("netPick")&&(this.picking=!1,this.send({type:"arena",arena:Number(t.at(-1))})),t.startsWith("netFocus")&&this.mine&&this.board?.hunting&&(this.board.focus=Number(t.at(-1)),this.hud())}}}class _v{constructor(){P(this,"supported",typeof navigator<"u"&&typeof navigator.vibrate=="function");P(this,"enabled",!1);P(this,"last",-1/0);try{this.enabled=this.supported&&localStorage.getItem("gotya-haptics")==="on"}catch{}}toggle(){if(this.supported){this.enabled=!this.enabled;try{localStorage.setItem("gotya-haptics",this.enabled?"on":"off")}catch{}this.enabled&&this.pulse(9)}}pulse(t){if(!this.enabled||!this.supported||document.hidden)return;const e=performance.now();if(!(e-this.last<130)){this.last=e;try{navigator.vibrate(t)}catch{}}}}class Sd{constructor(t,e,n,s,r){P(this,"start",-1);P(this,"finish",-1);P(this,"inside",[]);P(this,"skipping",[]);P(this,"game");P(this,"seat");P(this,"sound");P(this,"touch");this.game=t,this.seat=e,this.sound=n,this.touch=s;const o=t.world.arena??0,a=()=>t.mode==="local"||t.active===this.seat;t.onContact=({s:l})=>{this.start!==t.turn&&(this.start=t.turn,this.inside=t.world.balls.map((c,h)=>h!==t.active&&zn(c)),this.skipping.length=0,n.play("flick",.19+.54*l.power,.91+.24*l.power),r.kick(l.power,t.current),a()&&l.power>.22&&s.pulse(Math.round(4+6*l.power)))},t.onRoll=(l,c)=>{if(r.tracks.sample(l,c),o===5)for(let h=0;h<l.length;h++){const f=l[h],p=f.live&&!f.out&&f.vy>.12&&f.vy<=.91&&!!Uc(f.x,f.z);p&&!this.skipping[h]&&n.play("pebble",.12+.29*f.vy,1+f.vy*.22),this.skipping[h]=p}},t.onSound=l=>{n.impact(l,o),l.force>.28&&r.burst(l),a()&&l.pair?.includes(t.striker)&&l.force>1.4&&s.pulse(Math.round(6+6*Pt(l.force/7)))}}settled(){const t=this.game;if(t.phase!=="end"&&t.phase!=="report"||this.finish===t.turn||this.start!==t.turn)return!1;this.finish=t.turn;const e=t.world.balls.some((r,o)=>!this.inside[o]&&zn(r)),n=t.phase==="end"&&(t.mode==="local"||t.winner===this.seat),s=t.mode==="local"||t.active===this.seat;return e&&this.sound.play("sink",.68),t.claim&&this.sound.play("claim",.52,1,e?.115:0),n&&this.sound.play("win",.72,1,t.claim||e?.22:0),n?this.touch.pulse(22):s&&(t.claim||e)&&this.touch.pulse(t.claim?16:12),n}}function xv(i,t,e){const n=t===1||t===2,s=1024,r=document.createElement("canvas");r.width=r.height=s;const o=r.getContext("2d");if(typeof o.createImageData!="function")return;const a=o.createImageData(s,s);if(!a?.data)return;const l=new Float32Array(s*s),c=a.data,h=parseInt(Ri[t].albedo.slice(1),16),f=h>>16,p=h&255,m=h>>8&255;for(const u of[4,9,19,43,98,225,479]){const _=Float32Array.from({length:(u+1)**2},()=>e()-.5),x=s/u,M=Math.pow(x,.45);for(let b=0;b<s;b++){const S=b/x,R=Math.floor(S),I=S-R,T=I*I*(3-2*I);for(let w=0;w<s;w++){const F=w/x,z=Math.floor(F),$=F-z,nt=$*$*(3-2*$),Q=z+R*(u+1);l[b*s+w]+=((_[Q]*(1-nt)+_[Q+1]*nt)*(1-T)+(_[Q+u+1]*(1-nt)+_[Q+u+2]*nt)*T)*M}}}for(let u=0;u<s;u++)for(let _=0;_<s;_++){const x=u*s+_,M=x*4,b=(_+.5)/s*30-15,S=(u+.5)/s*30-15,R=l[x],I=l[x-1]+l[x-s]-l[x+1]-l[x+s]||0,T=(e()-.5)*(t===1?10:15);let w=R*(n?1.16:2.38)+I*(n?3.8:5.9)+T+vs(t,b,S)*84,F=0;if(n){F=t===1?Es(b,S):0;const $=t===1?S*20+b*4.1+1.55*Math.sin(b*2.1+S*1.4):S*24+b*6+2.94*Math.sin(b*1.22-S*.59),nt=$+R*.13+.52*Math.sin(.41*$),Q=(.61+.38*Math.sin(b*1.3+S*.95+R*.24))*(1-F);if(w+=(Math.sin(nt)+.43*Math.sin(2*nt-.4))*Q*(t===1?9:17),t===1){const rt=S-Nl(b);w+=Math.cos(rt*13+R*.24)*Math.max(0,1-Math.abs(rt)*1.7)*6,w-=F*56}}t===3&&(w-=pr(b,S)*33),t===4&&(w+=Math.cos(b*8-S*3+R*.57)*2);const z=1-Math.min(t===1?.15:.27,Math.max(0,(Math.hypot(b,S)-7.3)*.032));c[M]=(f+w*(t===3?1.28:1)-F*9)*z,c[M+1]=(m+w)*z,c[M+2]=(p+w*(t===3?.78:.94)+F*7)*z,c[M+3]=255}o.putImageData(a,0,0),i.drawImage(r,-15,-15,30,30);const v=(u,_,x,M,b,S)=>{i.beginPath(),i.ellipse(u,_,x,M,b,0,Math.PI*2),i.fillStyle=S,i.fill()},g=(u,_,x,M,b,S)=>{v(u+x*.23,_+x*.28,x*1.19,x*.84,M,"#26161f51"),v(u,_,x,x*.79,M,b),v(u-x*.14,_-x*.21,x*.91,x*.61,M,S),v(u-x*.29,_-x*.4,x*.46,x*.19,M,"#fff8e760")},d=[1,.45,.63,.94,.65,1.55][t];for(let u=0;u<(t===5?710:430);u++){const _=(e()-.5)*24.6,x=(e()-.5)*24.6;if(!(vn(_,x)<1.76))for(let M=0;M<3+u%6;M++){const b=_+(e()-.5)*.79,S=x+(e()-.5)*.49,R=(.009+Math.pow(e(),3)*.056)*d*(vn(b,S)<5?.69:1.27),I=[["#433934","#686059","#9c9184"],["#85796a","#fff9f2","#ac9a89"],["#895031","#e2aa6f","#af7746"],["#622e20","#b85834","#df8c51"],["#604835","#978061","#d4b77d"],["#3f4245","#8d8b88","#c3b7a2"]][t];g(b,S,R,e()*3,I[0],I[1+(M&1)])}}if(i.save(),i.lineCap="round",t===0)for(let u=0;u<70;u++){let _=e()*23-11.5,x=e()*23-11.5,M=e()*6.28;if(!(vn(_,x)<2.3)){i.beginPath(),i.moveTo(_,x);for(let b=0;b<9;b++)M+=e()*1.6-.8,_+=Math.cos(M)*.18,x+=Math.sin(M)*.18,i.lineTo(_,x),b%4===1&&(i.lineTo(_+Math.cos(M+1)*.22,x+Math.sin(M+1)*.22),i.moveTo(_,x));i.strokeStyle="#f2d9bc43",i.lineWidth=.032,i.stroke(),i.translate(.012,.021),i.strokeStyle="#362e2c88",i.lineWidth=.019,i.stroke(),i.translate(-.012,-.021)}}if(t===1){for(let u=0;u<196;u++){const _=e()*23-11.5,x=Nl(_)+(e()-.5)*.44;v(_,x,.025+.083*e(),.011+.008*e(),.2*Math.cos(_),"#fcfaf57a")}for(let u=0;u<86;u++){const _=e()*23-11.5,x=e()*23-11.5;if(!(vn(_,x)<2.3)){i.save(),i.translate(_,x),i.rotate(6*e()),i.beginPath(),i.moveTo(0,.043),i.arc(0,.043,.086,3.82,5.52),i.closePath(),i.fillStyle="#fff9e8cf",i.fill(),i.strokeStyle="#99857a88",i.lineWidth=.009,i.stroke();for(const M of[-1,0,1])i.beginPath(),i.moveTo(0,.04),i.lineTo(.031*M,-.032),i.stroke();i.restore()}}}if(t===2)for(let u=0;u<406;u++){const _=e()*25-12.5,x=e()*25-12.5;if(!(vn(_,x)<2.2)){i.save(),i.translate(_,x),i.rotate(-.33+.1*e());for(let M=0;M<3;M++)i.beginPath(),i.moveTo(-.54,0),i.quadraticCurveTo(-.07,.13,.56,-.03),i.strokeStyle="#80472331",i.lineWidth=.017,i.stroke(),i.translate(0,-.027),i.strokeStyle="#fff0b866",i.lineWidth=.014,i.stroke(),i.translate(.01,.188);i.restore()}}if(t===4)for(let u=0;u<266;u++){const _=e()*24-12,x=e()*24-12;if(!(vn(_,x)<2.15)){i.save(),i.translate(_,x),i.rotate(e()*6.28);for(let M=0;M<1+u%3;M++){const b=.09+.36*e();i.fillStyle="#7955297b",i.fillRect(.017,.012,b,.032),i.fillStyle=M?"#efcc83":"#d6a452",i.fillRect(0,0,b,.024),i.fillStyle="#fff5bb",i.fillRect(.008,0,b*.53,.01),i.translate(.07,.055),i.rotate(e()-.5)}i.restore()}}if(t===5)for(const[u,_,x]of kl){const M=(u+_)*.74;v(u+.04,_+.05,x*1.27,x*1.14,M,"#47393156"),v(u,_,x*1.02,x*.98,M,"#544d48");const b=i.createLinearGradient(u-x*.62,_-x*.75,u+x*.5,_+x*.8);b.addColorStop(0,"#cec7b6"),b.addColorStop(.17,"#aaa79f"),b.addColorStop(.66,"#7b7976"),b.addColorStop(1,"#555658"),i.beginPath(),i.ellipse(u-.012,_-.025,x*.973,x*.905,M,0,Math.PI*2),i.fillStyle=b,i.fill();for(let S=0;S<24;S++){const R=e()*6.28,I=x*Math.sqrt(e())*.82;v(u+I*Math.cos(R),_+I*Math.sin(R),e()*.025,.009,M,S%2?"#362e2938":"#f7f5eb66")}i.beginPath(),i.arc(u,_,x*.79,3.53,4.56),i.lineWidth=.017,i.strokeStyle="#f6eac587",i.stroke(),g(u-x,_+x*.72,.067,M,"#62594d","#9b8a79")}i.restore()}const{sin:On,cos:un,PI:Eo}=Math,xs=Eo*2,To=["#ba7042","#9b5437","#c58052","#ad6333","#975434","#bf7e52"],qf=[["#2e9d95","#ea6847","#f8c042"],["#f16a46","#1995aa","#fff3bf"],["#a32f53","#139598","#ffb32c"],["#0c8480","#ea6439","#fff3c7"],["#153e63","#c8375e","#f5af31"],["#cb4434","#285878","#f1c050"]],hn="#222636",kr="#332332",rr="#fff2c7";class Mv{constructor(t){P(this,"batch");this.batch=t}block(t,e,n,s,r,o,a){const l=t-s/2,c=t+s/2,h=e-r/2,f=e+r/2,p=n+o/2,m=n-o/2,v=this.batch;v.quad([l,h,p],[c,h,p],[c,f,p],[l,f,p],a),v.quad([l,f,m],[c,f,m],[c,h,m],[l,h,m],a,.76),v.quad([l,f,p],[l,f,m],[c,f,m],[c,f,p],a,1.24),v.quad([l,h,p],[c,h,p],[c,h,m],[l,h,m],a,.59),v.quad([l,h,p],[l,h,m],[l,f,m],[l,f,p],a,.78),v.quad([c,h,p],[c,f,p],[c,f,m],[c,h,m],a,.84)}taper(t,e,n,s,r,o,a,l,c=7,h=!0){const f=(p,m)=>{const v=p*xs/c,g=m?a:1;return[t+s*un(v)*g,e+(m?r:0),n+o*On(v)*g]};for(let p=0;p<c;p++){const m=f(p,!1),v=f(p+1,!1),g=f(p,!0),d=f(p+1,!0);this.batch.quad(m,v,d,g,l,.87-.25*un(xs*(p+.5)/c)),h&&this.batch.triangle(g,d,[t,e+r,n],l,1.2)}}egg(t,e,n,s,r,o,a,l=7){this.taper(t,e-r,n,s*.47,r,o*.47,2.11,a,l,!1),this.taper(t,e,n,s,r,o,.49,a,l)}shadow(t,e,n){for(let s=0;s<14;s++){const r=o=>[.09+t*un(o*xs/14),.008,e*On(o*xs/14)];this.batch.triangle(r(s),r(s+1),[.09,.008,0],n)}}}let wd=class extends Mv{constructor(){super(...arguments);P(this,"joints",[]);P(this,"rootX",0);P(this,"rootY",0);P(this,"rootZ",0);P(this,"scale",1);P(this,"heading",0)}part(e){const n=this.batch.start;e();const s={first:n,last:this.batch.start,x:0,y:0,z:0,a:0};return this.joints.push(s),s}pose(e,n){const s=un(this.heading),r=On(this.heading),o=this.scale;for(let a=0;a<this.joints.length;a++){const l=this.joints[a],c=un(l.a),h=On(l.a);for(let f=l.first;f<l.last;f+=3){const p=(e[f]*c-e[f+1]*h+l.x)*o,m=(e[f+2]+l.z)*o;n[f]=this.rootX+s*p-r*m,n[f+1]=this.rootY+(e[f+1]*c+e[f]*h+l.y)*o,n[f+2]=this.rootZ+r*p+s*m}}}head(e,n,s,r,o){const a=this.batch.id,l=To[(a+r)%To.length];this.taper(e,n-.18,s,.078,.135,.082,.89,l),this.egg(e,n,s,.142,.167,.133,l),this.egg(e-.034,n+.093,s,.151,.107,.143,kr),this.egg(e+.135,n-.018,s,.034,.029,.032,l,5);for(const c of[-1,1])this.egg(e-.025,n-.012,s+c*.13,.034,.041,.029,l,5),this.block(e+.102,n+.02,s+c*.09,.021,.022,.019,kr);r?(this.egg(e-.145,n+.073,s,.084,.085,.077,kr,6),this.taper(e-.154,n-.266,s,.048,.306,.052,1.65,kr),this.taper(e-.155,n-.184,s,.068,.047,.068,1,o)):a===1?(this.taper(e,n+.12,s,.266,.027,.248,.99,"#f7d287",10),this.taper(e,n+.14,s,.168,.103,.167,.83,"#f2b453"),this.taper(e,n+.141,s,.174,.038,.175,1,"#c3402e")):a===4||a===2?(this.egg(e-.019,n+.156,s,.204,.137,.185,o),this.taper(e-.008,n+.112,s,.205,.044,.188,.96,a===2?"#e54927":"#ff9223"),this.egg(e-.02,n-.115,s,.142,.114,.141,kr)):a===5&&(this.taper(e,n+.095,s,.182,.153,.181,1.04,"#583334"),this.taper(e,n+.135,s,.191,.083,.191,1,o),this.taper(e,n+.179,s,.196,.019,.194,1,"#126d66"))}};function qn(i,t,e,n,s,r=0){const o=i.start,a=i.id,l=new wd(i),c=qf[a][r],h=qf[a][2],f=a===3?rr:a===2?"#efb42f":a===5?"#2e354f":a===4?"#ffe6a4":"#244769",p=To[(a+r)%To.length];l.scale=(r?.902:.976)*(a===0?.95:1),l.rootY=.038,l.rootZ=n,l.part(()=>l.shadow(.355,.216,a===1?"#bc8552":a===5?"#5e5a59":"#7f4634"));const m=l.part(()=>{if(l.taper(0,-.083,0,.145,.257,.192,.885,c,8,!1),l.taper(0,.174,0,.128,.254,.17,1.163,c,8,!1),l.taper(.005,.428,0,.151,.088,.206,.54,c,8),!r&&a!==2&&a!==3&&a!==4&&l.taper(0,-.07,0,.149,.039,.196,.977,f,8),l.head(.032,.702,0,r,h),(r||a===2||a===3||a===4)&&(l.taper(-.015,-.246,0,.213,.353,.203,.67,a===3&&!r?rr:c,8),l.taper(-.015,-.235,0,.215,.036,.204,.972,h,8)),r||a===5||a===2){l.taper(.017,.46,0,.16,.083,.18,.91,h,8);for(const _ of[-1,1]){const x=_*.19;i.quad([-.064,.508,x],[.07,.482,x],[.113,.192,x],[.042,.158,x],h,.93),i.quad([.042,.158,x],[.113,.192,x],[.109,.174,x],[.039,.14,x],rr)}}if(a===1||a===5)for(const _ of[.322,.372])l.taper(0,_,0,.154,.019,.203,1,h,8,!1);a===5&&l.block(-.197,.225,0,.172,.399,.348,r?"#bd6337":"#22435f")}),v=[-1,1].map(_=>{const x=l.part(()=>l.taper(0,-.373,0,.067,.401,.075,1.32,f,7,!1)),M=l.part(()=>{l.taper(0,-.353,0,.049,.385,.057,1.35,a===1?p:f,7,!1),a===1&&l.taper(0,-.046,0,.086,.122,.083,1,f)}),b=l.part(()=>l.taper(.033,-.076,0,.122,.089,.062,.78,hn)),S=l.part(()=>{l.taper(0,-.28,0,.055,.237,.059,1.285,c,6,!1),l.taper(0,-.043,0,.071,.115,.076,.48,c,6),l.taper(0,-.258,0,.06,.035,.065,1.03,r||a===4?h:c,6,!1)}),R=l.part(()=>{l.taper(0,-.252,0,.041,.266,.043,1.32,a===5?c:p,6,!1),l.egg(.009,-.26,0,.051,.07,.051,p,6)});return x.z=M.z=b.z=.091*_,S.z=R.z=.208*_,{s:_,thigh:x,calf:M,foot:b,upper:S,hand:R}}),g=(t+e)*.5,d=(e-t)*.5,u=Math.round((e-t)/.55);i.bind("walker",o,(_,x,M)=>{const b=s+xs*_/(u*1.28),S=u*b+(r?.68:0),R=.772-.029*un(2*S);l.rootX=g+d*(2/Eo)*Math.asin(.994*On(b)),l.heading=Math.atan2(.102*On(b),un(b)),m.y=R,m.a=-.035+.018*un(2*S+.55),m.z=.018*On(S);for(const{s:I,thigh:T,calf:w,foot:F,upper:z,hand:$}of v){const nt=On(S)*I,Q=un(S)*I,at=d/(u*l.scale)*(nt>=0?Math.asin(Q)*2/Eo:Q),it=.077+(.12-.031*Q)*Math.max(0,-nt),gt=Math.atan2(at,R-it),ut=Math.acos(Math.min(1,Math.hypot(at,R-it)/.724));T.y=R,T.a=gt+ut,w.x=.362*On(T.a),w.y=R-.362*un(T.a),w.a=gt-ut,F.x=at,F.y=it,F.a=-.15*Math.max(0,-nt),z.x=.017,z.y=R+.416,z.a=-I*.343*un(S-.12)-.108,z.z=$.z=.214*I+m.z,$.x=z.x+.263*On(z.a),$.y=z.y-.263*un(z.a),$.a=z.a+.345-.118*Q}l.pose(x,M)})}function yv(i){const t=new wd(i),e=i.id,n=e===4,s=e===5,r=n?"#da3c28":s?"#f2e1bd":"#249b9a",o=s?"#3b6683":"#f9ce66",a=i.start,l=-8.815,c=.053;t.part(()=>t.shadow(1.52,.506,s?"#514f50":n?"#7a4a32":"#65433e"));const h=t.part(()=>{if(t.block(0,.356,0,2.26,.175,.725,hn),n){t.block(.58,.662,0,1.16,.545,.768,r),t.block(.57,.941,0,1.21,.075,.77,"#fa6231"),t.block(1.183,.701,0,.052,.37,.65,hn),t.block(.887,1.22,-.194,.098,.707,.1,hn),t.block(.927,1.591,-.194,.181,.079,.101,"#6c4635"),t.block(-.67,.655,0,.34,.352,.4,hn),t.block(-.684,.981,0,.114,.476,.389,"#643222");for(const v of[-1,1]){t.block(-.723,1.036,v*.386,1.088,.094,.297,r),t.block(.594,.82,v*.39,1,.08,.039,rr),t.block(-.944,1.381,v*.347,.06,1.024,.069,hn),t.block(.039,1.357,v*.344,.044,.991,.044,hn),t.block(.383,.616,v*.392,.507,.168,.043,"#832e24");for(let g=0;g<5;g++){const d=.165+g*.099,u=v*.416;i.quad([d,.538,u],[d+.042,.538,u],[d+.079,.685,u],[d+.037,.685,u],"#ec6031")}t.block(-.2,.332,v*.457,.409,.066,.213,"#483732")}t.block(-.474,1.911,0,1.425,.112,1.01,"#ffdc85"),t.taper(-.431,.794,0,.146,.426,.17,1.15,"#168888"),t.head(-.399,1.4,0,0,"#ffb221"),t.block(-.223,1.103,0,.389,.116,.405,"#148276"),t.block(-.015,1.114,0,.072,.198,.414,hn)}else{const v=s?-1.252:-1.196,d=v-(s?-.087:-.244),u=s?.434:.258,_=.731,x=s?1.261:1.185,M="#254555",b=s?o:"#f8eed4";t.block(-.032,.504,0,2.643,.451,.953,r),t.block(1.014,.705,0,.601,.087,.903,r),t.block((d+u)*.5,x+.035,0,u-d+.109,.086,.91,b),i.quad([.808,_,-.454],[.808,_,.454],[u,x,.39],[u,x,-.39],"#507582"),i.quad([v,_,.454],[v,_,-.454],[d,x,-.39],[d,x,.39],M);for(const S of[-1,1]){const R=S*.454,I=S*.39,T=(w,F,z,$)=>{i.quad([w,_,S*.46],[w+z,_,S*.46],[F+z,x,S*.397],[F,x,S*.397],$)};i.quad([v,_,R],[.808,_,R],[u,x,I],[d,x,I],M),T(v,d,.086,r),T(-.648,-.633,.055,r),T(-.179,-.214,.074,r),T(.732,u-.076,.076,r),T(.113,-.094,.069,"#456779"),t.block(-.212,.723,S*.473,2.124,.046,.036,o),t.block(-.074,.395,S*.481,1.127,.088,.03,s?"#736759":"#16797c"),t.block(.689,.803,S*.514,.137,.094,.188,r);for(const w of[-.58,-.094])t.block(w,.629,S*.483,.12,.03,.024,hn);t.block(-1.337,.574,S*.44,.066,.195,.093,"#cd3829"),t.block(1.26,.64,S*.452,.115,.115,.056,rr)}if(t.block(1.307,.546,0,.052,.154,.396,hn),t.block(-1.356,.352,0,.14,.107,.963,"#838885"),s){t.block(-.343,1.388,0,1.58,.078,.782,hn),t.block(-.428,1.545,0,.974,.245,.66,"#b25a35");for(const S of[-.731,-.135])t.block(S,1.566,0,.068,.249,.678,rr);t.block(-1.331,.772,0,.156,.498,.48,hn)}}for(const v of[-1,1])t.block(n?1.22:1.3,.634,v*.306,.076,.115,.19,"#fff5a4");t.block(n?1.19:1.303,.36,0,.143,.119,.971,n?hn:"#bfcac9")}),f=[-1,1].map(v=>{const g=n?v<0?.479:.314:.274,d=t.part(()=>{for(const u of[-1,1]){const _=(x,M,b)=>[M*un(x*xs/14),M*On(x*xs/14),b*u];for(let x=0;x<14;x++)i.quad(_(x,g,.276),_(x+1,g,.276),_(x+1,g,.516),_(x,g,.516),hn,.85),i.quad(_(x,g,.516),_(x+1,g,.516),_(x+1,g*.52,.523),_(x,g*.52,.523),hn,x%2?.8:1.24),i.quad(_(x,g*.52,.523),_(x+1,g*.52,.523),_(x+1,g*.25,.529),_(x,g*.25,.529),n?"#ee9c28":"#bbc4be",x%2?.73:1.14),i.triangle(_(x,g*.25,.529),_(x+1,g*.25,.529),_(0,0,.54),n?"#864025":"#58636c")}});return d.x=v*(n?.744:.842),d.y=g,{w:d,rad:g}});t.rootZ=l,t.rootY=c;const p=s?-1:1;t.heading=p<0?Eo:0;const m=n?2.14:s?2.65:3.22;i.bind("vehicle",a,(v,g,d)=>{const u=v*m+(n?9:s?8.25:9.42),_=u%32-12.8;t.rootX=p*Math.min(_,13.4),t.rootY=c-Math.min(3,Math.max(0,Math.abs(t.rootX)-10.31)*2.2),h.y=.014*On(u*4.9)+.007*un(u*8.18),h.a=.009*un(u*5.13);for(const{w:x,rad:M}of f)x.a=-u/M;t.pose(g,d)})}function bv(i){const t=i.id;if(t===0&&(qn(i,-5.87,2.1,-9.66,.83),qn(i,-6.87,1.1,-9.68,.83,1)),t===1&&(qn(i,-6.05,6.84,-8.58,-.52),qn(i,-6.95,5.94,-8.59,-.52,1)),t===2){for(const[e,n,s]of[[-6.01,4.28,-11.28],[-1.88,3.86,-10.96],[1.88,3.86,-10.96],[6.01,4.28,-11.28]])i.banner(e,n,s,e<0?"#cb1e51":"#018798");qn(i,-6.76,6.35,-8.651,.22,1),qn(i,-7.6,5.51,-8.654,.22)}t===3&&(qn(i,-6.1,6.5,-8.575,.74,1),qn(i,-7,5.6,-8.56,.74)),t===4&&qn(i,-6.1,.51,-9.81,-.15,1),t===5&&(qn(i,-6.4,6.87,-9.673,.29),qn(i,-7.23,6.04,-9.661,.29,1)),(t===0||t===4||t===5)&&yv(i)}const{sin:Ge,cos:fs,min:Pl,max:Yf}=Math,Fr=(i,t)=>Ge(1.37*i-t)+.33*Ge(2.53*i-.62*t)+.18*fs(.67*i+t);class Sv{constructor(t){P(this,"id");P(this,"points",[]);P(this,"colors",[]);P(this,"spans",[]);P(this,"recipes",[]);P(this,"local");P(this,"actorsAt",0);P(this,"version",0);P(this,"clock",0);P(this,"enabled",!0);P(this,"sampleTime",-1);P(this,"rest");P(this,"positions");P(this,"mesh");P(this,"palette",new Map);this.id=t}get start(){return this.points.length}bind(t,e,n){e!==this.start&&(this.spans.push({effect:t,first:e,last:this.start}),this.recipes.push(n))}triangle(t,e,n,s,r=1){let o=this.palette.get(s);o||(o=new Yt(s),this.palette.set(s,o)),this.points.push(...t,...e,...n);for(let a=0;a<3;a++)this.colors.push(o.r*r,o.g*r,o.b*r)}quad(t,e,n,s,r,o=1){this.triangle(t,e,n,r,o),this.triangle(t,n,s,r,o)}take(t,e,n,s,r=0,o=0,a=0,l=0){const c=this.start;for(let h=s;h<e.length;h++)this.points.push(e[h]),this.colors.push(n[h]);if(e.length=n.length=s,t==="wave"||t==="foam"){const h=t==="foam";this.bind(t,c,(f,p,m,v,g)=>{for(let d=v;d<g;d+=3){const u=p[d],_=p[d+2],x=Pl(1,Yf(0,(_+20)*.127)),M=Ge(1.56*f-_*1.72+u*.38)+.35*Ge(.84*f-u*.87-_*.71);m[d+1]=p[d+1]+x*(.032+.05*M),m[d+2]=_+x*(.22*Ge(f*1.56+u*.38)+.12*M+(h?.37*Ge(1.27*f-_*1.04+u*.5):0)),m[d]=u+x*(h?.253:.085)*Ge(.71*f+u*.48)}})}else if(t==="ripple")this.bind(t,c,(h,f,p,m,v)=>{for(let g=m;g<v;g+=18){const d=f[g]*1.88+f[g+2]*.81,u=.34*Ge(1.17*h+d),_=.17*fs(1.74*h+d),x=.77+.36*Ge(2.04*h+d);for(let M=g;M<g+18;M+=3)p[M]=f[g]+u+x*(f[M]-f[g]),p[M+2]=f[M+2]+_,p[M+1]=f[M+1]+(this.id===1?.049:.015)}});else if(t==="boat")this.bind(t,c,(h,f,p,m,v)=>{const g=this.id===1,d=(g?.173:.35)*Ge(h*.69),u=(g?.081:.046)*Ge(h*1.56+.21)+.012*Ge(h*2.9),_=(g?.042:.021)*Ge(h*1.58+1.51),x=fs(_),M=Ge(_),b=.063*fs(.91*h);for(let S=m;S<v;S+=3){if(S-m<l){p[S]=f[S]+d,p[S+2]=f[S+2]+b;continue}const R=f[S]-r,I=f[S+1]-.34;p[S]=r+d+R*x-I*M,p[S+1]=.34+I*x+R*M+u,p[S+2]=f[S+2]+b}});else if(t==="wheat")this.bind(t,c,(h,f,p,m,v)=>{for(let g=m;g<v;g+=36){const d=.104+.19*Fr(h*1.33,f[g]*.93+f[g+2]*.51);for(let u=g;u<g+36;u+=3){const _=Yf(0,(f[u+1]-.31)*.88);p[u]=f[u]+_*d,p[u+1]=f[u+1]-_*d*d*.4}}});else if(t==="cloud")this.bind(t,c,(h,f,p,m,v)=>{const g=4.62*Ge(h*.079+r*.51),d=.2*fs(h*.14+r);for(let u=m;u<v;u+=3)p[u]=f[u]+g,p[u+1]=f[u+1]+d});else{const h=t==="cedar",f=new Float32Array((this.start-c)/3);for(let p=c,m=0;p<this.start;p+=3,m++){const v=this.points[p]-r,g=this.points[p+2]-a;f[m]=h?Pl(1,this.points[p+1]/o)**2:Pl(1,Math.hypot(v,g)/(t==="palm"?2.47:1.43))**1.44}this.bind(t,c,(p,m,v,g,d)=>{const _=Fr(p,r*.62+a*.21)*(h?.155:.19),x=.075*Ge(p*1.42+r*.67),M=h?0:.125*Fr(p*1.12,r*.62+.71);for(let b=g,S=0;b<d;b+=3,S++){const R=f[S];v[b]=m[b]+R*_,v[b+1]=m[b+1]+R*(M-(m[b]-r)*_*.18),v[b+2]=m[b+2]+R*x}})}}pennant(t,e,n,s,r){const o=[t[0],t[1],t[2]],a=[e[0],e[1],e[2]],l=(o[0]+a[0])*.5,c=(o[1]+a[1])*.5,h=(o[2]+a[2])*.5,f=[l,c-s,h],p=this.start;this.triangle(o,a,f,n,.96),this.bind("flag",p,(m,v,g,d)=>{const u=.34+.49*Fr(m*1.33,r);g[d+6]=l+.71*s*Ge(u),g[d+7]=c-s*fs(u),g[d+8]=h+.7*s*Ge(u)})}banner(t,e,n,s){const r=this.start,o=(a,l)=>[t+a*.42,e-l*.14,n+.073*fs((a+1)*2.9)];for(let a=0;a<10;a++)for(let l=-2;l<2;l++){const c=l*.5,h=c+.5;this.quad(o(c,a),o(h,a),o(h,a+1),o(c,a+1),a===1||a===8?"#ffce64":s,l%2?.89:1.1)}for(const a of[-1,0,1]){const l=t+a*.22;this.triangle([l-.083,e-1.398,n],[l+.083,e-1.398,n],[l,e-1.59,n],"#ffbe36")}this.bind("banner",r,(a,l,c,h,f)=>{const p=Fr(a,t*.7);for(let m=h;m<f;m+=3){const v=(e-l[m+1])*.71,g=Ge(2.62*a-v*5.7+t*.83+(l[m]-t)*2.2);c[m]=l[m]+v*(.16+.13*p),c[m+1]=l[m+1]+v*v*(.072+.059*g),c[m+2]=l[m+2]+v*(.19+.18*g)}})}seal(t){this.actorsAt=this.start/3,bv(this),this.rest=new Float32Array(this.points),this.local=this.rest.slice();const e=new Be;return this.positions=new pe(this.points,3).setUsage(Zn),e.setAttribute("position",this.positions),e.setAttribute("color",new pe(this.colors,3)),this.points=[],this.colors=[],this.mesh=new be(e,new Kn({side:Qe,vertexColors:!0})),this.mesh.name="Ambient scenery",this.mesh.frustumCulled=!1,t.add(this.mesh),this.sample(0),this}sample(t){if(t===this.sampleTime)return;this.sampleTime=t;for(let n=0;n<this.spans.length;n++){const{first:s,last:r}=this.spans[n];this.recipes[n](t,this.rest,this.local,s,r)}const e=this.positions.array;for(let n=0;n<this.local.length;n++)e[n]=this.local[n]*Ae;this.version++,this.positions.needsUpdate=!0}advance(t,e,n){const s=n<-fe+.77?this.actorsAt:this.positions.count;if(this.mesh.geometry.drawRange.count!==s&&(this.mesh.geometry.setDrawRange(0,s),this.version++),!this.enabled||t<=0)return;this.clock+=Math.min(t,.2);const r=e?15:30;this.sample(Math.floor(this.clock*r+1e-6)/r)}}function jf(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Be;let c=0;for(let h=0;h<i.length;++h){const f=i[h];let p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0;const f=[];for(let p=0;p<i.length;++p){const m=i[p].index;for(let v=0;v<m.count;++v)f.push(m.getX(v)+h);h+=i[p].attributes.position.count}l.setIndex(f)}for(const h in r){const f=Zf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){const m=[];for(let g=0;g<o[h].length;++g)m.push(o[h][g][p]);const v=Zf(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}return l}function Zf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Le(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let p=0,m=h.count;p<m;p++)for(let v=0;v<e;v++){const g=h.getComponent(p,v);a.setComponent(p+f,v,g)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Je=Math.PI*2;function Kr(i){return()=>(i=i*16807%2147483647,i/2147483647)}function dh(i,t){const e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"));const n=new da(e);return n.colorSpace=rn,n.anisotropy=4,n}const Cc=["#0ca9cf","#ff5131"];function wv(i){const t=new di({uniforms:{painted:{value:0},lens:{value:null},tilt:{value:0},coral:{value:i},custom:{value:0},tint:{value:new Yt},vein:{value:new Yt}},vertexShader:`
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
    }`});return new be(new zo(Lt,48,32),t)}function Ev(){return dh(128,i=>{const t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#ffffff"),t.addColorStop(.49,"#ffffffaf"),t.addColorStop(.77,"#ffffff4f"),t.addColorStop(1,"#ffffff00"),i.fillStyle=t,i.fillRect(0,0,128,128)})}function Kf(){const i=new En(1,1,.58,20,8),t=i.attributes.position,e=i.attributes.normal,n=[];for(let s=0;s<t.count;s++){const r=t.getX(s),o=t.getY(s),a=t.getZ(s),l=e.getY(s)>.5,c=new Yt(l?"#b5a796":Math.abs(o-.145)<.04?"#50d3bd":"#5e5657");c.multiplyScalar(.92+.1*Math.sin(r*11+a*8+o*21)+o*.55),n.push(c.r,c.g,c.b)}return i.setAttribute("color",new pe(n,3)),new be(i,new Tc({vertexColors:!0,flatShading:!0}))}const Tn=36;function Tv(i){const t=Ze[i],e=Kr(825);return dh(2048,n=>{n.translate(1024,1024),n.scale(2048/Tn,2048/Tn);const s=n.createRadialGradient(.4,0,.5,0,0,15);t.earth.forEach((f,p)=>s.addColorStop([0,.55,1][p],f)),n.fillStyle=s,n.fillRect(-Tn/2,-Tn/2,Tn,Tn);function r(f,p,m,v,g,d){n.fillStyle=d,n.beginPath(),n.ellipse(f,p,m,v,g,0,Je),n.fill()}xv(n,i,Kr(770+i*47));for(let f=0;f<21400;f++){const p=e()*25-12.5,m=e()*25-12.5,v=.006+Math.pow(e(),4)*(i===1?.021:.031);r(p,m,v,v*.6,e()*3,e()>.55?"#fff7d957":"#35281e39")}function o(f,p,m=0,v=Je){n.beginPath();for(let g=m;g<=v+.008;g+=.009){const d=f+.009*Math.sin(22*g)+.014*Math.sin(8*g)+.012*e();n.lineTo(Math.cos(g)*d,Math.sin(g)*d)}(i===1||i===2)&&(n.strokeStyle="#67513a85",n.lineWidth=p+.039,n.stroke()),n.strokeStyle=i===1?"#fffcdf":"#fff4c6db",n.lineWidth=p,n.stroke();for(let g=0;g<f*350;g++){const d=m+e()*(v-m),u=f+(e()-.5)*(p+.08);r(Math.cos(d)*u,Math.sin(d)*u,.018,.013,d,e()>.46?"#ffefc1a8":"#b7603238")}}n.save(),n.translate(oe.x,oe.z),o(Se+.47,.054),o(Se+.56,.018),n.restore(),o(Lh,.046),n.save(),n.translate(oe.x,oe.z);for(let f=0;f<16;f++){const p=f*Je/16;n.save(),n.rotate(p),n.translate(Se+.7,0),f%4===0?(n.fillStyle="#fff3cbdf",n.beginPath(),n.moveTo(-.082,0),n.lineTo(.03,-.063),n.lineTo(.172,0),n.lineTo(.03,.063),n.fill(),r(.25,0,.036,.036,0,"#fff3cb")):r(.008,0,.029,.029,0,"#fff3cbcc"),n.restore()}n.restore(),n.lineCap="round",n.strokeStyle="#fff0cde0",n.lineWidth=.066;for(let f=0;f<2;f++)n.beginPath(),n.moveTo(-6.96,ri+.28+f*.1),n.quadraticCurveTo(0,ri+.24+f*.1,6.96,ri+.29+f*.1),n.stroke(),n.lineWidth=.018;for(let f of Dc)n.beginPath(),n.arc(f,ri,.32,Math.PI*.08,Math.PI*.92),n.stroke();for(let f=0;f<8;f++){n.save(),n.rotate((f+.5)*Je/8),n.translate(Lh+.49,0);for(let p=0;p<8;p++)n.rotate(Math.PI/4),r(.204,0,.118,.054,0,p%2?"#fff3cbb5":t.accent+"b0"),r(.348,0,.024,.024,0,"#fff4cedd");r(0,0,.081,.081,0,"#ffdd79"),n.restore()}const a=n.createLinearGradient(-10,8,11,-8);for(const[f,p]of[[0,"#39234344"],[.18,"#39234325"],[.28,"#ffe5bb0e"],[.49,"#fff4d713"],[.72,"#fff3d409"],[.84,"#43335239"],[1,"#38364f4d"]])a.addColorStop(f,p);n.fillStyle=a,n.fillRect(-Tn/2,-Tn/2,Tn,Tn),n.save(),n.scale(Ae,Ae);for(let f=0;f<4;f++)n.rotate(Math.PI*.5),n.fillStyle="#35213439",n.beginPath(),n.moveTo(-10,11),n.lineTo(-10,7.9),n.lineTo(-3.9,8.38),n.lineTo(1.35,10.4),n.lineTo(10,8.5),n.lineTo(11,12),n.fill();n.restore(),n.save(),n.translate(oe.x,oe.z);const l=n.createRadialGradient(-.18,-.07,.12,0,0,Se);l.addColorStop(0,"#221823f7"),l.addColorStop(.34,"#35232bec"),l.addColorStop(.68,i===1?"#534439ce":"#4f3025cb"),l.addColorStop(.94,"#4a322376"),l.addColorStop(1,"#943c1516"),n.save(),n.beginPath(),n.arc(0,0,Se,0,Je),n.clip(),n.fillStyle=l,n.fillRect(-1,-1,2,2);const c=n.createLinearGradient(-.88,-.33,.88,.33);c.addColorStop(0,"#27132298"),c.addColorStop(.63,"#45212c00"),c.addColorStop(1,"#ffd28a99"),n.fillStyle=c,n.fillRect(-1,-1,2,2),n.restore();const h=Kr(400+i);for(let f=0;f<630;f++){const p=Je*h(),m=Se+(h()-.66)*.51,v=Math.cos(p)*m,g=Math.sin(p)*m,d=.005+.031*h()**2;r(v,g,d,d*.62,p,h()<.54?"#481d1442":"#ffd18a61"),f%5===0&&r(v+.008,g+.009,d*.71,d*.36,p,"#4e271f5a")}for(let f=0;f<90;f++){const p=Je*f/90+.031*h();n.beginPath(),n.arc(0,0,Se+h()*.033,p,p+.018+h()*.066),n.strokeStyle=h()>.24?"#ffe1a081":"#b16b3526",n.lineWidth=.012+.017*h(),n.stroke()}n.restore();for(let f=0;f<4;f++){n.rotate(Math.PI/2),n.fillStyle="#481c271e",n.fillRect(-fe-.24,fe-.15,fe*2+.55,.77);for(let p=0;p<Do;p++)r((p+.58)*Ms-fe,fe+.16,.89,.38,0,"#391b2437"),r((p+.71)*Ms-fe,fe+.22,.89,.35,0,"#391b2453")}if(i===1||i===3)for(let f=0;f<4;f++){n.save(),n.rotate(f*Je/4),n.translate(-6.87*Ae,-fe-.06),n.rotate(.47);for(let p=0;p<6;p++){n.rotate(-.59);for(let m=0;m<16;m++){const v=m/16,g=.51*Math.sin(v*Math.PI);for(const d of[-1,1])r(.27+m*.18,d*g*.61,.31,g*.18,d*.65,"#2e384329")}}n.restore()}for(let f=0;f<(i===1?0:i===3?48:30);f++){const p=e()*Je,m=fe-2.04+e()*4.1,v=m*Math.cos(p),g=m*Math.sin(p);for(let d=0;d<68;d++){const u=e()*Je,_=e()*1.65;r(v+Math.sin(u)*_,g+Math.cos(u)*_,.11+e()*.35,.055+e()*.12,u,"#40213b1c")}}})}function Av(i,t=0){const e=new Sv(t),n=Kr(27071);if(i.background=new Yt(16768938),i.fog=new So(16766623,.017),t){const y=Ze[t];i.background=dh(128,B=>{const X=B.createLinearGradient(0,0,0,48);X.addColorStop(0,y.sky),X.addColorStop(1,y.haze),B.fillStyle=X,B.fillRect(0,0,128,128)}),i.fog=new So(y.haze,t===5?.009:.01)}const s=new Vp(16775147,14786941,1.61),r=new ad(t?16773852:16770753,t===1?1.55:2.22);r.position.set(-8,11,-3),i.add(s,r);const o=[],a=[],l=[],c=[],h=104;Array.from({length:40},(y,B)=>B===24?Se:B*.035).concat(Array.from({length:42},(y,B)=>1.54+B*.29),[15,18,27]).forEach((y,B)=>{const X=Math.max(0,Math.min(1,(y-1.54)/16.46)),U=1-X*X*(3-2*X);for(let V=0;V<h;V++){const W=Je*V/h,q=Math.cos(W)*y+oe.x*U,ot=Math.sin(W)*y+oe.z*U,vt=ie(t,q,ot);o.push(q,vt,ot),a.push(.5+q/Tn,.5-ot/Tn);const Mt=y<Se?.78+.19*Math.sin(W-.36)*y+.08*y:1;if(l.push(Mt*(t===1?.98:.995),Mt*(t===1?1.04:1),Mt*(t===1?1.16:1.045)),B>0){const L=(B-1)*h+V,A=(B-1)*h+(V+1)%h;c.push(L,A,L+h,A,A+h,L+h)}}});const p=new Be;p.setAttribute("position",new pe(o,3)),p.setAttribute("uv",new pe(a,2)),p.setAttribute("color",new pe(l,3)),p.setIndex(c),p.computeVertexNormals();const m=Tv(t);i.add(new be(p,new Tc({map:m,bumpMap:m,bumpScale:t===1?.009:.016,vertexColors:!0})));const v=y=>{const B=y.attributes.color.array,X=y.attributes.position.array;for(let U=0;U<X.length;U+=3){const V=X[U+1],W=.79+.24*Math.min(1,Math.max(0,V)*1.45),q=.035*Math.sin(X[U]*3.1+X[U+2]*1.38+1.3*V);B[U]*=W+q,B[U+1]*=W+q*.86,B[U+2]*=.18+.84*W+q*.67}return y};if(t)return i.add(new be(v(jf([P3(t,e),Jf(t)])),new Kn({vertexColors:!0,side:Qe}))),e.seal(i);const g=[],d=(y,B,X,U,V,W=0,q=0,ot=0)=>{const vt=y.index?y.toNonIndexed():y;vt.deleteAttribute("uv"),vt.rotateZ(ot),vt.rotateX(W),vt.rotateY(q),vt.translate(X,U,V);const Mt=new Yt(B),L=new Float32Array(vt.attributes.position.count*3);for(let A=0;A<L.length;A+=3)L[A]=Mt.r,L[A+1]=Mt.g,L[A+2]=Mt.b;vt.setAttribute("color",new Le(L,3)),g.push(vt)};function u(y,B,X,U,V,W,q,ot=0,vt=0,Mt=0){d(new vr(U,V,W),q,y,B,X,vt,ot,Mt)}function _(y,B,X,U,V,W,q,ot=0){d(new eh(1,0).scale(U,V,W),q,y,B,X,0,ot)}function x(y,B,X,U,V,W,q,ot,vt=!1){const Mt=new J(U-y,V-B,W-X),L=new dn().setFromUnitVectors(new J(0,1,0),Mt.clone().normalize());d(new En(q,q,Mt.length(),vt?4:6,1,vt).applyQuaternion(L),ot,(y+U)/2,(B+V)/2,(X+W)/2)}const M=y=>y[Math.floor(n()*y.length)],b=["#aa5037","#b55a37","#98462e","#bd5732","#ca6b43","#94412e","#bd714b"];for(let y=0;y<4;y++){const B=y*Math.PI/2,X=Math.cos(B),U=Math.sin(B);for(let V=0;V<Do;V++){const W=(V+.5)*Ms-fe,q=fe+.2,ot=W*X+q*U,vt=-W*U+q*X,Mt=Xr,L=.976+n()*.048;u(ot,Mt/2,vt,Ms-.03,Mt,.4,M(b),B),u(ot,Mt-.004,vt,.8*L,.014,.27,"#d58355",B+n()*.059-.029,n()*.011-.004,n()*.004-.002);for(let A=0;A<3;A++)_(ot+(n()-.5)*.3,Mt-.01,vt+(n()-.5)*.3,.078,.02,.049,M(b));V%3===1&&u(ot+U*.43,.109,vt+X*.43,.93,.246,.39,M(b),B+.13)}}for(let y=0;y<312;y++){const B=n()*Je,X=1.9+n()*11.2,U=Math.cos(B)*X,V=Math.sin(B)*X,W=(n()*.057+.019)*(X<4?.64:1);_(U,.006+ie(0,U,V),V,W,W*.53,W*.65,M(["#c68049","#a55930","#e9b76f","#ba7540","#994422","#fac98b"]),B)}for(let y=0;y<48;y++){const B=y*2.4,X=3.35+n()*7.4,U=Math.sin(B)*X,V=Math.cos(B)*X;if(Math.abs(U)<1.8&&V>1.5)continue;const W=M(["#e6a72e","#afa03e","#d98421","#bd5f2e","#8d9332"]),q=ie(0,U,V);_(U,q+.024,V,.145,.026,.07,W,B),x(U,q+.049,V,U+.14*Math.cos(B),q+.024,V-.14*Math.sin(B),.008,"#a05728"),y%4===0&&(x(U,q+.028,V,U+.4,q+.035,V+.21,.023,"#683824"),x(U+.21,q+.035,V+.11,U+.43,q+.026,V+.041,.013,"#754129"))}for(const[y,B,X]of[[-2.7,2.2,"#2d8689"],[3.3,-1.45,"#d63335"],[2.94,3.29,"#d63335"],[-3.7,-2.1,"#2c777f"]]){const U=ie(0,y,B);d(new En(.133,.147,.073,16),X,y,U+.041,B),d(new En(.081,.081,.008,16),"#fff1bb",y,U+.081,B);for(let V=0;V<12;V++)u(y+.137*Math.sin(V*Je/12),U+.033,B+.137*Math.cos(V*Je/12),.026,.057,.023,"#d3b490",V*Je/12)}const S=g.length;let R=0,I=0,T=1,w=0;const F=[],z=[],$=new Map;function nt(y=0,B=0,X=0){R=y,I=B,T=Math.cos(X),w=Math.sin(X)}function Q(y,B,X,U,V=1){let W=$.get(U);W||(W=new Yt(U),$.set(U,W));for(const[q,ot,vt]of[y,B,X])F.push((R+q)*T+(I+vt)*w,ot,(I+vt)*T-(R+q)*w),z.push(W.r*V,W.g*V,W.b*V)}const{r:rt,panel:at,shade:it,patch:gt,crown:ut,leaves:wt,disk:kt}=Hc(Q,75032),Xt=["#d97b50","#e5b045","#58ada7","#eb8c7d","#e3bc8c","#92bcb5"],te=["#175362","#386866","#824634","#305878","#783039"],Ht="#f4d9a2",E="#283c42";for(let y=0;y<4;y++){const B=y*Math.PI/2,X=Math.cos(B),U=Math.sin(B);for(let V=-2;V<=2;V++){let W=function(Z,K,_t,xt,It,Ft,yt,Et=0){u((q+Z)*X+(ot+_t)*U,K,-(q+Z)*U+(ot+_t)*X,xt,It,Ft,yt,B,Et)};const q=V*4.88-.22,ot=-11.26-n()*1.25,vt=4.15+n()*2.5,Mt=Xt[(y+V+8)%Xt.length],L=M(te);nt(q,ot,B),W(0,vt/2,-1.7,4.86,vt,3.4,Mt);const A=(y+V+3)%4;gt(-2.05,.79,.014,.184,"#a36444"),A!==1&&gt(1.78,2.464,.014,.172,"#b57052");for(let Z=0;Z<7;Z++){const K=(rt()-.5)*4.63;Q([K-.058,vt-.13,.021],[K+.065,vt-.13,.021],[K+.046,vt-.48-rt()*.52,.021],Mt,.76)}if(it(0,vt-.1,.028,4.83,.21,Mt),it(0,2.79,.054,4.84,.36,Mt),vt>5.36)for(const Z of[-1,1.15]){at(Z,vt-.59,.071,1.237,.45,Ht),at(Z,vt-.59,.083,1.091,.32,E);for(let K=-2;K<=2;K++)at(Z+K*.18,vt-.59,.097,.062,.33,Mt)}if(A===0||A===3){W(0,vt+.232,-.045,4.889,.38,.158,Mt),W(0,vt+.45,-.044,5.08,.084,.263,Ht);for(const Z of[-1.97,1.97])W(Z,vt+.271,-.012,.28,.59,.31,Ht)}for(let Z=-6;Z<=6;Z++)at(Z*.371,.26,.169,.35,.446,L,.69+.54*rt());for(let Z=0;Z<2;Z++){const K=-.9+(Z-.5)*.756;at(K,1.27,.304,.664,1.811,L,Z?.84:1.07);for(const _t of[0,1])at(K,.754+_t*.905,.318,.515,.674,E,.75),at(K,.736+_t*.905,.324,.452,.596,L,Z?1.04:1.23);at(K,2.035,.325,.498,.172,E)}if(A!==3){W(2.209,vt*.475,.155,.083,vt*.946,.093,"#825b48");for(let Z=0;Z<4;Z++)W(2.209,.934+Z*1.13,.166,.142,.059,.13,"#55433a")}W(0,.29,.04,4.88,.58,.14,L),W(0,vt,.02,5,.19,.54,Ht),W(0,2.91,.13,4.96,.18,.52,Ht),W(-.9,1.2,.11,1.82,2.41,.18,Ht),W(-.9,1.12,.22,1.57,2.24,.14,L);for(let Z=0;Z<2;Z++)W(-.9,.105+Z*.18,.51-Z*.24,2.13,.21,1.02-Z*.27,Z?"#ad9076":"#c4a68e");for(const[Z,K]of[[1.24,1.54],[-1,3.91],[1.15,3.91]]){W(Z,K,.14,1.52,1.45,.14,Ht),W(Z,K,.22,1.25,1.21,.13,E);for(let _t=-1;_t<=1;_t++)W(Z+_t*.29,K,.3,.038,1.25,.04,"#976740");W(Z,K-.67,.19,1.67,.14,.62,L),it(Z,K-.734,.1,1.66,.185,Mt),at(Z,K+.311,.291,1.11,.484,A===1&&Z>0?"#dba568":"#385154"),at(Z,K+.482,.298,1.117,.171,"#22393b");for(const _t of[-1,1]){const xt=Z+_t*.761;W(xt,K,.27,.352,1.215,.184,L);for(let It=0;It<6;It++)at(xt,K-.466+It*.183,.372,.279,.088,L,.62),at(xt,K-.438+It*.183,.376,.262,.034,L,1.39);K>3&&A===1&&at(Z+_t*.362,K,.318,.235,1.131,"#c27549",.87,-_t*.18)}at(Z,K+.704,.268,1.59,.078,L),at(Z,K-.59,.501,1.668,.049,Ht)}if(V%2===0){const Z=y%2?"#167b76":V===0?"#bf5239":"#cd742c";for(let K=0;K<10;K++){W(-2.024+K*.45,2.67,.67,.451,.094,1.19,K%2?Ht:Z,.245);const _t=-2.024+K*.45,xt=K%2?Ht:Z;at(_t,2.457,1.274,.45,.17,xt,.8),Q([_t-.225,2.378,1.274],[_t+.225,2.378,1.274],[_t,2.281,1.274],xt,.79),at(_t,2.5,1.278,.433,.02,xt,1.27)}}else{W(0,3.09,.49,4.45,.19,1.23,L);for(let _t=0;_t<16;_t++)W(-2.02+_t*.27,3.49,1,.056,.84,.062,L);W(0,3.92,1,4.22,.089,.09,L),at(0,3.434,1.061,4.14,.059,L);for(const _t of[-1.641,-.182,1.63])Q([_t-.071,3,1.041],[_t+.154,3,.925],[_t+.076,2.58,.257],L),at(_t,3.987,1.01,.13,.157,Ht);const Z=A%3===0?-.78:.49,K=A%3===0?"#b5513f":"#ba7837";for(let _t=0;_t<8;_t++)at(Z+_t*.114,3.55,1.085,.116,.783-.029*Math.sin(_t),K,_t%2?.9:1.14);for(const _t of[3.26,3.332,3.881])at(Z+.398,_t,1.101,.898,.036,Ht);it(0,2.851,.157,4.25,.456,Mt)}W(-.9,2.31,.3,1.84,.092,.28,L),W(-.9,1.1,.319,.068,2.15,.058,"#543c34");for(let Z=0;Z<2;Z++)W(-1.02+Z*.24,1.1,.369,.048,.19,.076,"#edaf54");for(let Z=0;Z<5;Z++)W(1.24,1.08+Z*.23,.34,1.27,.023,.032,"#ad7041");for(let Z=0;Z<19;Z++){const K=Z/18;kt(-1.75+K*1.7,2.38-.31*Math.sin(Math.PI*K),.493,.061,.062,Z%3?"#ffb62d":"#e25628",5)}if(V%2)for(let Z=0;Z<13;Z++){const K=1.79+n()*.44,_t=2.85+n()*.41,xt=1.09+n()*.27;ut(K,_t,xt,.21,.193,.17,Z%3?"#b74b63":"#4c7143",6)}const j=q+1.63,st=ot+(y?1.22:.83);d(new En(.32,.21,.5,8),"#a94927",j*X+st*U,.25,-j*U+st*X),nt(j,st);for(let Z=0;Z<6;Z++){const K=n()*.23-.115,_t=.45+n()*.56,xt=n()*.256-.128;wt(K,.424,xt,_t,M(["#63833b","#437043","#8aa537"]),3)}d(new En(.343,.335,.086,10),"#c76539",j*X+st*U,.47,-j*U+st*X),d(new En(.307,.305,.025,10),"#5e3628",j*X+st*U,.514,-j*U+st*X)}}nt();for(const[y,B]of[[-7.79,-10.48],[9.43,-10.61],[-11.19,6.78],[11.18,8.55]]){x(y,0,B,y+.3,4.12,B,.21,"#674432");for(let X=0;X<7;X++){const U=n()*3-1.5,V=n()*3-1.5;x(y+.11,1.93,B,y+U,4.03,B+V,.087,"#785237");const W=4.266+n()*.84,q=M(["#477246","#9aab43","#527135","#769841"]),ot=y+U*.854,vt=B+V*.68;ut(ot,W,vt,1.3,1.28,.822,q);for(let Mt=0;Mt<7;Mt++){const L=Mt*2.42,A=ot+1.033*Math.cos(L),j=vt+.463*Math.sin(L),st=Math.abs(ot)<8.15?Math.sign(B)*Math.max(8.89,Math.abs(j)):j;ut(A,W+.45*Math.sin(L*3)-.39+rt()*.49,st,.497,.53,.359,Mt%2?"#537931":q,6)}}for(let X=0;X<8;X++)wt(y+n()*1.7-.85,.027,B+n()*.529,.41+rt()*.39,M(["#859631","#447032","#858b39"]),6)}const C=["#df4740","#f8bb2b","#128b86","#f8d890","#c93651","#2995ac"];for(let y=0;y<4;y++){const B=y*Math.PI/2,X=Math.cos(B),U=Math.sin(B),V=W=>{const q=W*20-10,ot=-10.27+.64*W;return[q*X+ot*U,4.48-1.46*Math.sin(W*3.14)+W*.34,-q*U+ot*X]};for(let W=0;W<28;W++){const q=V(W/28),ot=V((W+1)/28);x(...q,...ot,.022,E,!0),e.pennant(q,ot,C[W%C.length],.43+n()*.23,W*.37+y)}}u(0,.011,-8.78,23,.048,1.14,"#986044");for(const y of[-1,1]){u(y*11.46,1.26,-8.22,4.63,2.52,.23,"#be6a4c"),u(y*11.46,2.54,-8.22,4.72,.132,.27,Ht),gt(y*9.73,.38,-8.087,.347,"#9c4e38"),gt(y*10.22,1.76,-8.087,.38,"#a95540"),it(y*11.53,2.477,-8.089,4.71,.248,"#ad5b44");for(let B=0;B<6;B++)ut(y*(9.64+.71*B),2.56,-8.73,.72,.87,.58,B%2?"#73963b":"#48774b")}const O=g.length,k=(y,B,X,U,V,W,q)=>u(4.19+y,B,-9.42+X,U,V,W,q),N="#f0a826";k(0,.64,0,2.47,.74,1.07,"#193b36"),k(-.95,.99,0,.63,.49,1.08,N),k(.05,1.97,0,2.37,.24,1.22,"#243335"),k(.72,1.43,0,.89,.98,1.04,"#3d5354"),k(.64,1.46,.532,.72,.56,.05,"#1e3c42"),k(.68,1,.55,1.17,.18,.08,N),k(-.95,1.5,0,.074,.79,1.05,"#315460");for(const y of[-1.13,-.19,1.12])k(y,1.45,.52,.066,.94,.066,N);for(const y of[3.06,4.92])d(new En(.335,.335,.26,16),"#222530",y,.32,-8.96,Math.PI/2),d(new En(.17,.17,.28,12),"#b6a58b",y,.32,-8.95,Math.PI/2);k(.01,.55,.561,2.36,.065,.036,"#f0b236"),k(.02,1.855,.608,2.31,.057,.03,"#f8cc71"),k(-.58,1.33,.44,.64,.23,.11,"#423741"),k(-1.16,.79,.55,.19,.16,.032,"#fff7ca"),k(.99,.73,.555,.19,.11,.034,"#e24836"),k(.39,1.35,.597,.19,.046,.04,Ht),x(3.06,1.21,-8.95,3.23,1.86,-8.95,.044,N),x(3.04,1.55,-8.99,2.85,1.67,-8.75,.024,E),_(2.84,1.7,-8.75,.092,.119,.042,Ht);for(const y of[3.06,4.92])d(new En(.083,.083,.31,12),"#654638",y,.32,-8.94,Math.PI/2),d(new En(.041,.041,.32,10),"#f6de96",y,.32,-8.93,Math.PI/2);nt(4.19,-10.29),at(.697,1.496,.575,.688,.527,"#1f3439"),at(.665,1.573,.59,.498,.284,"#547271",1,.119),at(.431,1.543,.61,.13,.273,"#729490",1,.137),at(.047,1.956,.637,2.347,.098,"#48514a"),at(.07,.381,.557,2.127,.112,"#14221d");for(let y=0;y<9;y++){const B=y/9*Math.PI,X=(y+1)/9*Math.PI,U=(V,W)=>[-1.127+W*Math.cos(V),.308+Math.sin(V)*W,.747];Q(U(B,.357),U(X,.357),U(B,.413),N),Q(U(X,.357),U(B,.413),U(X,.413),N)}for(let y=0;y<5;y++)at(.948,.673+y*.052,.586,.351,.021,E);x(3.12,.032,-8.96,4.99,.032,-8.96,.03,"#553226");for(let y=O;y<g.length;y++)g[y].translate(0,0,-.87);nt();for(let y=0;y<4;y++){let B=function(W){const q=20*W-10,ot=-9.15-.65*W;return[q*U+ot*V,3.75-.84*Math.sin(W*Math.PI*2+.37)+W*.36,-q*V+ot*U]};const X=y*Je/4,U=Math.cos(X),V=Math.sin(X);for(let W=0;W<32;W++){const q=B(W/32);x(...q,...B((W+1)/32),.014,"#5f4736",!0),W%2===0&&d(new nh(.083).scale(.77,1.18,.77),"#ffe6a6",q[0],q[1]-.081,q[2])}}const H=new Be;H.setAttribute("position",new pe(F,3)),H.setAttribute("color",new pe(z,3)),H.computeVertexNormals(),g.push(H);for(let y=S;y<g.length;y++)g[y].scale(Ae,Ae,Ae);const Y=v(jf([...g,Jf(t)]));return i.add(new be(Y,new Tc({vertexColors:!0,side:Qe}))),e.seal(i)}function Jf(i){const t=Kr(132+i*731),e=[],n=[],s=[["#844b36","#ae7350","#d79358"],["#e8b568","#fdde9d","#dba869"],["#aa5138","#db8656","#f0b470"],["#78392b","#a35738","#85412d"],["#9e5834","#c27c46","#e5ae68"],["#66616a","#988581","#a49d91"]][i];for(const o of[-1,1])for(let a=0;a<7;a++){const l=fe+.75+t()*.52,c=(-6.8+a*2.16+t()*.56)*Ae;for(let h=0;h<5;h++){const f=h?fe+.59+t()*.86:l,p=c+(h?t()*.84-.38:0),m=.09+t()*.26,v=h?m:.49,g=h?m*(.55+.47*t()):.24+t()*.18,d=h?m*.81:.77,u=new Yt(h?s[Math.floor(t()*3)]:Ze[i].earth[2]),_=t()*3,x=(b,S)=>{const R=_+b*Je/5,I=S?.72:1;return new J(o*(f+v*Math.sin(R)*I),S?g*.77:-.01,p+d*Math.cos(R)*I)},M=(b,S,R,I)=>{for(const T of[b,S,R])e.push(...T.toArray()),n.push(u.r*I,u.g*I,u.b*I)};for(let b=0;b<5;b++){const S=x(b,0),R=x(b+1,0),I=x(b,1),T=x(b+1,1),w=.63-.18*Math.cos(b*.785);M(S,R,I,w),M(I,T,R,w),M(I,T,new J(f*o,g*1.06,p),1.21)}}}const r=new Be;return r.setAttribute("position",new pe(e,3)),r.setAttribute("color",new pe(n,3)),r.computeVertexNormals(),r}const Ao=2*Math.PI,Qf=()=>document.createElement("canvas");function Oe(i,t,e,n,s,r,o){i.fillStyle=o,i.beginPath(),i.ellipse(t,e,n,s,r,0,Ao),i.fill()}function Rv(i){const t=i.createLinearGradient(0,-78,0,42);t.addColorStop(0,"#eaf7ff80"),t.addColorStop(.65,"#c7efff49"),t.addColorStop(1,"#fff0"),Oe(i,0,-36,79,55,-.16,t),Oe(i,-34,-53,25,10,-.62,"#ffffffed"),Oe(i,-27,-58,10,6,-.65,"#fff"),Oe(i,-62,-27,6,6,0,"#fff"),Oe(i,44,56,19,4,-.65,"#fffa"),Oe(i,33,66,6,2.4,-.55,"#fffee3aa"),i.beginPath(),i.arc(0,0,87,3.74,4.93),i.lineWidth=2.4,i.strokeStyle="#eeffff91",i.stroke(),i.beginPath(),i.arc(0,0,81,1.52,2.22),i.lineWidth=6,i.strokeStyle="#fff0b64d",i.stroke(),Oe(i,35,-63,21,2.1,.59,"#fff9"),i.beginPath(),i.arc(0,0,94,.5,2.64),i.lineWidth=3.7,i.strokeStyle="#e3feff77",i.stroke(),i.beginPath(),i.arc(0,0,98,0,Ao),i.lineWidth=1.5,i.strokeStyle="#072839aa",i.stroke()}class Cv{constructor(t,e,n){P(this,"ctx");P(this,"bg",Qf());P(this,"handLayer",Qf());P(this,"handKey","");P(this,"handPixels");P(this,"handDepth");P(this,"ground");P(this,"rise",new Int8Array(256*256));P(this,"size");P(this,"props");P(this,"prev","");P(this,"revision",-1);P(this,"pixels");P(this,"live");P(this,"depth");P(this,"fixed");P(this,"fixedDepth");P(this,"rows",0);P(this,"path",[]);P(this,"good",!1);P(this,"short",!1);P(this,"arena");P(this,"sky");if(this.arena=n,e.background instanceof Ye){const a=e.background.image;this.sky=new Uint32Array(a.getContext("2d").getImageData(0,0,1,a.height).data.buffer)}this.ctx=t.getContext("2d",{alpha:!1});const[s,r]=e.children.filter(a=>a instanceof be),o=s.material.map.image;this.size=o.width,this.ground=new Uint32Array(o.getContext("2d").getImageData(0,0,o.width,o.height).data.buffer),this.props=r.geometry;for(let a=0;a<256;a++)for(let l=0;l<256;l++)this.rise[a*256+l]=Math.round(vs(n,(l-128)/11,(a-128)/11)*1e3)}resize(t,e){const n=Math.min(1.5,Math.sqrt(125e4/(t*e)));this.ctx.canvas.width=this.bg.width=Math.floor(t*n),this.ctx.canvas.height=this.bg.height=Math.floor(e*n),this.prev=""}paint(t,e){const{camera:n}=t,s=this.bg.width,r=this.bg.height,o=n.matrixWorld.elements.concat(n.fov).map(u=>u.toFixed(3)).join(",")+e,a=this.prev!==o;if(!a&&t.motion.version===this.revision)return;this.prev=o,this.revision=t.motion.version;const l=e?.5:1,c=Math.round(s*l),h=Math.round(r*l),f=this.bg.getContext("2d",{alpha:!1});(!this.pixels||this.pixels.width!==c||this.pixels.height!==h)&&(this.pixels=f.createImageData(c,h),this.live=new Uint32Array(this.pixels.data.buffer),this.depth=new Float32Array(c*h),this.fixed=new Uint32Array(c*h),this.fixedDepth=new Float32Array(c*h));const p=this.live,m=this.depth,v=h*.5*n.projectionMatrix.elements[5],g=this.rows;a?(this.paintBase(n,p,m,c,h,v),this.drawGeometry(this.props,n,p,m,c,h,v,!1),e||(this.fixed.set(p),this.fixedDepth.set(m))):e?(this.paintBase(n,p,m,c,h,v),this.drawGeometry(this.props,n,p,m,c,h,v,!1)):(p.set(this.fixed.subarray(0,g*c)),m.set(this.fixedDepth.subarray(0,g*c))),this.rows=this.drawGeometry(t.motion.mesh.geometry,n,p,m,c,h,v,!0);const d=a||e?h:Math.max(this.rows,g);d&&f.putImageData(this.pixels,0,0,0,0,c,d),e&&f.drawImage(this.bg,0,0,c,h,0,0,s,r)}paintBase(t,e,n,s,r,o){const a=t.matrixWorld.elements,l=t.position,c=this.ground,h=this.size,f=h/Tn,p=11/f,m=128-h*.5*p,v=h*.5+f*l.x,g=h*.5+f*l.z,d=.001/l.y,u=27+Math.hypot(l.x,l.y,l.z),_=h*.5,x=(27*f)**2;for(let M=0;M<r;M++){const b=this.sky?.[Math.floor(128*M/r)]??4289388031,S=(r*.5-M)/o,R=S*a[5]-a[9],I=-l.y/R;if(I<0||I>u){n.fill(0,M*s,(M+1)*s),e.fill(b,M*s,(M+1)*s);continue}const T=a[0]*I/o*f,w=a[2]*I/o*f;let F=h*.5+f*(l.x+I*(S*a[4]-a[8]))-T*s*.5,z=h*.5+f*(l.z+I*(S*a[6]-a[10]))-w*s*.5;for(let $=0,nt=M*s;$<s;$++,nt++,F+=T,z+=w){const Q=F*p+m|0,rt=z*p+m|0,at=Q>=0&&Q<256&&rt>=0&&rt<256?this.rise[rt*256+Q]*d:0,it=F+(v-F)*at,gt=z+(g-z)*at;if((it-_)**2+(gt-_)**2>x){e[nt]=b,n[nt]=0;continue}e[nt]=c[Math.min(h-1,Math.max(0,gt|0))*h+Math.min(h-1,Math.max(0,it|0))],n[nt]=1/(I*(1-at))}}}drawGeometry(t,e,n,s,r,o,a,l,c=!1){const h=t.attributes.position.array,f=t.attributes.normal?.array,p=t.attributes.color.array,m=Math.min(h.length,t.drawRange.count*3);let v=0;const g=e.matrixWorldInverse.elements,d=new Float32Array(9),u=Number.parseInt(Ze[this.arena].haze.slice(1),16),_=u>>16,x=u>>8&255,M=u&255,b=!c&&Math.abs(e.position.x)>ii+.07?Math.sign(e.position.x):0,S=!c&&Math.abs(e.position.z)>ii+.07?Math.sign(e.position.z):0;for(let R=0;R<m;R+=9){if(b&&h[R]*b>ii&&h[R+3]*b>ii&&h[R+6]*b>ii||S&&h[R+2]*S>ii&&h[R+5]*S>ii&&h[R+8]*S>ii)continue;let I=!0;for(let k=0;k<9;k+=3){const N=h[R+k],H=h[R+k+1],Y=h[R+k+2],y=-(N*g[2]+H*g[6]+Y*g[10]+g[14]);if(y<.08){I=!1;break}d[k]=r*.5+a*(N*g[0]+H*g[4]+Y*g[8]+g[12])/y,d[k+1]=o*.5-a*(N*g[1]+H*g[5]+Y*g[9]+g[13])/y,d[k+2]=1/y}if(!I)continue;const T=d[0],w=d[1],F=d[2],z=d[3],$=d[4],nt=d[5],Q=d[6],rt=d[7],at=d[8],it=Math.max(0,Math.ceil(Math.min(T,z,Q))),gt=Math.min(r-1,Math.floor(Math.max(T,z,Q))),ut=Math.max(0,Math.ceil(Math.min(w,$,rt))),wt=Math.min(o-1,Math.floor(Math.max(w,$,rt)));if(it>gt||ut>wt)continue;const kt=($-rt)*(T-Q)+(Q-z)*(w-rt);if(Math.abs(kt)<1e-4)continue;wt>=v&&(v=wt+1);const Xt=this.arena||l?1:Pt(.64+.19*f[R+1]+.6*Math.max(0,-f[R]*.57+f[R+1]*.78-f[R+2]*.21),.43,1.35),te=c?0:this.arena?Pt(16e-5/(F*F),0,.43):Pt((1/F-5)*.021,0,.42),Ht=Math.min(255,255*Math.sqrt(Xt*p[R])*(1-te)+_*te),E=Math.min(255,(this.arena?255:245)*Math.sqrt(Xt*p[R+1])*(1-te)+x*te),O=4278190080|Math.min(255,(this.arena?255:234)*Math.sqrt(Xt*p[R+2])*(1-te)+M*te)<<16|E<<8|Ht;for(let k=ut;k<=wt;k++)for(let N=it,H=k*r+it;N<=gt;N++,H++){const Y=(($-rt)*(N-Q)+(Q-z)*(k-rt))/kt,y=((rt-w)*(N-Q)+(T-Q)*(k-rt))/kt;if(Y<-1e-5||y<-1e-5||Y+y>1.00001)continue;const B=Y*F+y*nt+(1-Y-y)*at;if(B>s[H])if(s[H]=B,c){const X=R/3*4,U=W=>p[X+W]*Y+p[X+W+4]*y+p[X+W+8]*(1-Y-y),V=W=>Math.min(255,255*Math.sqrt(U(W)));n[H]=Math.round(U(3)*255)<<24|V(2)<<16|V(1)<<8|V(0)}else n[H]=O}}return v}render(t,e){this.paint(t,e);const n=this.ctx,s=this.bg.width/t.width;n.setTransform(1,0,0,1,0,0),n.drawImage(this.bg,0,0),t.tracks.paint(n,t.camera,this.bg.width,this.bg.height),n.setTransform(s,0,0,s,0,0);const r=(l,c)=>c*t.h*.5*t.camera.projectionMatrix.elements[5]/-l.clone().applyMatrix4(t.camera.matrixWorldInverse).z;for(const l of t.posts)if(l.visible){const c=t.screen(l.position,l.position.y-.29),h=t.screen(l.position,l.position.y+.29),f=r(l.position,l.scale.x);if(f<=0)continue;Oe(n,c.x+f*.3,c.y,f*1.5,f*.55,0,"#71331d66");const p=n.createLinearGradient(c.x-f,0,c.x+f,0);p.addColorStop(0,"#887769"),p.addColorStop(.28,"#a69478"),p.addColorStop(1,"#352935"),n.fillStyle=p,n.fillRect(c.x-f,h.y,2*f,c.y-h.y),Oe(n,c.x,c.y,f,f*.34,0,p),Oe(n,h.x,h.y+f*.22,f,f*.49,0,"#328978"),Oe(n,h.x,h.y+f*.13,f,f*.49,0,"#54cfbb"),Oe(n,h.x,h.y,f,f*.5,0,"#edcd9e"),Oe(n,h.x,h.y,f*.91,f*.44,0,"#b9aa93");for(let m=0;m<21;m++)Oe(n,h.x+Math.cos(m*7)*f*(m%5)*.19,h.y+Math.sin(m*7)*f*(m%5)*.09,f*.072,f*.03,0,m%3?"#5e4d3a47":"#fff4d28c")}if(t.hand.mesh.visible){for(const c of t.hand.shadows){const h=c.at,f=t.screen(h,h.y),p=r(h,c.r);if(p<=0||!f.visible)continue;n.save(),n.translate(f.x,f.y),n.scale(1,Pt((t.camera.position.y-h.y)/t.camera.position.distanceTo(h),.24,.93));const m=n.createRadialGradient(0,0,0,0,0,p*1.52);m.addColorStop(0,"#431021"),m.addColorStop(1,"#43102100"),n.globalAlpha=c.alpha*t.hand.mesh.material.opacity,Oe(n,0,0,p*1.52,p*1.52,0,m),n.restore()}const l=t.hand.revision+"|"+this.prev+"|"+t.width+"|"+t.h;if(this.handKey!==l){this.handKey=l;const c=Math.min(1.6,Math.sqrt(82e4/(t.width*t.h))),h=Math.round(t.width*c),f=Math.round(t.h*c),p=this.handLayer.getContext("2d");(this.handLayer.width!==h||this.handLayer.height!==f||!this.handPixels)&&(this.handLayer.width=h,this.handLayer.height=f,this.handPixels=p.createImageData(h,f),this.handDepth=new Float32Array(h*f));const m=new Uint32Array(this.handPixels.data.buffer);m.fill(0),this.handDepth.fill(0);const v=f*.5*t.camera.projectionMatrix.elements[5];for(const g of t.balls)if(g.visible){const d=g.position,u=t.screen(d,d.y),_=-d.clone().applyMatrix4(t.camera.matrixWorldInverse).z,x=u.x*h/t.width,M=u.y*f/t.h;if(_<=Lt)continue;const b=Lt*v/_;for(let S=Math.max(0,Math.floor(M-b));S<=Math.min(f-1,M+b);S++)for(let R=Math.max(0,Math.floor(x-b));R<=Math.min(h-1,x+b);R++){const I=1-((R-x)**2+(S-M)**2)/(b*b);I>=0&&(this.handDepth[S*h+R]=1/(_-Lt*Math.sqrt(I)))}}this.drawGeometry(t.hand.geometry,t.camera,m,this.handDepth,h,f,v,!0,!0),p.putImageData(this.handPixels,0,0)}}const o=t.balls.map((l,c)=>c).sort((l,c)=>t.balls[c].position.distanceTo(t.camera.position)-t.balls[l].position.distanceTo(t.camera.position));for(const l of o){const c=t.balls[l];if(!c.visible)continue;const h=c.position,f=r(h,c.scale.x*Lt),p=t.screen(h,h.y),m=t.screen(h,ie(t.arena,h.x,h.z));if(!p.visible||f<=0)continue;const v=Pt((t.camera.position.y-h.y)/t.camera.position.distanceTo(h),.2,.94);n.save(),n.translate(m.x,m.y),n.scale(f/100,f*v/100),n.globalAlpha=Pt(1-(h.y-ie(t.arena,h.x,h.z)-Lt)*.87,.2,1);const g=n.createRadialGradient(39,0,8,43,0,181);if(g.addColorStop(0,"#371423cf"),g.addColorStop(.49,"#491c2399"),g.addColorStop(1,"#4c141700"),Oe(n,43,0,181,132,0,g),Oe(n,0,-1,82,78,0,"#51201755"),t.circles[l].visible){n.restore();const d=t.circles[l].position,u=t.screen(d,d.y),_=r(d,Lt);n.save(),n.translate(u.x,u.y),n.scale(_/100,_*v/100),n.lineWidth=(l===t.selected||l===t.marked?16:10)*Math.max(1,t.circles[l].scale.x*.78),n.strokeStyle=t.circles[l].material.color.getStyle()||Cc[l],n.beginPath(),n.arc(0,0,t.circles[l].scale.x*122,0,Ao),n.stroke()}if(n.restore(),n.save(),n.translate(p.x,p.y),n.scale(f/100,f/100),t.auras[l].visible){const d=n.createRadialGradient(0,0,87,0,0,145),u=se[t.designs[l]].core;d.addColorStop(0,u+"ad"),d.addColorStop(1,u+"00"),Oe(n,0,0,145,145,0,d)}n.save(),n.rotate(c.material.uniforms.tilt.value),n.drawImage(t.lenses[l].image,-100,-100,200,200),n.restore(),Rv(n),n.restore()}t.hand.mesh.visible&&(n.save(),n.globalAlpha=t.hand.mesh.material.opacity,n.drawImage(this.handLayer,0,0,t.width,t.h),n.restore());const a=t.flash;if(a.visible){const l=a.position,c=t.screen(l,l.y),h=r(l,a.scale.x*.31);c.visible&&h>0&&(n.save(),n.globalAlpha=a.material.opacity,n.lineWidth=Math.max(1,h*.06),n.strokeStyle=a.material.color.getStyle(),n.beginPath(),n.ellipse(c.x,c.y,h,h*.84,0,0,Ao),n.stroke(),n.restore())}for(const[l,c]of this.path.entries()){const h=t.screen(c,c.y-.08);if(!h.visible)continue;const f=Pt(r(new J(c.x,c.y,c.z),.047),2.2,13)*(this.short?1.22-.8*l/this.path.length:1);Oe(n,h.x,h.y,f+1,f+1,0,"#331d2b95"),Oe(n,h.x,h.y,f,f,0,this.good?"#88ffc9":"#fff6c7")}if(t.dust.mesh.visible){n.save();for(const l of t.dust.motes)if(l.t>0){const c=t.screen(l.pos,l.pos.y),h=Pt(r(l.pos,l.r),.75,13);n.globalAlpha=l.alpha*(l.fog?.71:1),c.visible&&Oe(n,c.x,c.y,h,h*(l.fog?.58:.86),0,l.color.getStyle())}n.restore()}}}const Qs=416,Pv=()=>({x:0,z:0,alongX:0,alongZ:0,wideX:0,wideZ:0,age:0,opacity:0,life:0,seat:0,landing:!1}),Lv=[.41,.73,.72,.66,.37,.43],Iv=[.42,.57,.54,.49,.39,.37];class Dv{constructor(){P(this,"marks",Array.from({length:Qs},Pv));P(this,"feet",Array.from({length:6},()=>({x:0,z:0,prevX:0,prevZ:0,down:!1,air:!1})));P(this,"cursor",0);P(this,"turn",-1);P(this,"arena",0);P(this,"revision",0);P(this,"sample",(t,e)=>{if(e!==this.turn){this.turn=e;for(const n of this.feet)n.down=n.air=!1}for(let n=0;n<t.length;n++){const s=t[n],r=this.feet[n],{x:o,z:a}=s;if(!s.live||s.out||Math.max(Math.abs(o),Math.abs(a))>fe-Lt*.72||vn(o,a)<1.41||this.arena===5&&Uc(o,a)){r.down=r.air=!1;continue}if(s.vy!==0||Math.abs(s.y-Lt-ie(this.arena,o,a))>.0015){r.air=!0,r.down=!1;continue}if(!r.down||Math.hypot(r.prevX-o,r.prevZ-a)>.135){r.air&&this.press(n,o,a,s.vx||1e-4,s.vz,!0),r.air=!1,r.down=!0,r.x=r.prevX=o,r.z=r.prevZ=a;continue}const l=o-r.x,c=a-r.z;r.prevX=o,r.prevZ=a;const h=l*l+c*c;h<.011&&!(h>35e-5&&s.vx*s.vx+s.vz*s.vz<.09)||(this.press(n,(r.x+o)/2,(r.z+a)/2,l,c,!1),r.x=o,r.z=a)}})}clear(t=this.arena){this.arena=t,this.turn=-1,this.cursor=0,this.revision++;for(const e of this.marks)e.opacity=0;for(const e of this.feet)e.down=e.air=!1}press(t,e,n,s,r,o){const a=this.arena,l=Math.hypot(s,r)||1,c=a===1?Es(e,n):0,h=s/l,f=r/l,p=this.marks[this.cursor],m=(this.cursor*137+43)%59/59,v=Lt*Iv[a]*(.93+.14*m-.18*c)*(o?1.25:1),g=o?v*.91:l*.68;p.x=e,p.z=n,p.alongX=h*g,p.alongZ=f*g,p.wideX=-f*v,p.wideZ=h*v,p.opacity=Lv[a]*(.86+.14*m)*(1-.25*c),p.age=0,p.life=Ri[a].fade*(.89+.11*m)+c*9,p.seat=t,p.landing=o,this.cursor=(this.cursor+1)%Qs,this.revision++}age(t){if(!(t<=0))for(const e of this.marks)e.opacity&&(e.age+=t,e.age>=e.life&&(e.opacity=0),e.age>1&&this.revision++)}alpha(t){const e=Math.max(0,(t.age-1)/(t.life-1));return t.opacity*(1-e)*(1-e*e)}}function tu(i){const t=document.createElement("canvas");t.width=128,t.height=64;const e=t.getContext("2d"),n=e.createImageData(128,64),s=parseInt(Ri[i].ink.slice(1),16),r=parseInt(Ri[i].lip.slice(1),16);let o=133+i;const a=()=>((o=Math.imul(o,1664525)+1013904223)>>>0)/4294967296;for(let l=0;l<64;l++)for(let c=0;c<128;c++){const h=(c%64-31.5)/32,f=(l-31.5)/32,p=(c<64?f*.98:Math.hypot(h,f))+(a()-.5)*.15,m=Math.abs(p),v=m>.385&&m<.62,g=(l*128+c)*4,d=a(),u=v&&p>0||m>=.62&&d>.83,_=u?r:s,x=m<=.385?.66+.36*Math.sin(6.2*(p+.12)):v?u?.88:.34:d>.83?.83:0,M=Math.min(1,(1-Math.abs(h))*2,(1-Math.abs(f))*4);n.data[g]=_>>16,n.data[g+1]=_>>8&255,n.data[g+2]=_&255,n.data[g+3]=255*x*M*(.37+.63*a())}return e.putImageData(n,0,0),t}class Uv extends Dv{constructor(){super();P(this,"xyz",new Le(new Float32Array(Qs*12),3).setUsage(Zn));P(this,"uv",new Le(new Float32Array(Qs*8),2).setUsage(Zn));P(this,"tint",new Le(new Float32Array(Qs*16).fill(1),4).setUsage(Zn));P(this,"geometry",new Be().setAttribute("position",this.xyz).setAttribute("uv",this.uv).setAttribute("color",this.tint));P(this,"tex",new da(tu(0)));P(this,"drawn",-1);P(this,"lastAge",0);P(this,"mesh",new be(this.geometry,new Kn({map:this.tex,vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,side:Qe})));const e=[];for(let n=0;n<Qs*4;n+=4)e.push(n,n+2,n+1,n+2,n+3,n+1);this.geometry.setIndex(e),this.geometry.setDrawRange(0,0),this.tex.colorSpace=rn,this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=-1,this.mesh.material.forceSinglePass=!0}clear(e=this.arena){this.arena!==e&&(this.tex.image=tu(e),this.tex.needsUpdate=!0),super.clear(e),this.mesh.visible=!1,this.geometry.setDrawRange(0,0)}update(e,n){if(this.lastAge+=e,this.lastAge>.095&&(this.age(this.lastAge),this.lastAge=0),!n||this.drawn===this.revision)return;this.drawn=this.revision;let s=0;for(const r of this.marks){if(!r.opacity)continue;const o=this.alpha(r);for(let a=0;a<4;a++){const l=a&1?1:-1,c=a>1?1:-1,h=r.x+l*r.alongX+c*r.wideX,f=r.z+l*r.alongZ+c*r.wideZ;this.xyz.setXYZ(s,h,ie(this.arena,h,f)+.004,f),this.uv.setXY(s,((r.landing?1:0)+(a&1))*.5,a>1?0:1),this.tint.setW(s++,o)}}this.geometry.setDrawRange(0,s*1.5),this.mesh.visible=!!s,this.xyz.needsUpdate=this.uv.needsUpdate=this.tint.needsUpdate=!0}paint(e,n,s,r){const o=n.matrixWorldInverse.elements,a=r*.5*n.projectionMatrix.elements[5];e.save();for(const l of this.marks){if(!l.opacity)continue;const{x:c,z:h,alongX:f,alongZ:p,wideX:m,wideZ:v}=l,g=ie(this.arena,c,h),d=-(c*o[2]+g*o[6]+h*o[10]+o[14]);if(d<.1)continue;const u=a/d,_=(o[0]*c+o[4]*g+o[8]*h+o[12])*u,x=-(o[1]*c+o[5]*g+o[9]*h+o[13])*u;if(Math.abs(_)>s*.5+36||Math.abs(x)>r*.5+36)continue;const M=(o[0]*f+o[8]*p)*u+_*(o[2]*f+o[10]*p)/d,b=-(o[1]*f+o[9]*p)*u+x*(o[2]*f+o[10]*p)/d,S=(o[0]*m+o[8]*v)*u+_*(o[2]*m+o[10]*v)/d,R=-(o[1]*m+o[9]*v)*u+x*(o[2]*m+o[10]*v)/d;e.setTransform(M/32,b/32,S/32,R/32,s*.5+_,r*.5+x),e.globalAlpha=this.alpha(l),e.drawImage(this.tex.image,l.landing?64:0,0,64,64,-32,-32,64,64)}e.restore()}}const Ka=48,eu=()=>new J;function Nv(){const t=new Uint8Array(4096);for(let n=0;n<32;n++)for(let s=0;s<32;s++){const r=(n*32+s)*4,o=((s+.5)/16-1)**2+((n+.5)/16-1)**2;t[r]=t[r+1]=t[r+2]=255,t[r+3]=Math.round(255*Pt((1-o)*1.62)**1.8)}const e=new Qc(t,32,32);return e.magFilter=e.minFilter=An,e.needsUpdate=!0,e}class kv{constructor(){P(this,"motes",Array.from({length:Ka},()=>({pos:eu(),velocity:eu(),color:new Yt,life:0,t:0,alpha:0,r:0,size:0,fog:!1})));P(this,"geometry",new Be);P(this,"mesh",new be(this.geometry,new Kn({map:Nv(),vertexColors:!0,transparent:!0,depthWrite:!1,side:Qe,forceSinglePass:!0})));P(this,"xyz",new Le(new Float32Array(Ka*12),3).setUsage(Zn));P(this,"rgba",new Le(new Float32Array(Ka*16),4).setUsage(Zn));P(this,"air",47);P(this,"wait",0);const t=[],e=[];for(let n=0;n<Ka;n++){const s=4*n;t.push(s,s+1,s+2,s,s+2,s+3),e.push(0,0,1,0,1,1,0,1)}this.geometry.setIndex(t),this.geometry.setAttribute("uv",new pe(e,2)),this.geometry.setAttribute("position",this.xyz),this.geometry.setAttribute("color",this.rgba),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.clear()}random(){return(this.air=Math.imul(this.air,1664525)+1013904223>>>0)/4294967296}clear(){this.mesh.visible=!1,this.wait=0;for(const t of this.motes)t.t=0}spawn(t,e,n=!1,s=!1){const{x:r,z:o}=t.at;if(vn(r,o)<1.17||Math.max(Math.abs(r),Math.abs(o))>fe||s&&this.wait>0)return;const a=e===1||e===2,l=e===1?Es(r,o):e===3?.3+.5*pr(r,o):0;if(s&&(this.wait=a?.042:.077,l>.55))return;const c=Pt(t.force/6),h=ie(e,r,o),f=s?a?2:1:Math.round((n?5:4+c*7)*(a?1.4:1)*(1-.5*l));let p=0;for(const m of this.motes){if(m.t>0)continue;m.fog=!s&&p%4===0;const v=(p+++this.random()*.7)*2.4,g=(.36+this.random()*.88)*(.52+c*.91)*(m.fog?.52:1),d=m.fog?.28+this.random()*.37:(.43+this.random()*.78)*(1+c*.74);m.size=m.fog?.078+this.random()*.046:(.018+this.random()*.032)*(a?.9:1.14),m.pos.set(r+.065*Math.sin(v),h+.035,o+.065*Math.cos(v)),m.velocity.set(Math.sin(v)*g,d,Math.cos(v)*g);const u=Ri[e];if(m.color.set(m.fog?u.lip:this.random()<.38?u.ink:this.random()<.5?u.albedo:u.lip),m.life=m.t=(m.fog?.36:.22)+this.random()*.14,p>=f)break}}update(t,e,n,s){this.wait-=t;const r=n.matrixWorld.elements;let o=0;for(const a of this.motes){if(a.t<=0)continue;const l=Math.min(t,a.t===a.life?.024:.061);if(a.t-=l,a.t<=0)continue;const c=a.t/a.life;a.pos.addScaledVector(a.velocity,l),a.velocity.y-=(a.fog?1.26:10.2)*l;const{x:h,y:f,z:p}=a.pos;if(f<ie(e,h,p)+.004){a.t=0;continue}if(a.alpha=Pt(c*2.25)*(a.fog?.23:.89),a.r=a.size*(a.fog?2.06-c:Pt(c*2.9)),s)for(let m=0;m<4;m++){const v=(m===1||m===2?1:-1)*a.r,g=(m<2?-1:1)*a.r*(a.fog?.6:.89);this.xyz.setXYZ(o*4+m,h+v*r[0]+g*r[4],f+v*r[1]+g*r[5],p+v*r[2]+g*r[6]),this.rgba.setXYZW(o*4+m,a.color.r,a.color.g,a.color.b,a.alpha)}o++}this.mesh.visible=o>0,this.geometry.setDrawRange(0,o*6),s&&o&&(this.xyz.needsUpdate=this.rgba.needsUpdate=!0)}}const ae=(i=0,t=0,e=0)=>new J(i,t,e),Vi=(i,t,e)=>i.clone().lerp(t,e),wi=(i,t)=>t.clone().sub(i).normalize(),nu=[[-.41,.035,-1.6],[-.045,.085,-1.66],[.305,.05,-1.55],[.625,-.035,-1.385]],Fv=[[.85,.51,.315],[.92,.56,.335],[.85,.53,.33],[.67,.4,.29]],Or=[.172,.178,.169,.149],oo=[-.36,-.15,-.33],Ov=[.8,.6,.37],zv=ae(-.66,-.3,-.69).normalize();class iu{constructor(t){P(this,"sign");P(this,"wrist",ae());P(this,"x",ae(1,0,0));P(this,"y",ae(0,1,0));P(this,"z",ae(0,0,1));P(this,"elbow",ae());this.sign=t?-1:1}frame(t,e){return this.z.copy(t).negate().normalize(),this.y.copy(e).addScaledVector(this.z,-e.dot(this.z)).normalize(),this.x.crossVectors(this.y,this.z).multiplyScalar(this.sign),this}dir(t,e,n,s=ae()){return s.set(0,0,0).addScaledVector(this.x,t).addScaledVector(this.y,e).addScaledVector(this.z,n)}at(t,e,n,s=ae()){return this.dir(t,e,n,s).add(this.wrist)}knuckle(t){const e=nu[t];return this.at(e[0],e[1],e[2])}saddle(){return this.at(oo[0],oo[1],oo[2])}hang(t,e){const n=nu[t];return this.wrist.copy(e).sub(this.dir(n[0],n[1],n[2])),this}finger(t,e,n,s=.62){return su(this.knuckle(t),e,n,Fv[t],s)}thumb(t,e,n=.9){return su(this.saddle(),t,e,Ov,n)}}function su(i,t,e,n,s,r=2.05){const[o,a,l]=n,c=t.clone().sub(i),h=c.length();c.normalize();const f=e.clone().addScaledVector(c,-e.dot(c)).normalize(),p=I=>{const T=I*(1+s);return[o+a*Math.cos(I)+l*Math.cos(T),a*Math.sin(I)+l*Math.sin(T)]};let m=0,v=r;for(let I=0;I<26;I++){const T=(m+v)/2,[w,F]=p(T);Math.hypot(w,F)>h?m=T:v=T}const g=(m+v)/2,[d,u]=p(g),_=Math.atan2(u,d),x=I=>c.clone().multiplyScalar(Math.cos(I)).addScaledVector(f,Math.sin(I)),M=_-g*(1+s),b=i.clone().addScaledVector(x(_),o),S=b.clone().addScaledVector(x(_-g),a),R=S.clone().addScaledVector(x(M),l);return{j:[i.clone(),b,S,R],n:c.clone().multiplyScalar(-Math.sin(M)).addScaledVector(f,Math.cos(M))}}function ru(i,t,e){return Math.acos(Pt(wi(i,t).dot(wi(t,e)),-1,1))}const Ro=new J(-8,11,-3).normalize(),au=Math.PI*2,{sin:Ys,cos:zr,sqrt:Bv,min:Hv}=Math,Vv=2.35,Pc=30,ph={value:0},Ed=i=>()=>(i=i*16807%2147483647,i/2147483647);function Gv(i=512){const t=Ed(4409),e=new Float32Array(i*i),n=new Float32Array(i*i);for(const[l,c]of[[6,.3],[13,.3],[29,.32],[61,.34],[128,.3]]){const h=Float32Array.from({length:l*l},()=>t()-.5);for(let f=0;f<i;f++){const p=f/i*l,m=p|0,v=p-m,g=v*v*(3-2*v),d=m*l,u=(m+1)%l*l;for(let _=0;_<i;_++){const x=_/i*l,M=x|0,b=x-M,S=b*b*(3-2*b),R=(M+1)%l;e[f*i+_]+=c*((h[d+M]*(1-S)+h[d+R]*S)*(1-g)+(h[u+M]*(1-S)+h[u+R]*S)*g)}}}for(let l=0;l<i*i/150;l++){const c=t()*i,h=t()*i,f=i/512*(1.1+5.2*t()**5),p=.1+.24*t(),m=t()-.42,v=Math.ceil(f);for(let g=-v;g<=v;g++)for(let d=-v;d<=v;d++){const u=(d*d+g*g)/(f*f);if(u>=1)continue;const _=Math.floor(h+g+i)%i*i+Math.floor(c+d+i)%i,x=Bv(1-u);e[_]+=p*x,n[_]=m*x}}let s=0;for(const l of e)s+=l/e.length;const r=new Uint8Array(i*i*4),o=l=>Math.max(0,Math.min(255,Math.round(l*255)));for(let l=0;l<i;l++)for(let c=0;c<i;c++){const h=l*i+c,f=(p,m)=>e[(l+m+i)%i*i+(c+p+i)%i];r[h*4]=o(.5+(e[h]-s)*.85),r[h*4+1]=o(.5+(f(-1,0)-f(1,0))*.9),r[h*4+2]=o(.5+(f(0,-1)-f(0,1))*.9),r[h*4+3]=o(.5+n[h]*.8)}const a=new Qc(r,i,i,Vn);return a.wrapS=a.wrapT=xo,a.magFilter=An,a.minFilter=$i,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}function Wv(i){const t=document.createElement("canvas");t.width=t.height=1024;const e=t.getContext("2d"),n=Ed(901+i*77);e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.translate(512,512),e.scale(1024/Pc,1024/Pc),e.fillStyle=e.strokeStyle="#fff",e.lineCap="round";const s=(f,p,m,v,g)=>{e.save(),e.translate(f,p),e.rotate(g),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(m*.45,-v,m,0),e.quadraticCurveTo(m*.45,v,0,0),e.fill(),e.restore()},r=(f,p,m,v,g=9)=>{for(let d=0;d<g;d++){const u=v+d*au/g+(n()-.5)*.3,_=m*(.78+.3*n()),x=(n()-.5)*.9+.35;let M=f,b=p,S=u;for(let R=0;R<22;R++){const I=R/22,T=_/22,w=M+zr(S)*T,F=b+Ys(S)*T;if(e.lineWidth=.13*(1-I)+.03,e.beginPath(),e.moveTo(M,b),e.lineTo(w,F),e.stroke(),R>2)for(const z of[-1,1])s(w,F,_*.29*Ys(Math.PI*(.16+.8*I))*(.85+.3*n()),.085,S+z*(1.12-.42*I));M=w,b=F,S+=x/22}}e.beginPath(),e.arc(f,p,.24,0,au),e.fill()},o=(f,p,m,v,g,d=.16,u=0)=>{let _=f,x=p,M=v;const b=Math.ceil(m/.42);for(let S=0;S<b;S++){const R=S/b;M+=(n()-.5)*.36;const I=_+zr(M)*.42,T=x+Ys(M)*.42;if(e.lineWidth=d*(1-R*.8),e.beginPath(),e.moveTo(_,x),e.lineTo(I,T),e.stroke(),u<2&&S>1&&n()<.62&&o(I,T,m*(.26+.2*n()),M+(n()<.5?-1:1)*(.5+.6*n()),g,d*.5,u+1),u||R>.25)for(let w=0;w<6;w++)s(I+(n()-.5)*.9,T+(n()-.5)*.9,g*(.8+.7*n()),g*.4,M+(n()-.5)*3.6);_=I,x=T}},a=(f,p,m,v)=>{const g=Math.ceil(m/.24);for(let d=0;d<g;d++){const u=d/g,_=f+zr(v)*d*.24,x=p+Ys(v)*d*.24;e.lineWidth=.15*(1-u)+.03,e.beginPath(),e.moveTo(_,x),e.lineTo(_+zr(v)*.24,x+Ys(v)*.24),e.stroke();for(const M of[-1,1]){const b=Hv(3,m*.34*(1-u))*(.45+.7*n())+.12,S=v+M*(1.02+.2*n());for(let R=0;R<b/.13;R++)for(const I of[-1,1])s(_+zr(S)*R*.13,x+Ys(S)*R*.13,.3,.055,S+I*.72)}}},l=(f,p,m,v,g,d=!1)=>{const u=Math.round(Math.hypot(m-f,v-p)/1.06),_=x=>[f+(m-f)*x+g*.35*4*x*(1-x),p+(v-p)*x+g*4*x*(1-x)];for(let x=0;x<u;x++){const[M,b]=_(x/u),[S,R]=_((x+1)/u);e.lineWidth=.04,e.beginPath(),e.moveTo(M,b),e.lineTo(S,R),e.stroke();const I=.13,T=.87,w=M+(S-M)*I,F=b+(R-b)*I,z=M+(S-M)*T,$=b+(R-b)*T,nt=d?.68:1.02,Q=.34+.18*n();e.beginPath(),e.moveTo(w,F),e.lineTo(z,$),d?(e.lineTo(z+Q,$+nt),e.lineTo(w+Q,F+nt)):e.lineTo((w+z)/2+Q,(F+$)/2+nt),e.fill()}};i===0&&(l(-13,-2.6,-1.4,-11.4,1.3),l(3.4,-11.6,13.2,-2.2,1.5),l(-12.8,4.6,-3.6,-1.2,1.5),o(13.4,6.2,9,3.3,.46),o(-13.6,9.8,8,-.1,.46),o(-14.2,-6.6,6.4,.25,.46)),i===1&&(r(6.7,5.5,5,.35,10),r(-9.1,2.6,5.9,.3,10),r(-10.6,-7.6,5.3,.9),r(9.4,-7.6,5,2.1),r(-7.6,12.6,4.6,.2)),i===2&&(o(-14,.4,8.6,.06,.3),o(-13.5,-8.6,7.4,.36,.3),o(13.4,6.6,8.6,3.36,.3),o(13.6,-3.6,6,2.8,.3),l(-13.2,-9.2,13.2,-10.6,1.3)),i===3&&(r(6.9,3.6,5,.7,10),r(-9.6,5.4,5.7,.1,10),r(-9.2,-6,5.5,.5,10),r(6.6,-10.9,4.6,1.4),r(9.6,11,4.4,.3)),i===4&&(o(-14.2,2.4,9.2,0,.5),o(-13.2,-8.2,7.8,.42,.5),o(13.6,7.4,9,3.36,.5),o(14,-7,6.9,2.7,.5)),i===5&&(a(-13.8,9.4,9.6,-.1),a(-14.2,-1.6,10,-.06),a(-12.6,-10.2,7.4,.3),a(13.8,5,11.4,3.24),a(13.6,10.6,8.4,3.4),a(13.4,-9,6.4,2.74),l(2.8,-11.8,13.2,-1,1.5,!0),l(-12.9,-4.4,-1.6,-11.6,1.3,!0));const c=e.createRadialGradient(oe.x,oe.z,1.7,oe.x,oe.z,4.4);c.addColorStop(0,"#000"),c.addColorStop(1,"#0000"),e.fillStyle=c,e.fillRect(-8,-12,16,16);const h=new da(t);return h.wrapS=h.wrapT=Wi,h.flipY=!1,h.anisotropy=4,h}const Td=ee.shadowmap_pars_fragment.replace("return mix( 1.0, shadow, shadowIntensity );",`vec2 rim=abs(shadowCoord.xy-.5);
  return mix(1.,shadow,shadowIntensity*(1.-smoothstep(.34,.485,max(rim.x,rim.y))));`),ou=Ro.clone().divideScalar(Ro.y),$v=(1/Pc).toFixed(6),Ad=`
  uniform sampler2D canopy;
  uniform float breeze;
  uniform float comb;
  vec2 aloft(vec3 p){
    vec2 g=p.xz-p.y*vec2(${ou.x.toFixed(5)},${ou.z.toFixed(5)});
    return g+vec2(sin(breeze*.83+g.y*.31),sin(breeze*.61+g.x*.27+1.3))*.115;
  }
  float leaf(vec2 g,float lod){
    vec2 uv=clamp(g*${$v}+.5,.001,.999);
    return textureLod(canopy,uv,lod).r;
  }
  float sunlit(vec3 p){
    vec2 g=aloft(p),flutter=vec2(sin(breeze*2.1+g.y*1.9),sin(breeze*2.6+g.x*1.7))*.030;
    return 1.-.66*min(1.,1.45*(.64*leaf(g+flutter,.15)+.36*leaf(g-flutter,1.7)));
  }
  float dapple(vec3 p){
    if(comb<.5)return sunlit(p);
    vec2 g=aloft(p);
    float s=.24*leaf(g,2.4);
    s+=.19*(leaf(g+vec2(.21,.07),2.4)+leaf(g+vec2(-.07,.21),2.4)+leaf(g+vec2(-.21,-.07),2.4)+leaf(g+vec2(.07,-.21),2.4));
    return 1.-.62*smoothstep(.10,.74,s);
  }`,Xv=[[.62,.3],[.4,.17],[.46,.2],[.66,.34],[.58,.28],[.7,.33]];let Ll;class qv{constructor(t,e,n){P(this,"canopy");this.canopy=Wv(t),Ll??(Ll=Gv()),n.uniforms.canopy.value=this.canopy,n.uniforms.comb.value=t&1;const[s,r]=Xv[t],o={canopy:{value:this.canopy},breeze:ph,grit:{value:Ll}};e.material.customProgramCacheKey=()=>"court "+t,e.material.onBeforeCompile=a=>{Object.assign(a.uniforms,o),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 dirt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
dirt=(modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
          varying vec3 dirt;
          uniform sampler2D grit;
          vec4 grain;
          ${Ad}`).replace("#include <shadowmap_pars_fragment>",Td).replace("#include <map_fragment>",`#include <map_fragment>
          {
            // Two turned and scaled copies hide the repeat.
            vec2 g=dirt.xz/${Vv.toFixed(2)};
            vec4 a=texture2D(grit,g),b=texture2D(grit,mat2(.782,-.623,.623,.782)*g*.37+.29);
            grain=vec4((a.r-.5)+.75*(b.r-.5),(a.gb-.5)+.62*(mat2(.782,.623,-.623,.782)*(b.gb-.5)),(a.a-.5)+.55*(b.a-.5));
            diffuseColor.rgb*=1.+${r.toFixed(2)}*(1.25*grain.r+1.35*grain.a);
          }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          normal=normalize(normal+(viewMatrix*vec4(grain.y,0.,grain.z,0.)).xyz*${(s*2.1).toFixed(2)});`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
          reflectedLight.directDiffuse*=1.10*sunlit(dirt);`)}}dispose(){this.canopy.dispose()}}function Yv(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.translate(64,64);const e=(s,r)=>{const o=t.createRadialGradient(0,0,0,0,0,s);for(const[a,l]of r)o.addColorStop(a,`rgba(255,255,255,${l})`);t.fillStyle=o,t.fillRect(-64,-64,128,128)};e(62,[[0,.4],[.45,.16],[1,0]]),t.save(),t.scale(1.28,.86),e(26,[[0,1],[.42,.78],[1,0]]),t.restore(),t.lineCap="round";for(const[s,r,o]of[[31,11,.07],[33,6,.1],[34,2.6,.12]])t.lineWidth=r,t.strokeStyle=`rgba(255,255,255,${o})`,t.beginPath(),t.arc(-5,0,s,-1.05,1.05),t.stroke();const n=new da(i);return n.colorSpace=rn,n}const Rd=20,Lc=30,Cd=40,Co=[["#1d7f93","#f3d9a0"],["#cf4b33","#ffe2ab"],["#5b8f3e","#f6e5b4"],["#7a4d96","#f2cfa2"],["#d99a26","#6e2f1d"],["#c0477c","#f7dcb0"]];function jv(){const i=new di({lights:!0,vertexColors:!0,side:Qe,uniforms:Ku.merge([At.lights,{sun:{value:Ro},canopy:{value:null},comb:{value:0},cloth:{value:new Yt(Co[0][0])},trim:{value:new Yt(Co[0][1])}}]),vertexShader:`
      attribute vec4 tone;
      attribute vec3 mark;
      varying vec3 vN;
      varying vec3 vP;
      varying vec4 vTone;
      varying vec3 vMark;
      varying float fade;
      #include <common>
      #include <shadowmap_pars_vertex>
      void main(){
        vec3 transformedNormal=normalMatrix*normal;
        vec4 worldPosition=modelMatrix*vec4(position,1.);
        vN=normal;vP=worldPosition.xyz;vTone=tone;vMark=mark;fade=color.a;
        // Same arithmetic as the depth pass that runs before it.
        vec4 mvPosition=vec4(position,1.);
        mvPosition=modelViewMatrix*mvPosition;
        gl_Position=projectionMatrix*mvPosition;
        #include <shadowmap_vertex>
      }`,fragmentShader:`
      uniform vec3 sun;
      uniform vec3 cloth;
      uniform vec3 trim;
      varying vec3 vN;
      varying vec3 vP;
      varying vec4 vTone;
      varying vec3 vMark;
      varying float fade;
      #include <common>
      #include <packing>
      #include <lights_pars_begin>
      ${Td}
      #include <shadowmask_pars_fragment>
      ${Ad}
      float hash(vec2 p){
        p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);
        return fract((p.x+p.y)*p.x);
      }
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
      }
      float line(float x,float w){return exp(-x*x/(w*w));}
      vec3 relief(vec3 n,float h){
        vec3 a=dFdx(vP),b=dFdy(vP);
        vec3 r=cross(b,n),q=cross(n,a);
        float det=dot(a,r);
        return normalize(abs(det)*n-sign(det)*(dFdx(h)*r+dFdy(h)*q));
      }
      void main(){
        vec3 V=normalize(cameraPosition-vP),N=normalize(vN);
        float s=vMark.x,c=vMark.y,id=vMark.z;
        float ao=vTone.x,warm=vTone.y,bent=vTone.z;
        float grain=fwidth(s),bump=0.;
        vec3 base;
        float gloss=.055,tight=26.,sheen=.045,bleed=1.;
        if(id>${Cd}.-.5){
          // A braided friendship band: three twisted strands.
          float row=s*3.,turn=c*36.+(mod(floor(row),2.)<.5?1.:-1.)*fract(row)*.9,twist=fract(turn);
          float dye=mod(floor(row)+floor(turn),3.);
          base=dye<1.?trim:dye<2.?cloth*1.1:vec3(.60,.055,.035);
          bump=.016*(1.-pow(abs(twist*2.-1.),2.))+.012*(1.-pow(abs(fract(row)*2.-1.),2.));
          base*=.62+.5*(1.-pow(abs(fract(row)*2.-1.),3.));
          gloss=.02;sheen=.03;bleed=.12;
        }else if(id>${Lc}.-.5){
          // Hand-loomed cotton with a contrast hem along the turned cuff.
          float wide=c*48.;
          vec2 w=vec2(s*22.,wide*1.5);
          float cover=clamp(1.-max(fwidth(w.x),fwidth(w.y))*3.2,0.,1.);
          float knit=sin(w.x*6.2832)*sin(w.y*6.2832)*cover*cover;
          float hem=smoothstep(.02,.0,abs(s-.325)-.045)+smoothstep(.012,.0,abs(s-.245)-.012);
          float check=smoothstep(.40,.44,abs(fract(wide*.25)-.5))*.16+smoothstep(.42,.46,abs(fract(s*1.7)-.5))*.16;
          base=mix(cloth*(1.-check),trim*.92,clamp(hem,0.,1.));
          base*=.93+.07*knit+.10*(noise(vec2(s*5.,wide*.6))-.5);
          bump=.0016*knit;
          gloss=.0;sheen=.05;bleed=.22;
        }else if(id>${Rd}.-.5){
          float moon=smoothstep(.40,.25,length(vec2(c*.62,s)));
          float tip=smoothstep(.80,.88,s-.06*c*c);
          base=mix(vec3(.70,.385,.295),vec3(.80,.57,.48),moon*.75);
          base=mix(base,vec3(.88,.76,.63),tip*.9);
          base*=1.-.20*smoothstep(.72,1.,abs(c))-.22*smoothstep(.12,.0,s);
          gloss=.36;tight=95.;sheen=.10;bleed=.7;
        }else{
          base=mix(vec3(.500,.232,.130),vec3(.535,.176,.104),warm*.85);
          float palm=smoothstep(.10,-.70,c);
          base=mix(base,vec3(.620,.330,.230),palm*.55);
          base*=.94+.115*noise(vec2(s*3.3+id*5.7,c*2.7+id));
          float dust=noise(vec2(s*46.,c*27.+id*9.))*clamp(1.-grain*34.,0.,1.);
          base*=.975+.05*dust;bump+=.0011*dust;
          if(s>.45&&s<2.6){
            // Skin gathers over a straight joint and pulls smooth over a bent one.
            float top=smoothstep(.05,.62,c)*(1.-.88*smoothstep(.12,.75,bent));
            float under=smoothstep(-.05,-.55,c);
            float w=max(.017,grain*1.15),thin=clamp(.030/w,0.,1.);
            float wave=(noise(vec2(c*3.7+id*3.1,floor(s-.5)*7.))-.5)*.075;
            float k=s-1.+wave,q=s-2.+wave*.8,bow=(1.-c)*.10;
            float folds=line(k+.150+bow,w)*.55+line(k+.080+bow*.6,w)*.9+line(k+.008,w*1.15)+line(k-.066-bow*.6,w)*.9+line(k-.135-bow,w)*.55;
            folds+=line(q+.085+bow*.8,w)*.65+line(q+.010,w*1.1)*.95+line(q-.070-bow*.6,w)*.65;
            float crease=(line(s-1.,w*1.5)+line(s-2.,w*1.4))*under;
            float groove=(folds*top*.62+crease*.85)*thin;
            base*=1.-vec3(.20,.34,.38)*groove;bump-=.0085*groove;
          }
        }
        if(bump!=0.)N=relief(N,bump);
        N=normalize(N+V*max(0.,.05-dot(N,V)));
        float shade=getShadowMask()*dapple(vP);
        // Red light travels furthest through the edge of a shadow.
        vec3 wrap=vec3(.44,.19,.11)*bleed+vec3(.04);
        vec3 key=clamp((vec3(dot(N,sun))+wrap)/(1.+wrap),0.,1.);
        key*=mix(vec3(.17,.055,.035)*bleed,vec3(1.),shade);
        float up=N.y*.5+.5;
        vec3 sky=mix(vec3(.56,.385,.285),vec3(.90,.875,.90),up*up*(3.-2.*up));
        // Occluded skin glows red rather than going grey.
        vec3 cave=pow(vec3(max(ao,.02)),mix(vec3(1.),vec3(.82,1.12,1.22),bleed));
        vec3 col=base*(key*vec3(.90,.79,.64)*mix(vec3(1.),cave,.45)+sky*.52*cave);
        vec3 H=normalize(sun+V);
        float nh=max(dot(N,H),0.),open=ao*(.30+.70*shade);
        col+=vec3(1.,.95,.86)*(gloss*pow(nh,tight)+sheen*pow(nh,7.))*open;
        col+=vec3(.86,.93,1.)*pow(1.-max(dot(N,V),0.),4.)*.13*ao*up*(1.-step(${Lc}.-.5,id)*.5);
        gl_FragColor=vec4(col,fade);
        #include <colorspace_fragment>
      }`});return i.uniforms.breeze=ph,i}const{sin:lo,cos:Hi,abs:lu,min:ls,max:Il,PI:Pd}=Math,Zv=ae(-.44,.79,.38).normalize(),Kv=ae(.41,.45,-.78).normalize(),Po=i=>(i-4)*Pd/10,Jv=[-.615,-.41,-.2275,-.045,.13,.305,.465,.625,.79],Qv=[.09,.274,.16,.332,.178,.297,.122,.196,.02],t_=[.12,.212,.238,.262,.255,.236,.192,.138,.03],e_=(i,t)=>i*lo(Po(t));function Ja(i,t,e,n,s,r){return{z:i,x:Jv.map((o,a)=>e_(.5,a)*(1-t)+o*t),top:t_.map((o,a)=>.335*Hi(Po(a))*(1-t)+(o+(Qv[a]-o)*e)*t),palm:n,outer:s,inner:r}}const n_=[Ja(-.36,.26,0,[-.23,-.35,-.39,-.36,-.31,-.29,-.3,-.28,-.16],[.565,-.05],[-.535,-.05]),Ja(-.8,.56,.22,[-.27,-.43,-.45,-.36,-.265,-.245,-.29,-.3,-.18],[.675,-.06],[-.6,-.06]),Ja(-1.17,.82,.55,[-.2,-.32,-.345,-.275,-.215,-.205,-.25,-.27,-.165],[.765,-.06],[-.635,-.05]),Ja(-1.44,.96,.92,[-.125,-.215,-.235,-.21,-.195,-.205,-.225,-.225,-.14],[.812,-.06],[-.655,-.02])],i_=[[1,-.29,.985,.93,1.05,1,.24],[1,-.175,1,.965,.99,1,.28],[1,0,1.085,1.05,.93,.93,.62],[1,.175,.965,.92,1,1,.27],[2,-.135,.915,.86,.945,1,.36],[2,0,.955,.875,.87,.945,.6],[2,.125,.925,.8,.94,1,.52],[3,0,.9,.745,.9,1.01,.66],[3,.56,.735,.6,.7,1.01,.8],[3,.9,.41,.35,.37,1.02,.85]],cu=[[0,.42,1.42,1.16,1.44,1,.3],[1,-.165,1.13,1.03,1.14,1,.3],[1,0,1.13,1.08,1.06,.95,.52],[1,.185,.975,.93,1.03,1,.28],[2,-.15,.985,.91,.99,1,.32],[2,0,1.05,.94,.91,.945,.6],[2,.145,1.035,.84,.97,1,.5],[3,0,.985,.755,.93,1.01,.66],[3,.56,.8,.6,.72,1.01,.8],[3,.9,.44,.35,.38,1.02,.85]],Qa=1.08;class hu{constructor(t){P(this,"base",[]);P(this,"faces",[]);P(this,"fine",[]);P(this,"hubs",[]);P(this,"edges",[]);P(this,"links",[]);P(this,"edgeIndex",new Map);P(this,"nails",[]);P(this,"points",[]);P(this,"normals",[]);P(this,"colors",[]);P(this,"lights",[]);P(this,"warmth",[]);P(this,"bends",[]);P(this,"open",[]);P(this,"along",[]);P(this,"round",[]);P(this,"who",[]);P(this,"signs");P(this,"count",0);this.signs=t?-1:1}vertex(t,e=1,n=0,s=0,r=0,o=10,a=0){const l=this.count++;if(l===this.base.length)this.base.push({p:t,c:e,w:n,b:a,s,u:r,id:o});else{const c=this.base[l];c.p=t,c.c=e,c.w=n,c.b=a}return l}strip(t,e,n=!1){if(!this.fine.length)for(let s=0;s<t.length;s++){if(n&&s>17)continue;const r=(s+1)%t.length;this.faces.push([t[s],e[s],e[r],t[r]])}}sculpt(t,e,n){this.count=0,this.nails.length=0;const{x:s,y:r,z:o,wrist:a}=t,l=wi(a,t.elbow),c=s.clone().addScaledVector(l,-s.dot(l)).normalize(),h=ae().crossVectors(l,c).multiplyScalar(this.signs);let f=[];const p=(k,N,H,Y,y,B,X=1,U=0)=>{const V=[];for(let W=0;W<20;W++){const q=Po(W),ot=lo(q),vt=Hi(q),Mt=U*Il(0,Hi(q-.95))**6,L=N.clone().addScaledVector(H,ot*y*Qa).addScaledVector(Y,vt*B*Qa*(vt<0?.96:1));Mt&&L.addScaledVector(H,lo(.95)*Mt).addScaledVector(Y,Hi(.95)*Mt),V.push(this.vertex(L,X*(vt<0?1.02:1),vt<0?.34:.08,k,vt))}f.length&&this.strip(f,V),f=V},m=a.distanceTo(t.elbow);p(-6.2,t.elbow,c,h,.56,.5),p(-4.4,a.clone().addScaledVector(l,ls(2.35,m*.55)),c,h,.575,.475),p(-2.8,a.clone().addScaledVector(l,1.15),c,h,.54,.42),p(-2,a.clone().addScaledVector(l,.36),c,h,.5,.345,1,.045);const v=c.clone().add(s).normalize(),g=h.clone().add(r).normalize();p(-1.6,a.clone().addScaledVector(o,-.05),v,g,.488,.335,.985);const d=n.j[0],u=k=>ae(k.dot(s),k.dot(r),k.dot(o)),_=new dn().setFromUnitVectors(zv,u(wi(d,n.j[1]))),x=new dn,M=new dn,b=ae(...oo),S=[],R=u(e[0].j[0].clone().sub(a)).add(ae(-.172*.95,-.05,.05)),I=u(n.j[1].clone().sub(a)),T=Vi(R,I,.48).lerp(b,.2);n_.forEach((k,N)=>{const H=[],Y=[.55,1,.8,.22][N];for(let y=0;y<20;y++){const B=y>9&&y<19,X=y>9?18-y:y,U=y===9?ae(k.outer[0],k.outer[1],k.z):y===19?ae(k.inner[0],k.inner[1],k.z):ae(k.x[X]*(B?.97:1),B?k.palm[X]:k.top[X],k.z),V=Y*(y===19?.62:y===18?.52:y===0||y===17?.3:y===1?.1:y===16?.12:0);V&&U.sub(b).applyQuaternion(M.copy(x).slerp(_,V)).add(b);const W=N===2?y===19?.96:y===0?.5:y===18?.55:y===1?.12:y===17?.16:0:N===3?y===19?.42:y===0?.18:y===18?.2:0:0;W&&U.lerp(T,W);const q=!B&&y<9&&y%2?.02:0;H.push(this.vertex(t.at(U.x*1.035,U.y*1.05,U.z),1+(B?.035:q),B?.5:.1,-1.62-k.z,Hi(Po(y))))}this.strip(f,H,N===1||N===2),N<3&&S.push(H),f=H});const w=e.map(k=>this.frames(k)),F=[.18,.175,.17,.165],z=(k,N,H,Y)=>{const{D:y,U:B,W:X}=w[k];return e[k].j[0].clone().addScaledVector(y[0],N).addScaledVector(X[0],H).addScaledVector(B[0],Y)},$=(k,N,H)=>k===0?z(0,N*.74,-.172*1.06,H):k===4?z(3,N*.74,Or[3]*1.08,H):Vi(z(k-1,N,F[k-1],H),z(k,N,-F[k-1],H),.5),nt=(k,N)=>r.clone().multiplyScalar(1-N).addScaledVector(w[k].U[0],N).normalize(),Q=[],rt=[];for(let k=0;k<=8;k++){const N=(k-1)/2,H=k/2;if(k%2){const Y=e[N].j[0],y=1-Pt(w[N].D[0].dot(o)*-1),B=[.246,.258,.256,.238][N];Q.push(this.vertex(Y.clone().addScaledVector(nt(N,.42),(B+.022*y)*1.06),.975,.46,0,1,N)),rt.push(this.vertex(Y.clone().addScaledVector(nt(N,.5),-(.232+.03*y)*1.04),1.02,.55,0,-1,N))}else{const Y=(y,B)=>k?k===8?e[3].j[0].clone().addScaledVector(s,Or[3]*B).addScaledVector(r,y):Vi(e[H-1].j[0],e[H].j[0],.5).addScaledVector(nt(H-1,.22).add(nt(H,.22)).normalize(),y):e[0].j[0].clone().addScaledVector(s,-.172*B).addScaledVector(r,y);Q.push(this.vertex(Y(k&&k<8?.108:.09,1.12),.9,.2,0,.7,H)),rt.push(this.vertex(Y(-.205,1),1,.5,0,-.7,H))}}const at=this.vertex(e[0].j[0].clone().addScaledVector(s,-.172*1.34).addScaledVector(r,-.03),.99,.25,0,0,0),it=this.vertex(e[3].j[0].clone().addScaledVector(s,Or[3]*1.4).addScaledVector(r,-.04),.99,.25,0,0,3),gt=Q.concat(it,rt.slice().reverse(),at);this.strip(f,gt);const ut=[],wt=[],kt=[];for(let k=0;k<=8;k++)if(k%2){const N=(k-1)/2,H=Or[N];ut.push(this.vertex(z(N,.325,0,H*1.09),1,.16,.3,1,N)),wt.push(this.vertex(z(N,.45,0,-H*1.16),1.03,.5,.34,-1,N))}else{const N=k/2;ut.push(this.vertex($(N,.31,N&&N<4?.048:.075),N&&N<4?.8:.97,.26,.28,.6,ls(3,N))),wt.push(this.vertex($(N,.43,N&&N<4?-.105:-.115),N&&N<4?.88:1,.5,.36,-.6,ls(3,N))),kt.push(this.vertex($(N,.465,-.028).addScaledVector(s,N===0?-.028:N===4?.024:0),N&&N<4?.72:.98,.5,.38,0,ls(3,N)))}this.strip(gt,ut.concat(kt[4],wt.slice().reverse(),kt[0]));for(let k=0;k<4;k++){const N=k*2;this.digit([ut[N+1],ut[N+2],kt[k+1],wt[N+2],wt[N+1],wt[N],kt[k],ut[N]],e[k],w[k],Or[k],i_,0,k)}const[Xt,te,Ht]=S,E=this.frames(n),C=[Xt[0],te[0],Ht[0],Ht[19],Ht[18],te[18],Xt[18],Xt[19]],O=this.base[C[0]].p.clone().sub(this.base[C[4]].p);this.digit(C,n,E,.2,cu,Math.atan2(O.dot(E.W[0]),O.dot(E.U[0])),4),this.fine.length||this.connect()}frames({j:[t,e,n,s],n:r}){const o=[wi(t,e),wi(e,n),wi(n,s)],a=[],l=[];let c=ae().crossVectors(o[2],r).multiplyScalar(this.signs);for(let h=2;h>=0;h--)c=c.clone().addScaledVector(o[h],-c.dot(o[h])).normalize(),l[h]=c,a[h]=ae().crossVectors(c,o[h]).multiplyScalar(this.signs);return{D:o,U:a,W:l}}digit(t,{j:e},{D:n,U:s,W:r},o,a,l,c){const h=[],f=a===cu;let p=t;const m=[0,ru(e[0],e[1],e[2]),ru(e[1],e[2],e[3]),0];a.forEach(([g,d,u,_,x,M,b],S)=>{const R=m[g],I=Math.tan(ls(1.2,R/2));let T=d;(g===1||g===2)&&(T=Math.sign(d)*Il(lu(d),ls(.3,o*.92*I))),g===3&&(T=d*o*.86);const w=g===3?2:d<0||g===0?Il(0,g-1):d>0?g:-1,F=w<0?n[g-1].clone().add(n[g]).normalize():n[w],z=w<0?r[g-1].clone().add(r[g]).normalize():r[w],$=w<0?ae().crossVectors(z,F).multiplyScalar(this.signs):s[w],nt=e[g].clone().addScaledVector(F,T),Q=w<0?1/Hi(ls(1.05,R/2)):1,rt=l*[.5,.18,.05][S]||0,at=[];for(let it=0;it<8;it++){const gt=it*Pd/4,ut=gt+rt,wt=lo(ut),kt=Hi(ut),Xt=kt>0?_*(w<0?1+.1*(Q-1):1):x*(w<0?1+.82*(Q-1):1),te=1+(w<0?.05*(Q-1):0);at.push(this.vertex(nt.clone().addScaledVector(z,wt*o*u*te*Qa).addScaledVector($,kt*o*Xt*Qa),M*(kt>.1&&w<0?.975:1)*(1-.018*kt),Pt(b-.17*kt+(f?.02:0)),g+(g===3?d*o*.86:d)*1.6-(f?1:g===3?.5:0),Hi(gt),c,R/1.15))}this.strip(p,at),p=at,h.push(at)});const v=this.vertex(e[3].clone().addScaledVector(n[2],o*.86).addScaledVector(s[2],-o*.03),1.02,.86,(f?2:2.5)+o*1.38,0,c);if(!this.fine.length)for(let g=0;g<8;g+=2)this.faces.push([p[g],v,p[(g+2)%8],p[g+1]]);this.nails.push({rows:h.slice(6),creases:[h[2],h[5]]})}edge(t,e){return Math.min(t,e)*4096+Math.max(t,e)}connect(){this.hubs=this.base.map(()=>({edges:[],faces:[]})),this.faces.forEach((e,n)=>{const s=[];e.forEach((r,o)=>{const a=e[(o+1)%4],l=this.edge(r,a);this.hubs[r].faces.push(n);let c=this.edgeIndex.get(l);c===void 0?(c=this.edges.length,this.edges.push({a:r,b:a,l:n,r:-1}),this.hubs[r].edges.push(c),this.hubs[a].edges.push(c),this.edgeIndex.set(l,c)):this.edges[c].r=n,s.push(this.base.length+this.faces.length+c)}),this.links.push(s),e.forEach((r,o)=>this.fine.push([r,s[o],this.base.length+n,s[(o+3)%4]]))});const t=this.base.length+this.faces.length+this.edges.length;this.points=Array.from({length:t},()=>ae()),this.normals=this.points.map(()=>ae()),this.colors=this.points.map(()=>ae())}refine(){const t=this.points,e=this.base,n=e.length,s=n+this.faces.length,r=this.lights,o=this.warmth,a=this.bends,l=!this.along.length;for(let c=0;c<this.faces.length;c++){const[h,f,p,m]=this.faces[c],v=n+c;t[v].copy(e[h].p).add(e[f].p).add(e[p].p).add(e[m].p).multiplyScalar(.25),r[v]=(e[h].c+e[f].c+e[p].c+e[m].c)*.25,o[v]=(e[h].w+e[f].w+e[p].w+e[m].w)*.25,a[v]=(e[h].b+e[f].b+e[p].b+e[m].b)*.25}for(let c=0;c<this.edges.length;c++){const{a:h,b:f,l:p,r:m}=this.edges[c],v=s+c;t[v].copy(e[h].p).add(e[f].p),m>=0?t[v].add(t[n+p]).add(t[n+m]).multiplyScalar(.25):t[v].multiplyScalar(.5),r[v]=(e[h].c+e[f].c)*.5,o[v]=(e[h].w+e[f].w)*.5,a[v]=(e[h].b+e[f].b)*.5}for(let c=0;c<n;c++){const{faces:h,edges:f}=this.hubs[c],p=f.length;if(r[c]=e[c].c,o[c]=e[c].w,a[c]=e[c].b,!p||p!==h.length){t[c].copy(e[c].p);continue}t[c].set(0,0,0);for(const m of h)t[c].add(t[n+m]);for(const m of f){const{a:v,b:g}=this.edges[m];t[c].add(e[c===v?g:v].p)}t[c].multiplyScalar(1/(p*p)).addScaledVector(e[c].p,1-2/p)}if(l)for(const[c,h]of[[this.along,"s"],[this.round,"u"],[this.who,"id"]]){for(let f=0;f<n;f++)c[f]=e[f][h];for(let f=0;f<this.faces.length;f++)c[n+f]=this.faces[f].reduce((p,m)=>p+e[m][h],0)/4;this.edges.forEach(({a:f,b:p},m)=>c[s+m]=(e[f][h]+e[p][h])/2)}}finish(t,e,n,s,r=!0){this.refine();const{points:o,normals:a,colors:l,warmth:c,lights:h,open:f}=this,p=ae(),m=ae(),v=ae(),g=this.base.length,d=g+this.faces.length;for(let u=0;u<o.length;u++)h[u]*=t(o[u]),a[u].set(0,0,0);for(const[u,_,x,M]of this.fine)v.crossVectors(p.subVectors(o[x],o[u]),m.subVectors(o[M],o[_])).normalize().multiplyScalar(-this.signs),a[u].add(v),a[_].add(v),a[x].add(v),a[M].add(v);for(const u of a)u.normalize();for(let u=0;u<g;u++)f[u]=this.hubs[u].edges.length?e(o[u],a[u]):1;this.faces.forEach(([u,_,x,M],b)=>{f[g+b]=(f[u]+f[_]+f[x]+f[M])/4}),this.edges.forEach(({a:u,b:_},x)=>{f[d+x]=(f[u]+f[_])/2});for(let u=0;u<o.length;u++){if(!r){f[u]*=h[u];continue}const _=a[u],x=c[u],M=Pt(.52+.48*_.y),b=Pt(_.dot(Zv)*.82+.18);f[u]*=h[u];const S=(.225+.35*M+.48*b+.236*Pt(_.dot(Kv))**3)*f[u],R=(.102*b**16+.027*M**6)*S;l[u].set((.59+.055*x)*S+R,(.268-.046*x)*S**1.12+R*.88,(.15-.016*x)*S**1.05+R*.84)}s(this);for(const{rows:u}of this.nails)this.nail(u,t,n)}cuff(){const t=(e,n)=>Array.from({length:20},(s,r)=>n[e+r]);return{low:t(60,this.points),high:t(40,this.points),lowN:t(60,this.normals),highN:t(40,this.normals)}}nail(t,e,n){const s=this.points,r=this.normals,o=this.colors,a=this.open,l=(f,p)=>this.base.length+this.faces.length+this.edgeIndex.get(this.edge(f,p));let c=[];const h=wi(s[t[0][0]],s[t[2][0]]);for(let f=0;f<5;f++){const p=t[Math.floor(f/2)],m=t[Math.floor(f/2)+1],v=[],g=f%2?l(p[0],m[0]):p[0];for(let d=-2;d<=2;d++){const u=d<0?7:1,_=lu(d),x=f%2?l(p[u],m[u]):p[u],M=[.5,.8,.9,.86,.58][f]*_/2,b=Vi(r[g],r[x],M).normalize(),S=Vi(s[g],s[x],M);S.addScaledVector(b,.005+(f>2?.008:.002)+.012*M*(1-M)*4),f===0&&S.addScaledVector(h,.026*_*_/4),f===4&&S.addScaledVector(h,.018-.016*_),e(S);const R=Pt(.45+.55*b.y),I=.162+o[g].x/.714,T=(f===4?.27:f===3?.05:0)+.081*R**5*(d===-1?1:.25),w=(f===0?.8:1)*(_===2?.9:1),F=ae(.712+T,.356+T,.264+T).multiplyScalar(I*w);if(v.push({q:S,n:b,f:F,ao:Vi(ae(a[g]),ae(a[x]),M).x,s:f/4,u:d/2}),f&&d>-2){const z=d+2;for(const $ of[c[z-1],c[z],v[z],c[z-1],v[z],v[z-1]])n($.q,$.n,$.f,$.ao,.5,0,$.s,$.u,Rd)}}c=v}}}const cs=[[1.7,.012,.4],[1.6,.075,.72],[1.63,.125,1],[1.86,.142,1.04],[2.06,.118,.86],[2.09,.05,.62],[2.42,.105,1],[2.95,.06,.93],[3.7,.12,1.03],[4.7,.085,.96],[5.9,.15,1.02],[7.6,.14,1]],Yn=18,s_=Math.PI*2,{sin:Gr,cos:r_}=Math,a_=i=>[.5+.105*Math.max(0,i-.6)+.012*Gr(i*2.4),.36+.125*Math.max(0,i-.6)];class fu{constructor(){P(this,"rings",cs.map(()=>Array.from({length:Yn},()=>ae())));P(this,"normals",cs.map(()=>Array.from({length:Yn},()=>ae())));P(this,"tint",ae())}drape(t,e,n,s,r){const o=wi(t.wrist,t.elbow),a=t.x.clone().addScaledVector(o,-t.x.dot(o)).normalize(),l=ae().crossVectors(o,a).multiplyScalar(t.sign),c=[];cs.forEach(([m,v,g],d)=>{const[u,_]=a_(Math.min(m,5.4));c[d]=[];for(let x=0;x<Yn;x++){const M=x*s_/Yn,b=d>4?.03*Gr(3*M+m*2.3)+.017*Gr(5*M-m*3.1):d>1?.008*Gr(4*M+1):0,S=this.rings[d][x].copy(t.wrist).addScaledVector(o,m).addScaledVector(a,Gr(M)*(u+v+b)).addScaledVector(l,r_(M)*(_+v+b));S.y-=d>4?.045:d>1?.018:0,c[d][x]=g*(1+b*3.2)*e(S)}});const h=ae(),f=ae();for(let m=0;m<cs.length;m++)for(let v=0;v<Yn;v++){const g=this.rings,d=g[Math.max(0,m-1)][v],u=g[Math.min(cs.length-1,m+1)][v];h.subVectors(u,d),f.subVectors(g[m][(v+1)%Yn],g[m][(v+Yn-1)%Yn]),this.normals[m][v].crossVectors(h,f).multiplyScalar(-t.sign).normalize()}const p=(m,v)=>{const g=v%Yn,d=this.rings[m][g],u=this.normals[m][g],_=c[m][g]*n(d,u),x=_*(.4+.36*(.5+.5*u.y)+.4*Math.max(0,-.44*u.x+.79*u.y+.38*u.z));r(d,u,this.tint.copy(s).multiplyScalar(x),_,0,0,cs[m][0]-1.6,v/Yn,Lc)};for(let m=1;m<cs.length;m++)for(let v=0;v<Yn;v++)p(m-1,v),p(m-1,v+1),p(m,v),p(m,v),p(m-1,v+1),p(m,v+1)}}function o_(i,t,e,n,s,r,o,a,l){const c=[[0,.003],[.14,.026],[.5,.038],[.86,.026],[1,.003]],h=ae(),f=i.length,p=(m,v)=>{const g=v%f,[d,u]=c[m],_=s+(r-s)*d,x=Vi(e[g],n[g],_).normalize(),M=Vi(i[g],t[g],_).addScaledVector(x,u),b=a(M,x),S=b*(.42+.5*(.5+.5*x.y))*(u<.01?.55:1);l(M,x,h.copy(o).multiplyScalar(S*((v+m)%3?1:1.6)),b,0,0,d,v/f,Cd)};for(let m=1;m<c.length;m++)for(let v=0;v<f;v++)p(m-1,v),p(m-1,v+1),p(m,v),p(m,v),p(m-1,v+1),p(m,v+1)}const wn=(i=0,t=0,e=0)=>new J(i,t,e),cn=(i,t,e)=>{const n=Pt((e-i)/(t-i));return n*n*(3-2*n)},js=12e3;class l_{constructor(){P(this,"pos",new Le(new Float32Array(9*js),3).setUsage(Zn));P(this,"rgb",new Le(new Float32Array(9*js),3).setUsage(Zn));P(this,"paint",new Le(new Float32Array(12*js),4).setUsage(Zn));P(this,"normal",new Le(new Int8Array(12*js),4,!0).setUsage(Zn));P(this,"tone",new Le(new Uint8Array(12*js),4,!0).setUsage(Zn));P(this,"mark",new Le(new Float32Array(9*js),3));P(this,"marked",0);P(this,"geometry",new Be().setAttribute("position",this.pos).setAttribute("color",this.paint).setAttribute("normal",this.normal).setAttribute("tone",this.tone).setAttribute("mark",this.mark));P(this,"mesh",new be(this.geometry,jv()));P(this,"depth",new be(this.geometry,new Kn({colorWrite:!1,side:Qe,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2})));P(this,"contact",wn());P(this,"joints",[]);P(this,"supports",[]);P(this,"pinch",[]);P(this,"shadows",[]);P(this,"baked",!0);P(this,"faded",!0);P(this,"count",0);P(this,"key","");P(this,"revision",0);P(this,"bridgeCount",0);P(this,"grip",wn());P(this,"arena",0);P(this,"striker");P(this,"rival");P(this,"opticsKey","");P(this,"brace",new hu(!1));P(this,"hold",new hu(!0));P(this,"right",new iu(!1));P(this,"left",new iu(!0));P(this,"sleeves",[new fu,new fu]);P(this,"cloth",wn());P(this,"trim",wn());P(this,"seat",-1);P(this,"put",(t,e,n,s,r,o,a,l,c)=>{const h=this.count++,f=h*3,p=h*4,m=this.pos.array,v=this.rgb.array,g=this.paint.array,d=this.normal.array,u=this.tone.array;if(m[f]=t.x,m[f+1]=t.y,m[f+2]=t.z,v[f]=g[p]=n.x,v[f+1]=g[p+1]=n.y,v[f+2]=g[p+2]=n.z,g[p+3]=1,d[p]=e.x*127,d[p+1]=e.y*127,d[p+2]=e.z*127,u[p]=255*Pt(s),u[p+1]=255*Pt(r),u[p+2]=255*Pt(o),h>=this.marked){const _=this.mark.array;_[f]=a,_[f+1]=l,_[f+2]=c}});P(this,"packed",new Int16Array(0));P(this,"spread",t=>{const{points:e,normals:n,colors:s,open:r,warmth:o,bends:a,along:l,round:c,who:h,fine:f}=t,p=e.length;this.packed.length<p*6&&(this.packed=new Int16Array(p*6));const m=this.packed,v=this.pos.array,g=this.paint.array,d=this.normal.array,u=this.tone.array,_=this.mark.array;for(let R=0,I=0;R<p;R++,I+=6){const T=n[R];m[I]=T.x*127,m[I+1]=T.y*127,m[I+2]=T.z*127,m[I+3]=255*Pt(r[R]),m[I+4]=255*Pt(o[R]),m[I+5]=255*Pt(a[R])}const{baked:x}=this,M=this.count+f.length*6>this.marked;let b=this.count*3,S=this.count*4;for(let R=0;R<f.length;R++){const I=f[R];for(let T=0;T<6;T++){const w=I[T<3?T:T===3?0:T-2],F=e[w],z=w*6;if(v[b]=F.x,v[b+1]=F.y,v[b+2]=F.z,d[S]=m[z],d[S+1]=m[z+1],d[S+2]=m[z+2],u[S]=m[z+3],u[S+1]=m[z+4],u[S+2]=m[z+5],x){const $=s[w];g[S]=$.x,g[S+1]=$.y,g[S+2]=$.z}g[S+3]=1,M&&(_[b]=l[w],_[b+1]=c[w],_[b+2]=h[w]),b+=3,S+=4}}this.count+=f.length*6});P(this,"surface",t=>{const e=t.y>.62,n=e?.3:this.floor(t)+8e-4;t.y=Math.max(t.y,n);let s=!!this.striker&&this.clear(t,this.striker);return this.rival&&this.clear(t,this.rival)&&(s=!0),s&&(t.y=Math.max(t.y,this.floor(t)+8e-4)),.724+.276*Pt((t.y-n)*4)});P(this,"blockers",[]);P(this,"ao",(t,e)=>{let n=0;for(let s=0;s<this.blockers.length;s++){const{p:r,r:o}=this.blockers[s],a=r.x-t.x,l=r.y-t.y,c=r.z-t.z,h=a*a+l*l+c*c;if(h>.92)continue;const f=e.x*a+e.y*l+e.z*c;f>0&&(n+=Math.min(.37,o*o*f/(h*Math.sqrt(h))*.68)*(.92-h))}return 1-Math.min(.43,n)});this.mesh.material.forceSinglePass=!0,this.depth.visible=this.depth.frustumCulled=!1,this.depth.renderOrder=2,this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=3,this.geometry.setDrawRange(0,0),this.dress(0)}floor(t){const e=t.x-oe.x,n=t.z-oe.z;return ie(this.arena,t.x,t.z,Math.sqrt(e*e+n*n))}sightline(t,e=!1,n,s=[],r=!1){if(!this.mesh.visible||!n)return;const o=[this.revision,n.x,n.y,n.z,t,+r,+e,...s.flatMap(_=>_.toArray())].join(",");if(this.opticsKey===o)return;this.opticsKey=o;const a=Math.acos(Pt(Math.cos(t),-1,1)),l=[],c=(_,x,M)=>{const b=_.clone().sub(n),S=b.length();b.normalize(),l.push({x:b.x,y:b.y,z:b.z,d:S,size:(S/x)**2,light:M})};r&&c(wn(0,.022,0),.805,.22);for(const _ of s)!this.striker||this.grip.distanceToSquared(_)>1e-4?c(_,.29,.17):a>.23&&c(_,.19,1-.765*cn(.23,.54,a));const h=this.grip.clone().sub(n),f=h.length();h.normalize();const p=cn(.28,.72,a),m=1-.205*cn(.71,1.49,a),v=this.pos.array,g=this.paint.array;let d=!1;const u=this.bridgeCount*3;for(let _=0,x=3;_<this.count*3;_+=3,x+=4){const M=v[_]-n.x,b=v[_+1]-n.y,S=v[_+2]-n.z,R=h.x*M+h.y*b+h.z*S;let I=m*cn(.104+.219*p,.357+.421*p,R/f);if(f>11){const w=v[_]-this.grip.x,F=v[_+1]-this.grip.y,z=v[_+2]-this.grip.z;I*=1-cn(11,14,f)*cn(36,81,w*w+F*F+z*z)}if(a>.8){const w=v[_]-this.grip.x,F=v[_+1]-this.grip.y,z=v[_+2]-this.grip.z;I*=1-cn(.8,1.25,a)*(_<u?cn(11,23,w*w+F*F+z*z):cn(5.2,12.6,w*w+F*F+z*z))}const T=M*M+b*b+S*S;for(let w=0;w<l.length;w++){const F=l[w],z=F.x*M+F.y*b+F.z*S;if(z<=0||z>=F.d)continue;const $=(T-z*z)*F.size;$>z*z*2.9||(I=Math.min(I,F.light+(1-F.light)*cn(.53,2.9,$/(z*z))))}I<.995&&(d=!0),g[x]=I}(d||this.faded||this.baked)&&(this.paint.needsUpdate=!0),this.faded=d,this.depth.visible=d,this.mesh.material.transparent!==d&&(this.mesh.material.transparent=d,this.mesh.material.needsUpdate=!0)}hide(){this.depth.visible=!1,this.mesh.visible&&(this.mesh.visible=!1,this.key="",this.revision++)}dress(t){if(t===this.seat)return;this.seat=t,this.key="";const[e,n]=Co[Math.max(0,t)%Co.length],{cloth:s,trim:r}=this.mesh.material.uniforms;s.value.set(e),r.value.set(n),this.cloth.set(s.value.r,s.value.g,s.value.b),this.trim.set(r.value.r,r.value.g,r.value.b)}garment(t,e,n){const{low:s,high:r,lowN:o,highN:a}=t.cuff();o_(s,r,o,a,.24,.46,this.trim,(l,c)=>this.surface(l)*this.ao(l,c),this.put),n.drape(e,this.surface,this.ao,this.cloth,this.put)}clear(t,e){const n=t.x-e.x,s=t.y-e.y,r=t.z-e.z,o=Lt+.001,a=n*n+s*s+r*r;if(a>=o*o||a<=0)return!1;const l=o/Math.sqrt(a);return t.set(e.x+l*n,e.y+l*s,e.z+l*r),!0}shade(t,e,n){this.shadows.push({at:wn(t.x,this.floor(t)+.01,t.z),r:e,alpha:n})}pose(t,e=!0,n,s){if(t.tick>=mo||!e&&t.tick>we+6){this.hide();return}const{origin:r,s:o}=t;this.arena=t.arena;const a=No(t),l=Math.sin(o.angle),c=Math.cos(o.angle),h=s?.matrixWorld.elements;let f=0;if(a.lift>0){const G=h?(h[12]-a.x)*h[8]+(h[13]-r.y)*h[9]+(h[14]-a.z)*h[10]:7.4;f=Math.round(Pt(a.lift*(h?c*h[10]-l*h[8]:.8)/Math.max(2,G),-.34,.34)*5e3)/5e3}const p=kc(t,t.tick,h?f:void 0),m=[+!!h,f,t.arena,r.x,r.y,r.z,o.angle,o.power,o.side,o.roll,o.loft,t.tick,+e,n?.x,n?.y,n?.z].join(",");if(m===this.key)return;this.key=m,this.revision++,this.count=0,this.shadows=[],this.joints=[],this.supports=[],this.blockers=[],this.grip.set(a.x,a.y,a.z),this.striker=t.tick<=we?this.grip:void 0,this.rival=n?wn(n.x,n.y,n.z):void 0;const v=Pt((t.tick-we)/(mo-we)),g=e?cn(.08,.95,v):0,d=Math.sin(Math.PI*Pt(v*2.45))*o.power,u=wn(c,0,l),_=(G,mt,dt)=>wn(c*G-l*dt,mt,l*G+c*dt),x=this.floor(wn(r.x,0,r.z)),M=wn(r.x,Math.max(x,-.104),r.z),b=(G,mt,dt)=>_(G,mt,dt).add(M),S=a.load,R=Pt(a.lift/1.627),I=_(3.48*g,2.62*g,1.63*g),T=(G,mt,dt)=>{const bt=b(G,0,mt);if(this.rival&&Math.abs(this.rival.y-this.floor(bt))<.56){const pt=bt.clone().sub(this.rival);pt.y=0,pt.length()<Lt+dt+.045&&(pt.lengthSq()<.002&&pt.copy(u),pt.setLength(Lt+dt+.045),bt.x=this.rival.x+pt.x,bt.z=this.rival.z+pt.z)}return bt.y=this.floor(bt)+dt*.692,this.supports.push(bt),this.shade(bt,dt*2.39,.686*(1-g)),this.supports.length<=3&&this.shade(bt,dt*1.132,.83*(1-g)),bt.add(I)},w=(G,mt)=>{this.joints.push(G.j);for(let dt=1;dt<4;dt++)this.blockers.push({p:G.j[dt],r:mt});return G},F=Pt(.67*S+.33*R);this.contact.set(p.x,p.y,p.z);const z=this.contact.clone().add(I).add(_(0,.064*d,-.094*d)),$=1.655-.045*F,nt=Math.hypot(1,f);let Q=-f/nt*$,rt=$/nt;const at=this.floor(wn(r.x,0,r.z))+.435+I.y-z.y;Q<at&&(Q=at,rt=Math.sqrt(Math.max(.4,$*$-Q*Q)));const it=z.clone().add(_(0,Q,rt)),gt=cn(.45,1.45,it.y-I.y-Math.max(x,-.104)),ut=this.right;ut.frame(_(-.24+.04*gt,-.22+.24*gt,-1),_(-.56+.82*gt,1,.02)).hang(0,it),ut.elbow.copy(ut.wrist).add(_(1.75,.55-.25*gt,4.35));const wt=(G,mt,dt,bt)=>{const pt=ut.knuckle(G).sub(I).sub(M);return T(pt.x*c+pt.z*l+mt,-pt.x*l+pt.z*c+dt,bt)},kt=wt(2,.2,-.41-.1*gt,.169),Xt=wt(1,.1,-.545+.02*gt,.178),te=wt(3,.42,-.25-.1*gt,.149),Ht=wt(0,-.4+.06*gt,-.12+.42*gt,.2),E=G=>_(G,.22+.24*gt,-1),C=.66-.3*gt,O=w(ut.finger(2,kt,E(.24),C),.169),k=w(ut.finger(1,Xt,E(.14),C),.178),N=w(ut.finger(3,te,E(.48),C),.149),H=w(ut.thumb(Ht,_(-.75,.8,.05),.55),.2),Y=w(ut.finger(0,z,_(0,1,.08),.35),.172);this.brace.sculpt(ut,[Y,k,O,N],H),this.shade(it.clone().add(_(.5,0,.7)),1.255,.503*(1-g));const y=1-cn(0,.063,o.power),B=cn(0,we*.925,t.tick),X=e?cn(.017,.999,v):0,U=_(-3.69*X,2.71*X,1.13*X),V=Pt(-x-.65*a.lift,0,.62),W=(G,mt,dt)=>_(G-.814*B-.1*y,mt+.53*B+.06*y+V,dt-.171*B).add(U).add(this.grip),q=bu(t),ot=wn(q.x,q.y,q.z),vt=_(-1,.1,.34);vt.addScaledVector(ot,-ot.dot(vt)).normalize();const Mt=.165,L=.143,A=((Lt+Mt)**2+(Lt+kn)**2-(Mt+kn+.033)**2)/(2*(Lt+Mt)*(Lt+kn));vt.multiplyScalar(Math.sqrt(1-A*A)).addScaledVector(ot,A);const j=(G,mt)=>{const dt=this.grip.clone().addScaledVector(vt,G*(Lt+mt));dt.addScaledVector(G>0?_(-.86,.42,.1):_(-.2,1.02,-.3),B),dt.addScaledVector(vt,G*y*.134).add(U),dt.y=Math.max(dt.y,this.floor(dt)+mt*.95);const bt=dt.clone().sub(this.grip);if(B)bt.length()<Lt+mt&&dt.copy(this.grip).add(bt.setLength(Lt+mt));else for(let pt=0;pt<5;pt++){const ft=Math.max(bt.y,this.floor(dt)+mt*.96-this.grip.y),Ut=Math.sqrt(Math.max(0,(Lt+mt+y*.134)**2-ft*ft))/Math.max(1e-5,Math.hypot(bt.x,bt.z));bt.set(bt.x*Ut,ft,bt.z*Ut),dt.copy(this.grip).add(bt)}return dt},st=j(1,Mt),Z=j(-1,L);this.pinch=[st,Z];const K=this.left;K.frame(_(.74,-.38,-.55),_(.3,1,-.1)).hang(0,W(-.71,.565,-.14)),K.elbow.copy(K.wrist).add(_(-3.6,.95,2.75));const _t=(G,mt,dt,bt,pt)=>{const ft=K.knuckle(G).add(_(mt,dt,bt));return ft.y=Math.max(ft.y,this.floor(ft)+pt*1.05),w(K.finger(G,ft,_(.8,1,-.3),.55),pt)},xt=_t(3,.62,-.55,.08,.149),It=_t(2,.82,-.62,.05,.169),Ft=_t(1,.95,-.6,.02,.178),yt=w(K.finger(0,Z,_(.35,1,-.45),.75),.172),Et=w(K.thumb(st,_(-.3,.8,.7),1.25),.2);this.hold.sculpt(K,[yt,Ft,It,xt],Et),this.shade(W(-.9,0,-.4),1.05,(.262-.127*R)*(1-X)),this.striker&&this.blockers.push({p:this.grip,r:Lt*1.15});const Dt=Et.j[2].clone().sub(st),Rt=1/Dt.lengthSq(),Kt=G=>{const mt=G.x-st.x,dt=G.y-st.y,bt=G.z-st.z;if(mt*mt+dt*dt+bt*bt<.46){const pt=Pt((mt*Dt.x+dt*Dt.y+bt*Dt.z)*Rt),ft=mt-Dt.x*pt,Ut=dt-Dt.y*pt,jt=bt-Dt.z*pt,ge=ft*ft+Ut*Ut+jt*jt,ce=.225+.018*pt;if(ge<ce*ce&&ge>0){const xn=ce/Math.sqrt(ge)-1;G.x+=ft*xn,G.y+=Ut*xn,G.z+=jt*xn}}return this.surface(G)};if(this.brace.finish(Kt,this.ao,this.put,this.spread,this.baked),this.garment(this.brace,ut,this.sleeves[0]),this.bridgeCount=this.count,this.hold.finish(this.surface,this.ao,this.put,this.spread,this.baked),this.garment(this.hold,K,this.sleeves[1]),this.count!==this.marked&&(this.marked=this.count,this.mark.needsUpdate=!0),this.count>this.pos.count)throw Error("Grip geometry budget exceeded");this.geometry.setDrawRange(0,this.count),this.pos.needsUpdate=this.normal.needsUpdate=this.tone.needsUpdate=!0,this.baked&&(this.paint.needsUpdate=!0),this.mesh.visible=!0}}const Ke=(i=0,t=0,e=0)=>new J(i,t,e),uu=Ke(0,1,0),du=new dn().setFromAxisAngle(Ke(1,0,0),-Math.PI/2),c_=new dn().setFromEuler(new Qn(-Math.PI/2,-Math.atan2(3,8),0,"YXZ"));function h_(i,t,e,n){const s=t/e>1.03,r=i.current,o=i.world.balls[i.targetIndex],a=Math.hypot(r.x-i.target.x,r.z-i.target.z),l=Pt(1-a/3.25),c=!i.challenge&&i.hunting,h=i.hunting?Pt((1.55-a)*1.6):0,f=c&&o.live&&o.y<.15,p=c||f?Math.max(0,a-3)*(f?.32:r.y<.15?.24:.07):0,m=s?.31:Pt((1.19-t/e)*3.28,.65,2.6),v=5.99-l*.29-h*.43+p+m*.72,g=Math.max(4.83+l*.56+h*.42+m*.83,f?o.y+.59*(v+a):0),d=Math.atan2(g-r.y,v);let u=d+(s?.018:.011)-(n?.028:0)+l*.058+h*.083,_=(s?48:52)+(n?3:0);if(c||i.tossing||i.qualifying){const x=v+a*Math.cos(i.view-i.bearing),M=g-(c||f?o.y:.02),b=Math.atan2(M,x)-Math.asin(Lt/Math.hypot(M,x)),S=d+Math.asin(Lt/Math.hypot(g-r.y,v)),R=1-2*Pt((e<=520?116:e<=680?144:155)/e,.16,.375),I=1-2*Pt((e<=520?65:92)/e,.1,.21);let T=Math.tan(_*Math.PI/360);for(;b+Math.atan(T*R)<S-Math.atan(T*I)&&_<72;)_+=1,T=Math.tan(_*Math.PI/360);u=Pt(u,S-Math.atan(T*I),b+Math.atan(T*R))}return{back:v,h:g,pitch:u,fov:_}}class f_{constructor(t,e=0,n=0){P(this,"scene",new sf);P(this,"tracks",new Uv);P(this,"fringe",[new Si(Ke(1,0,0),100),new Si(Ke(0,0,1),100)]);P(this,"camera",new Fn(45,1,.04,96));P(this,"engine");P(this,"cpu");P(this,"balls",Array.from({length:6},(t,e)=>wv(e%2)));P(this,"designs",[0,3]);P(this,"lenses",[]);P(this,"painted",-1);P(this,"drawn");P(this,"hand",new l_);P(this,"selected",-1);P(this,"marked",-1);P(this,"shade",Ev());P(this,"auras",this.balls.map(()=>new Up(new td({map:this.shade,transparent:!0,opacity:.6,depthWrite:!1,blending:_o}))));P(this,"fingerShadows",Array.from({length:10},()=>this.shadow(4792362,.31)));P(this,"shadows",this.balls.map(()=>this.shadow(4396326,.66)));P(this,"blurs",this.balls.map(()=>this.shadow(4530214,.39)));P(this,"pool",Yv());P(this,"pools",this.balls.map(()=>{const t=new be(new ur(1,1),new Kn({map:this.pool,transparent:!0,depthWrite:!1,blending:_o}));return t.renderOrder=1,t}));P(this,"circles",this.balls.map((t,e)=>this.ring(Cc[e%2],.28,.311)));P(this,"posts",[Kf(),Kf()]);P(this,"path",new kp(new zo(.041,8,6),new Kn({color:16774350,depthTest:!1,transparent:!0,depthWrite:!1}),224));P(this,"cursor",this.ring("#fff4ce",.21,.245));P(this,"point",Ke());P(this,"face",Ke());P(this,"focus",Ke());P(this,"direction",0);P(this,"dust",new kv);P(this,"last",this.balls.map(()=>Ke()));P(this,"flash",this.ring("#ffffd6",.29,.329));P(this,"flashAge",0);P(this,"prevPhase","");P(this,"lastTurn",0);P(this,"ratio",1);P(this,"width",0);P(this,"h",0);P(this,"time",0);P(this,"arena",-1);P(this,"skin",0);P(this,"canvas");P(this,"env");P(this,"tour",!1);P(this,"motion");P(this,"motionEnabled",!0);P(this,"frozen",!1);P(this,"sun");P(this,"sunlight");P(this,"cast",-1);P(this,"slope",new dn);this.canvas=t;const s=t.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"});s&&(this.engine=new R3({canvas:t,context:s,alpha:!1,antialias:!0})),this.engine&&(this.engine.localClippingEnabled=!0,this.engine.shadowMap.enabled=!0,this.engine.shadowMap.type=Gc,this.engine.shadowMap.autoUpdate=!1),this.hand.mesh.castShadow=this.hand.mesh.receiveShadow=!0,this.hand.baked=!this.engine,this.engine?.setPixelRatio(Math.min(devicePixelRatio||1,1.65)),this.setArena(e),this.setStrikers(n,3),this.path.frustumCulled=!1,this.path.count=0,this.path.renderOrder=4,this.cursor.visible=!1,this.cursor.renderOrder=5,this.scene.add(this.tracks.mesh,this.hand.depth,this.hand.mesh,...this.fingerShadows,...this.balls,...this.auras,...this.shadows,...this.blurs,...this.posts,...this.circles,this.path,this.cursor,this.flash,this.dust.mesh),this.engine&&this.scene.add(...this.pools),this.resize(),this.prewarm()}prewarm(){const t=this.hand.mesh.material;for(const e of[!1,!0])t.transparent=e,t.needsUpdate=!0,this.engine?.compile(this.scene,this.camera)}setArena(t){if(t===this.arena)return;if(this.env){for(const r of this.env.children)r instanceof be&&(r.material.map?.dispose(),r.material.dispose(),r.geometry.dispose());this.sun?.dispose(),this.sunlight?.dispose(),this.scene.background instanceof Ye&&this.scene.background.dispose(),this.scene.remove(this.env),this.cpu=void 0}this.env=new sf,this.motion=Av(this.env,t),this.motion.enabled=this.motionEnabled,this.arena=t,this.tracks.clear(t),this.dust.clear(),this.scene.add(this.env);const[e,n,s]=this.env.children.filter(r=>r instanceof be);if(this.engine){e.receiveShadow=!0,this.sunlight=new qv(t,e,this.hand.mesh.material);const r=this.sun=this.env.children.find(l=>l instanceof ad),{shadow:o}=r,a=o.camera;r.castShadow=!0,o.mapSize.setScalar(1536),a.left=a.bottom=-7.2,a.right=a.top=7.2,a.near=1,a.far=27,o.bias=-.0015,o.normalBias=.02,o.radius=3,o.intensity=.8,this.cast=-1}if(this.engine)for(const r of[n,s])r.material.clippingPlanes=this.fringe;for(const r of[...this.fingerShadows,...this.shadows,...this.blurs])r.material.color.set(Ri[t].ink).multiplyScalar(.42);this.scene.background=this.env.background,this.scene.fog=this.env.fog,this.canvas.setAttribute("aria-label",Ze[t].name+" court in "+(this.engine?"WebGL 2":"Canvas mode")),this.engine||(this.cpu=new Cv(this.canvas,this.env,t)),this.resize()}setStrikers(t,e,...n){for(const[s,r]of[t,e,...n].entries()){if(this.lenses[s]&&this.designs[s]===r)continue;this.designs[s]=r;const o=se[r],a=B3(r,384,!1);this.lenses[s]?.dispose();const l=new da(a);l.colorSpace=rn,r>=20&&(l.minFilter=An,l.generateMipmaps=!1),this.lenses[s]=l;const c=this.balls[s].material.uniforms;c.painted.value=1,c.lens.value=l,c.tint.value.set(o.shell),c.vein.value.set(o.core),this.auras[s].material.color.set(o.core),this.pools[s].material.color.set(o.core).lerp(new Yt(o.shell),.3).lerp(new Yt("#fff0c8"),.14)}}shadow(t,e){const n=new be(new ur(1,1),new Kn({map:this.shade,color:t,opacity:e,transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n}ring(t,e,n){const s=new be(new ih(e,n,54),new Kn({color:t,transparent:!0,depthWrite:!1,side:Qe}));return s.rotation.x=-Math.PI/2,s}lay(t,e){if(vn(t,e)<1.45)return this.slope.identity();const n=this.arena,s=.16;return this.slope.setFromUnitVectors(uu,Ke(ie(n,t-s,e)-ie(n,t+s,e),2*s,ie(n,t,e-s)-ie(n,t,e+s)).normalize())}resize(){this.width=innerWidth,this.h=innerHeight,this.ratio=this.width/this.h,this.camera.aspect=this.ratio,this.cpu?.resize(this.width,this.h),this.engine?.setSize(this.width,this.h,!1),this.camera.updateProjectionMatrix()}plot(t,e=!1,n=!1){if(this.cpu&&(this.cpu.path=t,this.cpu.good=e,this.cpu.short=n),this.path.count=Math.min(t.length,224),this.cursor.visible=!n&&!!t.length,!t.length)return;const s=new Ee;for(let o=0;o<this.path.count;o++){const a=t[o],l=n?1.22-.8*o/this.path.count:1.08;this.path.setMatrixAt(o,s.makeScale(l,l,l).setPosition(a.x,a.y-.068,a.z))}this.path.instanceMatrix.needsUpdate=!0;const r=t[t.length-1];this.cursor.position.set(r.x,ie(this.arena??0,r.x,r.z)+.035,r.z),this.path.material.color.set(e?10092473:16773573),this.cursor.material.color.copy(this.path.material.color)}kick(t,e){this.burst({kind:"wall",at:e,force:1.3+t*2.2},!0)}burst(t,e=!1){if(!this.motionEnabled||this.frozen)return;const n=t.kind==="glass";!e&&(n||t.force>2.6)&&(this.flashAge=.214,this.flash.position.set(t.at.x,ie(this.arena,t.at.x,t.at.z)+.045,t.at.z),this.flash.material.color.set(n?"#fffde8":"#ffd78d")),this.dust.spawn(t,this.arena,e)}screen(t,e){const n=Ke(t.x,e,t.z).project(this.camera);return{x:(n.x+1)*this.width/2,y:(1-n.y)*this.h/2,visible:n.z<1&&n.z>0}}draw(t,e,n){this.time+=e,this.tracks.update(this.frozen?0:e,!!this.engine);const s=this.ratio>1.03,r=!t,o=t?.phase==="rolling"&&(t.flick?.tick??we+1)>we||t?.phase==="knockout"||t?.phase==="report"||t?.phase==="pass"||t?.phase==="end",a=t&&this.lastTurn!==t.turn,l=this.camera;let c=44,h=1;if(n){const d=n.world.balls[n.active],u=n.world.balls[n.target],_=n.view-.48,x=u.live?Math.min(32,Math.hypot(u.x-d.x,u.z-d.z)):0,M=3.12+x*(s?.87:1.17),b=3.36+x*.48,S=.32+.16*Pt((x-5)/6);this.face.set(d.x+(u.live?S:0)*(u.x-d.x),.11,d.z+(u.live?S:0)*(u.z-d.z)),this.point.copy(this.face).add(Ke(-Math.sin(_)*b,M,Math.cos(_)*b)),c=s?45:52}else if(!t&&this.tour)this.lastTurn=0,this.point.set(s?1.01:.22,s?3.3:3.15,s?6.15:7.01),this.point.multiplyScalar(Ae),this.face.set(0,.36,-5.92*Ae),c=s?52:62;else if(t){const d=t.current;(a||!o)&&(this.direction=t.view);const u=Math.sin(this.direction),_=-Math.cos(this.direction);if(this.lastTurn=t.turn,o){const x=t.world.balls[t.targetIndex],M=t.resetting&&t.claim?t.line(t.next):t.hunting&&x.live?x:oe,b=Math.hypot(d.x-M.x,d.z-M.z),S=Math.abs((M.x-d.x)*_-(M.z-d.z)*u);let R=Math.max(b*1.17+3.7,S/this.ratio*1.22+2.15),I=d.x*.51+M.x*.49,T=d.z*.51+M.z*.49;if(!t.challenge&&t.turn<=t.sets.length&&t.phase==="report"){let z=oe.z*u-oe.x*_,$=z,nt=oe.z*_+oe.x*u,Q=nt;for(const it of t.world.balls)if(it.live){const gt=it.z*u-it.x*_,ut=it.z*_+it.x*u;z=Math.min(z,gt),$=Math.max($,gt),nt=Math.max(nt,ut),Q=Math.min(Q,ut)}const rt=(z+$)*.5,at=(nt+Q)*.5;I=at*u-rt*_,T=at*_+rt*u,R=Math.max(12,(nt-Q)*1.19+4,($-z+2.3)/this.ratio*1.1)}const w=Pt(R,t.phase==="knockout"?5.65:7.95,55);this.point.set(I-u*4.28,w,T-_*4.28),this.face.set(I,0,T),c=s?53:57;const F=t.phase==="rolling"?Pt(t.ticks/32):1;h=1-Math.exp(-e*(1.6+3.8*F*F*(3-2*F)))}else{const x=h_(t,this.width,this.h,this.arena),{back:M,h:b,pitch:S}=x,R=!s&&t.tossing?Pt(-.23*d.x,-.62,.62):0;this.point.set(d.x-u*M+R,b,d.z-_*M),this.face.copy(this.point).add(Ke(u*4,-Math.tan(S)*4,_*4)),c=x.fov,this.prevPhase&&this.prevPhase!=="home"&&(h=1-Math.exp(-e*8.1))}}else{this.lastTurn=0;const d=s?-.88:-.35,u=s?1.87:2.04,_=this.arena?s?.231:.369:s?.27:.44,x=s?5.05:5.92;this.point.set(d+(this.cpu?0:Math.sin(this.motion.clock*.2)*.067),u,x),this.face.copy(this.point).add(Ke(0,-Math.tan(_)*4,-4)),c=s?44:53}this.motionEnabled||(h=1),this.prevPhase=t?.phase||"home",l.position.lerp(this.point,h),this.focus.lerp(this.face,h),l.fov+=(c-l.fov)*h,l.lookAt(this.focus),l.updateProjectionMatrix(),l.updateMatrixWorld();const f=n??t,p=f?.world.balls[t instanceof Gn?t.nearest(t.active):1-(f?.active??0)],m=n?n.flick:t?.phase==="aim"?Uo(t.current,this.drawn??{angle:t.view,power:0,side:0,roll:0,loft:0},p?.live?p:void 0,this.arena):t?.phase==="rolling"||t?.phase==="knockout"?t.flick:void 0;m?(this.hand.dress(n?.active??t?.striker??0),this.hand.pose(m,this.motionEnabled,p?.live?p:void 0,l)):this.hand.hide();for(const[d,u]of this.fingerShadows.entries()){const _=this.hand.shadows[d];u.visible=this.hand.mesh.visible&&!!_,u.visible&&(u.position.copy(_.at),u.quaternion.copy(this.lay(_.at.x,_.at.z)).multiply(du),u.material.opacity=_.alpha*this.hand.mesh.material.opacity*(this.sun?_.r<.6?.62:.3:1),u.scale.set(_.r*2.9,_.r*2.3,1))}this.selected=n?.active??t?.striker??-1,this.marked=n?.target??(t?.hunting?t.targetIndex:-1),this.motion.enabled=this.motionEnabled,ph.value=this.motion.clock,this.motion.advance(this.frozen?0:e,!!this.cpu,l.position.z);const v=Math.floor(this.motion.clock*12);for(const[d,u]of this.balls.entries()){const _=(n??t)?.world.balls[d],x=this.shadows[d],M=this.blurs[d],b=this.circles[d],S=!!(r?!this.tour&&d<2:_?.live),R=this.auras[d],I=this.designs[d],T=this.pools[d];if(u.visible=x.visible=M.visible=T.visible=S,R.visible=S&&I>=20,b.visible=S&&!n&&!r,!S)continue;if(v!==this.painted&&I>=20){const ut=this.lenses[d];Vo(ut.image,I,v/12,0,!1),ut.needsUpdate=!0}const w=r?s?(d?.435:.588)*(this.h<=570?.91:1):(d?.314:.401)*(this.h<=700?.91:1):Lt,F=w/Lt;if(_){u.position.set(_.x,_.y,_.z);const ut=m&&this.selected===d&&m.tick<we?No(m):null;if(ut&&u.position.set(ut.x,ut.y,ut.z),u.castShadow=!!ut&&ut.lift>.03,!n&&t?.resetting&&t.claim?.from===d&&t.phase==="report"){const kt=t.line(d),Xt=this.motionEnabled?Pt((1.78-t.time)/1.17):1;u.position.lerp(Ke(kt.x,kt.y,kt.z),Xt*Xt*(3-2*Xt)),u.position.y+=Math.sin(Math.PI*Xt)*1.24}const wt=Ke().subVectors(u.position,this.last[d]);if(n)u.quaternion.copy(n.pose[d]);else if((!m||d!==this.selected||m.tick>we)&&wt.lengthSq()<.24&&wt.lengthSq()>1e-7){const kt=Ke().crossVectors(uu,wt).normalize();u.rotateOnWorldAxis(kt,wt.length()/Lt)}!n&&!_.out&&this.motionEnabled&&!_.vy&&Ci(_)>2.15&&_.y<ie(this.arena??0,_.x,_.z)+Lt+.04&&!this.frozen&&this.dust.spawn({kind:"drop",at:_,force:.51},this.arena,!1,!0)}else{if(s){const ut=Math.min(this.ratio,2.8);u.position.set((d?.145:.58)*ut*(d?1:1.18)-.88,w,(d?1.27:2.16)-(this.h<=570?.23:0))}else u.position.set(d?-.51:.035,w,(d?1.46:2.13)-(this.h<=700?.29:0));u.position.y+=ie(this.arena,u.position.x,u.position.z),u.rotation.set(d?.155:-.13,(d?.12:-.63)+Math.cos(this.motion.clock*.26)*.17,d?-.94:.34)}u.material.uniforms.tilt.value=u.rotation.z+.36*u.rotation.y,R.position.copy(u.position),R.scale.setScalar(w*(r?3.38:2.96)),R.material.opacity=(r?.71:.42)+.09*Math.sin(this.motion.clock*2),u.scale.setScalar(F),this.last[d].copy(u.position);const{x:z,z:$}=u.position,nt=ie(this.arena,z,$),Q=this.lay(z,$);x.quaternion.copy(Q).multiply(du),M.quaternion.copy(x.quaternion),b.quaternion.copy(x.quaternion),T.quaternion.copy(Q).multiply(c_),x.position.set(z,nt+.014,$),M.position.set(z+w*.63,ie(this.arena,z+w*.63,$+w*.31)+.012,$+w*.31),x.scale.set(w*2.65,w*2.23,1),M.scale.set(w*4.45,w*2.75,1),x.material.opacity=.76*Pt(1-(u.position.y-w-nt)*1.23,.23,1);const rt=u.position.y-nt,at=m&&d===this.selected?.45+.55*Pt((m.tick-we)/14):1;T.position.set(z+rt*.78,ie(this.arena,z+rt*.78,$+rt*.29)+.019,$+rt*.29),T.scale.set(w*3.1,w*2.2,1),T.material.opacity=(r?.62:.72)*Pt(1-(rt-w)*1.9)*Pt((vn(z,$)-.75)*2.2)*at,m&&d===this.selected&&m.tick<=we?b.position.set(m.origin.x,ie(this.arena??0,m.origin.x,m.origin.z)+.029,m.origin.z):b.position.set(z,nt+.029,$);const it=-Ke(z,nt,$).applyMatrix4(l.matrixWorldInverse).z,gt=Pt((d===this.marked?17:13)*it/(.3*this.h*l.projectionMatrix.elements[5]),1,3.5);b.scale.setScalar(Math.max(gt,d===this.selected?1.23+Math.sin(this.motion.clock*4)*.041:d===this.marked?1.18:1.04)),b.material.opacity=o?.95:.86,b.material.color.set(t instanceof Gn?Rc[d]:d===this.selected?"#ffdf5d":Cc[d%2])}m&&this.hand.sightline(m.s.angle-(n?.view??t.view),!!n,l.position,this.balls.filter(d=>d.visible).map(d=>d.position),!!(t?.tossing||t?.qualifying)&&!n),this.painted=v,this.posts.forEach((d,u)=>{const _=(n??t)?.world.posts[u];d.visible=!!_,_&&(d.position.set(_.x,.29+ie(this.arena,_.x,_.z),_.z),d.scale.set(_.r,1,_.r))}),(!this.motionEnabled||!t||n)&&((this.flashAge>0||this.dust.mesh.visible)&&this.dust.clear(),this.flashAge=0);const g=this.frozen?0:e;if(this.flashAge-=g,this.flash.visible=this.flashAge>0,this.flash.material.opacity=.62*Pt(this.flashAge/.214),this.flash.scale.setScalar(.84+(.214-this.flashAge)*6.6),this.dust.update(g,this.arena,l,!!this.engine),this.engine)for(const[d,u]of["x","z"].entries()){const _=l.position[u],x=this.fringe[d];x.normal[u]=_>0?-1:1,x.constant=Math.abs(_)>ii+.07?ii:100}if(this.engine&&this.sun){if(m){const{x:d,y:u,z:_}=m.origin;this.sun.target.position.set(d,u,_),this.sun.target.updateMatrixWorld(),this.sun.position.set(d,u,_).addScaledVector(Ro,13)}this.cast!==this.hand.revision&&(this.cast=this.hand.revision,this.engine.shadowMap.needsUpdate=!0)}this.engine?.render(this.scene,l),this.cpu?.render(this,!!n||!!o&&t?.phase!=="end"||l.position.distanceTo(this.point)>.01)}}const u_={press:.056,flick:.125,glass:.236,bank:.161,land:.146,pebble:.11,sink:.397,claim:.324,win:.754},us=24e3;function d_(){let i=1317;return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/2147483648-1)}function p_(i,t=!1){const e=d_();if(i==="grit"||i==="sand"||i==="loam"||i==="stone"){const o=new Float32Array(Math.round(us*1.37)),[a,l,c,h,f]={sand:[.167,.83,.22,.43,.87],loam:[.028,.93,.19,.32,.29],stone:[.009,.946,.105,.91,.74],grit:[.043,.883,.145,.6,.58]}[i];let p=0,m=0;for(let v=0;v<o.length;v++){p=Math.abs(e())>1-a?Math.abs(e()):p*l,m+=(e()-m)*f;const g=.89+.079*Math.sin(v*6*Math.PI/o.length)+.03*Math.sin(v*38*Math.PI/o.length);o[v]=m*(c+h*p)*g*Math.min(1,v/70,(o.length-1-v)/70)}return o}const n=new Float32Array(Math.round(us*u_[i]));function s(o,a,l,c,h=0,f=0){let p=0,m=0;const v=Math.round(us*o);for(let g=v;g<Math.min(n.length,v+us*c*7);g++){const d=(g-v)/us,u=Math.exp(-d/c),_=1+h*(1-Math.exp(-4*d/c));m+=2*Math.PI*a*_/us,p+=f*(e()-p),n[g]+=l*Math.min(1,d*1700)*u*(f?p:Math.sin(m))}}const r=(o,a,l,c=!1)=>{s(o,1479*a,.45*l,.031,.004),s(o,2840*a,.21*l,.019,-.005),s(o,521*a,.32*l,.009,-.14),s(o,0,.46*l,.003,0,.77),s(o+.0011,1812*a,(c?.38:.23)*l,c?.037:.017,-.004),s(o+.0015,3755*a,(c?.16:.062)*l,.014,.003),c&&s(o+.002,4698*a,.087*l,.007)};switch(i){case"press":s(0,418,.49,.008,-.33),s(0,0,.51,.006,0,.31);break;case"flick":s(0,0,.6,.008,0,.65),s(.001,524,.59,.008,-.54),s(.003,187,.51,.022,-.4),s(.005,0,.49,.021,0,.3),s(.002,1740,.18,.009,-.038),s(.001,2925,.074,.004);break;case"glass":r(0,t?1:.91,t?1.03:.89,t);break;case"bank":s(0,0,.78,.006,0,.75),s(0,662,.42,.009,-.052),s(.001,328,.55,.023,-.14),s(.002,1327,.145,.012,-.017),s(.008,0,.67,.027,0,.32),s(.014,176,.28,.021,-.16);break;case"land":s(0,0,.91,.027,0,.26),s(.001,264,.51,.022,-.57),s(.016,0,.4,.022,0,.47);break;case"pebble":s(0,0,.55,.007,0,.75),s(0,1210,.42,.009,-.09),s(.011,621,.34,.017,-.1);break;case"sink":s(0,0,.67,.045,0,.24),s(.004,496,.34,.041,-.69),s(.045,0,.46,.036,0,.135),s(.057,260,.48,.042,-.52),s(.063,144,.42,.051,-.14),s(.121,327,.25,.031,-.22),s(.136,0,.44,.04,0,.11);break;case"claim":r(0,.77,.62),s(.013,244,.37,.031,-.34),r(.092,1.12,.45),s(.111,2196,.11,.045),s(.118,0,.28,.039,0,.21);break;case"win":s(0,0,.5,.097,0,.18),s(.017,212,.46,.067,-.52);for(const[o,a,l]of[[.033,.91,.71],[.092,1.13,.46],[.129,.86,.38],[.223,1.18,.46],[.315,1.06,.24],[.43,.79,.19]])r(o,a,l);s(.21,0,.38,.088,0,.16),s(.218,2359,.08,.068);break}for(let o=0;o<n.length;o++)n[o]=Math.tanh(n[o])*Math.min(1,(n.length-1-o)/100);return n}const m_=[[765,.12,1],[1240,.104,.84],[1410,.119,.76],[590,.114,.7],[725,.107,1.1],[1060,.17,1.18]],g_=["grit","sand","sand","loam","loam","stone"];function v_(i,t){let e=0,n=0,s=0;for(const h of i){if(!h.live||h.out||Math.abs(h.vy)>.03||h.y>ie(t,h.x,h.z)+Lt+.009)continue;const f=Ci(h);f>e&&(e=f,n=h.x,s=h.z)}const[r,o,a]=m_[t],l=t===1?Es(n,s):t===3?pr(n,s)*.75:0,c=Pt((e-.16)/8);return{texture:g_[t],gain:o*c*(1-.45*l),hz:r*(.53+.76*c)*(1-.54*l),pitch:a*(.72+.55*c)}}const __={press:.07,flick:.075,land:.095,bank:.066,pebble:.1,glass:.053,sink:.19,claim:.16,win:.68};function x_(i){const t=Math.abs(i);return t<=.66?i:Math.sign(i)*(.66+.24*Math.tanh((t-.66)/.24))}class M_{constructor(t=""){P(this,"ctx");P(this,"musicUrl");P(this,"score");P(this,"volume");P(this,"grit");P(this,"filter");P(this,"bed");P(this,"texture");P(this,"cache",new Map);P(this,"live",new Map);P(this,"after",new Map);P(this,"mixAt",0);P(this,"muted",!1);P(this,"hidden",!1);P(this,"music",ho);P(this,"sfx",fo);this.musicUrl=t}buffer(t,e=!1){const n=e?"hardGlass":t;let s=this.cache.get(n);if(!s){const r=p_(t,e);s=this.ctx.createBuffer(1,r.length,us),s.getChannelData(0).set(r),this.cache.set(n,s)}return s}setLevels(t,e){this.music=uo(t,ho),this.sfx=uo(e,fo),this.mix(),this.sfx||this.hush()}mix(){if(!this.ctx||!this.volume)return;const t=this.muted||this.hidden;this.volume.gain.setTargetAtTime(t?0:Ph(this.sfx),this.ctx.currentTime,.008),this.score?.set(t?0:Ch(this.music))}unlock(){if(!(this.muted||this.hidden||!(this.sfx||this.music)))try{if(!this.ctx||this.ctx.state==="closed"){const e=globalThis.AudioContext??globalThis.webkitAudioContext;if(!e)return;const n=new e({latencyHint:"interactive"});let s=n.destination;if(n.createWaveShaper){const r=n.createWaveShaper();r.curve=Float32Array.from({length:4097},(o,a)=>x_(a/2048-1)),r.connect(s),s=r}this.volume=n.createGain(),this.volume.gain.value=Ph(this.sfx),this.volume.connect(s),this.filter=n.createBiquadFilter(),this.filter.type="bandpass",this.filter.frequency.value=680,this.filter.Q.value=.73,this.grit=n.createGain(),this.grit.gain.value=0,this.filter.connect(this.grit),this.grit.connect(this.volume),this.cache.clear(),this.live.clear(),this.after.clear(),this.bed=void 0,this.mixAt=0,this.musicUrl&&(this.score=new jd(n,s,this.musicUrl)),this.ctx=n,n.onstatechange=()=>{this.ctx===n&&n.state==="running"&&this.mix()},this.mix()}const t=this.ctx;t.state!=="running"?t.resume().then(()=>this.mix()).catch(()=>{}):this.score?.set(Ch(this.music))}catch{}}stopBed(t){this.bed&&(this.grit.gain.setTargetAtTime(0,t,.012),this.bed.stop(t+.07),this.bed=void 0)}hush(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const[e,n]of this.live)n.gain.setTargetAtTime(0,t,.005),e.stop(t+.035);this.live.clear(),this.after.clear(),this.stopBed(t),this.mixAt=0}quiet(t=this.hidden){this.hidden=t,this.hush(),this.mix()}toggle(){this.muted=!this.muted,this.quiet()}roll(t,e=0){if(!this.grit||!this.filter||!this.ctx||this.ctx.state!=="running"||this.muted||this.hidden||!this.sfx)return;const n=this.ctx.currentTime;if(t&&n<this.mixAt)return;this.mixAt=n+.032;const s=t&&v_(t,e);if(!s?.gain){this.stopBed(n);return}if(this.bed&&this.texture!==s.texture&&this.stopBed(n),!this.bed){const r=this.bed=this.ctx.createBufferSource();r.buffer=this.buffer(s.texture),r.loop=!0,this.texture=s.texture,r.connect(this.filter),r.onended=()=>r.disconnect(),r.start()}this.grit.gain.setTargetAtTime(s.gain,n,.032),this.filter.frequency.setTargetAtTime(s.hz,n,.035),this.bed.playbackRate.setTargetAtTime(s.pitch,n,.035)}play(t,e=1,n=1,s=0,r=!1){const o=this.ctx;if(!o||o.state!=="running"||!this.volume||this.muted||this.hidden||!this.sfx||e<=0)return;const a=o.currentTime+s;if(a<(this.after.get(t)??-1)||this.live.size>=9)return;this.after.set(t,a+__[t]);const l=o.createBufferSource(),c=o.createGain();l.buffer=this.buffer(t,t==="glass"&&r),l.playbackRate.value=n,c.gain.value=Pt(e),l.connect(c),c.connect(this.volume),this.live.set(l,c),l.onended=()=>{this.live.delete(l),l.disconnect(),c.disconnect()},l.start(a)}impact(t,e){const n=Pt((t.force-.09)/7);if(n)if(t.kind==="glass")this.play("glass",.19+.64*Math.sqrt(n),.937+.106*n,0,t.force>=3.4);else if(t.kind==="wall")this.play("bank",.16+.53*Math.sqrt(n),.89+.15*n);else{const s=e===1||e===2||e===3;this.play("land",(.17+.5*n)*(s?.78:1),s?.83:1.09)}}}const bs=-2;function y_(i,t,e,n,s,r){if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t)||i.active&&i.pointer!==bs)return!1;i.active||i.begin(bs,e*.5,n*.42);const o=Math.hypot(i.dx,i.dy),a=(o?Math.atan2(-i.dx,i.dy):0)+(+(t==="ArrowRight")-+(t==="ArrowLeft"))*(r?.25:1)*Math.PI/180,l=Pt((o?o/s:.48)+(+(t==="ArrowUp")-+(t==="ArrowDown"))*(r?.005:.02),.08,1);return i.move(bs,i.x-Math.sin(a)*l*s,i.y+Math.cos(a)*l*s),!0}function Ld(i,t){return Math.min(258,Math.max(104,Math.min(i,t)*.36))}class b_{constructor(){P(this,"pointer",-1);P(this,"x",0);P(this,"y",0);P(this,"dx",0);P(this,"dy",0)}get active(){return this.pointer!==-1}begin(t,e,n){return this.active?!1:(this.pointer=t,this.x=e,this.y=n,this.dx=this.dy=0,!0)}move(t,e,n){return this.pointer!==t?!1:(this.dx=e-this.x,this.dy=n-this.y,!0)}shot(t,e,n,s,r){const o=Math.hypot(this.dx,this.dy);return{angle:t+Math.atan2(-this.dx,this.dy),power:o<7?0:Pt(o/e),side:n,roll:s,loft:r}}cancel(t=this.pointer){return this.pointer!==t?!1:(this.pointer=-1,this.dx=this.dy=0,!0)}}function Id(i,t){const e=Math.hypot(i,t),n=e<.13?0:1/Math.max(1,e);return{side:i*n,roll:t*n}}function S_(i,t){return t?i.slice(1,18):i.slice(1)}function w_(i,t){return i==="local"?"off":["daily","lesson","trial"].includes(i)||t===0?"full":t===1?"short":"off"}function E_(i,t,e=0){return[.49,.7,.91,1.12,1.33].map(n=>{const s=i.x+n*Math.sin(t.angle),r=i.z-n*Math.cos(t.angle);return{...i,x:s,z:r,y:ie(e,s,r)+Lt}})}function T_(i,t,e){const n=w_(i.mode,i.opponent?.level??t),s=e.power>=.04&&i.phase==="aim"&&!i.ai,r=s&&n==="full"?Ru(i.world,i.striker,e):void 0,o=!!r&&!i.tossing&&e.power>.04&&(i.hunting?r.targets.length>0&&(!i.challenge||r.beforeHit):r.pot&&i.spinReady(e.side)),a=s?i.tossing?"Toss power":r?i.spinReady(e.side)?o?i.hunting?"Strike":"Pot":r.entered&&!i.hunting?"Rim out":r.banked?"Bank":"Power":"Add spin":"Power":"Drag to aim",l=s?r?S_(r.path,i.tossing):n==="short"?E_(i.current,e,i.world.arena):[]:[];return{label:a,good:o,path:l,elastic:s&&n==="full",short:n!=="full"||i.tossing}}const Jn=ht("street");ht("app").innerHTML=$3;const he=new M_(document.querySelector('meta[name="gaddha-music"]')?.content),Ie=new b_,ra=new _v;let aa,ar=!1;try{ar=localStorage.getItem("gotya-lesson")==="done"}catch{}function Dd(){ar=!0;try{localStorage.setItem("gotya-lesson","done")}catch{}}const Ud=()=>Y3(Nt.arena,Nt.gold,!Nt.round&&!ar,Pe.enabled),to=(i="")=>q3(he.muted,ra.supported,ra.enabled,pn,i,he.music,he.sfx);function Lo(i){i.isTrusted&&he.unlock()}for(const i of["pointerdown","touchend","keydown"])document.addEventListener(i,Lo,{capture:!0,passive:!0});const Pe=new vv(()=>Nt,A_,yi);let mh=null;try{mh=localStorage.getItem("gotya-v1")}catch{}let Nt=new dd(mh);const an=new cv;function Nd(){he.muted=Nt.muted,he.setLevels(Nt.music,Nt.sfx),he.muted&&he.quiet()}he.hidden=document.hidden;Nd();const Vt=new f_(Jn,Nt.arena,Nt.lineup[0]),kd=matchMedia("(prefers-reduced-motion: reduce)");let oa=null;try{oa=localStorage.getItem("gotya-scenery")}catch{}function gh(){Vt.motionEnabled=oa===null?!kd.matches:oa==="on",X3(Vt.motionEnabled)}kd.addEventListener?.("change",gh);gh();const la=ht("arc");let Tt=null,pn=!1,ms,qi=1,Wr=0,ti=-1,Ti=0,Ai=0,Ic=mh,Br=0,Oi="bag",Fe=Re();function ma(){try{const i=localStorage.getItem("gotya-v1");i&&i!==Ic&&(Nt=new dd(i),Ic=i,Nd(),oh(he.muted))}catch{}}function jn(){const i=Nt.encode();try{localStorage.setItem("gotya-v1",i),Ic=i}catch{}}let co=[3,4,6];function Io(){Vt.setStrikers(Nt.lineup[0],3)}function dr(){Tt&&sv(Tt,Vt.motionEnabled,Tt.opponent?.level??qi)}Io();jn();Ud();oh(he.muted);function vh(){ht("dot").style.left=50+Ti*39+"%",ht("dot").style.top=50-Ai*39+"%",ht("spinLabel").textContent=Math.abs(Ti)>.23?Ti<0?"Left":"Right":Ai>.13?"Topspin":Ai<-.13?"Backspin":"Spin"}function ga(){ti=-1,Ti=Ai=0,la.value="25",ht("arcVal").textContent="25%",vh(),en()}function zi(i,t=0,e=0,n,s){pn=!1,tr=0,ms=void 0,ga(),an.skip(),ht("watch").hidden=!0,Tt=new Du(i,t,e,n,s,s?Nt.leg(s):0,Nt.lineup,i==="local"?co:void 0),Vt.setStrikers(Tt.sets[0][0],Tt.sets[1][0]),Vt.tour=!1,Vt.prevPhase="",Vt.lastTurn=0;const r=Tt.opponent?.arena??Tt.daily?.arena??Nt.arena;Tt.setCourt(r),Vt.setArena(r),Vt.tracks.clear(),he.quiet(),bi=0,ca=performance.now(),an.frames=[],Vt.flashAge=0,Vt.dust.clear(),aa=new Sd(Tt,0,he,ra,Vt),dr(),Jn.focus({preventScroll:!0})}let $r=!1;function A_(i,t,e){if(Tt!==i&&(Tt=i,pn=!1,Vt.tour=!1,Vt.setArena(t.arena),Vt.setStrikers(i.sets[0][0],i.sets[1][0],...i.sets.slice(2).map(s=>s[0])),Vt.prevPhase="",Vt.lastTurn=0,an.frames=[],an.skip(),Vt.flashAge=0,Vt.dust.clear(),Vt.tracks.clear(),aa=new Sd(i,Pe.me,he,ra,Vt),ht("hud").classList.remove("practice")),!e)return;$r=!1,bi=0,ca=performance.now(),ga(),he.roll();const n=aa?.settled();i.phase==="end"&&(Pe.results(an.fromRoom(t)),n&&gd())}function _h(){if(Tt instanceof Gn){en();return}!Tt||Tt.phase==="end"||Tt.phase==="pass"||pn||(pn=!0,en(),he.quiet(),hh(Tt))}function Fd(){pn=!1,ht("modal").hidden=!0,ht("hud").inert=!1}function yi(){(Pe.ws||Pe.key)&&Pe.clear(),Vt.tracks.clear(),aa=void 0,Tt=null,pn=!1,ga(),an.skip(),he.quiet(),Vt.tour=!1,ma(),Io(),Vt.setArena(Nt.arena),Ud()}function xh(){an.skip(),ht("watch").hidden=!0,ht("modal").hidden=!1,ht("modal").querySelector('button[data-do="watch"]')?.focus({preventScroll:!0})}function pu(i){Vt.tour=!0,Vt.setArena(i),j3(i)}ht("app").addEventListener("input",i=>{const t=i.target;if(!(t instanceof HTMLInputElement))return;const e=t.dataset.mix;if(e!=="music"&&e!=="sfx")return;ma(),Nt[e]=t.valueAsNumber,he.setLevels(Nt.music,Nt.sfx),Lo(i);const n=he[e]+"%";t.setAttribute("aria-valuetext",n),ht(e+"Value").textContent=n,jn()});ht("app").addEventListener("change",i=>{i.target instanceof HTMLInputElement&&i.target.dataset.mix==="sfx"&&he.play("glass",.4)});ht("app").addEventListener("click",i=>{const t=i.target.closest("button[data-do]");if(!t||t.disabled)return;const e=t.dataset.do,n=e.startsWith("net")||e==="friends";if(!(n&&!Pe.enabled)){if(ma(),Lo(i),e==="settings"){to();return}if(e==="pauseMenu"&&Tt&&pn){hh(Tt);return}if(e==="skipLesson"&&Tt?.mode==="lesson"){Dd(),yi();return}if(e==="touch"){ra.toggle(),to("touch");return}if(e==="motion"){oa=Vt.motionEnabled?"off":"on";try{localStorage.setItem("gotya-scenery",oa)}catch{}gh(),to("motion");return}if(e==="sound"){he.toggle(),Lo(i),oh(he.muted),Nt.muted=he.muted,jn(),t.classList.contains("choice")&&to("sound"),he.muted||he.play("press",.34);return}if(he.play("press",.21),n){en(),Pe.action(e);return}if(Tt instanceof Gn&&e==="bitta"){Ie.active||(Pe.move(),en());return}if(!(Tt instanceof Gn&&!["skip","watch"].includes(e))){if(!Tt&&e.startsWith("pin")){Pe.picking||(Nt.arena=Number(e.at(-1)),jn(),Vt.tour=!1);return}if(!Tt&&e.startsWith("playAt")){Nt.arena=Number(e.at(-1)),jn(),Vt.tour=!1,Vt.setArena(Nt.arena),Tl(qi,Wr,Nt,!ar&&!Nt.round);return}if(e==="home"){yi();return}if(e==="rotate"){av();return}if(!Tt&&e==="guestSetup"){Hf(co);return}if(!Tt&&/^(guest|lead)[012]$/.test(e)){const s=Number(e.at(-1)),r=e.startsWith("guest"),o=r?co:Nt.lineup;[o[0],o[s]]=[o[s],o[0]],r?Hf(co):(jn(),Io(),Tl(qi,Wr,Nt,!ar&&!Nt.round));return}if(!Tt||Tt.phase==="end"){if(e==="continueHunt"&&Tt?.hunt){if(Tt.hunt.day!==Re()){yi(),Oi="hunts",ja(Nt,Fe=Re(),"The visiting rivals changed.");return}Nt.leg(Tt.hunt)<Tt.hunt.legs&&zi("hunt",0,0,Fe,Tt.hunt);return}if(e==="bag"){Oi="bag",Al(Nt,Br);return}if(e==="shop"){Oi="shop",Rl(Nt,Fe=Re());return}if(e==="awards"){Oi="awards",lv(Nt);return}if(e==="hunts"){Tt&&yi(),Oi="hunts",ja(Nt,Fe=Re());return}if(e.startsWith("tier")){Br=Number(e.slice(4)),Al(Nt,Br);return}if(e.startsWith("inspect")){const s=Number(e.slice(7));Br=se[s].tier,rv(Nt,s,Oi,Fe);return}if(e.startsWith("wear")){const[s,r]=e.slice(4).split("-").map(Number);Nt.outfit(r,s)&&(jn(),Io(),Oi="bag",Al(Nt,Br,se[s].name+" equipped · "+(r?"Bank "+r:"Striker")));return}if(/^(buy|offer|trade)/.test(e)){if(Fe!==Re()){Rl(Nt,Fe=Re(),"New stock arrived. Please review the offer.");return}const s=Number(e.match(/\d+$/)[0]),r=Qi(Fe);if(e.startsWith("offer")&&Nt.spare(s)>=r.cost){ov(Nt,Fe,s);return}const o=e.startsWith("buy"),a=o?Nt.buy(s,Fe):e.startsWith("trade")&&Nt.trade(s,r.trade,Fe);a&&jn();const l=o?s:r.trade;Rl(Nt,Fe,a?se[l].name+" added · Owned ×"+Nt.owned[l]:"Offer unavailable. Check your balance and equipped copies.");return}if(/^hunt\d+$/.test(e)){if(Fe!==Re()){ja(Nt,Fe=Re(),"New visitors arrived.");return}const s=sa(Fe)[Number(e.slice(4))];s&&Nt.leg(s)<s.legs&&zi("hunt",0,0,Fe,s);return}}if(e==="watch"&&Tt?.phase==="end"&&an.start()){ht("hud").hidden=!0,ht("modal").hidden=!0,ht("watch").hidden=!1,he.quiet(),Vt.tracks.clear(),Vt.dust.clear(),Vt.flashAge=0,ht("watch").querySelector("button")?.focus({preventScroll:!0});return}if(e==="skip"){xh();return}if((!Tt||Tt.phase==="end")&&e==="cup"){Z3(Nt);return}if((!Tt||Tt.phase==="end")&&e==="cupStart"){Nt.stage===ha.length&&(Nt.newCup(),jn()),zi("cup",Nt.stage);return}if(e==="daily"){K3(Nt);return}if(e.startsWith("day")){zi("daily",0,0,e.slice(3));return}if(!Tt){if(e==="arenas"){uh(Nt,Nt.arena,Fe=Re());return}if(e.startsWith("visit")){pu(Number(e.at(-1)));return}if(e==="prev"||e==="next"){pu((Vt.arena+(e==="prev"?5:1))%6);return}if(e==="use"){Nt.arena=Vt.arena,jn(),yi();return}}if(e==="learn"){Q3(Nt.lineup);return}if(e==="trials"){J3(Nt.stars);return}if(e.startsWith("trial")){zi("trial",Number(e.at(-1)));return}if(e==="play"){zi("solo");return}if(e==="lesson"||e==="local"){zi(e);return}if(e==="bitta"&&Tt&&Mr()&&!Ie.active&&ti===-1&&Tt.takeBitta()){en(),dr();return}if(e==="pause"){_h();return}if(e==="resume"){Fd();return}if(e==="ready"&&Tt?.phase==="pass"){Tt.ready(),ga(),dr();return}if((e==="again"||e==="restart")&&Tt){if(Tt.hunt&&(Tt.hunt.day!==Re()||Nt.leg(Tt.hunt)===Tt.hunt.legs)){yi(),Oi="hunts",ja(Nt,Fe=Re());return}zi(Tt.mode,Tt.trial,e==="again"&&Tt.timed?1-Tt.starter:Tt.starter,Tt.daily?.day,Tt.hunt);return}e.startsWith("level")&&(qi=Number(e.at(-1))),e.startsWith("style")&&(Wr=Number(e.at(-1))),(e==="solo"||e.startsWith("level")||e.startsWith("style"))&&(Tt&&yi(),Tl(qi,Wr,Nt,!ar&&!Nt.round))}}});la.oninput=()=>{ht("arcVal").textContent=la.value+"%"};function Mh(){return Ie.shot(Tt.view,Ld(innerWidth,innerHeight),Ti,Ai,Tt?.tossing?Number(la.value)/100:0)}function en(){Ie.cancel(),ht("keyPower").textContent="",ht("tip").hidden=!1,ht("power").hidden=!0,ht("elastic").hidden=!0,Vt.plot([]),Vt.drawn=void 0}function yh(i){if(Tt instanceof Gn){Pe.move(i),en();return}!Tt||pn||!Tt.shoot(i)||(an.begin(Tt,Vt.balls.map(t=>t.quaternion)),en(),dr())}function bh(){if(!Ie.active||!Tt||Tt.phase!=="aim")return;const i=Mh(),t=T_(Tt,qi,i);Vt.drawn=i;const{label:e,good:n}=t;ht("tip").hidden=!0,ht("power").hidden=!1,ht("landing").textContent=e,ht("strength").textContent=Math.round(i.power*100)+"%",Ie.pointer===bs&&(ht("keyPower").textContent=e+" "+ht("strength").textContent),ht("power").classList.toggle("good",n),ht("fill").style.width=i.power*100+"%";const s=ht("elastic");s.hidden=!t.elastic,s.style.left=Ie.x+"px",s.style.top=Ie.y+"px",s.style.width=Math.hypot(Ie.dx,Ie.dy)+"px",s.style.transform="rotate("+Math.atan2(Ie.dy,Ie.dx)+"rad)",Vt.plot(t.path,n,t.short)}function Mr(){return Tt&&!pn&&Tt.phase==="aim"&&!Tt.ai&&(!(Tt instanceof Gn)||Pe.mine)}Jn.onpointerdown=i=>{!Mr()||i.button!==0||ti!==-1||(Ie.pointer===bs&&en(),Ie.begin(i.pointerId,i.clientX,i.clientY)&&(Jn.focus({preventScroll:!0}),Jn.setPointerCapture(i.pointerId),bh()))};Jn.onpointermove=i=>{Ie.move(i.pointerId,i.clientX,i.clientY)&&bh()};Jn.onpointerup=i=>{if(!Ie.move(i.pointerId,i.clientX,i.clientY)||!Mr())return;const t=Mh();en(),t.power>=.04&&yh(t)};Jn.onlostpointercapture=Jn.onpointercancel=i=>{i.pointerId===Ie.pointer&&en()};Jn.oncontextmenu=i=>i.preventDefault();const Ki=ht("spin");function Od(i){const t=Ki.getBoundingClientRect(),e=Id((i.clientX-t.left-t.width/2)/(t.width*.4),(t.top+t.height/2-i.clientY)/(t.height*.4));Ti=e.side,Ai=e.roll,vh()}Ki.onpointerdown=i=>{!Mr()||Ie.active||ti!==-1||(ti=i.pointerId,Ki.setPointerCapture(i.pointerId),Od(i))};Ki.onpointermove=i=>{ti===i.pointerId&&Od(i)};Ki.onlostpointercapture=Ki.onpointerup=Ki.onpointercancel=i=>{ti===i.pointerId&&(ti=-1)};Ki.onkeydown=i=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," "].includes(i.key)||!Mr()||Ie.active)return;i.preventDefault();const t=Id(Ti+ +(i.key==="ArrowRight")*.25-+(i.key==="ArrowLeft")*.25,Ai+ +(i.key==="ArrowUp")*.25-+(i.key==="ArrowDown")*.25);Ti=i.key===" "?0:t.side,Ai=i.key===" "?0:t.roll,vh()};window.onkeydown=i=>{if(!(i.defaultPrevented||i.metaKey||i.altKey||i.ctrlKey)){if(i.key==="Tab"&&Ie.pointer===bs&&en(),i.key==="Tab"&&!ht("modal").hidden){const t=Array.from(ht("modal").querySelectorAll('button:enabled,input:enabled,summary,[tabindex="0"]')).filter(n=>n.offsetWidth>0),e=t.indexOf(document.activeElement);t.length&&(i.shiftKey?e<=0:e===t.length-1)&&(i.preventDefault(),t[i.shiftKey?t.length-1:0].focus());return}if(Mr()&&ti===-1&&ht("modal").hidden&&(i.target===Jn||i.target===document.body)){if(y_(Ie,i.key,innerWidth,innerHeight,Ld(innerWidth,innerHeight),i.shiftKey)){i.preventDefault(),bh();return}if(i.key==="Enter"&&Ie.pointer===bs){i.preventDefault();const t=Mh();en(),t.power>=.04&&yh(t);return}}i.key==="Escape"&&(an.running?xh():Ie.active?en():Pe.picking?Pe.lobby():Tt instanceof Gn?Tt.phase==="end"?Pe.action("netLeave"):Pe.connected&&Pe.action(Pe.confirming?"netResume":"netOptions"):Pe.s?Pe.action("netLeave"):pn&&Tt&&document.querySelector(".preferences")?hh(Tt):pn?Fd():!Tt||Tt.phase==="end"?yi():_h())}};window.onresize=()=>{en(),ti=-1,Vt.resize()};window.onblur=()=>{en(),ti=-1};window.addEventListener("pagehide",()=>he.quiet(!0));window.addEventListener("pageshow",()=>{he.hidden!==document.hidden&&he.quiet(document.hidden)});document.onvisibilitychange=()=>{he.quiet(document.hidden),document.hidden&&_h(),ca=performance.now()};let ca=performance.now(),Dl=0,bi=0,tr=0;function R_(i){if(en(),he.roll(),tr=0,ms=void 0,i.phase==="aim"&&ga(),i.phase==="rolling"&&i.resetting&&an.begin(i,Vt.balls.map(t=>t.quaternion)),dr(),i.phase==="pass"&&nv(i),aa?.settled(),i.phase==="end"){ma();const t=Nt.record(i,i.receipt,qi,Vt.arena);jn(),tv(i,Nt,t),i.mode==="lesson"&&Dd()}}function zd(i){requestAnimationFrame(zd);const t=Pt((i-ca)/1e3,0,1);ca=i,Md(i,t,Vt.motionEnabled&&!document.hidden);const e=Tt;if(Vt.frozen=pn||document.hidden||!!e&&!an.running&&(e.phase==="pass"||e.phase==="end"),an.running){const s=an.sample(t,Vt.tracks.sample);Vt.draw(e,t,s),Dl=i,an.running||xh();return}if(e instanceof Gn)if(e.phase==="aim"){e.time=Math.max(0,e.time-t);const s=ht("clock");s&&Gf(s,e.time)}else if(e.phase==="rolling"&&!$r){for(bi+=t;bi>=Ve&&($r=e.motion(),bi-=Ve,!($r||e.flick?.tick===we)););he.roll($r?void 0:e.world.balls,Vt.arena)}else e.phase==="report"&&(e.time=Math.max(0,e.time-t));else if(e&&!pn&&e.phase!=="end"){for(e.phase==="aim"&&e.ai&&(tr+=t,ms||(e.bitta&&e.takeBitta()&&dr(),ms=m0(e,e.opponent?.level??qi,e.opponent?.style??Wr,(Nt.round+1)*277+e.turn*907)),Vt.drawn={...ms,power:ms.power*Pt((tr-.39)/.59)},tr>=1.14&&(tr=0,yh(ms))),bi+=t;bi>=Ve;){const s=e.phase;if(e.advance(Ve),bi-=Ve,(s==="rolling"||s==="knockout")&&an.capture(e),e.phase!==s){R_(e),bi=0;break}if(s==="rolling"&&e.flick?.tick===we)break}e.phase==="aim"&&e.timed&&Gf(ht("clock"),e.time),e.phase==="rolling"&&he.roll(e.world.balls,Vt.arena)}if(!e&&!ht("modal").hidden)return;const n=i-Dl;(!e||pn||e.phase==="end"||e.phase==="pass")&&n<(Vt.cpu?65:32)||Vt.cpu&&n<30&&e?.flick?.tick!==we||(e?.phase==="aim"&&!e.ai&&!Ie.active&&(Vt.drawn=e instanceof Gn&&!Pe.mine?void 0:{power:0,angle:e.view,side:Ti,roll:Ai,loft:e.tossing?Number(la.value)/100:0}),Vt.draw(e,Math.min(.2,n/1e3)),Dl=i)}Pe.init();requestAnimationFrame(zd);setInterval(()=>{!ht("modal").hidden&&document.querySelector(".card.atlas")&&Fe!==Re()&&(Fe=Re(),ma(),uh(Nt,Pe.picking?Pe.s.arena:Nt.arena,Fe,Pe.picking))},5e3);
