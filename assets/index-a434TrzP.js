var qu=Object.defineProperty;var Yu=(i,t,e)=>t in i?qu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var I=(i,t,e)=>Yu(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const se=11.2,jc=9.36,ei=8.52,Gs=2,ce=Object.freeze({x:0,z:-3.75}),Pn=(i,t)=>Math.hypot(i-ce.x,t-ce.z),Jn=se+.78,be=se/7.8,no=22,ps=2*se/no,ic=[-Gs,Gs,-4,4,-6,6],ju=ic.map(i=>Array.from({length:13},(t,e)=>(e+1)*.5*Math.sign(i)).sort((t,e)=>Math.abs(t-i)-Math.abs(e-i)||Math.abs(t)-Math.abs(e))),_e=.8415,Ir=_e+.26;function il(i){return i>=Ir?0:i>=_e?.024*(1+Math.cos((i-_e)*Math.PI/(Ir-_e))):.048-.312*(1+Math.cos(i*Math.PI/_e))}const Ga=3.04,$i=[{name:"Basalt dust",albedo:"#8D7965",roll:1,bounce:.225,land:.964,fade:20,ink:"#443631",lip:"#dcc9aa"},{name:"Colva sand",albedo:"#E6DCC7",roll:.72,bounce:.142,land:.939,fade:17,ink:"#806b58",lip:"#fffaf1"},{name:"Thar sand",albedo:"#C6A16B",roll:.65,bounce:.105,land:.928,fade:8,ink:"#784828",lip:"#fff1c1"},{name:"Laterite",albedo:"#995D40",roll:.82,bounce:.117,land:.936,fade:31,ink:"#411f17",lip:"#ce8560"},{name:"Alluvial loam",albedo:"#B29A77",roll:1.1,bounce:.24,land:.97,fade:16,ink:"#60442d",lip:"#f8dfad"},{name:"Mountain earth",albedo:"#8B8274",roll:.78,bounce:.214,land:.952,fade:19,ink:"#403b3b",lip:"#dfd4bf"}];function qs(i){return i<=0?0:i>=1?1:i*i*(3-2*i)}function sl(i){return i/=be,be*(-2.16+.28*Math.sin(1.25*i)+.52*Math.sin(.56*i)+.044*i*i+.072*Math.cos(3.15*i))}function xs(i,t){return qs((sl(i)-t+.41)/.82)}function sr(i,t){return qs(.19+.43*Math.cos(.97*i+.37*t)+.25*Math.sin(1.48*t-.3*i)+.13*Math.cos(2.54*i-.86*t))}function bf(i,t,e){return i===1?.72+.18*xs(t,e):i===3?.82-.034*sr(t,e)*qs((se-1.4-Math.abs(e))/1.3):$i[i].roll}const rl=[[-2.47,3.48,.27],[2.65,1.76,.255],[-4.12,-.54,.31],[3.62,-2.92,.285],[-2.38,-3.41,.26],[-5.07,2.48,.245],[2.26,-4.27,.28],[5.37,.81,.29],[4.53,4.06,.315],[-3.11,-4.56,.26],[-1.48,5.06,.235],[3.32,-5.43,.25],[-7.42,3.16,.29],[6.64,6.28,.25],[-5.68,-7.41,.295],[6.89,-6.96,.26],[8.15,-1.08,.29],[-8.27,-3.54,.275],[1.96,-8.13,.28],[-7.51,7.27,.25]];function sc(i,t){for(let e=0;e<rl.length;e++){const n=rl[e],s=i-n[0];if(Math.abs(s)>n[2])continue;const r=t-n[1];if(s*s+r*r<n[2]*n[2])return n}}const Sf=[],ls=192;function Zu(i){const t=new Float32Array((ls+1)**2);for(let e=0;e<=ls;e++)for(let n=0;n<=ls;n++){const s=n/8-12,r=e/8-12,o=qs((Pn(s,r)-1.37)/1.22)*qs((se-1.5-Math.max(Math.abs(s),Math.abs(r)))/1.65),a=Math.sin(s*.78+r*.45)*Math.cos(.93*r-.31*s)+.27*Math.sin(1.73*s-.89*r);let l=0;i===0&&(l=.026*qs((Math.abs(s)-2.68)/1.1)*a),i===1&&(l=.027*a*(1-xs(s,r))+.022*r/5+.013*Math.sin(r*2.9+s*.76)),i===2&&(l=.053*a+.016*Math.sin(r*3.14+.65*Math.sin(s*2)+s)),i===3&&(l=.029*a-.025*sr(s,r)),i===4&&(l=.012*a),i===5&&(l=.067*a+.017*Math.cos(2.9*s+1.43*r)),t[e*(ls+1)+n]=o*l}return Sf[i]=t}function cs(i,t,e){if(Math.abs(t)>se-1.45||Math.abs(e)>se-1.45||i===0&&Math.abs(t)<2.54)return 0;const n=Sf[i]??Zu(i),s=t*8+96,r=e*8+96,o=s|0,a=r|0,l=a*(ls+1)+o,c=s-o,h=r-a;return(n[l]*(1-c)+n[l+1]*c)*(1-h)+(n[l+ls+1]*(1-c)+n[l+ls+2]*c)*h}function oe(i,t,e,n=Pn(t,e)){return n<=1.25?il(n):cs(i,t,e)}function Ku(i,t,e){let n=0;for(let s=0;s<8;s++){const r=(s+.5)/8;n+=1/bf(i,t.x+(e.x-t.x)*r,t.z+(e.z-t.z)*r)}return Ga*n/8}const Te=9,Wa=41,Ln=.14,Ef=12.35,Lt=.23,Xe=1/120,wf=Math.PI/(2*Te*Xe),Zc=2.7,Ju=.47,Tf=(1+Ju)*Zc/(1+Zc),$n=i=>Math.max(0,Math.min(1,i)),Qu=i=>$n((i-.68)/.32),rc=i=>8.85*i*(.92+.08*i),Af=i=>rc(i)+(Ef-8.85)*Qu(i)**2;function Rf(i,t){const e=i>.68?Af(i)/rc(i)-1:0;return{phase:(t+e*t*(t-1))*Math.PI*.5,rate:1+e*(2*t-1)}}function td(i){let t=0,e=1;for(let n=0;n<16;n++){const s=(t+e)*.5;Af(s)<i?t=s:e=s}return(t+e)*.5}function io(i,t,e,n=0){const s=d=>Math.max(-1,Math.min(1,d)),r={angle:t.angle,power:$n(t.power),side:s(t.side),roll:s(t.roll),loft:$n(t.loft)},o=Math.sin(r.angle),a=Math.cos(r.angle),l=r.loft*.54,c=Math.hypot(1,l),h={x:o/c,y:l/c,z:-a/c},f=r.side*.295;let u=r.roll*.235;const m=()=>{const d=Math.sqrt(Math.max(0,1-f*f-u*u));return{x:o*d-a*f,y:-u,z:-a*d-o*f}};let v=m();if(n||Pn(i.x,i.z)<1.68||Math.abs(i.x)>2.22){const d=Lt+Ln;for(;u<.81&&i.y+d*u<oe(n,i.x-d*v.x,i.z-d*v.z)+Ln+.021;)u+=.027,v=m()}const g=rc(r.power)*c/(Tf*wf),p=e&&Math.hypot(e.x-i.x,e.z-i.z)<1.68?{x:e.x,y:e.y,z:e.z}:void 0;return{arena:n,origin:{x:i.x,y:i.y,z:i.z},s:r,normal:v,along:h,draw:g,tick:0,neighbor:p}}function so(i,t=i.tick){const{origin:e,along:n,s}=i;if(t>=Te||s.power===0)return{...e,lift:0,load:0};const r=Math.cos(Rf(s.power,t/Te).phase),o=r*r*s.power,a=s.power>=.225?1:(s.power/.225)**2*(3-2*s.power/.225),l=i.draw*r*r+.789*o;let c=e.x-n.x*l,h=e.z-n.z*l,f=Math.max(e.y+(.699*a+.975*s.power)*r*r,oe(i.arena,c,h)+Lt);const u=i.neighbor;if(u){const m=Math.hypot(c-u.x,f-u.y,h-u.z);if(m<2*Lt){const v=2*Lt/Math.max(m,1e-8);c=u.x+(c-u.x)*v,h=u.z+(h-u.z)*v,f=Math.max(u.y+(f-u.y)*v,oe(i.arena,c,h)+Lt)}}return{x:c,y:f,z:h,lift:f-e.y,load:o}}function Cf(i,t=i.tick){const e=i.normal,n=1-$n(t/(Te-.5)),s=n*n*(3-2*n)*$n(i.s.power/.12);if(!s)return{x:-e.x,y:-e.y,z:-e.z};const{angle:r}=i.s,o=Math.sin(r),a=Math.cos(r),l=-(1-s)*e.x+s*(.104*a-.934*o),c=-(1-s)*e.y-s*.343,h=-(1-s)*e.z+s*(.104*o+.934*a),f=Math.hypot(l,c,h);return{x:l/f,y:c/f,z:h/f}}function ac(i,t=i.tick){const{origin:e,along:n,s,draw:r}=i,o=Cf(i,t),{phase:a,rate:l}=Rf(s.power,$n(t/Te)),c=$n((t-Te)/(Wa-Te)),h=c*c*(3-2*c),f=.119*s.power*Math.sin(Math.PI*Math.min(1,c*2.9)),u=Math.cos(a),m=so(i,t),v=.002+.055*Math.max(0,1-13*s.power),g=-r*u*(1-u)-v*u*u+f-.33*h,p=m.lift+h*.78;let d=m.x+o.x*(Lt+Ln)+n.x*g+Math.cos(s.angle)*h*.34,_=m.z+o.z*(Lt+Ln)+n.z*g+Math.sin(s.angle)*h*.34,x=Math.max(oe(i.arena,d,_)+Ln,e.y+o.y*(Lt+Ln)+n.y*g+p);if(t<Te){const M=Lt+Ln+v*u*u;for(let y=0;y<4;y++){const w=d-m.x,A=_-m.z,L=x-m.y;if(w*w+L*L+A*A>=M*M-1e-13)break;const S=Math.sqrt(M*M-L*L)/Math.max(1e-8,Math.hypot(w,A));d=m.x+w*S,_=m.z+A*S,x=Math.max(x,oe(i.arena,d,_)+Ln)}}return{x:d,y:x,z:_,speed:r*wf*l*Math.sin(a),back:h}}function ed(i){const t=ac(i),e=so(i);return Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z)<=Lt+Ln+1e-9}function Pf(i,t){if(t.fired||t.tick!==Te||!ed(t))return!1;t.fired=!0;const{normal:e,along:n,s}=t,o=ac(t).speed*Tf;i.vx=n.x*o,i.vy=n.y*o,i.vz=n.z*o;const a=Lt*o,l=a*(-e.z*Math.sin(s.angle)-e.x*Math.cos(s.angle)),c=a*s.roll*.235;i.side=o?l/(a*.295):0,i.roll=o?c/(a*.235):0;const h=$n((s.power-.84)/.16)*$n((i.roll-.55)/.45);h>0?i.follow=h:delete i.follow;const f=$n((s.power-.9)/.1)*$n((-i.roll-.5)/.5);return f>0?i.skid=f:delete i.skid,!0}const Na=17,Ot=(i,t=0,e=1)=>Math.max(t,Math.min(i,e)),li=i=>Pn(i.x,i.z),bn=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),nd=(i,t)=>Math.atan2(t.x-i.x,i.z-t.z),wi=i=>Math.hypot(i.vx,i.vz,i.vy),Dn=i=>i.live&&li(i)<_e*.88&&wi(i)<.01&&i.y<Lt-.06;function Lf(i){return i>=Ir?0:i>=_e?-.024*Math.PI/(Ir-_e)*Math.sin((i-_e)*Math.PI/(Ir-_e)):.312*Math.PI/_e*Math.sin(i*Math.PI/_e)}function If(i){const t=Lf(i);return Na*.72*Math.abs(t)/(1+t*t)<=Ga*1.15}function ii(i,t,e=!0,n=0){return{x:i,z:t,y:oe(n,i,t)+Lt,vx:0,vy:0,vz:0,side:0,roll:0,live:e}}function id(i,t,e=0){const n=io(i,t,void 0,e);n.tick=Te,Pf(i,n)}function Df(i,t,e,n){i&&e>.022&&i({kind:t,force:e,at:{x:n.x,z:n.z}})}function Kc(i,t,e,n,s){i.x+=t*n,i.z+=e*n;const r=i.vx*t+i.vz*e;if(r<0){const o=1.71-.012*Math.min(9,-r),a=i.side*r*.071;i.vx-=o*r*t+a*e,i.vz-=o*r*e-a*t,i.side*=-.48,delete i.follow,delete i.skid,Df(s,"wall",-r,i)}}function sd(i,t,e,n=!1,s){if(!i.live||i.out)return;const r=li(i),o=oe(t,i.x,i.z,r)+Lt;if(wi(i)===0&&i.y<=o+1e-4&&If(r))return;const a=i.y<=o+1e-4&&i.vy<=0;if(a){const f=Lf(r),u=-Na*.72*f/((1+f*f)*Math.max(.001,r)),m=i.x-ce.x,v=i.z-ce.z;if(i.vx+=u*m*Xe,i.vz+=u*v*Xe,r>1.25&&(t!==0||Math.abs(i.x)>2.45)){const E=(cs(t,i.x+.0625,i.z)-cs(t,i.x-.0625,i.z))/.125,D=(cs(t,i.x,i.z+.0625)-cs(t,i.x,i.z-.0625))/(2*.0625),V=Na*.72*Xe/(1+E*E+D*D);i.vx-=E*V,i.vz-=D*V}const g=Math.hypot(i.vx,i.vz),p=Math.abs(m*i.vz-v*i.vx)/(Math.max(.01,r)*Math.max(.01,g)),d=r<_e?g*(.13+.65*(1-r/_e))*(1-.32*p):0,x=(r<=1.25?Ga:Ga/bf(t,i.x,i.z))*(1-(.59+1.25*(i.skid??0))*i.roll)+.029*g+d,M=Math.max(0,g-x*Xe)/(g||1),y=i.side*(.63+.059*g)*Xe,w=Math.cos(y),A=Math.sin(y),L=i.vx;i.vx=(L*w-i.vz*A)*M,i.vz=(L*A+i.vz*w)*M,i.side*=.9925,i.roll*=.995+.0049*(i.follow??0),i.vy=0}else i.vy-=Na*Xe;const l=i.x,c=i.z;if(i.x+=i.vx*Xe,i.z+=i.vz*Xe,i.y+=i.vy*Xe,n&&Math.max(Math.abs(i.x),Math.abs(i.z))>se){i.out=!0,i.vx=i.vy=i.vz=0;return}for(const f of["x","z"]){const u=Math.abs(i[f])-se+Lt;if(u<=0)continue;const m=(f==="x"?i.vx:i.vz)*Math.sign(i[f]);if(n&&m>0&&(m>4.65||i.y>o+.24||i.vy>0&&i.y>o)){a&&(i.vy=3.05,i.y+=i.vy*Xe);continue}const v=-Math.sign(i[f]);Kc(i,f==="x"?v:0,f==="z"?v:0,u,s)}for(const f of e){const u=bn(i,f);u<f.r+Lt&&Kc(i,(i.x-f.x)/(u||1),(i.z-f.z)/(u||1),f.r+Lt-u,s)}const h=oe(t,i.x,i.z)+Lt;if(a&&i.vy<=0||i.y<=h)if(i.y=h,i.vy<-.6&&Df(s,"drop",-i.vy,i),a){if(t===5){const f=sc(i.x,i.z);if(f&&Math.hypot(l-f[0],c-f[1])>=f[2]){const u=Math.hypot(i.vx,i.vz);if(u>1.35){const m=Ot(((i.x-f[0])*i.vz-(i.z-f[1])*i.vx)/(u*f[2]),-1,1),v=Math.sqrt(1-m*m),g=Math.min(.91,.16*u)*v,p=.071*m*v,d=Math.sqrt(1-(g/u)**2)*(1-.024*v),_=i.vx;i.vx=d*(_*Math.cos(p)+i.vz*Math.sin(p)),i.vz=d*(i.vz*Math.cos(p)-_*Math.sin(p)),i.vy=g}}}}else{const f=t===1?xs(i.x,i.z):0,u=t===3?sr(i.x,i.z):0,m=$i[t].land+f*.024-u*.016;i.vx*=m,i.vz*=m,i.vy=i.vy<-1.4?-i.vy*($i[t].bounce+f*.06-u*.044):0}}function Uf(i){const t=i.balls.length===2?i.balls:i.balls.filter(a=>a.live);if(t.length!==2)return!1;const[e,n]=t;if(!e.live||!n.live||e.vy||n.vy||wi(e)+wi(n)>.058)return!1;const s=li(e),r=li(n);if(s>.46||r>.46||(e.x-ce.x)*(n.x-ce.x)+(e.z-ce.z)*(n.z-ce.z)>=0)return!1;const o=Math.hypot(e.x-n.x,e.y-n.y,e.z-n.z);return Math.abs(o-2*Lt)<6e-4&&e.y<=il(s)+Lt+.001&&n.y<=il(r)+Lt+.001}function $a(i,t){const e=i.balls;if(!(Uf(i)&&e.every(n=>wi(n)===0))){for(const[n,s]of e.entries())n!==i.anchor&&sd(s,i.arena??0,i.posts,i.openEdges,t);for(let n=0;n<e.length;n++)if(e[n].live)for(let s=n+1;s<e.length;s++)rd(e[n],e[s],n,s,i.arena??0,t);i.anchor!==void 0&&wi(e[i.anchor])>0&&delete i.anchor}}function rd(i,t,e,n,s,r){if(!i.live||!t.live||i.out||t.out)return;const o=t.y-i.y,a=Math.hypot(t.x-i.x,t.z-i.z),l=Math.sqrt(Math.max(0,4*Lt*Lt-o*o));if(a>=l)return;const c=a?(t.x-i.x)/a:1,h=a?(t.z-i.z)/a:0,f=(l-a+5e-5)/2;i.x-=c*f,i.z-=h*f,t.x+=c*f,t.z+=h*f;const u=(i.vx-t.vx)*c+(i.vz-t.vz)*h;if(u>0){const m=u*(.957-.003*Math.min(u,9)),v=(i.vz-t.vz)*c-(i.vx-t.vx)*h,g=Ot(.039*v+.067*u*(i.side+t.side),-.1*u,.1*u),p=m*c-g*h,d=m*h+g*c;i.vx-=p,i.vz-=d,t.vx+=p,t.vz+=d;const _=(i.side-t.side)*.19;i.side-=_,t.side+=_;for(const x of[i,t]){const M=x.roll*u*.34*(x===i?1:-1);x.vx+=M*c,x.vz+=M*h,x.roll*=.35,delete x.follow,delete x.skid}r&&u>.022&&r({kind:"glass",force:u,at:{x:i.x,z:i.z},pair:[e,n]})}for(const m of[i,t])m.x=Ot(m.x,Lt-se,se-Lt),m.z=Ot(m.z,Lt-se,se-Lt),m.vy||(m.y=oe(s,m.x,m.z)+Lt)}const oc=i=>Uf(i)||i.balls.every((t,e)=>e===i.anchor||!t.live||t.out||wi(t)<.01&&If(li(t))&&t.y<=Lt+oe(i.arena??0,t.x,t.z)+.001);function ad(i,t){const e=(Array.isArray(t)?t:t?[t]:[]).filter(o=>o.live&&!o.out),n=se-Lt-.003,s=2*Lt+.004,r=[];for(const o of[!1,!0])for(const a of[-n,n]){const l=o?"z":"x",c=o?"x":"z",h=Ot(i[c],-n,n),f=u=>{if(Math.abs(u)>n)return;const m=o?{z:a,x:u}:{x:a,z:u};e.every(v=>bn(m,v)>=s-1e-8)&&r.push(m)};f(h);for(const u of e){const m=Math.sqrt(Math.max(0,s*s-(u[l]-a)**2));f(u[c]-m),f(u[c]+m)}}return r.sort((o,a)=>bn(o,i)-bn(a,i))[0]}function Xa(i){delete i.anchor;const t=[];for(const[e,n]of i.balls.entries()){const s=n.out||i.openEdges&&Math.max(Math.abs(n.x),Math.abs(n.z))>se,r=s?ad(n,i.balls.filter(o=>o!==n)):n;s&&t.push(e),delete n.out,delete n.follow,delete n.skid,Object.assign(n,ii(r.x,r.z,n.live,i.arena))}return t}const lc=1200;function Nf(i,t,e,n=!0){const s={...i,balls:i.balls.map(m=>({...m}))},r=s.balls[t],o=[];let a=!1,l=!1,c=!1,h=!1;const f=new Set,u=m=>{m.pair?.includes(t)&&f.add(m.pair[0]+m.pair[1]-t),m.kind==="glass"&&!a&&(a=!0,h=l),m.kind==="wall"&&(l=!0)};id(r,e,i.arena);for(let m=0;m<lc&&($a(s,u),li(r)<_e&&(c=!0),n&&!a&&(!o.length||bn(r,o[o.length-1])>.205)&&o.push({...r}),!oc(s));m++);return Xa(s),{path:o,balls:s.balls,pot:Dn(r),hit:a,targets:[...f].filter(m=>m%2!==t%2),banked:l,beforeHit:h,entered:c}}const jr=[{name:"Mira",arena:1,style:1,level:0},{name:"Kabir",arena:2,style:0,level:1},{name:"Tara",arena:5,style:2,level:2}],ai=[{title:"The narrow gate",task:"Pot between the two posts."},{title:"Bend it in",task:"Use side spin to curve past the post and pot."},{title:"Off the wall",task:"Bank off the boundary before hitting Coral."}],od=3,Se=(i=new Date)=>i.toISOString().slice(0,10);function kf(i=Se()){let t=Number(i.replaceAll("-",""))>>>0;const e=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);return e(),e(),{day:i,index:Math.floor(e()*3),arena:Math.floor(e()*6),sign:e()<.5?-1:1,angle:e()*Math.PI*2,length:5.97+e()*.57,offset:(e()-.5)*.38,spread:.79+e()*.2}}function Jc(i,t,e=0){if(i===2){const h=(se-2.44+(t?3.1*(t.spread-.89):0))*(t?.sign??1),f=2*(t?.offset??0);return{arena:e,balls:[ii(h,3.6+f,!0,e),ii(h,-3.08+f+(t?t.length-6.25:0),!0,e)],posts:[]}}const n=t?.angle??0,s=Math.cos(n),r=Math.sin(n),o=t?.length??6.38,a=(h,f)=>({x:ce.x+h*s+f*r,z:ce.z+f*s-h*r,r:.41}),l=t?.spread??.78,c=t?.offset??0;return{arena:e,balls:[ii(ce.x+r*o,ce.z+s*o,!0,e),ii(ce.x,ce.z,!1,e)],posts:i===0?[a(c-l,o*.492),a(c+l,o*.492)]:[a(c,o*.541)]}}const cc=["Striker","Pot-first","Tactician"],ro=["Easy","Medium","Hard"],ld=["Mango swirl","Monsoon jade","Gulal glass","Indigo eye","Lime twist","Sunset pearl"],cd=ce,al=15,hd=1.55,hc=2*Lt+.24;function Ff(i,t){const e=bn(i,t);if(e>hc||e<.001)return;const n=(i.x-t.x)/e,s=(i.z-t.z)/e,r=se-Lt-.003,o=(l,c)=>Math.abs(c)<1e-10?1/0:(Math.sign(c)*r-l)/c,a=Math.min(hd,o(i.x,n),o(i.z,s));if(!(a<.01))return{x:i.x+a*n,z:i.z+a*s}}function Of(i,t){const e=t.filter(a=>Dn(i.balls[a])),n=e.length?e:t,s=a=>e.length?i.balls[a].y:li(i.balls[a]),r=Math.min(...n.map(s)),o=n.filter(a=>s(a)-r<=1e-8);return{first:o[o.length-1],tie:o.length>1,pots:e.length}}function zf(i,t,e,n,s){const r=t[n].length?3-t[n].length:0,o=t[n].shift()??i[n][0];return e[s].push(o),{from:n,to:s,id:o,slot:r}}function fd(i,t){const{first:e,tie:n,pots:s}=Of(i,[t,1-t]);return{first:e,why:n?"Exact tie. The second throw wins.":s===1?"Only one striker settled in the pit.":s?"Both in. The deeper striker wins.":"Closer to the pit."}}const ud=(i,t)=>fd(i,t).first;class Bf{constructor(t,e=0,n=0,s,r,o=0,a=[0,1,2],l=[r?.prize??3,4,6]){I(this,"receipt",globalThis.crypto?.randomUUID?.()??Date.now()+"-"+Math.random());I(this,"mode");I(this,"trial");I(this,"starter");I(this,"world",{balls:[ii(-Gs,ei),ii(Gs,ei,!1)],posts:[],openEdges:!0});I(this,"phase","aim");I(this,"active",0);I(this,"toss",0);I(this,"huntOpen",!1);I(this,"turn",1);I(this,"time",al);I(this,"left",0);I(this,"ticks",0);I(this,"winner",-1);I(this,"hit",!1);I(this,"entered",!1);I(this,"banked",!1);I(this,"bankFirst",!1);I(this,"result","");I(this,"detail","");I(this,"next",0);I(this,"onSound");I(this,"daily");I(this,"hunt");I(this,"leg",0);I(this,"comeback",!1);I(this,"spun",!1);I(this,"sets");I(this,"bank");I(this,"secured",[[],[]]);I(this,"claim");I(this,"bonus",!1);I(this,"flick");I(this,"onContact");I(this,"onRoll");I(this,"exits",[]);I(this,"bonusOwner",-1);I(this,"closeHit",!1);I(this,"usedSpan",!1);if(this.hunt=r,this.leg=o,this.mode=t,this.trial=e,this.starter=n,this.active=n,this.sets=Object.freeze([a,l].map(c=>Object.freeze(c.slice(0,3)))),this.bank=this.sets.map(c=>c.slice(1)),!this.challenge){this.world.balls.forEach((c,h)=>c.live=h===n);return}this.toss=2,t==="daily"&&(this.daily=kf(s),this.trial=this.daily.index),this.left=od,this.world=Jc(this.trial,this.daily)}get resetting(){return this.bonusOwner!==-1}get tossing(){return this.opening||this.resetting}get bitta(){if(!(this.phase!=="aim"||!this.bonus||this.usedSpan||!this.closeHit||!this.hunting||this.challenge))return Ff(this.current,this.target)}takeBitta(){const t=this.bitta;return t?(Object.assign(this.current,ii(t.x,t.z,!0,this.world.arena)),this.usedSpan=!0,!0):!1}line(t){for(const e of ju[t]){const n=ii(e,ei,!0,this.world.arena);if(this.world.balls.every((s,r)=>r===t||!s.live||bn(n,s)>=.49))return n}throw Error("No free toss mark")}get opening(){return this.toss<2}get challenge(){return this.mode==="trial"||this.mode==="daily"}get timed(){return!this.challenge&&this.mode!=="lesson"}get striker(){return this.active}get targetIndex(){return 1-this.active}get current(){return this.world.balls[this.striker]}get qualifying(){return!this.challenge&&!this.opening&&!this.huntOpen}get hunting(){return this.challenge?this.trial===2:this.huntOpen&&!this.tossing}get target(){return this.hunting?this.world.balls[this.targetIndex]:cd}get bearing(){return nd(this.current,this.target)}get view(){return this.tossing?this.bearing-Ot(this.bearing,-Math.atan2(Gs,ei-ce.z),Math.atan2(Gs,ei-ce.z)):this.mode==="lesson"?this.bearing:this.bearing+(this.hunting?-.18*(this.daily?.sign??1):this.trial===1&&this.challenge?0:.08)}get opponent(){if(this.mode==="cup")return jr[this.trial];if(this.hunt)return{...this.hunt,level:Math.max(0,this.hunt.level-this.hunt.legs+1+this.leg)}}get ai(){return this.mode!=="local"&&!this.challenge&&this.active===1}get stars(){return this.challenge&&this.winner===0?1+this.left:0}leftOn(t){return 3-this.secured[1-t].length}name(t=this.active){return this.mode==="local"?["P1","P2"][t]:t?this.opponent?.name??"Rival":"You"}setCourt(t){if(this.phase!=="aim"||this.turn!==1||this.ticks)throw Error("Court already in play");this.world.arena=t;for(const e of this.world.balls)e.y=oe(t,e.x,e.z)+Lt;return this}spinReady(t){return!this.challenge||this.trial!==1||this.spun||Math.abs(t)>=.12}shoot(t){if(this.phase!=="aim"||t.power<.04)return!1;this.spun||(this.spun=Math.abs(t.side)>=.12),this.hit=this.banked=this.bankFirst=this.entered=!1,this.bonus=!1,this.claim=void 0,this.phase="rolling",this.ticks=0,this.exits=[];const e=this.world.balls[this.targetIndex];return this.flick=io(this.current,{...t,loft:this.tossing?t.loft:0},e?.live?e:void 0,this.world.arena),!0}driveFinger(){if(this.flick&&this.flick.tick<Wa){const t=this.flick;if(t.tick++,t.tick<Te)return!0;if(t.tick===Te){if(!Pf(this.current,t))throw Error("Invalid finger contact");return this.onContact?.(t),this.onRoll?.(this.world.balls,this.turn),!0}}return!1}advance(t){if(this.phase==="aim"&&this.timed)this.time=Math.max(0,this.time-t),this.time<=1e-6&&(this.hit=this.bonus=!1,this.claim=void 0,this.resetting?this.shoot({angle:this.bearing,power:.46,loft:.25,roll:0,side:0}):this.resolve(!0));else if(this.phase==="rolling"){if(this.driveFinger())return;$a(this.world,e=>{e.kind==="wall"&&(this.banked=!0),!this.qualifying&&e.pair?.includes(this.striker)&&e.pair.includes(this.targetIndex)&&(this.hit||(this.bankFirst=this.banked),this.hit=!0),this.onSound?.(e)}),this.onRoll?.(this.world.balls,this.turn),li(this.current)<_e&&(this.entered=!0),this.ticks++,this.hit&&this.hunting&&(this.challenge?this.bankFirst:!this.bank[this.targetIndex].length)?(this.challenge||this.capture(),this.phase="knockout",this.time=this.challenge?.57:.82):(oc(this.world)||this.ticks>=lc)&&(this.exits=Xa(this.world),this.resolve(!1))}else this.phase==="knockout"?($a(this.world),this.onRoll?.(this.world.balls,this.turn),this.time-=t,this.time<=0&&(Xa(this.world),this.resolve(!1))):this.phase==="report"&&(this.time-=t,this.time<=0&&(this.mode==="local"&&this.next!==this.active?this.phase="pass":this.ready()))}ready(){this.phase!=="pass"&&this.phase!=="report"||(this.active=this.next,this.turn++,this.phase="aim",this.time=al,this.claim=void 0,this.flick=void 0,this.exits=[],this.tossing&&Object.assign(this.current,this.line(this.active)),this.resetting&&(this.world.anchor=this.bonusOwner))}finishOpening(t){const{first:e,tie:n,pots:s}=Of(this.world,t);this.next=e,this.huntOpen=s>0;const r=this.name(e);this.huntOpen?(this.result=r+(r==="You"?" hunt first":" hunts first"),this.detail=n?"Equal depth. Last tied toss wins.":s===1?"One striker in the pit.":"Deepest in the pit."):(this.result="Qualifying · "+r+" first",this.detail=n?"Tied. Last tied thrower tries to sink first.":"Closest tries to sink first. No captures yet.")}finishQualifying(t){this.hit=this.bonus=!1,this.claim=void 0,!t&&Dn(this.current)?(this.huntOpen=!0,this.next=this.active,this.result="Hunt unlocked",this.detail=this.name()+(this.name()==="You"?" hunt first.":" hunts first.")+" Everyone can hunt now."):(this.result=t?"Time’s up · Qualifying":"Still qualifying",this.detail=this.name(this.next)+(this.name(this.next)==="You"?" try":" tries")+" to sink next. No captures yet.")}capture(){this.claim||!this.hunting||this.challenge||!this.hit||(this.claim=zf(this.sets,this.bank,this.secured,this.targetIndex,this.active),this.leftOn(0)===1&&this.leftOn(1)===3&&(this.comeback=!0))}end(t,e,n){this.winner=t,this.phase="end",this.result=e,this.detail=n}resolve(t){const e=this.active,n=1-e,s=this.current;if(this.challenge){if(this.left--,this.trial===2?this.hit&&this.bankFirst:Dn(s)&&this.spinReady(0)){this.end(0,"Trick shot!",ai[this.trial].title);return}if(!this.left){this.end(1,"Out of flicks",ai[this.trial].task);return}(this.trial===2||Dn(s))&&(this.world=Jc(this.trial,this.daily,this.world.arena)),this.result=this.left===1?"One flick left":"Two flicks left",this.detail=ai[this.trial].task,this.next=0,this.phase="report",this.time=1.4;return}this.next=n;let r=1.2;if(this.resetting)this.next=this.bonusOwner,this.bonusOwner=-1,this.bonus=!0,this.result=this.mode!=="local"&&!this.next?"Your bonus turn!":this.name(this.next)+" · Bonus turn!",this.detail="Return settled. Play from the new positions.",r=1.52;else if(this.opening)this.toss++,this.opening?(this.result=t?"Time’s up":Dn(s)?"In the pit":"Toss settled",this.detail=n===0&&this.mode!=="local"?"Your toss next.":this.name(n)+" to toss."):(this.finishOpening([this.starter,1-this.starter]),r=2);else if(this.qualifying)this.finishQualifying(t),r=1.82;else if(this.hunting&&this.hit&&!t){if(this.capture(),this.leftOn(n)===0){this.world.balls[n].live=!1,this.end(e,this.mode==="lesson"?"Lesson complete":this.name(e)+(this.mode!=="local"&&!e?" win!":" wins!"),"Final striker captured");return}this.closeHit=bn(s,this.world.balls[n])<=hc,this.usedSpan=!1,Dn(this.world.balls[n])?(this.bonusOwner=e,this.result="Pit reset",this.detail="One claimed. "+this.name(n)+" must toss before the bonus shot.",r=2.15):(this.bonus=!0,this.next=e,this.result=(this.ai||this.mode==="local"?this.name()+" · ":"")+"Bonus turn!",this.detail=this.ai?this.bank[n].length?"Your rival secured one bank marble.":"Your bank is empty. One more hit ends the match.":this.bank[n].length?"One bank marble claimed. Shoot again.":"Bank empty. One more hit wins.",r=1.52)}else this.result=t?"Time’s up":"Missed",this.detail=n===0&&this.mode!=="local"?"Your turn to hunt.":this.name(n)+" to hunt.";this.exits.length&&(this.detail+=" Out of bounds. Returned to the nearest edge.",r+=.75),this.phase="report",this.time=r}}function dd(i,t,e,n){const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296);if(i.resetting)return{power:.53+t*.055,angle:i.bearing+(i.current.x<0?1:-1)*(.69+s()*.23),loft:.18,side:0,roll:0};if(i.mode==="lesson"&&!i.qualifying)return{power:i.opening?.39:.18,angle:i.bearing+(i.opening?.19:1.65),loft:i.opening?.25:0,side:0,roll:0};const r=bn(i.current,i.target),o=i.hunting,a=Ku(i.world.arena??0,i.current,i.target),l=Math.sqrt(2*(a+.11)*r),c=td(l)+.016,h=e===0?1:e===1?-1:0;let f=-1/0,u={power:c,angle:i.bearing,loft:0,side:0,roll:0};for(let v=0;v<9+t*6;v++){const p=v>=4&&(e===2||v%3===0)?(s()-.5)*(e===2?1.5:1):0,d=l>Ef*.98?1:o?.28*h:-.11+.18*h,_=i.opening?Ot(.31+.13*h+(s()-.5)*.29):0,x=o?.22+h*.06:d*-.14,M=Ot(c+x+(v===0?0:(s()-.5)*.23),.14,1),y=i.bearing-p*Ot(.076*r,.09,.48)+(v===0?0:(s()-.5)*.22),w={power:M,angle:y,side:p,roll:d,loft:_},A=Nf(i.world,i.striker,w,!1),L=A.balls[i.striker],S=A.balls[i.targetIndex],E=bn(L,S),D=i.qualifying?(A.pot?100:0)-li(L)*4-Math.abs(M-c)*2:o?(A.targets.length?90+A.targets.length*4:0)-E+M*(e===0?2:.36):(A.pot?70:0)-Math.abs(li(L)-_e)*2-Math.abs(M-c-x)*7-(Dn(S)?24:0)-(A.hit&&e===1?3:0),q=(i.toss===1&&ud({...i.world,balls:A.balls},i.starter)===i.active?95:0)+D+(i.qualifying?-.33*Math.abs(p):e===2?Math.abs(p)*.53+(o?0:E*.12):-.32*Math.abs(p));q>f&&(u=w,f=q)}const m=()=>s()+s()-1;return u.angle+=m()*[.49,.28,.175][t]*(o?.86:1),u.power=Ot(u.power+m()*[.25,.15,.1][t],.14,1),u}const fc="180",pd=0,Qc=1,md=2,Hf=1,gd=2,vi=3,Xi=0,pn=1,Ke=2,Hi=0,Ys=1,ol=2,th=3,eh=4,vd=5,rs=100,_d=101,xd=102,Md=103,yd=104,bd=200,Sd=201,Ed=202,wd=203,ll=204,cl=205,Td=206,Ad=207,Rd=208,Cd=209,Pd=210,Ld=211,Id=212,Dd=213,Ud=214,hl=0,fl=1,ul=2,Js=3,dl=4,pl=5,ml=6,gl=7,uc=0,Nd=1,kd=2,Vi=0,Fd=1,Od=2,zd=3,Bd=4,Hd=5,Vd=6,Gd=7,Vf=300,Qs=301,tr=302,vl=303,_l=304,ao=306,xl=1e3,hs=1001,Ml=1002,Sn=1003,Wd=1004,ia=1005,Nn=1006,go=1007,fs=1008,ci=1009,Gf=1010,Wf=1011,Fr=1012,dc=1013,vs=1014,si=1015,Zr=1016,pc=1017,mc=1018,Or=1020,$f=35902,Xf=35899,qf=1021,Yf=1022,Xn=1023,zr=1026,Br=1027,gc=1028,vc=1029,jf=1030,_c=1031,xc=1033,ka=33776,Fa=33777,Oa=33778,za=33779,yl=35840,bl=35841,Sl=35842,El=35843,wl=36196,Tl=37492,Al=37496,Rl=37808,Cl=37809,Pl=37810,Ll=37811,Il=37812,Dl=37813,Ul=37814,Nl=37815,kl=37816,Fl=37817,Ol=37818,zl=37819,Bl=37820,Hl=37821,Vl=36492,Gl=36494,Wl=36495,$l=36283,Xl=36284,ql=36285,Yl=36286,$d=3200,Xd=3201,Zf=0,qd=1,Oi="",cn="srgb",er="srgb-linear",qa="linear",de="srgb",bs=7680,nh=519,Yd=512,jd=513,Zd=514,Kf=515,Kd=516,Jd=517,Qd=518,t0=519,jl=35044,yi=35048,ih="300 es",ri=2e3,Ya=2001;class rr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vo=Math.PI/180,Zl=180/Math.PI;function Gi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function e0(i,t){return(i%t+t)%t}function _o(i,t,e){return(1-e)*i+e*t}function ni(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Jt{constructor(t=0,e=0){Jt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const u=r[o+0],m=r[o+1],v=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=v,t[e+3]=g;return}if(f!==g||l!==u||c!==m||h!==v){let p=1-a;const d=l*u+c*m+h*v+f*g,_=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const y=Math.sqrt(x),w=Math.atan2(y,d*_);p=Math.sin(p*w)/y,a=Math.sin(a*w)/y}const M=a*_;if(l=l*p+u*M,c=c*p+m*M,h=h*p+v*M,f=f*p+g*M,p===1-a){const y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],m=r[o+2],v=r[o+3];return t[e]=a*v+h*f+l*m-c*u,t[e+1]=l*v+h*u+c*f-a*m,t[e+2]=c*v+h*m+a*u-l*f,t[e+3]=h*v-a*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),m=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*m*v,this._y=c*m*f-u*h*v,this._z=c*h*v+u*m*f,this._w=c*h*f-u*m*v;break;case"YXZ":this._x=u*h*f+c*m*v,this._y=c*m*f-u*h*v,this._z=c*h*v-u*m*f,this._w=c*h*f+u*m*v;break;case"ZXY":this._x=u*h*f-c*m*v,this._y=c*m*f+u*h*v,this._z=c*h*v+u*m*f,this._w=c*h*f-u*m*v;break;case"ZYX":this._x=u*h*f-c*m*v,this._y=c*m*f+u*h*v,this._z=c*h*v-u*m*f,this._w=c*h*f+u*m*v;break;case"YZX":this._x=u*h*f+c*m*v,this._y=c*m*f+u*h*v,this._z=c*h*v-u*m*f,this._w=c*h*f-u*m*v;break;case"XZY":this._x=u*h*f-c*m*v,this._y=c*m*f-u*h*v,this._z=c*h*v+u*m*f,this._w=c*h*f+u*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>f){const m=2*Math.sqrt(1+n-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){const m=2*Math.sqrt(1+a-n-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{constructor(t=0,e=0,n=0){j.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xo.copy(this).projectOnVector(t),this.sub(xo)}reflect(t){return this.sub(xo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xo=new j,sh=new oi;class Qt{constructor(t,e,n,s,r,o,a,l,c){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],v=n[8],g=s[0],p=s[3],d=s[6],_=s[1],x=s[4],M=s[7],y=s[2],w=s[5],A=s[8];return r[0]=o*g+a*_+l*y,r[3]=o*p+a*x+l*w,r[6]=o*d+a*M+l*A,r[1]=c*g+h*_+f*y,r[4]=c*p+h*x+f*w,r[7]=c*d+h*M+f*A,r[2]=u*g+m*_+v*y,r[5]=u*p+m*x+v*w,r[8]=u*d+m*M+v*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,m=c*r-o*l,v=e*f+n*u+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=f*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=u*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=m*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Mo.makeScale(t,e)),this}rotate(t){return this.premultiply(Mo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Mo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Mo=new Qt;function Jf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ja(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function n0(){const i=ja("canvas");return i.style.display="block",i}const rh={};function Hr(i){i in rh||(rh[i]=!0,console.warn(i))}function i0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const ah=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function s0(){const i={enabled:!0,workingColorSpace:er,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[er]:{primaries:t,whitePoint:n,transfer:qa,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:de,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}const ae=s0();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ss;class r0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=ja("canvas")),Ss.width=t.width,Ss.height=t.height;const s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ja("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let a0=0;class Mc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yo(s[o].image)):r.push(yo(s[o]))}else r=yo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function yo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?r0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let o0=0;const bo=new j;class qe extends rr{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,n=hs,s=hs,r=Nn,o=fs,a=Xn,l=ci,c=qe.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Gi(),this.name="",this.source=new Mc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xl:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case Ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xl:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case Ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Vf;qe.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,e=0,n=0,s=1){Le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],v=l[9],g=l[2],p=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(v+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(m+1)/2,y=(d+1)/2,w=(h+u)/4,A=(f+g)/4,L=(v+p)/4;return x>M&&x>y?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=A/n):M>y?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=L/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=A/r,s=L/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-v)*(p-v)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-v)/_,this.y=(f-g)/_,this.z=(u-h)/_,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class l0 extends rr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new qe(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Mc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _s extends l0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Qf extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class c0 extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ms{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),ra.subVectors(this.max,ur),Es.subVectors(t.a,ur),ws.subVectors(t.b,ur),Ts.subVectors(t.c,ur),Ri.subVectors(ws,Es),Ci.subVectors(Ts,ws),Zi.subVectors(Es,Ts);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Zi.z,Zi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Zi.z,0,-Zi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Zi.y,Zi.x,0];return!So(e,Es,ws,Ts,ra)||(e=[1,0,0,0,1,0,0,0,1],!So(e,Es,ws,Ts,ra))?!1:(aa.crossVectors(Ri,Ci),e=[aa.x,aa.y,aa.z],So(e,Es,ws,Ts,ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ui=[new j,new j,new j,new j,new j,new j,new j,new j],Fn=new j,sa=new Ms,Es=new j,ws=new j,Ts=new j,Ri=new j,Ci=new j,Zi=new j,ur=new j,ra=new j,aa=new j,Ki=new j;function So(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);const a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const h0=new Ms,dr=new j,Eo=new j;class Kr{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):h0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);const e=dr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Eo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(Eo)),this.expandByPoint(dr.copy(t.center).sub(Eo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const di=new j,wo=new j,oa=new j,Pi=new j,To=new j,la=new j,Ao=new j;class f0{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wo.copy(t).add(e).multiplyScalar(.5),oa.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(wo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(oa),a=Pi.dot(this.direction),l=-Pi.dot(oa),c=Pi.lengthSq(),h=Math.abs(1-o*o);let f,u,m,v;if(h>0)if(f=o*l-a,u=o*a-l,v=r*h,f>=0)if(u>=-v)if(u<=v){const g=1/h;f*=g,u*=g,m=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;else u<=-v?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=v?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wo).addScaledVector(oa,u),m}intersectSphere(t,e){di.subVectors(t.center,this.origin);const n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){To.subVectors(e,t),la.subVectors(n,t),Ao.crossVectors(To,la);let o=this.direction.dot(Ao),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,t);const l=a*this.direction.dot(la.crossVectors(Pi,la));if(l<0)return null;const c=a*this.direction.dot(To.cross(Pi));if(c<0||l+c>o)return null;const h=-a*Pi.dot(Ao);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,e,n,s,r,o,a,l,c,h,f,u,m,v,g,p){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,m,v,g,p)}set(t,e,n,s,r,o,a,l,c,h,f,u,m,v,g,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=v,d[11]=g,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=o*h,m=o*f,v=a*h,g=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+v*c,e[5]=u-g*c,e[9]=-a*l,e[2]=g-u*c,e[6]=v+m*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,m=l*f,v=c*h,g=c*f;e[0]=u+g*a,e[4]=v*a-m,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-v,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,m=l*f,v=c*h,g=c*f;e[0]=u-g*a,e[4]=-o*f,e[8]=v+m*a,e[1]=m+v*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,m=o*f,v=a*h,g=a*f;e[0]=l*h,e[4]=v*c-m,e[8]=u*c+g,e[1]=l*f,e[5]=g*c+u,e[9]=m*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,m=o*c,v=a*l,g=a*c;e[0]=l*h,e[4]=g-u*f,e[8]=v*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*f+v,e[10]=u-g*f}else if(t.order==="XZY"){const u=o*l,m=o*c,v=a*l,g=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+g,e[5]=o*h,e[9]=m*f-v,e[2]=v*f-m,e[6]=a*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(u0,t,d0)}lookAt(t,e,n){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Li.crossVectors(n,vn),Li.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Li.crossVectors(n,vn)),Li.normalize(),ca.crossVectors(vn,Li),s[0]=Li.x,s[4]=ca.x,s[8]=vn.x,s[1]=Li.y,s[5]=ca.y,s[9]=vn.y,s[2]=Li.z,s[6]=ca.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],v=n[2],g=n[6],p=n[10],d=n[14],_=n[3],x=n[7],M=n[11],y=n[15],w=s[0],A=s[4],L=s[8],S=s[12],E=s[1],D=s[5],V=s[9],q=s[13],J=s[2],tt=s[6],F=s[10],X=s[14],G=s[3],b=s[7],R=s[11],P=s[15];return r[0]=o*w+a*E+l*J+c*G,r[4]=o*A+a*D+l*tt+c*b,r[8]=o*L+a*V+l*F+c*R,r[12]=o*S+a*q+l*X+c*P,r[1]=h*w+f*E+u*J+m*G,r[5]=h*A+f*D+u*tt+m*b,r[9]=h*L+f*V+u*F+m*R,r[13]=h*S+f*q+u*X+m*P,r[2]=v*w+g*E+p*J+d*G,r[6]=v*A+g*D+p*tt+d*b,r[10]=v*L+g*V+p*F+d*R,r[14]=v*S+g*q+p*X+d*P,r[3]=_*w+x*E+M*J+y*G,r[7]=_*A+x*D+M*tt+y*b,r[11]=_*L+x*V+M*F+y*R,r[15]=_*S+x*q+M*X+y*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],v=t[3],g=t[7],p=t[11],d=t[15];return v*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*m-n*l*m)+g*(+e*l*m-e*c*u+r*o*u-s*o*m+s*c*h-r*l*h)+p*(+e*c*f-e*a*m-r*o*f+n*o*m+r*a*h-n*c*h)+d*(-s*a*h-e*l*f+e*a*u+s*o*f-n*o*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],v=t[12],g=t[13],p=t[14],d=t[15],_=f*p*c-g*u*c+g*l*m-a*p*m-f*l*d+a*u*d,x=v*u*c-h*p*c-v*l*m+o*p*m+h*l*d-o*u*d,M=h*g*c-v*f*c+v*a*m-o*g*m-h*a*d+o*f*d,y=v*f*l-h*g*l-v*a*u+o*g*u+h*a*p-o*f*p,w=e*_+n*x+s*M+r*y;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=_*A,t[1]=(g*u*r-f*p*r-g*s*m+n*p*m+f*s*d-n*u*d)*A,t[2]=(a*p*r-g*l*r+g*s*c-n*p*c-a*s*d+n*l*d)*A,t[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*m-n*l*m)*A,t[4]=x*A,t[5]=(h*p*r-v*u*r+v*s*m-e*p*m-h*s*d+e*u*d)*A,t[6]=(v*l*r-o*p*r-v*s*c+e*p*c+o*s*d-e*l*d)*A,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*m+e*l*m)*A,t[8]=M*A,t[9]=(v*f*r-h*g*r-v*n*m+e*g*m+h*n*d-e*f*d)*A,t[10]=(o*g*r-v*a*r+v*n*c-e*g*c-o*n*d+e*a*d)*A,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*m-e*a*m)*A,t[12]=y*A,t[13]=(h*g*s-v*f*s+v*n*u-e*g*u-h*n*p+e*f*p)*A,t[14]=(v*a*s-o*g*s-v*n*l+e*g*l+o*n*p-e*a*p)*A,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*u+e*a*u)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,m=r*h,v=r*f,g=o*h,p=o*f,d=a*f,_=l*c,x=l*h,M=l*f,y=n.x,w=n.y,A=n.z;return s[0]=(1-(g+d))*y,s[1]=(m+M)*y,s[2]=(v-x)*y,s[3]=0,s[4]=(m-M)*w,s[5]=(1-(u+d))*w,s[6]=(p+_)*w,s[7]=0,s[8]=(v+x)*A,s[9]=(p-_)*A,s[10]=(1-(u+g))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=As.set(s[0],s[1],s[2]).length();const o=As.set(s[4],s[5],s[6]).length(),a=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);const c=1/r,h=1/o,f=1/a;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=f,On.elements[9]*=f,On.elements[10]*=f,e.setFromRotationMatrix(On),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ri,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s);let v,g;if(l)v=r/(o-r),g=o*r/(o-r);else if(a===ri)v=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ya)v=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ri,l=!1){const c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s);let v,g;if(l)v=1/(o-r),g=o/(o-r);else if(a===ri)v=-2/(o-r),g=-(o+r)/(o-r);else if(a===Ya)v=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const As=new j,On=new Me,u0=new j(0,0,0),d0=new j(1,1,1),Li=new j,ca=new j,vn=new j,lh=new Me,ch=new oi;class hi{constructor(t=0,e=0,n=0,s=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ch.setFromEuler(this),this.setFromQuaternion(ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class tu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let p0=0;const hh=new j,Rs=new oi,pi=new Me,ha=new j,pr=new j,m0=new j,g0=new oi,fh=new j(1,0,0),uh=new j(0,1,0),dh=new j(0,0,1),ph={type:"added"},v0={type:"removed"},Cs={type:"childadded",child:null},Ro={type:"childremoved",child:null};class Ye extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ye.DEFAULT_UP.clone();const t=new j,e=new hi,n=new oi,s=new j(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Qt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(fh,t)}rotateY(t){return this.rotateOnAxis(uh,t)}rotateZ(t){return this.rotateOnAxis(dh,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fh,t)}translateY(t){return this.translateOnAxis(uh,t)}translateZ(t){return this.translateOnAxis(dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ha.copy(t):ha.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(pr,ha,this.up):pi.lookAt(ha,pr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(pi),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ph),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(v0),Ro.child=t,this.dispatchEvent(Ro),Ro.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ph),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,m0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,g0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),m=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ye.DEFAULT_UP=new j(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new j,mi=new j,Co=new j,gi=new j,Ps=new j,Ls=new j,mh=new j,Po=new j,Lo=new j,Io=new j,Do=new Le,Uo=new Le,No=new Le;class Un{constructor(t=new j,e=new j,n=new j){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),mi.subVectors(n,e),Co.subVectors(t,e);const o=zn.dot(zn),a=zn.dot(mi),l=zn.dot(Co),c=mi.dot(mi),h=mi.dot(Co),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,m=(c*l-a*h)*u,v=(o*h-a*l)*u;return r.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(o,gi.y),l.addScaledVector(a,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Do.setScalar(0),Uo.setScalar(0),No.setScalar(0),Do.fromBufferAttribute(t,e),Uo.fromBufferAttribute(t,n),No.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Do,r.x),o.addScaledVector(Uo,r.y),o.addScaledVector(No,r.z),o}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),mi.subVectors(t,e),zn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),zn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ps.subVectors(s,n),Ls.subVectors(r,n),Po.subVectors(t,n);const l=Ps.dot(Po),c=Ls.dot(Po);if(l<=0&&c<=0)return e.copy(n);Lo.subVectors(t,s);const h=Ps.dot(Lo),f=Ls.dot(Lo);if(h>=0&&f<=h)return e.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ps,o);Io.subVectors(t,r);const m=Ps.dot(Io),v=Ls.dot(Io);if(v>=0&&m<=v)return e.copy(r);const g=m*c-l*v;if(g<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(Ls,a);const p=h*v-m*f;if(p<=0&&f-h>=0&&m-v>=0)return mh.subVectors(r,s),a=(f-h)/(f-h+(m-v)),e.copy(s).addScaledVector(mh,a);const d=1/(p+g+u);return o=g*d,a=u*d,e.copy(n).addScaledVector(Ps,o).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},fa={h:0,s:0,l:0};function ko(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=e0(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ko(o,r,t+1/3),this.g=ko(o,r,t),this.b=ko(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){const n=eu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return ae.workingToColorSpace(en.copy(this),t),Math.round(ie(en.r*255,0,255))*65536+Math.round(ie(en.g*255,0,255))*256+Math.round(ie(en.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(en.copy(this),e);const n=en.r,s=en.g,r=en.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=cn){ae.workingToColorSpace(en.copy(this),t);const e=en.r,n=en.g,s=en.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(fa);const n=_o(Ii.h,fa.h,e),s=_o(Ii.s,fa.s,e),r=_o(Ii.l,fa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new Kt;Kt.NAMES=eu;let _0=0;class ar extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=Ys,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(n.blending=this.blending),this.side!==Xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ll&&(n.blendSrc=this.blendSrc),this.blendDst!==cl&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class qn extends ar{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ze=new j,ua=new Jt;let x0=0;class Ie{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jl,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ua.fromBufferAttribute(this,e),ua.applyMatrix3(t),this.setXY(e,ua.x,ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jl&&(t.usage=this.usage),t}}class nu extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class iu extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}}let M0=0;const Rn=new Me,Fo=new Ye,Is=new j,_n=new Ms,mr=new Ms,$e=new j;class Be extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jf(t)?iu:nu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return Fo.lookAt(t),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];mr.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(_n.min,mr.min),_n.expandByPoint($e),$e.addVectors(_n.max,mr.max),_n.expandByPoint($e)):(_n.expandByPoint(mr.min),_n.expandByPoint(mr.max))}_n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$e.fromBufferAttribute(a,c),l&&(Is.fromBufferAttribute(t,c),$e.add(Is)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new j,l[L]=new j;const c=new j,h=new j,f=new j,u=new Jt,m=new Jt,v=new Jt,g=new j,p=new j;function d(L,S,E){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,E),u.fromBufferAttribute(r,L),m.fromBufferAttribute(r,S),v.fromBufferAttribute(r,E),h.sub(c),f.sub(c),m.sub(u),v.sub(u);const D=1/(m.x*v.y-v.x*m.y);isFinite(D)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(D),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(D),a[L].add(g),a[S].add(g),a[E].add(g),l[L].add(p),l[S].add(p),l[E].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,S=_.length;L<S;++L){const E=_[L],D=E.start,V=E.count;for(let q=D,J=D+V;q<J;q+=3)d(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const x=new j,M=new j,y=new j,w=new j;function A(L){y.fromBufferAttribute(s,L),w.copy(y);const S=a[L];x.copy(S),x.sub(y.multiplyScalar(y.dot(S))).normalize(),M.crossVectors(w,S);const D=M.dot(l[L])<0?-1:1;o.setXYZW(L,x.x,x.y,x.z,D)}for(let L=0,S=_.length;L<S;++L){const E=_[L],D=E.start,V=E.count;for(let q=D,J=D+V;q<J;q+=3)A(t.getX(q+0)),A(t.getX(q+1)),A(t.getX(q+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const s=new j,r=new j,o=new j,a=new j,l=new j,c=new j,h=new j,f=new j;if(t)for(let u=0,m=t.count;u<m;u+=3){const v=t.getX(u+0),g=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h);let m=0,v=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?m=l[g]*a.data.stride+a.offset:m=l[g]*h;for(let d=0;d<h;d++)u[v++]=c[m++]}return new Ie(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){const u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gh=new Me,Ji=new f0,da=new Kr,vh=new j,pa=new j,ma=new j,ga=new j,Oo=new j,va=new j,_h=new j,_a=new j;class xe extends Ye{constructor(t=new Be,e=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],f=r[l];h!==0&&(Oo.fromBufferAttribute(f,t),o?va.addScaledVector(Oo,h):va.addScaledVector(Oo.sub(e),h))}e.add(va)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(da.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(da,vh)===null||Ji.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(gh.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(gh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=u.length;v<g;v++){const p=u[v],d=o[p.materialIndex],_=Math.max(p.start,m.start),x=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let M=_,y=x;M<y;M+=3){const w=a.getX(M),A=a.getX(M+1),L=a.getX(M+2);s=xa(this,d,t,n,c,h,f,w,A,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let p=v,d=g;p<d;p+=3){const _=a.getX(p),x=a.getX(p+1),M=a.getX(p+2);s=xa(this,o,t,n,c,h,f,_,x,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,g=u.length;v<g;v++){const p=u[v],d=o[p.materialIndex],_=Math.max(p.start,m.start),x=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=_,y=x;M<y;M+=3){const w=M,A=M+1,L=M+2;s=xa(this,d,t,n,c,h,f,w,A,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let p=v,d=g;p<d;p+=3){const _=p,x=p+1,M=p+2;s=xa(this,o,t,n,c,h,f,_,x,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function y0(i,t,e,n,s,r,o,a){let l;if(t.side===pn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Xi,a),l===null)return null;_a.copy(a),_a.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(_a);return c<e.near||c>e.far?null:{distance:c,point:_a.clone(),object:i}}function xa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,pa),i.getVertexPosition(l,ma),i.getVertexPosition(c,ga);const h=y0(i,t,e,n,pa,ma,ga,_h);if(h){const f=new j;Un.getBarycoord(_h,pa,ma,ga,f),s&&(h.uv=Un.getInterpolatedAttribute(s,a,l,c,f,new Jt)),r&&(h.uv1=Un.getInterpolatedAttribute(r,a,l,c,f,new Jt)),o&&(h.normal=Un.getInterpolatedAttribute(o,a,l,c,f,new j),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new j,materialIndex:0};Un.getNormal(pa,ma,ga,u.normal),h.face=u,h.barycoord=f}return h}class or extends Be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],f=[];let u=0,m=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(f,2));function v(g,p,d,_,x,M,y,w,A,L,S){const E=M/A,D=y/L,V=M/2,q=y/2,J=w/2,tt=A+1,F=L+1;let X=0,G=0;const b=new j;for(let R=0;R<F;R++){const P=R*D-q;for(let H=0;H<tt;H++){const O=H*E-V;b[g]=O*_,b[p]=P*x,b[d]=J,c.push(b.x,b.y,b.z),b[g]=0,b[p]=0,b[d]=w>0?1:-1,h.push(b.x,b.y,b.z),f.push(H/A),f.push(1-R/L),X+=1}}for(let R=0;R<L;R++)for(let P=0;P<A;P++){const H=u+P+tt*R,O=u+P+tt*(R+1),$=u+(P+1)+tt*(R+1),Y=u+(P+1)+tt*R;l.push(H,O,Y),l.push(O,$,Y),G+=6}a.addGroup(m,G,S),m+=G,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new or(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function nr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function on(i){const t={};for(let e=0;e<i.length;e++){const n=nr(i[e]);for(const s in n)t[s]=n[s]}return t}function b0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function su(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const S0={clone:nr,merge:on};var E0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ti extends ar{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E0,this.fragmentShader=w0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=b0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ru extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new j,xh=new Jt,Mh=new Jt;class In extends ru{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zl*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,xh,Mh),e.subVectors(Mh,xh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ds=-90,Us=1;class T0 extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new In(Ds,Us,t,e);s.layers=this.layers,this.add(s);const r=new In(Ds,Us,t,e);r.layers=this.layers,this.add(r);const o=new In(Ds,Us,t,e);o.layers=this.layers,this.add(o);const a=new In(Ds,Us,t,e);a.layers=this.layers,this.add(a);const l=new In(Ds,Us,t,e);l.layers=this.layers,this.add(l);const c=new In(Ds,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class au extends qe{constructor(t=[],e=Qs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class A0 extends _s{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new au(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new or(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Hi});r.uniforms.tEquirect.value=e;const o=new xe(s,r),a=e.minFilter;return e.minFilter===fs&&(e.minFilter=Nn),new T0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Ma extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const R0={type:"move"};class zo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ma,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ma,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ma,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const p=e.getJointPose(g,n),d=this._getHandJoint(c,g);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,v=.005;c.inputState.pinching&&u>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(R0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ma;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Za{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new Za(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class yh extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class C0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jl,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const rn=new j;class Ka{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ni(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ni(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ni(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ni(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ka(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ou extends ar{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ns;const gr=new j,ks=new j,Fs=new j,Os=new Jt,vr=new Jt,lu=new Me,ya=new j,_r=new j,ba=new j,bh=new Jt,Bo=new Jt,Sh=new Jt;class P0 extends Ye{constructor(t=new ou){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new Be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new C0(e,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new Ka(n,3,0,!1)),Ns.setAttribute("uv",new Ka(n,2,3,!1))}this.geometry=Ns,this.material=t,this.center=new Jt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),lu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Fs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Sa(ya.set(-.5,-.5,0),Fs,o,ks,s,r),Sa(_r.set(.5,-.5,0),Fs,o,ks,s,r),Sa(ba.set(.5,.5,0),Fs,o,ks,s,r),bh.set(0,0),Bo.set(1,0),Sh.set(1,1);let a=t.ray.intersectTriangle(ya,_r,ba,!1,gr);if(a===null&&(Sa(_r.set(-.5,.5,0),Fs,o,ks,s,r),Bo.set(0,1),a=t.ray.intersectTriangle(ya,ba,_r,!1,gr),a===null))return;const l=t.ray.origin.distanceTo(gr);l<t.near||l>t.far||e.push({distance:l,point:gr.clone(),uv:Un.getInterpolation(gr,ya,_r,ba,bh,Bo,Sh,new Jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Sa(i,t,e,n,s,r){Os.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(vr.x=r*Os.x-s*Os.y,vr.y=s*Os.x+r*Os.y):vr.copy(Os),i.copy(t),i.x+=vr.x,i.y+=vr.y,i.applyMatrix4(lu)}class cu extends qe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Sn,h=Sn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Eh extends Ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const zs=new Me,wh=new Me,Ea=[],Th=new Ms,L0=new Me,xr=new xe,Mr=new Kr;class I0 extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Eh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,L0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),Th.copy(t.boundingBox).applyMatrix4(zs),this.boundingBox.union(Th)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),Mr.copy(t.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),wh.multiplyMatrices(n,zs),xr.matrixWorld=wh,xr.raycast(t,Ea);for(let o=0,a=Ea.length;o<a;o++){const l=Ea[o];l.instanceId=r,l.object=this,e.push(l)}Ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Eh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cu(new Float32Array(s*this.count),s,this.count,gc,si));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ho=new j,D0=new j,U0=new Qt;class Mi{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ho.subVectors(n,e).cross(D0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ho),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||U0.getNormalMatrix(t),s=this.coplanarPoint(Ho).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qi=new Kr,N0=new Jt(.5,.5),wa=new j;class yc{constructor(t=new Mi,e=new Mi,n=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],v=r[8],g=r[9],p=r[10],d=r[11],_=r[12],x=r[13],M=r[14],y=r[15];if(s[0].setComponents(c-o,m-h,d-v,y-_).normalize(),s[1].setComponents(c+o,m+h,d+v,y+_).normalize(),s[2].setComponents(c+a,m+f,d+g,y+x).normalize(),s[3].setComponents(c-a,m-f,d-g,y-x).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,m-u,d-p,y-M).normalize();else if(s[4].setComponents(c-l,m-u,d-p,y-M).normalize(),e===ri)s[5].setComponents(c+l,m+u,d+p,y+M).normalize();else if(e===Ya)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);const e=N0.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(wa.x=s.normal.x>0?t.max.x:t.min.x,wa.y=s.normal.y>0?t.max.y:t.min.y,wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class bc extends qe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hu extends qe{constructor(t,e,n=vs,s,r,o,a=Sn,l=Sn,c,h=zr,f=1){if(h!==zr&&h!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class fu extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Gn extends Be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],m=[];let v=0;const g=[],p=n/2;let d=0;_(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(m,2));function _(){const M=new j,y=new j;let w=0;const A=(e-t)/n;for(let L=0;L<=r;L++){const S=[],E=L/r,D=E*(e-t)+t;for(let V=0;V<=s;V++){const q=V/s,J=q*l+a,tt=Math.sin(J),F=Math.cos(J);y.x=D*tt,y.y=-E*n+p,y.z=D*F,f.push(y.x,y.y,y.z),M.set(tt,A,F).normalize(),u.push(M.x,M.y,M.z),m.push(q,1-E),S.push(v++)}g.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){const E=g[S][L],D=g[S+1][L],V=g[S+1][L+1],q=g[S][L+1];(t>0||S!==0)&&(h.push(E,D,q),w+=3),(e>0||S!==r-1)&&(h.push(D,V,q),w+=3)}c.addGroup(d,w,0),d+=w}function x(M){const y=v,w=new Jt,A=new j;let L=0;const S=M===!0?t:e,E=M===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,p*E,0),u.push(0,E,0),m.push(.5,.5),v++;const D=v;for(let V=0;V<=s;V++){const J=V/s*l+a,tt=Math.cos(J),F=Math.sin(J);A.x=S*F,A.y=p*E,A.z=S*tt,f.push(A.x,A.y,A.z),u.push(0,E,0),w.x=tt*.5+.5,w.y=F*.5*E+.5,m.push(w.x,w.y),v++}for(let V=0;V<s;V++){const q=y+V,J=D+V;M===!0?h.push(J,J+1,q):h.push(J+1,J,q),L+=3}c.addGroup(d,L,M===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sc extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const x=new j,M=new j,y=new j;for(let w=0;w<e.length;w+=3)m(e[w+0],x),m(e[w+1],M),m(e[w+2],y),l(x,M,y,_)}function l(_,x,M,y){const w=y+1,A=[];for(let L=0;L<=w;L++){A[L]=[];const S=_.clone().lerp(M,L/w),E=x.clone().lerp(M,L/w),D=w-L;for(let V=0;V<=D;V++)V===0&&L===w?A[L][V]=S:A[L][V]=S.clone().lerp(E,V/D)}for(let L=0;L<w;L++)for(let S=0;S<2*(w-L)-1;S++){const E=Math.floor(S/2);S%2===0?(u(A[L][E+1]),u(A[L+1][E]),u(A[L][E])):(u(A[L][E+1]),u(A[L+1][E+1]),u(A[L+1][E]))}}function c(_){const x=new j;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(_),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){const _=new j;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];const M=p(_)/2/Math.PI+.5,y=d(_)/Math.PI+.5;o.push(M,1-y)}v(),f()}function f(){for(let _=0;_<o.length;_+=6){const x=o[_+0],M=o[_+2],y=o[_+4],w=Math.max(x,M,y),A=Math.min(x,M,y);w>.9&&A<.1&&(x<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),y<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function m(_,x){const M=_*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function v(){const _=new j,x=new j,M=new j,y=new j,w=new Jt,A=new Jt,L=new Jt;for(let S=0,E=0;S<r.length;S+=9,E+=6){_.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),w.set(o[E+0],o[E+1]),A.set(o[E+2],o[E+3]),L.set(o[E+4],o[E+5]),y.copy(_).add(x).add(M).divideScalar(3);const D=p(y);g(w,E+0,_,D),g(A,E+2,x,D),g(L,E+4,M,D)}}function g(_,x,M,y){y<0&&_.x===1&&(o[x]=_.x-1),M.x===0&&M.z===0&&(o[x]=y/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sc(t.vertices,t.indices,t.radius,t.details)}}class Ec extends Sc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ec(t.radius,t.detail)}}class Jr extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,m=[],v=[],g=[],p=[];for(let d=0;d<h;d++){const _=d*u-o;for(let x=0;x<c;x++){const M=x*f-r;v.push(M,-_,0),g.push(0,0,1),p.push(x/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){const x=_+c*d,M=_+c*(d+1),y=_+1+c*(d+1),w=_+1+c*d;m.push(x,M,w),m.push(M,y,w)}this.setIndex(m),this.setAttribute("position",new he(v,3)),this.setAttribute("normal",new he(g,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jr(t.width,t.height,t.widthSegments,t.heightSegments)}}class wc extends Be{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let f=t;const u=(e-t)/s,m=new j,v=new Jt;for(let g=0;g<=s;g++){for(let p=0;p<=n;p++){const d=r+p/n*o;m.x=f*Math.cos(d),m.y=f*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),v.x=(m.x/e+1)/2,v.y=(m.y/e+1)/2,h.push(v.x,v.y)}f+=u}for(let g=0;g<s;g++){const p=g*(n+1);for(let d=0;d<n;d++){const _=d+p,x=_,M=_+n+1,y=_+n+2,w=_+1;a.push(x,M,w),a.push(M,y,w)}}this.setIndex(a),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class oo extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new j,u=new j,m=[],v=[],g=[],p=[];for(let d=0;d<=n;d++){const _=[],x=d/n;let M=0;d===0&&o===0?M=.5/e:d===n&&l===Math.PI&&(M=-.5/e);for(let y=0;y<=e;y++){const w=y/e;f.x=-t*Math.cos(s+w*r)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(s+w*r)*Math.sin(o+x*a),v.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),p.push(w+M,1-x),_.push(c++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){const x=h[d][_+1],M=h[d][_],y=h[d+1][_],w=h[d+1][_+1];(d!==0||o>0)&&m.push(x,M,w),(d!==n-1||l<Math.PI)&&m.push(M,y,w)}this.setIndex(m),this.setAttribute("position",new he(v,3)),this.setAttribute("normal",new he(g,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Kl extends ar{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zf,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class k0 extends ar{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class F0 extends ar{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class uu extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class O0 extends uu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Vo=new Me,Ah=new j,Rh=new j;class z0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yc,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ah),Rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rh),e.updateMatrixWorld(),Vo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class du extends ru{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class B0 extends z0{constructor(){super(new du(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class H0 extends uu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new B0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class V0 extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Ch(i,t,e,n){const s=G0(n);switch(e){case qf:return i*t;case gc:return i*t/s.components*s.byteLength;case vc:return i*t/s.components*s.byteLength;case jf:return i*t*2/s.components*s.byteLength;case _c:return i*t*2/s.components*s.byteLength;case Yf:return i*t*3/s.components*s.byteLength;case Xn:return i*t*4/s.components*s.byteLength;case xc:return i*t*4/s.components*s.byteLength;case ka:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oa:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:case El:return Math.max(i,16)*Math.max(t,8)/4;case yl:case Sl:return Math.max(i,8)*Math.max(t,8)/2;case wl:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vl:case Gl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $l:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ql:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function G0(i){switch(i){case ci:case Gf:return{byteLength:1,components:1};case Fr:case Wf:case Zr:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case vs:case dc:case si:return{byteLength:4,components:1};case $f:case Xf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fc);function pu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function W0(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((m,v)=>m.start-v.start);let u=0;for(let m=1;m<f.length;m++){const v=f[u],g=f[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++u,f[u]=g)}f.length=u+1;for(let m=0,v=f.length;m<v;m++){const g=f[m];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var $0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X0=`#ifdef USE_ALPHAHASH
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
#endif`,q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K0=`#ifdef USE_AOMAP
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
#endif`,J0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q0=`#ifdef USE_BATCHING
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
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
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
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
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
} // validated`,mp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gp=`vec3 transformedNormal = objectNormal;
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
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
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
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lp=`#ifdef USE_FOG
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
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Up=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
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
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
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
#endif`,Gp=`struct PhysicalMaterial {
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
}`,Wp=`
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
#endif`,$p=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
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
#endif`,tm=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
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
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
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
#endif`,Em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cm=`float getShadowMask() {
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
}`,Pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$m=`uniform sampler2D t2D;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`#include <common>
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
}`,Km=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 diffuse;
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
}`,a1=`#define LAMBERT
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
}`,o1=`#define LAMBERT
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
}`,l1=`#define MATCAP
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
}`,c1=`#define MATCAP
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
}`,h1=`#define NORMAL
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
}`,f1=`#define NORMAL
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
}`,u1=`#define PHONG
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
}`,d1=`#define PHONG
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
}`,p1=`#define STANDARD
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
}`,m1=`#define STANDARD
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
}`,g1=`#define TOON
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
}`,v1=`#define TOON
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
}`,_1=`uniform float size;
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
}`,x1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,y1=`uniform vec3 color;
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
}`,b1=`uniform float rotation;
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
}`,S1=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:$0,alphahash_pars_fragment:X0,alphamap_fragment:q0,alphamap_pars_fragment:Y0,alphatest_fragment:j0,alphatest_pars_fragment:Z0,aomap_fragment:K0,aomap_pars_fragment:J0,batching_pars_vertex:Q0,batching_vertex:tp,begin_vertex:ep,beginnormal_vertex:np,bsdfs:ip,iridescence_fragment:sp,bumpmap_pars_fragment:rp,clipping_planes_fragment:ap,clipping_planes_pars_fragment:op,clipping_planes_pars_vertex:lp,clipping_planes_vertex:cp,color_fragment:hp,color_pars_fragment:fp,color_pars_vertex:up,color_vertex:dp,common:pp,cube_uv_reflection_fragment:mp,defaultnormal_vertex:gp,displacementmap_pars_vertex:vp,displacementmap_vertex:_p,emissivemap_fragment:xp,emissivemap_pars_fragment:Mp,colorspace_fragment:yp,colorspace_pars_fragment:bp,envmap_fragment:Sp,envmap_common_pars_fragment:Ep,envmap_pars_fragment:wp,envmap_pars_vertex:Tp,envmap_physical_pars_fragment:Fp,envmap_vertex:Ap,fog_vertex:Rp,fog_pars_vertex:Cp,fog_fragment:Pp,fog_pars_fragment:Lp,gradientmap_pars_fragment:Ip,lightmap_pars_fragment:Dp,lights_lambert_fragment:Up,lights_lambert_pars_fragment:Np,lights_pars_begin:kp,lights_toon_fragment:Op,lights_toon_pars_fragment:zp,lights_phong_fragment:Bp,lights_phong_pars_fragment:Hp,lights_physical_fragment:Vp,lights_physical_pars_fragment:Gp,lights_fragment_begin:Wp,lights_fragment_maps:$p,lights_fragment_end:Xp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:jp,logdepthbuf_vertex:Zp,map_fragment:Kp,map_pars_fragment:Jp,map_particle_fragment:Qp,map_particle_pars_fragment:tm,metalnessmap_fragment:em,metalnessmap_pars_fragment:nm,morphinstance_vertex:im,morphcolor_vertex:sm,morphnormal_vertex:rm,morphtarget_pars_vertex:am,morphtarget_vertex:om,normal_fragment_begin:lm,normal_fragment_maps:cm,normal_pars_fragment:hm,normal_pars_vertex:fm,normal_vertex:um,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:gm,iridescence_pars_fragment:vm,opaque_fragment:_m,packing:xm,premultiplied_alpha_fragment:Mm,project_vertex:ym,dithering_fragment:bm,dithering_pars_fragment:Sm,roughnessmap_fragment:Em,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:Am,shadowmap_vertex:Rm,shadowmask_pars_fragment:Cm,skinbase_vertex:Pm,skinning_pars_vertex:Lm,skinning_vertex:Im,skinnormal_vertex:Dm,specularmap_fragment:Um,specularmap_pars_fragment:Nm,tonemapping_fragment:km,tonemapping_pars_fragment:Fm,transmission_fragment:Om,transmission_pars_fragment:zm,uv_pars_fragment:Bm,uv_pars_vertex:Hm,uv_vertex:Vm,worldpos_vertex:Gm,background_vert:Wm,background_frag:$m,backgroundCube_vert:Xm,backgroundCube_frag:qm,cube_vert:Ym,cube_frag:jm,depth_vert:Zm,depth_frag:Km,distanceRGBA_vert:Jm,distanceRGBA_frag:Qm,equirect_vert:t1,equirect_frag:e1,linedashed_vert:n1,linedashed_frag:i1,meshbasic_vert:s1,meshbasic_frag:r1,meshlambert_vert:a1,meshlambert_frag:o1,meshmatcap_vert:l1,meshmatcap_frag:c1,meshnormal_vert:h1,meshnormal_frag:f1,meshphong_vert:u1,meshphong_frag:d1,meshphysical_vert:p1,meshphysical_frag:m1,meshtoon_vert:g1,meshtoon_frag:v1,points_vert:_1,points_frag:x1,shadow_vert:M1,shadow_frag:y1,sprite_vert:b1,sprite_frag:S1},Et={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ti={basic:{uniforms:on([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:on([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:on([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:on([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:on([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:on([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:on([Et.points,Et.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:on([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:on([Et.common,Et.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:on([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:on([Et.sprite,Et.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:on([Et.common,Et.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:on([Et.lights,Et.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ti.physical={uniforms:on([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Ta={r:0,b:0,g:0},ts=new hi,E1=new Me;function w1(i,t,e,n,s,r,o){const a=new Kt(0);let l=r===!0?0:1,c,h,f=null,u=0,m=null;function v(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function g(x){let M=!1;const y=v(x);y===null?d(a,l):y&&y.isColor&&(d(y,1),M=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,M){const y=v(M);y&&(y.isCubeTexture||y.mapping===ao)?(h===void 0&&(h=new xe(new or(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:nr(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(M.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(ts)),h.material.toneMapped=ae.getTransfer(y.colorSpace)!==de,(f!==y||u!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,m=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new xe(new Jr(2,2),new Ti({name:"BackgroundMaterial",uniforms:nr(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ae.getTransfer(y.colorSpace)!==de,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,m=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,M){x.getRGB(Ta,su(i)),n.buffers.color.setClear(Ta.r,Ta.g,Ta.b,M,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),l=M,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(a,l)},render:g,addToRenderList:p,dispose:_}}function T1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(E,D,V,q,J){let tt=!1;const F=f(q,V,D);r!==F&&(r=F,c(r.object)),tt=m(E,q,V,J),tt&&v(E,q,V,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,M(E,D,V,q),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function f(E,D,V){const q=V.wireframe===!0;let J=n[E.id];J===void 0&&(J={},n[E.id]=J);let tt=J[D.id];tt===void 0&&(tt={},J[D.id]=tt);let F=tt[q];return F===void 0&&(F=u(l()),tt[q]=F),F}function u(E){const D=[],V=[],q=[];for(let J=0;J<e;J++)D[J]=0,V[J]=0,q[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:q,object:E,attributes:{},index:null}}function m(E,D,V,q){const J=r.attributes,tt=D.attributes;let F=0;const X=V.getAttributes();for(const G in X)if(X[G].location>=0){const R=J[G];let P=tt[G];if(P===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(P=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(P=E.instanceColor)),R===void 0||R.attribute!==P||P&&R.data!==P.data)return!0;F++}return r.attributesNum!==F||r.index!==q}function v(E,D,V,q){const J={},tt=D.attributes;let F=0;const X=V.getAttributes();for(const G in X)if(X[G].location>=0){let R=tt[G];R===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(R=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(R=E.instanceColor));const P={};P.attribute=R,R&&R.data&&(P.data=R.data),J[G]=P,F++}r.attributes=J,r.attributesNum=F,r.index=q}function g(){const E=r.newAttributes;for(let D=0,V=E.length;D<V;D++)E[D]=0}function p(E){d(E,0)}function d(E,D){const V=r.newAttributes,q=r.enabledAttributes,J=r.attributeDivisors;V[E]=1,q[E]===0&&(i.enableVertexAttribArray(E),q[E]=1),J[E]!==D&&(i.vertexAttribDivisor(E,D),J[E]=D)}function _(){const E=r.newAttributes,D=r.enabledAttributes;for(let V=0,q=D.length;V<q;V++)D[V]!==E[V]&&(i.disableVertexAttribArray(V),D[V]=0)}function x(E,D,V,q,J,tt,F){F===!0?i.vertexAttribIPointer(E,D,V,J,tt):i.vertexAttribPointer(E,D,V,q,J,tt)}function M(E,D,V,q){g();const J=q.attributes,tt=V.getAttributes(),F=D.defaultAttributeValues;for(const X in tt){const G=tt[X];if(G.location>=0){let b=J[X];if(b===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(b=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(b=E.instanceColor)),b!==void 0){const R=b.normalized,P=b.itemSize,H=t.get(b);if(H===void 0)continue;const O=H.buffer,$=H.type,Y=H.bytesPerElement,k=$===i.INT||$===i.UNSIGNED_INT||b.gpuType===dc;if(b.isInterleavedBufferAttribute){const W=b.data,st=W.stride,z=b.offset;if(W.isInstancedInterleavedBuffer){for(let et=0;et<G.locationSize;et++)d(G.location+et,W.meshPerAttribute);E.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let et=0;et<G.locationSize;et++)p(G.location+et);i.bindBuffer(i.ARRAY_BUFFER,O);for(let et=0;et<G.locationSize;et++)x(G.location+et,P/G.locationSize,$,R,st*Y,(z+P/G.locationSize*et)*Y,k)}else{if(b.isInstancedBufferAttribute){for(let W=0;W<G.locationSize;W++)d(G.location+W,b.meshPerAttribute);E.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=b.meshPerAttribute*b.count)}else for(let W=0;W<G.locationSize;W++)p(G.location+W);i.bindBuffer(i.ARRAY_BUFFER,O);for(let W=0;W<G.locationSize;W++)x(G.location+W,P/G.locationSize,$,R,P*Y,P/G.locationSize*W*Y,k)}}else if(F!==void 0){const R=F[X];if(R!==void 0)switch(R.length){case 2:i.vertexAttrib2fv(G.location,R);break;case 3:i.vertexAttrib3fv(G.location,R);break;case 4:i.vertexAttrib4fv(G.location,R);break;default:i.vertexAttrib1fv(G.location,R)}}}}_()}function y(){L();for(const E in n){const D=n[E];for(const V in D){const q=D[V];for(const J in q)h(q[J].object),delete q[J];delete D[V]}delete n[E]}}function w(E){if(n[E.id]===void 0)return;const D=n[E.id];for(const V in D){const q=D[V];for(const J in q)h(q[J].object),delete q[J];delete D[V]}delete n[E.id]}function A(E){for(const D in n){const V=n[D];if(V[E.id]===void 0)continue;const q=V[E.id];for(const J in q)h(q[J].object),delete q[J];delete V[E.id]}}function L(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:y,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:p,disableUnusedAttributes:_}}function A1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v];e.update(m,n,1)}function l(c,h,f,u){if(f===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)o(c[v],h[v],u[v]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g]*u[g];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function R1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Xn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const L=A===Zr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ci&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==si&&!L)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=v>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:y,maxSamples:w}}function C1(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Mi,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){const v=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||v===null||v.length===0||r&&!p)r?h(null):c();else{const _=r?0:n,x=_*4;let M=d.clippingState||null;l.value=M,M=h(v,u,x,m);for(let y=0;y!==x;++y)M[y]=e[y];d.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,v){const g=f!==null?f.length:0;let p=null;if(g!==0){if(p=l.value,v!==!0||p===null){const d=m+g*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<d)&&(p=new Float32Array(d));for(let x=0,M=m;x!==g;++x,M+=4)o.copy(f[x]).applyMatrix4(_,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function P1(i){let t=new WeakMap;function e(o,a){return a===vl?o.mapping=Qs:a===_l&&(o.mapping=tr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===vl||a===_l)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new A0(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ws=4,Ph=[.125,.215,.35,.446,.526,.582],as=20,Go=new du,Lh=new Kt;let Wo=null,$o=0,Xo=0,qo=!1;const is=(1+Math.sqrt(5))/2,Bs=1/is,Ih=[new j(-is,Bs,0),new j(is,Bs,0),new j(-Bs,0,is),new j(Bs,0,is),new j(0,is,-Bs),new j(0,is,Bs),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],L1=new j;class Dh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=L1}=r;Wo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wo,$o,Xo),this._renderer.xr.enabled=qo,t.scissorTest=!1,Aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qs||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Zr,format:Xn,colorSpace:er,depthBuffer:!1},s=Uh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=I1(r)),this._blurMaterial=D1(r,t,e)}return s}_compileMaterial(t){const e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,Go)}_sceneToCubeUV(t,e,n,s,r){const l=new In(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,m=f.toneMapping;f.getClearColor(Lh),f.toneMapping=Vi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const g=new qn({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),p=new xe(new or,g);let d=!1;const _=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,d=!0):(g.color.copy(Lh),d=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):M===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));const y=this._cubeSize;Aa(s,M*y,x>2?y:0,y,y),f.setRenderTarget(s),d&&f.render(p,l),f.render(t,l)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=m,f.autoClear=u,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Qs||t.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Aa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Go)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ih[(s-r-1)%Ih.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new xe(this._lodPlanes[s],c),u=c.uniforms,m=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*as-1),g=r/v,p=isFinite(r)?1+Math.floor(h*g):as;p>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${as}`);const d=[];let _=0;for(let A=0;A<as;++A){const L=A/g,S=Math.exp(-L*L/2);d.push(S),A===0?_+=S:A<p&&(_+=2*S)}for(let A=0;A<d.length;A++)d[A]=d[A]/_;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=v,u.mipInt.value=x-n;const M=this._sizeLods[s],y=3*M*(s>x-Ws?s-x+Ws:0),w=4*(this._cubeSize-M);Aa(e,y,w,3*M,2*M),l.setRenderTarget(e),l.render(f,Go)}}function I1(i){const t=[],e=[],n=[];let s=i;const r=i-Ws+1+Ph.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ws?l=Ph[o-i+Ws-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,v=6,g=3,p=2,d=1,_=new Float32Array(g*v*m),x=new Float32Array(p*v*m),M=new Float32Array(d*v*m);for(let w=0;w<m;w++){const A=w%3*2/3-1,L=w>2?0:-1,S=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];_.set(S,g*v*w),x.set(u,p*v*w);const E=[w,w,w,w,w,w];M.set(E,d*v*w)}const y=new Be;y.setAttribute("position",new Ie(_,g)),y.setAttribute("uv",new Ie(x,p)),y.setAttribute("faceIndex",new Ie(M,d)),t.push(y),s>Ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uh(i,t,e){const n=new _s(i,t,e);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Aa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function D1(i,t,e){const n=new Float32Array(as),s=new j(0,1,0);return new Ti({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Nh(){return new Ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function kh(){return new Ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Tc(){return`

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
	`}function U1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===vl||l===_l,h=l===Qs||l===tr;if(c||h){let f=t.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Dh(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Dh(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function N1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function k1(i,t,e,n){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const v in u.attributes)t.remove(u.attributes[v]);u.removeEventListener("dispose",o),delete s[u.id];const m=r.get(u);m&&(t.remove(m),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const m in u)t.update(u[m],i.ARRAY_BUFFER)}function c(f){const u=[],m=f.index,v=f.attributes.position;let g=0;if(m!==null){const _=m.array;g=m.version;for(let x=0,M=_.length;x<M;x+=3){const y=_[x+0],w=_[x+1],A=_[x+2];u.push(y,w,w,A,A,y)}}else if(v!==void 0){const _=v.array;g=v.version;for(let x=0,M=_.length/3-1;x<M;x+=3){const y=x+0,w=x+1,A=x+2;u.push(y,w,w,A,A,y)}}else return;const p=new(Jf(u)?iu:nu)(u,1);p.version=g;const d=r.get(f);d&&t.remove(d),r.set(f,p)}function h(f){const u=r.get(f);if(u){const m=f.index;m!==null&&u.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function F1(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,m){i.drawElements(n,m,r,u*o),e.update(m,n,1)}function c(u,m,v){v!==0&&(i.drawElementsInstanced(n,m,r,u*o,v),e.update(m,n,v))}function h(u,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,u,0,v);let p=0;for(let d=0;d<v;d++)p+=m[d];e.update(p,n,1)}function f(u,m,v,g){if(v===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<u.length;d++)c(u[d]/o,m[d],g[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,u,0,g,0,v);let d=0;for(let _=0;_<v;_++)d+=m[_]*g[_];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function O1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function z1(i,t,e){const n=new WeakMap,s=new Le;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let E=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",E)};var m=E;u!==void 0&&u.texture.dispose();const v=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;v===!0&&(M=1),g===!0&&(M=2),p===!0&&(M=3);let y=a.attributes.position.count*M,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const A=new Float32Array(y*w*4*f),L=new Qf(A,y,w,f);L.type=si,L.needsUpdate=!0;const S=M*4;for(let D=0;D<f;D++){const V=d[D],q=_[D],J=x[D],tt=y*w*4*D;for(let F=0;F<V.count;F++){const X=F*S;v===!0&&(s.fromBufferAttribute(V,F),A[tt+X+0]=s.x,A[tt+X+1]=s.y,A[tt+X+2]=s.z,A[tt+X+3]=0),g===!0&&(s.fromBufferAttribute(q,F),A[tt+X+4]=s.x,A[tt+X+5]=s.y,A[tt+X+6]=s.z,A[tt+X+7]=0),p===!0&&(s.fromBufferAttribute(J,F),A[tt+X+8]=s.x,A[tt+X+9]=s.y,A[tt+X+10]=s.z,A[tt+X+11]=J.itemSize===4?s.w:1)}}u={count:f,texture:L,size:new Jt(y,w)},n.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let v=0;for(let p=0;p<c.length;p++)v+=c[p];const g=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function B1(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const mu=new qe,Fh=new hu(1,1),gu=new Qf,vu=new c0,_u=new au,Oh=[],zh=[],Bh=new Float32Array(16),Hh=new Float32Array(9),Vh=new Float32Array(4);function lr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Oh[s];if(r===void 0&&(r=new Float32Array(s),Oh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lo(i,t){let e=zh[t];e===void 0&&(e=new Int32Array(t),zh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function H1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function V1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function G1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function W1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function $1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Vh.set(n),i.uniformMatrix2fv(this.addr,!1,Vh),We(e,n)}}function X1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Hh.set(n),i.uniformMatrix3fv(this.addr,!1,Hh),We(e,n)}}function q1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Bh.set(n),i.uniformMatrix4fv(this.addr,!1,Bh),We(e,n)}}function Y1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function j1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Z1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function K1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function J1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Q1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function t2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function e2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function n2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Fh.compareFunction=Kf,r=Fh):r=mu,e.setTexture2D(t||r,s)}function i2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vu,s)}function s2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_u,s)}function r2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gu,s)}function a2(i){switch(i){case 5126:return H1;case 35664:return V1;case 35665:return G1;case 35666:return W1;case 35674:return $1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return j1;case 35668:case 35672:return Z1;case 35669:case 35673:return K1;case 5125:return J1;case 36294:return Q1;case 36295:return t2;case 36296:return e2;case 35678:case 36198:case 36298:case 36306:case 35682:return n2;case 35679:case 36299:case 36307:return i2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return r2}}function o2(i,t){i.uniform1fv(this.addr,t)}function l2(i,t){const e=lr(t,this.size,2);i.uniform2fv(this.addr,e)}function c2(i,t){const e=lr(t,this.size,3);i.uniform3fv(this.addr,e)}function h2(i,t){const e=lr(t,this.size,4);i.uniform4fv(this.addr,e)}function f2(i,t){const e=lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function u2(i,t){const e=lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function d2(i,t){const e=lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function p2(i,t){i.uniform1iv(this.addr,t)}function m2(i,t){i.uniform2iv(this.addr,t)}function g2(i,t){i.uniform3iv(this.addr,t)}function v2(i,t){i.uniform4iv(this.addr,t)}function _2(i,t){i.uniform1uiv(this.addr,t)}function x2(i,t){i.uniform2uiv(this.addr,t)}function M2(i,t){i.uniform3uiv(this.addr,t)}function y2(i,t){i.uniform4uiv(this.addr,t)}function b2(i,t,e){const n=this.cache,s=t.length,r=lo(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||mu,r[o])}function S2(i,t,e){const n=this.cache,s=t.length,r=lo(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vu,r[o])}function E2(i,t,e){const n=this.cache,s=t.length,r=lo(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_u,r[o])}function w2(i,t,e){const n=this.cache,s=t.length,r=lo(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gu,r[o])}function T2(i){switch(i){case 5126:return o2;case 35664:return l2;case 35665:return c2;case 35666:return h2;case 35674:return f2;case 35675:return u2;case 35676:return d2;case 5124:case 35670:return p2;case 35667:case 35671:return m2;case 35668:case 35672:return g2;case 35669:case 35673:return v2;case 5125:return _2;case 36294:return x2;case 36295:return M2;case 36296:return y2;case 35678:case 36198:case 36298:case 36306:case 35682:return b2;case 35679:case 36299:case 36307:return S2;case 35680:case 36300:case 36308:case 36293:return E2;case 36289:case 36303:case 36311:case 36292:return w2}}class A2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=a2(e.type)}}class R2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=T2(e.type)}}class C2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Yo=/(\w+)(\])?(\[|\.)?/g;function Gh(i,t){i.seq.push(t),i.map[t.id]=t}function P2(i,t,e){const n=i.name,s=n.length;for(Yo.lastIndex=0;;){const r=Yo.exec(n),o=Yo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gh(e,c===void 0?new A2(a,i,t):new R2(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new C2(a),Gh(e,f)),e=f}}}class Ba{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);P2(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Wh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const L2=37297;let I2=0;function D2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const $h=new Qt;function U2(i){ae._getMatrix($h,ae.workingColorSpace,i);const t=`mat3( ${$h.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case qa:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+D2(i.getShaderSource(t),a)}else return r}function N2(i,t){const e=U2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function k2(i,t){let e;switch(t){case Fd:e="Linear";break;case Od:e="Reinhard";break;case zd:e="Cineon";break;case Bd:e="ACESFilmic";break;case Vd:e="AgX";break;case Gd:e="Neutral";break;case Hd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ra=new j;function F2(){ae.getLuminanceCoefficients(Ra);const i=Ra.x.toFixed(4),t=Ra.y.toFixed(4),e=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function z2(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function B2(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Rr(i){return i!==""}function qh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const H2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(i){return i.replace(H2,G2)}const V2=new Map;function G2(i,t){let e=te[t];if(e===void 0){const n=V2.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Jl(e)}const W2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(i){return i.replace(W2,$2)}function $2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function X2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===gd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function q2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qs:case tr:t="ENVMAP_TYPE_CUBE";break;case ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Y2(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===tr&&(t="ENVMAP_MODE_REFRACTION"),t}function j2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uc:t="ENVMAP_BLENDING_MULTIPLY";break;case Nd:t="ENVMAP_BLENDING_MIX";break;case kd:t="ENVMAP_BLENDING_ADD";break}return t}function Z2(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function K2(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=X2(e),c=q2(e),h=Y2(e),f=j2(e),u=Z2(e),m=O2(e),v=z2(r),g=s.createProgram();let p,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Rr).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Rr).join(`
`),d.length>0&&(d+=`
`)):(p=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),d=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?te.tonemapping_pars_fragment:"",e.toneMapping!==Vi?k2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,N2("linearToOutputTexel",e.outputColorSpace),F2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),o=Jl(o),o=qh(o,e),o=Yh(o,e),a=Jl(a),a=qh(a,e),a=Yh(a,e),o=jh(o),a=jh(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=_+p+o,M=_+d+a,y=Wh(s,s.VERTEX_SHADER,x),w=Wh(s,s.FRAGMENT_SHADER,M);s.attachShader(g,y),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(D){if(i.debug.checkShaderErrors){const V=s.getProgramInfoLog(g)||"",q=s.getShaderInfoLog(y)||"",J=s.getShaderInfoLog(w)||"",tt=V.trim(),F=q.trim(),X=J.trim();let G=!0,b=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,w);else{const R=Xh(s,y,"vertex"),P=Xh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+tt+`
`+R+`
`+P)}else tt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",tt):(F===""||X==="")&&(b=!1);b&&(D.diagnostics={runnable:G,programLog:tt,vertexShader:{log:F,prefix:p},fragmentShader:{log:X,prefix:d}})}s.deleteShader(y),s.deleteShader(w),L=new Ba(s,g),S=B2(s,g)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,L2)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I2++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}let J2=0;class Q2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new tg(t),e.set(t,n)),n}}class tg{constructor(t){this.id=J2++,this.code=t,this.usedTimes=0}}function eg(i,t,e,n,s,r,o){const a=new tu,l=new Q2,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let m=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,E,D,V,q){const J=V.fog,tt=q.geometry,F=S.isMeshStandardMaterial?V.environment:null,X=(S.isMeshStandardMaterial?e:t).get(S.envMap||F),G=X&&X.mapping===ao?X.image.height:null,b=v[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const R=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,P=R!==void 0?R.length:0;let H=0;tt.morphAttributes.position!==void 0&&(H=1),tt.morphAttributes.normal!==void 0&&(H=2),tt.morphAttributes.color!==void 0&&(H=3);let O,$,Y,k;if(b){const le=ti[b];O=le.vertexShader,$=le.fragmentShader}else O=S.vertexShader,$=S.fragmentShader,l.update(S),Y=l.getVertexShaderID(S),k=l.getFragmentShaderID(S);const W=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),z=q.isInstancedMesh===!0,et=q.isBatchedMesh===!0,rt=!!S.map,Mt=!!S.matcap,U=!!X,Yt=!!S.aoMap,St=!!S.lightMap,Ct=!!S.bumpMap,yt=!!S.normalMap,Vt=!!S.displacementMap,Tt=!!S.emissiveMap,jt=!!S.metalnessMap,ge=!!S.roughnessMap,fe=S.anisotropy>0,N=S.clearcoat>0,T=S.dispersion>0,Q=S.iridescence>0,lt=S.sheen>0,dt=S.transmission>0,at=fe&&!!S.anisotropyMap,zt=N&&!!S.clearcoatMap,xt=N&&!!S.clearcoatNormalMap,kt=N&&!!S.clearcoatRoughnessMap,Ft=Q&&!!S.iridescenceMap,mt=Q&&!!S.iridescenceThicknessMap,wt=lt&&!!S.sheenColorMap,$t=lt&&!!S.sheenRoughnessMap,ft=!!S.specularMap,ht=!!S.specularColorMap,_t=!!S.specularIntensityMap,B=dt&&!!S.transmissionMap,ut=dt&&!!S.thicknessMap,gt=!!S.gradientMap,At=!!S.alphaMap,pt=S.alphaTest>0,ct=!!S.alphaHash,Pt=!!S.extensions;let Gt=Vi;S.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Gt=i.toneMapping);const ve={shaderID:b,shaderType:S.type,shaderName:S.name,vertexShader:O,fragmentShader:$,defines:S.defines,customVertexShaderID:Y,customFragmentShaderID:k,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:et,batchingColor:et&&q._colorsTexture!==null,instancing:z,instancingColor:z&&q.instanceColor!==null,instancingMorph:z&&q.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:er,alphaToCoverage:!!S.alphaToCoverage,map:rt,matcap:Mt,envMap:U,envMapMode:U&&X.mapping,envMapCubeUVHeight:G,aoMap:Yt,lightMap:St,bumpMap:Ct,normalMap:yt,displacementMap:u&&Vt,emissiveMap:Tt,normalMapObjectSpace:yt&&S.normalMapType===qd,normalMapTangentSpace:yt&&S.normalMapType===Zf,metalnessMap:jt,roughnessMap:ge,anisotropy:fe,anisotropyMap:at,clearcoat:N,clearcoatMap:zt,clearcoatNormalMap:xt,clearcoatRoughnessMap:kt,dispersion:T,iridescence:Q,iridescenceMap:Ft,iridescenceThicknessMap:mt,sheen:lt,sheenColorMap:wt,sheenRoughnessMap:$t,specularMap:ft,specularColorMap:ht,specularIntensityMap:_t,transmission:dt,transmissionMap:B,thicknessMap:ut,gradientMap:gt,opaque:S.transparent===!1&&S.blending===Ys&&S.alphaToCoverage===!1,alphaMap:At,alphaTest:pt,alphaHash:ct,combine:S.combine,mapUv:rt&&g(S.map.channel),aoMapUv:Yt&&g(S.aoMap.channel),lightMapUv:St&&g(S.lightMap.channel),bumpMapUv:Ct&&g(S.bumpMap.channel),normalMapUv:yt&&g(S.normalMap.channel),displacementMapUv:Vt&&g(S.displacementMap.channel),emissiveMapUv:Tt&&g(S.emissiveMap.channel),metalnessMapUv:jt&&g(S.metalnessMap.channel),roughnessMapUv:ge&&g(S.roughnessMap.channel),anisotropyMapUv:at&&g(S.anisotropyMap.channel),clearcoatMapUv:zt&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:xt&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:$t&&g(S.sheenRoughnessMap.channel),specularMapUv:ft&&g(S.specularMap.channel),specularColorMapUv:ht&&g(S.specularColorMap.channel),specularIntensityMapUv:_t&&g(S.specularIntensityMap.channel),transmissionMapUv:B&&g(S.transmissionMap.channel),thicknessMapUv:ut&&g(S.thicknessMap.channel),alphaMapUv:At&&g(S.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(yt||fe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!tt.attributes.uv&&(rt||At),fog:!!J,useFog:S.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:st,skinning:q.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:H,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:rt&&S.map.isVideoTexture===!0&&ae.getTransfer(S.map.colorSpace)===de,decodeVideoTextureEmissive:Tt&&S.emissiveMap.isVideoTexture===!0&&ae.getTransfer(S.emissiveMap.colorSpace)===de,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ke,flipSided:S.side===pn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Pt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&S.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function d(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)E.push(D),E.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(_(E,S),x(E,S),E.push(i.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function _(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function x(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){const E=v[S.type];let D;if(E){const V=ti[E];D=S0.clone(V.uniforms)}else D=S.uniforms;return D}function y(S,E){let D;for(let V=0,q=h.length;V<q;V++){const J=h[V];if(J.cacheKey===E){D=J,++D.usedTimes;break}}return D===void 0&&(D=new K2(i,E,S,r),h.push(D)),D}function w(S){if(--S.usedTimes===0){const E=h.indexOf(S);h[E]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:M,acquireProgram:y,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:L}}function ng(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ig(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Kh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,m,v,g,p){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:m,groupOrder:v,renderOrder:f.renderOrder,z:g,group:p},i[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=m,d.groupOrder=v,d.renderOrder=f.renderOrder,d.z=g,d.group=p),t++,d}function a(f,u,m,v,g,p){const d=o(f,u,m,v,g,p);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):e.push(d)}function l(f,u,m,v,g,p){const d=o(f,u,m,v,g,p);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,u){e.length>1&&e.sort(f||ig),n.length>1&&n.sort(u||Kh),s.length>1&&s.sort(u||Kh)}function h(){for(let f=t,u=i.length;f<u;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function sg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Jh,i.set(n,[o])):s>=r.length?(o=new Jh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function rg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new j,color:new Kt};break;case"SpotLight":e={position:new j,direction:new j,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new j,halfWidth:new j,halfHeight:new j};break}return i[t.id]=e,e}}}function ag(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let og=0;function lg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cg(i){const t=new rg,e=ag(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new j);const s=new j,r=new Me,o=new Me;function a(c){let h=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,v=0,g=0,p=0,d=0,_=0,x=0,M=0,y=0,w=0,A=0;c.sort(lg);for(let S=0,E=c.length;S<E;S++){const D=c[S],V=D.color,q=D.intensity,J=D.distance,tt=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=V.r*q,f+=V.g*q,u+=V.b*q;else if(D.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(D.sh.coefficients[F],q);A++}else if(D.isDirectionalLight){const F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,G=e.get(D);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=tt,n.directionalShadowMatrix[m]=D.shadow.matrix,_++}n.directional[m]=F,m++}else if(D.isSpotLight){const F=t.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(V).multiplyScalar(q),F.distance=J,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,n.spot[g]=F;const X=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,X.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[g]=X.matrix,D.castShadow){const G=e.get(D);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.spotShadow[g]=G,n.spotShadowMap[g]=tt,M++}g++}else if(D.isRectAreaLight){const F=t.get(D);F.color.copy(V).multiplyScalar(q),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),n.rectArea[p]=F,p++}else if(D.isPointLight){const F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){const X=D.shadow,G=e.get(D);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,G.shadowCameraNear=X.camera.near,G.shadowCameraFar=X.camera.far,n.pointShadow[v]=G,n.pointShadowMap[v]=tt,n.pointShadowMatrix[v]=D.shadow.matrix,x++}n.point[v]=F,v++}else if(D.isHemisphereLight){const F=t.get(D);F.skyColor.copy(D.color).multiplyScalar(q),F.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[d]=F,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==m||L.pointLength!==v||L.spotLength!==g||L.rectAreaLength!==p||L.hemiLength!==d||L.numDirectionalShadows!==_||L.numPointShadows!==x||L.numSpotShadows!==M||L.numSpotMaps!==y||L.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=g,n.rectArea.length=p,n.point.length=v,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+y-w,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,L.directionalLength=m,L.pointLength=v,L.spotLength=g,L.rectAreaLength=p,L.hemiLength=d,L.numDirectionalShadows=_,L.numPointShadows=x,L.numSpotShadows=M,L.numSpotMaps=y,L.numLightProbes=A,n.version=og++)}function l(c,h){let f=0,u=0,m=0,v=0,g=0;const p=h.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){const x=c[d];if(x.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),f++}else if(x.isSpotLight){const M=n.spot[m];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),m++}else if(x.isRectAreaLight){const M=n.rectArea[v];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(x.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),u++}else if(x.isHemisphereLight){const M=n.hemi[g];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function Qh(i){const t=new cg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function hg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Qh(i),t.set(s,[a])):r>=o.length?(a=new Qh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ug=`uniform sampler2D shadow_pass;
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
}`;function dg(i,t,e){let n=new yc;const s=new Jt,r=new Jt,o=new Le,a=new k0({depthPacking:Xd}),l=new F0,c={},h=e.maxTextureSize,f={[Xi]:pn,[pn]:Xi,[Ke]:Ke},u=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:fg,fragmentShader:ug}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const v=new Be;v.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new xe(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hf;let d=this.type;this.render=function(w,A,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),E=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Hi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const q=d!==vi&&this.type===vi,J=d===vi&&this.type!==vi;for(let tt=0,F=w.length;tt<F;tt++){const X=w[tt],G=X.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const b=G.getFrameExtents();if(s.multiply(b),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/b.x),s.x=r.x*b.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/b.y),s.y=r.y*b.y,G.mapSize.y=r.y)),G.map===null||q===!0||J===!0){const P=this.type!==vi?{minFilter:Sn,magFilter:Sn}:{};G.map!==null&&G.map.dispose(),G.map=new _s(s.x,s.y,P),G.map.texture.name=X.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const R=G.getViewportCount();for(let P=0;P<R;P++){const H=G.getViewport(P);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),V.viewport(o),G.updateMatrices(X,P),n=G.getFrustum(),M(A,L,G.camera,X,this.type)}G.isPointLightShadow!==!0&&this.type===vi&&_(G,L),G.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(S,E,D)};function _(w,A){const L=t.update(g);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new _s(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,L,u,g,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,L,m,g,null)}function x(w,A,L,S){let E=null;const D=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)E=D;else if(E=L.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const V=E.uuid,q=A.uuid;let J=c[V];J===void 0&&(J={},c[V]=J);let tt=J[q];tt===void 0&&(tt=E.clone(),J[q]=tt,A.addEventListener("dispose",y)),E=tt}if(E.visible=A.visible,E.wireframe=A.wireframe,S===vi?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:f[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,L.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const V=i.properties.get(E);V.light=L}return E}function M(w,A,L,S,E){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===vi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const q=t.update(w),J=w.material;if(Array.isArray(J)){const tt=q.groups;for(let F=0,X=tt.length;F<X;F++){const G=tt[F],b=J[G.materialIndex];if(b&&b.visible){const R=x(w,b,S,E);w.onBeforeShadow(i,w,A,L,q,R,G),i.renderBufferDirect(L,null,q,R,w,G),w.onAfterShadow(i,w,A,L,q,R,G)}}}else if(J.visible){const tt=x(w,J,S,E);w.onBeforeShadow(i,w,A,L,q,tt,null),i.renderBufferDirect(L,null,q,tt,w,null),w.onAfterShadow(i,w,A,L,q,tt,null)}}const V=w.children;for(let q=0,J=V.length;q<J;q++)M(V[q],A,L,S,E)}function y(w){w.target.removeEventListener("dispose",y);for(const L in c){const S=c[L],E=w.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}const pg={[hl]:fl,[ul]:ml,[dl]:gl,[Js]:pl,[fl]:hl,[ml]:ul,[gl]:dl,[pl]:Js};function mg(i,t){function e(){let B=!1;const ut=new Le;let gt=null;const At=new Le(0,0,0,0);return{setMask:function(pt){gt!==pt&&!B&&(i.colorMask(pt,pt,pt,pt),gt=pt)},setLocked:function(pt){B=pt},setClear:function(pt,ct,Pt,Gt,ve){ve===!0&&(pt*=Gt,ct*=Gt,Pt*=Gt),ut.set(pt,ct,Pt,Gt),At.equals(ut)===!1&&(i.clearColor(pt,ct,Pt,Gt),At.copy(ut))},reset:function(){B=!1,gt=null,At.set(-1,0,0,0)}}}function n(){let B=!1,ut=!1,gt=null,At=null,pt=null;return{setReversed:function(ct){if(ut!==ct){const Pt=t.get("EXT_clip_control");ct?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),ut=ct;const Gt=pt;pt=null,this.setClear(Gt)}},getReversed:function(){return ut},setTest:function(ct){ct?W(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(ct){gt!==ct&&!B&&(i.depthMask(ct),gt=ct)},setFunc:function(ct){if(ut&&(ct=pg[ct]),At!==ct){switch(ct){case hl:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case Js:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=ct}},setLocked:function(ct){B=ct},setClear:function(ct){pt!==ct&&(ut&&(ct=1-ct),i.clearDepth(ct),pt=ct)},reset:function(){B=!1,gt=null,At=null,pt=null,ut=!1}}}function s(){let B=!1,ut=null,gt=null,At=null,pt=null,ct=null,Pt=null,Gt=null,ve=null;return{setTest:function(le){B||(le?W(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(le){ut!==le&&!B&&(i.stencilMask(le),ut=le)},setFunc:function(le,fi,Zn){(gt!==le||At!==fi||pt!==Zn)&&(i.stencilFunc(le,fi,Zn),gt=le,At=fi,pt=Zn)},setOp:function(le,fi,Zn){(ct!==le||Pt!==fi||Gt!==Zn)&&(i.stencilOp(le,fi,Zn),ct=le,Pt=fi,Gt=Zn)},setLocked:function(le){B=le},setClear:function(le){ve!==le&&(i.clearStencil(le),ve=le)},reset:function(){B=!1,ut=null,gt=null,At=null,pt=null,ct=null,Pt=null,Gt=null,ve=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,m=[],v=null,g=!1,p=null,d=null,_=null,x=null,M=null,y=null,w=null,A=new Kt(0,0,0),L=0,S=!1,E=null,D=null,V=null,q=null,J=null;const tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,X=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=X>=2);let b=null,R={};const P=i.getParameter(i.SCISSOR_BOX),H=i.getParameter(i.VIEWPORT),O=new Le().fromArray(P),$=new Le().fromArray(H);function Y(B,ut,gt,At){const pt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(B,ct),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<gt;Pt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(ut+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return ct}const k={};k[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(Js),Ct(!1),yt(Qc),W(i.CULL_FACE),Yt(Hi);function W(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function st(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function z(B,ut){return f[B]!==ut?(i.bindFramebuffer(B,ut),f[B]=ut,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ut),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function et(B,ut){let gt=m,At=!1;if(B){gt=u.get(ut),gt===void 0&&(gt=[],u.set(ut,gt));const pt=B.textures;if(gt.length!==pt.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Pt=pt.length;ct<Pt;ct++)gt[ct]=i.COLOR_ATTACHMENT0+ct;gt.length=pt.length,At=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,At=!0);At&&i.drawBuffers(gt)}function rt(B){return v!==B?(i.useProgram(B),v=B,!0):!1}const Mt={[rs]:i.FUNC_ADD,[_d]:i.FUNC_SUBTRACT,[xd]:i.FUNC_REVERSE_SUBTRACT};Mt[Md]=i.MIN,Mt[yd]=i.MAX;const U={[bd]:i.ZERO,[Sd]:i.ONE,[Ed]:i.SRC_COLOR,[ll]:i.SRC_ALPHA,[Pd]:i.SRC_ALPHA_SATURATE,[Rd]:i.DST_COLOR,[Td]:i.DST_ALPHA,[wd]:i.ONE_MINUS_SRC_COLOR,[cl]:i.ONE_MINUS_SRC_ALPHA,[Cd]:i.ONE_MINUS_DST_COLOR,[Ad]:i.ONE_MINUS_DST_ALPHA,[Ld]:i.CONSTANT_COLOR,[Id]:i.ONE_MINUS_CONSTANT_COLOR,[Dd]:i.CONSTANT_ALPHA,[Ud]:i.ONE_MINUS_CONSTANT_ALPHA};function Yt(B,ut,gt,At,pt,ct,Pt,Gt,ve,le){if(B===Hi){g===!0&&(st(i.BLEND),g=!1);return}if(g===!1&&(W(i.BLEND),g=!0),B!==vd){if(B!==p||le!==S){if((d!==rs||M!==rs)&&(i.blendEquation(i.FUNC_ADD),d=rs,M=rs),le)switch(B){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ol:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ol:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}_=null,x=null,y=null,w=null,A.set(0,0,0),L=0,p=B,S=le}return}pt=pt||ut,ct=ct||gt,Pt=Pt||At,(ut!==d||pt!==M)&&(i.blendEquationSeparate(Mt[ut],Mt[pt]),d=ut,M=pt),(gt!==_||At!==x||ct!==y||Pt!==w)&&(i.blendFuncSeparate(U[gt],U[At],U[ct],U[Pt]),_=gt,x=At,y=ct,w=Pt),(Gt.equals(A)===!1||ve!==L)&&(i.blendColor(Gt.r,Gt.g,Gt.b,ve),A.copy(Gt),L=ve),p=B,S=!1}function St(B,ut){B.side===Ke?st(i.CULL_FACE):W(i.CULL_FACE);let gt=B.side===pn;ut&&(gt=!gt),Ct(gt),B.blending===Ys&&B.transparent===!1?Yt(Hi):Yt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const At=B.stencilWrite;a.setTest(At),At&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Tt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(B){E!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),E=B)}function yt(B){B!==pd?(W(i.CULL_FACE),B!==D&&(B===Qc?i.cullFace(i.BACK):B===md?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),D=B}function Vt(B){B!==V&&(F&&i.lineWidth(B),V=B)}function Tt(B,ut,gt){B?(W(i.POLYGON_OFFSET_FILL),(q!==ut||J!==gt)&&(i.polygonOffset(ut,gt),q=ut,J=gt)):st(i.POLYGON_OFFSET_FILL)}function jt(B){B?W(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function ge(B){B===void 0&&(B=i.TEXTURE0+tt-1),b!==B&&(i.activeTexture(B),b=B)}function fe(B,ut,gt){gt===void 0&&(b===null?gt=i.TEXTURE0+tt-1:gt=b);let At=R[gt];At===void 0&&(At={type:void 0,texture:void 0},R[gt]=At),(At.type!==B||At.texture!==ut)&&(b!==gt&&(i.activeTexture(gt),b=gt),i.bindTexture(B,ut||k[B]),At.type=B,At.texture=ut)}function N(){const B=R[b];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function dt(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xt(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function kt(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ft(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function mt(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function wt(B){O.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),O.copy(B))}function $t(B){$.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),$.copy(B))}function ft(B,ut){let gt=c.get(ut);gt===void 0&&(gt=new WeakMap,c.set(ut,gt));let At=gt.get(B);At===void 0&&(At=i.getUniformBlockIndex(ut,B.name),gt.set(B,At))}function ht(B,ut){const At=c.get(ut).get(B);l.get(ut)!==At&&(i.uniformBlockBinding(ut,At,B.__bindingPointIndex),l.set(ut,At))}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},b=null,R={},f={},u=new WeakMap,m=[],v=null,g=!1,p=null,d=null,_=null,x=null,M=null,y=null,w=null,A=new Kt(0,0,0),L=0,S=!1,E=null,D=null,V=null,q=null,J=null,O.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:st,bindFramebuffer:z,drawBuffers:et,useProgram:rt,setBlending:Yt,setMaterial:St,setFlipSided:Ct,setCullFace:yt,setLineWidth:Vt,setPolygonOffset:Tt,setScissorTest:jt,activeTexture:ge,bindTexture:fe,unbindTexture:N,compressedTexImage2D:T,compressedTexImage3D:Q,texImage2D:Ft,texImage3D:mt,updateUBOMapping:ft,uniformBlockBinding:ht,texStorage2D:xt,texStorage3D:kt,texSubImage2D:lt,texSubImage3D:dt,compressedTexSubImage2D:at,compressedTexSubImage3D:zt,scissor:wt,viewport:$t,reset:_t}}function gg(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap;let f;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,T){return m?new OffscreenCanvas(N,T):ja("canvas")}function g(N,T,Q){let lt=1;const dt=fe(N);if((dt.width>Q||dt.height>Q)&&(lt=Q/Math.max(dt.width,dt.height)),lt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const at=Math.floor(lt*dt.width),zt=Math.floor(lt*dt.height);f===void 0&&(f=v(at,zt));const xt=T?v(at,zt):f;return xt.width=at,xt.height=zt,xt.getContext("2d").drawImage(N,0,0,at,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+at+"x"+zt+")."),xt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),N;return N}function p(N){return N.generateMipmaps}function d(N){i.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(N,T,Q,lt,dt=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let at=T;if(T===i.RED&&(Q===i.FLOAT&&(at=i.R32F),Q===i.HALF_FLOAT&&(at=i.R16F),Q===i.UNSIGNED_BYTE&&(at=i.R8)),T===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(at=i.R8UI),Q===i.UNSIGNED_SHORT&&(at=i.R16UI),Q===i.UNSIGNED_INT&&(at=i.R32UI),Q===i.BYTE&&(at=i.R8I),Q===i.SHORT&&(at=i.R16I),Q===i.INT&&(at=i.R32I)),T===i.RG&&(Q===i.FLOAT&&(at=i.RG32F),Q===i.HALF_FLOAT&&(at=i.RG16F),Q===i.UNSIGNED_BYTE&&(at=i.RG8)),T===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(at=i.RG8UI),Q===i.UNSIGNED_SHORT&&(at=i.RG16UI),Q===i.UNSIGNED_INT&&(at=i.RG32UI),Q===i.BYTE&&(at=i.RG8I),Q===i.SHORT&&(at=i.RG16I),Q===i.INT&&(at=i.RG32I)),T===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(at=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(at=i.RGB16UI),Q===i.UNSIGNED_INT&&(at=i.RGB32UI),Q===i.BYTE&&(at=i.RGB8I),Q===i.SHORT&&(at=i.RGB16I),Q===i.INT&&(at=i.RGB32I)),T===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),Q===i.UNSIGNED_INT&&(at=i.RGBA32UI),Q===i.BYTE&&(at=i.RGBA8I),Q===i.SHORT&&(at=i.RGBA16I),Q===i.INT&&(at=i.RGBA32I)),T===i.RGB&&(Q===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),T===i.RGBA){const zt=dt?qa:ae.getTransfer(lt);Q===i.FLOAT&&(at=i.RGBA32F),Q===i.HALF_FLOAT&&(at=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(at=zt===de?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function M(N,T){let Q;return N?T===null||T===vs||T===Or?Q=i.DEPTH24_STENCIL8:T===si?Q=i.DEPTH32F_STENCIL8:T===Fr&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===vs||T===Or?Q=i.DEPTH_COMPONENT24:T===si?Q=i.DEPTH_COMPONENT32F:T===Fr&&(Q=i.DEPTH_COMPONENT16),Q}function y(N,T){return p(N)===!0||N.isFramebufferTexture&&N.minFilter!==Sn&&N.minFilter!==Nn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function w(N){const T=N.target;T.removeEventListener("dispose",w),L(T),T.isVideoTexture&&h.delete(T)}function A(N){const T=N.target;T.removeEventListener("dispose",A),E(T)}function L(N){const T=n.get(N);if(T.__webglInit===void 0)return;const Q=N.source,lt=u.get(Q);if(lt){const dt=lt[T.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&S(N),Object.keys(lt).length===0&&u.delete(Q)}n.remove(N)}function S(N){const T=n.get(N);i.deleteTexture(T.__webglTexture);const Q=N.source,lt=u.get(Q);delete lt[T.__cacheKey],o.memory.textures--}function E(N){const T=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(T.__webglFramebuffer[lt]))for(let dt=0;dt<T.__webglFramebuffer[lt].length;dt++)i.deleteFramebuffer(T.__webglFramebuffer[lt][dt]);else i.deleteFramebuffer(T.__webglFramebuffer[lt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[lt])}else{if(Array.isArray(T.__webglFramebuffer))for(let lt=0;lt<T.__webglFramebuffer.length;lt++)i.deleteFramebuffer(T.__webglFramebuffer[lt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let lt=0;lt<T.__webglColorRenderbuffer.length;lt++)T.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[lt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Q=N.textures;for(let lt=0,dt=Q.length;lt<dt;lt++){const at=n.get(Q[lt]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(Q[lt])}n.remove(N)}let D=0;function V(){D=0}function q(){const N=D;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),D+=1,N}function J(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function tt(N,T){const Q=n.get(N);if(N.isVideoTexture&&jt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Q.__version!==N.version){const lt=N.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(Q,N,T);return}}else N.isExternalTexture&&(Q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+T)}function F(N,T){const Q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){k(Q,N,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+T)}function X(N,T){const Q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){k(Q,N,T);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+T)}function G(N,T){const Q=n.get(N);if(N.version>0&&Q.__version!==N.version){W(Q,N,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+T)}const b={[xl]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[Ml]:i.MIRRORED_REPEAT},R={[Sn]:i.NEAREST,[Wd]:i.NEAREST_MIPMAP_NEAREST,[ia]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[go]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},P={[Yd]:i.NEVER,[t0]:i.ALWAYS,[jd]:i.LESS,[Kf]:i.LEQUAL,[Zd]:i.EQUAL,[Qd]:i.GEQUAL,[Kd]:i.GREATER,[Jd]:i.NOTEQUAL};function H(N,T){if(T.type===si&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Nn||T.magFilter===go||T.magFilter===ia||T.magFilter===fs||T.minFilter===Nn||T.minFilter===go||T.minFilter===ia||T.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,b[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,b[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,b[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,R[T.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,R[T.minFilter]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,P[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Sn||T.minFilter!==ia&&T.minFilter!==fs||T.type===si&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function O(N,T){let Q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",w));const lt=T.source;let dt=u.get(lt);dt===void 0&&(dt={},u.set(lt,dt));const at=J(T);if(at!==N.__cacheKey){dt[at]===void 0&&(dt[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),dt[at].usedTimes++;const zt=dt[N.__cacheKey];zt!==void 0&&(dt[N.__cacheKey].usedTimes--,zt.usedTimes===0&&S(T)),N.__cacheKey=at,N.__webglTexture=dt[at].texture}return Q}function $(N,T,Q){return Math.floor(Math.floor(N/Q)/T)}function Y(N,T,Q,lt){const at=N.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Q,lt,T.data);else{at.sort((mt,wt)=>mt.start-wt.start);let zt=0;for(let mt=1;mt<at.length;mt++){const wt=at[zt],$t=at[mt],ft=wt.start+wt.count,ht=$($t.start,T.width,4),_t=$(wt.start,T.width,4);$t.start<=ft+1&&ht===_t&&$($t.start+$t.count-1,T.width,4)===ht?wt.count=Math.max(wt.count,$t.start+$t.count-wt.start):(++zt,at[zt]=$t)}at.length=zt+1;const xt=i.getParameter(i.UNPACK_ROW_LENGTH),kt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ft=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let mt=0,wt=at.length;mt<wt;mt++){const $t=at[mt],ft=Math.floor($t.start/4),ht=Math.ceil($t.count/4),_t=ft%T.width,B=Math.floor(ft/T.width),ut=ht,gt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),e.texSubImage2D(i.TEXTURE_2D,0,_t,B,ut,gt,Q,lt,T.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ft)}}function k(N,T,Q){let lt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(lt=i.TEXTURE_3D);const dt=O(N,T),at=T.source;e.bindTexture(lt,N.__webglTexture,i.TEXTURE0+Q);const zt=n.get(at);if(at.version!==zt.__version||dt===!0){e.activeTexture(i.TEXTURE0+Q);const xt=ae.getPrimaries(ae.workingColorSpace),kt=T.colorSpace===Oi?null:ae.getPrimaries(T.colorSpace),Ft=T.colorSpace===Oi||xt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let mt=g(T.image,!1,s.maxTextureSize);mt=ge(T,mt);const wt=r.convert(T.format,T.colorSpace),$t=r.convert(T.type);let ft=x(T.internalFormat,wt,$t,T.colorSpace,T.isVideoTexture);H(lt,T);let ht;const _t=T.mipmaps,B=T.isVideoTexture!==!0,ut=zt.__version===void 0||dt===!0,gt=at.dataReady,At=y(T,mt);if(T.isDepthTexture)ft=M(T.format===Br,T.type),ut&&(B?e.texStorage2D(i.TEXTURE_2D,1,ft,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,ft,mt.width,mt.height,0,wt,$t,null));else if(T.isDataTexture)if(_t.length>0){B&&ut&&e.texStorage2D(i.TEXTURE_2D,At,ft,_t[0].width,_t[0].height);for(let pt=0,ct=_t.length;pt<ct;pt++)ht=_t[pt],B?gt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,ht.width,ht.height,wt,$t,ht.data):e.texImage2D(i.TEXTURE_2D,pt,ft,ht.width,ht.height,0,wt,$t,ht.data);T.generateMipmaps=!1}else B?(ut&&e.texStorage2D(i.TEXTURE_2D,At,ft,mt.width,mt.height),gt&&Y(T,mt,wt,$t)):e.texImage2D(i.TEXTURE_2D,0,ft,mt.width,mt.height,0,wt,$t,mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){B&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,ft,_t[0].width,_t[0].height,mt.depth);for(let pt=0,ct=_t.length;pt<ct;pt++)if(ht=_t[pt],T.format!==Xn)if(wt!==null)if(B){if(gt)if(T.layerUpdates.size>0){const Pt=Ch(ht.width,ht.height,T.format,T.type);for(const Gt of T.layerUpdates){const ve=ht.data.subarray(Gt*Pt/ht.data.BYTES_PER_ELEMENT,(Gt+1)*Pt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Gt,ht.width,ht.height,1,wt,ve)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,ht.width,ht.height,mt.depth,wt,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,ft,ht.width,ht.height,mt.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,ht.width,ht.height,mt.depth,wt,$t,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,ft,ht.width,ht.height,mt.depth,0,wt,$t,ht.data)}else{B&&ut&&e.texStorage2D(i.TEXTURE_2D,At,ft,_t[0].width,_t[0].height);for(let pt=0,ct=_t.length;pt<ct;pt++)ht=_t[pt],T.format!==Xn?wt!==null?B?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,ht.width,ht.height,wt,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,ft,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?gt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,ht.width,ht.height,wt,$t,ht.data):e.texImage2D(i.TEXTURE_2D,pt,ft,ht.width,ht.height,0,wt,$t,ht.data)}else if(T.isDataArrayTexture)if(B){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,ft,mt.width,mt.height,mt.depth),gt)if(T.layerUpdates.size>0){const pt=Ch(mt.width,mt.height,T.format,T.type);for(const ct of T.layerUpdates){const Pt=mt.data.subarray(ct*pt/mt.data.BYTES_PER_ELEMENT,(ct+1)*pt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,mt.width,mt.height,1,wt,$t,Pt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,wt,$t,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ft,mt.width,mt.height,mt.depth,0,wt,$t,mt.data);else if(T.isData3DTexture)B?(ut&&e.texStorage3D(i.TEXTURE_3D,At,ft,mt.width,mt.height,mt.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,wt,$t,mt.data)):e.texImage3D(i.TEXTURE_3D,0,ft,mt.width,mt.height,mt.depth,0,wt,$t,mt.data);else if(T.isFramebufferTexture){if(ut)if(B)e.texStorage2D(i.TEXTURE_2D,At,ft,mt.width,mt.height);else{let pt=mt.width,ct=mt.height;for(let Pt=0;Pt<At;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,ft,pt,ct,0,wt,$t,null),pt>>=1,ct>>=1}}else if(_t.length>0){if(B&&ut){const pt=fe(_t[0]);e.texStorage2D(i.TEXTURE_2D,At,ft,pt.width,pt.height)}for(let pt=0,ct=_t.length;pt<ct;pt++)ht=_t[pt],B?gt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,wt,$t,ht):e.texImage2D(i.TEXTURE_2D,pt,ft,wt,$t,ht);T.generateMipmaps=!1}else if(B){if(ut){const pt=fe(mt);e.texStorage2D(i.TEXTURE_2D,At,ft,pt.width,pt.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,$t,mt)}else e.texImage2D(i.TEXTURE_2D,0,ft,wt,$t,mt);p(T)&&d(lt),zt.__version=at.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function W(N,T,Q){if(T.image.length!==6)return;const lt=O(N,T),dt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Q);const at=n.get(dt);if(dt.version!==at.__version||lt===!0){e.activeTexture(i.TEXTURE0+Q);const zt=ae.getPrimaries(ae.workingColorSpace),xt=T.colorSpace===Oi?null:ae.getPrimaries(T.colorSpace),kt=T.colorSpace===Oi||zt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);const Ft=T.isCompressedTexture||T.image[0].isCompressedTexture,mt=T.image[0]&&T.image[0].isDataTexture,wt=[];for(let ct=0;ct<6;ct++)!Ft&&!mt?wt[ct]=g(T.image[ct],!0,s.maxCubemapSize):wt[ct]=mt?T.image[ct].image:T.image[ct],wt[ct]=ge(T,wt[ct]);const $t=wt[0],ft=r.convert(T.format,T.colorSpace),ht=r.convert(T.type),_t=x(T.internalFormat,ft,ht,T.colorSpace),B=T.isVideoTexture!==!0,ut=at.__version===void 0||lt===!0,gt=dt.dataReady;let At=y(T,$t);H(i.TEXTURE_CUBE_MAP,T);let pt;if(Ft){B&&ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,_t,$t.width,$t.height);for(let ct=0;ct<6;ct++){pt=wt[ct].mipmaps;for(let Pt=0;Pt<pt.length;Pt++){const Gt=pt[Pt];T.format!==Xn?ft!==null?B?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt,0,0,Gt.width,Gt.height,ft,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt,_t,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt,0,0,Gt.width,Gt.height,ft,ht,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt,_t,Gt.width,Gt.height,0,ft,ht,Gt.data)}}}else{if(pt=T.mipmaps,B&&ut){pt.length>0&&At++;const ct=fe(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,_t,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(mt){B?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,wt[ct].width,wt[ct].height,ft,ht,wt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,_t,wt[ct].width,wt[ct].height,0,ft,ht,wt[ct].data);for(let Pt=0;Pt<pt.length;Pt++){const ve=pt[Pt].image[ct].image;B?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt+1,0,0,ve.width,ve.height,ft,ht,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt+1,_t,ve.width,ve.height,0,ft,ht,ve.data)}}else{B?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,ft,ht,wt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,_t,ft,ht,wt[ct]);for(let Pt=0;Pt<pt.length;Pt++){const Gt=pt[Pt];B?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt+1,0,0,ft,ht,Gt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt+1,_t,ft,ht,Gt.image[ct])}}}p(T)&&d(i.TEXTURE_CUBE_MAP),at.__version=dt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function st(N,T,Q,lt,dt,at){const zt=r.convert(Q.format,Q.colorSpace),xt=r.convert(Q.type),kt=x(Q.internalFormat,zt,xt,Q.colorSpace),Ft=n.get(T),mt=n.get(Q);if(mt.__renderTarget=T,!Ft.__hasExternalTextures){const wt=Math.max(1,T.width>>at),$t=Math.max(1,T.height>>at);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,at,kt,wt,$t,T.depth,0,zt,xt,null):e.texImage2D(dt,at,kt,wt,$t,0,zt,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Tt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,dt,mt.__webglTexture,0,Vt(T)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,dt,mt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function z(N,T,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){const lt=T.depthTexture,dt=lt&&lt.isDepthTexture?lt.type:null,at=M(T.stencilBuffer,dt),zt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=Vt(T);Tt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,at,T.width,T.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,at,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,at,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,N)}else{const lt=T.textures;for(let dt=0;dt<lt.length;dt++){const at=lt[dt],zt=r.convert(at.format,at.colorSpace),xt=r.convert(at.type),kt=x(at.internalFormat,zt,xt,at.colorSpace),Ft=Vt(T);Q&&Tt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,kt,T.width,T.height):Tt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,kt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,kt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const lt=n.get(T.depthTexture);lt.__renderTarget=T,(!lt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),tt(T.depthTexture,0);const dt=lt.__webglTexture,at=Vt(T);if(T.depthTexture.format===zr)Tt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(T.depthTexture.format===Br)Tt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function rt(N){const T=n.get(N),Q=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const lt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),lt){const dt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,lt.removeEventListener("dispose",dt)};lt.addEventListener("dispose",dt),T.__depthDisposeCallback=dt}T.__boundDepthTexture=lt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");const lt=N.texture.mipmaps;lt&&lt.length>0?et(T.__webglFramebuffer[0],N):et(T.__webglFramebuffer,N)}else if(Q){T.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[lt]),T.__webglDepthbuffer[lt]===void 0)T.__webglDepthbuffer[lt]=i.createRenderbuffer(),z(T.__webglDepthbuffer[lt],N,!1);else{const dt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,at)}}else{const lt=N.texture.mipmaps;if(lt&&lt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),z(T.__webglDepthbuffer,N,!1);else{const dt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,at)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(N,T,Q){const lt=n.get(N);T!==void 0&&st(lt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&rt(N)}function U(N){const T=N.texture,Q=n.get(N),lt=n.get(T);N.addEventListener("dispose",A);const dt=N.textures,at=N.isWebGLCubeRenderTarget===!0,zt=dt.length>1;if(zt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=T.version,o.memory.textures++),at){Q.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer[xt]=[];for(let kt=0;kt<T.mipmaps.length;kt++)Q.__webglFramebuffer[xt][kt]=i.createFramebuffer()}else Q.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let xt=0;xt<T.mipmaps.length;xt++)Q.__webglFramebuffer[xt]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(zt)for(let xt=0,kt=dt.length;xt<kt;xt++){const Ft=n.get(dt[xt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Tt(N)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let xt=0;xt<dt.length;xt++){const kt=dt[xt];Q.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[xt]);const Ft=r.convert(kt.format,kt.colorSpace),mt=r.convert(kt.type),wt=x(kt.internalFormat,Ft,mt,kt.colorSpace,N.isXRRenderTarget===!0),$t=Vt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,wt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),z(Q.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),H(i.TEXTURE_CUBE_MAP,T);for(let xt=0;xt<6;xt++)if(T.mipmaps&&T.mipmaps.length>0)for(let kt=0;kt<T.mipmaps.length;kt++)st(Q.__webglFramebuffer[xt][kt],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt);else st(Q.__webglFramebuffer[xt],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);p(T)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let xt=0,kt=dt.length;xt<kt;xt++){const Ft=dt[xt],mt=n.get(Ft);let wt=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(wt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,mt.__webglTexture),H(wt,Ft),st(Q.__webglFramebuffer,N,Ft,i.COLOR_ATTACHMENT0+xt,wt,0),p(Ft)&&d(wt)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(xt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,lt.__webglTexture),H(xt,T),T.mipmaps&&T.mipmaps.length>0)for(let kt=0;kt<T.mipmaps.length;kt++)st(Q.__webglFramebuffer[kt],N,T,i.COLOR_ATTACHMENT0,xt,kt);else st(Q.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,xt,0);p(T)&&d(xt),e.unbindTexture()}N.depthBuffer&&rt(N)}function Yt(N){const T=N.textures;for(let Q=0,lt=T.length;Q<lt;Q++){const dt=T[Q];if(p(dt)){const at=_(N),zt=n.get(dt).__webglTexture;e.bindTexture(at,zt),d(at),e.unbindTexture()}}}const St=[],Ct=[];function yt(N){if(N.samples>0){if(Tt(N)===!1){const T=N.textures,Q=N.width,lt=N.height;let dt=i.COLOR_BUFFER_BIT;const at=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(N),xt=T.length>1;if(xt)for(let Ft=0;Ft<T.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);const kt=N.texture.mipmaps;kt&&kt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ft=0;Ft<T.length;Ft++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ft]);const mt=n.get(T[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,Q,lt,0,0,Q,lt,dt,i.NEAREST),l===!0&&(St.length=0,Ct.length=0,St.push(i.COLOR_ATTACHMENT0+Ft),N.depthBuffer&&N.resolveDepthBuffer===!1&&(St.push(at),Ct.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ct)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Ft=0;Ft<T.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ft]);const mt=n.get(T[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){const T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Vt(N){return Math.min(s.maxSamples,N.samples)}function Tt(N){const T=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function jt(N){const T=o.render.frame;h.get(N)!==T&&(h.set(N,T),N.update())}function ge(N,T){const Q=N.colorSpace,lt=N.format,dt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Q!==er&&Q!==Oi&&(ae.getTransfer(Q)===de?(lt!==Xn||dt!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),T}function fe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=V,this.setTexture2D=tt,this.setTexture2DArray=F,this.setTexture3D=X,this.setTextureCube=G,this.rebindTextures=Mt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Tt}function vg(i,t){function e(n,s=Oi){let r;const o=ae.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$f)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gf)return i.BYTE;if(n===Wf)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===dc)return i.INT;if(n===vs)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===Zr)return i.HALF_FLOAT;if(n===qf)return i.ALPHA;if(n===Yf)return i.RGB;if(n===Xn)return i.RGBA;if(n===zr)return i.DEPTH_COMPONENT;if(n===Br)return i.DEPTH_STENCIL;if(n===gc)return i.RED;if(n===vc)return i.RED_INTEGER;if(n===jf)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===xc)return i.RGBA_INTEGER;if(n===ka||n===Fa||n===Oa||n===za)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===bl||n===Sl||n===El)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===Tl||n===Al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wl||n===Tl)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Al)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rl||n===Cl||n===Pl||n===Ll||n===Il||n===Dl||n===Ul||n===Nl||n===kl||n===Fl||n===Ol||n===zl||n===Bl||n===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vl||n===Gl||n===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vl)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Xl||n===ql||n===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const _g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xg=`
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

}`;class Mg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new fu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ti({vertexShader:_g,fragmentShader:xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new Jr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yg extends rr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,v=null;const g=typeof XRWebGLBinding<"u",p=new Mg,d={},_=e.getContextAttributes();let x=null,M=null;const y=[],w=[],A=new Jt;let L=null;const S=new In;S.viewport=new Le;const E=new In;E.viewport=new Le;const D=[S,E],V=new V0;let q=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let W=y[k];return W===void 0&&(W=new zo,y[k]=W),W.getTargetRaySpace()},this.getControllerGrip=function(k){let W=y[k];return W===void 0&&(W=new zo,y[k]=W),W.getGripSpace()},this.getHand=function(k){let W=y[k];return W===void 0&&(W=new zo,y[k]=W),W.getHandSpace()};function tt(k){const W=w.indexOf(k.inputSource);if(W===-1)return;const st=y[W];st!==void 0&&(st.update(k.inputSource,k.frame,c||o),st.dispatchEvent({type:k.type,data:k.inputSource}))}function F(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let k=0;k<y.length;k++){const W=w[k];W!==null&&(w[k]=null,y[k].disconnect(W))}q=null,J=null,p.reset();for(const k in d)delete d[k];t.setRenderTarget(x),m=null,u=null,f=null,s=null,M=null,Y.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,z=null,et=null;_.depth&&(et=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=_.stencil?Br:zr,z=_.stencil?Or:vs);const rt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new _s(u.textureWidth,u.textureHeight,{format:Xn,type:ci,depthTexture:new hu(u.textureWidth,u.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const st={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new _s(m.framebufferWidth,m.framebufferHeight,{format:Xn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(k){for(let W=0;W<k.removed.length;W++){const st=k.removed[W],z=w.indexOf(st);z>=0&&(w[z]=null,y[z].disconnect(st))}for(let W=0;W<k.added.length;W++){const st=k.added[W];let z=w.indexOf(st);if(z===-1){for(let rt=0;rt<y.length;rt++)if(rt>=w.length){w.push(st),z=rt;break}else if(w[rt]===null){w[rt]=st,z=rt;break}if(z===-1)break}const et=y[z];et&&et.connect(st)}}const G=new j,b=new j;function R(k,W,st){G.setFromMatrixPosition(W.matrixWorld),b.setFromMatrixPosition(st.matrixWorld);const z=G.distanceTo(b),et=W.projectionMatrix.elements,rt=st.projectionMatrix.elements,Mt=et[14]/(et[10]-1),U=et[14]/(et[10]+1),Yt=(et[9]+1)/et[5],St=(et[9]-1)/et[5],Ct=(et[8]-1)/et[0],yt=(rt[8]+1)/rt[0],Vt=Mt*Ct,Tt=Mt*yt,jt=z/(-Ct+yt),ge=jt*-Ct;if(W.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(ge),k.translateZ(jt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),et[10]===-1)k.projectionMatrix.copy(W.projectionMatrix),k.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const fe=Mt+jt,N=U+jt,T=Vt-ge,Q=Tt+(z-ge),lt=Yt*U/N*fe,dt=St*U/N*fe;k.projectionMatrix.makePerspective(T,Q,lt,dt,fe,N),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function P(k,W){W===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(W.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let W=k.near,st=k.far;p.texture!==null&&(p.depthNear>0&&(W=p.depthNear),p.depthFar>0&&(st=p.depthFar)),V.near=E.near=S.near=W,V.far=E.far=S.far=st,(q!==V.near||J!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),q=V.near,J=V.far),V.layers.mask=k.layers.mask|6,S.layers.mask=V.layers.mask&3,E.layers.mask=V.layers.mask&5;const z=k.parent,et=V.cameras;P(V,z);for(let rt=0;rt<et.length;rt++)P(et[rt],z);et.length===2?R(V,S,E):V.projectionMatrix.copy(S.projectionMatrix),H(k,V,z)};function H(k,W,st){st===null?k.matrix.copy(W.matrixWorld):(k.matrix.copy(st.matrixWorld),k.matrix.invert(),k.matrix.multiply(W.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(W.projectionMatrix),k.projectionMatrixInverse.copy(W.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Zl*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(k){return d[k]};let O=null;function $(k,W){if(h=W.getViewerPose(c||o),v=W,h!==null){const st=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let z=!1;st.length!==V.cameras.length&&(V.cameras.length=0,z=!0);for(let U=0;U<st.length;U++){const Yt=st[U];let St=null;if(m!==null)St=m.getViewport(Yt);else{const yt=f.getViewSubImage(u,Yt);St=yt.viewport,U===0&&(t.setRenderTargetTextures(M,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(M))}let Ct=D[U];Ct===void 0&&(Ct=new In,Ct.layers.enable(U),Ct.viewport=new Le,D[U]=Ct),Ct.matrix.fromArray(Yt.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(Yt.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(St.x,St.y,St.width,St.height),U===0&&(V.matrix.copy(Ct.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),z===!0&&V.cameras.push(Ct)}const et=s.enabledFeatures;if(et&&et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();const U=f.getDepthInformation(st[0]);U&&U.isValid&&U.texture&&p.init(U,s.renderState)}if(et&&et.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let U=0;U<st.length;U++){const Yt=st[U].camera;if(Yt){let St=d[Yt];St||(St=new fu,d[Yt]=St);const Ct=f.getCameraImage(Yt);St.sourceTexture=Ct}}}}for(let st=0;st<y.length;st++){const z=w[st],et=y[st];z!==null&&et!==void 0&&et.update(z,W,c||o)}O&&O(k,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),v=null}const Y=new pu;Y.setAnimationLoop($),this.setAnimationLoop=function(k){O=k},this.dispose=function(){}}}const es=new hi,bg=new Me;function Sg(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,su(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,_,x,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,M)):d.isMeshMatcapMaterial?(r(p,d),v(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),g(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,_,x):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===pn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===pn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const _=t.get(d),x=_.envMap,M=_.envMapRotation;x&&(p.envMap.value=x,es.copy(M),es.x*=-1,es.y*=-1,es.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),p.envMapRotation.value.setFromMatrix4(bg.makeRotationFromEuler(es)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,_,x){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*_,p.scale.value=x*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,_){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===pn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,d){d.matcap&&(p.matcap.value=d.matcap)}function g(p,d){const _=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Eg(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){const M=x.program;n.uniformBlockBinding(_,M)}function c(_,x){let M=s[_.id];M===void 0&&(v(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",p));const y=x.program;n.updateUBOMapping(_,y);const w=t.render.frame;r[_.id]!==w&&(u(_),r[_.id]=w)}function h(_){const x=f();_.__bindingPointIndex=x;const M=i.createBuffer(),y=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,M),M}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const x=s[_.id],M=_.uniforms,y=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,A=M.length;w<A;w++){const L=Array.isArray(M[w])?M[w]:[M[w]];for(let S=0,E=L.length;S<E;S++){const D=L[S];if(m(D,w,S,y)===!0){const V=D.__offset,q=Array.isArray(D.value)?D.value:[D.value];let J=0;for(let tt=0;tt<q.length;tt++){const F=q[tt],X=g(F);typeof F=="number"||typeof F=="boolean"?(D.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,V+J,D.__data)):F.isMatrix3?(D.__data[0]=F.elements[0],D.__data[1]=F.elements[1],D.__data[2]=F.elements[2],D.__data[3]=0,D.__data[4]=F.elements[3],D.__data[5]=F.elements[4],D.__data[6]=F.elements[5],D.__data[7]=0,D.__data[8]=F.elements[6],D.__data[9]=F.elements[7],D.__data[10]=F.elements[8],D.__data[11]=0):(F.toArray(D.__data,J),J+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(_,x,M,y){const w=_.value,A=x+"_"+M;if(y[A]===void 0)return typeof w=="number"||typeof w=="boolean"?y[A]=w:y[A]=w.clone(),!0;{const L=y[A];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return y[A]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function v(_){const x=_.uniforms;let M=0;const y=16;for(let A=0,L=x.length;A<L;A++){const S=Array.isArray(x[A])?x[A]:[x[A]];for(let E=0,D=S.length;E<D;E++){const V=S[E],q=Array.isArray(V.value)?V.value:[V.value];for(let J=0,tt=q.length;J<tt;J++){const F=q[J],X=g(F),G=M%y,b=G%X.boundary,R=G+b;M+=b,R!==0&&y-R<X.storage&&(M+=y-R),V.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=X.storage}}}const w=M%y;return w>0&&(M+=y-w),_.__size=M,_.__cache={},this}function g(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function p(_){const x=_.target;x.removeEventListener("dispose",p);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(const _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class wg{constructor(t={}){const{canvas:e=n0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const v=new Uint32Array(4),g=new Int32Array(4);let p=null,d=null;const _=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let y=!1;this._outputColorSpace=cn;let w=0,A=0,L=null,S=-1,E=null;const D=new Le,V=new Le;let q=null;const J=new Kt(0);let tt=0,F=e.width,X=e.height,G=1,b=null,R=null;const P=new Le(0,0,F,X),H=new Le(0,0,F,X);let O=!1;const $=new yc;let Y=!1,k=!1;const W=new Me,st=new j,z=new Le,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function Mt(){return L===null?G:1}let U=n;function Yt(C,Z){return e.getContext(C,Z)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fc}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",pt,!1),U===null){const Z="webgl2";if(U=Yt(Z,C),U===null)throw Yt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let St,Ct,yt,Vt,Tt,jt,ge,fe,N,T,Q,lt,dt,at,zt,xt,kt,Ft,mt,wt,$t,ft,ht,_t;function B(){St=new N1(U),St.init(),ft=new vg(U,St),Ct=new R1(U,St,t,ft),yt=new mg(U,St),Ct.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),Vt=new O1(U),Tt=new ng,jt=new gg(U,St,yt,Tt,Ct,ft,Vt),ge=new P1(M),fe=new U1(M),N=new W0(U),ht=new T1(U,N),T=new k1(U,N,Vt,ht),Q=new B1(U,T,N,Vt),mt=new z1(U,Ct,jt),xt=new C1(Tt),lt=new eg(M,ge,fe,St,Ct,ht,xt),dt=new Sg(M,Tt),at=new sg,zt=new hg(St),Ft=new w1(M,ge,fe,yt,Q,m,l),kt=new dg(M,Q,Ct),_t=new Eg(U,Vt,Ct,yt),wt=new A1(U,St,Vt),$t=new F1(U,St,Vt),Vt.programs=lt.programs,M.capabilities=Ct,M.extensions=St,M.properties=Tt,M.renderLists=at,M.shadowMap=kt,M.state=yt,M.info=Vt}B();const ut=new yg(M,U);this.xr=ut,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const C=St.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=St.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(F,X,!1))},this.getSize=function(C){return C.set(F,X)},this.setSize=function(C,Z,nt=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,X=Z,e.width=Math.floor(C*G),e.height=Math.floor(Z*G),nt===!0&&(e.style.width=C+"px",e.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(F*G,X*G).floor()},this.setDrawingBufferSize=function(C,Z,nt){F=C,X=Z,G=nt,e.width=Math.floor(C*nt),e.height=Math.floor(Z*nt),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(P)},this.setViewport=function(C,Z,nt,it){C.isVector4?P.set(C.x,C.y,C.z,C.w):P.set(C,Z,nt,it),yt.viewport(D.copy(P).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(H)},this.setScissor=function(C,Z,nt,it){C.isVector4?H.set(C.x,C.y,C.z,C.w):H.set(C,Z,nt,it),yt.scissor(V.copy(H).multiplyScalar(G).round())},this.getScissorTest=function(){return O},this.setScissorTest=function(C){yt.setScissorTest(O=C)},this.setOpaqueSort=function(C){b=C},this.setTransparentSort=function(C){R=C},this.getClearColor=function(C){return C.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,nt=!0){let it=0;if(C){let K=!1;if(L!==null){const vt=L.texture.format;K=vt===xc||vt===_c||vt===vc}if(K){const vt=L.texture.type,Rt=vt===ci||vt===vs||vt===Fr||vt===Or||vt===pc||vt===mc,Ut=Ft.getClearColor(),It=Ft.getClearAlpha(),Xt=Ut.r,qt=Ut.g,Ht=Ut.b;Rt?(v[0]=Xt,v[1]=qt,v[2]=Ht,v[3]=It,U.clearBufferuiv(U.COLOR,0,v)):(g[0]=Xt,g[1]=qt,g[2]=Ht,g[3]=It,U.clearBufferiv(U.COLOR,0,g))}else it|=U.COLOR_BUFFER_BIT}Z&&(it|=U.DEPTH_BUFFER_BIT),nt&&(it|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Ft.dispose(),at.dispose(),zt.dispose(),Tt.dispose(),ge.dispose(),fe.dispose(),Q.dispose(),ht.dispose(),_t.dispose(),lt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Zn),ut.removeEventListener("sessionend",Gc),Yi.stop()};function gt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const C=Vt.autoReset,Z=kt.enabled,nt=kt.autoUpdate,it=kt.needsUpdate,K=kt.type;B(),Vt.autoReset=C,kt.enabled=Z,kt.autoUpdate=nt,kt.needsUpdate=it,kt.type=K}function pt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ct(C){const Z=C.target;Z.removeEventListener("dispose",ct),Pt(Z)}function Pt(C){Gt(C),Tt.remove(C)}function Gt(C){const Z=Tt.get(C).programs;Z!==void 0&&(Z.forEach(function(nt){lt.releaseProgram(nt)}),C.isShaderMaterial&&lt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,nt,it,K,vt){Z===null&&(Z=et);const Rt=K.isMesh&&K.matrixWorld.determinant()<0,Ut=Hu(C,Z,nt,it,K);yt.setMaterial(it,Rt);let It=nt.index,Xt=1;if(it.wireframe===!0){if(It=T.getWireframeAttribute(nt),It===void 0)return;Xt=2}const qt=nt.drawRange,Ht=nt.attributes.position;let ne=qt.start*Xt,ue=(qt.start+qt.count)*Xt;vt!==null&&(ne=Math.max(ne,vt.start*Xt),ue=Math.min(ue,(vt.start+vt.count)*Xt)),It!==null?(ne=Math.max(ne,0),ue=Math.min(ue,It.count)):Ht!=null&&(ne=Math.max(ne,0),ue=Math.min(ue,Ht.count));const Pe=ue-ne;if(Pe<0||Pe===1/0)return;ht.setup(K,it,Ut,nt,It);let ye,me=wt;if(It!==null&&(ye=N.get(It),me=$t,me.setIndex(ye)),K.isMesh)it.wireframe===!0?(yt.setLineWidth(it.wireframeLinewidth*Mt()),me.setMode(U.LINES)):me.setMode(U.TRIANGLES);else if(K.isLine){let Wt=it.linewidth;Wt===void 0&&(Wt=1),yt.setLineWidth(Wt*Mt()),K.isLineSegments?me.setMode(U.LINES):K.isLineLoop?me.setMode(U.LINE_LOOP):me.setMode(U.LINE_STRIP)}else K.isPoints?me.setMode(U.POINTS):K.isSprite&&me.setMode(U.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(St.get("WEBGL_multi_draw"))me.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Wt=K._multiDrawStarts,Re=K._multiDrawCounts,re=K._multiDrawCount,mn=It?N.get(It).bytesPerElement:1,ys=Tt.get(it).currentProgram.getUniforms();for(let gn=0;gn<re;gn++)ys.setValue(U,"_gl_DrawID",gn),me.render(Wt[gn]/mn,Re[gn])}else if(K.isInstancedMesh)me.renderInstances(ne,Pe,K.count);else if(nt.isInstancedBufferGeometry){const Wt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Re=Math.min(nt.instanceCount,Wt);me.renderInstances(ne,Pe,Re)}else me.render(ne,Pe)};function ve(C,Z,nt){C.transparent===!0&&C.side===Ke&&C.forceSinglePass===!1?(C.side=pn,C.needsUpdate=!0,na(C,Z,nt),C.side=Xi,C.needsUpdate=!0,na(C,Z,nt),C.side=Ke):na(C,Z,nt)}this.compile=function(C,Z,nt=null){nt===null&&(nt=C),d=zt.get(nt),d.init(Z),x.push(d),nt.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(d.pushLight(K),K.castShadow&&d.pushShadow(K))}),C!==nt&&C.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(d.pushLight(K),K.castShadow&&d.pushShadow(K))}),d.setupLights();const it=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const vt=K.material;if(vt)if(Array.isArray(vt))for(let Rt=0;Rt<vt.length;Rt++){const Ut=vt[Rt];ve(Ut,nt,K),it.add(Ut)}else ve(vt,nt,K),it.add(vt)}),d=x.pop(),it},this.compileAsync=function(C,Z,nt=null){const it=this.compile(C,Z,nt);return new Promise(K=>{function vt(){if(it.forEach(function(Rt){Tt.get(Rt).currentProgram.isReady()&&it.delete(Rt)}),it.size===0){K(C);return}setTimeout(vt,10)}St.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let le=null;function fi(C){le&&le(C)}function Zn(){Yi.stop()}function Gc(){Yi.start()}const Yi=new pu;Yi.setAnimationLoop(fi),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(C){le=C,ut.setAnimationLoop(C),C===null?Yi.stop():Yi.start()},ut.addEventListener("sessionstart",Zn),ut.addEventListener("sessionend",Gc),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(Z),Z=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,Z,L),d=zt.get(C,x.length),d.init(Z),x.push(d),W.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$.setFromProjectionMatrix(W,ri,Z.reversedDepth),k=this.localClippingEnabled,Y=xt.init(this.clippingPlanes,k),p=at.get(C,_.length),p.init(),_.push(p),ut.enabled===!0&&ut.isPresenting===!0){const vt=M.xr.getDepthSensingMesh();vt!==null&&po(vt,Z,-1/0,M.sortObjects)}po(C,Z,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(b,R),rt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,rt&&Ft.addToRenderList(p,C),this.info.render.frame++,Y===!0&&xt.beginShadows();const nt=d.state.shadowsArray;kt.render(nt,C,Z),Y===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const it=p.opaque,K=p.transmissive;if(d.setupLights(),Z.isArrayCamera){const vt=Z.cameras;if(K.length>0)for(let Rt=0,Ut=vt.length;Rt<Ut;Rt++){const It=vt[Rt];$c(it,K,C,It)}rt&&Ft.render(C);for(let Rt=0,Ut=vt.length;Rt<Ut;Rt++){const It=vt[Rt];Wc(p,C,It,It.viewport)}}else K.length>0&&$c(it,K,C,Z),rt&&Ft.render(C),Wc(p,C,Z);L!==null&&A===0&&(jt.updateMultisampleRenderTarget(L),jt.updateRenderTargetMipmap(L)),C.isScene===!0&&C.onAfterRender(M,C,Z),ht.resetDefaultState(),S=-1,E=null,x.pop(),x.length>0?(d=x[x.length-1],Y===!0&&xt.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function po(C,Z,nt,it){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)nt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||$.intersectsSprite(C)){it&&z.setFromMatrixPosition(C.matrixWorld).applyMatrix4(W);const Rt=Q.update(C),Ut=C.material;Ut.visible&&p.push(C,Rt,Ut,nt,z.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||$.intersectsObject(C))){const Rt=Q.update(C),Ut=C.material;if(it&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),z.copy(C.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),z.copy(Rt.boundingSphere.center)),z.applyMatrix4(C.matrixWorld).applyMatrix4(W)),Array.isArray(Ut)){const It=Rt.groups;for(let Xt=0,qt=It.length;Xt<qt;Xt++){const Ht=It[Xt],ne=Ut[Ht.materialIndex];ne&&ne.visible&&p.push(C,Rt,ne,nt,z.z,Ht)}}else Ut.visible&&p.push(C,Rt,Ut,nt,z.z,null)}}const vt=C.children;for(let Rt=0,Ut=vt.length;Rt<Ut;Rt++)po(vt[Rt],Z,nt,it)}function Wc(C,Z,nt,it){const K=C.opaque,vt=C.transmissive,Rt=C.transparent;d.setupLightsView(nt),Y===!0&&xt.setGlobalState(M.clippingPlanes,nt),it&&yt.viewport(D.copy(it)),K.length>0&&ea(K,Z,nt),vt.length>0&&ea(vt,Z,nt),Rt.length>0&&ea(Rt,Z,nt),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function $c(C,Z,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[it.id]===void 0&&(d.state.transmissionRenderTarget[it.id]=new _s(1,1,{generateMipmaps:!0,type:St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float")?Zr:ci,minFilter:fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const vt=d.state.transmissionRenderTarget[it.id],Rt=it.viewport||D;vt.setSize(Rt.z*M.transmissionResolutionScale,Rt.w*M.transmissionResolutionScale);const Ut=M.getRenderTarget(),It=M.getActiveCubeFace(),Xt=M.getActiveMipmapLevel();M.setRenderTarget(vt),M.getClearColor(J),tt=M.getClearAlpha(),tt<1&&M.setClearColor(16777215,.5),M.clear(),rt&&Ft.render(nt);const qt=M.toneMapping;M.toneMapping=Vi;const Ht=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),d.setupLightsView(it),Y===!0&&xt.setGlobalState(M.clippingPlanes,it),ea(C,nt,it),jt.updateMultisampleRenderTarget(vt),jt.updateRenderTargetMipmap(vt),St.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ue=0,Pe=Z.length;ue<Pe;ue++){const ye=Z[ue],me=ye.object,Wt=ye.geometry,Re=ye.material,re=ye.group;if(Re.side===Ke&&me.layers.test(it.layers)){const mn=Re.side;Re.side=pn,Re.needsUpdate=!0,Xc(me,nt,it,Wt,Re,re),Re.side=mn,Re.needsUpdate=!0,ne=!0}}ne===!0&&(jt.updateMultisampleRenderTarget(vt),jt.updateRenderTargetMipmap(vt))}M.setRenderTarget(Ut,It,Xt),M.setClearColor(J,tt),Ht!==void 0&&(it.viewport=Ht),M.toneMapping=qt}function ea(C,Z,nt){const it=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,vt=C.length;K<vt;K++){const Rt=C[K],Ut=Rt.object,It=Rt.geometry,Xt=Rt.group;let qt=Rt.material;qt.allowOverride===!0&&it!==null&&(qt=it),Ut.layers.test(nt.layers)&&Xc(Ut,Z,nt,It,qt,Xt)}}function Xc(C,Z,nt,it,K,vt){C.onBeforeRender(M,Z,nt,it,K,vt),C.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(M,Z,nt,it,C,vt),K.transparent===!0&&K.side===Ke&&K.forceSinglePass===!1?(K.side=pn,K.needsUpdate=!0,M.renderBufferDirect(nt,Z,it,K,C,vt),K.side=Xi,K.needsUpdate=!0,M.renderBufferDirect(nt,Z,it,K,C,vt),K.side=Ke):M.renderBufferDirect(nt,Z,it,K,C,vt),C.onAfterRender(M,Z,nt,it,K,vt)}function na(C,Z,nt){Z.isScene!==!0&&(Z=et);const it=Tt.get(C),K=d.state.lights,vt=d.state.shadowsArray,Rt=K.state.version,Ut=lt.getParameters(C,K.state,vt,Z,nt),It=lt.getProgramCacheKey(Ut);let Xt=it.programs;it.environment=C.isMeshStandardMaterial?Z.environment:null,it.fog=Z.fog,it.envMap=(C.isMeshStandardMaterial?fe:ge).get(C.envMap||it.environment),it.envMapRotation=it.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,Xt===void 0&&(C.addEventListener("dispose",ct),Xt=new Map,it.programs=Xt);let qt=Xt.get(It);if(qt!==void 0){if(it.currentProgram===qt&&it.lightsStateVersion===Rt)return Yc(C,Ut),qt}else Ut.uniforms=lt.getUniforms(C),C.onBeforeCompile(Ut,M),qt=lt.acquireProgram(Ut,It),Xt.set(It,qt),it.uniforms=Ut.uniforms;const Ht=it.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ht.clippingPlanes=xt.uniform),Yc(C,Ut),it.needsLights=Gu(C),it.lightsStateVersion=Rt,it.needsLights&&(Ht.ambientLightColor.value=K.state.ambient,Ht.lightProbe.value=K.state.probe,Ht.directionalLights.value=K.state.directional,Ht.directionalLightShadows.value=K.state.directionalShadow,Ht.spotLights.value=K.state.spot,Ht.spotLightShadows.value=K.state.spotShadow,Ht.rectAreaLights.value=K.state.rectArea,Ht.ltc_1.value=K.state.rectAreaLTC1,Ht.ltc_2.value=K.state.rectAreaLTC2,Ht.pointLights.value=K.state.point,Ht.pointLightShadows.value=K.state.pointShadow,Ht.hemisphereLights.value=K.state.hemi,Ht.directionalShadowMap.value=K.state.directionalShadowMap,Ht.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ht.spotShadowMap.value=K.state.spotShadowMap,Ht.spotLightMatrix.value=K.state.spotLightMatrix,Ht.spotLightMap.value=K.state.spotLightMap,Ht.pointShadowMap.value=K.state.pointShadowMap,Ht.pointShadowMatrix.value=K.state.pointShadowMatrix),it.currentProgram=qt,it.uniformsList=null,qt}function qc(C){if(C.uniformsList===null){const Z=C.currentProgram.getUniforms();C.uniformsList=Ba.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function Yc(C,Z){const nt=Tt.get(C);nt.outputColorSpace=Z.outputColorSpace,nt.batching=Z.batching,nt.batchingColor=Z.batchingColor,nt.instancing=Z.instancing,nt.instancingColor=Z.instancingColor,nt.instancingMorph=Z.instancingMorph,nt.skinning=Z.skinning,nt.morphTargets=Z.morphTargets,nt.morphNormals=Z.morphNormals,nt.morphColors=Z.morphColors,nt.morphTargetsCount=Z.morphTargetsCount,nt.numClippingPlanes=Z.numClippingPlanes,nt.numIntersection=Z.numClipIntersection,nt.vertexAlphas=Z.vertexAlphas,nt.vertexTangents=Z.vertexTangents,nt.toneMapping=Z.toneMapping}function Hu(C,Z,nt,it,K){Z.isScene!==!0&&(Z=et),jt.resetTextureUnits();const vt=Z.fog,Rt=it.isMeshStandardMaterial?Z.environment:null,Ut=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:er,It=(it.isMeshStandardMaterial?fe:ge).get(it.envMap||Rt),Xt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,qt=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Ht=!!nt.morphAttributes.position,ne=!!nt.morphAttributes.normal,ue=!!nt.morphAttributes.color;let Pe=Vi;it.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Pe=M.toneMapping);const ye=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,me=ye!==void 0?ye.length:0,Wt=Tt.get(it),Re=d.state.lights;if(Y===!0&&(k===!0||C!==E)){const sn=C===E&&it.id===S;xt.setState(it,C,sn)}let re=!1;it.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Re.state.version||Wt.outputColorSpace!==Ut||K.isBatchedMesh&&Wt.batching===!1||!K.isBatchedMesh&&Wt.batching===!0||K.isBatchedMesh&&Wt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Wt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Wt.instancing===!1||!K.isInstancedMesh&&Wt.instancing===!0||K.isSkinnedMesh&&Wt.skinning===!1||!K.isSkinnedMesh&&Wt.skinning===!0||K.isInstancedMesh&&Wt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Wt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Wt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Wt.instancingMorph===!1&&K.morphTexture!==null||Wt.envMap!==It||it.fog===!0&&Wt.fog!==vt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==xt.numPlanes||Wt.numIntersection!==xt.numIntersection)||Wt.vertexAlphas!==Xt||Wt.vertexTangents!==qt||Wt.morphTargets!==Ht||Wt.morphNormals!==ne||Wt.morphColors!==ue||Wt.toneMapping!==Pe||Wt.morphTargetsCount!==me)&&(re=!0):(re=!0,Wt.__version=it.version);let mn=Wt.currentProgram;re===!0&&(mn=na(it,Z,K));let ys=!1,gn=!1,fr=!1;const Ce=mn.getUniforms(),Tn=Wt.uniforms;if(yt.useProgram(mn.program)&&(ys=!0,gn=!0,fr=!0),it.id!==S&&(S=it.id,gn=!0),ys||E!==C){yt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ce.setValue(U,"projectionMatrix",C.projectionMatrix),Ce.setValue(U,"viewMatrix",C.matrixWorldInverse);const fn=Ce.map.cameraPosition;fn!==void 0&&fn.setValue(U,st.setFromMatrixPosition(C.matrixWorld)),Ct.logarithmicDepthBuffer&&Ce.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ce.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,gn=!0,fr=!0)}if(K.isSkinnedMesh){Ce.setOptional(U,K,"bindMatrix"),Ce.setOptional(U,K,"bindMatrixInverse");const sn=K.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Ce.setValue(U,"boneTexture",sn.boneTexture,jt))}K.isBatchedMesh&&(Ce.setOptional(U,K,"batchingTexture"),Ce.setValue(U,"batchingTexture",K._matricesTexture,jt),Ce.setOptional(U,K,"batchingIdTexture"),Ce.setValue(U,"batchingIdTexture",K._indirectTexture,jt),Ce.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&Ce.setValue(U,"batchingColorTexture",K._colorsTexture,jt));const An=nt.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&mt.update(K,nt,mn),(gn||Wt.receiveShadow!==K.receiveShadow)&&(Wt.receiveShadow=K.receiveShadow,Ce.setValue(U,"receiveShadow",K.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Tn.envMap.value=It,Tn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&Z.environment!==null&&(Tn.envMapIntensity.value=Z.environmentIntensity),gn&&(Ce.setValue(U,"toneMappingExposure",M.toneMappingExposure),Wt.needsLights&&Vu(Tn,fr),vt&&it.fog===!0&&dt.refreshFogUniforms(Tn,vt),dt.refreshMaterialUniforms(Tn,it,G,X,d.state.transmissionRenderTarget[C.id]),Ba.upload(U,qc(Wt),Tn,jt)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Ba.upload(U,qc(Wt),Tn,jt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ce.setValue(U,"center",K.center),Ce.setValue(U,"modelViewMatrix",K.modelViewMatrix),Ce.setValue(U,"normalMatrix",K.normalMatrix),Ce.setValue(U,"modelMatrix",K.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const sn=it.uniformsGroups;for(let fn=0,mo=sn.length;fn<mo;fn++){const ji=sn[fn];_t.update(ji,mn),_t.bind(ji,mn)}}return mn}function Vu(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Gu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,Z,nt){const it=Tt.get(C);it.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),Tt.get(C.texture).__webglTexture=Z,Tt.get(C.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:nt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){const nt=Tt.get(C);nt.__webglFramebuffer=Z,nt.__useDefaultFramebuffer=Z===void 0};const Wu=U.createFramebuffer();this.setRenderTarget=function(C,Z=0,nt=0){L=C,w=Z,A=nt;let it=!0,K=null,vt=!1,Rt=!1;if(C){const It=Tt.get(C);if(It.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(U.FRAMEBUFFER,null),it=!1;else if(It.__webglFramebuffer===void 0)jt.setupRenderTarget(C);else if(It.__hasExternalTextures)jt.rebindTextures(C,Tt.get(C.texture).__webglTexture,Tt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ht=C.depthTexture;if(It.__boundDepthTexture!==Ht){if(Ht!==null&&Tt.has(Ht)&&(C.width!==Ht.image.width||C.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(C)}}const Xt=C.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Rt=!0);const qt=Tt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qt[Z])?K=qt[Z][nt]:K=qt[Z],vt=!0):C.samples>0&&jt.useMultisampledRTT(C)===!1?K=Tt.get(C).__webglMultisampledFramebuffer:Array.isArray(qt)?K=qt[nt]:K=qt,D.copy(C.viewport),V.copy(C.scissor),q=C.scissorTest}else D.copy(P).multiplyScalar(G).floor(),V.copy(H).multiplyScalar(G).floor(),q=O;if(nt!==0&&(K=Wu),yt.bindFramebuffer(U.FRAMEBUFFER,K)&&it&&yt.drawBuffers(C,K),yt.viewport(D),yt.scissor(V),yt.setScissorTest(q),vt){const It=Tt.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Z,It.__webglTexture,nt)}else if(Rt){const It=Z;for(let Xt=0;Xt<C.textures.length;Xt++){const qt=Tt.get(C.textures[Xt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Xt,qt.__webglTexture,nt,It)}}else if(C!==null&&nt!==0){const It=Tt.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,It.__webglTexture,nt)}S=-1},this.readRenderTargetPixels=function(C,Z,nt,it,K,vt,Rt,Ut=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(It=It[Rt]),It){yt.bindFramebuffer(U.FRAMEBUFFER,It);try{const Xt=C.textures[Ut],qt=Xt.format,Ht=Xt.type;if(!Ct.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-it&&nt>=0&&nt<=C.height-K&&(C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ut),U.readPixels(Z,nt,it,K,ft.convert(qt),ft.convert(Ht),vt))}finally{const Xt=L!==null?Tt.get(L).__webglFramebuffer:null;yt.bindFramebuffer(U.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(C,Z,nt,it,K,vt,Rt,Ut=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(It=It[Rt]),It)if(Z>=0&&Z<=C.width-it&&nt>=0&&nt<=C.height-K){yt.bindFramebuffer(U.FRAMEBUFFER,It);const Xt=C.textures[Ut],qt=Xt.format,Ht=Xt.type;if(!Ct.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ne),U.bufferData(U.PIXEL_PACK_BUFFER,vt.byteLength,U.STREAM_READ),C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ut),U.readPixels(Z,nt,it,K,ft.convert(qt),ft.convert(Ht),0);const ue=L!==null?Tt.get(L).__webglFramebuffer:null;yt.bindFramebuffer(U.FRAMEBUFFER,ue);const Pe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await i0(U,Pe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ne),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,vt),U.deleteBuffer(ne),U.deleteSync(Pe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,nt=0){const it=Math.pow(2,-nt),K=Math.floor(C.image.width*it),vt=Math.floor(C.image.height*it),Rt=Z!==null?Z.x:0,Ut=Z!==null?Z.y:0;jt.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,nt,0,0,Rt,Ut,K,vt),yt.unbindTexture()};const $u=U.createFramebuffer(),Xu=U.createFramebuffer();this.copyTextureToTexture=function(C,Z,nt=null,it=null,K=0,vt=null){vt===null&&(K!==0?(Hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=K,K=0):vt=0);let Rt,Ut,It,Xt,qt,Ht,ne,ue,Pe;const ye=C.isCompressedTexture?C.mipmaps[vt]:C.image;if(nt!==null)Rt=nt.max.x-nt.min.x,Ut=nt.max.y-nt.min.y,It=nt.isBox3?nt.max.z-nt.min.z:1,Xt=nt.min.x,qt=nt.min.y,Ht=nt.isBox3?nt.min.z:0;else{const An=Math.pow(2,-K);Rt=Math.floor(ye.width*An),Ut=Math.floor(ye.height*An),C.isDataArrayTexture?It=ye.depth:C.isData3DTexture?It=Math.floor(ye.depth*An):It=1,Xt=0,qt=0,Ht=0}it!==null?(ne=it.x,ue=it.y,Pe=it.z):(ne=0,ue=0,Pe=0);const me=ft.convert(Z.format),Wt=ft.convert(Z.type);let Re;Z.isData3DTexture?(jt.setTexture3D(Z,0),Re=U.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(jt.setTexture2DArray(Z,0),Re=U.TEXTURE_2D_ARRAY):(jt.setTexture2D(Z,0),Re=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Z.unpackAlignment);const re=U.getParameter(U.UNPACK_ROW_LENGTH),mn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ys=U.getParameter(U.UNPACK_SKIP_PIXELS),gn=U.getParameter(U.UNPACK_SKIP_ROWS),fr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ye.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ye.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Xt),U.pixelStorei(U.UNPACK_SKIP_ROWS,qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ht);const Ce=C.isDataArrayTexture||C.isData3DTexture,Tn=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){const An=Tt.get(C),sn=Tt.get(Z),fn=Tt.get(An.__renderTarget),mo=Tt.get(sn.__renderTarget);yt.bindFramebuffer(U.READ_FRAMEBUFFER,fn.__webglFramebuffer),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,mo.__webglFramebuffer);for(let ji=0;ji<It;ji++)Ce&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Tt.get(C).__webglTexture,K,Ht+ji),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Tt.get(Z).__webglTexture,vt,Pe+ji)),U.blitFramebuffer(Xt,qt,Rt,Ut,ne,ue,Rt,Ut,U.DEPTH_BUFFER_BIT,U.NEAREST);yt.bindFramebuffer(U.READ_FRAMEBUFFER,null),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||Tt.has(C)){const An=Tt.get(C),sn=Tt.get(Z);yt.bindFramebuffer(U.READ_FRAMEBUFFER,$u),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Xu);for(let fn=0;fn<It;fn++)Ce?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,An.__webglTexture,K,Ht+fn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,An.__webglTexture,K),Tn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,sn.__webglTexture,vt,Pe+fn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,sn.__webglTexture,vt),K!==0?U.blitFramebuffer(Xt,qt,Rt,Ut,ne,ue,Rt,Ut,U.COLOR_BUFFER_BIT,U.NEAREST):Tn?U.copyTexSubImage3D(Re,vt,ne,ue,Pe+fn,Xt,qt,Rt,Ut):U.copyTexSubImage2D(Re,vt,ne,ue,Xt,qt,Rt,Ut);yt.bindFramebuffer(U.READ_FRAMEBUFFER,null),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Tn?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Re,vt,ne,ue,Pe,Rt,Ut,It,me,Wt,ye.data):Z.isCompressedArrayTexture?U.compressedTexSubImage3D(Re,vt,ne,ue,Pe,Rt,Ut,It,me,ye.data):U.texSubImage3D(Re,vt,ne,ue,Pe,Rt,Ut,It,me,Wt,ye):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,vt,ne,ue,Rt,Ut,me,Wt,ye.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,vt,ne,ue,ye.width,ye.height,me,ye.data):U.texSubImage2D(U.TEXTURE_2D,vt,ne,ue,Rt,Ut,me,Wt,ye);U.pixelStorei(U.UNPACK_ROW_LENGTH,re),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,mn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ys),U.pixelStorei(U.UNPACK_SKIP_ROWS,gn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,fr),vt===0&&Z.generateMipmaps&&U.generateMipmap(Re),yt.unbindTexture()},this.initRenderTarget=function(C){Tt.get(C).__webglFramebuffer===void 0&&jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?jt.setTextureCube(C,0):C.isData3DTexture?jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?jt.setTexture2DArray(C,0):jt.setTexture2D(C,0),yt.unbindTexture()},this.resetState=function(){w=0,A=0,L=null,yt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const je=[{name:"Old street",place:"The original",sky:"#ffdfaa",haze:"#ffd69f",earth:["#8D7965","#877261","#544944"],accent:"#dd512f",rim:["#aa5037","#ca6b43","#94412e"]},{name:"Goa",place:"Palm beach",sky:"#5ac6fa",haze:"#ffefd0",earth:["#E6DCC7","#d3cbbc","#a69987"],accent:"#159892",rim:["#926044","#b97751","#804535"]},{name:"Rajasthan",place:"Sandstone haveli",sky:"#85bfdf",haze:"#ffdea0",earth:["#C6A16B","#c29b64","#a4794b"],accent:"#b93d45",rim:["#d18e62","#eaa46c","#b76652"]},{name:"Kerala",place:"Backwater garden",sky:"#8ad9df",haze:"#fff7c5",earth:["#995D40","#915134","#733c2a"],accent:"#9bbe36",rim:["#7c4334","#a24d38","#d06b44"]},{name:"Punjab",place:"Wheat courtyard",sky:"#6cc7ec",haze:"#fff3b3",earth:["#B29A77","#aa8e65","#826140"],accent:"#ca4134",rim:["#ae5633","#c15e36","#944532"]},{name:"Himachal Pradesh",place:"Cedar terrace",sky:"#60acd9",haze:"#dbf5ff",earth:["#8B8274","#857e74","#645e53"],accent:"#287684",rim:["#707684","#987c6b","#586471"]}],xu=i=>typeof i=="number"&&Number.isInteger(i)&&i>=0&&i<je.length?i:0,Bn=2*Math.PI,{sin:De,cos:Ue,abs:ns}=Math;function Tg(i,t){const e=je[i],n=[],s=[],r=new Map;let o=7231+i*521,a=0;function l(){return o=o*16807%2147483647,o/2147483647}const c=b=>b[Math.floor(l()*b.length)];function h(b,R,P,H,O=1){let $=r.get(H);$||($=new Kt(H),r.set(H,$));for(const[Y,k,W]of[b,R,P])a===0&&n.push(Y,k,W),a===1&&n.push(W,k,-Y),a===2&&n.push(-Y,k,-W),a===3&&n.push(-W,k,Y),s.push($.r*O,$.g*O,$.b*O)}function f(b,R,P,H,O,$=1){h(b,R,P,O,$),h(b,P,H,O,$)}function u(b,R,P,H,O,$,Y){const k=b-H/2,W=b+H/2,st=R+O/2,z=R-O/2,et=P+$/2,rt=P-$/2;f([k,z,et],[W,z,et],[W,st,et],[k,st,et],Y,.88),f([W,z,et],[W,z,rt],[W,st,rt],[W,st,et],Y,.55),f([k,z,rt],[k,z,et],[k,st,et],[k,st,rt],Y,1.06),f([W,z,rt],[k,z,rt],[k,st,rt],[W,st,rt],Y,.69),f([k,st,et],[W,st,et],[W,st,rt],[k,st,rt],Y,1.19),z>.05&&f([k,z,et],[k,z,rt],[W,z,rt],[W,z,et],Y,.42)}function m(b,R,P,H,O,$=7){const Y=new j(...b),k=new j(...R),W=k.sub(Y).normalize(),st=W.clone().cross(Math.abs(W.y)<.95?new j(0,1,0):new j(1,0,0)).normalize(),z=st.clone().cross(W);function et(rt,Mt,U){const Yt=Ue(Bn*Mt/$)*U,St=De(Bn*Mt/$)*U;return[rt[0]+Yt*st.x+St*z.x,rt[1]+Yt*st.y+St*z.y,rt[2]+Yt*st.z+St*z.z]}for(let rt=0;rt<$;rt++){const Mt=et(b,rt,P),U=et(b,rt+1,P),Yt=et(R,rt,H),St=et(R,rt+1,H),Ct=.78+.28*Ue((rt+.4)*Bn/$);P&&h(Mt,U,Yt,O,Ct),H&&(h(Yt,U,St,O,Ct),h(Yt,St,R,O,1.12))}}function v(b,R,P,H,O,$,Y,k=8){const W=st=>[b+Ue(st*Bn/k)*H,R,P+De(st*Bn/k)*$];for(let st=0;st<k;st++){const z=W(st),et=W(st+1),rt=1-.19*Ue(st*Bn/k);h(z,et,[b,R+O,P],Y,rt),O&&h(z,et,[b,R-O,P],Y,rt*.6)}}function g(b,R,P,H){v(b+.2,.015,R,P,H*.001,H,i===1?"#ca915b":i===5?"#715f57":"#8e523a")}function p(b,R,P,H){m([b,.03,R],[b+.17,P*.84,R],.17,.11,"#69442e");for(let O=0;O<8;O++){const $=Ue(O*2.4),Y=De(O*2.4);O%3===0&&m([b+.1,P*.44,R],[b+$,P*.83,R+Y],.082,.044,"#63452c",5),v(b+$*.95,P*.79+l()*.95,R+Y*.84,1.38,1.03,1.53,O%3?H:"#799739")}}function d(b,R,P,H){const O=["#8f5733","#a06a40","#805339"],$=z=>[b+H*(z+.22*De(z*Math.PI)),P*z,R-.48*z*z];for(let z=0;z<10;z++)m($(z/10),$(z/10+.104),.22-z*.009,.19-z*.009,O[z%3]);const[Y,k,W]=$(1),st=n.length;for(let z=0;z<12;z++){const et=z*2.399,rt=Ue(et),Mt=De(et),U=(2.18+l()*.87)*P/5.6,Yt=z%3===1?1.16:-1.09-l()*.68,St=c(["#1a6247","#267545","#318447","#155643"]),Ct=c(["#66ac31","#94b52a","#399841","#65ac44"]),yt=(Vt,Tt)=>[Y+rt*U*Vt+Mt*Tt,k+Yt*Vt+De(Vt*Math.PI)*.79-ns(Tt)*.68,W+Mt*U*Vt-rt*Tt];for(let Vt=0;Vt<7;Vt++){const Tt=Vt/7,jt=(Vt+1)/7,ge=.48*De((Tt+.03)*Math.PI)**.65;for(const fe of[1,-1]){const N=yt(Tt,0),T=yt(jt,0),Q=yt(Tt+.083,ge*fe),lt=yt(jt+.033,ge*.83*fe);f(N,T,lt,Q,fe>0?Ct:St,1-Vt*.024),h(Q,lt,yt(jt+.139,ge*fe*.78),St)}}}!a&&R>-15&&t?.take("palm",n,s,st,Y,k,W);for(let z=0;z<5;z++)v(Y+Ue(z*1.3)*.31,k-.28-l()*.22,W+De(z*1.3)*.29,.19,.285,.19,z%2?"#ed9b30":"#84512c")}function _(b,R,P){const H=n.length;m([b,0,R],[b,P,R],.11,.08,"#72992f");for(let O=0;O<9;O++){const $=O*2.4,Y=Ue($),k=De($),W=O%3*.56,st=(z,et)=>[b+z*Y*P*.65+et*k,P*.58+De(z*2.67)*P*.44+z*W-.39*ns(et),R+z*k*P*.65-et*Y];for(let z=0;z<5;z++)for(const et of[-1,1]){const rt=z/5,Mt=rt+.2,U=et*.47;f(st(rt,0),st(Mt,0),st(Mt,U*De(Mt*Math.PI)),st(rt+.015,U*De(rt*Math.PI)),et>0?"#82b737":"#31823a",.79+O%3*.14)}}a||t?.take("banana",n,s,H,b,P,R)}function x(b,R,P,H){const O=n.length;v(b+.19,.199,R+.18,P*1.08,.004,.91,H?"#188594":"#136c63");for(const k of[-1,1])v(b+k*P*.4,.206,R+.86,.63,.001,.038,H?"#9bfff1":"#6ecba7");const $=n.length-O,Y=(k,W,st)=>{const z=k/5;return[b+z*P,st+.43*z*z,R+W*(1-z*z)*.72+.23*z]};for(let k=-5;k<5;k++){for(const W of[-1,1])f(Y(k,W*.7,.08),Y(k+1,W*.7,.08),Y(k+1,W,.62),Y(k,W,.62),H?"#156480":"#5a3022",.8+.21*l()),f(Y(k,W,.62),Y(k+1,W,.62),Y(k+1,W,.75),Y(k,W,.75),H?"#f34e27":"#d38b37"),f(Y(k,W,.75),Y(k+1,W,.75),Y(k+1,W*.91,.765),Y(k,W*.91,.765),"#ffda87");f(Y(k,-.92,.67),Y(k+1,-.92,.67),Y(k+1,.92,.67),Y(k,.92,.67),"#412e2a")}for(const k of[-3,0,2])m(Y(k,-1,.77),Y(k,1,.77),.082,.082,"#eeb468",4);H&&(m([b-.66,.66,R],[b-.64,2.21,R],.056,.031,"#64442c"),h([b-.64,2.21,R],[b+.19,2.05,R],[b-.64,1.82,R],"#ec4629"),u(b+.74,.96,R,.53,.52,.55,"#eea527"),u(b+.74,1.22,R,.56,.075,.58,"#fff5ca"),m([b-1.32,1,R+.4],[b-2.27,.12,R+1.11],.055,.096,"#864829")),a||t?.take("boat",n,s,O,b,0,R,$)}function M(b,R,P,H,O,$){const Y=n.length;for(let k=0;k<68;k++){const W=O+l()*($-O),st=R-l()*P,z=.13+l()*(i===3?.84:1.18),et=i===3?1.8:1;f([W,b,st],[W+z,b,st-.036*et],[W+z*1.4,b,st+.05*et],[W+.2,b,st+.09*et],c(H))}a||t?.take("ripple",n,s,Y)}function y(){const b=n.length,R=["#b5ead2","#6ae2d0","#29c4bf","#10acae","#1398aa","#157e9d","#136b94"],P=(O,$)=>[O*1.65,.054+$*.012,-9.73-.48*De(O*.44)-.16*De(O*2.5)-[0,.33,1.34,2.9,5.8,9,16,38][$]];for(let O=-27;O<27;O++)for(let $=0;$<7;$++){const Y=P(O,$),k=P(O+1,$);f(Y,k,P(O+1,$+1),P(O,$+1),R[$]),($===0||$===3)&&f([Y[0],Y[1]+.025,Y[2]],[k[0],k[1]+.025,k[2]],[k[0],k[1]+.025,k[2]-.2*l()],[Y[0],Y[1]+.025,Y[2]-.15],"#fffce5")}t?.take("wave",n,s,b);const H=n.length;for(let O=0;O<3;O++)for(let $=-18;$<18;$++){if(($*3+O)%7===0)continue;const Y=(k,W)=>[k*.68,.176+W*.035,-10.58-O*2.79+.31*De(k*.54+O*1.41)+W*.143];f(Y($,0),Y($+.99,0),Y($+.85,1),Y($+.16,.6),O?"#8af4ee":"#fffce6")}t?.take("foam",n,s,H),M(.18,-11,11,["#d7fff1","#91ece3","#84dada"],-16,16);for(let O=0;O<9;O++)v(-22+O*2,0,-28-l()*3,4,4.1-O*.41,3,"#6ba697");x(2.64,-10.8,2.62,!0);for(const[O,$,Y]of[[-5.7,-11.6,4.3],[-8.2,-13,6.26],[8.8,-12.4,5.06]]){v(O,$<-12?.23:.206,$,2.38,.25,1.61,"#ffe9a8",12),v(O,.315,$,2.16,.29,1.44,"#f5cb80",12);for(let k=0;k<7;k++)v(O+Ue(k)*.87,.49,$+De(k)*.75,.36,.29,.32,k%2?"#68962e":"#3e8c48");d(O,$,Y,O<0?1.22:-1.27)}for(let O=0;O<3;O++){const $=-2+O*5.65,Y=-22-O*3.8;h([$,1,Y],[$,2.73,Y],[$-1.04,.89,Y],"#fff9d5"),h([$+.1,1,Y],[$+.1,2.2,Y],[$+.82,.93,Y],O%2?"#fc765c":"#ffd679"),f([$-1.31,.87,Y],[$+1.01,.87,Y],[$+.7,.39,Y],[$-.82,.39,Y],"#345574"),m([$,.28,Y],[$,2.75,Y],.027,.027,"#79573d",4),v($,.202,Y,1.16,.01,.48,"#318291")}}function w(b,R,P){m([b,0,R],[b,3,R],.055,.055,"#e4b77a");const H=(O,$=2.16)=>[b+1.83*Ue(O*Bn/14),$,R+1.83*De(O*Bn/14)];for(let O=0;O<14;O++){const $=O%2?P:"#fff5cd";h([b,3.01,R],H(O),H(O+1),$,.84+l()*.26),h(H(O),H(O+.5,1.91),H(O+1),$,.82)}for(const O of[-.86,.64])u(b+O,.33,R+.36,1,.2,1.6,"#854126"),u(b+O,.48,R+.36,.93,.16,1.49,P),u(b+O,.58,R-.12,.85,.16,.49,"#ffedcc")}function A(b,R,P,H){for(const O of[-1,1])for(const $ of[-1,1]){const Y=b+H*.41*O,k=R+H*.41*$;m([Y,P,k],[Y,P+1.34,k],.103,.09,"#ffc174"),u(Y,P+1.22,k,.36,.18,.36,"#e79653")}u(b,P+1.42,R,H*1.23,.17,H*1.23,"#842e32"),u(b,P+1.6,R,H*1.13,.18,H*1.13,"#ffd083");for(let O=0;O<5;O++){const $=Y=>H*.49*Ue(Y*Math.PI/10);m([b,P+1.7+O*.19,R],[b,P+1.89+O*.19,R],$(O),$(O+1),"#db6852",14)}m([b,P+2.63,R],[b,P+3.19,R],.2,0,"#ffbf29")}function L(b,R,P,H){const O="#ffcb81",$="#a84336",Y="#552038";u(b,P*.5,R-1.46,6,P,3,H),u(b,.4,R+.08,6,.8,.31,$);for(const k of[P-.2,P-2.64,.81])u(b,k,R+.14,6.05,.16,.44,O);for(let k=0;k<3;k++){const W=b+(k-1)*1.88;for(const st of[0,1]){const z=st?P-2.33:.36,et=st?.644:.73,rt=st?1.11:1.6,Mt=R+(st?.65:.25);u(W,z+.74,(R+Mt)*.5,1.73,1.88,Mt-R,$),u(W,z+rt*.5,Mt+.05,2*et,rt,.13,Y);for(const U of[-1,1]){u(W+U*(et+.082),z+rt*.5,Mt+.13,.155,rt,.22,O),u(W+U*(et+.082),z+rt-.04,Mt+.13,.27,.17,.26,"#ffd896");for(let Yt=0;Yt<10;Yt++){const St=Vt=>[W+U*et*Ue(Vt*Math.PI/20),z+rt+.52*De(Vt*Math.PI/20)+.11*(Vt%2)+.13*(Vt===10?1:0),Mt+.144],Ct=St(Yt),yt=St(Yt+1);h([W,z+rt-.012,Mt+.144],Ct,yt,Y),f(Ct,yt,[yt[0]+.075*U,yt[1]+.095,yt[2]+.005],[Ct[0]+.075*U,Ct[1]+.095,Ct[2]+.005],O)}}if(st){for(let U=-3;U<=3;U++)u(W+.15*U,z+.93,Mt+.16,.044,.91,.036,"#ad604a"),u(W,z+.87+.12*U,Mt+.18,.99,.044,.029,"#a05341");u(W,z+.14,Mt+.18,1.6,.25,.31,"#ef9661");for(let U=-3;U<=3;U++)u(W+.2*U,z+.39,Mt+.18,.068,.45,.12,O);u(W,z+.61,Mt+.18,1.7,.1,.28,O),u(W,z+1.94,Mt,1.91,.13,1.1,"#fcad6d");for(const U of[-1,1])h([W+U*.24,z+2.12,Mt+.08],[W+U*.57,z+2.12,Mt+.08],[W+U*.4,z+2.28,Mt+.08],$)}else{for(let U=-2;U<=2;U++)u(W+.24*U,z+.72,Mt+.128,.225,1.45,.019,k%2?"#26787a":"#833333");for(const U of[.21,1.17])u(W,z+U,Mt+.15,1.33,.067,.057,"#eca454")}}}u(b,.184,R+.68,5.83,.36,1.45,"#c37755");for(let k=0;k<11;k++){const W=b+(k-5)*.536;u(W,P+.11,R,.395,.45,.34,$),h([W-.2,P+.33,R+.17],[W,P+.55,R+.17],[W+.2,P+.33,R+.17],$)}}function S(b,R,P,H){g(b,R,P*1.48,P*.91);const O=[.49,.89,1,.96,.75,.48,.48,.63,.63];for(let $=0;$<O.length-1;$++)m([b,P*.246*$,R],[b,P*.246*($+1),R],O[$]*P,O[$+1]*P,$===3||$===6?"#ffce7c":H,12);v(b,P*1.97+.007,R,.51*P,.002,.51*P,"#532631",12)}function E(b,R,P,H){const O=H?"#455f75":"#bd3f24",$=H?"#b6ada2":"#ffe9ac",Y=H?"#6d3929":"#693327",k=H?"#e9d8a2":"#ffe0a4",W=3.3;u(b,P*.5,R-1.85,6.03,P,3.68,$),u(b,.34,R,6.33,.69,.42,H?"#736663":"#994430");for(let z=0;z<3;z++){const et=b+(z-1)*1.97;u(et,1.61,R+.05,1.51,2.17,.22,Y),u(et,1.57,R+.19,1.23,1.94,.088,z===1?"#392439":H?"#fab33d":"#145946");for(let rt=-1;rt<=1;rt++)u(et+rt*.33,1.58,R+.246,.058,2,.04,Y);z!==1&&u(et,1.65,R+.27,1.28,.072,.059,Y)}if(H){for(let z=0;z<10;z++)u(b,.41+z*.39,R+.12,6.12,.105,.26,Y);for(let z=-2;z<=2;z++)u(b+z*1.11,3.52,R+.284,.89,1.18,.146,"#ffc163"),u(b+z*1.11,3.52,R+.39,.09,1.18,.08,Y);u(b,2.56,R+.79,6.38,.21,1.99,Y);for(let z=-12;z<=12;z++)u(b+z*.25,3.07,R+1.52,.096,.95,.11,Y);u(b,3.51,R+1.53,6.42,.14,.16,k)}else u(b,.29,R+.9,6.15,.58,1.86,"#c4623e"),u(b,.62,R+.9,6.25,.084,1.97,"#fff3c7");for(const z of[-3,-1,1,3])u(b+z,P/2,R+1.37,.17,P,.2,Y),u(b+z,.78,R+1.37,.33,.4,.35,k),u(b+z,P-.28,R+1.37,.38,.46,.32,Y);const st=H?2.03:1.53;for(const z of[-1,1]){const et=W*(H?.91:.49),rt=(Mt,U)=>[b+(W+(et-W)*U)*Mt,P+st*U,R-1.12+z*3.18*(1-U)];f(rt(-1,0),rt(1,0),rt(1,1),rt(-1,1),O,z===1?1:.76),h(rt(z,0),rt(z,1),[b+W*z,P,R-1.12-z*3.18],O,.68);for(let Mt=-13;Mt<=13;Mt++)m(rt(Mt/13,0),rt(Mt/13,1),.059,.041,H?"#637c8a":"#f37238",4);for(const Mt of[-1,1])m(rt(Mt,0),rt(Mt,1),.114,.1,H?"#93b2bd":"#ff9357");m(rt(-1,0),rt(1,0),.128,.128,Y,4)}u(b,P+st,R-1.12,H?6.26:3.76,.19,.25,H?"#cddedf":"#f28d50")}function D(){u(0,.092,-19.4,36,.082,19.9,"#258c84"),u(0,.26,-25.41,40,.48,12.21,"#32784a");for(let b=-10;b<=10;b++)v(b*1.95,.75,-20.1,2.35,1+l()*.73,1.45,b%2?"#458751":"#67a13e");for(const b of[-1,1])v((b<0?10.76:9.43)*b,.22,-13.01,3.87,.61,3.44,"#55923d");v(2.18,.21,-12.28,1.63,.4,1.34,"#729d3b"),u(-2.16,.146,-11,8.64,.034,3.11,"#41a999"),u(-2.44,.14,-14.36,12.61,.026,1.25,"#207f7b"),M(.177,-9.93,6.84,["#d7ffca","#77e0c1","#238479","#a2e8bf"],-7.92,1.18),x(-1.71,-13.17,2.61,!1);for(let b=-5;b<6;b++)p(b*2.4,-22,3.4+l()*2.29,"#40824d"),b%2===0&&d(b*2.9,-20.9,5.2+l()*2.61,1);E(5.13,-12.13,3.18,!1),d(-7.31,-12.91,5.18,1.55),d(1.51,-12.4,6.12,-1.11);for(const b of[-8,-6.49,1.51,8.33])_(b,-10.6,2.32);for(let b=-4;b<5;b++)u(.44+b*.287,.23,-10.51,.27,.14,2.29,"#885334");for(const b of[-1,1])m([.44+b*1.29,0,-11.62],[.44+b*1.29,.86,-11.62],.092,.094,"#623c29")}function V(b){u(0,.28,-16,32,.49,10,"#da9623"),u(0,.73,-17,32,.6,9.7,"#f2b739");const R=n.length;for(let P=0;P<390;P++){const H=l()*24-12,O=-11.4-l()*3.65,$=1.14+l()*.62;if(ns(H-b)<3.43)continue;const Y=c(["#b88623","#eda724","#f5bc36","#ffe06a"]),k=[H,.31,O],W=[H+.18,$,O];h(k,[H-.08,.31,O],W,"#b49123"),h(k,[H-.23,$*.66,O],[H+.03,$*.47,O],Y),f([H+.11,$-.33,O],[H+.23,$-.29,O],[H+.32,$+.13,O],[H+.16,$,O],Y)}a||t?.take("wheat",n,s,R);for(let P=0;P<7;P++){const H=-9+P*3.2;u(H,.61,-10.71,.16,1.3,.2,"#723923");for(const O of[.39,.87])u(H+1.6,O,-10.79,3.25,.086,.1,"#a36635")}}function q(b,R){g(b,R,2.18,1);for(const P of[-1,1]){m([b-1.76,.81,R+P*.79],[b+1.76,.81,R+P*.79],.11,.11,"#7a3724"),m([b+P*1.76,.81,R-.8],[b+P*1.76,.81,R+.8],.11,.11,"#963b26");for(const H of[-1,1]){const O=b+P*1.76,$=R+H*.79;m([O,0,$],[O,1.06,$],.115,.14,"#974626");for(let Y=0;Y<3;Y++)m([O,.22+Y*.29,$],[O,.33+Y*.29,$],.14,.14,"#f6b449")}}for(let P=-11;P<=11;P++){const H=b+P*.143;for(let O=-5;O<=5;O++){const $=(ns(P)+ns(O))%6,Y=.86-(1-(P/12)**2)*(1-(O/6)**2)*.11;f([H-.074,Y,R+O*.143-.076],[H+.074,Y,R+O*.143-.076],[H+.074,Y,R+O*.143+.076],[H-.074,Y,R+O*.143+.076],["#ec3549","#f3ae38","#eddf9b","#137d85","#12606a","#ffc043"][$])}}for(let P=-10;P<=10;P++)u(b+P*.15,.82,R+.836,.15,.144,.076,P%3===0?"#ffe89b":P%3===1?"#c32749":"#157269");u(b+1.18,1,R,.62,.32,1.28,"#bd2f53");for(const P of[-.46,.46])u(b+1.18,1,R+P,.639,.334,.056,"#ffbd48")}function J(b,R){u(b,1.86,R-1.4,6.5,3.72,3,"#dc9555"),u(b,3.77,R-1.4,6.87,.19,3.6,"#fff2be"),u(b,4.09,R,6.56,.52,.41,"#b45834"),u(b,.38,R+.09,6.48,.76,.25,"#ae4627");for(const P of[-1,0,1]){const H=b+2.13*P;u(H,1.61,R+.15,1.59,2.67,.17,"#ffe4a0"),u(H,1.53,R+.28,1.27,2.54,.18,"#146069");for(let O=-2;O<=2;O++)u(H+O*.24,1.56,R+.39,.2,2.42,.057,"#228581");for(const O of[.48,1.53,2.44])u(H,O,R+.428,1.24,.073,.088,"#13585a");for(const O of[-1,1])h([H+O*.18,3.27,R+.13],[H,3.1,R+.13],[H,3.44,R+.13],"#fff9bf")}u(b,.149,R+.55,6.5,.298,1.1,"#bf6b46")}function tt(){for(let b=0;b<3;b++){const R=-37+b*6.3,P=[["#99bad6","#7c9ec5"],["#739abf","#5278a3"],["#4a758f","#325c76"]][b];for(let H=-5;H<=5;H++){const O=H*8+l()*3-1,$=5+l()*7,Y=(11+l()*6)*(1-b*.29),k=R+l()*.71,W=[O,Y,k],st=[O+2,0,k+2];for(const z of[-1,1]){const et=[O+z*$*.69,0,k+1.21];if(h([O+$*z,-1,k],et,W,P[0],.91),h(et,st,W,P[z>0?1:0]),!b){const rt=z>0?"#bed7ec":"#fffcec",Mt=[O+z*$*.24,Y*.76,k];h(W,Mt,[O+.58,Y*.71,k+.58],rt),h(Mt,[O+z*$*.14,Y*.83,k+.005],[O+z*$*.29,Y*.63,k+.31],rt)}}}}}function F(b,R,P){const H=n.length;m([b,.012,R],[b,P,R],P*.043,.019,"#45382c");for(let O=0;O<6;O++){const $=P*(.223-O*.024),Y=P*(.18+O*.126),k=c(["#126258","#1e6e60","#184b47","#347668"]);for(let W=0;W<9;W++){const st=rt=>[b+Ue(rt*Bn/9)*$,Y+l()*.19,R+De(rt*Bn/9)*$],z=st(W),et=st(W+1);h(z,et,[b,Y+P*.315,R],k,.84-.31*Ue(W*Bn/9)),h(z,et,[b,Y,R],k,.43)}}!a&&R>-16&&t?.take("cedar",n,s,H,b,P,R)}function X(){if(!a)y();else{for(let b=-4;b<=4;b++){const R=b*2.62;b%2===0&&d(R,-13-l(),4.6+l()*2.24,b%3?-1.16:1.73);for(let P=0;P<6;P++)v(R+l()*2,.62,-14-l(),1.53,1.52,1.41,c(["#267651","#5e9841","#a4b332"]))}w(-3,-11.82,"#f1573e"),w(3.55,-11.93,"#12a9ad")}}for(a=0;a<4;a++){if(i===1||i===4)for(const b of[-14,12]){const R=4.51+l()*1.29,P=n.length;for(let H=-3;H<=3;H++)v(b+H*1.86,R+Ue(H)*.48,-35,3.26,.76+.32*Ue(H),1.64,"#ffffeb");a||t?.take("cloud",n,s,P,b)}for(let b=0;b<no;b++){const R=((b+.5)*ps-se)/be,P=-11.389999999999999/be,H=(.213+l()*.062)/be,O=c(e.rim);u(R,H/2,P,(ps-.014)/be,H,.38/be,O);const $=(ps/2-.037)/be;if(f([R-$,H+.012,P-.154/be],[R+$,H+.012,P-.154/be],[R+$,H+.012,P+.154/be],[R-$,H+.012,P+.154/be],O,1.19),i===1)for(const Y of[-.31,.31])v(R+Y,H+.02,P,.034,.009,.036,"#664835");if(b%3===0){const Y=R+l()*.42;for(let k=0;k<4;k++)v(Y+l()*.51,.046,-8.37-l()*.26,.089,.062,.063,c(e.rim))}}if(!a&&(i===4||i===5)){u(0,.013,-8.83,25,.044,1.22,i===5?"#867b71":"#c28246");for(const b of[-1,1]){u(b*11.42,1.21,-8.22,4.65,2.42,.23,i===5?"#787981":"#ac5438"),u(b*11.42,2.42,-8.22,4.77,.13,.27,i===5?"#9ea4a8":"#deb061");for(let R=0;R<6;R++)v(b*(9.38+R*.72),2.39,-8.69,.85,.62+.34*Ue(R*2),.63,R%2?"#467248":"#65964a")}}if(i===1&&X(),i===2){for(let b=-1;b<=1;b++)L(6*b,-12.31-ns(b)*.48,5.48+ns(b)*.41,b%2?"#c65a42":"#ed8952"),b%2&&A(6*b,-13,5.9,2.22);for(const b of[-1,1]){u(b*11,2.82,-13.65,4.15,5.64,2,"#e98148"),u(b*11,5.64,-13.65,4.39,.32,2.26,"#ffc677");for(const R of[.58,2.53,5.16])u(b*11,R,-12.55,4.14,.11,.22,"#ffbe79");for(const R of[1.56,3.86]){u(b*10.55,R,-12.54,1.91,1.46,.17,"#ffbe79"),u(b*10.55,R,-12.42,1.66,1.23,.17,"#943337");for(let P=-3;P<=3;P++)for(let H=-2;H<=2;H++){const O=b*10.55+P*.214,$=R+H*.21;f([O-.083,$,-12.31],[O,$+.087,-12.31],[O+.083,$,-12.31],[O,$-.087,-12.31],"#ffd487")}}}for(const b of[-3.68,2.29,6.42])S(b,-9.64,.61,"#b73626"),S(b+.91,-9.36,.36,"#0d8495")}if(i===3)if(a%2===0)D();else for(let b=-1;b<=1;b++)E(b*7.34,-12.34,3.1,!1),d(b*7+3,-14.1,5.07,-.94),_(b*7+3,-10.99,2.74);if(i===4){V(a%2?3.74:-6.26);for(let b=-3;b<=3;b++)p(b*5,-18-l()*4,2.6+l()*3,"#668244");J(a%2?3.74:-6.26,-12.12),q(a%2?-1.92:2.89,a?-9.94:-10.39);for(let b=0;b<3;b++){const R=a%2?-6.3:7.14;m([R,b*.61,-11.15],[R,(b+1)*.61,-11.15],1.32-b*.13,1.2-b*.13,"#dfa33a"),m([R,b*.61+.22,-11.15],[R,b*.61+.31,-11.15],1.35-b*.13,1.34-b*.13,"#995432")}}if(i===5){if(tt(),!a)for(const b of[-8.7,6.7]){const R=n.length;for(let P=-4;P<=4;P++)v(b+P*1.39,6.18+Ue(P*.73)*.43+(b<0?.21:-1.05),-23.54+P*.14,2.81,.45+.22*Ue(P*1.9),1.54,"#cfe4ef",7);t?.take("cloud",n,s,R,b)}u(0,.094,-22.3,31,.16,23.9,"#6b9282");for(let b=-7;b<=7;b++)v(b*1.85,.312,-15.4,2.45,1.04+l()*.34,2.17,b%2?"#48786a":"#52847b");for(let b=-6;b<=6;b++)F(b*2.32,-18.7-l()*2,2.2+l()*2.7);E(a%2?5.53:-6.67,-13.35,4.42,!0);for(const b of a%2?[-8,-4,-2.34,10.05]:[-11.26,-2.11,4.12,6.23,7.46])F(b,-12.74-l()*1.4,4+l()*2.77);for(let b=-12;b<=12;b++)for(let R=0;R<3;R++)u(b*.87+.4*(R%2),.13+.26*R,-10.3,.85,.25,.52,c(e.rim))}if(i!==1&&i!==5)for(let b=0;b<7;b++){const R=l()*17-8.5,P=(a?-8.65:i===4?-10.69:i===3?-9.78:-10.32)-l()*.37;if(!(i===4&&R>0&&R<5||i===3&&R>-5.8&&R<1.27)){g(R,P,.55,.32);for(let H=0;H<10;H++){const O=H*2.4;h([R-.12,.03,P],[R+.13,.03,P],[R+.54*Ue(O),.25+l()*.48,P+.51*De(O)],c(["#427949","#6d8e2b","#acc535"]))}for(let H=0;H<4;H++)v(R+.33*Ue(H*1.7),.32+l()*.25,P+.16*De(H*1.7),.106,.118,.118,H%2?"#f64c63":"#ffc735",5)}}}const G=new Be;return G.setAttribute("position",new he(n,3)),G.setAttribute("color",new he(s,3)),G.scale(be,be,be),G.computeVertexNormals(),G}const Ui=i=>typeof i=="number"&&Number.isSafeInteger(i)&&i>0?i:0;class Ag{constructor(t=null){I(this,"bag",ld.map(()=>0));I(this,"stars",[0,0,0]);I(this,"round",0);I(this,"muted",!1);I(this,"arena",0);I(this,"skin",0);I(this,"stage",0);I(this,"cups",0);I(this,"run",0);I(this,"day","");I(this,"best",0);try{const e=JSON.parse(t||"{}");this.bag=this.bag.map((n,s)=>Ui(e.bag?.[s])),this.stars=this.stars.map((n,s)=>Math.min(3,Ui(e.stars?.[s]??e.done?.[s]))),(!e.version||e.version<5)&&this.stars.forEach((n,s)=>{n&&(this.bag[s+3]=Math.max(this.bag[s+3],1))}),this.round=Ui(e.round),this.muted=!!e.muted,this.arena=xu(e.arena),this.equip(Ui(e.skin)),this.stage=Math.min(Ui(e.stage),jr.length),this.cups=Ui(e.cups),this.run=Ui(e.run),this.day=typeof e.day=="string"?e.day:"",this.best=Math.min(Ui(e.best),3)}catch{}}encode(){const{bag:t,stars:e,round:n,muted:s,arena:r,skin:o,stage:a,cups:l,run:c,day:h,best:f}=this;return JSON.stringify({bag:t,stars:e,round:n,muted:s,arena:r,skin:o,stage:a,cups:l,run:c,day:h,best:f,done:e.map(u=>+!!u)})}newCup(){this.stage=0,this.run++}equip(t){return t===0||this.bag[t-1]>0?(this.skin=t,!0):!1}}const Dr=["Common","Uncommon","Rare","Epic","Legendary","Mythical"],Ur=["#d7e1e6","#97e9a8","#7fd7ff","#dab2ff","#ffcb50","#ff99ae"],Rg=[["Cat's Eye","#dea72a","#0b9068"],["Lemon Drop","#ffc918","#ffff82"],["Ink Swirl","#115ec7","#e9fbff"],["Cherry Glass","#bd1430","#ff7550"],["Sea Glass","#5bc3bc","#dcfff0"],["Peacock Feather","#068983","#ffd04a"],["Terracotta Twist","#b44628","#ffe2b1"],["Jungle Vine","#07623c","#83eb66"],["Honeycomb","#bf5f0c","#ffda48"],["Coral Reef","#1198a2","#ff7380"],["Goan Azure","#008aa8","#bbffef"],["Desert Rose","#ce6860","#ffd399"],["Backwater Pearl","#039565","#fdffe4"],["Golden Harvest","#ba711b","#ffdf64"],["Himalayan Quartz","#75b6dc","#f7fbff"],["Thunderheart","#461499","#ce85ff"],["Ember Core","#911410","#ff8817"],["Abyssal Spiral","#091b5d","#3dbbff"],["Aurora Ribbon","#4565be","#91ffb7"],["Sunburst","#d15911","#ffdb46"],["Dragon's Breath","#870c35","#ff9030"],["Midnight Lotus","#291047","#df78ff"],["Celestial Compass","#082c81","#ffda66"],["Eclipse Crown","#19162c","#ffbc2f"],["The Maharaja","#006355","#ffcd4f"],["The Sea's Promise","#007698","#54ffe1"],["The Mirage Heart","#c04610","#ffca44"],["The Monsoon Seed","#025549","#a4ff70"],["The Harvest Flame","#811929","#ff9326"],["The Silent Star","#162562","#8cddff"]],Cg=[["Goa","Years after a young fisherman lost his favourite marble to the tide, it washed ashore. A tiny ocean rolled inside, with a luminous sea turtle riding the curl."],["Rajasthan","A glassmaker caught a grain of golden light in a desert mirage. A little fox still chases it through the amber sand."],["Kerala","A buried marble slept under a tree through a hundred storms. When the roots gave it back, it held a forest, fireflies and a single emerald frog."],["Punjab","A village champion entered a tournament with her last marble. Each victory lit another spark until a stag of fire raised its golden antlers above the wheat."],["Himachal Pradesh","A child found a piece of night sky resting in the snow and polished it into glass. A silver-blue snow leopard walks between the stars."]],ee=Rg.map(([i,t,e],n)=>({name:i,shell:t,core:e,id:n,tier:Math.floor(n/5)})),Vr=[{name:"First strike",task:"Win a solo match.",gold:45,id:-1},{name:"Street regular",task:"Win five solo matches.",gold:90,id:19},{name:"Night hunter",task:"Finish a Hard Marble Hunt.",gold:125,id:23},{name:"Crowned",task:"Win the Street Cup.",gold:160,id:24},{name:"Last marble standing",task:"Win a Cup match from an empty bank against a full one, then win that Cup.",gold:240,id:28},{name:"Written in stars",task:"Get three stars on all three mastery challenges.",gold:220,id:29},{name:"Morning ritual",task:"Clear the daily shot.",gold:30,id:-1},{name:"Across India",task:"Win a solo match on each of the six courts.",gold:140,id:-1}],zi=[6,11,14,5,7,9],Ha=[45,70,105],co=[30,65,125,220,380],Ac=i=>Math.floor(Date.parse(i+"T00:00:00Z")/864e5);function Zs(i,t){return Se(new Date((Ac(i)+t)*864e5))}function qi(i=Se()){const t=Ac(i),e=[t%3,3+t%2,5+t%5,10+(t+2)%5,15+t%4,20+t%3],n=t%3===0,s=n?26:10+(t+4)%5;return{day:i,stock:e,trade:s,cost:n?2:1}}function Gr(i=Se()){const t=Ac(i),e=[];function n(r,o,a,l,c,h){e.push({key:i+"-"+l,day:i,name:r,arena:o,style:a,prize:l,level:c,legs:h})}n(["Ravi","Nila","Dev","Kavi"][t%4],1+t%5,t%3,3+t%7,0,1),n(["Rani","Isha","Amar"][(t+1)%3],1+(t+2)%5,(t+1)%3,10+(t+2)%5,1,1);const s=[15,16,17,18,20,21,22][t%7];return n(["Neel","Meera","Arun","Zoya","Gita"][t%5],1+(t+3)%5,(t+2)%3,s,2,s<20?1:2),t%4===0&&n("Beach Collector",1,2,25,2,2),t%4===2&&n("Rainkeeper",3,0,27,2,3),e}function Pg(i,t=Se()){const e=Vr.find(o=>o.id===i);if(e)return"Achievement · "+e.task;const n=i>=25,s=[];i<3&&s.push("Starter team"),zi.includes(i)&&s.push(zi.indexOf(i)<3?"Cup stage "+(zi.indexOf(i)+1):"Trick "+(zi.indexOf(i)-2)+" clear");const r=o=>o?"on "+Zs(t,o)+" UTC":"today";for(let o=0;o<=7;o++){const a=Zs(t,o),l=qi(a);if(l.trade===i&&i===26){s.push("Merchant · trade two spare copies of one design "+r(o));break}if(!n&&l.stock.includes(i)){s.push("Gold store · "+co[ee[i].tier]+" gold "+r(o));break}}for(let o=0;o<=7;o++){const a=Gr(Zs(t,o)).find(l=>l.prize===i);if(a){s.push("Defeat "+a.name+" · "+a.legs+" stage"+(a.legs===1?"":"s")+" "+r(o));break}}return s.join(" · ")}const yr=i=>typeof i=="number"&&Number.isSafeInteger(i)&&i>0?i:0,tf=i=>typeof i=="string"&&/^\d{4}-\d\d-\d\d$/.test(i)?i:"",Ca=[2,1,7,11,10,0,12],ef=["Starter","Earlier edition","Gold store","Merchant","Solo match","Street Cup","Trick shot","Marble Hunt","Achievement"];class Mu extends Ag{constructor(e=null,n=Se()){super(e);I(this,"owned",ee.map(()=>0));I(this,"first",ee.map(()=>null));I(this,"lineup",[0,1,2]);I(this,"gold",0);I(this,"wins",0);I(this,"titles",Vr.map(()=>!1));I(this,"courts",0);I(this,"expert",!1);I(this,"recovery",!1);I(this,"recoveredCup",!1);I(this,"tour",{});I(this,"receipts",new Set);I(this,"lastReward",[]);I(this,"goals",[1,5,1,1,1,9,1,6]);let s;try{s=JSON.parse(e||"{}")||{}}catch{s={}}if(s.version===5||s.version===6){this.owned=this.owned.map((o,a)=>yr(s.owned?.[a])),this.first=this.first.map((o,a)=>{const l=s.first?.[a];return this.owned[a]?{from:ef.includes(l?.from)?l.from:ef[1],day:tf(l?.day)}:null}),this.gold=yr(s.gold),this.wins=yr(s.wins),this.courts=yr(s.courts)&63,this.expert=!!s.expert,this.recovery=!!s.recovery,this.recoveredCup=!!s.recoveredCup,this.titles=this.titles.map((o,a)=>!!s.titles?.[a]);for(const[o,a]of Object.entries(s.tour??{}))/^\d{4}-\d\d-\d\d-\d{1,2}$/.test(o)&&(this.tour[o]=Math.min(yr(a),3));if(Array.isArray(s.receipts))for(const o of s.receipts)typeof o=="string"&&this.receipts.add(o)}else this.bag.forEach((o,a)=>{o&&this.add(Ca[a+1],"Earlier edition","",o)}),this.skin&&this.owned[Ca[this.skin]]&&(this.lineup=[Ca[this.skin],...[0,1,2].filter(o=>o!==Ca[this.skin]).slice(0,2)]);for(const o of[0,1,2])this.owned[o]||this.add(o,"Starter",n);const r=s.lineup;Array.isArray(r)&&r.length===3&&r.every(o=>Number.isInteger(o)&&this.owned[o]>=r.filter(a=>a===o).length)&&(this.lineup=r.slice()),this.day=tf(this.day),this.check(n),this.lastReward=[]}encode(){const{gold:e,wins:n,owned:s,first:r,lineup:o,courts:a,expert:l,recovery:c,recoveredCup:h,tour:f,titles:u}=this;return JSON.stringify({...JSON.parse(super.encode()),version:6,gold:e,wins:n,owned:s,first:r,lineup:o,courts:a,expert:l,recovery:c,recoveredCup:h,tour:f,titles:u,receipts:[...this.receipts]})}newCup(){super.newCup(),this.recovery=!1}add(e,n,s,r=1){var o;(o=this.first)[e]??(o[e]={from:n,day:s}),this.owned[e]+=r,this.lastReward.push(e)}outfit(e,n){if(![0,1,2].includes(e)||!this.owned[n])return!1;const s=this.lineup.indexOf(n);return this.lineup.filter(r=>r===n).length>=this.owned[n]&&(this.lineup[s]=this.lineup[e]),this.lineup[e]=n,!0}spare(e){return(this.owned[e]??0)-Math.max(1,this.lineup.filter(n=>n===e).length)}buy(e,n=Se()){const s=co[ee[e]?.tier];return!qi(n).stock.includes(e)||!s||s>this.gold?!1:(this.gold-=s,this.add(e,"Gold store",n),!0)}trade(e,n,s=Se()){const r=qi(s);return e===n||r.trade!==n||this.spare(e)<r.cost?!1:(this.owned[e]-=r.cost,this.add(n,"Merchant",s),!0)}leg(e){return Math.min(this.tour[e.key]||0,e.legs)}values(){return[this.wins,Math.min(this.wins,5),+this.expert,this.cups,+this.recoveredCup,this.stars.reduce((e,n)=>e+n,0),+!!this.best,this.courts.toString(2).split("1").length-1]}check(e){const n=this.values(),s=[];return Vr.forEach((r,o)=>{n[o]<this.goals[o]||this.titles[o]||(this.titles[o]=!0,this.gold+=r.gold,s.push(r.name),r.id>=0&&this.add(r.id,"Achievement",e))}),s}record(e,n=e.receipt,s=1,r=this.arena,o=Se()){if(this.lastReward=[],e.phase!=="end"||this.receipts.has(n)||e.mode==="local"||e.mode==="lesson")return"";if(this.receipts.add(n),e.timed&&this.round++,e.winner!==0)return"No gold earned. Your collection is safe.";const a=this.gold;if(e.mode==="solo"&&(this.courts|=1<<xu(r),this.gold+=Ha[s]??Ha[1],this.add(3+this.wins%7,"Solo match",o),this.wins++),e.mode==="cup"&&this.stage===e.trial&&this.stage<3&&(this.gold+=[45,70,105][this.stage],this.recovery||(this.recovery=e.comeback),this.add(zi[this.stage++],"Street Cup",o),this.stage===3&&(this.cups++,this.recoveredCup||(this.recoveredCup=this.recovery))),e.hunt){const c=e.hunt;this.leg(c)===e.leg&&e.leg<c.legs&&(this.tour[c.key]=e.leg+1,this.gold+=Ha[e.opponent.level],this.leg(c)===c.legs&&(this.add(c.prize,"Marble Hunt",o),this.expert||(this.expert=c.level===2)))}e.mode==="trial"&&(this.stars[e.trial]||this.add(zi[3+e.trial],"Trick shot",o),this.stars[e.trial]=Math.max(this.stars[e.trial],e.stars)),e.daily&&e.daily.day>=this.day&&(this.day!==e.daily.day&&(this.day=e.daily.day,this.best=0),this.best=Math.min(this.best||4,4-e.stars));const l=this.check(o);return[this.gold>a?"+"+(this.gold-a)+" gold":"",...this.lastReward.map(c=>ee[c].name+" ×"+this.owned[c]),...l.map(c=>"★ "+c)].filter(Boolean).join(" · ")}}const{sin:Zt,cos:Ee,PI:us}=Math,un=us*2;class Lg{constructor(t){I(this,"c");this.c=t}path(t,e="",n="",s=1){const r=this.c;r.beginPath(),t.forEach(([o,a],l)=>l?r.lineTo(o,a):r.moveTo(o,a)),e&&(r.closePath(),r.fillStyle=e,r.fill()),n&&(r.lineWidth=s,r.strokeStyle=n,r.stroke())}curve(t,e="",n="",s=1){const r=new Path2D(t),o=this.c;e&&(o.fillStyle=e,o.fill(r)),n&&(o.strokeStyle=n,o.lineWidth=s,o.stroke(r))}oval(t,e,n,s,r,o=0,a="",l=1){const c=this.c;c.beginPath(),c.ellipse(t,e,n,s,o,0,un),r&&(c.fillStyle=r,c.fill()),a&&(c.strokeStyle=a,c.lineWidth=l,c.stroke())}line(t,e,n,s){this.path([t,e],"",s,n)}dot(t,e,n){this.oval(...t,e,e,n)}grad(t,e,n,s,...r){const o=this.c.createLinearGradient(t,e,n,s);return r.forEach((a,l)=>o.addColorStop(l/(r.length-1),a)),o}light(t,e,n,...s){const r=this.c.createRadialGradient(t,e,0,t,e,n);return s.forEach((o,a)=>r.addColorStop(a/(s.length-1),o)),r}glow(t,e,n,s){this.oval(t,e,n,n,this.light(t,e,n,s,s.slice(0,7)+"00"))}spark(t,e,n,s="#fffdd1"){this.glow(t,e,n*2.6,s+"69"),this.path(Array.from({length:8},(r,o)=>[t+Ee(o*us/4)*n*(o%2?.19:.77),e+Zt(o*us/4)*n*(o%2?.19:1)]),s)}at(t,e,n,s){const r=this.c;r.save(),r.translate(t,e),r.rotate(n),s(),r.restore()}}function Ig(i,t,e,n){const s=i.c,r=t===25,o=t===26,a=t===27,l=t===28,c=r?"#75ffff":o?"#fff09c":a?"#c8fc74":l?"#ffb329":"#9ddcff",h=n*.7;s.save(),s.beginPath(),s.arc(0,0,87,0,un),s.clip(),i.oval(0,0,91,91,i.grad(0,-85,0,87,...r?["#092154","#047f9e","#23d6b5","#073051"]:o?["#651735","#f16c1c","#ffb22e","#871729"]:a?["#062138","#048368","#34892a","#062645"]:l?["#3b0c35","#c12411","#f19121","#54102a"]:["#0f1234","#2a4586","#5c93c1","#1a2d64"]));const f=-33+21*Zt(n),u=-43+3*Ee(h);if(i.glow(f,u,49,c+"a0"),!a&&!r&&i.oval(f,u,o?17:12,o?17:12,"#fff5c9"),r||a)for(let g=0;g<6;g++)i.path([[-90+g*34,-87],[-78+g*34,-87],[-32+g*31+Zt(e+g)*12,43],[-55+g*31,43]],"#c6ffe81a");if(a)for(let g=0;g<15;g++){const p=(g%2?1:-1)*(47+g*3.3)+12*Zt(h+g),d=-58+g*7.2;i.line([p*1.42,82],[p,d],3,"#113a3f"),i.oval(p,d,18,6,g%2?"#0d5842":"#0a7060",.74*Zt(g+e*.7),"#65a745",.8)}if(!r&&!a)for(let g=0;g<3;g++){const p=[[-99,87]];for(let d=-7;d<=7;d++){const _=d*16+10*Zt(h+g),x=(o?19:l?16:6)+g*12+(o?Zt(d*.72+g+Zt(e*.4)*.7)*15:Zt(d*3.7+g)*16)-Math.abs(_)*.31;p.push([_,x]),!o&&!l&&i.path([[_,x],[_+8,x+10],[_-8,x+5]],"#b2dbff")}p.push([99,87]),i.path(p,(o?["#fb9134","#d3551e","#903232"]:l?["#b34523","#963029","#6d1821"]:["#4e6ba0","#2a427b","#1f2f6d"])[g])}if(r){for(let g=0;g<4;g++)i.at(-7+6*Zt(e+g+h),g*9-13,0,()=>{i.curve("M-100 7Q-52 70 1 40C82 12 46 -63 14 -26C27 -82 103 -57 96 6L100 93H-99Z",g===0?"#d9fff8":g===1?"#48fbe1":g===2?"#0abda4":"#027790","#abfff7",1)});for(let g=0;g<21;g++){const p=Zt(g*7.71+h)*72,d=74-(g*61+e*9)%148;i.oval(p,d,1+g%4,1+g%4,"#a5fffc1c",0,"#99ffffb0",.68)}}if(a)for(let g=0;g<4;g++){const p=(g-1.5)*39+Zt(e+g+h)*5,d=36+g%2*16+2*Ee(e+g);i.oval(p,d+5,30,11,"#043432",-.12),i.oval(p,d,30,10,"#9fc83c",-.12,"#e1f480",1),i.line([p,d],[p+26,d-4],1.5,"#519948")}if(l)for(let g=0;g<45;g++){const p=-88+4*g+Zt(h)*8,d=48-22*Ee(g*2.67)-.21*Math.abs(p),_=4*Zt(e*1.77+p*.051);i.line([p,90],[p+_,d],1,"#f2a434");for(let x=0;x<5;x++)i.oval(p+_+(x%2?1:-1),d+x*2,1.1,3,g%2?"#ffc762":"#ec7422",x%2?.54:-.54)}if(!r&&!o&&!a&&!l&&(i.curve("M-93 21 Q-72 37 -18 28 T94 33 V90 H-93Z","#79bde1"),i.curve("M-93 44 Q-50 26 4 38 T94 21 V90 H-93Z","#c5e8ff")),o)for(let g=0;g<3;g++)i.oval(0,17+g*11,79-g*6,14,"",-.2+.11*Zt(e*1.5+g+h),"#ffce66",1.1);const m=l?10*Zt(e*.88):a?16*Zt(e*1.23-.14):7*Zt(.93*e),v=a?-26*Math.pow(Math.max(0,Zt(e*2.46)),1.36):r?7*Zt(e*1.7):l?4*Ee(e*.88):1.7*Ee(e*(o?8:5));if(s.save(),s.translate(m+Zt(n)*6,v+(a?7:0)),s.scale((l?.83+.075*Ee(.88*e):.93)*(.9+.1*Ee(n)),l?.87+.075*Ee(.88*e):.93),s.rotate(.06*Zt(n)+(r?-.29+.08*Zt(e):0)),s.shadowColor=c,s.shadowBlur=s.canvas.width*.029,i.glow(0,-2,59,c+"a4"),s.shadowBlur=0,r?Dg(i,e):a?Ug(i,e):Ng(i,t,e,n),s.restore(),r||o)for(let g=0;g<3;g++){const p=54+Zt(e*1.56+h+g)*6+g*5;i.curve("M-91 "+p+" Q-38 "+(p+24)+" 0 "+p+" T94 "+(p-21),"",g===0?c:"#ffffc199",1.6)}for(let g=0;g<46;g++){const p=Zt(g*17.31+h)*73+4*Ee(e*.87+g),d=((g*57.13+e*(l?19:a?6:11))%166-83)*(t===29?1:-1),_=.67+g%5*.32+.57*Zt(e*2+g*5);g%5===0?i.spark(p,d,_*2,c):i.dot([p,d],_,g%2?c:"#fff9dc")}s.restore()}function Rc(i,t,e,n){i.dot([t,e],n,"#ffe380"),i.dot([t+.3,e+.1],n*.76,"#151731"),i.dot([t+n*.28,e-n*.31],n*.29,"#fff")}function Dg(i,t){const e="#76ffcc",n=Zt(t*2.38),s=(r,o,a,l)=>i.at(r,o,a,()=>{i.c.scale(l,l),i.curve("M0 -8 Q18 -15 37 7 Q46 20 40 29 Q13 13 0 9Z","#179e92",e,1.8);for(let c=0;c<6;c++)i.oval(6+c*6,-4+c*3,3,2,"#073c58",.6)});s(14,-9,-1.6+n*.42,.88),s(-25,-4,2.76-n*.34,.61),i.line([20,0],[51,-9+2*n],17,e),i.oval(49,-10+2*n,16,12,"#38d7b0",-.1,e,2),i.oval(52,-6+2*n,11,5,"#96ffce",-.09),Rc(i,54,-13+2*n,4.2),i.oval(-6,1,41,24,i.light(-17,-14,52,"#82ffb4","#12bf8a","#074f60"),0,"#afffe4",2);for(let r=-1;r<=1;r++)for(let o=-2;o<3;o++){const a=o*15+(r?7:0)-6,l=r*13;Math.hypot((a+6)/35,l/21)>.95||(i.path(Array.from({length:6},(c,h)=>[a+8.58*Zt(h*un/6),l+8*Ee(h*un/6)]),r?"#117974":"#0b5664","#8affce",1.5),i.oval(a-1,l-2,4,2,"#45d492",-.36))}s(-28,12,1.92-n*.27,.66),s(19,12,.5+n*.48,1.06)}function Ug(i,t){const e=Math.max(0,Zt(t*2.46)),n="#aff63e",s="#30bc57";for(const r of[-1,1]){const o=[r*35,1+13*e],a=[r*(30+12*e),30+12*e];i.line([r*15,16],o,17,s),i.line(o,a,8,n);for(let l=-1;l<=1;l++){const c=[a[0]+9*l,a[1]+(l?4:9)];i.line(a,c,2.6,"#ffa538"),i.dot(c,3,"#ffaf3b")}}i.oval(0,2,28,24,s,0,n,2),i.oval(0,11,20,16,"#e9ffb6"),i.oval(0,-16,35,22,i.grad(0,-38,0,8,n,s,"#08764a"),0,"#d4ff87",1.6);for(const r of[-1,1]){const o=r*21;i.dot([o,-33],14,n),Rc(i,o,-34,11.5),i.dot([o,-11],3,"#ffc639");const a=[r*11,28-e*18];i.line([r*22,3],a,7,n);for(let l=-1;l<=1;l++)i.dot([a[0]+l*4.8,a[1]+3],2.9,"#ff9c29")}i.curve("M-14 -9 Q0 0 14 -9","","#103e32",2.1)}function Ng(i,t,e,n){const s=t===26,r=t===28,o=t===29,a=e*(s?6.14:r?4.4:2.72),l=s?"#ffefac":r?"#ffe67c":"#f5fdff",c=s?"#ff9b11":r?"#fa5015":"#b6e3ff",h=s?"#9a260d":r?"#95112d":"#2b5186",f=o?"#1a2d58":"#521934",u=(s?-12:r?-29:-5)+2*Zt(a*2),m=s?34:r?29:39,v=[];for(let p=0;p<=18;p++){const d=p/18;v.push([-24-(r?18:o?55:48)*d+(o?24:5)*d*d*d,-2+(o?19:6)*Zt(d*4)-d*(s?18:r?22:4)+d*6*Zt(a*.72+d*3)])}for(let p=1;p<v.length;p++){const d=(s?5+18*Zt(p*.17):o?9:6)*(1-.29*p/18);i.line(v[p-1],v[p],d,s&&p>13?l:o&&p%3===0?h:c)}i.oval(0,r?43:33,44,4,"#280e2644");function g(p,d){const _=a+(p<0?Math.PI:0)+(d>0?Math.PI:0),x=d*21+p*3*Zt(n),M=r?42:32,y=[x+(s?18:12)*Ee(_),M-(s?13:9)*Math.max(0,Zt(_))],w=[x+6*Ee(_)-d*5,16+3*Zt(_)],A=p<0?h:c;i.oval(x,4,r?7:9,11,A,.2*Ee(_)),i.line([x,0],w,r?8:11,A),i.line(w,y,r?4.2:7,p<0?h:s?"#7c332b":l),i.oval(y[0]+1.6,y[1],r?3.9:6,2.6,o?l:f)}for(const p of[-1,1])g(-1,p);i.oval(0,0,34,o?14:16,i.grad(0,-17,0,18,l,c,c,h),0,l,1),i.oval(7,6,21,7,l,-.11),i.line([18,-1],[m,u],r?17:21,c),i.line([25,2],[m+2,u],7,l);for(const p of[-1,1])g(1,p);if(o)for(let p=0;p<19;p++){const d=-25+p%7*7.3+2.6*Zt(p*5.1),_=-9+Math.floor(p/7)*6.7+1.6*Ee(p*3.2);i.oval(d,_,2.3,1.82,"",p*.73,h,1.33)}if(i.at(m,u,.04*Ee(a),()=>{for(const p of[-1,1])if(o?i.oval(p*9,-10,6,6,l,0,h,1.6):i.path([[p*3,-7],[p*(r?19:15),r?-19:-36],[p*13,1]],c,l,1.4),s&&i.path([[p*6,-9],[p*13,-28],[p*11,-4]],"#8a3328"),r){const d=[p*6,-9],_=[p*14,-23],x=[p*10,-38];i.path([d,_,x],"","#ffcf37",3.5),i.path([[p*10,-16],[p*23,-25],[p*24,-32]],"",l,2.2),i.line([p*13,-26],[p*19,-37],2.2,l),i.line([p*13,-25],[p*5,-31],2,l),i.spark(...x,3)}if(i.oval(0,0,o?16:14,13,i.grad(0,-13,0,13,c,c,l),0,l,1.4),i.oval(9,5,12,6,l,-.1),s&&(i.path([[-16,0],[0,6],[22,2],[3,13]],l),i.path([[5,-5],[20,1],[13,3],[5,2]],c)),o)for(const p of[4,6,8])i.line([11,p],[24,p*1.54-3],.6,"#f2fcff");if(o)for(let p=-2;p<3;p++)i.dot([p*4,-8+p%2*2],1.61,h);Rc(i,5,-2,3.6),i.oval(19,3,3.7,2.6,f)}),r)for(let p=0;p<11;p++){const d=-29+p*4,_=-10+3*Ee(e*4+p);i.path([[d-3,_+5],[d-7,_-8-6*Zt(p*3+e*4)],[d+4,_+1]],p%2?l:"#ff8b11")}}function ho(i,t,e=0,n=0,s=!0){const r=i.getContext("2d"),o=i.width,a=new Lg(r),{shell:l,core:c}=ee[t];r.setTransform(o/200,0,0,o/200,o*.5,o*.5),r.clearRect(-100,-100,200,200),r.lineCap="round",r.lineJoin="round",r.save(),r.beginPath(),r.arc(0,0,99.5,0,un),r.clip(),a.oval(0,0,100,100,a.light(-12,26,130,c,l,l,"#0b1529")),a.oval(0,0,100,100,a.light(0,-16,122,"#0d0d290d","#06133526","#061527ac","#a9ffffb8"));const h="#fff6bd",f="#fffdea";r.save(),r.rotate(n);const u=(g,p,d,_,x)=>{a.at(0,g,p,()=>{r.scale(1,d),a.curve("M-112 -7 Q-46 -70 13 -20 T116 7 Q45 76 -12 24 T-112 -7",a.grad(0,-39,0,43,x,_,f,_,x)),a.curve("M-104 -8 Q-49 -58 7 -11 T108 6","",f+"92",1.7)})},m=(g,p,d,_=0)=>{const x=Array.from({length:201},(M,y)=>{const w=y*.46,A=y*g*un/200+_;return[w*Ee(A),w*Zt(A)*.8]});a.path(x,"",p,d)},v=(g,p,d,_)=>a.path(Array.from({length:2*g},(x,M)=>{const y=M*us/g,w=M%2?d:p;return[Zt(y)*w,Ee(y)*w]}),_);if(t===0&&(u(0,-1.28,.79,c,"#064632"),u(0,-.88,.37,"#80d92b","#296118")),t===1){for(let g=0;g<10;g++)a.at(0,0,g*un/10,()=>a.curve("M0 7L-17 58Q0 68 17 58Z","#ffe944","#fff59c",1.6));a.oval(0,0,68,68,"",0,"#fff6af",6),a.glow(0,0,54,h)}if(t===2&&(m(1.26,f,11),m(1.26,"#46ccff",6,us),u(-4,.59,.46,"#e0fbff","#128ade")),t===3&&(a.oval(0,1,48,60,a.light(-24,-27,90,"#ffc490","#ff1937","#6c0c29"),.58,"#ff8675",2),a.oval(-19,-28,14,6,"#ffc2b6",-.56)),t===4){a.oval(0,0,88,88,"#d2ffff53");for(let g=0;g<112;g++)a.dot([83*Zt(g*4.6)*Ee(g),81*Ee(g*4.6)],.8+g%4*.43,"#efffffa8");u(13,-.32,.55,"#c5f6eb","#45b7af")}if(t===5&&a.at(1,-6,.52,()=>{for(let g=0;g<19;g++)for(const p of[-1,1])a.curve("M0 "+(94-g*5)+" q"+p*64+" -36 "+p*49+" -78","",g%3?"#1ed6ad":c,1.8);a.oval(0,-18,33,46,"#d0ac26",0,c,2),a.oval(0,-23,26,33,"#23e7ca"),a.oval(0,-27,18,23,"#0c2864"),a.line([0,19],[0,99],3,c)}),t===6)for(let g=-1;g<2;g++)u(g*32,-.56,.37,g?"#e3b181":c,"#a13318");if(t===7)for(let g=0;g<2;g++)a.at(0,0,us*g,()=>{a.curve("M-60 92 Q-67 -8 0 4 C65 22 60 -92 7 -67 Q-17 -52 7 -32","",c,4.4);for(let p=0;p<8;p++)a.oval(-47+p*12,18+Ee(p*.85)*15,15,6,p%2?"#69c942":"#dcfc55",-p*.71)});if(t===8)for(let g=-3;g<=3;g++)for(let p=-3;p<=3;p++){const d=30*g,_=(2*p+g%2)*17.32;Math.hypot(d,_)>86||a.path(Array.from({length:6},(x,M)=>[d+19*Ee(M*un/6),_+19*Zt(M*un/6)]),g===0&&p===0?c:"#c477126e",h,2.2)}if(t===9)for(let g=-2;g<=2;g++)a.at(0,75,g*.35,()=>{const p=144-Math.abs(g)*22;a.curve("M0 2 Q16 -63 0 -"+p,"",c,8);for(let d=0;d<6;d++){const _=d%2?1:-1;a.path([[5,-24-d*14],[_*14,-39-d*14],[_*17,-59-d*14]],"",d%2?"#ffcb9c":"#fc5279",6)}});if(t===10)for(let g=0;g<4;g++)a.at(0,g*17-17,0,()=>{a.curve("M-98 -23 Q-5 50 23 -16 C45 -56 0 -76 -22 -44 C-9 -91 68 -88 101 -13 L100 79 L-100 72Z",["#79f7eb","#16ccb9","#0478a6","#044978"][g],g%2?c:f,3)});if(t===11)for(let g=-5;g<=5;g++)a.at(0,16*g,-.21,()=>a.curve("M-119 9 Q-40 -25 2 -3 T120 -12","",g%2?c:"#a73c50",g%2?10:6));if(t===12){for(let g=0;g<4;g++)a.oval(0,0,79,34,"",g*.8,"#70ec96",2.2);a.oval(0,0,44,44,a.light(-15,-19,71,"#fff","#fafbd7","#c1d6ce","#ad65a2","#fff"))}if(t===13)for(let g=-1;g<2;g++)a.at(0,63,g*.49,()=>{a.line([0,0],[0,-118],3,c);for(let p=0;p<6;p++)for(const d of[-1,1])a.oval(d*7,-49-p*12,5,11,p%2?c:h,-d*.55)});if(t===14)for(let g=-1;g<2;g++)a.at(0,56,g*.66,()=>{a.path([[0,-133],[21,-96],[17,-7],[0,7],[-18,-1],[-21,-96]],"#a9e6ff",f,1.75),a.path([[0,-130],[18,-95],[15,-7],[0,-26]],"#488ccb"),a.path([[0,-133],[-19,-96],[0,-81],[19,-95]],f)});if(t===15)for(let g=0;g<6;g++)a.at(0,0,g*un/6,()=>{const p=[[0,0],[8,31],[-13,29],[6,66],[1,64],[16,96]];a.path(p,"","#ad5dff",11),a.path(p,"","#eebcff",5),a.path(p,"",f,2.3),a.glow(0,0,28,"#defeff")});if(t===16){a.oval(0,0,47,47,a.light(0,0,47,h,"#ffc610","#ff520a","#b6190c"));for(let g=0;g<11;g++)a.at(0,0,g*un/11,()=>a.curve("M0 42Q-23 63 -14 87Q-21 64 6 42Z",g%2?c:"#ff4923"))}if(t===17){for(let g=0;g<4;g++)m(.84,["#27caee","#116bc1","#599dff","#273aab"][g],9,g*us/2);a.oval(0,0,24,24,"#040e34")}if(t===18)for(let g=0;g<5;g++)u(g*21-43,.28,.33,["#bbfffa","#a3ffb3","#fff4bc","#ffa5cc","#bebcff"][g],"#6c52bd");if(t===19&&(v(18,91,34,"#ffa51b"),v(8,75,26,h),v(5,49,23,c),a.glow(0,0,28,"#ffffff")),t===20){for(let g=0;g<3;g++)m(1.23,["#ff3a0a",c,h][g],[20,11,3][g],e*.31+.15*g);for(let g=0;g<8;g++)a.at(0,0,g*un/8+e*.31,()=>a.curve("M0 37 Q-47 24 -56 54 Q-29 35 0 64Z",g%2?"#ff6e18":"#ffb828"));a.glow(0,0,31,"#fff4aa")}if(t===21){for(let g=0;g<2;g++)for(let p=-4;p<=4;p++)a.at(0,30-g*2,p*(.41-g*.076),()=>{a.c.scale(1,1-g*.32),a.curve("M0 0 Q-39 -32 0 -87 Q38 -38 0 0Z",a.grad(0,-87,0,0,g?"#fdf1ffbf":"#db84ff88","#8412e29e","#2b0c55c9"),g?"#fac2ff":"#d271fb",1.8)});a.glow(0,17,30,"#ffecdb"),a.spark(0,15,11)}if(t===22){for(const g of[47,66,73])a.oval(0,0,g,g,"",0,c,g===66?4:1.6);for(let g=0;g<32;g++)a.at(0,0,g*un/32,()=>a.line([0,66],[0,g%4?58:47],2,c));a.at(0,0,-.59+e*.13,()=>{v(8,62,15,c),v(4,60,11,h)}),a.oval(0,0,19,19,a.light(-6,-10,29,"#e1fcff","#2697ff","#140d6c"),0,c,3)}if(t===23&&(a.oval(0,0,93,93,"#100b24"),a.glow(0,0,92,c),v(22,79,48,c),a.oval(0,0,58,58,"#0a0923",0,h,4),a.glow(37,-46,27,"#fffbb1"),a.spark(37,-46,13)),t===24){for(let g=0;g<10;g++)a.at(0,0,g*un/10+e*.063,()=>{a.curve("M0 13 C-38 45 0 51 0 80 C0 51 38 45 0 13Z","#067659",c,2.4),a.oval(0,40,6,12,"#30d78d",0,h,1.6),a.dot([0,76],3.3,c),a.curve("M-17 24 Q-44 65 0 71","",c,1.8)});v(10,31,19,c),a.oval(0,0,15,15,a.light(-6,-6,23,"#e2ffe3","#28db7c","#003b35"),0,h,2)}if(t>=25&&Ig(a,t,e,n),r.restore(),t>=20){a.oval(0,0,96,96,a.light(0,0,97,c+"00",c+"00",c+"08",c+"12",c+"ac"));for(let g=0;g<19;g++){const p=54+g%5*8,d=g*2.4+e*.115;a.spark(p*Ee(d),p*Zt(d),.98+(1+Ee(e*2+g))*(1.68+g%3*.65))}}s&&(a.oval(0,0,99,99,a.light(0,0,99,"#02062b00","#06082700","#010d2600","#04082538","#01052398","#a4feff61")),a.oval(-8,-42,76,43,a.grad(0,-86,0,4,"#f1fdff69","#d4f8ff21","#ffffff00"),-.33),a.oval(-37,-60,25,9,"#fffffff5",-.59),a.oval(-63,-31,6,5,"#fdfdffde",-.68),a.oval(55,51,16,3,"#fffee6d4",-.67),a.curve("M-83 20 Q-69 83 3 86","","#ffffff63",4),a.curve("M-87 -25 Q-51 -115 42 -77","","#ffffffb3",1.6),a.oval(0,0,98,98,"",0,"#edfdffc7",1.5)),r.restore()}function kg(i,t=194,e=!0){const n=document.createElement("canvas");return n.width=n.height=t,ho(n,i,0,0,e),n}const Fg={settings:'<path d="M3 6h4m5 0h9M3 17h10m5 0h3"/><circle cx="9" cy="6" r="2.7"/><circle cx="15" cy="17" r="2.7"/>',touch:'<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 17h2m-9-9a9 9 0 0 0 0 8m16-8a9 9 0 0 1 0 8"/>',shop:'<path d="M4 10v11h16V10M2 10l2-7h16l2 7c0 4-5 4-5 0 0 4-5 4-5 0 0 4-5 4-5 0 0 4-5 4-5 0M10 21v-6h5v6"/>',cup:'<path d="M6 4h12v5a6 6 0 1 1-12 0zM6 6H2c0 4 1 6 5 6m11-6h4c0 4-1 6-5 6m-5 3v5m-5 1h10"/>',days:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5"/>',next:'<path d="M9 4l8 8-8 8"/>',prev:'<path d="M15 4l-8 8 8 8"/>',replay:'<path d="M5 4v6h6M5 10a8 8 0 1 1 1 8"/><path d="M11 10l5 3-5 3Z"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',wind:'<path d="M3 8h11c4 0 3-6 0-5-1 0-1.7.6-2 1.4M2 12h17c4 0 3-5 0-4M5 16h9c3 0 3 5 0 5-1.4 0-2-.7-2.3-1.7"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',silent:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',pause:'<rect x="5" y="4" width="5" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4" width="5" height="16" rx="1" fill="currentColor" stroke="none"/>',two:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-9 14-9 14 0M16 5a3.5 3.5 0 0 1 0 7m2 3q4 1 4 5"/>',solo:'<circle cx="14.5" cy="14.5" r="6.5"/><path d="M11.5 14q.5-2.5 3-3M3 11h3M4 6h6M9 2h7"/>',trick:'<path d="m12 2 3 6.4 7 1-5 5 .9 7L12 18l-6.3 3.4 1.3-7-5-5 7-1z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.82c-.8.3-1 1-1 2M12 17v.2"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',award:'<circle cx="12" cy="9" r="6.7"/><path d="m8 14-2 8 6-3 6 3-2-8M12 6v6M9 9h6"/>',aim:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/>',bag:'<path d="M6 8h12l3 7q2 7-9 7T3 15zM8 8 6 2l6 2 6-2-2 6"/>',check:'<path d="m4 12 5 5L20 6"/>',rotate:'<rect x="4" y="8" width="16" height="9" rx="2"/><path d="M4 4h8m0 16h8"/>'};function Je(i){return'<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+Fg[i]+"</svg>"}const br=(i,t,e)=>`<g transform="translate(${i} ${t}) scale(${e})"><path d="M-5 2Q-14 24-11 54h-6Q-16 23-8 2" fill="#794328"/><path d="M-6 4Q-32 4-28 19Q-22 6-6 8Q-18 16-14 28Q-10 12-3 8Q11 15 12 24Q17 11 3 4Q21 1 27 11Q24-6 3 0Q11-13 22-10Q13-17 0-10L-5-2Q-15-17-30-5Q-11-11-6 4" fill="#155a44"/><path d="M-6 3Q-20-10-33 9L-7 5Q1-9 23-5Q10-15-6 3" fill="#70aa32"/></g>`,Pa=(i,t,e)=>`<path transform="translate(${i} ${t}) scale(${e})" d="M0-41L-9-20H-5L-12-11H-7L-15 0H14L7-11H11L5-20H9Z" fill="#1c5551"/>`,Og=['<path fill="#d0643e" d="M0 12H41V54H0z"/><path fill="#16958d" d="M42 23H105V56H42z"/><path fill="#eeac3d" d="M104 8H160V56H104z"/><path fill="#442d3c" d="M7 19h21v15H7zM51 31h15v23H51zM111 18h20v16h-20zM136 23h13v12h-13z"/><path stroke="#fff3b3" stroke-width="6" d="M0 37h46m0-11h58m0 13h56"/><path stroke="#cb4041" stroke-width="7" stroke-dasharray="6 5" d="M0 38h44m60 2h56"/><path fill="#172c37" d="M78 42L90 32H115L124 58H72z"/><path fill="#ffb817" d="M79 43H123V54H74z"/><circle cx="83" cy="57" r="5"/><circle cx="114" cy="57" r="5"/>','<path fill="#117fa5" d="M0 30H160V65H0z"/><path fill="#25d4ce" d="M0 38H160V52L0 62z"/><path stroke="#fff8da" stroke-width="2" d="M0 62l160-10M5 43h19m52-5h22m35 7h25"/><path fill="#163e60" d="M64 42Q91 50 122 40L115 51H70Z"/><path d="M64 42Q91 50 122 40" fill="none" stroke="#ec4824" stroke-width="4"/><path stroke="#704031" stroke-width="2" d="M88 46V21"/><path fill="#fe4631" d="M89 20L104 25L89 29Z"/>'+br(41,13,1.06)+br(143,9,.88),'<path d="M0 36H160V60H0zM17 19H52V59H17zM108 19H143V59H108z" fill="#d9633c"/><path fill="#ffd481" d="M12 18h46v5H12zm90 0h46v5h-46zM0 33h160v4H0z"/><path fill="#ac4339" d="M17 18Q19 0 35 3Q51 3 52 18M108 18Q110 1 126 3Q142 3 143 18"/>'+[3,29,55,81,107,133].map(i=>`<path transform="translate(${i} 37)" d="M1 22V8Q2 1 7 4L11 0L15 4Q21 1 21 8V22" stroke="#ffcf71" stroke-width="2.7" fill="#6e2d32"/>`).join("")+'<ellipse cx="48" cy="57" rx="8" ry="9" fill="#d43a1e"/><ellipse cx="46" cy="49" rx="6" ry="2" fill="#642c24"/>','<path fill="#429871" d="M0 23L160 35V55H0z"/><path fill="#3bb695" d="M0 43H160V55H0z"/><path fill="#fff3c8" d="M73 23h63v26H73z"/><path d="M61 32L88 11H123L147 32Z" fill="#d63d22"/><path d="M61 32H147M81 45h8m9 0h11m9 0h10" stroke="#63342a" stroke-width="6"/> '+br(28,16,.85)+br(143,9,.8)+br(53,10,.74)+'<path fill="#4d2a24" d="M5 46Q33 51 59 44L52 51H10Z"/>','<path fill="#829839" d="M0 41L63 25L160 37V59H0z"/><path fill="#faae22" d="M0 38L160 34V55L0 60Z"/><path fill="#cc5830" d="M0 21h54v33H0z"/><path stroke="#fff2b3" stroke-width="5" d="M0 20H56"/><path stroke="#194748" stroke-width="16" d="M17 30v24m22 0V30"/><path stroke="#fce271" stroke-width="8" stroke-dasharray="3 4" d="M56 39L160 35"/><path stroke="#7a3f30" stroke-width="4" d="M74 50v16m57 0V46m-60 10h63"/><path stroke="#d82c4a" stroke-width="8" d="M73 52h59"/><path stroke="#fff499" stroke-width="8" stroke-dasharray="4" d="M73 52H132"/>','<path fill="#91b5d7" d="M0 23L28 6L84 29L112 1L160 31V63H0Z"/><path fill="#fff" d="M9 18L28 6L50 15L32 13L26 16L20 13ZM87 20L112 1L135 15L116 11L109 17L105 13Z"/><path fill="#457a95" d="M0 17L80 42L160 20V57H0Z"/>'+Pa(15,54,1.18)+Pa(86,53,.7)+Pa(136,50,1.09)+Pa(150,53,1.26)+'<path fill="#944930" d="M29 34H75V55H29Z"/><path fill="#2f4356" d="M19 36L36 19H68L84 36Z"/><path stroke="#ffcc63" stroke-width="7" stroke-dasharray="7 5" d="M37 45H69"/>'];function Qr(i){const t=je[i];return`<svg viewBox="0 0 160 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="160" height="70" fill="${t.sky}"/><circle cx="76" cy="19" r="12" fill="#fff6bf"/><path fill="${t.earth[1]}" d="M0 42H160V70H0z"/>${Og[i]}</svg>`}function zg(i){const t=i.secured[0].length,e=i.opening?0:i.qualifying?1:Math.min(4,2+t);let n=["Opening toss","Qualifying","First claim","Bonus shot","Final strike"][e],s=["Pull down and a little left. Release toward the far pit.","Pull down until you see Pot. Hits cannot score yet.","Aim at the rival. Release on Strike to take one from their bank.","Shoot from your new spot. Hit again to empty their bank.","Their bank is empty. Hit the striker once more to win."][e];return i.resetting?(n=i.ai?"Rival returns before your bonus":"Pit return",s="Toss from the line. Your rival keeps the bonus shot."):i.bitta?s="Too close? Use Bitta once to slide back a span, or flick.":i.ai?(s="",n=i.opening?"Deepest pot starts. Last toss wins a tie.":i.qualifying?"No captures until someone sinks.":"A miss passes the turn."):i.hunting&&!i.bonus&&t===1&&(n="Second claim",s="Hit again to empty their bank. A miss passes the turn."),{stage:e,title:n,tip:s}}const ot=i=>document.getElementById(i),Dt=(i,t,e="",n="")=>`<button data-do="${i}" class="${n}">${e?Je(e):""}${t}</button>`,En=(i,t,e)=>`<button class="round" data-do="${i}" aria-label="${t}" title="${t}">${Je(e)}</button>`,Bg=En("home","Back to menu","close"),Hg=`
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
    <button id="bitta" class="gold" data-do="bitta" hidden>${Je("prev")}<span>Bitta<small>Slide back</small></span></button>
    <div id="tip"></div>
    <span id="keyPower" class="assist" role="status"></span><div id="power" hidden><div><b id="strength"></b><span id="landing"></span></div><div id="gauge"><i id="fill"></i></div></div>
    <div id="elastic" hidden></div>
  </div>
  <div id="transfer" aria-hidden="true"></div>
  <div id="pause">${En("pause","Pause game","pause")}</div>
</section>
<div id="modal" hidden></div>
<div id="watch" hidden><b>Winning shot</b>${Dt("skip","Skip","next","light")}</div><div id="sound"></div>`;function yu(i){const t=ot("sound").contains(document.activeElement);ot("sound").innerHTML=En("sound",i?"Turn sound on":"Mute sound",i?"silent":"sound"),t&&ot("sound").querySelector("button")?.focus({preventScroll:!0})}const nf='<svg class="flare" viewBox="0 0 64 24" fill="currentColor" aria-hidden="true"><path d="M0 13 40 9l-5 5zM13 4l29 1-4 2zM18 20l18-4 3 2zM51 0q1 9 12 12-11 2-12 12-1-10-11-12Q50 9 51 0"/></svg>';let Cc=!0;function Vg(i){Cc=i,document.documentElement.classList.toggle("still",!i)}function Gg(i,t,e,n,s=""){const r=(a,l,c,h,f)=>`<button class="choice" data-do="${a}" role="switch" aria-checked="${h}">${Je(c)}<span><b>${l}</b><small>${f}</small></span><em>${h?"On":"Off"}</em></button>`,o=n?"pauseMenu":"home";wn(Ve("On this device","Settings")+'<div class="preferences">'+r("sound","Sound effects",i?"silent":"sound",!i,"Flick, rolling, impacts and results")+r("motion","Reduced motion","wind",!Cc,"Still scenery and fewer effects")+(t?r("touch","Haptics","touch",e,"Short taps for your key shots"):"")+"</div>"+Dt(o,"Done","check","gold wide"),En(o,"Close settings","close")),s&&ot("modal").querySelector('[data-do="'+s+'"]')?.focus({preventScroll:!0})}function Wg(i,t=0,e=!1,n=!1){const s=n?Dt("friends","Friends","two","mint start"):`<button type="button" class="start friends-soon" disabled aria-disabled="true" aria-label="Friends online, coming soon">
      <span>${Je("two")}Friends</span><strong>COMING SOON</strong>
    </button>`;ot("leaveLesson").hidden=!0,ot("menu").inert=!1,ot("hud").hidden=!0,ot("menu").hidden=!1,ot("modal").hidden=!0,ot("watch").hidden=!0,ot("menu").innerHTML=`<div class="home-wrap">
    <div class="wordmark"><h1>GADDHA</h1><div class="sub">${nf}GOTYA${nf}</div></div>
    <p class="tag">One striker. Two in the bank.</p>
    <div class="nav"><div class="row opening-row">${Dt("solo","Play","solo","gold start")}${s}</div>
      <div class="row">${Dt("cup","Street Cup","cup","mint")}${Dt("hunts","Marble Hunt","aim","cream")}</div>
      <div class="row">${Dt("trials","Challenges","trick","cream")}${Dt("bag","Collection","bag","cream")}</div>
      <div class="row">${Dt("shop","Store","shop","cream")}${Dt("awards","Achievements","award","cream")}</div>
      <div class="options">${Dt("learn",e?"Learn to play":"How to play","help","light"+(e?" suggested":""))}${Dt("settings","Settings","settings","light")}</div>
    </div>
  </div>
  <div class="collection">
    <button data-do="arenas" class="location glass" aria-label="Choose arena, ${je[i].name}"><span class="mini">${Qr(i)}</span><span><small>India map</small>${je[i].name}</span>${Je("next")}</button>
    <button data-do="shop" class="glass bag purse" aria-label="Store · ${t} gold"><i></i>${t}</button>
  </div>`}function $g(i){ot("modal").hidden=!0,ot("menu").inert=!1,ot("menu").innerHTML=`<div class="tour">
    ${Dt("arenas","All arenas","prev","light")}
    <div class="tour-title">${En("prev","Previous arena","prev")}<span><small>${je[i].place} · ${i+1} / 6</small>${je[i].name}</span>${En("next","Next arena","next")}</div>
    ${Dt("use","Use arena","check","gold")}
  </div>`}function wn(i,t=Bg){ot("modal").scrollTop=0,ot("modal").hidden=!1,ot("menu").inert=!0,ot("hud").inert=!0;const e=ot("modal").contains(document.activeElement)?document.activeElement?.dataset.do:"";ot("modal").innerHTML=`<div class="card" role="dialog" aria-modal="true" tabindex="-1">${t}${i}</div>`;const n=ot("modal").firstElementChild;n.setAttribute("aria-label",n.querySelector("h2")?.textContent||"Gaddha"),(e&&Array.from(n.querySelectorAll("button[data-do]")).find(r=>r.dataset.do===e)||n).focus({preventScroll:!0})}const Ve=(i,t)=>`<div class="eyebrow">${i}</div><h2>${t}</h2>`;function sf(i,t,e){return`<div class="switch">${t.map((n,s)=>`<button data-do="${i}${s}" aria-pressed="${s===e}">${n}</button>`).join("")}</div>`}function Oe(i,t=104){return`<canvas class="orb" data-id="${i}" width="${t}" height="${t}" style="--halo:${i>=20?ee[i].core:"transparent"}" aria-hidden="true"></canvas>`}function Ai(){document.querySelectorAll("canvas.orb[data-id]").forEach(i=>{ho(i,Number(i.dataset.id)),i.removeAttribute("data-id")})}const bu=i=>`<span class="stars" aria-label="${i} out of 3 stars">${[1,2,3].map(t=>`<i class="${t<=i?"bright":""}">${Je("trick")}</i>`).join("")}</span>`,Su=(i,t=!1)=>`<div class="roles">${i.map((e,n)=>{const s=n?"Bank "+n:"Striker",r=ee[e].name;return`<button data-do="${t?"guest":"lead"}${n}" aria-pressed="${!n}" aria-label="${s} · ${r}">${Oe(e)}<span><small>${s}</small>${r}</span></button>`}).join("")}</div>`,Pc=["Full guide","Short guide","No guide"];function jo(i,t,e,n=!1){wn(Ve("Striker Hunt · "+je[e.arena].name,"Choose your striker")+`
    ${Su(e.lineup)}
    <div class="chooser"><span>Tap a bank marble to swap.</span>${Dt("bag","Collection","bag","light")}</div>
    <h3>Rival style</h3>${sf("style",cc,t)}
    <h3>Difficulty · ${Pc[i]} · ${Ha[i]} gold</h3>${sf("level",ro,i)}
    <div class="row startrow">${Dt("play","Play solo","solo","gold")}${Dt("guestSetup","Two players","two")}</div>
    <small class="explain">Easy keeps the full guide. Medium shows five short dots. Hard and two players have no guide.</small>
    ${n?Dt("learn","Try a guided match","help","light invitation"):""}`),Ai()}function rf(i){wn(Ve("Pass and play · Guest set","P2 striker")+`
    ${Su(i,!0)}<p>Tap to swap your striker. Toss once each. If both miss, the closest tries first. One pot opens Hunt for both. No guide.</p>
    ${Dt("local","Start local match","two","gold wide")}
    <small class="explain">Match prizes only. No inventory changes or gold earned.</small>`,En("solo","Back","close")),Ai()}function Xg(i){wn(Ve("Three rivals","Street Cup")+`<div class="cup-list">${jr.map((t,e)=>`<div class="${i.stage===e?"current":""}"><span class="mini">${Qr(t.arena)}</span><span><b>${t.name} · ${je[t.arena].name}</b><small>${cc[t.style]} · ${ro[t.level]} · ${Pc[t.level]} · ${ee[zi[e]].name}</small></span>${e<i.stage?Je("check"):i.stage===e?Je("next"):Je("lock")}</div>`).join("")}</div>
   <p>${i.stage===3?"Cup won! Play again from Goa.":"Win three duels. Retry a loss at that stop. Win a match from an empty bank against a full bank, then take the Cup for The Harvest Flame."}</p>
   ${Dt("cupStart",i.stage===3?"New Cup":i.stage?"Continue · "+(i.stage+1)+"/3":"Start Cup","cup","gold wide")}`)}function qg(i){const t=kf();wn(Ve(t.day+" · UTC","Daily shot")+`<div class="daily-card">${Qr(t.arena)}<b>${je[t.arena].name}</b></div>
     <p><b>${ai[t.index].title}</b> · ${ai[t.index].task}</p>
     <p>Three flicks per try. New shot at midnight UTC.</p>
     <small class="next-toss">Personal best · ${i.day===t.day&&i.best?i.best+" flick"+(i.best===1?"":"s"):"No clear yet"}</small>
     ${Dt("day"+t.day,"Play daily","days","gold wide")}`)}function Yg(i){wn(Ve("Three-star mastery","Challenges")+`<p>Earn three stars in one flick, two in two, or one in three.</p><div class="list">${ai.map((t,e)=>Dt("trial"+e,`<span>${t.title}<small>${t.task} · ${ee[zi[3+e]].name}</small></span>${bu(i[e])}`,"","cream task")).join("")}${Dt("daily","Daily shot","days","mint")}</div>`)}function jg(i){wn(Ve("Guided match · No clock","How to play")+`
    <div class="lesson-kit"><span>${Oe(i[0])}<b>1 striker</b></span><i>+</i><span>${Oe(i[1])}${Oe(i[2])}<b>2 in the bank</b></span></div>
    <div class="lesson-rules">
      <p>${Je("solo")}<span><b>Pull back, then release.</b> Pull farther for power. Loft lifts your toss. Move the spin dot down to slow a full pull.</span></p>
      <p>${Je("aim")}<span><b>Toss once each.</b> Deepest pot hunts first. Exact tie? Last tied thrower wins. No repeat toss.</span></p>
      <p>${Je("two")}<span><b>Both missed?</b> Closest tries first. Take turns aiming for the pit. The first to sink hunts first and opens Hunt for both.</span></p>
    </div>
    <p class="quick-rule"><b>Hunt</b> · Hit to take one and shoot again. Miss and pass the turn. Clear both bank marbles, then hit the striker to win.</p>
    ${Dt("lesson","Start practice","solo","gold wide")}
    <small class="explain">Your collection and gold stay the same.</small>
    <details><summary>Hunt rules &amp; controls</summary><div class="rules">
      <p><b>Hunt</b><span>Keep both strikers where they stop. Take your bonus shot from that new spot. Your captured marbles are safe until the round ends.</span></p>
      <p><b>Reset</b><span>Knock their striker into the pit and they toss from the line before your bonus. That return scores nothing. An out returns to the nearest edge.</span></p>
      <p><b>Bitta</b><span>After a close hit you can slide your striker back one hand span, once, before the bonus.</span></p>
      <p><b>Keys</b><span>Left and right turn the hand. Up and down change power. Press Enter to flick or Escape to cancel. Tab to spin and use the arrows. Space centers spin.</span></p>
    </div></details>`),ot("modal").firstElementChild.classList.add("lesson-card"),Ai()}function Lc(i){wn(Ve(i.hunt?"Marble Hunt":i.opponent?"Street Cup · "+(i.trial+1)+"/3":i.daily?"Daily shot":i.challenge?"Trick shot":"Striker Hunt","Paused")+`<p>${i.challenge?ai[i.trial].task:i.resetting?"Return from the line. No claim on this toss. The attacker plays next.":i.qualifying?"Qualifying · Sink your striker to open Hunt for everyone and hunt first. Hits earn nothing. A miss passes the turn.":i.hunting?"Hunt is open for everyone. Hit to take one bank marble and shoot again. An empty bank makes the next hit decisive.":"Toss once each. A pot opens Hunt. Deepest starts. If both miss, closest tries to sink first. Exact ties favor the second thrower."}</p>
  <p>Slide the spin dot up for extra reach on a long shot. Pull back to lift the marble, then release to flick.</p>
  ${i.challenge?"":i.qualifying?"<p>Knocking their striker into the pit does not open Hunt. Keep playing from where the marbles stop.</p>":"<p>In Hunt, a potted opponent returns from the line before the bonus. Out of bounds returns to the edge. Bitta lets you slide back once after a close hit.</p>"}
  <div class="list">${Dt("resume","Resume","","gold")} ${Dt("restart",i.mode==="lesson"?"Restart lesson":"Restart")}<div class="options">${Dt("home","Main menu","","light")}${Dt("settings","Settings","settings","light")}</div></div>`,En("resume","Resume game","close"))}function Zg(i,t,e){const n=i.winner===0||i.mode==="local",s=n||i.timed,r=i.hunt?Dt(n?t.leg(i.hunt)<i.hunt.legs?"continueHunt":"hunts":"again",n?t.leg(i.hunt)<i.hunt.legs?"Next stage":"More hunts":"Retry stage","aim","gold"):i.mode==="cup"?Dt("cupStart",n?i.trial===2?"New Cup":"Next rival":"Retry rival","cup","gold"):i.mode==="lesson"?Dt("solo","Choose a rival","solo","gold"):i.mode==="trial"&&n&&i.trial<2?Dt("trial"+(i.trial+1),"Next trick","trick","gold"):Dt("again",i.challenge?"Retry":"Rematch","","gold"),o=i.mode==="lesson"?Dt("lesson","Practice again"):i.mode==="trial"?Dt("trials","Challenges"):i.mode==="cup"?Dt("cup","Cup route"):i.mode==="daily"?Dt("daily","Daily shot"):"";let a=i.result,l=i.mode==="lesson"?"Practice":i.challenge?ai[i.trial].title:"Striker Hunt · "+i.turn+" turns",c=i.detail,h="";i.mode==="lesson"?(l="Practice · No gold or inventory changes",c=n?"You took two from the bank, then the striker. In a match you have 15 seconds per turn.":"Your rival took the final striker. Try again without a clock.",n||(a="Practice over")):i.hunt?(l="Marble Hunt · "+(i.leg+1)+" / "+i.hunt.legs,c=n?t.leg(i.hunt)===i.hunt.legs?"Hunt complete!":"Stage won. The next rival plays harder.":"Retry against "+i.hunt.name+"."):i.mode==="cup"?(l="Street Cup · "+(i.trial+1)+"/3",n&&t.stage===3?(a="Cup champion!",c="Mira, Kabir and Tara defeated. Cups won · "+t.cups):c=n?i.name(1)+" defeated. Next up, "+jr[t.stage%3].name+".":"Retry against "+i.name(1)+". Your progress is safe."):i.timed?(c=i.mode==="solo"?n?"You claimed both bank marbles and the striker.":"Your rival claimed your last striker.":"Final striker captured!",h=(i.mode==="solo"?i.starter?"You toss first":"Rival tosses first":i.name(1-i.starter)+" tosses first")+" in the rematch."):i.challenge&&(i.daily&&(l="Daily · "+i.daily.day+" UTC"),n&&(c=4-i.stars+" flick"+(i.stars===3?"":"s")+(i.daily?" · Best today "+t.best:" · Best "+t.stars[i.trial]+"/3")));const f=i.challenge?"":Kg(i);wn(`${i.challenge?bu(i.stars):'<div class="medal">'+Je(i.mode==="cup"&&n?"cup":n?"award":"aim")+"</div>"}`+Ve(l,a)+`${f}<p>${c}${e?"<br><b>"+e+"</b>":""}</p>${h?'<small class="next-toss">'+h+"</small>":""}
    <div class="list">${r}
    <div class="row">${s?Dt("watch","Replay","replay"):""}${i.mode==="trial"&&n&&i.trial<2?Dt("again","Retry"):""}${o}</div>
    ${Dt("home","Main menu","","light")}</div>`,""),ot("modal").firstElementChild.classList.add("results"),n&&Eu(),Ai()}function Eu(){if(!Cc)return;const i=ot("modal").firstElementChild;if(!i||i.querySelector(".festival"))return;const t=document.createElement("div");t.className="festival",t.setAttribute("aria-hidden","true"),t.innerHTML=Array.from({length:18},(e,n)=>`<i style="--drift:${(n%2?1:-1)*(42+n*79%112)}px;--fall:${37+n*31%131}px;--delay:${n*43%146}ms;--tilt:${n*107%360}deg"></i>`).join(""),i.appendChild(t),setTimeout(()=>t.remove(),1600)}function Kg(i){return`<div class="trophy-row">${i.secured[i.winner].map(e=>Oe(e,92)).join("")}<span>Match only · ${i.secured[0].length} – ${i.secured[1].length}</span></div>`}function Jg(i){wn(Ve("Pass the screen",i.name(i.next)+" to play")+`<p>${i.resetting?"Return your striker from the line. The attacker keeps the bonus shot.":i.opening?"Toss toward the pit. A pot opens Hunt.":i.qualifying?"Qualifying · Sink your striker to start Hunt for everyone. No captures yet.":i.bank[1-i.next].length?"Hit their striker to take a bank marble and play again.":"Their bank is empty. Hit their striker to win."} Your 15 seconds start when you’re ready.</p>${Dt("ready","Ready","","gold wide")}`,"")}function af(i,t){const e=i.name(t),n=e==="Beach Collector"?"Collector":e,s=i.bank[t].length,r=i.secured[t].length,o=a=>{const l=a?a>2-s:i.leftOn(t)>0,c=i.sets[t][a],h=(a?"Bank "+a:"Striker")+" · "+(l?ee[c].name:"Claimed");return`<span class="pocket ${a?"":"shooter"}" id="slot${t}-${a}" role="img" aria-label="${h}" title="${h}">${l?Oe(c,76):""}</span>`};return`<div class="ledger side${t} ${i.active===t?"acting":""}">
    <div class="owner"><b>${n}</b><span id="tally${t}" aria-label="${e} secured ${r}">Won ${r}</span></div>
    <div class="pockets">${o(0)}<small>Bank</small>${o(1)}${o(2)}</div></div>`}function Qg(i,t){const e=ot("transfer");e.replaceChildren();const n=i.claim;if(!n||!t||i.phase==="end"||!e.animate)return;const s=ot("slot"+n.from+"-"+n.slot).getBoundingClientRect(),r=ot("tally"+n.to).getBoundingClientRect(),o=m=>[m.x+m.width/2,m.y+m.height/2],[a,l]=o(s),[c,h]=o(r);e.innerHTML=Oe(n.id,100);const f=e.firstElementChild,u=(m,v,g)=>"translate("+m+"px,"+v+"px) translate(-50%,-50%) scale("+g+")";f.animate([{transform:u(a,l,.7)},{transform:u((a+c)/2,l+25,1.2),offset:.5},{transform:u(c,h,.42)}],{duration:690,easing:"ease-in-out"}).onfinish=()=>f.remove()}function of(i,t){const e=String(Math.ceil(t));i.textContent!==e&&(i.textContent=e);const n=String(Math.round(t*24))+"deg";i.style.getPropertyValue("--left")!==n&&i.style.setProperty("--left",n),i.classList.toggle("urgent",t<=4)}function t3(i,t=!0,e=1){const n=i.phase==="aim",s=i.mode==="lesson";ot("hud").inert=!1,ot("hud").hidden=!1,ot("menu").hidden=!0,ot("modal").hidden=!0,ot("hud").classList.toggle("practice",s),ot("leaveLesson").hidden=!s||i.phase==="end",ot("score").className=i.challenge?"":"duel",ot("score").innerHTML=i.challenge?`<div class="heading">${i.daily?"Daily":ai[i.trial].title} · ${i.left} left</div>`:af(i,0)+`<div id="clock">${s?"∞":n?Math.ceil(i.time):"•"}</div>`+af(i,1);const r=i.resetting?"Pit reset · Toss from the line":i.opening?"Toss "+(i.toss+1)+"/2 · Aim for the pit":i.qualifying?"Qualifying · Sink your striker":i.bank[i.targetIndex].length?"Hit the other striker":"Final hit wins",o=i.ai?i.name(1)+(i.resetting?" · Return toss":i.opening?"’s toss":i.qualifying?" · Qualifying":i.bonus?" · Bonus turn":"’s shot"):(i.bonus?"Bonus turn · ":"")+r,a=i.hunt?(i.qualifying?"Stage ":"Hunt ")+(i.leg+1)+"/"+i.hunt.legs+" · ":i.mode==="cup"?"Cup "+(i.trial+1)+"/3 · ":s?"Practice · ":"";ot("goal").textContent=i.challenge?ai[i.trial].task:a+o,ot("goal").hidden=!n,ot("aim").hidden=!n||i.ai,ot("loft").hidden=!i.tossing,ot("bitta").hidden=!i.bitta||i.ai,ot("message").hidden=i.phase!=="report"&&i.phase!=="knockout",ot("message").classList.toggle("impact",i.phase==="knockout"),i.phase==="knockout"&&(ot("message").innerHTML="<b>"+(i.challenge?"Bank shot!":"Final strike!")+"</b>"),i.phase==="report"&&(ot("message").innerHTML=`<b>${i.result}</b><span>${i.detail}</span>`);const l=i.mode==="local"?"No guide":Pc[e];if(ot("tip").textContent=i.resetting?"Free return · Auto-toss at zero":i.qualifying?"First to sink hunts first · No captures yet":i.bitta?"Too close? Use Bitta or flick":i.challenge&&i.trial===1?"Try side spin on the marble widget":i.opening?l+" · Pull back, release to flick":i.challenge?"Drag back to aim · Release to flick":i.current.y<.15?"Flick from the pit · Pull for power":i.bank[i.targetIndex].length?"Hit to claim · "+l:"Their bank is empty",s&&n){const c=zg(i);ot("goal").innerHTML="<strong>Lesson "+(c.stage+1)+"/5</strong> "+c.title,ot("tip").textContent=c.tip}ot("tip").hidden=!1,ot("spin").classList.toggle("red",!!i.active),Qg(i,t),Ai()}function cr(i,t="hall",e="home"){wn(i,En(e,e==="home"?"Back to menu":"Back","close")),ot("modal").firstElementChild.classList.add(t),Ai()}function Ic(i){return i?`<div class="news" role="status">${i}</div>`:""}const wu=i=>`<b style="color:${Ur[ee[i].tier]}">${Dr[ee[i].tier]}</b>`,Tu=i=>`<p class="schedule">${i} · Changes at 00:00 UTC</p>`,Au=["Striker","Bank 1","Bank 2"];function Zo(i,t,e=""){const n=i.lineup.map((o,a)=>`<button data-do="inspect${o}">${Oe(o)}<span><small>${Au[a]}</small>${ee[o].name}</span></button>`).join(""),s=Dr.map((o,a)=>`<button data-do="tier${a}" aria-pressed="${a===t}">${o}</button>`).join(""),r=ee.filter(o=>o.tier===t).map(o=>{const a=o.id,l=i.owned[a];return`<button data-do="inspect${a}" class="showcase">
      ${Oe(a,176)}<b>${o.name}</b>
      <small>${l?"Owned ×"+l:"Preview"}${i.lineup.includes(a)?" · Active":""}</small></button>`}).join("");cr(Ve(i.owned.filter(Boolean).length+" of 30 designs · "+i.gold+" gold","Collection")+Ic(e)+`
    <div class="lineup">${n}</div>
    <div class="tiers">${s}</div>
    <div class="showcases">${r}</div>
    <small class="explain">Inspect any marble to see its source. Equip a striker and two bank marbles. Match captures never change ownership.</small>
    <div class="row startrow">${Dt("solo","Play","solo","gold")}${Dt("shop","Store","shop","cream")}</div>`)}let ms;function Ru(i,t,e){if(!ms)return;const n=ms;if(!n.canvas.isConnected||ot("modal").hidden){ms=void 0;return}e&&(n.time+=Math.min(.08,t)),!(!n.dirty&&(!e||n.id<20||i<n.next))&&(n.dirty=!1,n.next=i+40,ho(n.canvas,n.id,n.time,n.angle))}function e3(i,t,e,n){const{name:s,core:r,shell:o}=ee[t],a=Cg[t-25],l=i.first[t],c=i.owned[t],h=i.lineup,f=l?`Owned ×${c} · ${l.from} · ${l.day?l.day+" UTC":"original date unknown"}`:"Locked · Preview",u=Au.map((y,w)=>`<button data-do="wear${t}-${w}" aria-pressed="${t===h[w]}">${y}</button>`).join(""),m=e==="shop"&&qi(n).stock.includes(t),v=co[ee[t].tier],g=m?`<button class="gold wide" data-do="buy${t}" ${i.gold<v?"disabled":""}>${i.gold<v?"Need "+(v-i.gold)+" more gold":"Buy one · "+v+" gold"}</button><small class="explain">Balance · ${i.gold} gold</small>`:"";cr(`<section class="cabinet" style="--lamp:${r};--enamel:${o}">
    <div class="relic"><canvas width="580" height="580" id="lens" aria-label="${s} glass miniature"></canvas></div>
    <div class="zoom">${Dt("rotate","Turn","rotate","light")}<label>Zoom <input id="zoom" type="range" min="100" max="192" value="100" aria-label="Zoom marble"></label></div>
    <small>Drag the glass to rotate</small>
    </section><section class="story"><div class="grade">${wu(t)} ${a?"· "+a[0]:""}</div>
    <h2>${s}</h2><small>${f}</small>
    ${a?`<p>${a[1]}</p>`:""}
    <div class="clue">${Pg(t)}</div>
    ${g}
    ${c&&!m?`<h3>Equip or swap</h3><div class="switch">${u}</div>`:""}
    <div class="row startrow">${Dt("inspect"+(t+29)%30,"Previous","prev","light")}${Dt("inspect"+(t+1)%30,"Next","next","light")}</div>
    </section>`,"inspection",e);const p=ot("lens"),d=ms={canvas:p,id:t,angle:0,time:0,next:0,dirty:!0};let _=-1,x=0;p.onpointerdown=y=>{_=y.pointerId,x=y.clientX,p.setPointerCapture(_)},p.onpointermove=y=>{y.pointerId===_&&(d.angle+=(y.clientX-x)*.017,d.dirty=!0,x=y.clientX)},p.onlostpointercapture=p.onpointerup=p.onpointercancel=()=>{_=-1};const M=ot("zoom");M.oninput=()=>{p.style.transform="scale("+Number(M.value)/100+")"},Ru(0,0,!1)}function n3(){ms&&(ms.angle+=Math.PI/6,ms.dirty=!0)}function Ko(i,t,e=""){const n=qi(t),s=n.stock.map(a=>`<button class="showcase" data-do="inspect${a}">${Oe(a,128)}<b>${ee[a].name}</b><small>${co[ee[a].tier]} gold · ×${i.owned[a]}</small></button>`).join(""),r=ee.filter(a=>a.id!==n.trade&&i.spare(a.id)>=n.cost),o=Zs(t,[0,1,2].find(a=>qi(Zs(t,a)).trade===26));cr(Ve("Earned balance · "+i.gold+" gold","Store")+Ic(e)+Tu(t)+`
    <div class="showcases goods">${s}</div>
    <small class="explain">Initial prices · Tap to inspect and confirm. Win solo, Cup or Hunt matches and complete achievements to earn gold.</small>
    <div class="trader"><button class="offer" data-do="inspect${n.trade}">${Oe(n.trade,142)}<span>Merchant · ${wu(n.trade)}<b>${ee[n.trade].name} ×1</b></span></button>
    <p>Give ${n.cost===2?"two spare copies of one design":"one spare copy"}. Keep at least one of each design and all equipped copies.</p>
    ${r.length?`<div class="swaps">${r.map(a=>Dt("offer"+a.id,"Give "+a.name+" ×"+n.cost+" · "+i.spare(a.id)+" spare","","light")).join("")}</div>`:"<small>No eligible duplicates yet.</small>"}
    ${n.trade===26?"":`<small>Mirage Heart trade returns ${o} UTC.</small>`}</div>`)}function i3(i,t,e){const{trade:n,cost:s}=qi(t);cr(Ve("Merchant","Confirm exchange")+`<div class="exchange">${Oe(e)}${Je("next")}${Oe(n)}</div>
  <p>Give <b>${ee[e].name} ×${s}</b> and receive <b>${ee[n].name} ×1</b>.</p>
  <p>You will keep ${i.owned[e]-s} of the offered marble. No gold changes hands.</p>
  ${Dt("trade"+e,"Confirm trade","check","gold wide")}`,"trade","shop")}function s3(i){const t=i.values();cr(Ve(i.titles.filter(Boolean).length+" of "+Vr.length+" earned","Achievements")+`<div class="achieves">${Vr.map((e,n)=>`<div class="${i.titles[n]?"done":""}">
      ${e.id<0?Je(i.titles[n]?"check":"award"):`<button class="peek" data-do="inspect${e.id}" aria-label="Inspect ${ee[e.id].name}">${Oe(e.id)}</button>`}
      <span><b>${e.name}</b><small>${e.task}</small><strong>${e.gold} gold${e.id>=0?" · "+ee[e.id].name:""}</strong></span>
      <em>${i.titles[n]?"Earned":Math.min(i.goals[n],t[n])+" / "+i.goals[n]}</em>
    </div>`).join("")}</div>`)}function La(i,t,e=""){const n=Gr(t),s=r=>[1,2,3,4].map(o=>Zs(t,o)).find(o=>Gr(o).some(a=>a.prize===r));cr(Ve("Visiting rivals","Marble Hunt")+Tu(t)+Ic(e)+`<div class="encounters">${n.map((r,o)=>{const a=i.leg(r);return`<article>
        <button class="peek" data-do="inspect${r.prize}" aria-label="Inspect ${ee[r.prize].name}">${Oe(r.prize,160)}</button>
        <span><b>${r.name} · ${je[r.arena].name}</b>
        <strong>${ee[r.prize].name} ×1</strong>
        <small>${cc[r.style]} · ${Array.from({length:r.legs},(l,c)=>ro[r.level-r.legs+1+c]).join(" / ")}</small></span>
        ${a>=r.legs?"<em>Won</em>":Dt("hunt"+o,r.legs>1?"Stage "+(a+1)+"/"+r.legs:"Play","","gold")}
      </article>`}).join("")}</div>
    <p>Win every stage for the prize. A loss keeps your stage. Easy has the full guide, Medium has five dots and Hard has none.</p>
    <small class="explain">Next Beach Collector · Goa · ${s(25)} UTC<br>Next Rainkeeper · Kerala · ${s(27)} UTC</small>`)}const fo=17,Ql=["#62e2ff","#ff806d","#a5fc70","#e6a6ff","#ffcb51","#ff94cd"];class kn extends Bf{constructor(e,n=0){super("local");I(this,"sets");I(this,"bank");I(this,"secured");I(this,"names");I(this,"gone");I(this,"threw");I(this,"focus",1);I(this,"victim",-1);I(this,"orphanReturn",!1);I(this,"spanFrom",-1);I(this,"version",1);this.sets=e.map(s=>s.set.slice()),this.names=e.map(s=>s.name),this.bank=this.sets.map(s=>s.slice(1)),this.secured=e.map(()=>[]),this.gone=e.map(()=>!1),this.threw=e.map(()=>!1),this.world={arena:n,openEdges:!0,posts:[],balls:e.map((s,r)=>ii(ic[r],ei,!1))},this.begin(0)}get opening(){return this.threw.some((e,n)=>!e&&!this.gone[n])}get targetIndex(){return this.focus}name(e=this.active){return this.names[e]}leftOn(e){return this.gone[e]?0:this.bank[e].length+1}remaining(){return this.names.map((e,n)=>n).filter(e=>!this.gone[e])}clockwise(e){for(let n=1;n<=this.names.length;n++){const s=(e+n)%this.names.length;if(!this.gone[s])return s}return-1}nearest(e){return this.remaining().filter(n=>n!==e).sort((n,s)=>bn(this.world.balls[e],this.world.balls[n])-bn(this.world.balls[e],this.world.balls[s]))[0]??(e?0:1)}get bitta(){const e=this.spanFrom;if(this.phase!=="aim"||!this.bonus||this.usedSpan||e<0||this.gone[e]||!this.hunting)return;const n=Ff(this.current,this.world.balls[e]);if(!n)return;const s=this.current,r=n.x-s.x,o=n.z-s.z,a=Math.hypot(r,o);let l=a;for(const[c,h]of this.world.balls.entries()){if(!h.live||c===this.active||c===e)continue;const f=((h.x-s.x)*r+(h.z-s.z)*o)/a,u=Math.abs((h.x-s.x)*o-(h.z-s.z)*r)/a,m=2*Lt+.004;f>0&&u<m&&(l=Math.min(l,f-Math.sqrt(m*m-u*u)))}if(l>=.01)return{x:s.x+r*l/a,z:s.z+o*l/a}}takeBitta(){return super.takeBitta()?(this.version++,!0):!1}begin(e){this.active=this.next=e,this.phase="aim",this.time=al,this.hit=!1,this.claim=void 0,this.flick=void 0,this.victim=-1,this.ticks=0,this.exits=[],delete this.world.anchor,this.tossing&&Object.assign(this.current,this.line(e)),this.resetting&&!this.orphanReturn&&(this.world.anchor=this.bonusOwner),this.focus=this.bonus&&this.spanFrom>=0&&!this.gone[this.spanFrom]?this.spanFrom:this.nearest(e),this.version++}shoot(e){if(!super.shoot(e))return!1;const n=this.world.balls[this.nearest(this.active)];return this.flick=io(this.current,{...e,loft:this.tossing?e.loft:0},n?.live?n:void 0,this.world.arena),this.version++,!0}motion(){return this.phase!=="rolling"||this.driveFinger()?!1:($a(this.world,e=>{const n=e.pair;if(this.hunting&&this.victim===-1&&n?.includes(this.active)){const s=n[0]+n[1]-this.active;this.gone[s]||(this.hit=!0,this.victim=s)}this.onSound?.(e)}),this.onRoll?.(this.world.balls,this.turn),++this.ticks>=lc||oc(this.world))}advance(e=Xe){this.phase==="rolling"?this.motion()&&(this.exits=Xa(this.world),this.finishShot(!1)):this.phase==="report"?(this.time-=e,this.time<1e-6&&(this.turn++,this.begin(this.next))):this.phase==="aim"&&(this.time-=e,this.time<1e-6&&(this.resetting?this.shoot({angle:this.bearing,power:.46,loft:.25,roll:0,side:0}):this.finishShot(!0)))}finishShot(e){this.bonus=!1,this.usedSpan=!1,this.version++,this.phase="report",this.time=1.45;const n=this.active,s=this.victim;if(this.next=this.clockwise(n),this.resetting)this.next=this.bonusOwner,this.bonusOwner=-1,this.bonus=!this.orphanReturn,this.orphanReturn=!1,this.result="Return settled",this.detail=this.name(this.next)+(this.bonus?" gets the bonus shot":" to hunt");else if(this.opening)this.threw[n]=!0,this.toss++,this.result=e?"Time’s up":Dn(this.current)?"In the pit":"Toss settled",this.detail=this.name(this.next)+" tosses next",this.opening||(this.finishOpening(this.remaining()),this.time=2);else if(this.qualifying)this.finishQualifying(e),this.time=1.82;else if(this.hunting&&!e&&s>=0)if(this.claim=zf(this.sets,this.bank,this.secured,s,n),this.spanFrom=-1,this.focus=s,this.bonus=!0,this.next=n,this.result=this.name(n)+" · Bonus turn",this.detail="One from "+this.name(s)+"’s bank",this.claim.slot===0){if(this.gone[s]=!0,this.world.balls[s].live=!1,this.remaining().length===1){this.end(n,this.name(n)+" wins!","Final striker captured");return}this.detail=this.name(s)+" eliminated · Final striker captured"}else bn(this.current,this.world.balls[s])<=hc&&(this.spanFrom=s),Dn(this.world.balls[s])&&(this.next=s,this.bonus=!1,this.bonusOwner=n,this.time=2.15,this.result="Pit reset",this.detail=this.name(s)+" returns before "+this.name(n)+"’s bonus");else this.result=e?"Time’s up":"Missed",this.detail=this.name(this.next)+" to hunt";this.exits.length&&(this.detail+=" · Returned to edge")}forfeit(e){if(this.phase!=="aim"||!e.some(o=>!this.gone[o]))return;const n=this.opening,s=this.resetting?this.active:-1;for(const o of e)this.gone[o]=!0,this.world.balls[o].live=!1;this.version++;const r=this.remaining();if(r.length<2){this.end(r[0]??-1,r.length?this.name(r[0])+" wins!":"Draw","Disconnected or left");return}if(this.resetting&&this.gone[this.bonusOwner]&&(this.bonusOwner=-1,delete this.world.anchor,!this.gone[this.active])){this.bonusOwner=this.clockwise(this.active),this.orphanReturn=!0;return}this.gone[this.active]?(this.bonus=!this.orphanReturn&&s>=0&&this.bonusOwner>=0&&!this.gone[this.bonusOwner],this.orphanReturn=!1,this.next=this.bonus?this.bonusOwner:this.clockwise(this.active),this.bonusOwner=-1,delete this.world.anchor,n&&!this.opening&&this.finishOpening(this.remaining()),this.turn++,this.begin(this.next)):this.gone[this.focus]&&(this.focus=this.nearest(this.active))}snapshot(){const{world:e,active:n,turn:s,phase:r,toss:o,huntOpen:a,time:l,next:c,bonusOwner:h,bonus:f,winner:u,result:m,detail:v,version:g,bank:p,secured:d,threw:_,gone:x,claim:M,flick:y,ticks:w,focus:A,victim:L,hit:S,usedSpan:E,spanFrom:D,exits:V}=this;return{world:e,active:n,turn:s,phase:r,toss:o,huntOpen:a,time:l,next:c,bonusOwner:h,bonus:f,winner:u,result:m,detail:v,version:g,bank:p,secured:d,threw:_,gone:x,claim:M??null,flick:y??null,ticks:w,focus:A,victim:L,hit:S,usedSpan:E,spanFrom:D,exits:V}}sync(e){Object.assign(this,e,{huntOpen:e.huntOpen===!0,claim:e.claim??void 0,flick:e.flick??void 0})}}const lf=i=>i.map(t=>({...t}));class r3{constructor(){I(this,"frames",[]);I(this,"rotations",[]);I(this,"data");I(this,"impact",-1);I(this,"playhead",0);I(this,"duration",0);I(this,"running",!1)}begin(t,e=t.world.balls.map(()=>new oi)){this.running=!1,this.impact=-1,this.frames=[lf(t.world.balls)],this.rotations=[t.world.balls.map((n,s)=>e[s]?.clone()??new oi)],this.data={pose:this.rotations[0],world:{arena:t.world.arena,balls:this.frames[0],posts:t.world.posts.map(n=>({...n}))},phase:"rolling",ticks:0,turn:t.turn,view:t.view,hunting:t.hunting,active:t.striker,target:t.targetIndex,flick:t.flick?{...t.flick}:void 0}}capture(t){if(!this.data)return;t.phase==="knockout"&&this.impact<0&&(this.impact=this.frames.length);const e=this.frames.at(-1),n=this.rotations.at(-1);this.rotations.push(t.world.balls.map((s,r)=>{const o=s.x-e[r].x,a=s.z-e[r].z,l=new j(a,0,-o),c=l.length()/Lt;return c>0?new oi().setFromAxisAngle(l.normalize(),c).multiply(n[r]):n[r]})),this.frames.push(lf(t.world.balls))}fromRoom(t){const e=t.finalShot,n=t.game?.claim;if(!e||e.turn!==t.game?.turn||!n||n.slot!==0)return!1;const s=new kn(t.seats,t.arena);s.sync(structuredClone(e)),s.focus=n.from,this.begin(s);for(let r=0;r<1300;r++){const o=s.motion();if(s.victim>=0&&this.impact<0&&(this.impact=this.frames.length),this.capture(s),o)break}return this.impact>=0&&s.victim===n.from}start(){return!this.data||this.frames.length<2?!1:(this.playhead=0,this.duration=Math.min(4.6,Math.max(1.7,(this.frames.length-1)*Xe*1.78)),this.running=!0,!0)}skip(){this.running=!1}sample(t,e){if(!this.running||!this.data)return;const n=this.playhead===0?0:this.data.ticks+1;this.playhead+=t;const s=Math.min(1,this.playhead/this.duration),r=this.impact<0?s*(this.frames.length-1):s<.57?this.impact*s/.57:this.impact+(this.frames.length-1-this.impact)*(s-.57)/.43,o=Math.min(this.frames.length-1,Math.round(r));if(e)for(let a=n;a<=o;a++)e(this.frames[a],this.data.turn);return this.data.world.balls=this.frames[o],this.data.pose=this.rotations[o],this.data.ticks=o,this.data.flick&&(this.data.flick.tick=o),s>=1&&(this.running=!1),this.data}}const Cu=[[249,304],[214,363],[211,191],[248,438],[234,130],[259,113]],a3=[[-1,"M492,484 489,486 492,492 493,488ZM490,483 489,482 489,484ZM485,473 484,474 486,475 486,474ZM488,473 487,473 488,474ZM487,469 486,470 487,473 488,472ZM482,468 481,469 483,470 482,469ZM478,456 476,455 476,456ZM473,429 471,431 471,435 474,434ZM475,420 474,422 474,423 476,422ZM470,420 469,419 469,420ZM480,413 479,413 481,415ZM476,409 475,415 474,415 474,414 473,416 476,421 477,419 476,418 477,418 476,419 475,418 477,415 476,414 476,415 476,416 475,416 477,413ZM480,411 481,411 481,410ZM477,408 476,409 477,412 477,410 478,410ZM480,406 479,399 478,399 479,399 478,401 478,400 477,400 477,401 477,402 476,401 476,408 479,408 477,407 478,407 477,406 479,407ZM476,398 475,400 475,401 476,400ZM478,395 478,400 479,398 478,397 478,396 479,398 480,397 481,394 480,394 479,393 481,392 480,389 478,391Z"],[-1,"M363,306 362,308 360,308 359,311 355,312 353,311 351,308 351,309 349,306 346,309 344,308 346,310 340,313 341,317 337,316 335,319 333,315 330,323 326,322 321,326 311,327 310,328 317,332 311,335 310,337 304,337 303,338 306,339 306,341 301,337 298,339 297,343 295,342 288,345 287,350 284,349 281,353 276,352 272,355 257,354 258,359 256,361 258,365 257,368 253,367 254,369 253,374 256,376 255,379 260,378 261,380 262,378 263,380 261,381 262,383 262,385 261,383 255,380 257,384 256,387 258,387 259,384 262,385 262,388 266,387 268,384 272,385 271,388 276,389 275,393 278,394 277,400 275,399 273,403 275,404 278,402 280,397 286,398 287,395 290,395 290,393 295,395 299,391 298,390 301,391 300,381 301,374 299,367 302,358 308,355 311,357 316,348 322,348 330,345 330,337 356,318 365,307Z"],[-1,"M527,154 523,151 519,153 514,158 505,156 503,153 497,157 493,163 485,163 483,168 476,171 476,173 474,176 469,175 465,177 460,175 460,179 466,181 468,190 475,188 487,189 492,187 498,180 497,179 500,180 516,174 522,174 519,177 520,182 522,183 520,184 515,184 511,187 512,193 525,184 532,182 538,187 535,179 541,175 542,170 531,166 528,168 526,167 531,161 529,157 524,160 523,157Z"],[-1,"M481,227 487,213 485,210 491,203 491,206 494,204 494,200 498,195 498,196 500,193 514,186 515,184 520,184 522,183 520,182 519,177 522,174 516,174 500,180 497,179 498,180 488,189 480,189 475,188 467,190 448,191 444,189 436,192 436,197 435,198 435,199 434,198 434,200 436,204 436,211 438,209 437,207 440,203 451,204 452,206 455,205 455,207 459,205 460,203 461,204 464,201 465,203 470,202 468,208 471,207 475,209 474,211 477,215 473,216 473,220 469,219 469,229 472,229 473,231 477,225 478,227Z"],[-1,"M356,180 352,181 352,183 355,190 358,190 360,194 355,193 353,196 356,197 356,199 354,200 355,202 363,207 355,207 352,211 345,215 347,225 354,223 356,226 358,225 361,229 365,225 367,227 369,227 377,224 378,221 383,221 388,227 390,224 397,224 401,215 403,215 404,213 408,214 407,211 411,211 411,208 407,204 414,198 413,195 410,198 408,196 401,198 397,196 397,194 392,197 387,194 380,194 377,190 371,192 371,190 363,187 363,183Z"],[-1,"M254,132 252,132 253,133Z"],[-1,"M345,232 342,235 337,234 333,236 321,234 322,237 321,240 325,240 329,243 328,246 325,247 321,255 314,256 312,262 311,261 308,267 308,274 304,275 307,288 304,289 306,292 304,296 306,296 311,301 309,304 306,302 304,304 302,308 303,311 301,312 308,317 308,320 312,320 312,326 317,326 319,319 329,309 329,302 326,300 327,296 324,294 324,292 329,293 331,295 334,295 334,296 336,295 336,293 332,292 331,280 333,281 335,276 343,276 344,272 346,273 345,270 348,265 349,260 354,257 354,254 359,250 355,246 354,238 351,239 350,236Z"],[-1,"M201,288 199,289 200,291 203,292 203,290 201,291ZM199,287 198,286 197,287Z"],[-1,"M257,160 254,165 259,167 261,165 261,162Z"],[1,"M212,356 210,357 211,362 212,363 213,366 213,367 215,368 215,369 216,369 217,369 218,367 218,365 218,364 219,364 218,361 218,360 218,358 217,358 214,359 213,357Z"],[-1,"M198,268 195,269 194,270ZM187,222 172,223 172,226 174,227 169,230 166,229 166,227 158,230 152,229 142,230 141,228 141,233 134,234 133,239 135,239 136,237 140,235 137,240 140,243 140,244 139,245 151,251 160,247 161,249 160,247 162,245 171,245 164,248 165,249 160,256 155,257 154,256 146,260 147,257 144,257 145,256 143,258 161,277 170,283 188,275 190,269 189,264 194,260 198,259 197,261 194,260 193,264 196,263 194,268 195,268 199,268 194,272 196,271 195,276 197,279 199,284 196,291 201,288 201,291 206,290 206,282 210,285 213,282 213,278 208,275 211,275 213,272 218,271 212,271 211,266 216,264 215,258 218,257 215,255 219,253 220,249 215,244 209,241 209,239 205,236 205,231 203,233 201,230 203,228 201,226 199,228 194,225 192,227 189,224 191,224Z"],[-1,"M254,130 255,137 252,137 250,142 248,140 245,141 245,145 243,147 234,146 231,150 231,146 225,143 221,144 221,146 223,147 222,153 226,152 229,155 234,154 236,164 243,171 241,171 243,172 242,175 245,176 244,173 247,173 246,170 249,171 250,174 254,170 256,171 254,178 256,178 257,176 259,176 264,174 263,167 261,165 258,167 254,164 255,161 259,160 258,147 264,137 259,136 258,133 255,129Z"],[5,"M253,94 239,100 241,102 240,105 241,107 237,109 236,112 241,114 245,123 247,121 248,124 251,125 251,128 258,133 259,136 264,137 268,135 266,132 269,126 275,124 284,126 280,121 282,119 280,116 281,113 276,109 276,105 274,106 275,102 270,104 266,98 261,101 255,98Z"],[-1,"M222,67 215,67 214,70 210,71 209,75 206,74 209,97 219,101 224,100 224,106 228,106 235,109 241,104 240,99 241,100 248,95 253,94 248,90 245,90 246,87 242,83 240,84 238,80 234,79 229,69 227,71 222,69Z"],[-1,"M404,213 398,218 397,224 390,224 388,227 383,221 378,221 377,224 369,227 367,227 365,225 361,229 358,225 356,226 354,223 346,225 345,231 350,236 351,239 354,238 355,246 356,249 360,249 354,255 358,258 369,256 370,259 368,262 371,263 374,261 379,261 379,263 381,263 383,254 388,258 394,259 393,254 388,251 390,248 381,246 380,241 383,241 383,239 386,242 388,239 393,238 393,235 399,236 399,232 402,233 403,231 406,231 405,229 407,227 407,224 409,224 407,222 409,219 407,214Z"],[-1,"M261,316 258,321 255,320 255,324 252,325 252,328 249,327 247,329 247,333 241,333 237,331 237,339 232,339 231,340 227,339 227,341 224,342 224,344 221,343 218,345 221,351 219,352 220,352 219,356 215,358 218,358 219,364 215,371 218,372 223,385 226,402 233,404 234,409 240,414 244,413 244,415 251,419 254,419 256,416 262,417 263,414 265,414 266,410 263,410 265,407 264,403 266,403 268,400 273,402 275,399 277,400 278,395 278,393 275,393 276,389 271,388 272,385 269,386 270,384 263,388 259,384 258,387 256,387 257,384 255,380 261,383 262,385 261,381 263,379 261,378 261,380 258,378 258,380 255,379 256,376 253,374 254,369 253,367 257,368 258,365 256,361 258,358 256,355 263,354 263,349 264,349 259,346 263,344 263,338 261,335 266,331 262,329 265,323 264,322 264,319 261,318Z"],[3,"M228,401 226,402 231,413 232,413 233,415 234,416 235,417 236,417 240,426 250,459 256,467 258,468 260,465 258,458 262,450 258,449 259,438 256,440 254,438 255,431 251,429 253,427 252,425 248,425 250,423 245,421 245,419 248,418 248,417 236,411 234,409 234,405Z"],[-1,"M224,37 215,41 209,39 212,42 201,42 200,46 194,50 193,54 201,55 206,60 211,60 210,65 218,67 221,66 222,69 227,71 229,69 234,79 238,80 240,84 242,83 246,87 245,90 248,90 255,98 261,101 266,98 270,104 275,102 274,106 281,103 281,106 284,108 292,103 289,98 290,94 283,92 283,89 285,89 283,84 290,83 292,79 291,76 295,76 295,74 299,73 302,59 298,56 295,56 289,53 286,55 276,56 272,60 269,59 270,61 261,61 263,60 261,57 253,55 253,52 251,50 239,45 233,37 227,39Z"],[-1,"M200,469 201,469 201,468ZM209 442l1 1-1 1-1-1ZM195 435l1 1-1 1-1-1ZM210 431l1 1-1 1-1-1ZM189 430l1 1-1 1-1-1ZM196 426l1 1-1 1-1-1ZM197 424l1 1-1 1-1-1Z"],[-1,"M275,190 256,200 249,207 251,213 255,214 261,212 262,216 254,218 255,220 253,221 257,224 256,226 253,225 255,231 252,230 252,229 249,231 245,230 245,228 242,234 236,236 235,233 240,232 238,227 241,226 240,222 231,222 231,220 234,220 232,220 233,217 230,217 228,220 226,219 226,221 228,222 226,223 225,221 224,226 226,226 224,229 227,230 228,233 227,239 221,243 224,245 218,247 221,250 219,253 215,255 218,257 215,258 216,264 220,263 222,268 227,269 231,272 243,272 244,277 251,275 253,269 260,267 264,267 265,270 262,270 263,272 269,272 275,269 276,271 283,271 283,269 287,267 291,268 292,270 302,269 304,272 307,273 308,267 311,261 312,262 314,256 321,255 325,247 328,246 329,243 325,240 321,240 322,237 321,234 323,236 335,235 337,234 335,231 337,224 332,222 330,224 329,221 326,221 325,218 321,217 320,215 319,217 316,216 314,220 309,219 310,215 308,216 309,217 306,216 307,217 305,217 306,218 303,218 304,215 302,212 296,214 296,217 290,216 291,214 288,213 288,216 284,216 284,214 282,216 283,213 282,215 281,213 284,212 283,210 282,210 282,211 282,212 280,211 281,213 279,211 276,214 278,214 281,221 281,224 282,223 284,228 281,230 277,227 275,229 272,220 276,216 274,212 276,210 281,209 281,207 286,198 284,193Z"],[0,"M222,268 219,263 218,264 211,266 212,271 219,270 213,272 211,275 208,275 213,278 213,282 210,285 206,282 206,290 202,292 198,290 195,295 198,303 197,310 198,308 200,310 198,313 204,334 204,345 209,357 212,356 214,359 219,356 220,352 219,352 221,350 219,349 218,345 221,343 224,344 224,342 227,341 227,339 231,340 232,339 237,339 237,331 241,333 247,333 247,329 249,327 252,328 252,325 255,324 255,320 258,321 260,316 261,318 264,318 264,315 266,315 269,311 267,308 268,303 272,304 272,302 274,301 274,294 282,297 283,300 287,301 287,299 291,300 295,299 298,302 296,306 297,311 300,313 303,311 302,308 305,303 310,303 311,300 306,296 304,296 306,292 304,289 307,288 304,277 308,273 304,272 302,269 292,270 291,268 287,267 283,269 283,271 276,271 275,269 269,272 264,273 262,270 265,270 264,267 260,267 253,269 251,275 246,277 244,276 243,272 232,272 227,269Z"],[-1,"M486,214 481,222 480,231 496,236 504,217 502,215 504,211 502,210 502,208 498,211 491,210 489,215Z"],[-1,"M464,201 461,204 460,203 459,205 455,207 455,205 452,206 451,204 440,204 437,207 438,209 436,210 436,214 444,216 467,215 472,218 477,215 474,211 475,209 471,207 468,208 468,204 470,202 465,203Z"],[-1,"M477,225 473,231 470,229 470,236 474,263 476,261 479,264 483,259 482,247 484,248 485,246 486,238 485,232 480,231 480,227 478,227Z"],[-1,"M511,193 511,187 507,189 498,196 498,195 494,200 494,204 491,206 491,204 491,203 485,210 487,214 489,215 492,210 498,211 502,208 503,211 507,210 511,202 509,196Z"],[-1,"M383,254 381,263 379,263 379,261 373,261 371,263 368,262 370,259 369,256 358,258 354,255 354,257 349,260 348,265 345,270 346,273 344,272 342,276 335,276 333,281 331,280 332,292 336,293 336,295 331,295 329,293 324,292 324,294 327,296 326,300 329,302 329,309 319,319 317,326 326,322 330,323 333,315 335,319 337,316 341,317 340,313 346,310 344,308 346,309 349,306 353,311 358,311 360,308 363,307 362,306 365,307 373,299 387,294 393,288 393,285 397,282 395,282 394,275 398,270 403,269 403,267 398,263 396,265 396,262Z"],[-1,"M296,428 294,429 296,431ZM296,414 294,414 293,415 295,415Z"],[4,"M240,105 235,109 233,108 232,111 223,115 221,117 223,122 222,123 221,123 221,126 224,127 213,136 213,143 229,144 231,147 231,150 234,146 243,147 245,145 245,141 248,140 250,142 252,137 255,137 255,134 252,132 254,131 251,128 251,125 248,124 247,121 245,123 241,114 236,112 237,109 241,107Z"],[2,"M221,144 213,143 214,140 206,144 199,158 191,161 185,174 170,177 166,173 163,173 152,185 151,191 155,194 160,195 159,204 162,207 167,207 167,212 174,223 184,224 187,222 191,224 189,224 192,227 194,225 199,228 201,226 203,228 201,230 203,233 205,231 205,236 209,239 209,241 214,242 218,247 224,245 221,243 227,239 228,233 227,230 224,229 226,226 224,226 225,221 226,223 228,222 226,221 226,218 228,220 230,217 233,217 232,220 234,220 231,220 231,222 240,222 241,226 238,227 240,232 235,233 236,236 242,234 245,228 245,230 249,231 252,229 252,230 255,231 253,225 256,226 257,224 253,221 255,220 254,218 262,216 261,212 252,213 249,207 256,200 271,193 274,189 267,189 262,192 262,190 266,188 267,188 263,187 266,185 261,180 260,176 257,176 257,177 255,178 256,171 254,170 250,174 249,171 246,170 247,173 244,173 245,176 242,175 243,172 241,171 243,171 236,164 234,154 229,155 226,152 222,153 223,147 221,147Z"],[-1,"M419,172 412,174 413,176 410,185 411,186 416,187 423,184 421,180 422,175Z"],[-1,"M302,391 298,390 295,395 290,393 290,395 287,395 286,398 280,397 277,404 268,400 266,403 264,403 265,407 263,409 267,411 265,414 263,414 262,417 255,416 254,419 249,417 245,419 250,423 248,425 252,425 253,427 251,429 255,431 254,438 256,440 259,438 260,440 258,449 262,450 258,458 260,465 257,469 260,471 264,472 271,467 273,459 276,456 284,454 290,456 283,451 288,439 296,438 296,431 296,430 294,429 296,428 294,416 295,415 293,415 294,414 294,413 296,414 300,406Z"],[-1,"M275,295 274,301 272,302 272,304 268,303 267,308 269,311 263,316 265,323 262,329 266,331 261,335 263,338 263,344 259,346 264,348 263,352 265,355 272,355 276,352 281,353 284,349 287,350 288,345 295,342 297,343 298,339 301,337 306,341 306,339 303,338 304,337 310,337 311,335 317,332 310,328 313,326 312,326 312,320 308,320 308,317 305,314 297,311 297,301 287,299 287,301 283,300 282,297Z"],[-1,"M468,225 468,227 465,228 465,231 462,229 460,232 457,231 454,237 457,246 458,244 460,248 461,249 464,247 463,243 466,241 465,237 469,238 470,235 471,230Z"],[-1,"M290,128 285,121 283,124 284,126 275,124 269,126 266,132 267,135 264,137 269,139 266,145 270,149 275,146 277,147 283,151 280,153 283,156 286,156 290,160 296,160 297,162 302,156 303,147 311,140 313,140 302,135 301,132 296,128Z"],[-1,"M264,137 259,144 257,149 259,161 264,169 264,174 260,176 260,179 266,185 263,187 267,188 262,191 262,192 267,189 270,190 273,189 274,191 284,193 286,196 281,207 281,209 276,210 274,212 276,216 272,220 275,229 277,227 281,230 284,228 282,223 281,224 281,221 278,214 276,214 279,211 281,213 280,211 282,212 283,210 284,212 282,212 281,214 283,213 282,216 284,214 286,216 288,216 288,213 291,214 289,215 290,216 296,217 296,214 302,212 304,215 302,218 304,217 305,218 305,216 309,217 308,216 310,215 309,219 314,220 316,216 319,217 320,215 321,217 325,218 326,221 329,221 330,224 332,224 332,222 337,223 335,231 339,235 343,234 348,224 345,220 345,215 352,211 355,207 363,207 354,200 356,197 353,195 360,194 358,190 355,190 353,183 352,183 352,182 349,181 345,181 344,183 343,181 336,180 336,177 332,178 329,175 328,175 327,174 324,175 306,163 305,165 300,161 297,162 295,160 290,160 286,156 283,156 280,153 283,151 277,147 275,146 270,149 269,147 267,148 266,144 269,139Z"],[-1,"M420,270 420,268 420,267 420,269ZM416,269 416,267 415,267ZM417,266 415,266 416,269ZM419,268 418,266 418,269ZM412,265 411,266 411,268 412,268ZM419,264 418,265 418,266 419,266ZM423,264 421,264 422,268 423,267 425,269ZM424,263 423,264 424,264ZM410,185 413,191 411,195 413,195 414,198 407,204 411,210 407,212 408,214 407,216 409,219 407,222 409,224 407,224 407,227 405,229 406,231 403,231 402,233 399,232 399,236 393,235 393,238 388,239 386,242 383,239 379,244 385,248 390,248 388,251 393,254 394,259 392,261 396,262 396,265 399,264 403,269 407,267 413,262 412,260 410,260 409,259 413,260 414,270 414,266 416,266 416,264 418,265 419,263 421,263 420,267 420,268 421,268 421,267 420,266 421,266 422,269 421,264 423,263 425,264 425,261 422,248 424,245 420,244 421,241 418,238 418,235 421,233 420,229 415,227 410,223 412,219 416,219 416,215 423,216 424,214 422,213 421,210 418,210 411,204 412,201 417,198 415,196 416,193 420,198 419,199 425,199 423,197 424,196 426,201 432,204 436,194 436,192 432,191 426,191 420,185 416,187Z"]],o3=["Maharashtra","Goa","Rajasthan","Kerala","Punjab","Himachal Pradesh"],Pu=[[431,320],[95,365],[82,211],[397,451],[102,87],[408,76]],l3=["#ffd491","#7bcad6","#ef945a","#75c59d","#e5b54e","#a3c6d6"],c3=["Old Street","Goa","Rajasthan","Kerala","Punjab","Himachal"];function h3(i,t){const e=Gr(t).map((n,s)=>({...n,i:s,done:i.leg(n),tier:ee[n.prize].tier}));return Cu.map((n,s)=>{const r=e.filter(a=>a.arena===s).sort((a,l)=>l.tier-a.tier),o=r.filter(a=>a.done<a.legs);return{all:r,open:o,color:o.length?Ur[o[0].tier]:null}})}function f3(i){return`<svg class="chart" viewBox="0 0 600 530" aria-hidden="true">
    <defs>
      <pattern id="sea" width="57" height="50" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
        <path d="M0 0H57V50" stroke="#dbffff" stroke-opacity=".11" stroke-width="2" fill="none"/>
      </pattern>
      <linearGradient id="mica" x2="30%" y2="100%"><stop stop-color="#ffe4a5"/><stop offset="1" stop-color="#d49f66"/></linearGradient>
      <g id="land">${a3.map(([e,n])=>`<path d="${n}" fill="${l3[e]||"url(#mica)"}" ${e===i?'class="selected-state"':""} data-region="${e}"/>`).join("")}</g>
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
    ${Cu.map(([e,n],s)=>{const[r,o]=Pu[s];return`<g><path d="M${e} ${n}L${r} ${o}" stroke="#203347" stroke-width="5"/><path d="M${e} ${n}L${r} ${o}" stroke="#fff2c6" stroke-width="2" stroke-dasharray="6 4"/><circle cx="${e}" cy="${n}" r="7" fill="#21354a" stroke="#ffe8ac" stroke-width="2.7"/><circle cx="${e}" cy="${n}" r="3.5" fill="#ffb53e"/></g>`}).join("")}
  </svg>`}function Dc(i,t,e=Se(),n=!1){const s=h3(i,e),r=Pu.map(([a,l],c)=>{const{open:h,color:f,all:u}=s[c],m=u.map(v=>ee[v.prize].name+", "+Dr[v.tier]+(v.done>=v.legs?" claimed":"")).join(" · ")||"No hunt today";return`<button type="button" class="pin ${f?"lit":""}" data-do="pin${c}" style="--x:${a/6}%;--y:${l/5.3}%;--color:${f||"#809f9d"}" aria-pressed="${c===t}" aria-label="${o3[c]}${c?"":" · Old Street"} · ${m}">
      <span class="stamp">${Qr(c)}</span><b>${c3[c]}</b>
      <span class="badges">${h.map(v=>`<i style="--rarity:${Ur[v.tier]}">${Oe(v.prize,80)}</i>`).join("")}</span>
      <span class="chosen">${Je("check")}</span>
    </button>`}).join("");wn(`<div class="atlas-map"><strong>INDIA</strong>${f3(t)}${r}</div><section class="atlas-info">
    <div class="eyebrow">${n?"Friends · Host picks":"Hunt map"} · 6 courts</div>
    <div id="visitInfo" aria-live="polite"></div>
    <div class="atlas-key"><span>Hunt glow · Resets 00:00 UTC</span><div>${Dr.map((a,l)=>`<b style="color:${Ur[l]}">◆ ${a}</b>`).join("")}</div></div>
    <small class="credit">Simplified game map · Survey of India via indian_admin_boundaries (CC0)</small>
  </section>`,En(n?"netLobby":"home",n?"Back to room":"Back to menu","close")),ot("modal").firstElementChild.classList.add("atlas");function o(a){const l=je[a],c=s[a];ot("visitInfo").innerHTML=`<h2>${a?l.name:"Old Street"}</h2><div class="place">${a?l.place:"Fictional court · Maharashtra"}</div>
      <div class="pin-actions">${n?Dt("netPick"+a,"Set court","check","gold"):Dt("playAt"+a,"Play","solo","gold")+Dt("visit"+a,"Look around","","light")}</div>
      <div class="pin-visitors">${c.all.map(h=>`<div>${Oe(h.prize)}
       <span><b>${ee[h.prize].name}</b><small style="color:${Ur[h.tier]}">${Dr[h.tier]} · ${h.name}</small>
       <small>${h.legs>1?"Stage "+Math.min(h.done+1,h.legs)+"/"+h.legs+" · ":""}${ro[Math.min(h.level,h.level-h.legs+1+h.done)]}</small></span>
       ${h.done>=h.legs?"<em>Won</em>":n?"":Dt("hunt"+h.i,"Hunt","","mint")}</div>`).join("")||'<div class="quiet">No visiting rival here today.</div>'}</div>`,Ai(),document.querySelectorAll(".chart path[data-region]").forEach(h=>h.classList.toggle("selected-state",h.getAttribute("data-region")===String(a)))}o(t);for(const a of document.querySelectorAll(".pin")){const l=Number(a.dataset.do.slice(3));a.onpointerenter=c=>{c.pointerType==="mouse"&&o(l)},a.onfocus=()=>o(l),a.onclick=()=>{document.querySelector(".pin[aria-pressed=true]")?.setAttribute("aria-pressed","false"),a.setAttribute("aria-pressed","true"),o(l)}}}class Ia{constructor(){I(this,"readyState",0);I(this,"handle","");I(this,"onopen");I(this,"onclose");I(this,"onmessage");I(this,"hasPoll",!1);I(this,"error","");queueMicrotask(()=>{this.readyState===0&&(this.readyState=1,this.onopen?.())})}send(t){this.post(t)}async post(t){if(this.readyState!==1)return;const e=!t;e&&(this.hasPoll=!0);try{const n=await fetch("/rooms/sync",{method:"POST",mode:"same-origin",credentials:"omit",cache:"no-store",headers:{"Content-Type":"application/json","X-Gaddha":String(fo),...this.handle?{"X-Room-Channel":this.handle}:{}},body:t,keepalive:!!t,signal:AbortSignal.timeout(e?15e3:8e3)});if(!n.ok){this.error=n.status===403?"Server rejected the connection. "+(await n.text()).slice(0,76):"Room server returned HTTP "+n.status,this.finish(n.status===410?4001:1006);return}const s=await n.json();if(this.readyState!==1)return;this.handle=s.handle;for(const r of s.messages??[]){if(this.readyState!==1)return;this.onmessage?.({data:r})}if(s.code){this.finish(s.code);return}e&&(this.hasPoll=!1),!this.hasPoll&&this.readyState===1&&this.post("")}catch{this.finish(1006)}}finish(t){this.readyState!==3&&(this.readyState=3,this.onclose?.({code:t}))}close(){this.readyState===1&&this.handle&&this.send('{"type":"disconnect"}'),this.finish(1e3)}}const u3=()=>/^https?:$/.test(location.protocol)&&!!document.querySelector(`meta[name="gaddha-rooms"][content="${fo}"]`),Jo="gaddha-seat-v"+fo,Cr=()=>/^#join=([A-HJ-NP-Z2-9]{8})$/.exec(location.hash)?.[1]??"",Fi=i=>i.replace(/[<>&"']/g,""),Cn=i=>{const t=document.getElementById("netStatus");t&&(t.textContent=i)},Sr=(i,t="home")=>{wn(i+(i.includes('id="netStatus"')?"":'<div id="netStatus" role="status"></div>'),t?En(t,"Close","close"):""),ot("modal").firstElementChild.classList.add("friends"),Ai()};function cf(){Cr()&&history.replaceState(null,"",location.pathname+location.search)}function hf(i,t){return Fi(i)+(t?" · You":"")}class d3{constructor(t,e,n){I(this,"enabled",u3());I(this,"progress");I(this,"onState");I(this,"onHome");I(this,"ws");I(this,"fallback",!1);I(this,"key");I(this,"s");I(this,"board");I(this,"me",-1);I(this,"pending",!1);I(this,"retry",0);I(this,"retryTimer",0);I(this,"connected",!1);I(this,"picking",!1);I(this,"confirming",!1);this.progress=t,this.onState=e,this.onHome=n}get mine(){return this.connected&&!this.pending&&!this.confirming&&this.board?.active===this.me&&this.board.phase==="aim"}init(){if(this.enabled){try{const t=JSON.parse(sessionStorage.getItem(Jo)||"null");if(t&&(!Cr()||Cr()===t.code)&&/^[A-Z2-9]{8}$/.test(t.code)&&typeof t.token=="string"){this.key=t,this.reconnect();return}}catch{}Cr()&&this.entry()}}entry(t=""){if(!this.enabled)return;const e=this.progress();Sr(Ve("Private rooms · 2–6 players","Play with friends")+`<label>Display name<input id="netName" placeholder="Your nickname" maxlength="16" autocomplete="off" spellcheck="false"></label>
      <div class="net-kit">${e.lineup.map(n=>Oe(n)).join("")}<span>${ee[e.lineup[0]].name}<small>Striker + two in the bank</small></span></div>
      ${Dt("netCreate","Create room","two","gold wide")}
      <div class="or">or join a friend</div>
      <div class="join"><input id="netCode" autocomplete="off" spellcheck="false" maxlength="10" aria-label="Invite code" placeholder="Invite code" value="${Cr()}">${Dt("netJoin","Join","next","mint")}</div>
      <div id="netStatus" role="status"></div>
      <small class="explain">One player per device or tab. No aim guide. All prizes stay in the match. Change your set in Collection.</small>`),Cn(t),ot("netName").onkeydown=n=>{n.key==="Enter"&&ot("netCode").focus()},ot("netCode").onkeydown=n=>{n.key==="Enter"&&this.action("netJoin")}}lobby(){const t=this.s;this.picking=!1;const e=this.me===t.host,n=t.seats[this.me].ready,s=t.seats.length>=2&&t.seats.every(o=>o.ready&&o.online),r=e?"Changing court resets readiness.":"Your host picks the court and starts.";Sr(`<div class="eyebrow">Invite code · ${t.seats.length}/6 players</div><h2 class="code">${t.code}</h2>
      <div class="row clipboard">${Dt("netCode","Copy code","","light")}${Dt("netLink","Copy link","","light")}</div>
      <div class="net-court"><span class="mini">${Qr(t.arena)}</span><b>${je[t.arena].name}</b>${e?Dt("netAtlas","Map","aim","light"):""}</div>
      <div class="seats">${this.rows()}</div>
      <div class="row startrow">${Dt("netReady",n?"Ready ✓":"Ready up","",n?"cream":"mint")}${e?`<button class="gold" data-do="netStart" ${s?"":"disabled"}>Start match</button>`:""}</div>
      <div id="netStatus" role="status"></div>
      <small class="explain"><span title="${this.ws instanceof Ia?"HTTP polling":"WebSocket"}">Connected</span> · ${r} Lobby closes in ${Math.ceil(t.remaining/6e4)} min. Rejoin within 45 seconds of disconnecting.</small>
      ${Dt("netLeave","Leave room","","light exit-room")}`,""),s||Cn(t.seats.length<2?"Share the code to invite a friend.":"Waiting for everyone to be ready.")}rows(){const t=this.s,e=this.board;return t.seats.map((n,s)=>{const r=e?e.gone[s]?"Out":e.phase==="end"&&e.winner===s?"Winner":n.online?"In play":"Offline":n.online?n.ready?"Ready":"Waiting":"Offline";return`<div style="--team:${Ql[s]}"><strong>${s+1}</strong>${Oe(n.set[0])}<span>${hf(n.name,s===this.me)}<small>${t.host===s?"Host · ":""}${e?e.secured[s].length+" won":ee[n.set[0]].name}</small></span><i>${(e?e.gone[s]?[]:e.bank[s]:n.set.slice(1)).map(o=>Oe(o)).join("")}</i><b>${r}</b></div>`}).join("")}send(t){return this.ws?.readyState!==1?!1:(this.ws.send(JSON.stringify(t)),!0)}move(t){if(!this.mine)return;const e=this.board;this.pending=this.send({type:t?"shot":"bitta",version:e.version,turn:e.turn,shot:t,focus:e.focus})}reconnect(){if(this.key){if(this.connected=!1,this.pending=!1,this.confirming=this.picking=!1,Sr(Ve("Friends","Reconnecting…")+"<p>The match clock continues. Your seat is held for 45 seconds.</p>"+Dt("netLeave","Leave room","","light wide"),""),++this.retry>24){this.clear(),this.onHome(),this.entry("Could not reconnect. Check your network and try again.");return}this.connect({type:"resume",code:this.key.code,token:this.key.token})}}connect(t){if(!this.enabled)return;let e=!1;const n=this.ws=this.fallback?new Ia:new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/rooms"),s=setTimeout(()=>{n===this.ws&&!this.connected&&n.close()},8500);n.onopen=()=>{n===this.ws&&(e=this.send({...t,protocol:fo}))},n.onclose=r=>{if(clearTimeout(s),n===this.ws){if(this.ws=void 0,this.connected=!1,!this.fallback&&!e&&r.code===1006){this.fallback=!0,this.connect(t);return}if(r.code===4001){this.clear(),this.onHome(),this.entry("Room expired. Create a new one.");return}this.key?this.retryTimer=window.setTimeout(()=>this.reconnect(),Math.min(2300,360+this.retry*310)):Cn(n instanceof Ia&&n.error||"Room server unavailable. Please retry.")}},n.onmessage=r=>{if(n!==this.ws)return;const o=JSON.parse(r.data);if(o.type==="error"){if(this.pending=!1,o.message==="Seat still connected."){n.close();return}this.connected?this.board?ot("goal").textContent=o.message:Cn(o.message):this.key?(this.clear(),this.onHome(),this.entry(o.message)):(this.ws=void 0,n.close(),Cn(o.message));return}if(o.type==="seat"){this.connected=!0,clearTimeout(s),this.key={code:o.code,name:o.name,token:o.token};try{sessionStorage.setItem(Jo,JSON.stringify(this.key))}catch{}cf();return}if(o.type!=="state"||!this.key||o.code!==this.key.code||o.seq<=(this.s?.seq??0))return;const a=o,l=this.s,c=!l||l.game?.version!==a.game?.version||l.game?.phase!==a.game?.phase||l.game?.huntOpen!==a.game?.huntOpen||this.retry>0,h=this.retry>0;if(this.retry=0,this.s=a,this.me=a.seats.findIndex(f=>f.name===this.key.name),a.game){this.picking=!1,c&&(this.pending=!1);const f=this.board??(this.board=new kn(a.seats,a.arena)),u=f.focus;f.sync(structuredClone(a.game)),!c&&this.me===f.active&&f.hunting&&f.world.balls[u]?.live&&(f.focus=u),f.phase==="end"&&(this.confirming=!1);const m=a.seats.some((v,g)=>v.online!==l?.seats[g]?.online);this.onState(f,a,c),f.phase!=="end"&&!this.confirming&&(c||m)&&this.hud(),f.phase==="end"&&(ot("hud").hidden=!0),h&&f.phase==="aim"&&(ot("goal").textContent="Reconnected · "+ot("goal").textContent)}else(!this.picking||a.host!==this.me)&&(this.lobby(),h&&Cn("Reconnected · Ready when you are."))}}hud(){const t=this.s,e=this.board,n=e.phase==="aim";ot("menu").hidden=!0,ot("modal").hidden=!0,ot("hud").inert=!1,ot("hud").hidden=e.phase==="end",ot("score").className="online",ot("pause").innerHTML=En("netOptions","Room details","two"),ot("transfer").replaceChildren();const s=e.active===this.me?"You":Fi(e.name());ot("score").innerHTML=`<div class="net-roster">${t.seats.map((o,a)=>{const l=hf(o.name,a===this.me),c=this.mine&&e.hunting&&a!==e.active&&!e.gone[a],h=l+" · "+(e.gone[a]?"Out":e.bank[a].length+" banked · "+e.secured[a].length+" won");return`<button style="--team:${Ql[a]}" data-do="netFocus${a}" class="${a===e.active?"playing":""} ${e.gone[a]?"out":""}" ${c?"":"disabled"} aria-pressed="${e.hunting&&a===e.focus}" aria-label="${c?"Face ":""}${h}" title="${h}">
        ${Oe(o.set[0],80)}<span class="pname">${a+1} ${this.me===a?"You":Fi(o.name)}</span><small>${e.gone[a]?"Out":o.online?`<i></i><i></i><em>${e.secured[a].length}</em>`:"Away"}</small></button>`}).join("")}</div><div id="clock">${n?Math.ceil(e.time):"•"}</div>`,t.seats.forEach((o,a)=>document.querySelectorAll(".net-roster button:nth-child("+(a+1)+") i").forEach((l,c)=>l.classList.toggle("full",e.bank[a].length>c)));const r=e.resetting?"Pit return":e.opening?"Toss "+(e.toss+1)+"/"+(e.toss+e.remaining().filter(o=>!e.threw[o]).length):e.qualifying?"Qualifying · Sink first":e.bonus?"Bonus":"Hunt";ot("goal").hidden=!n,ot("goal").textContent=s+" · "+r+(e.hunting?" · Facing "+Fi(e.name(e.focus)):"")+(t.seats[e.active].online?"":" · Offline"),ot("aim").hidden=!this.mine,ot("loft").hidden=!e.tossing,ot("bitta").hidden=!e.bitta,ot("tip").hidden=!1,ot("tip").textContent=e.resetting?"Free return · Auto-toss at zero":e.opening?"Aim for the pit · No guide":e.qualifying?"Sink your own striker · No captures yet":e.bitta?"Bitta available · Or flick":t.seats.length>2?"Tap a rival above to face them":"Hit to claim · No guide",ot("message").hidden=e.phase!=="report",e.phase==="report"&&(ot("message").innerHTML="<b>"+Fi(e.result)+"</b><span>"+Fi(e.detail)+"</span>"),Ai()}results(t){Sr(Ve("Friends · Match only",Fi(this.board.result))+`<p>${Fi(this.board.detail)}. Your collection is safe.</p><div class="seats">${this.rows()}</div>
       <div class="row startrow">${t?Dt("watch","Replay","replay"):""}${Dt("netLeave","Main menu","","gold")}</div>`,"")}options(){this.confirming=!0,Sr(Ve("Clock still running","Room "+this.s.code)+`<div class="seats">${this.rows()}</div>
      <p>Toss once each. Deepest pot hunts first. Exact ties go to the last tied thrower. If all miss, closest tries first, then play goes clockwise. No captures until someone sinks their own striker. They hunt first and everyone can hunt from then on.</p><p>In Hunt, tap a rival to face them. A direct hit takes one bank marble and earns a bonus. Hit an empty bank to eliminate.</p>
      <small class="explain">Play continues clockwise. Reconnect in 45 seconds or forfeit. Leaving now forfeits immediately.</small>
      <div class="row startrow">${Dt("netResume","Resume","","gold")}${Dt("netLeave","Forfeit","","light")}</div>`,"netResume")}clear(){clearTimeout(this.retryTimer),this.connected&&(this.send({type:"leave"}),this.ws instanceof Ia&&(this.ws.handle=""));const t=this.ws;this.ws=void 0,t?.close(),this.s=void 0,this.board=void 0,this.key=void 0,this.pending=this.picking=this.confirming=this.connected=!1,this.retry=0,this.me=-1;try{sessionStorage.removeItem(Jo)}catch{}cf(),ot("score").className="",ot("pause").innerHTML=En("pause","Pause game","pause")}action(t){if(!this.enabled)return;if(t==="friends"){this.entry();return}if(t==="netLeave"){this.clear(),this.onHome();return}if(t==="netCreate"||t==="netJoin"){if(this.ws)return;const n=ot("netName").value.trim(),s=ot("netCode").value.toUpperCase().replace(/[ -]/g,"");if(!n)return Cn("Enter a nickname first.");if(t==="netJoin"&&!/^[A-HJ-NP-Z2-9]{8}$/.test(s))return Cn("Enter the 8-character invite code.");const r=this.progress();Cn("Connecting…"),this.connect({type:t==="netCreate"?"create":"join",name:n,code:s,arena:r.arena,set:r.lineup});return}const e=this.s;if(e){if(t==="netOptions"&&this.options(),t==="netResume"&&(this.confirming=!1,this.hud()),t==="netCode"||t==="netLink"){const n=t==="netCode"?e.code:location.origin+"/#join="+e.code;navigator.clipboard?.writeText?navigator.clipboard.writeText(n).then(()=>Cn("Copied!"),()=>Cn(n)):Cn(n)}t==="netReady"&&this.send({type:"ready",ready:!e.seats[this.me].ready,arena:e.arena}),t==="netStart"&&this.send({type:"start"}),t==="netAtlas"&&(this.picking=!0,Dc(this.progress(),e.arena,Se(),!0)),t==="netLobby"&&this.lobby(),t.startsWith("netPick")&&(this.picking=!1,this.send({type:"arena",arena:Number(t.at(-1))})),t.startsWith("netFocus")&&this.mine&&this.board?.hunting&&(this.board.focus=Number(t.at(-1)),this.hud())}}}class p3{constructor(){I(this,"supported",typeof navigator<"u"&&typeof navigator.vibrate=="function");I(this,"enabled",!1);I(this,"last",-1/0);try{this.enabled=this.supported&&localStorage.getItem("gotya-haptics")==="on"}catch{}}toggle(){if(this.supported){this.enabled=!this.enabled;try{localStorage.setItem("gotya-haptics",this.enabled?"on":"off")}catch{}this.enabled&&this.pulse(9)}}pulse(t){if(!this.enabled||!this.supported||document.hidden)return;const e=performance.now();if(!(e-this.last<130)){this.last=e;try{navigator.vibrate(t)}catch{}}}}class Lu{constructor(t,e,n,s,r){I(this,"start",-1);I(this,"finish",-1);I(this,"inside",[]);I(this,"skipping",[]);I(this,"game");I(this,"seat");I(this,"sound");I(this,"touch");this.game=t,this.seat=e,this.sound=n,this.touch=s;const o=t.world.arena??0,a=()=>t.mode==="local"||t.active===this.seat;t.onContact=({s:l})=>{this.start!==t.turn&&(this.start=t.turn,this.inside=t.world.balls.map((c,h)=>h!==t.active&&Dn(c)),this.skipping.length=0,n.play("flick",.19+.54*l.power,.91+.24*l.power),r.kick(l.power,t.current),a()&&l.power>.22&&s.pulse(Math.round(4+6*l.power)))},t.onRoll=(l,c)=>{if(r.tracks.sample(l,c),o===5)for(let h=0;h<l.length;h++){const f=l[h],u=f.live&&!f.out&&f.vy>.12&&f.vy<=.91&&!!sc(f.x,f.z);u&&!this.skipping[h]&&n.play("pebble",.12+.29*f.vy,1+f.vy*.22),this.skipping[h]=u}},t.onSound=l=>{n.impact(l,o),l.force>.28&&r.burst(l),a()&&l.pair?.includes(t.striker)&&l.force>1.4&&s.pulse(Math.round(6+6*Ot(l.force/7)))}}settled(){const t=this.game;if(t.phase!=="end"&&t.phase!=="report"||this.finish===t.turn||this.start!==t.turn)return!1;this.finish=t.turn;const e=t.world.balls.some((r,o)=>!this.inside[o]&&Dn(r)),n=t.phase==="end"&&(t.mode==="local"||t.winner===this.seat),s=t.mode==="local"||t.active===this.seat;return e&&this.sound.play("sink",.68),t.claim&&this.sound.play("claim",.52,1,e?.115:0),n&&this.sound.play("win",.72,1,t.claim||e?.22:0),n?this.touch.pulse(22):s&&(t.claim||e)&&this.touch.pulse(t.claim?16:12),n}}function m3(i,t,e){const n=t===1||t===2,s=1024,r=document.createElement("canvas");r.width=r.height=s;const o=r.getContext("2d");if(typeof o.createImageData!="function")return;const a=o.createImageData(s,s);if(!a?.data)return;const l=new Float32Array(s*s),c=a.data,h=parseInt($i[t].albedo.slice(1),16),f=h>>16,u=h&255,m=h>>8&255;for(const d of[4,9,19,43,98,225,479]){const _=Float32Array.from({length:(d+1)**2},()=>e()-.5),x=s/d,M=Math.pow(x,.45);for(let y=0;y<s;y++){const w=y/x,A=Math.floor(w),L=w-A,S=L*L*(3-2*L);for(let E=0;E<s;E++){const D=E/x,V=Math.floor(D),q=D-V,J=q*q*(3-2*q),tt=V+A*(d+1);l[y*s+E]+=((_[tt]*(1-J)+_[tt+1]*J)*(1-S)+(_[tt+d+1]*(1-J)+_[tt+d+2]*J)*S)*M}}}for(let d=0;d<s;d++)for(let _=0;_<s;_++){const x=d*s+_,M=x*4,y=(_+.5)/s*30-15,w=(d+.5)/s*30-15,A=l[x],L=l[x-1]+l[x-s]-l[x+1]-l[x+s]||0,S=(e()-.5)*(t===1?10:15);let E=A*(n?1.16:2.38)+L*(n?3.8:5.9)+S+cs(t,y,w)*84,D=0;if(n){D=t===1?xs(y,w):0;const q=t===1?w*20+y*4.1+1.55*Math.sin(y*2.1+w*1.4):w*24+y*6+2.94*Math.sin(y*1.22-w*.59),J=q+A*.13+.52*Math.sin(.41*q),tt=(.61+.38*Math.sin(y*1.3+w*.95+A*.24))*(1-D);if(E+=(Math.sin(J)+.43*Math.sin(2*J-.4))*tt*(t===1?9:17),t===1){const F=w-sl(y);E+=Math.cos(F*13+A*.24)*Math.max(0,1-Math.abs(F)*1.7)*6,E-=D*56}}t===3&&(E-=sr(y,w)*33),t===4&&(E+=Math.cos(y*8-w*3+A*.57)*2);const V=1-Math.min(t===1?.15:.27,Math.max(0,(Math.hypot(y,w)-7.3)*.032));c[M]=(f+E*(t===3?1.28:1)-D*9)*V,c[M+1]=(m+E)*V,c[M+2]=(u+E*(t===3?.78:.94)+D*7)*V,c[M+3]=255}o.putImageData(a,0,0),i.drawImage(r,-15,-15,30,30);const v=(d,_,x,M,y,w)=>{i.beginPath(),i.ellipse(d,_,x,M,y,0,Math.PI*2),i.fillStyle=w,i.fill()},g=(d,_,x,M,y,w)=>{v(d+x*.23,_+x*.28,x*1.19,x*.84,M,"#26161f51"),v(d,_,x,x*.79,M,y),v(d-x*.14,_-x*.21,x*.91,x*.61,M,w),v(d-x*.29,_-x*.4,x*.46,x*.19,M,"#fff8e760")},p=[1,.45,.63,.94,.65,1.55][t];for(let d=0;d<(t===5?710:430);d++){const _=(e()-.5)*24.6,x=(e()-.5)*24.6;if(!(Pn(_,x)<1.76))for(let M=0;M<3+d%6;M++){const y=_+(e()-.5)*.79,w=x+(e()-.5)*.49,A=(.009+Math.pow(e(),3)*.056)*p*(Pn(y,w)<5?.69:1.27),L=[["#433934","#686059","#9c9184"],["#85796a","#fff9f2","#ac9a89"],["#895031","#e2aa6f","#af7746"],["#622e20","#b85834","#df8c51"],["#604835","#978061","#d4b77d"],["#3f4245","#8d8b88","#c3b7a2"]][t];g(y,w,A,e()*3,L[0],L[1+(M&1)])}}if(i.save(),i.lineCap="round",t===0)for(let d=0;d<70;d++){let _=e()*23-11.5,x=e()*23-11.5,M=e()*6.28;if(!(Pn(_,x)<2.3)){i.beginPath(),i.moveTo(_,x);for(let y=0;y<9;y++)M+=e()*1.6-.8,_+=Math.cos(M)*.18,x+=Math.sin(M)*.18,i.lineTo(_,x),y%4===1&&(i.lineTo(_+Math.cos(M+1)*.22,x+Math.sin(M+1)*.22),i.moveTo(_,x));i.strokeStyle="#f2d9bc43",i.lineWidth=.032,i.stroke(),i.translate(.012,.021),i.strokeStyle="#362e2c88",i.lineWidth=.019,i.stroke(),i.translate(-.012,-.021)}}if(t===1){for(let d=0;d<196;d++){const _=e()*23-11.5,x=sl(_)+(e()-.5)*.44;v(_,x,.025+.083*e(),.011+.008*e(),.2*Math.cos(_),"#fcfaf57a")}for(let d=0;d<86;d++){const _=e()*23-11.5,x=e()*23-11.5;if(!(Pn(_,x)<2.3)){i.save(),i.translate(_,x),i.rotate(6*e()),i.beginPath(),i.moveTo(0,.043),i.arc(0,.043,.086,3.82,5.52),i.closePath(),i.fillStyle="#fff9e8cf",i.fill(),i.strokeStyle="#99857a88",i.lineWidth=.009,i.stroke();for(const M of[-1,0,1])i.beginPath(),i.moveTo(0,.04),i.lineTo(.031*M,-.032),i.stroke();i.restore()}}}if(t===2)for(let d=0;d<406;d++){const _=e()*25-12.5,x=e()*25-12.5;if(!(Pn(_,x)<2.2)){i.save(),i.translate(_,x),i.rotate(-.33+.1*e());for(let M=0;M<3;M++)i.beginPath(),i.moveTo(-.54,0),i.quadraticCurveTo(-.07,.13,.56,-.03),i.strokeStyle="#80472331",i.lineWidth=.017,i.stroke(),i.translate(0,-.027),i.strokeStyle="#fff0b866",i.lineWidth=.014,i.stroke(),i.translate(.01,.188);i.restore()}}if(t===4)for(let d=0;d<266;d++){const _=e()*24-12,x=e()*24-12;if(!(Pn(_,x)<2.15)){i.save(),i.translate(_,x),i.rotate(e()*6.28);for(let M=0;M<1+d%3;M++){const y=.09+.36*e();i.fillStyle="#7955297b",i.fillRect(.017,.012,y,.032),i.fillStyle=M?"#efcc83":"#d6a452",i.fillRect(0,0,y,.024),i.fillStyle="#fff5bb",i.fillRect(.008,0,y*.53,.01),i.translate(.07,.055),i.rotate(e()-.5)}i.restore()}}if(t===5)for(const[d,_,x]of rl){const M=(d+_)*.74;v(d+.04,_+.05,x*1.27,x*1.14,M,"#47393156"),v(d,_,x*1.02,x*.98,M,"#544d48");const y=i.createLinearGradient(d-x*.62,_-x*.75,d+x*.5,_+x*.8);y.addColorStop(0,"#cec7b6"),y.addColorStop(.17,"#aaa79f"),y.addColorStop(.66,"#7b7976"),y.addColorStop(1,"#555658"),i.beginPath(),i.ellipse(d-.012,_-.025,x*.973,x*.905,M,0,Math.PI*2),i.fillStyle=y,i.fill();for(let w=0;w<24;w++){const A=e()*6.28,L=x*Math.sqrt(e())*.82;v(d+L*Math.cos(A),_+L*Math.sin(A),e()*.025,.009,M,w%2?"#362e2938":"#f7f5eb66")}i.beginPath(),i.arc(d,_,x*.79,3.53,4.56),i.lineWidth=.017,i.strokeStyle="#f6eac587",i.stroke(),g(d-x,_+x*.72,.067,M,"#62594d","#9b8a79")}i.restore()}const{sin:Wn,cos:dn,PI:Ja}=Math,ds=Ja*2,Qa=["#ba7042","#9b5437","#c58052","#ad6333","#975434","#bf7e52"],ff=[["#2e9d95","#ea6847","#f8c042"],["#f16a46","#1995aa","#fff3bf"],["#a32f53","#139598","#ffb32c"],["#0c8480","#ea6439","#fff3c7"],["#153e63","#c8375e","#f5af31"],["#cb4434","#285878","#f1c050"]],Mn="#222636",Er="#332332",Nr="#fff2c7";class g3{constructor(t){I(this,"batch");this.batch=t}block(t,e,n,s,r,o,a){const l=t-s/2,c=t+s/2,h=e-r/2,f=e+r/2,u=n+o/2,m=n-o/2,v=this.batch;v.quad([l,h,u],[c,h,u],[c,f,u],[l,f,u],a),v.quad([l,f,m],[c,f,m],[c,h,m],[l,h,m],a,.76),v.quad([l,f,u],[l,f,m],[c,f,m],[c,f,u],a,1.24),v.quad([l,h,u],[c,h,u],[c,h,m],[l,h,m],a,.59),v.quad([l,h,u],[l,h,m],[l,f,m],[l,f,u],a,.78),v.quad([c,h,u],[c,f,u],[c,f,m],[c,h,m],a,.84)}taper(t,e,n,s,r,o,a,l,c=7){const h=(f,u)=>{const m=f*ds/c,v=u?a:1;return[t+s*dn(m)*v,e+(u?r:0),n+o*Wn(m)*v]};for(let f=0;f<c;f++){const u=h(f,!1),m=h(f+1,!1),v=h(f,!0),g=h(f+1,!0);this.batch.quad(u,m,g,v,l,.87-.25*dn(ds*(f+.5)/c)),this.batch.triangle(v,g,[t,e+r,n],l,1.2)}}egg(t,e,n,s,r,o,a){this.taper(t,e-r,n,s*.47,r,o*.47,2.11,a,8),this.taper(t,e,n,s,r,o,.49,a,8)}shadow(t,e,n){for(let s=0;s<14;s++){const r=o=>[.09+t*dn(o*ds/14),.008,e*Wn(o*ds/14)];this.batch.triangle(r(s),r(s+1),[.09,.008,0],n)}}}class Iu extends g3{constructor(){super(...arguments);I(this,"joints",[]);I(this,"rootX",0);I(this,"rootY",0);I(this,"rootZ",0);I(this,"scale",1);I(this,"heading",0)}part(e){const n=this.batch.start;e();const s={first:n,last:this.batch.start,x:0,y:0,z:0,a:0};return this.joints.push(s),s}pose(e,n){const s=dn(this.heading),r=Wn(this.heading),o=this.scale;for(let a=0;a<this.joints.length;a++){const l=this.joints[a],c=dn(l.a),h=Wn(l.a);for(let f=l.first;f<l.last;f+=3){const u=(e[f]*c-e[f+1]*h+l.x)*o,m=(e[f+2]+l.z)*o;n[f]=this.rootX+s*u-r*m,n[f+1]=this.rootY+(e[f+1]*c+e[f]*h+l.y)*o,n[f+2]=this.rootZ+r*u+s*m}}}head(e,n,s,r,o){const a=this.batch.id,l=Qa[(a+r)%Qa.length];this.taper(e,n-.18,s,.078,.135,.082,.89,l),this.egg(e,n,s,.159,.172,.149,l),this.egg(e-.041,n+.099,s,.17,.116,.164,Er),this.egg(e+.151,n-.018,s,.044,.034,.042,l);for(const c of[-1,1])this.egg(e-.025,n-.012,s+c*.146,.041,.045,.033,l),this.block(e+.108,n+.028,s+c*.111,.022,.027,.024,Er);r?(this.egg(e-.157,n+.083,s,.092,.097,.081,Er),this.taper(e-.154,n-.266,s,.048,.306,.052,1.65,Er),this.taper(e-.155,n-.184,s,.068,.047,.068,1,o)):a===1?(this.taper(e,n+.12,s,.266,.027,.248,.99,"#f7d287",10),this.taper(e,n+.14,s,.168,.103,.167,.83,"#f2b453"),this.taper(e,n+.141,s,.174,.038,.175,1,"#c3402e")):a===4||a===2?(this.egg(e-.019,n+.156,s,.204,.137,.185,o),this.taper(e-.008,n+.112,s,.205,.044,.188,.96,a===2?"#e54927":"#ff9223"),this.egg(e-.02,n-.115,s,.142,.114,.141,Er)):a===5&&(this.taper(e,n+.095,s,.182,.153,.181,1.04,"#583334"),this.taper(e,n+.135,s,.191,.083,.191,1,o),this.taper(e,n+.179,s,.196,.019,.194,1,"#126d66"))}}function Hn(i,t,e,n,s,r=0){const o=i.start,a=i.id,l=new Iu(i),c=ff[a][r],h=ff[a][2],f=a===3?Nr:a===2?"#efb42f":a===5?"#2e354f":a===4?"#ffe6a4":"#244769",u=Qa[(a+r)%Qa.length];l.scale=(r?.902:.976)*(a===0?.95:1),l.rootY=.038,l.rootZ=n,l.part(()=>l.shadow(.355,.216,a===1?"#bc8552":a===5?"#5e5a59":"#7f4634"));const m=l.part(()=>{if(l.taper(0,-.061,0,.152,.53,.182,1.02,c,8),l.taper(.009,.45,0,.157,.088,.21,.54,c,8),l.head(.025,.703,0,r,h),(r||a===2||a===3||a===4)&&(l.taper(-.015,-.246,0,.213,.353,.203,.67,a===3&&!r?Nr:c,8),l.taper(-.015,-.235,0,.215,.036,.204,.972,h,8)),(r||a===5||a===2)&&(l.taper(.017,.46,0,.16,.083,.18,.91,h,8),l.block(-.152,.289,.079,.066,.461,.13,h)),a===1||a===5)for(const _ of[.11,.238,.366])l.taper(0,_,0,.16,.037,.193,1,h,8);a===5&&l.block(-.197,.225,0,.172,.399,.348,r?"#bd6337":"#22435f")}),v=[-1,1].map(_=>{const x=l.part(()=>l.taper(0,-.373,0,.073,.401,.071,1.32,f)),M=l.part(()=>{l.taper(0,-.353,0,.055,.385,.058,1.24,a===1?u:f),a===1&&l.taper(0,-.046,0,.086,.122,.083,1,f)}),y=l.part(()=>l.taper(.036,-.076,0,.128,.094,.067,.83,Mn)),w=l.part(()=>l.taper(0,-.28,0,.064,.307,.075,1.16,c)),A=l.part(()=>{l.taper(0,-.252,0,.045,.266,.046,1.23,a===5?c:u),l.egg(.009,-.26,0,.057,.078,.053,u)});return x.z=M.z=y.z=.091*_,w.z=A.z=.225*_,{s:_,thigh:x,calf:M,foot:y,upper:w,hand:A}}),g=(t+e)*.5,p=(e-t)*.5,d=Math.round((e-t)/.55);i.bind("walker",o,(_,x,M)=>{const y=s+ds*_/(d*1.28),w=d*y+(r?.68:0),A=.756-.024*dn(2*w);l.rootX=g+p*(2/Ja)*Math.asin(.994*Wn(y)),l.heading=Math.atan2(.102*Wn(y),dn(y)),m.y=A,m.a=-.037+.019*dn(2*w);for(const{s:L,thigh:S,calf:E,foot:D,upper:V,hand:q}of v){const J=Wn(w)*L,tt=dn(w)*L,X=p/(d*l.scale)*(J>=0?Math.asin(tt)*2/Ja:tt),G=.077+.143*Math.max(0,-J),b=Math.atan2(X,A-G),R=Math.acos(Math.min(1,Math.hypot(X,A-G)/.724));S.y=A,S.a=b+R,E.x=.362*Wn(S.a),E.y=A-.362*dn(S.a),E.a=b-R,D.x=X,D.y=G,D.a=-.15*Math.max(0,-J),V.x=.019,V.y=A+.429,V.a=-tt*.39-.089,q.x=V.x+.263*Wn(V.a),q.y=V.y-.263*dn(V.a),q.a=V.a+.37}l.pose(x,M)})}function v3(i){const t=new Iu(i),e=i.id,n=e===4,s=e===5,r=n?"#da3c28":s?"#f2e1bd":"#249b9a",o=s?"#3b6683":"#f9ce66",a=i.start,l=-8.815,c=.053;t.part(()=>t.shadow(1.52,.506,s?"#514f50":n?"#7a4a32":"#65433e"));const h=t.part(()=>{if(t.block(0,.356,0,2.26,.175,.725,Mn),n){t.block(.58,.662,0,1.16,.545,.768,r),t.block(.57,.941,0,1.21,.075,.77,"#fa6231"),t.block(1.183,.701,0,.052,.37,.65,Mn),t.block(.887,1.22,-.194,.098,.707,.1,Mn),t.block(.927,1.591,-.194,.181,.079,.101,"#6c4635"),t.block(-.67,.655,0,.34,.352,.4,Mn),t.block(-.684,.981,0,.114,.476,.389,"#643222");for(const v of[-1,1])t.block(-.723,1.036,v*.386,1.088,.094,.297,r),t.block(.594,.82,v*.39,1,.08,.039,Nr),t.block(-.944,1.381,v*.347,.06,1.024,.069,Mn),t.block(.039,1.357,v*.344,.044,.991,.044,Mn),t.block(.394,.623,v*.392,.49,.129,.043,"#89271f");t.block(-.474,1.911,0,1.425,.112,1.01,"#ffdc85"),t.taper(-.431,.794,0,.146,.426,.17,1.15,"#168888"),t.head(-.399,1.4,0,0,"#ffb221"),t.block(-.223,1.103,0,.389,.116,.405,"#148276"),t.block(-.015,1.114,0,.072,.198,.414,Mn)}else{t.block(0,.567,0,2.56,.451,.923,r),t.block(.991,.783,0,.592,.112,.905,r),t.block(-.224,.99,0,s?1.932:1.752,.545,.817,"#23445a"),t.block(-.216,1.296,0,s?2.038:1.868,.114,.944,s?o:"#fff0bc");for(const v of[-1,1]){const g=v*.429;t.block(-.187,.736,v*.471,2.117,.077,.035,o);for(const p of[s?-1.13:-1.05,-.635,.035,s?.69:.61])t.block(p,1.031,g,.074,.514,.061,r);t.block(.313,1.123,g,.469,.055,.018,"#588995"),t.block(-.239,1.123,g,.45,.055,.018,"#588995"),t.block(.077,.644,v*.481,.165,.041,.03,Nr),t.block(-1.247,.583,v*.446,.108,.17,.068,"#ef352d")}if(s){t.block(-.266,1.398,0,1.58,.078,.782,Mn),t.block(-.428,1.556,0,.974,.245,.66,"#b25a35");for(const v of[-.731,-.135])t.block(v,1.566,0,.068,.249,.678,Nr);t.block(-1.331,.772,0,.156,.498,.48,Mn)}}for(const v of[-1,1])t.block(n?1.22:1.292,.68,v*.301,.076,.133,.158,"#fff5a4"),t.block(n?1.19:1.281,.386,0,.143,.119,.945,n?Mn:"#bfcac9")}),f=[-1,1].map(v=>{const g=n?v<0?.479:.314:.274,p=t.part(()=>{for(const d of[-1,1]){const _=(x,M,y)=>[M*dn(x*ds/14),M*Wn(x*ds/14),y*d];for(let x=0;x<14;x++)i.quad(_(x,g,.276),_(x+1,g,.276),_(x+1,g,.516),_(x,g,.516),Mn,.85),i.quad(_(x,g,.516),_(x+1,g,.516),_(x+1,g*.52,.523),_(x,g*.52,.523),Mn,x%2?.8:1.24),i.triangle(_(x,g*.52,.523),_(x+1,g*.52,.523),_(0,0,.54),n?"#ffb522":"#f3dfbf",x%4===0?.52:1)}});return p.x=v*(n?.744:.842),p.y=g,{w:p,rad:g}});t.rootZ=l,t.rootY=c;const u=s?-1:1;t.heading=u<0?Ja:0;const m=n?2.14:s?2.65:3.22;i.bind("vehicle",a,(v,g,p)=>{const d=v*m+(n?9:s?8.25:9.42),_=d%32-12.8;t.rootX=u*Math.min(_,13.4),t.rootY=c-Math.min(3,Math.max(0,Math.abs(t.rootX)-10.31)*2.2),h.y=.014*Wn(d*4.9)+.007*dn(d*8.18),h.a=.009*dn(d*5.13);for(const{w:x,rad:M}of f)x.a=-d/M;t.pose(g,p)})}function _3(i){const t=i.id;if(t===0&&(Hn(i,-5.87,2.1,-9.66,.83),Hn(i,-6.87,1.1,-9.68,.83,1)),t===1&&(Hn(i,-6.05,6.84,-8.58,-.52),Hn(i,-6.95,5.94,-8.59,-.52,1)),t===2){for(const[e,n,s]of[[-6.01,4.28,-11.28],[-1.88,3.86,-10.96],[1.88,3.86,-10.96],[6.01,4.28,-11.28]])i.banner(e,n,s,e<0?"#cb1e51":"#018798");Hn(i,-6.76,6.35,-8.651,.22,1),Hn(i,-7.6,5.51,-8.654,.22)}t===3&&(Hn(i,-6.1,6.5,-8.575,.74,1),Hn(i,-7,5.6,-8.56,.74)),t===4&&Hn(i,-6.1,.51,-9.81,-.15,1),t===5&&(Hn(i,-6.4,6.87,-9.673,.29),Hn(i,-7.23,6.04,-9.661,.29,1)),(t===0||t===4||t===5)&&v3(i)}const{sin:He,cos:ss,min:Qo,max:uf}=Math,wr=(i,t)=>He(1.37*i-t)+.33*He(2.53*i-.62*t)+.18*ss(.67*i+t);class x3{constructor(t){I(this,"id");I(this,"points",[]);I(this,"colors",[]);I(this,"spans",[]);I(this,"recipes",[]);I(this,"local");I(this,"actorsAt",0);I(this,"version",0);I(this,"clock",0);I(this,"enabled",!0);I(this,"sampleTime",-1);I(this,"rest");I(this,"positions");I(this,"mesh");I(this,"palette",new Map);this.id=t}get start(){return this.points.length}bind(t,e,n){e!==this.start&&(this.spans.push({effect:t,first:e,last:this.start}),this.recipes.push(n))}triangle(t,e,n,s,r=1){let o=this.palette.get(s);o||(o=new Kt(s),this.palette.set(s,o)),this.points.push(...t,...e,...n);for(let a=0;a<3;a++)this.colors.push(o.r*r,o.g*r,o.b*r)}quad(t,e,n,s,r,o=1){this.triangle(t,e,n,r,o),this.triangle(t,n,s,r,o)}take(t,e,n,s,r=0,o=0,a=0,l=0){const c=this.start;for(let h=s;h<e.length;h++)this.points.push(e[h]),this.colors.push(n[h]);if(e.length=n.length=s,t==="wave"||t==="foam"){const h=t==="foam";this.bind(t,c,(f,u,m,v,g)=>{for(let p=v;p<g;p+=3){const d=u[p],_=u[p+2],x=Qo(1,uf(0,(_+20)*.127)),M=He(1.56*f-_*1.72+d*.38)+.35*He(.84*f-d*.87-_*.71);m[p+1]=u[p+1]+x*(.032+.05*M),m[p+2]=_+x*(.22*He(f*1.56+d*.38)+.12*M+(h?.37*He(1.27*f-_*1.04+d*.5):0)),m[p]=d+x*(h?.253:.085)*He(.71*f+d*.48)}})}else if(t==="ripple")this.bind(t,c,(h,f,u,m,v)=>{for(let g=m;g<v;g+=18){const p=f[g]*1.88+f[g+2]*.81,d=.34*He(1.17*h+p),_=.17*ss(1.74*h+p),x=.77+.36*He(2.04*h+p);for(let M=g;M<g+18;M+=3)u[M]=f[g]+d+x*(f[M]-f[g]),u[M+2]=f[M+2]+_,u[M+1]=f[M+1]+(this.id===1?.049:.015)}});else if(t==="boat")this.bind(t,c,(h,f,u,m,v)=>{const g=this.id===1,p=(g?.173:.35)*He(h*.69),d=(g?.081:.046)*He(h*1.56+.21)+.012*He(h*2.9),_=(g?.042:.021)*He(h*1.58+1.51),x=ss(_),M=He(_),y=.063*ss(.91*h);for(let w=m;w<v;w+=3){if(w-m<l){u[w]=f[w]+p,u[w+2]=f[w+2]+y;continue}const A=f[w]-r,L=f[w+1]-.34;u[w]=r+p+A*x-L*M,u[w+1]=.34+L*x+A*M+d,u[w+2]=f[w+2]+y}});else if(t==="wheat")this.bind(t,c,(h,f,u,m,v)=>{for(let g=m;g<v;g+=36){const p=.104+.19*wr(h*1.33,f[g]*.93+f[g+2]*.51);for(let d=g;d<g+36;d+=3){const _=uf(0,(f[d+1]-.31)*.88);u[d]=f[d]+_*p,u[d+1]=f[d+1]-_*p*p*.4}}});else if(t==="cloud")this.bind(t,c,(h,f,u,m,v)=>{const g=4.62*He(h*.079+r*.51),p=.2*ss(h*.14+r);for(let d=m;d<v;d+=3)u[d]=f[d]+g,u[d+1]=f[d+1]+p});else{const h=t==="cedar",f=new Float32Array((this.start-c)/3);for(let u=c,m=0;u<this.start;u+=3,m++){const v=this.points[u]-r,g=this.points[u+2]-a;f[m]=h?Qo(1,this.points[u+1]/o)**2:Qo(1,Math.hypot(v,g)/(t==="palm"?2.47:1.43))**1.44}this.bind(t,c,(u,m,v,g,p)=>{const _=wr(u,r*.62+a*.21)*(h?.155:.19),x=.075*He(u*1.42+r*.67),M=h?0:.125*wr(u*1.12,r*.62+.71);for(let y=g,w=0;y<p;y+=3,w++){const A=f[w];v[y]=m[y]+A*_,v[y+1]=m[y+1]+A*(M-(m[y]-r)*_*.18),v[y+2]=m[y+2]+A*x}})}}pennant(t,e,n,s,r){const o=[t[0],t[1],t[2]],a=[e[0],e[1],e[2]],l=(o[0]+a[0])*.5,c=(o[1]+a[1])*.5,h=(o[2]+a[2])*.5,f=[l,c-s,h],u=this.start;this.triangle(o,a,f,n,.96),this.bind("flag",u,(m,v,g,p)=>{const d=.34+.49*wr(m*1.33,r);g[p+6]=l+.71*s*He(d),g[p+7]=c-s*ss(d),g[p+8]=h+.7*s*He(d)})}banner(t,e,n,s){const r=this.start,o=(a,l)=>[t+a*.42,e-l*.14,n+.073*ss((a+1)*2.9)];for(let a=0;a<10;a++)for(let l=-2;l<2;l++){const c=l*.5,h=c+.5;this.quad(o(c,a),o(h,a),o(h,a+1),o(c,a+1),a===1||a===8?"#ffce64":s,l%2?.89:1.1)}for(const a of[-1,0,1]){const l=t+a*.22;this.triangle([l-.083,e-1.398,n],[l+.083,e-1.398,n],[l,e-1.59,n],"#ffbe36")}this.bind("banner",r,(a,l,c,h,f)=>{const u=wr(a,t*.7);for(let m=h;m<f;m+=3){const v=(e-l[m+1])*.71,g=He(2.62*a-v*5.7+t*.83+(l[m]-t)*2.2);c[m]=l[m]+v*(.16+.13*u),c[m+1]=l[m+1]+v*v*(.072+.059*g),c[m+2]=l[m+2]+v*(.19+.18*g)}})}seal(t){this.actorsAt=this.start/3,_3(this),this.rest=new Float32Array(this.points),this.local=this.rest.slice();const e=new Be;return this.positions=new he(this.points,3).setUsage(yi),e.setAttribute("position",this.positions),e.setAttribute("color",new he(this.colors,3)),this.points=[],this.colors=[],this.mesh=new xe(e,new qn({side:Ke,vertexColors:!0})),this.mesh.name="Ambient scenery",this.mesh.frustumCulled=!1,t.add(this.mesh),this.sample(0),this}sample(t){if(t===this.sampleTime)return;this.sampleTime=t;for(let n=0;n<this.spans.length;n++){const{first:s,last:r}=this.spans[n];this.recipes[n](t,this.rest,this.local,s,r)}const e=this.positions.array;for(let n=0;n<this.local.length;n++)e[n]=this.local[n]*be;this.version++,this.positions.needsUpdate=!0}advance(t,e,n){const s=n<-se+.77?this.actorsAt:this.positions.count;if(this.mesh.geometry.drawRange.count!==s&&(this.mesh.geometry.setDrawRange(0,s),this.version++),!this.enabled||t<=0)return;this.clock+=Math.min(t,.2);const r=e?15:30;this.sample(Math.floor(this.clock*r+1e-6)/r)}}function df(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Be;let c=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const m=i[u].index;for(let v=0;v<m.count;++v)f.push(m.getX(v)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(const h in r){const f=pf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){const m=[];for(let g=0;g<o[h].length;++g)m.push(o[h][g][u]);const v=pf(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}return l}function pf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ie(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let u=0,m=h.count;u<m;u++)for(let v=0;v<e;v++){const g=h.getComponent(u,v);a.setComponent(u+f,v,g)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Ze=Math.PI*2;function kr(i){return()=>(i=i*16807%2147483647,i/2147483647)}function Uc(i,t){const e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"));const n=new bc(e);return n.colorSpace=cn,n.anisotropy=4,n}const tc=["#0ca9cf","#ff5131"];function M3(i){const t=new Ti({uniforms:{painted:{value:0},lens:{value:null},tilt:{value:0},coral:{value:i},custom:{value:0},tint:{value:new Kt},vein:{value:new Kt}},vertexShader:`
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
    }`});return new xe(new oo(Lt,48,32),t)}function y3(){return Uc(128,i=>{const t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#ffffff"),t.addColorStop(.49,"#ffffffaf"),t.addColorStop(.77,"#ffffff4f"),t.addColorStop(1,"#ffffff00"),i.fillStyle=t,i.fillRect(0,0,128,128)})}function mf(){const i=new Gn(1,1,.58,20,8),t=i.attributes.position,e=i.attributes.normal,n=[];for(let s=0;s<t.count;s++){const r=t.getX(s),o=t.getY(s),a=t.getZ(s),l=e.getY(s)>.5,c=new Kt(l?"#b5a796":Math.abs(o-.145)<.04?"#50d3bd":"#5e5657");c.multiplyScalar(.92+.1*Math.sin(r*11+a*8+o*21)+o*.55),n.push(c.r,c.g,c.b)}return i.setAttribute("color",new he(n,3)),new xe(i,new Kl({vertexColors:!0,flatShading:!0}))}const yn=36;function b3(i){const t=je[i],e=kr(825);return Uc(2048,n=>{n.translate(1024,1024),n.scale(2048/yn,2048/yn);const s=n.createRadialGradient(.4,0,.5,0,0,15);t.earth.forEach((f,u)=>s.addColorStop([0,.55,1][u],f)),n.fillStyle=s,n.fillRect(-yn/2,-yn/2,yn,yn);function r(f,u,m,v,g,p){n.fillStyle=p,n.beginPath(),n.ellipse(f,u,m,v,g,0,Ze),n.fill()}m3(n,i,kr(770+i*47));for(let f=0;f<21400;f++){const u=e()*25-12.5,m=e()*25-12.5,v=.006+Math.pow(e(),4)*(i===1?.021:.031);r(u,m,v,v*.6,e()*3,e()>.55?"#fff7d957":"#35281e39")}function o(f,u,m=0,v=Ze){n.beginPath();for(let g=m;g<=v+.008;g+=.009){const p=f+.009*Math.sin(22*g)+.014*Math.sin(8*g)+.012*e();n.lineTo(Math.cos(g)*p,Math.sin(g)*p)}(i===1||i===2)&&(n.strokeStyle="#67513a85",n.lineWidth=u+.039,n.stroke()),n.strokeStyle=i===1?"#fffcdf":"#fff4c6db",n.lineWidth=u,n.stroke();for(let g=0;g<f*350;g++){const p=m+e()*(v-m),d=f+(e()-.5)*(u+.08);r(Math.cos(p)*d,Math.sin(p)*d,.018,.013,p,e()>.46?"#ffefc1a8":"#b7603238")}}n.save(),n.translate(ce.x,ce.z),o(_e+.47,.054),o(_e+.56,.018),n.restore(),o(jc,.046),n.save(),n.translate(ce.x,ce.z);for(let f=0;f<16;f++){const u=f*Ze/16;n.save(),n.rotate(u),n.translate(_e+.7,0),f%4===0?(n.fillStyle="#fff3cbdf",n.beginPath(),n.moveTo(-.082,0),n.lineTo(.03,-.063),n.lineTo(.172,0),n.lineTo(.03,.063),n.fill(),r(.25,0,.036,.036,0,"#fff3cb")):r(.008,0,.029,.029,0,"#fff3cbcc"),n.restore()}n.restore(),n.lineCap="round",n.strokeStyle="#fff0cde0",n.lineWidth=.066;for(let f=0;f<2;f++)n.beginPath(),n.moveTo(-6.96,ei+.28+f*.1),n.quadraticCurveTo(0,ei+.24+f*.1,6.96,ei+.29+f*.1),n.stroke(),n.lineWidth=.018;for(let f of ic)n.beginPath(),n.arc(f,ei,.32,Math.PI*.08,Math.PI*.92),n.stroke();for(let f=0;f<8;f++){n.save(),n.rotate((f+.5)*Ze/8),n.translate(jc+.49,0);for(let u=0;u<8;u++)n.rotate(Math.PI/4),r(.204,0,.118,.054,0,u%2?"#fff3cbb5":t.accent+"b0"),r(.348,0,.024,.024,0,"#fff4cedd");r(0,0,.081,.081,0,"#ffdd79"),n.restore()}const a=n.createLinearGradient(-10,8,11,-8);for(const[f,u]of[[0,"#39234344"],[.18,"#39234325"],[.28,"#ffe5bb0e"],[.49,"#fff4d713"],[.72,"#fff3d409"],[.84,"#43335239"],[1,"#38364f4d"]])a.addColorStop(f,u);n.fillStyle=a,n.fillRect(-yn/2,-yn/2,yn,yn),n.save(),n.scale(be,be);for(let f=0;f<4;f++)n.rotate(Math.PI*.5),n.fillStyle="#35213439",n.beginPath(),n.moveTo(-10,11),n.lineTo(-10,7.9),n.lineTo(-3.9,8.38),n.lineTo(1.35,10.4),n.lineTo(10,8.5),n.lineTo(11,12),n.fill();n.restore(),n.save(),n.translate(ce.x,ce.z);const l=n.createRadialGradient(-.18,-.07,.12,0,0,_e);l.addColorStop(0,"#221823f7"),l.addColorStop(.34,"#35232bec"),l.addColorStop(.68,i===1?"#534439ce":"#4f3025cb"),l.addColorStop(.94,"#4a322376"),l.addColorStop(1,"#943c1516"),n.save(),n.beginPath(),n.arc(0,0,_e,0,Ze),n.clip(),n.fillStyle=l,n.fillRect(-1,-1,2,2);const c=n.createLinearGradient(-.88,-.33,.88,.33);c.addColorStop(0,"#27132298"),c.addColorStop(.63,"#45212c00"),c.addColorStop(1,"#ffd28a99"),n.fillStyle=c,n.fillRect(-1,-1,2,2),n.restore();const h=kr(400+i);for(let f=0;f<630;f++){const u=Ze*h(),m=_e+(h()-.66)*.51,v=Math.cos(u)*m,g=Math.sin(u)*m,p=.005+.031*h()**2;r(v,g,p,p*.62,u,h()<.54?"#481d1442":"#ffd18a61"),f%5===0&&r(v+.008,g+.009,p*.71,p*.36,u,"#4e271f5a")}for(let f=0;f<90;f++){const u=Ze*f/90+.031*h();n.beginPath(),n.arc(0,0,_e+h()*.033,u,u+.018+h()*.066),n.strokeStyle=h()>.24?"#ffe1a081":"#b16b3526",n.lineWidth=.012+.017*h(),n.stroke()}n.restore();for(let f=0;f<4;f++){n.rotate(Math.PI/2),n.fillStyle="#481c271e",n.fillRect(-se-.24,se-.15,se*2+.55,.77);for(let u=0;u<no;u++)r((u+.58)*ps-se,se+.16,.89,.38,0,"#391b2437"),r((u+.71)*ps-se,se+.22,.89,.35,0,"#391b2453")}if(i===1||i===3)for(let f=0;f<4;f++){n.save(),n.rotate(f*Ze/4),n.translate(-6.87*be,-se-.06),n.rotate(.47);for(let u=0;u<6;u++){n.rotate(-.59);for(let m=0;m<16;m++){const v=m/16,g=.51*Math.sin(v*Math.PI);for(const p of[-1,1])r(.27+m*.18,p*g*.61,.31,g*.18,p*.65,"#2e384329")}}n.restore()}for(let f=0;f<(i===1?0:i===3?48:30);f++){const u=e()*Ze,m=se-2.04+e()*4.1,v=m*Math.cos(u),g=m*Math.sin(u);for(let p=0;p<68;p++){const d=e()*Ze,_=e()*1.65;r(v+Math.sin(d)*_,g+Math.cos(d)*_,.11+e()*.35,.055+e()*.12,d,"#40213b1c")}}})}function S3(i,t=0){const e=new x3(t),n=kr(27071);if(i.background=new Kt(16768938),i.fog=new Za(16766623,.017),t){const F=je[t];i.background=Uc(128,X=>{const G=X.createLinearGradient(0,0,0,48);G.addColorStop(0,F.sky),G.addColorStop(1,F.haze),X.fillStyle=G,X.fillRect(0,0,128,128)}),i.fog=new Za(F.haze,t===5?.009:.01)}const s=new O0(16775147,14786941,1.61),r=new H0(t?16773852:16770753,t===1?1.55:2.22);r.position.set(-8,11,-3),i.add(s,r);const o=[],a=[],l=[],c=[],h=104;Array.from({length:40},(F,X)=>X===24?_e:X*.035).concat(Array.from({length:42},(F,X)=>1.54+X*.29),[15,18,27]).forEach((F,X)=>{const G=Math.max(0,Math.min(1,(F-1.54)/16.46)),b=1-G*G*(3-2*G);for(let R=0;R<h;R++){const P=Ze*R/h,H=Math.cos(P)*F+ce.x*b,O=Math.sin(P)*F+ce.z*b,$=oe(t,H,O);o.push(H,$,O),a.push(.5+H/yn,.5-O/yn);const Y=F<_e?.78+.19*Math.sin(P-.36)*F+.08*F:1;if(l.push(Y*(t===1?.98:.995),Y*(t===1?1.04:1),Y*(t===1?1.16:1.045)),X>0){const k=(X-1)*h+R,W=(X-1)*h+(R+1)%h;c.push(k,W,k+h,W,W+h,k+h)}}});const u=new Be;u.setAttribute("position",new he(o,3)),u.setAttribute("uv",new he(a,2)),u.setAttribute("color",new he(l,3)),u.setIndex(c),u.computeVertexNormals();const m=b3(t);i.add(new xe(u,new Kl({map:m,bumpMap:m,bumpScale:t===1?.009:.016,vertexColors:!0})));const v=F=>{const X=F.attributes.color.array,G=F.attributes.position.array;for(let b=0;b<G.length;b+=3){const R=G[b+1],P=.79+.24*Math.min(1,Math.max(0,R)*1.45),H=.035*Math.sin(G[b]*3.1+G[b+2]*1.38+1.3*R);X[b]*=P+H,X[b+1]*=P+H*.86,X[b+2]*=.18+.84*P+H*.67}return F};if(t)return i.add(new xe(v(df([Tg(t,e),gf(t)])),new qn({vertexColors:!0,side:Ke}))),e.seal(i);const g=[],p=(F,X,G,b,R,P=0,H=0,O=0)=>{const $=F.index?F.toNonIndexed():F;$.deleteAttribute("uv"),$.rotateZ(O),$.rotateX(P),$.rotateY(H),$.translate(G,b,R);const Y=new Kt(X),k=new Float32Array($.attributes.position.count*3);for(let W=0;W<k.length;W+=3)k[W]=Y.r,k[W+1]=Y.g,k[W+2]=Y.b;$.setAttribute("color",new Ie(k,3)),g.push($)};function d(F,X,G,b,R,P,H,O=0,$=0,Y=0){p(new or(b,R,P),H,F,X,G,$,O,Y)}function _(F,X,G,b,R,P,H,O=0){p(new Ec(1,0).scale(b,R,P),H,F,X,G,0,O)}function x(F,X,G,b,R,P,H,O){const $=new j(b-F,R-X,P-G),Y=new oi().setFromUnitVectors(new j(0,1,0),$.clone().normalize());p(new Gn(H,H,$.length(),6).applyQuaternion(Y),O,(F+b)/2,(X+R)/2,(G+P)/2)}const M=F=>F[Math.floor(n()*F.length)],y=["#aa5037","#b55a37","#98462e","#bd5732","#ca6b43","#94412e","#bd714b"];for(let F=0;F<4;F++){const X=F*Math.PI/2,G=Math.cos(X),b=Math.sin(X);for(let R=0;R<no;R++){const P=(R+.5)*ps-se,H=se+.2,O=P*G+H*b,$=-P*b+H*G,Y=.21+n()*.09;d(O,Y/2-.014,$,ps-.03,Y,.405,M(y),X+n()*.059-.029,n()*.11-.04,n()*.04-.02),d(O,Y-.011,$,.8,.014,.27,"#d58355",X);for(let k=0;k<3;k++)_(O+(n()-.5)*.3,Y-.01,$+(n()-.5)*.3,.078,.02,.049,M(y));R%3===1&&d(O+b*.43,.109,$+G*.43,.93,.246,.39,M(y),X+.13)}}for(let F=0;F<312;F++){const X=n()*Ze,G=1.9+n()*11.2,b=Math.cos(X)*G,R=Math.sin(X)*G,P=(n()*.057+.019)*(G<4?.64:1);_(b,.006+oe(0,b,R),R,P,P*.53,P*.65,M(["#c68049","#a55930","#e9b76f","#ba7540","#994422","#fac98b"]),X)}for(let F=0;F<48;F++){const X=F*2.4,G=3.35+n()*7.4,b=Math.sin(X)*G,R=Math.cos(X)*G;if(Math.abs(b)<1.8&&R>1.5)continue;const P=M(["#e6a72e","#afa03e","#d98421","#bd5f2e","#8d9332"]),H=oe(0,b,R);_(b,H+.024,R,.145,.026,.07,P,X),x(b,H+.049,R,b+.14*Math.cos(X),H+.024,R-.14*Math.sin(X),.008,"#a05728"),F%4===0&&(x(b,H+.028,R,b+.4,H+.035,R+.21,.023,"#683824"),x(b+.21,H+.035,R+.11,b+.43,H+.026,R+.041,.013,"#754129"))}for(const[F,X,G]of[[-2.7,2.2,"#2d8689"],[3.3,-1.45,"#d63335"],[2.94,3.29,"#d63335"],[-3.7,-2.1,"#2c777f"]]){const b=oe(0,F,X);p(new Gn(.133,.147,.073,16),G,F,b+.041,X),p(new Gn(.081,.081,.008,16),"#fff1bb",F,b+.081,X);for(let R=0;R<12;R++)d(F+.137*Math.sin(R*Ze/12),b+.033,X+.137*Math.cos(R*Ze/12),.026,.057,.023,"#d3b490",R*Ze/12)}const w=g.length,A=["#d97b50","#e5b045","#58ada7","#eb8c7d","#e3bc8c","#92bcb5"],L=["#175362","#386866","#824634","#305878","#783039"],S="#f4d9a2",E="#283c42";for(let F=0;F<4;F++){const X=F*Math.PI/2,G=Math.cos(X),b=Math.sin(X);for(let R=-2;R<=2;R++){let P=function(z,et,rt,Mt,U,Yt,St,Ct=0){d((H+z)*G+(O+rt)*b,et,-(H+z)*b+(O+rt)*G,Mt,U,Yt,St,X,Ct)};const H=R*4.88-.22,O=-11.26-n()*1.25,$=4.15+n()*2.5,Y=A[(F+R+8)%A.length],k=M(L);P(0,$/2,-1.7,4.86,$,3.4,Y),P(0,.29,.04,4.88,.58,.14,k),P(0,$,.02,5,.19,.54,S),P(0,2.91,.13,4.96,.18,.52,S),P(-.9,1.2,.11,1.82,2.41,.18,S),P(-.9,1.12,.22,1.57,2.24,.14,k);for(let z=0;z<6;z++)P(-1.51+.246*z,1.18,.3,.026,2.11,.02,E);for(let z=0;z<2;z++)P(-.9,.105+z*.18,.51-z*.24,2.13,.21,1.02-z*.27,z?"#ad9076":"#c4a68e");for(const[z,et]of[[1.24,1.54],[-1,3.91],[1.15,3.91]]){P(z,et,.14,1.52,1.45,.14,S),P(z,et,.22,1.25,1.21,.13,E);for(let rt=-1;rt<=1;rt++)P(z+rt*.29,et,.3,.038,1.25,.04,"#976740");P(z,et-.67,.19,1.67,.14,.62,k),P(z-.75,et,.27,.39,1.23,.19,k)}if(R%2===0){const z=F%2?"#167b76":"#c54b3a";for(let et=0;et<10;et++)P(-2.024+et*.45,2.67,.67,.451,.094,1.19,et%2?S:z,.245),P(-2.024+et*.45,2.42,1.234,.451,.25,.082,et%2?S:z)}else{P(0,3.09,.49,4.45,.19,1.23,k);for(let z=0;z<16;z++)P(-2.02+z*.27,3.49,1,.056,.84,.062,k);P(0,3.92,1,4.22,.089,.09,k)}P(-.9,2.31,.3,1.84,.092,.28,k),P(-.9,1.1,.319,.068,2.15,.058,"#543c34");for(let z=0;z<2;z++)P(-1.02+z*.24,1.1,.369,.048,.19,.076,"#edaf54");for(let z=0;z<5;z++)P(1.24,1.08+z*.23,.34,1.27,.023,.032,"#ad7041");for(let z=0;z<19;z++){const et=z/18;P(-1.75+et*1.7,2.38-.31*Math.sin(Math.PI*et),.493,.089,.105,.082,z%3?"#ffb62d":"#e25628")}if(R%2)for(let z=0;z<13;z++){const et=1.79+n()*.44,rt=2.85+n()*.41,Mt=1.09+n()*.27;_((H+et)*G+(O+Mt)*b,rt,-(H+et)*b+(O+Mt)*G,.2,.16,.17,z%3?"#bc3963":"#588042")}const W=H+1.63,st=O+(F?1.22:.83);p(new Gn(.32,.21,.5,8),"#a94927",W*G+st*b,.25,-W*b+st*G);for(let z=0;z<6;z++)_(W*G+st*b+n()*.45-.225,.68+n()*.36,-W*b+st*G+n()*.45-.225,.2,.36,.21,M(["#63833b","#437043","#8aa537"]))}}for(const[F,X]of[[-7.79,-10.48],[9.43,-10.61],[-9.23,6.78],[8.93,8.55]]){x(F,0,X,F+.3,4.12,X,.21,"#674432");for(let G=0;G<7;G++){const b=n()*3-1.5,R=n()*3-1.5;x(F+.11,1.93,X,F+b,4.03,X+R,.087,"#785237"),_(F+b,4.4+n()*.83,X+R,1.53,1.48,1.03,M(["#548343","#a4af35","#537936","#729441"]))}for(let G=0;G<8;G++)_(F+n()*1.7-.85,.29,X+n()*.92,.37,.36,.29,M(["#859631","#447032","#858b39"]))}const D=["#df4740","#f8bb2b","#128b86","#f8d890","#c93651","#2995ac"];for(let F=0;F<4;F++){const X=F*Math.PI/2,G=Math.cos(X),b=Math.sin(X),R=P=>{const H=P*20-10,O=-10.27+.64*P;return[H*G+O*b,4.48-1.46*Math.sin(P*3.14)+P*.34,-H*b+O*G]};for(let P=0;P<28;P++){const H=R(P/28),O=R((P+1)/28);x(...H,...O,.022,E),e.pennant(H,O,D[P%D.length],.43+n()*.23,P*.37+F)}}d(0,.011,-8.78,23,.048,1.14,"#986044");for(const F of[-1,1]){d(F*11.46,1.26,-8.22,4.63,2.52,.23,"#be6a4c"),d(F*11.46,2.54,-8.22,4.72,.132,.27,S);for(let X=0;X<6;X++)_(F*(9.64+.71*X),2.56,-8.65,.72,.87,.58,X%2?"#73963b":"#48774b")}const V=g.length,q=(F,X,G,b,R,P,H)=>d(4.19+F,X,-9.42+G,b,R,P,H),J="#f0a826";q(0,.64,0,2.47,.74,1.07,"#193b36"),q(-.95,.99,0,.63,.49,1.08,J),q(.05,1.97,0,2.37,.24,1.22,"#243335"),q(.72,1.43,0,.89,.98,1.04,"#3d5354"),q(.64,1.46,.532,.72,.56,.05,"#1e3c42"),q(.68,1,.55,1.17,.18,.08,J),q(-.95,1.5,0,.074,.79,1.05,"#315460");for(const F of[-1.13,-.19,1.12])q(F,1.45,.52,.066,.94,.066,J);for(const F of[3.06,4.92])p(new Gn(.335,.335,.26,16),"#222530",F,.32,-8.96,Math.PI/2),p(new Gn(.17,.17,.28,12),"#b6a58b",F,.32,-8.95,Math.PI/2);q(.01,.55,.561,2.36,.065,.036,"#f0b236"),q(.02,1.855,.608,2.31,.057,.03,"#f8cc71"),q(-.58,1.33,.44,.64,.23,.11,"#423741"),q(-1.16,.79,.55,.19,.16,.032,"#fff7ca"),q(.99,.73,.555,.19,.11,.034,"#e24836"),q(.39,1.35,.597,.19,.046,.04,S),x(3.06,1.21,-8.95,3.23,1.86,-8.95,.044,J),x(3.04,1.55,-8.99,2.85,1.67,-8.75,.024,E),_(2.84,1.7,-8.75,.092,.119,.042,S);for(const F of[3.06,4.92])p(new Gn(.083,.083,.31,12),"#654638",F,.32,-8.94,Math.PI/2),p(new Gn(.041,.041,.32,10),"#f6de96",F,.32,-8.93,Math.PI/2);for(let F=V;F<g.length;F++)g[F].translate(0,0,-.87);for(let F=0;F<4;F++){let X=function(P){const H=20*P-10,O=-9.15-.65*P;return[H*b+O*R,3.75-.84*Math.sin(P*Math.PI*2+.37)+P*.36,-H*R+O*b]};const G=F*Ze/4,b=Math.cos(G),R=Math.sin(G);for(let P=0;P<32;P++){const H=X(P/32);x(...H,...X((P+1)/32),.014,"#5f4736"),P%2===0&&_(H[0],H[1]-.081,H[2],.057,.096,.057,"#ffe6a6")}}for(let F=w;F<g.length;F++)g[F].scale(be,be,be);const tt=v(df([...g,gf(t)]));return i.add(new xe(tt,new Kl({vertexColors:!0,side:Ke}))),e.seal(i)}function gf(i){const t=kr(132+i*731),e=[],n=[],s=[["#844b36","#ae7350","#d79358"],["#e8b568","#fdde9d","#dba869"],["#aa5138","#db8656","#f0b470"],["#78392b","#a35738","#85412d"],["#9e5834","#c27c46","#e5ae68"],["#66616a","#988581","#a49d91"]][i];for(const o of[-1,1])for(let a=0;a<7;a++){const l=se+.75+t()*.52,c=(-6.8+a*2.16+t()*.56)*be;for(let h=0;h<5;h++){const f=h?se+.59+t()*.86:l,u=c+(h?t()*.84-.38:0),m=.09+t()*.26,v=h?m:.49,g=h?m*(.55+.47*t()):.24+t()*.18,p=h?m*.81:.77,d=new Kt(h?s[Math.floor(t()*3)]:je[i].earth[2]),_=t()*3,x=(y,w)=>{const A=_+y*Ze/5,L=w?.72:1;return new j(o*(f+v*Math.sin(A)*L),w?g*.77:-.01,u+p*Math.cos(A)*L)},M=(y,w,A,L)=>{for(const S of[y,w,A])e.push(...S.toArray()),n.push(d.r*L,d.g*L,d.b*L)};for(let y=0;y<5;y++){const w=x(y,0),A=x(y+1,0),L=x(y,1),S=x(y+1,1),E=.63-.18*Math.cos(y*.785);M(w,A,L,E),M(L,S,A,E),M(L,S,new j(f*o,g*1.06,u),1.21)}}}const r=new Be;return r.setAttribute("position",new he(e,3)),r.setAttribute("color",new he(n,3)),r.computeVertexNormals(),r}const to=2*Math.PI,vf=()=>document.createElement("canvas");function ke(i,t,e,n,s,r,o){i.fillStyle=o,i.beginPath(),i.ellipse(t,e,n,s,r,0,to),i.fill()}function E3(i){const t=i.createLinearGradient(0,-78,0,42);t.addColorStop(0,"#eaf7ff80"),t.addColorStop(.65,"#c7efff49"),t.addColorStop(1,"#fff0"),ke(i,0,-36,79,55,-.16,t),ke(i,-34,-53,25,10,-.62,"#ffffffed"),ke(i,-27,-58,10,6,-.65,"#fff"),ke(i,-62,-27,6,6,0,"#fff"),ke(i,44,56,19,4,-.65,"#fffa"),ke(i,33,66,6,2.4,-.55,"#fffee3aa"),i.beginPath(),i.arc(0,0,87,3.74,4.93),i.lineWidth=2.4,i.strokeStyle="#eeffff91",i.stroke(),i.beginPath(),i.arc(0,0,81,1.52,2.22),i.lineWidth=6,i.strokeStyle="#fff0b64d",i.stroke(),ke(i,35,-63,21,2.1,.59,"#fff9"),i.beginPath(),i.arc(0,0,94,.5,2.64),i.lineWidth=3.7,i.strokeStyle="#e3feff77",i.stroke(),i.beginPath(),i.arc(0,0,98,0,to),i.lineWidth=1.5,i.strokeStyle="#072839aa",i.stroke()}class w3{constructor(t,e,n){I(this,"ctx");I(this,"bg",vf());I(this,"handLayer",vf());I(this,"handKey","");I(this,"handPixels");I(this,"handDepth");I(this,"ground");I(this,"rise",new Int8Array(256*256));I(this,"size");I(this,"props");I(this,"prev","");I(this,"revision",-1);I(this,"pixels");I(this,"live");I(this,"depth");I(this,"fixed");I(this,"fixedDepth");I(this,"rows",0);I(this,"path",[]);I(this,"good",!1);I(this,"short",!1);I(this,"arena");I(this,"sky");if(this.arena=n,e.background instanceof qe){const a=e.background.image;this.sky=new Uint32Array(a.getContext("2d").getImageData(0,0,1,a.height).data.buffer)}this.ctx=t.getContext("2d",{alpha:!1});const[s,r]=e.children.filter(a=>a instanceof xe),o=s.material.map.image;this.size=o.width,this.ground=new Uint32Array(o.getContext("2d").getImageData(0,0,o.width,o.height).data.buffer),this.props=r.geometry;for(let a=0;a<256;a++)for(let l=0;l<256;l++)this.rise[a*256+l]=Math.round(cs(n,(l-128)/11,(a-128)/11)*1e3)}resize(t,e){const n=Math.min(1.5,Math.sqrt(125e4/(t*e)));this.ctx.canvas.width=this.bg.width=Math.floor(t*n),this.ctx.canvas.height=this.bg.height=Math.floor(e*n),this.prev=""}paint(t,e){const{camera:n}=t,s=this.bg.width,r=this.bg.height,o=n.matrixWorld.elements.concat(n.fov).map(d=>d.toFixed(3)).join(",")+e,a=this.prev!==o;if(!a&&t.motion.version===this.revision)return;this.prev=o,this.revision=t.motion.version;const l=e?.5:1,c=Math.round(s*l),h=Math.round(r*l),f=this.bg.getContext("2d",{alpha:!1});(!this.pixels||this.pixels.width!==c||this.pixels.height!==h)&&(this.pixels=f.createImageData(c,h),this.live=new Uint32Array(this.pixels.data.buffer),this.depth=new Float32Array(c*h),this.fixed=new Uint32Array(c*h),this.fixedDepth=new Float32Array(c*h));const u=this.live,m=this.depth,v=h*.5*n.projectionMatrix.elements[5],g=this.rows;a?(this.paintBase(n,u,m,c,h,v),this.drawGeometry(this.props,n,u,m,c,h,v,!1),e||(this.fixed.set(u),this.fixedDepth.set(m))):e?(this.paintBase(n,u,m,c,h,v),this.drawGeometry(this.props,n,u,m,c,h,v,!1)):(u.set(this.fixed.subarray(0,g*c)),m.set(this.fixedDepth.subarray(0,g*c))),this.rows=this.drawGeometry(t.motion.mesh.geometry,n,u,m,c,h,v,!0);const p=a||e?h:Math.max(this.rows,g);p&&f.putImageData(this.pixels,0,0,0,0,c,p),e&&f.drawImage(this.bg,0,0,c,h,0,0,s,r)}paintBase(t,e,n,s,r,o){const a=t.matrixWorld.elements,l=t.position,c=this.ground,h=this.size,f=h/yn,u=11/f,m=128-h*.5*u,v=h*.5+f*l.x,g=h*.5+f*l.z,p=.001/l.y,d=27+Math.hypot(l.x,l.y,l.z),_=h*.5,x=(27*f)**2;for(let M=0;M<r;M++){const y=this.sky?.[Math.floor(128*M/r)]??4289388031,w=(r*.5-M)/o,A=w*a[5]-a[9],L=-l.y/A;if(L<0||L>d){n.fill(0,M*s,(M+1)*s),e.fill(y,M*s,(M+1)*s);continue}const S=a[0]*L/o*f,E=a[2]*L/o*f;let D=h*.5+f*(l.x+L*(w*a[4]-a[8]))-S*s*.5,V=h*.5+f*(l.z+L*(w*a[6]-a[10]))-E*s*.5;for(let q=0,J=M*s;q<s;q++,J++,D+=S,V+=E){const tt=D*u+m|0,F=V*u+m|0,X=tt>=0&&tt<256&&F>=0&&F<256?this.rise[F*256+tt]*p:0,G=D+(v-D)*X,b=V+(g-V)*X;if((G-_)**2+(b-_)**2>x){e[J]=y,n[J]=0;continue}e[J]=c[Math.min(h-1,Math.max(0,b|0))*h+Math.min(h-1,Math.max(0,G|0))],n[J]=1/(L*(1-X))}}}drawGeometry(t,e,n,s,r,o,a,l,c=!1){const h=t.attributes.position.array,f=t.attributes.normal?.array,u=t.attributes.color.array,m=Math.min(h.length,t.drawRange.count*3);let v=0;const g=e.matrixWorldInverse.elements,p=new Float32Array(9),d=Number.parseInt(je[this.arena].haze.slice(1),16),_=d>>16,x=d>>8&255,M=d&255,y=!c&&Math.abs(e.position.x)>Jn+.07?Math.sign(e.position.x):0,w=!c&&Math.abs(e.position.z)>Jn+.07?Math.sign(e.position.z):0;for(let A=0;A<m;A+=9){if(y&&h[A]*y>Jn&&h[A+3]*y>Jn&&h[A+6]*y>Jn||w&&h[A+2]*w>Jn&&h[A+5]*w>Jn&&h[A+8]*w>Jn)continue;let L=!0;for(let z=0;z<9;z+=3){const et=h[A+z],rt=h[A+z+1],Mt=h[A+z+2],U=-(et*g[2]+rt*g[6]+Mt*g[10]+g[14]);if(U<.08){L=!1;break}p[z]=r*.5+a*(et*g[0]+rt*g[4]+Mt*g[8]+g[12])/U,p[z+1]=o*.5-a*(et*g[1]+rt*g[5]+Mt*g[9]+g[13])/U,p[z+2]=1/U}if(!L)continue;const S=p[0],E=p[1],D=p[2],V=p[3],q=p[4],J=p[5],tt=p[6],F=p[7],X=p[8],G=Math.max(0,Math.ceil(Math.min(S,V,tt))),b=Math.min(r-1,Math.floor(Math.max(S,V,tt))),R=Math.max(0,Math.ceil(Math.min(E,q,F))),P=Math.min(o-1,Math.floor(Math.max(E,q,F)));if(G>b||R>P)continue;const H=(q-F)*(S-tt)+(tt-V)*(E-F);if(Math.abs(H)<1e-4)continue;P>=v&&(v=P+1);const O=this.arena||l?1:Ot(.64+.19*f[A+1]+.6*Math.max(0,-f[A]*.57+f[A+1]*.78-f[A+2]*.21),.43,1.35),$=c?0:this.arena?Ot(16e-5/(D*D),0,.43):Ot((1/D-5)*.021,0,.42),Y=Math.min(255,255*Math.sqrt(O*u[A])*(1-$)+_*$),k=Math.min(255,(this.arena?255:245)*Math.sqrt(O*u[A+1])*(1-$)+x*$),st=4278190080|Math.min(255,(this.arena?255:234)*Math.sqrt(O*u[A+2])*(1-$)+M*$)<<16|k<<8|Y;for(let z=R;z<=P;z++)for(let et=G,rt=z*r+G;et<=b;et++,rt++){const Mt=((q-F)*(et-tt)+(tt-V)*(z-F))/H,U=((F-E)*(et-tt)+(S-tt)*(z-F))/H;if(Mt<-1e-5||U<-1e-5||Mt+U>1.00001)continue;const Yt=Mt*D+U*J+(1-Mt-U)*X;if(Yt>s[rt])if(s[rt]=Yt,c){const St=A/3*4,Ct=Vt=>u[St+Vt]*Mt+u[St+Vt+4]*U+u[St+Vt+8]*(1-Mt-U),yt=Vt=>Math.min(255,255*Math.sqrt(Ct(Vt)));n[rt]=Math.round(Ct(3)*255)<<24|yt(2)<<16|yt(1)<<8|yt(0)}else n[rt]=st}}return v}render(t,e){this.paint(t,e);const n=this.ctx,s=this.bg.width/t.width;n.setTransform(1,0,0,1,0,0),n.drawImage(this.bg,0,0),t.tracks.paint(n,t.camera,this.bg.width,this.bg.height),n.setTransform(s,0,0,s,0,0);const r=(l,c)=>c*t.h*.5*t.camera.projectionMatrix.elements[5]/-l.clone().applyMatrix4(t.camera.matrixWorldInverse).z;for(const l of t.posts)if(l.visible){const c=t.screen(l.position,l.position.y-.29),h=t.screen(l.position,l.position.y+.29),f=r(l.position,l.scale.x);if(f<=0)continue;ke(n,c.x+f*.3,c.y,f*1.5,f*.55,0,"#71331d66");const u=n.createLinearGradient(c.x-f,0,c.x+f,0);u.addColorStop(0,"#887769"),u.addColorStop(.28,"#a69478"),u.addColorStop(1,"#352935"),n.fillStyle=u,n.fillRect(c.x-f,h.y,2*f,c.y-h.y),ke(n,c.x,c.y,f,f*.34,0,u),ke(n,h.x,h.y+f*.22,f,f*.49,0,"#328978"),ke(n,h.x,h.y+f*.13,f,f*.49,0,"#54cfbb"),ke(n,h.x,h.y,f,f*.5,0,"#edcd9e"),ke(n,h.x,h.y,f*.91,f*.44,0,"#b9aa93");for(let m=0;m<21;m++)ke(n,h.x+Math.cos(m*7)*f*(m%5)*.19,h.y+Math.sin(m*7)*f*(m%5)*.09,f*.072,f*.03,0,m%3?"#5e4d3a47":"#fff4d28c")}if(t.hand.mesh.visible){for(const c of t.hand.shadows){const h=c.at,f=t.screen(h,h.y),u=r(h,c.r);if(u<=0||!f.visible)continue;n.save(),n.translate(f.x,f.y),n.scale(1,Ot((t.camera.position.y-h.y)/t.camera.position.distanceTo(h),.24,.93));const m=n.createRadialGradient(0,0,0,0,0,u*1.52);m.addColorStop(0,"#431021"),m.addColorStop(1,"#43102100"),n.globalAlpha=c.alpha*t.hand.mesh.material.opacity,ke(n,0,0,u*1.52,u*1.52,0,m),n.restore()}const l=t.hand.revision+"|"+this.prev+"|"+t.width+"|"+t.h;if(this.handKey!==l){this.handKey=l;const c=Math.min(1.6,Math.sqrt(82e4/(t.width*t.h))),h=Math.round(t.width*c),f=Math.round(t.h*c),u=this.handLayer.getContext("2d");(this.handLayer.width!==h||this.handLayer.height!==f||!this.handPixels)&&(this.handLayer.width=h,this.handLayer.height=f,this.handPixels=u.createImageData(h,f),this.handDepth=new Float32Array(h*f));const m=new Uint32Array(this.handPixels.data.buffer);m.fill(0),this.handDepth.fill(0);const v=f*.5*t.camera.projectionMatrix.elements[5];for(const g of t.balls)if(g.visible){const p=g.position,d=t.screen(p,p.y),_=-p.clone().applyMatrix4(t.camera.matrixWorldInverse).z,x=d.x*h/t.width,M=d.y*f/t.h;if(_<=Lt)continue;const y=Lt*v/_;for(let w=Math.max(0,Math.floor(M-y));w<=Math.min(f-1,M+y);w++)for(let A=Math.max(0,Math.floor(x-y));A<=Math.min(h-1,x+y);A++){const L=1-((A-x)**2+(w-M)**2)/(y*y);L>=0&&(this.handDepth[w*h+A]=1/(_-Lt*Math.sqrt(L)))}}this.drawGeometry(t.hand.geometry,t.camera,m,this.handDepth,h,f,v,!0,!0),u.putImageData(this.handPixels,0,0)}}const o=t.balls.map((l,c)=>c).sort((l,c)=>t.balls[c].position.distanceTo(t.camera.position)-t.balls[l].position.distanceTo(t.camera.position));for(const l of o){const c=t.balls[l];if(!c.visible)continue;const h=c.position,f=r(h,c.scale.x*Lt),u=t.screen(h,h.y),m=t.screen(h,oe(t.arena,h.x,h.z));if(!u.visible||f<=0)continue;const v=Ot((t.camera.position.y-h.y)/t.camera.position.distanceTo(h),.2,.94);n.save(),n.translate(m.x,m.y),n.scale(f/100,f*v/100),n.globalAlpha=Ot(1-(h.y-oe(t.arena,h.x,h.z)-Lt)*.87,.2,1);const g=n.createRadialGradient(39,0,8,43,0,181);if(g.addColorStop(0,"#371423cf"),g.addColorStop(.49,"#491c2399"),g.addColorStop(1,"#4c141700"),ke(n,43,0,181,132,0,g),ke(n,0,-1,82,78,0,"#51201755"),t.circles[l].visible){n.restore();const p=t.circles[l].position,d=t.screen(p,p.y),_=r(p,Lt);n.save(),n.translate(d.x,d.y),n.scale(_/100,_*v/100),n.lineWidth=(l===t.selected||l===t.marked?16:10)*Math.max(1,t.circles[l].scale.x*.78),n.strokeStyle=t.circles[l].material.color.getStyle()||tc[l],n.beginPath(),n.arc(0,0,t.circles[l].scale.x*122,0,to),n.stroke()}if(n.restore(),n.save(),n.translate(u.x,u.y),n.scale(f/100,f/100),t.auras[l].visible){const p=n.createRadialGradient(0,0,87,0,0,145),d=ee[t.designs[l]].core;p.addColorStop(0,d+"ad"),p.addColorStop(1,d+"00"),ke(n,0,0,145,145,0,p)}n.save(),n.rotate(c.material.uniforms.tilt.value),n.drawImage(t.lenses[l].image,-100,-100,200,200),n.restore(),E3(n),n.restore()}t.hand.mesh.visible&&(n.save(),n.globalAlpha=t.hand.mesh.material.opacity,n.drawImage(this.handLayer,0,0,t.width,t.h),n.restore());const a=t.flash;if(a.visible){const l=a.position,c=t.screen(l,l.y),h=r(l,a.scale.x*.31);c.visible&&h>0&&(n.save(),n.globalAlpha=a.material.opacity,n.lineWidth=Math.max(1,h*.06),n.strokeStyle=a.material.color.getStyle(),n.beginPath(),n.ellipse(c.x,c.y,h,h*.84,0,0,to),n.stroke(),n.restore())}for(const[l,c]of this.path.entries()){const h=t.screen(c,c.y-.08);if(!h.visible)continue;const f=Ot(r(new j(c.x,c.y,c.z),.047),2.2,13)*(this.short?1.22-.8*l/this.path.length:1);ke(n,h.x,h.y,f+1,f+1,0,"#331d2b95"),ke(n,h.x,h.y,f,f,0,this.good?"#88ffc9":"#fff6c7")}if(t.dust.mesh.visible){n.save();for(const l of t.dust.motes)if(l.t>0){const c=t.screen(l.pos,l.pos.y),h=Ot(r(l.pos,l.r),.75,13);n.globalAlpha=l.alpha*(l.fog?.71:1),c.visible&&ke(n,c.x,c.y,h,h*(l.fog?.58:.86),0,l.color.getStyle())}n.restore()}}}const $s=416,T3=()=>({x:0,z:0,alongX:0,alongZ:0,wideX:0,wideZ:0,age:0,opacity:0,life:0,seat:0,landing:!1}),A3=[.41,.73,.72,.66,.37,.43],R3=[.42,.57,.54,.49,.39,.37];class C3{constructor(){I(this,"marks",Array.from({length:$s},T3));I(this,"feet",Array.from({length:6},()=>({x:0,z:0,prevX:0,prevZ:0,down:!1,air:!1})));I(this,"cursor",0);I(this,"turn",-1);I(this,"arena",0);I(this,"revision",0);I(this,"sample",(t,e)=>{if(e!==this.turn){this.turn=e;for(const n of this.feet)n.down=n.air=!1}for(let n=0;n<t.length;n++){const s=t[n],r=this.feet[n],{x:o,z:a}=s;if(!s.live||s.out||Math.max(Math.abs(o),Math.abs(a))>se-Lt*.72||Pn(o,a)<1.41||this.arena===5&&sc(o,a)){r.down=r.air=!1;continue}if(s.vy!==0||Math.abs(s.y-Lt-oe(this.arena,o,a))>.0015){r.air=!0,r.down=!1;continue}if(!r.down||Math.hypot(r.prevX-o,r.prevZ-a)>.135){r.air&&this.press(n,o,a,s.vx||1e-4,s.vz,!0),r.air=!1,r.down=!0,r.x=r.prevX=o,r.z=r.prevZ=a;continue}const l=o-r.x,c=a-r.z;r.prevX=o,r.prevZ=a;const h=l*l+c*c;h<.011&&!(h>35e-5&&s.vx*s.vx+s.vz*s.vz<.09)||(this.press(n,(r.x+o)/2,(r.z+a)/2,l,c,!1),r.x=o,r.z=a)}})}clear(t=this.arena){this.arena=t,this.turn=-1,this.cursor=0,this.revision++;for(const e of this.marks)e.opacity=0;for(const e of this.feet)e.down=e.air=!1}press(t,e,n,s,r,o){const a=this.arena,l=Math.hypot(s,r)||1,c=a===1?xs(e,n):0,h=s/l,f=r/l,u=this.marks[this.cursor],m=(this.cursor*137+43)%59/59,v=Lt*R3[a]*(.93+.14*m-.18*c)*(o?1.25:1),g=o?v*.91:l*.68;u.x=e,u.z=n,u.alongX=h*g,u.alongZ=f*g,u.wideX=-f*v,u.wideZ=h*v,u.opacity=A3[a]*(.86+.14*m)*(1-.25*c),u.age=0,u.life=$i[a].fade*(.89+.11*m)+c*9,u.seat=t,u.landing=o,this.cursor=(this.cursor+1)%$s,this.revision++}age(t){if(!(t<=0))for(const e of this.marks)e.opacity&&(e.age+=t,e.age>=e.life&&(e.opacity=0),e.age>1&&this.revision++)}alpha(t){const e=Math.max(0,(t.age-1)/(t.life-1));return t.opacity*(1-e)*(1-e*e)}}function _f(i){const t=document.createElement("canvas");t.width=128,t.height=64;const e=t.getContext("2d"),n=e.createImageData(128,64),s=parseInt($i[i].ink.slice(1),16),r=parseInt($i[i].lip.slice(1),16);let o=133+i;const a=()=>((o=Math.imul(o,1664525)+1013904223)>>>0)/4294967296;for(let l=0;l<64;l++)for(let c=0;c<128;c++){const h=(c%64-31.5)/32,f=(l-31.5)/32,u=(c<64?f*.98:Math.hypot(h,f))+(a()-.5)*.15,m=Math.abs(u),v=m>.385&&m<.62,g=(l*128+c)*4,p=a(),d=v&&u>0||m>=.62&&p>.83,_=d?r:s,x=m<=.385?.66+.36*Math.sin(6.2*(u+.12)):v?d?.88:.34:p>.83?.83:0,M=Math.min(1,(1-Math.abs(h))*2,(1-Math.abs(f))*4);n.data[g]=_>>16,n.data[g+1]=_>>8&255,n.data[g+2]=_&255,n.data[g+3]=255*x*M*(.37+.63*a())}return e.putImageData(n,0,0),t}class P3 extends C3{constructor(){super();I(this,"xyz",new Ie(new Float32Array($s*12),3).setUsage(yi));I(this,"uv",new Ie(new Float32Array($s*8),2).setUsage(yi));I(this,"tint",new Ie(new Float32Array($s*16).fill(1),4).setUsage(yi));I(this,"geometry",new Be().setAttribute("position",this.xyz).setAttribute("uv",this.uv).setAttribute("color",this.tint));I(this,"tex",new bc(_f(0)));I(this,"drawn",-1);I(this,"lastAge",0);I(this,"mesh",new xe(this.geometry,new qn({map:this.tex,vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,side:Ke})));const e=[];for(let n=0;n<$s*4;n+=4)e.push(n,n+2,n+1,n+2,n+3,n+1);this.geometry.setIndex(e),this.geometry.setDrawRange(0,0),this.tex.colorSpace=cn,this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=-1,this.mesh.material.forceSinglePass=!0}clear(e=this.arena){this.arena!==e&&(this.tex.image=_f(e),this.tex.needsUpdate=!0),super.clear(e),this.mesh.visible=!1,this.geometry.setDrawRange(0,0)}update(e,n){if(this.lastAge+=e,this.lastAge>.095&&(this.age(this.lastAge),this.lastAge=0),!n||this.drawn===this.revision)return;this.drawn=this.revision;let s=0;for(const r of this.marks){if(!r.opacity)continue;const o=this.alpha(r);for(let a=0;a<4;a++){const l=a&1?1:-1,c=a>1?1:-1,h=r.x+l*r.alongX+c*r.wideX,f=r.z+l*r.alongZ+c*r.wideZ;this.xyz.setXYZ(s,h,oe(this.arena,h,f)+.004,f),this.uv.setXY(s,((r.landing?1:0)+(a&1))*.5,a>1?0:1),this.tint.setW(s++,o)}}this.geometry.setDrawRange(0,s*1.5),this.mesh.visible=!!s,this.xyz.needsUpdate=this.uv.needsUpdate=this.tint.needsUpdate=!0}paint(e,n,s,r){const o=n.matrixWorldInverse.elements,a=r*.5*n.projectionMatrix.elements[5];e.save();for(const l of this.marks){if(!l.opacity)continue;const{x:c,z:h,alongX:f,alongZ:u,wideX:m,wideZ:v}=l,g=oe(this.arena,c,h),p=-(c*o[2]+g*o[6]+h*o[10]+o[14]);if(p<.1)continue;const d=a/p,_=(o[0]*c+o[4]*g+o[8]*h+o[12])*d,x=-(o[1]*c+o[5]*g+o[9]*h+o[13])*d;if(Math.abs(_)>s*.5+36||Math.abs(x)>r*.5+36)continue;const M=(o[0]*f+o[8]*u)*d+_*(o[2]*f+o[10]*u)/p,y=-(o[1]*f+o[9]*u)*d+x*(o[2]*f+o[10]*u)/p,w=(o[0]*m+o[8]*v)*d+_*(o[2]*m+o[10]*v)/p,A=-(o[1]*m+o[9]*v)*d+x*(o[2]*m+o[10]*v)/p;e.setTransform(M/32,y/32,w/32,A/32,s*.5+_,r*.5+x),e.globalAlpha=this.alpha(l),e.drawImage(this.tex.image,l.landing?64:0,0,64,64,-32,-32,64,64)}e.restore()}}const Da=48,xf=()=>new j;function L3(){const t=new Uint8Array(4096);for(let n=0;n<32;n++)for(let s=0;s<32;s++){const r=(n*32+s)*4,o=((s+.5)/16-1)**2+((n+.5)/16-1)**2;t[r]=t[r+1]=t[r+2]=255,t[r+3]=Math.round(255*Ot((1-o)*1.62)**1.8)}const e=new cu(t,32,32);return e.magFilter=e.minFilter=Nn,e.needsUpdate=!0,e}class I3{constructor(){I(this,"motes",Array.from({length:Da},()=>({pos:xf(),velocity:xf(),color:new Kt,life:0,t:0,alpha:0,r:0,size:0,fog:!1})));I(this,"geometry",new Be);I(this,"mesh",new xe(this.geometry,new qn({map:L3(),vertexColors:!0,transparent:!0,depthWrite:!1,side:Ke,forceSinglePass:!0})));I(this,"xyz",new Ie(new Float32Array(Da*12),3).setUsage(yi));I(this,"rgba",new Ie(new Float32Array(Da*16),4).setUsage(yi));I(this,"air",47);I(this,"wait",0);const t=[],e=[];for(let n=0;n<Da;n++){const s=4*n;t.push(s,s+1,s+2,s,s+2,s+3),e.push(0,0,1,0,1,1,0,1)}this.geometry.setIndex(t),this.geometry.setAttribute("uv",new he(e,2)),this.geometry.setAttribute("position",this.xyz),this.geometry.setAttribute("color",this.rgba),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.clear()}random(){return(this.air=Math.imul(this.air,1664525)+1013904223>>>0)/4294967296}clear(){this.mesh.visible=!1,this.wait=0;for(const t of this.motes)t.t=0}spawn(t,e,n=!1,s=!1){const{x:r,z:o}=t.at;if(Pn(r,o)<1.17||Math.max(Math.abs(r),Math.abs(o))>se||s&&this.wait>0)return;const a=e===1||e===2,l=e===1?xs(r,o):e===3?.3+.5*sr(r,o):0;if(s&&(this.wait=a?.042:.077,l>.55))return;const c=Ot(t.force/6),h=oe(e,r,o),f=s?a?2:1:Math.round((n?5:4+c*7)*(a?1.4:1)*(1-.5*l));let u=0;for(const m of this.motes){if(m.t>0)continue;m.fog=!s&&u%4===0;const v=(u+++this.random()*.7)*2.4,g=(.36+this.random()*.88)*(.52+c*.91)*(m.fog?.52:1),p=m.fog?.28+this.random()*.37:(.43+this.random()*.78)*(1+c*.74);m.size=m.fog?.078+this.random()*.046:(.018+this.random()*.032)*(a?.9:1.14),m.pos.set(r+.065*Math.sin(v),h+.035,o+.065*Math.cos(v)),m.velocity.set(Math.sin(v)*g,p,Math.cos(v)*g);const d=$i[e];if(m.color.set(m.fog?d.lip:this.random()<.38?d.ink:this.random()<.5?d.albedo:d.lip),m.life=m.t=(m.fog?.36:.22)+this.random()*.14,u>=f)break}}update(t,e,n,s){this.wait-=t;const r=n.matrixWorld.elements;let o=0;for(const a of this.motes){if(a.t<=0)continue;const l=Math.min(t,a.t===a.life?.024:.061);if(a.t-=l,a.t<=0)continue;const c=a.t/a.life;a.pos.addScaledVector(a.velocity,l),a.velocity.y-=(a.fog?1.26:10.2)*l;const{x:h,y:f,z:u}=a.pos;if(f<oe(e,h,u)+.004){a.t=0;continue}if(a.alpha=Ot(c*2.25)*(a.fog?.23:.89),a.r=a.size*(a.fog?2.06-c:Ot(c*2.9)),s)for(let m=0;m<4;m++){const v=(m===1||m===2?1:-1)*a.r,g=(m<2?-1:1)*a.r*(a.fog?.6:.89);this.xyz.setXYZ(o*4+m,h+v*r[0]+g*r[4],f+v*r[1]+g*r[5],u+v*r[2]+g*r[6]),this.rgba.setXYZW(o*4+m,a.color.r,a.color.g,a.color.b,a.alpha)}o++}this.mesh.visible=o>0,this.geometry.setDrawRange(0,o*6),s&&o&&(this.xyz.needsUpdate=this.rgba.needsUpdate=!0)}}const ln=(i=0,t=0,e=0)=>new j(i,t,e),xn=(i,t,e)=>i.clone().lerp(t,e),Hs=(i,t)=>t.clone().sub(i).normalize(),Tr=(i,t)=>ln().crossVectors(i,t).normalize(),D3=Math.PI*2,U3=ln(-.44,.79,.38).normalize(),N3=ln(.41,.45,-.78).normalize();class Mf{constructor(t){I(this,"base",[]);I(this,"faces",[]);I(this,"fine",[]);I(this,"hubs",[]);I(this,"edges",[]);I(this,"links",[]);I(this,"edgeIndex",new Map);I(this,"nails",[]);I(this,"points",[]);I(this,"normals",[]);I(this,"colors",[]);I(this,"lights",[]);I(this,"warmth",[]);I(this,"signs");I(this,"count",0);this.signs=t?-1:1}vertex(t,e=1,n=0){const s=this.count++;if(s===this.base.length)this.base.push({p:t,c:e,w:n});else{const r=this.base[s];r.p=t,r.c=e,r.w=n}return s}strip(t,e,n=!1){if(!this.fine.length)for(let s=0;s<t.length;s++){if(n&&(s===8||s===9))continue;const r=(s+1)%t.length;this.faces.push([t[s],e[s],e[r],t[r]])}}sculpt(t,e,n,s,r){this.count=0,this.nails.length=0;let o=[],a=[];for(let f=0;f<t.length;f++){const[u,m,v,g=1]=t[f],p=[],d=Hs(t[Math.max(f-1,0)][0],f+1<t.length?t[f+1][0]:xn(e[1].j[0],e[2].j[0],.5)),_=Tr(r,d).multiplyScalar(this.signs),x=Tr(d,_).multiplyScalar(this.signs);_.dot(s)<0&&(_.negate(),x.negate());const M=Ot((f-2)/3);for(let y=0;y<20;y++){const w=y<9?(y-4)/4:y===9?1:y===19?-1:(14-y)/4,A=y<9?1:y<10||y===19?0:-1,L=w*(1.31-.31*w*w-M*.22*(1-w*w)),S=Math.sqrt(Math.max(.02,1-L*L*.89)),E=M*(A<0?.26*Math.abs(w):y%2?.128:-.079),D=u.clone().addScaledVector(_,m*L*(A?.962:1.05)).addScaledVector(x,A*v*(S+E)+(.086-.11*w*w)*M);f>2&&y>=8&&y<=10&&D.addScaledVector(x,this.signs>0?-.156:-.036).addScaledVector(_,this.signs>0?-.132:0),p.push(this.vertex(D,g*(A<0?.932:A>0&&y%2?1+.055*M:1-.065*M),A<0?.44:.04))}f&&this.strip(o,p,f===4||f===5),f>=3&&a.push(p),o=p}const l=[],c=[],h=[];for(let f=0;f<=8;f++){const u=Math.floor(f/2),m=e[Math.max(0,u-(f%2?0:1))],v=e[Math.min(3,u)],g=(m.r+v.r)/2,p=xn(m.j[0],v.j[0],.5),d=xn(m.j[1],v.j[1],.5),_=xn(p,d,f%2?.035:.148);(!f||f===8)&&_.addScaledVector(s,(f?1:-1)*g*.99);const x=f%2?1.27:.802;if(l.push(this.vertex(_.clone().addScaledVector(r,g*x),f%2?1.008:.948,.22)),c.push(this.vertex(_.clone().addScaledVector(r,-g*x),f%2?.926:.876,.59)),!(f%2)){const M=xn(_,d,f&&f<8?.2:0);(!f||f===8)&&M.addScaledVector(s,(f?1:-1)*g*.29),h.push(this.vertex(M,f&&f<8?.69:.96,.67))}}this.strip(o,l.concat(h[4],c.slice().reverse(),h[0]));for(let f=0;f<4;f++){const u=f*2;this.digit([l[u+1],l[u+2],h[f+1],c[u+2],c[u+1],c[u],h[f],l[u]],e[f],!1)}this.digit([a[0][9],a[0][10],a[1][10],a[2][10],a[2][9],a[2][8],a[1][8],a[0][8]],n,!0),this.fine.length||this.connect()}digit(t,{j:[e,n,s,r],r:o,n:a},l){const c=Hs(e,n),h=Hs(n,s),f=Hs(s,r),u=c.clone().add(h).normalize(),m=h.clone().add(f).normalize(),v=L=>r.clone().addScaledVector(f,o*L),g=[];let p=t;const d=[c,c,u,h,m,f,f,f,f],_=[],x=[];for(let L=8;L>=0;L--){const S=d[L];x[L]=L===8?Tr(a,S).multiplyScalar(this.signs):x[L+1].clone().applyQuaternion(new oi().setFromUnitVectors(d[L+1],S)),_[L]=Tr(S,x[L]).multiplyScalar(this.signs)}const M=this.base[t[0]].p.clone().sub(this.base[t[4]].p),y=Math.atan2(M.dot(x[0]),M.dot(_[0])),w=(L,S,E,D,V)=>{const q=g.length,J=[],tt=y*Math.pow(Math.max(0,1-(q+1)/(l?6:4)),1.7);for(let F=0;F<8;F++){const X=F*D3/8+tt,G=Math.sin(X),b=Math.cos(X),R=b<0?1.055:1,P=o*(F%2?1.16:1.055),H=L.clone().addScaledVector(x[q],G*P*S).addScaledVector(_[q],b*P*E*R);J.push(this.vertex(H,D*(1+.048*b),V-.24*b))}this.strip(p,J),p=J,g.push(J)};w(xn(e,n,l?.34:.32),l?1.15:1.146,l?1.17:1.144,.961,.19),w(xn(e,n,.747),.981,.982,1.012,.16),w(n.clone().addScaledVector(_[2],o*.104),1.163,1.136,.925,.69),w(xn(n,s,.37),.926,.912,.995,.29),w(s.clone().addScaledVector(_[4],o*.069),1.026,1.073,.93,.689),w(xn(s,r,.516),.924,.903,1.02,.51),w(v(0),.985,.92,1.022,.64),w(v(.632),.863,.796,1.012,.81),w(v(.975),.446,.404,1.026,.77);const A=this.vertex(v(1.032),1,.85);if(!this.fine.length)for(let L=0;L<8;L+=2)this.faces.push([p[L],A,p[(L+2)%8],p[L+1]]);this.nails.push({rows:g.slice(5),creases:[g[2],g[4]]})}edge(t,e){return Math.min(t,e)*4096+Math.max(t,e)}connect(){this.hubs=this.base.map(()=>({edges:[],faces:[]})),this.faces.forEach((e,n)=>{const s=[];e.forEach((r,o)=>{const a=e[(o+1)%4],l=this.edge(r,a);this.hubs[r].faces.push(n);let c=this.edgeIndex.get(l);c===void 0?(c=this.edges.length,this.edges.push({a:r,b:a,l:n,r:-1}),this.hubs[r].edges.push(c),this.hubs[a].edges.push(c),this.edgeIndex.set(l,c)):this.edges[c].r=n,s.push(this.base.length+this.faces.length+c)}),this.links.push(s),e.forEach((r,o)=>this.fine.push([r,s[o],this.base.length+n,s[(o+3)%4]]))});const t=this.base.length+this.faces.length+this.edges.length;this.points=Array.from({length:t},()=>ln()),this.normals=this.points.map(()=>ln()),this.colors=this.points.map(()=>ln())}refine(){const t=this.points,e=this.base,n=e.length,s=n+this.faces.length,r=this.lights,o=this.warmth;for(let a=0;a<this.faces.length;a++){const[l,c,h,f]=this.faces[a],u=n+a;t[u].copy(e[l].p).add(e[c].p).add(e[h].p).add(e[f].p).multiplyScalar(.25),r[u]=(e[l].c+e[c].c+e[h].c+e[f].c)*.25,o[u]=(e[l].w+e[c].w+e[h].w+e[f].w)*.25}for(let a=0;a<this.edges.length;a++){const{a:l,b:c,l:h,r:f}=this.edges[a],u=s+a;t[u].copy(e[l].p).add(e[c].p),f>=0?t[u].add(t[n+h]).add(t[n+f]).multiplyScalar(.25):t[u].multiplyScalar(.5),r[u]=(e[l].c+e[c].c)*.5,o[u]=(e[l].w+e[c].w)*.5}for(let a=0;a<n;a++){const{faces:l,edges:c}=this.hubs[a],h=c.length;if(r[a]=e[a].c,o[a]=e[a].w,!h||h!==l.length){t[a].copy(e[a].p);continue}t[a].set(0,0,0);for(const f of l)t[a].add(t[n+f]);for(const f of c){const{a:u,b:m}=this.edges[f];t[a].add(e[a===u?m:u].p)}t[a].multiplyScalar(1/(h*h)).addScaledVector(e[a].p,1-2/h)}}finish(t,e,n){this.refine();const s=this.points,r=this.normals,o=this.colors,a=this.warmth,l=this.lights,c=ln(),h=ln(),f=ln();for(let m=0;m<s.length;m++)l[m]*=t(s[m]),r[m].set(0,0,0);for(const[m,v,g,p]of this.fine)f.crossVectors(c.subVectors(s[g],s[m]),h.subVectors(s[p],s[v])).normalize().multiplyScalar(this.signs),r[m].add(f),r[v].add(f),r[g].add(f),r[p].add(f);for(let m=0;m<s.length;m++){const v=r[m].normalize(),g=a[m],p=s[m],d=Ot(.52+.48*v.y),_=Ot(v.dot(U3)*.82+.18),x=(.261+.337*d+.449*_+.236*Ot(v.dot(N3))**3)*l[m]*e(p,v),M=(.102*_**16+.027*d**6)*x;o[m].set((.576+.047*g)*x+M,(.249-.042*g)*x**1.12+M*.88,(.136-.014*g)*x**1.05+M*.84)}const u=m=>n(s[m],o[m]);for(const[m,v,g,p]of this.fine)u(m),u(v),u(g),u(m),u(g),u(p);if(this.signs>0){const m=(g,p)=>{const d=20+p,_=40+p,x=[.805,.827,.874,.899,.928,.984,1.023,1.07,1.096][g],M=x>1?xn(s[_],s[60+p],x-1):xn(s[d],s[_],x);M.addScaledVector(r[_],[.008,.038,.042,.029,.044,.055,.044,.038,.005][g]);const y=g===2||g===6?ln(.86,.403,.057):g===3||g===8?ln(.188,.013,.009):ln(.602,.038,.028);return{p:M,c:y.multiplyScalar(o[_].x/.578)}};let v=Array.from({length:20},(g,p)=>m(0,p));for(let g=1;g<9;g++){const p=v.map((d,_)=>m(g,_));for(let d=0;d<20;d++){const _=(d+1)%20,x=v[d],M=v[_],y=p[d],w=p[_];n(x.p,x.c),n(M.p,M.c),n(y.p,y.c),n(y.p,y.c),n(M.p,M.c),n(w.p,w.c)}v=p}}for(const{rows:m,creases:v}of this.nails){const g=(_,x)=>this.base.length+this.faces.length+this.edgeIndex.get(this.edge(_,x));for(const _ of v){const x=[_[7],g(_[7],_[0]),_[0],g(_[0],_[1]),_[1]],M=Hs(s[x[0]],s[x[4]]),y=ln(),w=ln();for(let A=0;A<4;A++){const L=x[A],S=x[A+1],E=s[L].clone().addScaledVector(r[L],.0028),D=s[S].clone().addScaledVector(r[S],.0028),V=Tr(M,r[S]),q=E.clone().addScaledVector(V,A?.009:.002),J=D.clone().addScaledVector(V,A===3?.002:.009);this.signs>0&&(t(E),t(D),t(q),t(J)),y.copy(o[L]).multiplyScalar(A?.68:.93),w.copy(o[S]).multiplyScalar(A===3?.93:.68),n(E,y),n(q,y),n(D,w),n(D,w),n(q,y),n(J,w)}}let p=[],d=[];for(let _=0;_<6;_++){const x=m[Math.floor(_/2)],M=m[Math.floor(_/2)+1],y=[],w=[],A=_%2?g(x[0],M[0]):x[0];for(let L=-2;L<=2;L++){const S=L<0?7:1,E=_%2?g(x[S],M[S]):x[S],D=Math.abs(L),V=[.463,.754,.867,.859,.787,.55][_]*D/2,q=xn(r[A],r[E],V).normalize(),J=xn(s[A],s[E],V),tt=.004+(_%2?.004:0)+.014*V*(1-V)*4;J.addScaledVector(q,tt),(_===0||_===5)&&J.addScaledVector(Hs(s[m[0][0]],s[m[3][0]]),(_?1:-1)*(.01-.004*D)),t(J);const F=Ot(.45+.55*q.y),X=.162+o[A].x/.714,G=(_===5?.295:_===4?.079:0)+.081*F**5*(L===-1?1:.25),b=(_===0?.803:_===1?.947:1)*(D===2?.901:1),R=ln(.712+G,.356+G,.264+G).multiplyScalar(X*b);if(y.push(J),w.push(R),_&&L>-2){const P=L+2;n(p[P-1],d[P-1]),n(p[P],d[P]),n(J,R),n(p[P-1],d[P-1]),n(J,R),n(y[P-1],w[P-1])}}p=y,d=w}}}}const Kn=(i=0,t=0,e=0)=>new j(i,t,e),tl=(i,t,e)=>i.clone().lerp(t,e),Vn=(i,t,e)=>{const n=Ot((e-i)/(t-i));return n*n*(3-2*n)},el=9e3;class k3{constructor(){I(this,"pos",new Ie(new Float32Array(9*el),3).setUsage(yi));I(this,"rgb",new Ie(new Float32Array(9*el),3).setUsage(yi));I(this,"paint",new Ie(new Float32Array(12*el),4).setUsage(yi));I(this,"geometry",new Be().setAttribute("position",this.pos).setAttribute("color",this.paint));I(this,"mesh",new xe(this.geometry,new qn({vertexColors:!0,side:Ke})));I(this,"depth",new xe(this.geometry,new qn({colorWrite:!1,side:Ke})));I(this,"contact",Kn());I(this,"joints",[]);I(this,"supports",[]);I(this,"pinch",[]);I(this,"shadows",[]);I(this,"count",0);I(this,"key","");I(this,"revision",0);I(this,"bridgeCount",0);I(this,"grip",Kn());I(this,"arena",0);I(this,"striker");I(this,"rival");I(this,"opticsKey","");I(this,"brace",new Mf(!1));I(this,"hold",new Mf(!0));I(this,"put",(t,e)=>{this.pos.setXYZ(this.count,t.x,t.y,t.z),this.rgb.setXYZ(this.count,e.x,e.y,e.z),this.paint.setXYZW(this.count++,e.x,e.y,e.z,1)});I(this,"surface",t=>{const e=this.floor(t)+8e-4;t.y=Math.max(t.y,e);const n=s=>{const r=t.x-s.x,o=t.y-s.y,a=t.z-s.z,l=Lt+.001,c=r*r+o*o+a*a;if(c<l*l&&c>0){const h=l/Math.sqrt(c);t.set(s.x+h*r,s.y+h*o,s.z+h*a)}};return this.striker&&n(this.striker),this.rival&&n(this.rival),t.y=Math.max(t.y,this.floor(t)+8e-4),.724+.276*Ot((t.y-e)*4)});I(this,"blockers",[]);I(this,"ao",(t,e)=>{let n=0;for(let s=0;s<this.blockers.length;s++){const{p:r,r:o}=this.blockers[s],a=r.x-t.x,l=r.y-t.y,c=r.z-t.z,h=a*a+l*l+c*c;if(h>.92)continue;const f=e.x*a+e.y*l+e.z*c;f>0&&(n+=Math.min(.37,o*o*f/(h*Math.sqrt(h))*.68)*(.92-h))}return 1-Math.min(.43,n)});this.mesh.material.forceSinglePass=!0,this.depth.visible=this.depth.frustumCulled=!1,this.depth.renderOrder=2,this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=3,this.geometry.setDrawRange(0,0)}floor(t){return oe(this.arena,t.x,t.z)}sightline(t,e=!1,n,s=[],r=!1){if(!this.mesh.visible||!n)return;const o=[this.revision,n.x,n.y,n.z,t,+r,+e,...s.flatMap(d=>d.toArray())].join(",");if(this.opticsKey===o)return;this.opticsKey=o;const a=Math.acos(Ot(Math.cos(t),-1,1)),l=[],c=(d,_,x)=>{const M=d.clone().sub(n),y=M.length();M.normalize(),l.push({x:M.x,y:M.y,z:M.z,d:y,size:(y/_)**2,light:x})};r&&c(Kn(0,.022,0),.805,.22);for(const d of s)!this.striker||this.grip.distanceToSquared(d)>1e-4?c(d,.29,.17):a>.23&&c(d,.19,1-.765*Vn(.23,.54,a));const h=this.grip.clone().sub(n),f=h.length();h.normalize();const u=Vn(.28,.72,a),m=1-.205*Vn(.71,1.49,a),v=this.pos.array,g=this.paint.array;let p=!1;for(let d=0,_=3;d<this.count*3;d+=3,_+=4){const x=v[d]-n.x,M=v[d+1]-n.y,y=v[d+2]-n.z,w=h.x*x+h.y*M+h.z*y;let A=m*Vn(.104+.219*u,.357+.421*u,w/f);if(f>11){const S=v[d]-this.grip.x,E=v[d+1]-this.grip.y,D=v[d+2]-this.grip.z;A*=1-Vn(11,14,f)*Vn(36,81,S*S+E*E+D*D)}const L=x*x+M*M+y*y;for(let S=0;S<l.length;S++){const E=l[S],D=E.x*x+E.y*M+E.z*y;if(D<=0||D>=E.d)continue;const V=(L-D*D)*E.size;V>D*D*2.9||(A=Math.min(A,E.light+(1-E.light)*Vn(.53,2.9,V/(D*D))))}A<.995&&(p=!0),g[_]=A}this.paint.needsUpdate=!0,this.depth.visible=p,this.mesh.material.transparent!==p&&(this.mesh.material.transparent=p,this.mesh.material.needsUpdate=!0)}hide(){this.depth.visible=!1,this.mesh.visible&&(this.mesh.visible=!1,this.key="",this.revision++)}shade(t,e,n){this.shadows.push({at:Kn(t.x,this.floor(t)+.01,t.z),r:e,alpha:n})}pose(t,e=!0,n){if(t.tick>=Wa||!e&&t.tick>Te+6){this.hide();return}const{origin:s,s:r}=t;this.arena=t.arena;const o=[t.arena,s.x,s.y,s.z,r.angle,r.power,r.side,r.roll,r.loft,t.tick,+e,n?.x,n?.y,n?.z].join(",");if(o===this.key)return;this.key=o,this.revision++,this.count=0,this.shadows=[],this.joints=[],this.supports=[],this.blockers=[];const a=ac(t),l=so(t),c=Math.sin(r.angle),h=Math.cos(r.angle);this.grip.set(l.x,l.y,l.z),this.striker=t.tick<=Te?this.grip:void 0,this.rival=n?Kn(n.x,n.y,n.z):void 0;const f=Ot((t.tick-Te)/(Wa-Te)),u=e?Vn(.08,.95,f):0,m=Math.sin(Math.PI*Ot(f*2.45))*r.power,v=Kn(h,0,c),g=(ft,ht,_t)=>Kn(h*ft-c*_t,ht,c*ft+h*_t),p=this.floor(Kn(s.x,0,s.z)),d=Kn(s.x,Math.max(p,-.104),s.z),_=(ft,ht,_t)=>g(ft,ht,_t).add(d),x=l.load,M=Ot(l.lift/1.627),y=g(3.48*u,2.62*u,1.63*u),w=(ft,ht,_t)=>{const B=_(ft,0,ht);if(this.rival&&Math.abs(this.rival.y-this.floor(B))<.56){const ut=B.clone().sub(this.rival);ut.y=0,ut.length()<Lt+_t+.045&&(ut.lengthSq()<.002&&ut.copy(v),ut.setLength(Lt+_t+.045),B.x=this.rival.x+ut.x,B.z=this.rival.z+ut.z)}return B.y=this.floor(B)+_t*.692,this.supports.push(B),this.shade(B,_t*2.39,.686*(1-u)),this.supports.length<=3&&this.shade(B,_t*1.132,.83*(1-u)),B.add(y)},A=(ft,ht,_t)=>{this.joints.push(ft);for(let B=1;B<4;B++)this.blockers.push({p:ft[B],r:ht});return{j:ft,r:ht,n:_t.normalize()}},L=Ot(.67*x+.33*M),S=.448*L-.105*m,E=(ft,ht,_t)=>_(ft,ht,_t).add(y),D=(ft,ht,_t)=>E(ft-.085*L,ht+.262*M-.082*m,_t+S),V=(ft,ht,_t)=>E(ft,ht+.048*L,_t+S*.34),q=w(1.018,2.841,.178),J=w(.387,3.007,.186),tt=w(1.465,2.695,.154),F=w(.015,3.871,.226),X=A([D(.897,.974,1.874),V(.847,.55,2.012),E(.846,.191,2.403),q],.178,g(-.243,-.86,-.43)),G=A([D(-.009,.983,2.152),V(-.41,.608,2.191),E(.024,.226,2.696),J],.186,g(-.935,-.23,.133)),b=A([D(1.311,.892,1.991),V(1.261,.542,2.009),E(1.284,.184,2.351),tt],.154,g(.211,-.86,-.12)),R=A([E(.595,.868,3.689+S*.395),E(.399,.615,3.692),E(.21,.394,3.758),F],.226,g(-.33,.596,.716));this.contact.set(a.x,a.y,a.z);const P=this.contact.clone().add(y).add(g(.095*m,.064*m,-.094*m)),H=D(.423,1.097,1.831),O=Ot(1-H.distanceTo(P)/1.77),$=tl(H,P,.404).add(g(-.082,.056+.265*O,.021)),Y=tl(H,P,.743).add(g(-.041,.024+.194*O,.013));$.y=Math.max($.y,this.floor($)+.19),Y.y=Math.max(Y.y,this.floor(Y)+.168);const k=A([H,$,Y,P],.172,g(-.307,.951,.054)),W=(ft,ht,_t,B)=>E(ft-.085*L*B,ht+(.262*M-.082*m)*B,_t+S*B),st=[[W(4.957,2.386,8.43,.05),.994,.783],[W(2.24,1.353,4.865,.248),.813,.645],[W(1.616,1.068,3.949,.426),.711,.461,.86],[W(1.296,1.05,3.594,.552),.812,.476],[W(.969,1.065,3.136,.736),1.008,.516],[W(.79,1.055,2.516,.895),.986,.419]];this.brace.sculpt(st,[b,X,k,G],R,g(-.89,.018,.456).normalize(),g(-.07,.987,-.063).normalize()),this.shade(E(.726,0,3.008),1.255,.503*(1-u));const z=1-Vn(0,.063,r.power),et=Vn(0,Te*.925,t.tick),rt=e?Vn(.017,.999,f):0,Mt=g(-3.69*rt,2.71*rt,1.13*rt),U=(ft,ht,_t)=>g(ft-.814*et-.137*z,ht+.53*et+.08*z,_t-.171*et).add(Mt).add(this.grip),Yt=Ot(-p-.65*l.lift,0,.62),St=(ft,ht,_t)=>U(ft,ht+Yt,_t),Ct=Cf(t),yt=Kn(Ct.x,Ct.y,Ct.z),Vt=g(1,.493,0);Vt.addScaledVector(yt,-yt.dot(Vt)).normalize();const Tt=.165,jt=.143,ge=((Lt+Tt)**2+(Lt+Ln)**2-(Tt+Ln+.033)**2)/(2*(Lt+Tt)*(Lt+Ln));Vt.multiplyScalar(Math.sqrt(1-ge*ge)).addScaledVector(yt,ge);const fe=(ft,ht)=>{const _t=this.grip.clone().addScaledVector(Vt,ft*(Lt+ht));_t.addScaledVector(ft>0?g(-.428,1.028,.18):g(-.913,.516,-.408),et),ft>0&&_t.addScaledVector(v,.367*Math.sin(Math.PI*et)),_t.addScaledVector(Vt,ft*z*.134).add(Mt),_t.y=Math.max(_t.y,this.floor(_t)+ht*.95);const B=_t.clone().sub(this.grip);if(et)B.length()<Lt+ht&&_t.copy(this.grip).add(B.setLength(Lt+ht));else for(let ut=0;ut<5;ut++){const gt=Math.max(B.y,this.floor(_t)+ht*.96-this.grip.y),At=Math.sqrt(Math.max(0,(Lt+ht+z*.134)**2-gt*gt))/Math.max(1e-5,Math.hypot(B.x,B.z));B.set(B.x*At,gt,B.z*At),_t.copy(this.grip).add(B)}return _t},N=fe(-1,jt),T=fe(1,Tt);this.pinch=[T,N];const Q=[];for(let ft=0;ft<3;ft++){const ht=-1.696+ft*.353,_t=.766+ft*.097,B=-.171+.196*ft,ut=ft*.03+x*.052,gt=.136+ft*.014,At=St(ht,_t,B),pt=St(ht+.052,_t-.163-ft*.018,B-.488-ft*.099),ct=St(ht+.052,_t-.47-ft*.039+ut,B-.559-ft*.117),Pt=St(ht-.037,_t-.368-ft*.03+ut*1.33,B-.234-ft*.118);for(const Gt of[pt,ct,Pt])Gt.y=Math.max(Gt.y,this.floor(Gt)+gt*1.12);Q.push(A([At,pt,ct,Pt],gt,g(-.297,-.911,.322)))}const lt=N.clone().add(g(-.173,.315,-.106)),dt=St(-.597,1.019,.216),at=tl(dt,lt,.58).add(g(-.115,.021,-.211)),zt=A([dt,at,lt,N],.171,g(-.64,-.483,-.697)),xt=T.clone().add(g(.168-.312*et,.378-.149*et,.095)),kt=A([St(-.486,1.282,.941),St(.194,.972,.58),xt,T],.199,g(.253,-.285,.944)),Ft=[[St(-6.85,4.937,2.715),.871,.778],[St(-2.996,2.79,1.963),.636,.571],[St(-1.907,2.024,1.384),.499,.352,.883],[St(-1.768,1.81,1.162),.581,.378],[St(-1.465,1.525,.781),.773,.428],[St(-1.277,1.252,.354),.832,.361]];this.hold.sculpt(Ft,[...Q,zt],kt,g(.823,.24,.556).normalize(),g(-.212,.854,-.542).normalize()),this.shade(St(-.819,.25,-.418),1.05,(.262-.127*M)*(1-rt)),this.striker&&this.blockers.push({p:this.grip,r:Lt*1.15});const mt=xt.clone().sub(T),wt=1/mt.lengthSq(),$t=ft=>{const ht=ft.x-T.x,_t=ft.y-T.y,B=ft.z-T.z;if(ht*ht+_t*_t+B*B<.46){const ut=Ot((ht*mt.x+_t*mt.y+B*mt.z)*wt),gt=ht-mt.x*ut,At=_t-mt.y*ut,pt=B-mt.z*ut,ct=gt*gt+At*At+pt*pt,Pt=.225+.018*ut;if(ct<Pt*Pt&&ct>0){const Gt=Pt/Math.sqrt(ct)-1;ft.x+=gt*Gt,ft.y+=At*Gt,ft.z+=pt*Gt}}return this.surface(ft)};if(this.brace.finish($t,this.ao,this.put),this.bridgeCount=this.count,this.hold.finish(this.surface,this.ao,this.put),this.count>this.pos.count)throw Error("Grip geometry budget exceeded");this.geometry.setDrawRange(0,this.count),this.pos.needsUpdate=this.rgb.needsUpdate=this.paint.needsUpdate=!0,this.mesh.visible=!0}}const an=(i=0,t=0,e=0)=>new j(i,t,e),F3=an(0,1,0);function O3(i,t,e,n){const s=t/e>1.03,r=i.current,o=i.world.balls[i.targetIndex],a=Math.hypot(r.x-i.target.x,r.z-i.target.z),l=Ot(1-a/3.25),c=!i.challenge&&i.hunting,h=i.hunting?Ot((1.55-a)*1.6):0,f=c&&o.live&&o.y<.15,u=c||f?Math.max(0,a-3)*(f?.32:r.y<.15?.24:.07):0,m=s?.31:Ot((1.19-t/e)*3.28,.65,2.6),v=5.99-l*.29-h*.43+u+m*.72,g=Math.max(4.83+l*.56+h*.42+m*.83,f?o.y+.59*(v+a):0),p=Math.atan2(g-r.y,v);let d=p+(s?.018:.011)-(n?.028:0)+l*.058+h*.083,_=(s?48:52)+(n?3:0);if(c||i.tossing||i.qualifying){const x=v+a*Math.cos(i.view-i.bearing),M=g-(c||f?o.y:.02),y=Math.atan2(M,x)-Math.asin(Lt/Math.hypot(M,x)),w=p+Math.asin(Lt/Math.hypot(g-r.y,v)),A=1-2*Ot((e<=520?116:e<=680?144:155)/e,.16,.375),L=1-2*Ot((e<=520?65:92)/e,.1,.21);let S=Math.tan(_*Math.PI/360);for(;y+Math.atan(S*A)<w-Math.atan(S*L)&&_<72;)_+=1,S=Math.tan(_*Math.PI/360);d=Ot(d,w-Math.atan(S*L),y+Math.atan(S*A))}return{back:v,h:g,pitch:d,fov:_}}class z3{constructor(t,e=0,n=0){I(this,"scene",new yh);I(this,"tracks",new P3);I(this,"fringe",[new Mi(an(1,0,0),100),new Mi(an(0,0,1),100)]);I(this,"camera",new In(45,1,.04,96));I(this,"engine");I(this,"cpu");I(this,"balls",Array.from({length:6},(t,e)=>M3(e%2)));I(this,"designs",[0,3]);I(this,"lenses",[]);I(this,"painted",-1);I(this,"drawn");I(this,"hand",new k3);I(this,"selected",-1);I(this,"marked",-1);I(this,"shade",y3());I(this,"auras",this.balls.map(()=>new P0(new ou({map:this.shade,transparent:!0,opacity:.6,depthWrite:!1,blending:ol}))));I(this,"fingerShadows",Array.from({length:10},()=>this.shadow(4792362,.31)));I(this,"shadows",this.balls.map(()=>this.shadow(4396326,.66)));I(this,"blurs",this.balls.map(()=>this.shadow(4530214,.39)));I(this,"circles",this.balls.map((t,e)=>this.ring(tc[e%2],.28,.311)));I(this,"posts",[mf(),mf()]);I(this,"path",new I0(new oo(.041,8,6),new qn({color:16774350,depthTest:!1,transparent:!0,depthWrite:!1}),224));I(this,"cursor",this.ring("#fff4ce",.21,.245));I(this,"point",an());I(this,"face",an());I(this,"focus",an());I(this,"direction",0);I(this,"dust",new I3);I(this,"last",this.balls.map(()=>an()));I(this,"flash",this.ring("#ffffd6",.29,.329));I(this,"flashAge",0);I(this,"prevPhase","");I(this,"lastTurn",0);I(this,"ratio",1);I(this,"width",0);I(this,"h",0);I(this,"time",0);I(this,"arena",-1);I(this,"skin",0);I(this,"canvas");I(this,"env");I(this,"tour",!1);I(this,"motion");I(this,"motionEnabled",!0);I(this,"frozen",!1);this.canvas=t;const s=t.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"});s&&(this.engine=new wg({canvas:t,context:s,alpha:!1,antialias:!0})),this.engine&&(this.engine.localClippingEnabled=!0),this.engine?.setPixelRatio(Math.min(devicePixelRatio||1,1.65)),this.setArena(e),this.setStrikers(n,3),this.path.frustumCulled=!1,this.path.count=0,this.path.renderOrder=4,this.cursor.visible=!1,this.cursor.renderOrder=5,this.scene.add(this.tracks.mesh,this.hand.depth,this.hand.mesh,...this.fingerShadows,...this.balls,...this.auras,...this.shadows,...this.blurs,...this.posts,...this.circles,this.path,this.cursor,this.flash,this.dust.mesh),this.resize()}setArena(t){if(t===this.arena)return;if(this.env){for(const s of this.env.children)s instanceof xe&&(s.material.map?.dispose(),s.material.dispose(),s.geometry.dispose());this.scene.background instanceof qe&&this.scene.background.dispose(),this.scene.remove(this.env),this.cpu=void 0}this.env=new yh,this.motion=S3(this.env,t),this.motion.enabled=this.motionEnabled,this.arena=t,this.tracks.clear(t),this.dust.clear(),this.scene.add(this.env);const[,e,n]=this.env.children.filter(s=>s instanceof xe);if(this.engine)for(const s of[e,n])s.material.clippingPlanes=this.fringe;this.scene.background=this.env.background,this.scene.fog=this.env.fog,this.canvas.setAttribute("aria-label",je[t].name+" court in "+(this.engine?"WebGL 2":"Canvas mode")),this.engine||(this.cpu=new w3(this.canvas,this.env,t)),this.resize()}setStrikers(t,e,...n){for(const[s,r]of[t,e,...n].entries()){if(this.lenses[s]&&this.designs[s]===r)continue;this.designs[s]=r;const o=ee[r],a=kg(r,384,!1);this.lenses[s]?.dispose();const l=new bc(a);l.colorSpace=cn,r>=20&&(l.minFilter=Nn,l.generateMipmaps=!1),this.lenses[s]=l;const c=this.balls[s].material.uniforms;c.painted.value=1,c.lens.value=l,c.tint.value.set(o.shell),c.vein.value.set(o.core),this.auras[s].material.color.set(o.core)}}shadow(t,e){const n=new xe(new Jr(1,1),new qn({map:this.shade,color:t,opacity:e,transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n}ring(t,e,n){const s=new xe(new wc(e,n,54),new qn({color:t,transparent:!0,depthWrite:!1,side:Ke}));return s.rotation.x=-Math.PI/2,s}resize(){this.width=innerWidth,this.h=innerHeight,this.ratio=this.width/this.h,this.camera.aspect=this.ratio,this.cpu?.resize(this.width,this.h),this.engine?.setSize(this.width,this.h,!1),this.camera.updateProjectionMatrix()}plot(t,e=!1,n=!1){if(this.cpu&&(this.cpu.path=t,this.cpu.good=e,this.cpu.short=n),this.path.count=Math.min(t.length,224),this.cursor.visible=!n&&!!t.length,!t.length)return;const s=new Me;for(let o=0;o<this.path.count;o++){const a=t[o],l=n?1.22-.8*o/this.path.count:1.08;this.path.setMatrixAt(o,s.makeScale(l,l,l).setPosition(a.x,a.y-.068,a.z))}this.path.instanceMatrix.needsUpdate=!0;const r=t[t.length-1];this.cursor.position.set(r.x,oe(this.arena??0,r.x,r.z)+.035,r.z),this.path.material.color.set(e?10092473:16773573),this.cursor.material.color.copy(this.path.material.color)}kick(t,e){this.burst({kind:"wall",at:e,force:1.3+t*2.2},!0)}burst(t,e=!1){if(!this.motionEnabled||this.frozen)return;const n=t.kind==="glass";!e&&(n||t.force>2.6)&&(this.flashAge=.214,this.flash.position.set(t.at.x,oe(this.arena,t.at.x,t.at.z)+.045,t.at.z),this.flash.material.color.set(n?"#fffde8":"#ffd78d")),this.dust.spawn(t,this.arena,e)}screen(t,e){const n=an(t.x,e,t.z).project(this.camera);return{x:(n.x+1)*this.width/2,y:(1-n.y)*this.h/2,visible:n.z<1&&n.z>0}}draw(t,e,n){this.time+=e,this.tracks.update(this.frozen?0:e,!!this.engine);const s=this.ratio>1.03,r=!t,o=t?.phase==="rolling"&&(t.flick?.tick??Te+1)>Te||t?.phase==="knockout"||t?.phase==="report"||t?.phase==="pass"||t?.phase==="end",a=t&&this.lastTurn!==t.turn,l=this.camera;let c=44,h=1;if(n){const p=n.world.balls[n.active],d=n.world.balls[n.target],_=n.view-.48,x=d.live?Math.min(32,Math.hypot(d.x-p.x,d.z-p.z)):0,M=3.12+x*(s?.87:1.17),y=3.36+x*.48,w=.32+.16*Ot((x-5)/6);this.face.set(p.x+(d.live?w:0)*(d.x-p.x),.11,p.z+(d.live?w:0)*(d.z-p.z)),this.point.copy(this.face).add(an(-Math.sin(_)*y,M,Math.cos(_)*y)),c=s?45:52}else if(!t&&this.tour)this.lastTurn=0,this.point.set(s?1.01:.22,s?3.3:3.15,s?6.15:7.01),this.point.multiplyScalar(be),this.face.set(0,.36,-5.92*be),c=s?52:62;else if(t){const p=t.current;(a||!o)&&(this.direction=t.view);const d=Math.sin(this.direction),_=-Math.cos(this.direction);if(this.lastTurn=t.turn,o){const x=t.world.balls[t.targetIndex],M=t.resetting&&t.claim?t.line(t.next):t.hunting&&x.live?x:ce,y=Math.hypot(p.x-M.x,p.z-M.z),w=Math.abs((M.x-p.x)*_-(M.z-p.z)*d);let A=Math.max(y*1.17+3.7,w/this.ratio*1.22+2.15),L=p.x*.51+M.x*.49,S=p.z*.51+M.z*.49;if(!t.challenge&&t.turn<=t.sets.length&&t.phase==="report"){let V=ce.z*d-ce.x*_,q=V,J=ce.z*_+ce.x*d,tt=J;for(const G of t.world.balls)if(G.live){const b=G.z*d-G.x*_,R=G.z*_+G.x*d;V=Math.min(V,b),q=Math.max(q,b),J=Math.max(J,R),tt=Math.min(tt,R)}const F=(V+q)*.5,X=(J+tt)*.5;L=X*d-F*_,S=X*_+F*d,A=Math.max(12,(J-tt)*1.19+4,(q-V+2.3)/this.ratio*1.1)}const E=Ot(A,t.phase==="knockout"?5.65:7.95,55);this.point.set(L-d*4.28,E,S-_*4.28),this.face.set(L,0,S),c=s?53:57;const D=t.phase==="rolling"?Ot(t.ticks/32):1;h=1-Math.exp(-e*(1.6+3.8*D*D*(3-2*D)))}else{const x=O3(t,this.width,this.h,this.arena),{back:M,h:y,pitch:w}=x,A=!s&&t.tossing?Ot(-.23*p.x,-.62,.62):0;this.point.set(p.x-d*M+A,y,p.z-_*M),this.face.copy(this.point).add(an(d*4,-Math.tan(w)*4,_*4)),c=x.fov,this.prevPhase&&this.prevPhase!=="home"&&(h=1-Math.exp(-e*8.1))}}else{this.lastTurn=0;const p=s?-.88:-.35,d=s?1.87:2.04,_=this.arena?s?.231:.369:s?.27:.44,x=s?5.05:5.92;this.point.set(p+(this.cpu?0:Math.sin(this.motion.clock*.2)*.067),d,x),this.face.copy(this.point).add(an(0,-Math.tan(_)*4,-4)),c=s?44:53}this.motionEnabled||(h=1),this.prevPhase=t?.phase||"home",l.position.lerp(this.point,h),this.focus.lerp(this.face,h),l.fov+=(c-l.fov)*h,l.lookAt(this.focus),l.updateProjectionMatrix(),l.updateMatrixWorld();const f=n??t,u=f?.world.balls[t instanceof kn?t.nearest(t.active):1-(f?.active??0)],m=n?n.flick:t?.phase==="aim"?io(t.current,this.drawn??{angle:t.view,power:0,side:0,roll:0,loft:0},u?.live?u:void 0,this.arena):t?.phase==="rolling"||t?.phase==="knockout"?t.flick:void 0;m?this.hand.pose(m,this.motionEnabled,u?.live?u:void 0):this.hand.hide();for(const[p,d]of this.fingerShadows.entries()){const _=this.hand.shadows[p];d.visible=this.hand.mesh.visible&&!!_,d.visible&&(d.position.copy(_.at),d.material.opacity=_.alpha*this.hand.mesh.material.opacity,d.scale.set(_.r*2.9,_.r*2.3,1))}this.selected=n?.active??t?.striker??-1,this.marked=n?.target??(t?.hunting?t.targetIndex:-1),this.motion.enabled=this.motionEnabled,this.motion.advance(this.frozen?0:e,!!this.cpu,l.position.z);const v=Math.floor(this.motion.clock*12);for(const[p,d]of this.balls.entries()){const _=(n??t)?.world.balls[p],x=this.shadows[p],M=this.blurs[p],y=this.circles[p],w=!!(r?!this.tour&&p<2:_?.live),A=this.auras[p],L=this.designs[p];if(d.visible=x.visible=M.visible=w,A.visible=w&&L>=20,y.visible=w&&!n&&!r,!w)continue;if(v!==this.painted&&L>=20){const F=this.lenses[p];ho(F.image,L,v/12,0,!1),F.needsUpdate=!0}const S=r?s?(p?.435:.588)*(this.h<=570?.91:1):(p?.314:.401)*(this.h<=700?.91:1):Lt,E=S/Lt;if(_){d.position.set(_.x,_.y,_.z);const F=m&&this.selected===p&&m.tick<Te?so(m):null;if(F&&d.position.set(F.x,F.y,F.z),!n&&t?.resetting&&t.claim?.from===p&&t.phase==="report"){const G=t.line(p),b=this.motionEnabled?Ot((1.78-t.time)/1.17):1;d.position.lerp(an(G.x,G.y,G.z),b*b*(3-2*b)),d.position.y+=Math.sin(Math.PI*b)*1.24}const X=an().subVectors(d.position,this.last[p]);if(n)d.quaternion.copy(n.pose[p]);else if((!m||p!==this.selected||m.tick>Te)&&X.lengthSq()<.24&&X.lengthSq()>1e-7){const G=an().crossVectors(F3,X).normalize();d.rotateOnWorldAxis(G,X.length()/Lt)}!n&&!_.out&&this.motionEnabled&&!_.vy&&wi(_)>2.15&&_.y<oe(this.arena??0,_.x,_.z)+Lt+.04&&!this.frozen&&this.dust.spawn({kind:"drop",at:_,force:.51},this.arena,!1,!0)}else{if(s){const F=Math.min(this.ratio,2.8);d.position.set((p?.145:.58)*F*(p?1:1.18)-.88,S,(p?1.27:2.16)-(this.h<=570?.23:0))}else d.position.set(p?-.51:.035,S,(p?1.46:2.13)-(this.h<=700?.29:0));d.position.y+=oe(this.arena,d.position.x,d.position.z),d.rotation.set(p?.155:-.13,(p?.12:-.63)+Math.cos(this.motion.clock*.26)*.17,p?-.94:.34)}d.material.uniforms.tilt.value=d.rotation.z+.36*d.rotation.y,A.position.copy(d.position),A.scale.setScalar(S*(r?3.38:2.96)),A.material.opacity=(r?.71:.42)+.09*Math.sin(this.motion.clock*2),d.scale.setScalar(E),this.last[p].copy(d.position);const{x:D,z:V}=d.position,q=oe(this.arena,D,V);x.position.set(D,q+.014,V),M.position.set(D+S*.63,q+.012,V+S*.31),x.scale.set(S*2.65,S*2.23,1),M.scale.set(S*4.45,S*2.75,1),x.material.opacity=.76*Ot(1-(d.position.y-S-q)*1.23,.23,1),m&&p===this.selected&&m.tick<=Te?y.position.set(m.origin.x,oe(this.arena??0,m.origin.x,m.origin.z)+.029,m.origin.z):y.position.set(D,q+.029,V);const J=-an(D,q,V).applyMatrix4(l.matrixWorldInverse).z,tt=Ot((p===this.marked?17:13)*J/(.3*this.h*l.projectionMatrix.elements[5]),1,3.5);y.scale.setScalar(Math.max(tt,p===this.selected?1.23+Math.sin(this.motion.clock*4)*.041:p===this.marked?1.18:1.04)),y.material.opacity=o?.95:.86,y.material.color.set(t instanceof kn?Ql[p]:p===this.selected?"#ffdf5d":tc[p%2])}m&&this.hand.sightline(m.s.angle-(n?.view??t.view),!!n,l.position,this.balls.filter(p=>p.visible).map(p=>p.position),!!(t?.tossing||t?.qualifying)&&!n),this.painted=v,this.posts.forEach((p,d)=>{const _=(n??t)?.world.posts[d];p.visible=!!_,_&&(p.position.set(_.x,.29+oe(this.arena,_.x,_.z),_.z),p.scale.set(_.r,1,_.r))}),(!this.motionEnabled||!t||n)&&((this.flashAge>0||this.dust.mesh.visible)&&this.dust.clear(),this.flashAge=0);const g=this.frozen?0:e;if(this.flashAge-=g,this.flash.visible=this.flashAge>0,this.flash.material.opacity=.62*Ot(this.flashAge/.214),this.flash.scale.setScalar(.84+(.214-this.flashAge)*6.6),this.dust.update(g,this.arena,l,!!this.engine),this.engine)for(const[p,d]of["x","z"].entries()){const _=l.position[d],x=this.fringe[p];x.normal[d]=_>0?-1:1,x.constant=Math.abs(_)>Jn+.07?Jn:100}this.engine?.render(this.scene,l),this.cpu?.render(this,!!n||!!o&&t?.phase!=="end"||l.position.distanceTo(this.point)>.01)}}const B3={press:.056,flick:.118,glass:.208,bank:.143,land:.134,pebble:.085,sink:.305,claim:.29,win:.71},Vs=24e3;function H3(){let i=1317;return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/2147483648-1)}function V3(i){const t=new Float32Array(Math.round(Vs*(i==="grit"?1.37:B3[i]))),e=H3();if(i==="grit"){let r=0;for(let o=0;o<t.length;o++)r=Math.abs(e())>.965?Math.abs(e()):r*.89,t[o]=e()*(.16+.61*r);return t}function n(r,o,a,l,c=0,h=0){let f=0,u=0;const m=Math.round(Vs*r);for(let v=m;v<Math.min(t.length,m+Vs*l*7);v++){const g=(v-m)/Vs,p=Math.exp(-g/l),d=1+c*(1-Math.exp(-4*g/l));u+=2*Math.PI*o*d/Vs,f+=h*(e()-f),t[v]+=a*Math.min(1,g*1700)*p*(h?f:Math.sin(u))}}const s=(r,o,a)=>{n(r,1738*o,.49*a,.024,.013),n(r,3583*o,.24*a,.019,-.008),n(r,4881*o,.096*a,.012),n(r,791*o,.37*a,.009,-.083),n(r,0,.29*a,.004,0,.86)};switch(i){case"press":n(0,418,.49,.008,-.33),n(0,0,.51,.006,0,.31);break;case"flick":n(0,0,.74,.021,0,.36),n(.002,401,.66,.014,-.59),n(.006,177,.46,.025,-.37),n(.002,1990,.14,.006,-.06);break;case"glass":s(0,1,1),n(.014,2577,.11,.032);break;case"bank":n(0,371,.53,.021,-.16),n(0,0,.83,.023,0,.59),n(.003,974,.22,.011,-.35);break;case"land":n(0,0,1,.025,0,.28),n(.001,238,.53,.017,-.48);break;case"pebble":n(0,0,.55,.007,0,.81),n(0,1148,.42,.009,-.09),n(.009,693,.29,.011,-.13);break;case"sink":n(0,0,.66,.051,0,.16),n(.009,346,.56,.042,-.58),n(.074,219,.37,.045,-.38),n(.081,0,.48,.029,0,.22);break;case"claim":s(0,.82,.68),s(.078,1.17,.46),n(.101,2745,.19,.039);break;case"win":n(0,0,.47,.12,0,.105),n(.017,210,.48,.056,-.47);for(const[r,o,a]of[[.036,.89,.74],[.094,1.13,.48],[.127,.86,.34],[.22,1.26,.49],[.287,1.06,.29],[.403,.79,.22]])s(r,o,a);n(.21,0,.38,.085,0,.17),n(.218,2991,.08,.084);break}for(let r=0;r<t.length;r++)t[r]=Math.tanh(t[r])*Math.min(1,(t.length-1-r)/100);return t}const G3=[[695,.066,1],[1080,.074,.84],[1310,.08,.76],[552,.056,.7],[776,.052,1.1],[975,.073,1.18]];function W3(i,t){let e=0,n=0,s=0;for(const h of i){if(!h.live||h.out||Math.abs(h.vy)>.03||h.y>oe(t,h.x,h.z)+Lt+.009)continue;const f=wi(h);f>e&&(e=f,n=h.x,s=h.z)}const[r,o,a]=G3[t],l=t===1?xs(n,s):t===3?sr(n,s)*.75:0,c=Ot((e-.16)/8);return{gain:o*c*(1-.45*l),hz:r*(.53+.76*c)*(1-.54*l),pitch:a*(.72+.55*c)}}const $3={press:.07,flick:.075,land:.095,bank:.066,pebble:.1,glass:.053,sink:.19,claim:.16,win:.68};class X3{constructor(){I(this,"ctx");I(this,"volume");I(this,"grit");I(this,"filter");I(this,"bed");I(this,"cache",new Map);I(this,"live",new Set);I(this,"after",new Map);I(this,"mixAt",0);I(this,"muted",!1);I(this,"hidden",!1)}buffer(t){let e=this.cache.get(t);if(!e){const n=V3(t);e=this.ctx.createBuffer(1,n.length,Vs),e.getChannelData(0).set(n),this.cache.set(t,e)}return e}unlock(){if(!(this.muted||this.hidden))try{if(!this.ctx){const t=globalThis.AudioContext??window.webkitAudioContext;if(!t)return;const e=this.ctx=new t({latencyHint:"interactive"});this.volume=e.createGain(),this.volume.gain.value=.62,this.volume.connect(e.destination),this.filter=e.createBiquadFilter(),this.filter.type="bandpass",this.filter.frequency.value=680,this.filter.Q.value=.73,this.grit=e.createGain(),this.grit.gain.value=0,this.filter.connect(this.grit),this.grit.connect(this.volume)}this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}catch{}}quiet(t=this.hidden){if(this.hidden=t,!this.ctx||!this.volume)return;const e=this.ctx.currentTime;this.volume.gain.value=this.muted||t?0:.62;for(const n of this.live)n.stop();this.live.clear(),this.after.clear(),this.bed?.stop(),this.bed=void 0,this.mixAt=0,this.grit&&(this.grit.gain.cancelScheduledValues(e),this.grit.gain.value=0)}toggle(){this.muted=!this.muted,this.quiet()}roll(t,e=0){if(!this.grit||!this.filter||!this.ctx||this.muted||this.hidden)return;const n=this.ctx.currentTime;if(t&&n<this.mixAt)return;this.mixAt=n+.032;const s=t&&W3(t,e);if(!s?.gain){this.bed&&(this.grit.gain.setTargetAtTime(0,n,.016),this.bed.stop(n+.075),this.bed=void 0);return}if(!this.bed){const r=this.bed=this.ctx.createBufferSource();r.buffer=this.buffer("grit"),r.loop=!0,r.connect(this.filter),r.start()}this.grit.gain.setTargetAtTime(s.gain,n,.032),this.filter.frequency.setTargetAtTime(s.hz,n,.035),this.bed.playbackRate.setTargetAtTime(s.pitch,n,.035)}play(t,e=1,n=1,s=0){const r=this.ctx;if(!r||!this.volume||this.muted||this.hidden||e<=0)return;const o=r.currentTime+s;if(o<(this.after.get(t)??-1)||this.live.size>=9)return;this.after.set(t,o+$3[t]);const a=r.createBufferSource(),l=r.createGain();a.buffer=this.buffer(t),a.playbackRate.value=n,l.gain.value=Ot(e),a.connect(l),l.connect(this.volume),this.live.add(a),a.onended=()=>{this.live.delete(a),a.disconnect(),l.disconnect()},a.start(o)}impact(t,e){const n=Ot((t.force-.09)/7);if(n)if(t.kind==="glass")this.play("glass",.17+.7*Math.sqrt(n),.93+.13*n);else if(t.kind==="wall")this.play("bank",.12+.52*n,.89+.15*n);else{const s=e===1||e===2||e===3;this.play("land",(.19+.55*n)*(s?.78:1),s?.83:1.09)}}}const gs=-2;function q3(i,t,e,n,s,r){if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t)||i.active&&i.pointer!==gs)return!1;i.active||i.begin(gs,e*.5,n*.42);const o=Math.hypot(i.dx,i.dy),a=(o?Math.atan2(-i.dx,i.dy):0)+(+(t==="ArrowRight")-+(t==="ArrowLeft"))*(r?.25:1)*Math.PI/180,l=Ot((o?o/s:.48)+(+(t==="ArrowUp")-+(t==="ArrowDown"))*(r?.005:.02),.08,1);return i.move(gs,i.x-Math.sin(a)*l*s,i.y+Math.cos(a)*l*s),!0}function Du(i,t){return Math.min(258,Math.max(104,Math.min(i,t)*.36))}class Y3{constructor(){I(this,"pointer",-1);I(this,"x",0);I(this,"y",0);I(this,"dx",0);I(this,"dy",0)}get active(){return this.pointer!==-1}begin(t,e,n){return this.active?!1:(this.pointer=t,this.x=e,this.y=n,this.dx=this.dy=0,!0)}move(t,e,n){return this.pointer!==t?!1:(this.dx=e-this.x,this.dy=n-this.y,!0)}shot(t,e,n,s,r){const o=Math.hypot(this.dx,this.dy);return{angle:t+Math.atan2(-this.dx,this.dy),power:o<7?0:Ot(o/e),side:n,roll:s,loft:r}}cancel(t=this.pointer){return this.pointer!==t?!1:(this.pointer=-1,this.dx=this.dy=0,!0)}}function Uu(i,t){const e=Math.hypot(i,t),n=e<.13?0:1/Math.max(1,e);return{side:i*n,roll:t*n}}function j3(i,t){return t?i.slice(1,18):i.slice(1)}function Z3(i,t){return i==="local"?"off":["daily","lesson","trial"].includes(i)||t===0?"full":t===1?"short":"off"}function K3(i,t,e=0){return[.49,.7,.91,1.12,1.33].map(n=>{const s=i.x+n*Math.sin(t.angle),r=i.z-n*Math.cos(t.angle);return{...i,x:s,z:r,y:oe(e,s,r)+Lt}})}function J3(i,t,e){const n=Z3(i.mode,i.opponent?.level??t),s=e.power>=.04&&i.phase==="aim"&&!i.ai,r=s&&n==="full"?Nf(i.world,i.striker,e):void 0,o=!!r&&!i.tossing&&e.power>.04&&(i.hunting?r.targets.length>0&&(!i.challenge||r.beforeHit):r.pot&&i.spinReady(e.side)),a=s?i.tossing?"Toss power":r?i.spinReady(e.side)?o?i.hunting?"Strike":"Pot":r.entered&&!i.hunting?"Rim out":r.banked?"Bank":"Power":"Add spin":"Power":"Drag to aim",l=s?r?j3(r.path,i.tossing):n==="short"?K3(i.current,e,i.world.arena):[]:[];return{label:a,good:o,path:l,elastic:s&&n==="full",short:n!=="full"||i.tossing}}const Yn=ot("street");ot("app").innerHTML=Hg;const Fe=new X3,Ae=new Y3,Wr=new p3;let $r,Ks=!1;try{Ks=localStorage.getItem("gotya-lesson")==="done"}catch{}function Nu(){Ks=!0;try{localStorage.setItem("gotya-lesson","done")}catch{}}const ku=()=>Wg(Nt.arena,Nt.gold,!Nt.round&&!Ks,we.enabled),Ua=(i="")=>Gg(Fe.muted,Wr.supported,Wr.enabled,hn,i);function ec(i){i.isTrusted&&Fe.unlock()}for(const i of["pointerdown","touchend","keydown"])document.addEventListener(i,ec,{capture:!0,passive:!0});const we=new d3(()=>Nt,Q3,_i);let Nc=null;try{Nc=localStorage.getItem("gotya-v1")}catch{}let Nt=new Mu(Nc);const nn=new r3;Fe.muted=Nt.muted;const Bt=new z3(Yn,Nt.arena,Nt.lineup[0]),Fu=matchMedia("(prefers-reduced-motion: reduce)");let Xr=null;try{Xr=localStorage.getItem("gotya-scenery")}catch{}function kc(){Bt.motionEnabled=Xr===null?!Fu.matches:Xr==="on",Vg(Bt.motionEnabled)}Fu.addEventListener?.("change",kc);kc();const qr=ot("arc");let bt=null,hn=!1,os,Bi=1,Pr=0,jn=-1,Si=0,Ei=0,nc=Nc,Ar=0,Ni="bag",Ne=Se();function uo(){try{const i=localStorage.getItem("gotya-v1");i&&i!==nc&&(Nt=new Mu(i),nc=i)}catch{}}function Qn(){const i=Nt.encode();try{localStorage.setItem("gotya-v1",i),nc=i}catch{}}let Va=[3,4,6];function eo(){Bt.setStrikers(Nt.lineup[0],3)}function ir(){bt&&t3(bt,Bt.motionEnabled,bt.opponent?.level??Bi)}eo();Qn();ku();yu(Fe.muted);function Fc(){ot("dot").style.left=50+Si*39+"%",ot("dot").style.top=50-Ei*39+"%",ot("spinLabel").textContent=Math.abs(Si)>.23?Si<0?"Left":"Right":Ei>.13?"Topspin":Ei<-.13?"Backspin":"Spin"}function ta(){jn=-1,Si=Ei=0,qr.value="25",ot("arcVal").textContent="25%",Fc(),Qe()}function ki(i,t=0,e=0,n,s){hn=!1,Xs=0,os=void 0,ta(),nn.skip(),ot("watch").hidden=!0,bt=new Bf(i,t,e,n,s,s?Nt.leg(s):0,Nt.lineup,i==="local"?Va:void 0),Bt.setStrikers(bt.sets[0][0],bt.sets[1][0]),Bt.tour=!1,Bt.prevPhase="",Bt.lastTurn=0;const r=bt.opponent?.arena??bt.daily?.arena??Nt.arena;bt.setCourt(r),Bt.setArena(r),Bt.tracks.clear(),Fe.quiet(),xi=0,Yr=performance.now(),nn.frames=[],Bt.flashAge=0,Bt.dust.clear(),$r=new Lu(bt,0,Fe,Wr,Bt),ir(),Yn.focus({preventScroll:!0})}let Lr=!1;function Q3(i,t,e){if(bt!==i&&(bt=i,hn=!1,Bt.tour=!1,Bt.setArena(t.arena),Bt.setStrikers(i.sets[0][0],i.sets[1][0],...i.sets.slice(2).map(s=>s[0])),Bt.prevPhase="",Bt.lastTurn=0,nn.frames=[],nn.skip(),Bt.flashAge=0,Bt.dust.clear(),Bt.tracks.clear(),$r=new Lu(i,we.me,Fe,Wr,Bt),ot("hud").classList.remove("practice")),!e)return;Lr=!1,xi=0,Yr=performance.now(),ta(),Fe.roll();const n=$r?.settled();i.phase==="end"&&(we.results(nn.fromRoom(t)),n&&Eu())}function Oc(){if(bt instanceof kn){Qe();return}!bt||bt.phase==="end"||bt.phase==="pass"||hn||(hn=!0,Qe(),Fe.quiet(),Lc(bt))}function Ou(){hn=!1,ot("modal").hidden=!0,ot("hud").inert=!1}function _i(){(we.ws||we.key)&&we.clear(),Bt.tracks.clear(),$r=void 0,bt=null,hn=!1,ta(),nn.skip(),Fe.quiet(),Bt.tour=!1,uo(),eo(),Bt.setArena(Nt.arena),ku()}function zc(){nn.skip(),ot("watch").hidden=!0,ot("modal").hidden=!1,ot("modal").querySelector('button[data-do="watch"]')?.focus({preventScroll:!0})}function yf(i){Bt.tour=!0,Bt.setArena(i),$g(i)}ot("app").addEventListener("click",i=>{const t=i.target.closest("button[data-do]");if(!t||t.disabled)return;const e=t.dataset.do,n=e.startsWith("net")||e==="friends";if(!(n&&!we.enabled)){if(uo(),ec(i),e==="settings"){Ua();return}if(e==="pauseMenu"&&bt&&hn){Lc(bt);return}if(e==="skipLesson"&&bt?.mode==="lesson"){Nu(),_i();return}if(e==="touch"){Wr.toggle(),Ua("touch");return}if(e==="motion"){Xr=Bt.motionEnabled?"off":"on";try{localStorage.setItem("gotya-scenery",Xr)}catch{}kc(),Ua("motion");return}if(e==="sound"){Fe.toggle(),ec(i),yu(Fe.muted),Nt.muted=Fe.muted,Qn(),t.classList.contains("choice")&&Ua("sound"),Fe.muted||Fe.play("press",.34);return}if(Fe.play("press",.21),n){Qe(),we.action(e);return}if(bt instanceof kn&&e==="bitta"){Ae.active||(we.move(),Qe());return}if(!(bt instanceof kn&&!["skip","watch"].includes(e))){if(!bt&&e.startsWith("pin")){we.picking||(Nt.arena=Number(e.at(-1)),Qn(),Bt.tour=!1);return}if(!bt&&e.startsWith("playAt")){Nt.arena=Number(e.at(-1)),Qn(),Bt.tour=!1,Bt.setArena(Nt.arena),jo(Bi,Pr,Nt,!Ks&&!Nt.round);return}if(e==="home"){_i();return}if(e==="rotate"){n3();return}if(!bt&&e==="guestSetup"){rf(Va);return}if(!bt&&/^(guest|lead)[012]$/.test(e)){const s=Number(e.at(-1)),r=e.startsWith("guest"),o=r?Va:Nt.lineup;[o[0],o[s]]=[o[s],o[0]],r?rf(Va):(Qn(),eo(),jo(Bi,Pr,Nt,!Ks&&!Nt.round));return}if(!bt||bt.phase==="end"){if(e==="continueHunt"&&bt?.hunt){if(bt.hunt.day!==Se()){_i(),Ni="hunts",La(Nt,Ne=Se(),"The visiting rivals changed.");return}Nt.leg(bt.hunt)<bt.hunt.legs&&ki("hunt",0,0,Ne,bt.hunt);return}if(e==="bag"){Ni="bag",Zo(Nt,Ar);return}if(e==="shop"){Ni="shop",Ko(Nt,Ne=Se());return}if(e==="awards"){Ni="awards",s3(Nt);return}if(e==="hunts"){bt&&_i(),Ni="hunts",La(Nt,Ne=Se());return}if(e.startsWith("tier")){Ar=Number(e.slice(4)),Zo(Nt,Ar);return}if(e.startsWith("inspect")){const s=Number(e.slice(7));Ar=ee[s].tier,e3(Nt,s,Ni,Ne);return}if(e.startsWith("wear")){const[s,r]=e.slice(4).split("-").map(Number);Nt.outfit(r,s)&&(Qn(),eo(),Ni="bag",Zo(Nt,Ar,ee[s].name+" equipped · "+(r?"Bank "+r:"Striker")));return}if(/^(buy|offer|trade)/.test(e)){if(Ne!==Se()){Ko(Nt,Ne=Se(),"New stock arrived. Please review the offer.");return}const s=Number(e.match(/\d+$/)[0]),r=qi(Ne);if(e.startsWith("offer")&&Nt.spare(s)>=r.cost){i3(Nt,Ne,s);return}const o=e.startsWith("buy"),a=o?Nt.buy(s,Ne):e.startsWith("trade")&&Nt.trade(s,r.trade,Ne);a&&Qn();const l=o?s:r.trade;Ko(Nt,Ne,a?ee[l].name+" added · Owned ×"+Nt.owned[l]:"Offer unavailable. Check your balance and equipped copies.");return}if(/^hunt\d+$/.test(e)){if(Ne!==Se()){La(Nt,Ne=Se(),"New visitors arrived.");return}const s=Gr(Ne)[Number(e.slice(4))];s&&Nt.leg(s)<s.legs&&ki("hunt",0,0,Ne,s);return}}if(e==="watch"&&bt?.phase==="end"&&nn.start()){ot("hud").hidden=!0,ot("modal").hidden=!0,ot("watch").hidden=!1,Fe.quiet(),Bt.tracks.clear(),Bt.dust.clear(),Bt.flashAge=0,ot("watch").querySelector("button")?.focus({preventScroll:!0});return}if(e==="skip"){zc();return}if((!bt||bt.phase==="end")&&e==="cup"){Xg(Nt);return}if((!bt||bt.phase==="end")&&e==="cupStart"){Nt.stage===jr.length&&(Nt.newCup(),Qn()),ki("cup",Nt.stage);return}if(e==="daily"){qg(Nt);return}if(e.startsWith("day")){ki("daily",0,0,e.slice(3));return}if(!bt){if(e==="arenas"){Dc(Nt,Nt.arena,Ne=Se());return}if(e.startsWith("visit")){yf(Number(e.at(-1)));return}if(e==="prev"||e==="next"){yf((Bt.arena+(e==="prev"?5:1))%6);return}if(e==="use"){Nt.arena=Bt.arena,Qn(),_i();return}}if(e==="learn"){jg(Nt.lineup);return}if(e==="trials"){Yg(Nt.stars);return}if(e.startsWith("trial")){ki("trial",Number(e.at(-1)));return}if(e==="play"){ki("solo");return}if(e==="lesson"||e==="local"){ki(e);return}if(e==="bitta"&&bt&&hr()&&!Ae.active&&jn===-1&&bt.takeBitta()){Qe(),ir();return}if(e==="pause"){Oc();return}if(e==="resume"){Ou();return}if(e==="ready"&&bt?.phase==="pass"){bt.ready(),ta(),ir();return}if((e==="again"||e==="restart")&&bt){if(bt.hunt&&(bt.hunt.day!==Se()||Nt.leg(bt.hunt)===bt.hunt.legs)){_i(),Ni="hunts",La(Nt,Ne=Se());return}ki(bt.mode,bt.trial,e==="again"&&bt.timed?1-bt.starter:bt.starter,bt.daily?.day,bt.hunt);return}e.startsWith("level")&&(Bi=Number(e.at(-1))),e.startsWith("style")&&(Pr=Number(e.at(-1))),(e==="solo"||e.startsWith("level")||e.startsWith("style"))&&(bt&&_i(),jo(Bi,Pr,Nt,!Ks&&!Nt.round))}}});qr.oninput=()=>{ot("arcVal").textContent=qr.value+"%"};function Bc(){return Ae.shot(bt.view,Du(innerWidth,innerHeight),Si,Ei,bt?.tossing?Number(qr.value)/100:0)}function Qe(){Ae.cancel(),ot("keyPower").textContent="",ot("tip").hidden=!1,ot("power").hidden=!0,ot("elastic").hidden=!0,Bt.plot([]),Bt.drawn=void 0}function Hc(i){if(bt instanceof kn){we.move(i),Qe();return}!bt||hn||!bt.shoot(i)||(nn.begin(bt,Bt.balls.map(t=>t.quaternion)),Qe(),ir())}function Vc(){if(!Ae.active||!bt||bt.phase!=="aim")return;const i=Bc(),t=J3(bt,Bi,i);Bt.drawn=i;const{label:e,good:n}=t;ot("tip").hidden=!0,ot("power").hidden=!1,ot("landing").textContent=e,ot("strength").textContent=Math.round(i.power*100)+"%",Ae.pointer===gs&&(ot("keyPower").textContent=e+" "+ot("strength").textContent),ot("power").classList.toggle("good",n),ot("fill").style.width=i.power*100+"%";const s=ot("elastic");s.hidden=!t.elastic,s.style.left=Ae.x+"px",s.style.top=Ae.y+"px",s.style.width=Math.hypot(Ae.dx,Ae.dy)+"px",s.style.transform="rotate("+Math.atan2(Ae.dy,Ae.dx)+"rad)",Bt.plot(t.path,n,t.short)}function hr(){return bt&&!hn&&bt.phase==="aim"&&!bt.ai&&(!(bt instanceof kn)||we.mine)}Yn.onpointerdown=i=>{!hr()||i.button!==0||jn!==-1||(Ae.pointer===gs&&Qe(),Ae.begin(i.pointerId,i.clientX,i.clientY)&&(Yn.focus({preventScroll:!0}),Yn.setPointerCapture(i.pointerId),Vc()))};Yn.onpointermove=i=>{Ae.move(i.pointerId,i.clientX,i.clientY)&&Vc()};Yn.onpointerup=i=>{if(!Ae.move(i.pointerId,i.clientX,i.clientY)||!hr())return;const t=Bc();Qe(),t.power>=.04&&Hc(t)};Yn.onlostpointercapture=Yn.onpointercancel=i=>{i.pointerId===Ae.pointer&&Qe()};Yn.oncontextmenu=i=>i.preventDefault();const Wi=ot("spin");function zu(i){const t=Wi.getBoundingClientRect(),e=Uu((i.clientX-t.left-t.width/2)/(t.width*.4),(t.top+t.height/2-i.clientY)/(t.height*.4));Si=e.side,Ei=e.roll,Fc()}Wi.onpointerdown=i=>{!hr()||Ae.active||jn!==-1||(jn=i.pointerId,Wi.setPointerCapture(i.pointerId),zu(i))};Wi.onpointermove=i=>{jn===i.pointerId&&zu(i)};Wi.onlostpointercapture=Wi.onpointerup=Wi.onpointercancel=i=>{jn===i.pointerId&&(jn=-1)};Wi.onkeydown=i=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," "].includes(i.key)||!hr()||Ae.active)return;i.preventDefault();const t=Uu(Si+ +(i.key==="ArrowRight")*.25-+(i.key==="ArrowLeft")*.25,Ei+ +(i.key==="ArrowUp")*.25-+(i.key==="ArrowDown")*.25);Si=i.key===" "?0:t.side,Ei=i.key===" "?0:t.roll,Fc()};window.onkeydown=i=>{if(!(i.defaultPrevented||i.metaKey||i.altKey||i.ctrlKey)){if(i.key==="Tab"&&Ae.pointer===gs&&Qe(),i.key==="Tab"&&!ot("modal").hidden){const t=Array.from(ot("modal").querySelectorAll('button:enabled,input:enabled,summary,[tabindex="0"]')).filter(n=>n.offsetWidth>0),e=t.indexOf(document.activeElement);t.length&&(i.shiftKey?e<=0:e===t.length-1)&&(i.preventDefault(),t[i.shiftKey?t.length-1:0].focus());return}if(hr()&&jn===-1&&ot("modal").hidden&&(i.target===Yn||i.target===document.body)){if(q3(Ae,i.key,innerWidth,innerHeight,Du(innerWidth,innerHeight),i.shiftKey)){i.preventDefault(),Vc();return}if(i.key==="Enter"&&Ae.pointer===gs){i.preventDefault();const t=Bc();Qe(),t.power>=.04&&Hc(t);return}}i.key==="Escape"&&(nn.running?zc():Ae.active?Qe():we.picking?we.lobby():bt instanceof kn?bt.phase==="end"?we.action("netLeave"):we.connected&&we.action(we.confirming?"netResume":"netOptions"):we.s?we.action("netLeave"):hn&&bt&&document.querySelector(".preferences")?Lc(bt):hn?Ou():!bt||bt.phase==="end"?_i():Oc())}};window.onresize=()=>{Qe(),jn=-1,Bt.resize()};window.onblur=()=>{Qe(),jn=-1};document.onvisibilitychange=()=>{Fe.quiet(document.hidden),document.hidden&&Oc(),Yr=performance.now()};let Yr=performance.now(),nl=0,xi=0,Xs=0;function tv(i){if(Qe(),Fe.roll(),Xs=0,os=void 0,i.phase==="aim"&&ta(),i.phase==="rolling"&&i.resetting&&nn.begin(i,Bt.balls.map(t=>t.quaternion)),ir(),i.phase==="pass"&&Jg(i),$r?.settled(),i.phase==="end"){uo();const t=Nt.record(i,i.receipt,Bi,Bt.arena);Qn(),Zg(i,Nt,t),i.mode==="lesson"&&Nu()}}function Bu(i){requestAnimationFrame(Bu);const t=Ot((i-Yr)/1e3,0,1);Yr=i,Ru(i,t,Bt.motionEnabled&&!document.hidden);const e=bt;if(Bt.frozen=hn||document.hidden||!!e&&!nn.running&&(e.phase==="pass"||e.phase==="end"),nn.running){const s=nn.sample(t,Bt.tracks.sample);Bt.draw(e,t,s),nl=i,nn.running||zc();return}if(e instanceof kn)if(e.phase==="aim"){e.time=Math.max(0,e.time-t);const s=ot("clock");s&&of(s,e.time)}else if(e.phase==="rolling"&&!Lr){for(xi+=t;xi>=Xe&&(Lr=e.motion(),xi-=Xe,!(Lr||e.flick?.tick===Te)););Fe.roll(Lr?void 0:e.world.balls,Bt.arena)}else e.phase==="report"&&(e.time=Math.max(0,e.time-t));else if(e&&!hn&&e.phase!=="end"){for(e.phase==="aim"&&e.ai&&(Xs+=t,os||(e.bitta&&e.takeBitta()&&ir(),os=dd(e,e.opponent?.level??Bi,e.opponent?.style??Pr,(Nt.round+1)*277+e.turn*907)),Bt.drawn={...os,power:os.power*Ot((Xs-.39)/.59)},Xs>=1.14&&(Xs=0,Hc(os))),xi+=t;xi>=Xe;){const s=e.phase;if(e.advance(Xe),xi-=Xe,(s==="rolling"||s==="knockout")&&nn.capture(e),e.phase!==s){tv(e),xi=0;break}if(s==="rolling"&&e.flick?.tick===Te)break}e.phase==="aim"&&e.timed&&of(ot("clock"),e.time),e.phase==="rolling"&&Fe.roll(e.world.balls,Bt.arena)}if(!e&&!ot("modal").hidden)return;const n=i-nl;(!e||hn||e.phase==="end"||e.phase==="pass")&&n<(Bt.cpu?65:32)||Bt.cpu&&n<30&&e?.flick?.tick!==Te||(e?.phase==="aim"&&!e.ai&&!Ae.active&&(Bt.drawn=e instanceof kn&&!we.mine?void 0:{power:0,angle:e.view,side:Si,roll:Ei,loft:e.tossing?Number(qr.value)/100:0}),Bt.draw(e,Math.min(.2,n/1e3)),nl=i)}we.init();requestAnimationFrame(Bu);setInterval(()=>{!ot("modal").hidden&&document.querySelector(".card.atlas")&&Ne!==Se()&&(Ne=Se(),uo(),Dc(Nt,we.picking?we.s.arena:Nt.arena,Ne,we.picking))},5e3);
