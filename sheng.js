'use strict';
/* ---- 狌狌: 其状如禺而白耳，伏行人走。 知往而不知来。 a golden ape with white ears, red eyes, a long tail, and a gourd it should have left alone.
   what you do to it twice it has seen before: it catches that, and hands it back. so do something else.
   first on its knuckles, then on its hind legs with a brush like yours, then drunk, with everything it learned gone ---- */
const shGrp=o=>{const a=P.act,A=a&&a.A;if(o.el||o.exec)return null;if(!A||A.a===undefined)return WPN[run.w].z;if(a.sp)return'技';if(a.g==='CR'||a.g==='CH')return'蓄';if(A.air||A.plunge)return'空';if(a.g==='UP')return'挑';if(a.g==='DN')return'扫';return WPN[run.w].z};
const shM=e=>{if(!e.mem){e.mem=[];e.cnt={};e.rec=[];e.seq=[];e.nb=0}return e};
Object.assign(FT,{sheng:{hp:460,d:15,s:9,r:30,cy:50,big:1,wt:4,pm:160,ex:3,mini:1,fig:1,wp:'none',top:92,topF:e=>e.cn>0?114:88,ph:[[1,'伏行人走'],[.66,'其状如禺'],[.3,'知往不知来']],
 exTop:e=>[e.F.J.head[0],e.F.J.head[1]-16*e.sc],
 parts:e=>{const J=e.F.J,s=e.sc;return[[J.hip[0],J.hip[1],15*s],[J.chest[0],J.chest[1],17*s],[J.head[0],J.head[1],11*s]]},
 bot:e=>e.act&&e.act.k==='zhi'?0:undefined,
 guard:(e,o)=>{shM(e);if(e.act&&e.act.zo&&o.stag)o.stag*=1.5;if(o.exec)return null;if(e.zh)return zhGuard(e,o);if(e.cn>1)return null;const g=shGrp(o);if(!g)return null;const a=P.act||e,new_=a!==e.la,z=e.act;e.la=a;if(new_)e.seen=T;
  if(z&&/daze|turn|fall/.test(z.k))return null;
  // 接: it has seen this one
  if(e.mem.includes(g)){if(new_){FX.say(e.x,e.y-150*e.sc,'接',1,1.35);SND.play('clash',.7,.8,pan(e.x),.3);e.ct_=T;if(!z||z.n!=='XS'&&!(z.go||z.c&&z.u>=z.A.a)){e.seq=[];if(e.tr)e.tr.end();shStart(e,{n:'XS',tell:.44})}}e.F.kick({ax:180,cP:-120});return{block:1}}
  if(new_){const w=g===WPN[run.w].z,need=w?5:3;e.cnt[g]=(e.cnt[g]||0)+1;for(const k in e.cnt)if(k!==g)e.cnt[k]=max(0,e.cnt[k]-.34);
   // 愣: and this one it has not
   if(e.mem.length&&T>(e.dz||0)&&!(z&&(z.go||z.c&&z.u>=z.A.a))){e.dz=T+3;e.seq=[];e.tr.end();e.F.gl=0;e.act={k:'daze',t:0,l:.62,go:1};e.F.blend(30);FX.say(e.x,e.y-150*e.sc,'愣',4,1.3);SND.play('growl',.5,1.9,pan(e.x));o.dmg=Math.round(o.dmg*1.6)}
   if(e.cnt[g]>=need){e.cnt[g]=0;e.mem.push(g);if(e.mem.length>(e.cn>0?2:1))e.mem.shift();e.mt=T;FX.say(e.x,e.y-150*e.sc,'记住了',1,1.15);SND.play('coin',.6,.8);FX.ring(e.x,e.y-60*e.sc,120,14,.3)}}
  return null},
 over:(e,y)=>{if(!e.mem||!e.hi||y===undefined)return;const n=e.mem.length,b=1+.5*max(0,1-(T-(e.mt||0))*3);e.mem.forEach((g,i)=>{const x=e.x+(i-(n-1)/2)*40;GL.putr(FXS.disc,x,y-44,0,.46*b,.46*b,.92,HX('#b8261c'));GL.putr(text(g,24,2),x,y-44,0,b)})}}});
Object.assign(BNAME,{sheng:['狌狌','其状如禺而白耳，伏行人走']});COINS.sheng=28;SCX.sheng=1.42;ALT[0].push('sheng');HIP.sheng=1.45;
LORE.sheng=['《山海经·南山经》：有兽焉，其状如禺而白耳，伏行人走，其名曰狌狌，食之善走。《淮南子》：猩猩知往而不知来。','同一路招用上几下它就记住了，头顶会写出来，再用就被接住。换一路打，它会愣住。它不识字，写字它学不会。'];
/* ---- how it holds itself. on its knuckles; and upright ---- */
const APQ={x:0,y:28,hY:24,hP:48,cY:28,cP:56,cR:0,nY:26,nP:-10,nR:0,aa:-90,ar:0,wr:20,wt:0,ax:10,ay:-38,az:11,gw:0,lx:-1,ly:-38,lz:-11,la:-80,px:-17,pp:18,pz:8,qx:4,qz:-8,vy:18},
 APU={x:-1,y:38,hY:34,hP:10,cY:44,cP:20,cR:0,nY:34,nP:-2,nR:0,aa:-82,ar:0,wr:0,wt:0,ax:3,ay:-27,az:21,gw:0,lx:5,ly:-28,lz:-18,la:-60,px:-14,pp:0,pz:9,qx:13,qz:-9,vy:12},
 APB={...APU,cP:16,aa:-62,ar:22,wr:-80,wt:-14,ax:2,ay:-6,az:11,lx:17,ly:-14,lz:-12,la:-30};
HOME.sheng=G2(APQ);HOME.shengU=G2(APU);HOME.shengB=G2(APB);
/* its own strokes: long arms, swung from the shoulder. each written twice, once to end on its knuckles, once on its feet */
for(const[s,B]of[['',APQ],['u',APU]]){
 MO['XA'+s]=anim(.60,[[0,{}],[.12,{...B,y:34,x:-7,hY:50,hP:18,cY:92,cP:12,nY:26,nP:-8,ax:-20,ay:20,az:20,lx:16,ly:-24,lz:-9,px:-19,pp:26,qx:14},'o'],[.18,{x:13,y:31,hY:8,hP:34,cY:-20,cP:42,ax:36,ay:-10,az:4,lx:-10,ly:-22,qx:25,px:-27,pp:44},'q'],[.24,{cY:-58,ax:18,ay:-30,az:-18},'l'],[.36,{}],[.60,B]],{a:.13,b:.25,limb:'R',mv:[[0,0],[.11,80],[.13,640],[.22,220],[.30,0]]});
 MO['XB'+s]=anim(.60,[[0,{}],[.12,{...B,y:35,x:-4,hY:-16,hP:16,cY:-76,cP:14,nY:20,nP:-8,lx:-16,ly:22,lz:-18,ax:12,ay:-24,az:12,px:-17,pp:22,qx:17},'o'],[.18,{x:14,y:31,hY:36,hP:32,cY:56,cP:40,lx:36,ly:-9,lz:-2,ax:-8,ay:-20,qx:26,px:-26,pp:42},'q'],[.24,{cY:92,lx:16,ly:-30,lz:18},'l'],[.36,{}],[.60,B]],{a:.13,b:.25,limb:'L',mv:[[0,0],[.11,80],[.13,640],[.22,220],[.30,0]]});
 MO['XC'+s]=anim(.74,[[0,{}],[.15,{...B,y:43,x:-5,hP:-8,cP:-18,nP:-26,nY:20,cY:34,ax:4,ay:36,az:9,lx:4,ly:36,lz:-9,px:-13,pp:22,qx:12},'o'],[.22,{x:13,y:26,hP:46,cP:66,nP:4,ax:33,ay:-20,az:8,lx:33,ly:-20,lz:-8,qx:24,px:-26,pp:46},'q'],[.40,{}],[.74,B]],{a:.17,b:.25,limb:'R',big:1,mv:[[0,0],[.15,60],[.17,560],[.24,160],[.3,0]]})}
MO.XS=anim(.55,[[0,{}],[.10,{...APU,y:36,x:-6,hP:4,cP:2,hY:44,cY:80,nY:26,ax:-12,ay:16,az:18,lx:20,ly:-6,lz:-8},'o'],[.15,{x:15,hY:8,cY:-6,cP:24,ax:38,ay:4,az:2,lx:-8,ly:-10,qx:27,px:-24,pp:38},'q'],[.23,{cY:-30,ax:34,ay:-6},'l'],[.36,{}],[.55,APU]],{a:.10,b:.21,limb:'R',mv:[[0,0],[.09,60],[.11,700],[.2,120],[.24,0]]});
MO.XT=anim(.92,[[0,{}],[.20,{...APQ,y:22,cP:66,nP:0,ax:20,ay:-42,az:7,lx:18,ly:-42,lz:-6},'o'],[.34,{}],[.52,{y:42,x:-6,hP:-8,cP:-20,nP:-18,ax:-6,ay:35,az:10,lx:-6,ly:35,lz:-10,px:-16,pp:18,qx:14},'io'],[.60,{x:12,y:33,hP:26,cP:42,nP:0,ax:35,ay:4,az:8,lx:33,ly:2,lz:-8,qx:24,px:-24,pp:42},'q'],[.72,{}],[.92,APQ]]);
/* in the air, stretched out with both hands ahead; and the belly flop */
const APJ=G2({...APQ,y:38,hP:60,cP:70,nP:-6,ax:30,ay:6,az:12,lx:30,ly:2,lz:-12,px:-24,py:14,pp:60,qx:-14,qy:10,qp:60}),APF=G2({...APU,y:40,rot:80,hP:4,cP:-6,nP:-34,ax:10,ay:26,az:26,lx:10,ly:24,lz:-26,px:-8,py:8,pp:40,qx:8,qy:10,qp:40,vy:4}),
 APD=G2({...APU,y:12,rot:84,vx:0,vy:0,hP:0,cP:-4,nP:-16,nR:30,ax:6,ay:22,az:22,lx:10,ly:26,lz:-22,px:-4,py:-28,pp:46,qx:6,qy:-26,qp:46}),APS=G2(DOWNP_()),APK=G2({...APU,y:36,x:-4,hP:-6,cP:-18,nP:-52,cY:52,nY:44,ax:0,ay:-26,az:20,lx:17,ly:28,lz:3,px:-16,qx:16});
function DOWNP_(){return{y:12,rot:-86,vx:0,vy:0,hP:0,cP:-8,nP:-8,cY:58,hY:50,px:4,py:-26,pp:40,qx:11,qy:-20,qp:44,aa:120,ar:0,ax:-14,ay:20,az:24,lx:-6,ly:22,lz:-24,gw:0}}
const shStart=(e,c)=>{const M=MO[c.n];startAct(e,{n:c.n,pre:c.pre,tell:c.tell,d:c.d||1,nx:null,red:0});e.act.cp=c.cp;e.act.dr=c.dr;if(c.cp&&M)strokeSay(e,M)};
const strokeSay=(e,A)=>{if(A.stroke){FX.say(e.x+e.f*(e.zh?88:30),e.y-(e.zh?124:150)*e.sc,A.stroke,1,e.zh?1.35:1.1);e.nm_=FX.n[FX.n.length-1]}};
/* the hero's last strokes, in its own hand */
const shKeep=(e,a)=>{const A=a.A;if(!A||A.a===undefined||!A.id||/^EX|^GP|^X/.test(A.id))return;const q=A.air||A.plunge?{n:'JUMP',st:A.stroke}:a.g==='CR'?{n:A.id,pre:kitOf('CH')}:A.cast?{n:CHAIN[run.w][0]}:{n:A.id};q.w=run.w;q.g=shGrp({});q.t=T;e.rec.push(q);if(e.rec.length>7)e.rec.shift();(e.past||(e.past=[])).push(q);if(e.past.length>9)e.past.shift()};
/* 知往不知来: too drunk to learn, it still remembers. it scratches its head, looks back over its shoulder, and there he is, three times over, in red ink, doing what he did last. then it does the same.
   what he has used in the last ten seconds it knows, and catches; anything else it never saw coming */
const ZHT=[.70,.17,.12],ZHP={cY:96,cP:8,cR:-9,nY:140,nP:-6,nR:-14,ax:-6,ay:26,az:-6,lx:2,ly:-16,lz:-17},ZHQ={cY:84,nY:66,nP:-12,ax:-6,ay:26,az:-6,lx:6,ly:26,lz:2},ZHR={aa:160,ar:10,wr:0,wt:0};
function zhPlan(e){const L_=(e.past||[]).filter(q=>T-q.t<10),M=L_.filter((q,i)=>!i||q.n!=='JUMP'||L_[i-1].n!=='JUMP').slice(-3),ks=[],w=run.w;for(let i=0;M.length<3;i++)M.push({n:CHAIN[w][i%CHAIN[w].length],w,g:WPN[w].z});for(const q of[...L_].reverse().concat(M))if(ks.length<3&&!ks.includes(q.g))ks.push(q.g);return{M,ks,i:0}}
function zhShade(e,q,i){const A=q.n==='JUMP'?MO.A3:MO[q.n];if(!A)return;const lo=lock?lock[0]+26:-1e9,hi=lock?lock[1]-26:1e9,sp=cl(((e.f>0?e.x-lo:hi-e.x)-78)/3,20,66),fl=x=>{const g=colY(x,e.y-60);return g!==null&&abs(g-e.y)<120};let w=82+i*sp;while(w>30&&!fl(cl(e.x-e.f*w,lo,hi)))w-=18;const x=cl(e.x-e.f*w,lo,hi),y=(fl(x)?colY(x,e.y-60):e.y)-(q.n==='JUMP'?52:0),F=new Figure('hero','brush',q.w);F.f=e.f;F.wind=0;Object.defineProperty(F,'tn_',{get:()=>ZHT,set(){}});F.snap(P.F.P);F.update(.01,x,y,e.f,F.T);F.play(A,60);
 shades.push({x,y,f:e.f,F,n:0,k:0,t:0,l:9,out:0,wait:1,zh:e,act:{A:{...A,waves:0,multi:null},t:0,hit:{has:()=>1,add(){},clear(){}},w:0,sub:-1}});FX.ink(x,y-50,-PI/2,7,220,{sp:2.4,c:HX('#b8261c')});SND.play('cut',.4,1.1+i*.15,pan(x))}
/* it is over, one way or the other: the brush goes, and so does he */
function zhEnd(e){const F=e.F;e.zh=null;e.mem=[];e.seq=[];for(const s of shades)if(s.zh===e)s.l=min(s.l,s.t+.14);if(e.cn>1&&F.wp!=='none'){F.wp='none';FX.ink(F.J.haR[0],F.J.haR[1],-PI/2,14,380,{sp:2});SND.play('wood',.6,.8,pan(e.x));F.blend(20)}}
function zhGuard(e,o){const g=shGrp(o),Z=e.zh;if(!g)return null;const a=P.act||e,n=a!==e.la;e.la=a;
 if(!Z.ks.includes(g)){if(e.nm_)e.nm_.t=max(e.nm_.t,.84);zhEnd(e);if(e.tr)e.tr.end();e.F.gl=0;e.F.fopen=0;e.act={k:'daze',t:0,l:1.95,go:1,tell:0,zo:1};e.vx=0;e.F.blend(34);e.F.kick({cP:-260,nP:-300});FX.say(e.x,e.y-150*e.sc,'不知来',4,1.7);SND.play('growl',.9,1.9,pan(e.x));SND.play('gong',.5,1.5,pan(e.x),.3);slowmo(.25,.26);shove(-e.f,.3,2);o.dmg=Math.round(o.dmg*1.6);e.po=min(e.pm-1,e.po+e.pm*.30);return null}
 if(n){e.seen=T;if(!e.mem.includes(g)){e.mem.push(g);e.mt=T}FX.say(lp(e.x,P.x,.5),e.y-96*e.sc,'接',1,1.2);SND.play('clash',.7,.8,pan(e.x),.3)}e.F.kick({ax:180,cP:-120});return{block:1}}
BEAST.sheng=(e,h)=>{const F=e.F,TT=F.T,dx=P.x-e.x,ad=abs(dx),dy=P.y-e.y,Df=df(),n_=e.cn|0,S=e.sc,W_=22,G_=1750,tm=(n_?.94:1)*(1-.045*(run.df||0));shM(e);F.lift=e.gr&&!e.act&&n_===1?1:0;F.wl=9;F.home_=n_===0?HOME.sheng:n_===1?HOME.shengB:HOME.shengU;e.home=F.home_;
 const fin=()=>{shFace(e,h);F.update(h,e.x,e.y,e.f,TT);e.tr.update(T)},still=o=>{e.vx=0;walk(e,h,W_,{g:G_,...o})};
 if(e.aw)yaoHi(e);if(e.st==='spawn')e.st='idle';if(P.act!==e.pa){e.pa=P.act;if(P.act&&e.aw&&ad<640)shKeep(e,P.act)}F.drk=lp(F.drk||0,n_>1?1:0,min(1,h*2));F.dk=0;
 if(chTurn(e,h,k=>{e.mem=[];e.cnt={};e.seq=[];if(k===2){e.rec=[];e.nuF=e.nuN=1}},{p:e.due===2?1.7:1.3,l:e.due===2?2.1:1.7})){const a=e.act;still();const n=a.n,u=a.go?a.t-a.tell:0;
  if(!a.go){TT.set(n===2?HOME.shengU:HOME.sheng);TT[PX.y]-=6;TT[PX.cP]+=12;TT[PX.x]+=sin(T*60)*.8}
  else if(n===1){// up on its hind legs, drumming; then it finds a brush
   TT.set(HOME.shengU);const b=u*15,l=cl(u*5);TT[PX.y]=41;TT[PX.cP]=lp(20,-14,l);TT[PX.hP]=0;TT[PX.nP]=-34*l;const q=sin(b);if(u<.95){TT[PX.ax]=8;TT[PX.ay]=-2+max(0,q)*13;TT[PX.az]=8+max(0,q)*15;TT[PX.lx]=8;TT[PX.ly]=-2+max(0,-q)*13;TT[PX.lz]=-8-max(0,-q)*15;const k=sgn(q);if(k!==a.bt){a.bt=k;SND.play('stamp',.7,.7,pan(e.x),.2);shove(0,.3,0);FX.ring(e.x+e.f*14,e.y-70*S,70,9,.18)}}else{if(!a.pen){a.pen=1;F.wp='brush';F.pen=run.w;F.tf=0;F.wpts=null;F.blend(24);SND.play('cut',.7,.9,pan(e.x));SND.play('cloth',.6,.9);puffAt(e.x+e.f*30,e.y-60*S);FX.say(e.x,e.y-152*S,WPN[run.w].n,1,1.3)}TT.set(HOME.shengB);TT[PX.aa]=70;TT[PX.ar]=26;TT[PX.wr]=12;TT[PX.ay]=6}}
  else{TT.set(u<.35?HOME.shengU:APK);if(F.wp!=='none'){F.wp='none';FX.ink(F.J.haR[0],F.J.haR[1],-PI/2,16,420,{sp:2});SND.play('wood',.6,.8,pan(e.x));F.blend(20)}F.dk=u>.25?1:0;if(u>.45){TT[PX.nP]+=sin(u*16)*4;if((a.gp=(a.gp||0)-h)<0){a.gp=.34;SND.play('gulp',.8,rnd(.8,1),pan(e.x));for(let i=0;i<3;i++)FX.add({s:'drop',x:F.J.head[0]+e.f*8,y:F.J.head[1],vx:e.f*rnd(20,120),vy:-rnd(0,160),g:900,k0:rnd(.12,.24),k1:.05,l:.5,c:HX('#d9a24a'),z:1})}}}
  fin();return}
 if(e.zh&&(e.broken>0||e.st==='hurt'||!e.act||e.act.k!=='zhi'&&!e.act.c))zhEnd(e);
 if(e.broken>0||e.st==='broken'){e.st='broken';e.act=null;e.seq=[];still({fr:6});TT.set(KNEEL);for(const[k,v]of[['ax',14],['ay',-26],['az',14],['ar',0],['lx',12],['ly',-26],['lz',-14]])TT[PX[k]]=v;TT[PX.nP]+=sin(T*5)*6;yaoStars(e,h,92*S);if(e.broken<=0&&!e.exq){e.st='idle';e.cd=.6;F.blend(12)}fin();return}
 if(e.st==='hurt'){e.act=null;e.seq=[];still({fr:6});TT.set(e.home);recoil(TT,e);if(e.t>e.dur){e.st='idle';e.cd=max(e.cd,.35);F.blend(18)}fin();return}if(/stun|air|down|rec/.test(e.st))e.st='idle';
 let a=e.act;
 if(a){const k=a.k;
  // strokes, its own or stolen
  if(a.c){if(a.cp){armOpen(F,a.A,a.u);if(a.t<a.tell)e.f===sgn(dx)||ad<30||turnFoe(e,sgn(dx))}
   action(e,h,dx,ad,false);if(e.act===a&&a.dr){const q=sin(a.t*13)*7*(a.t<a.tell?1:.3);TT[PX.cR]+=q;TT[PX.nR]-=q}if(a.A.limb&&!a.cf&&a.u>=a.A.a+.02){a.cf=1;const l=limbAt(F.J,a.A.limb)[1];clawFx(l[0]+e.f*10,l[1],e.f,.62*S)}
   if(!e.act&&e.st!=='hurt'&&e.st!=='broken'){F.fopen=0;if(e.st==='rec')e.st='idle';const q=e.seq.shift();if(q&&!P.dead){if(q.w&&q.w!==F.pen){F.pen=q.w;F.tf=0;F.wpts=null;F.wh=[]}shStart(e,q)}else{e.seq=[];e.cd=[.5,.55,.35][n_]*rnd(.8,1.3)*Df.cd;e.nb++;if(e.zh){zhEnd(e);e.act={k:'daze',t:0,l:1.1,go:1,tell:0}}}}
   else if(e.act&&e.act!==a)e.act=null;fin();return}
  a.t+=h;
  if(k==='zhi'){const Z=e.zh,J=F.J;
   if(!a.i){still();if(ad>14&&sgn(dx)!==e.f&&a.t<a.tell*.3)turnFoe(e,sgn(dx));const u=cl(a.t/a.tell),b=ss(0,.16,u)*(1-ss(.86,1,u)),w=sin(a.t*38);
    if(!a.s){a.s=1;F.blend(18);FX.say(e.x-e.f*(54+20*Z.ks.length),e.y-128*S,'知往',0,1.4);SND.play('growl',.6,1.6,pan(e.x))}
    while(Z.i<3&&u>.12+Z.i*.18){const q=Z.M[Z.i];zhShade(e,q,Z.i++);if(!e.mem.includes(q.g)){e.mem.push(q.g);e.mt=T}}
    TT.set(HOME.shengU);TT[PX.y]-=4*b;TT[PX.cY]=lp(44,ZHP.cY,b);TT[PX.cP]=lp(20,ZHP.cP,b);TT[PX.cR]=ZHP.cR*b;TT[PX.nY]=lp(34,ZHP.nY,b)+6*sin(a.t*6);TT[PX.nP]=ZHP.nP*b;TT[PX.nR]=ZHP.nR*b+2*w;TT[PX.ax]=lp(3,ZHP.ax,b)+1.6*w*b;TT[PX.ay]=lp(-27,ZHP.ay,b)+2.4*sin(a.t*38+1)*b;TT[PX.az]=lp(21,ZHP.az,b);TT[PX.lx]=ZHP.lx;TT[PX.ly]=ZHP.ly;TT[PX.lz]=ZHP.lz;
    if((a.z=(a.z??.12)-h)<0){a.z=.16;SND.play('paper',.35,1.8,pan(e.x))}
    if(u>=1){a.i=1;a.t=0;a.go=1;for(const g of Z.ks)if(!e.mem.includes(g))e.mem.push(g);F.wp='brush';F.pen=Z.M[0].w;F.tf=0;F.wpts=null;F.wh=[];F.blend(26);puffAt(J.haR[0],J.haR[1]);SND.play('cut',.7,.9,pan(e.x))}fin();return}
   // as straight at him as it can manage
   const q=Z.M[0],rg=q.n==='JUMP'?400:q.w==='bian'?240:q.pre?270:160;if(ad<rg&&a.t>.04||a.t>.85||P.dead){const L_=Z.M.map((r,i)=>({n:r.n,pre:r.pre,w:r.w,cp:1,dr:1,tell:(i?.34:.46)*tm,d:i?.9:1.05})),f=L_.shift();e.seq=L_;shStart(e,f);fin();return}
   if(sgn(dx)!==e.f&&ad>14)turnFoe(e,sgn(dx));e.vx=e.f*lp(140,470,cl(a.t/.2));hopUp(e,230);if(e.hop>0){e.hop-=h;e.vx=e.hv}walk(e,h,W_,{g:G_,edge:1});e.ph=(e.ph+abs(e.vx)*h/(STRIDE*F.sc*.80)+1)%1;TT.set(HOME.shengB);runPose(TT,e.ph,.85);for(const i of ARMS)TT[i]=HOME.shengB[i];for(const q in ZHR)TT[PX[q]]=ZHR[q];TT[PX.cP]+=16;TT[PX.cR]=9*sin(a.t*11);TT[PX.nP]-=10;if(Math.random()<h*22)FX.dust(e.x,e.y,-e.f,1,.8);fin();return}
  if(k==='daze'){still();TT.set(e.home);TT[PX.nR]=22*sin(a.t*9);TT[PX.nP]=-14;TT[PX.cP]-=14;TT[PX.lx]=16;TT[PX.ly]=16;TT[PX.lz]=6;if(a.zo){const w=sin(a.t*5.4);TT[PX.y]-=9;TT[PX.x]=-7+3*w;TT[PX.rot]=7*w;TT[PX.cY]=ZHQ.cY;TT[PX.nY]=ZHQ.nY+24*sin(a.t*8);TT[PX.nP]=ZHQ.nP;TT[PX.ax]=ZHQ.ax;TT[PX.ay]=ZHQ.ay+3*sin(a.t*21);TT[PX.az]=ZHQ.az;TT[PX.lx]=ZHQ.lx;TT[PX.ly]=ZHQ.ly+3*sin(a.t*21+2);TT[PX.lz]=ZHQ.lz;yaoStars(e,h,104*S)}if(a.t>a.l){e.act=null;e.cd=.25;F.blend(16)}fin();return}
  if(k==='pounce'){if(!a.go){if(ad>14&&sgn(dx)!==e.f)turnFoe(e,sgn(dx));still({edge:1});TT.set(HOME.sheng);const u=cl(a.t/a.tell);TT[PX.y]=lp(28,19,u);TT[PX.x]=-9*u;TT[PX.cP]=62;TT[PX.px]=-22;TT[PX.x]+=sin(T*50)*.6*u;yaoGlint(e,a,[F.J.haR[0],F.J.haR[1]]);if(a.t>a.tell){a.go=1;a.t=0;e.vy=-560;e.gr=false;e.jumped=1;a.hv=cl(dx/.60,-680,680);F.blend(34);FX.dust(e.x,e.y,-e.f,6,S);SND.play('jump',.7,1.1,pan(e.x));SND.play('growl',.6,1.4,pan(e.x))}fin();return}
   if(!a.ld){e.vx=a.hv;walk(e,h,W_,{g:G_});TT.set(APJ);TT[PX.cP]+=cl(e.vy*.03,-14,20);const J=F.J;if(!a.hit)for(const p of[J.haR,J.haL,J.chest])if(Math.hypot(P.x-p[0],P.y-48-p[1])<44){if(hurtHero(e.d*1.05,sgn(e.vx)||e.f,e)){a.hit=1;e.hs=.06}else if(P.inv>0)a.hit=1;if(e.act!==a){fin();return}break}if(e.gr&&a.t>.1){a.ld=1;a.t=0;F.blend(30);clawFx(e.x+e.f*40,e.y-24,e.f,.8,1);FX.dust(e.x,e.y,1,5,S);FX.dust(e.x,e.y,-1,5,S);SND.play('land',.8,1,pan(e.x));shove(0,.6,1)}fin();return}
   e.vx=e.f*200*Math.exp(-7*a.t);walk(e,h,W_,{g:G_,edge:1});TT.set(HOME.sheng);TT[PX.y]-=9*(1-cl(a.t/.4));TT[PX.ax]+=10;TT[PX.lx]+=14;if(a.t>.52){e.act=null;e.cd=rnd(.25,.6)*Df.cd;e.nb++}fin();return}
  if(k==='stone'){still();if(!a.go&&ad>14&&sgn(dx)!==e.f)turnFoe(e,sgn(dx));const r=a.tell/.55;if(!a.pl){a.pl=1;F.play(MO.XT,30)}F.pose(h/r);const u=F.at;if(u>.19&&!a.s){a.s={k:'shi',hold:1,x:e.x,y:e.y,vx:0,vy:0,r:24,t:0,l:9,d:e.d*.95,src:e,a0:rnd(0,6),cut_:s=>{if(s.hold)return;s.g=0;deflect(s);SND.play('crack',.6,1.2,pan(s.x))}};shots.push(a.s);SND.play('crack',.4,.8,pan(e.x));FX.dust(e.x+e.f*40,e.y,e.f,3,1)}
   if(a.s&&a.s.hold){const J=F.J;a.s.x=(J.haR[0]+J.haL[0])/2+e.f*4;a.s.y=(J.haR[1]+J.haL[1])/2-8*S}if(u>.55&&!a.go){a.go=1;const s=a.s,t=cl(ad/560,.42,.95);s.hold=0;s.t=0;s.l=2.4;s.g=1100;s.vx=dx/t;s.vy=cl((P.y-46-s.y)/t-550*t,-900,500);SND.play('wh',.7,1.2,pan(e.x))}if(u>.88){e.act=null;e.cd=rnd(.4,.8)*Df.cd;e.nb++;F.blend(14)}fin();return}
  // it rolls because he did
  if(k==='roll'){F.pose(h);e.vx=a.d*430*(1-cl((a.t-.3)/.16));e.ev=.05;walk(e,h,W_,{g:G_,edge:1});if(a.t>.46){e.act=null;e.cd=min(e.cd,.12);F.blend(20)}fin();return}
  // 酒: a mouthful, sprayed
  if(k==='spew'){still();if(!a.go){if(ad>14&&sgn(dx)!==e.f)turnFoe(e,sgn(dx));TT.set(APK);F.dk=a.t<a.tell*.62?1:0;if(a.t>a.tell*.62){TT[PX.nP]=-30;TT[PX.cP]=-24;TT[PX.x]=-9;F.puf=1}yaoGlint(e,a,[F.J.head[0]+e.f*12,F.J.head[1]]);if(!a.g&&a.t>.1){a.g=1;SND.play('gulp',.8,.9,pan(e.x))}if(a.t>a.tell){a.go=1;a.t=0;a.i=0;F.puf=0;SND.play('splat',.9,1.2,pan(e.x))}fin();return}
   TT.set(HOME.shengU);TT[PX.x]=8;TT[PX.cP]=36;TT[PX.nP]=4+sin(a.t*22)*7;TT[PX.lx]=-6;TT[PX.ax]=-8;while(a.i<9&&a.t>a.i*.045){const q=a.i++,J=F.J.head,g=-.62+q*.105+rnd(-.05,.05),v=560+rnd(-40,60);shots.push({k:'jiu',x:J[0]+e.f*14*S,y:J[1]+4,vx:e.f*cos(g)*v,vy:sin(g)*v,g:760,r:13,t:0,l:1.5,d:e.d*.55,src:e,cut_:s=>{s.t=99;FX.ink(s.x,s.y,-PI/2,6,240,{sp:2,c:HX('#d9a24a')})}})}if(a.t>.75){e.act=null;e.cd=rnd(.2,.5)*Df.cd;e.nb++;FX.say(e.x+e.f*30,e.y-104*S,'嗝',0,1)}fin();return}
  // up, and down on its belly
  if(k==='flop'){if(!a.go){still();if(ad>14&&sgn(dx)!==e.f)turnFoe(e,sgn(dx));TT.set(HOME.shengU);TT[PX.y]-=14*cl(a.t/a.tell);TT[PX.cP]+=22;TT[PX.cR]=sin(a.t*14)*8;yaoGlint(e,a,[F.J.chest[0],F.J.chest[1]]);if(a.t>a.tell){a.go=1;a.t=0;e.vy=-820;e.gr=false;e.jumped=1;a.hv=cl(dx/.9,-460,460);F.blend(26);SND.play('jump',.8,.9,pan(e.x));SND.play('roar',.4,1.9,pan(e.x))}fin();return}
   if(!a.ld){e.vx=a.hv;walk(e,h,W_,{g:G_});TT.set(APF);TT[PX.rot]=lp(-20,80,cl(a.t/.55));if(e.gr&&a.t>.15){a.ld=1;a.t=0;F.blend(40);tremor(e,104,e.d*1.1,{k:1,p:1});if(e.act!==a){fin();return}for(let i=0;i<8;i++)FX.add({s:'drop',x:e.x+rnd(-30,30),y:e.y-10,vx:rnd(-260,260),vy:-rnd(120,420),g:1000,k0:rnd(.14,.3),k1:.05,l:.6,c:HX('#d9a24a'),z:1})}fin();return}
   e.act={k:'fall',t:0,l:1.7,go:1,fl:1};fin();return}
  // 醉: nobody pushed it. this is the time
  if(k==='fall'){still({fr:4});if(!a.s){a.s=1;if(!a.fl){SND.play('land',.8,.9,pan(e.x));FX.dust(e.x,e.y,1,4,S);FX.dust(e.x,e.y,-1,4,S);F.blend(16)}FX.say(e.x,e.y-70*S,'倒',4,1.4)}TT.set(a.fl?APD:APS);TT[PX.cP]+=sin(T*3)*3;if((a.z=(a.z??.3)-h)<0){a.z=.62;FX.say(e.x+rnd(-10,26)*e.f,e.y-46*S,'呼',0,.7)}if(a.t>a.l-.3)TT.set(HOME.shengU);if(a.t>a.l){e.act=null;e.nb=0;e.cd=.3;F.blend(12);F.P[PX.rot]=wr180(F.P[PX.rot])}fin();return}}
 /* ---- between blows ---- */
 const lev=abs(dy)<240;let v=0;
 if(!e.aw){still();TT.set(HOME.sheng);TT[PX.nY]=26+30*sin(T*.7);TT[PX.y]-=6;TT[PX.lx]=8+4*sin(T*9);TT[PX.ly]=-10+3*cos(T*9);fin();return}
 if(sgn(dx)!==e.f&&ad>16&&e.gr)turnFoe(e,sgn(dx));
 // monkey see
 if(n_<2&&e.gr&&P.act&&P.act.n==='roll'&&P.act.t<.06&&ad<230&&T>(e.rlT||0)&&e.cd>.1){e.rlT=T+3.4;const d=-sgn(dx)||1;if(d!==e.f)turnFoe(e,d);e.act={k:'roll',t:0,go:1,d};F.play(MO.roll,30);SND.play('roll',.5,1.1,pan(e.x));fin();return}
 if(e.cd<0&&e.gr&&!P.dead&&lev&&ad<720){const R=Math.random();let k;
  if(n_===0){k=ad<150?(R<.66?'swing':R<.86?'pounce':'stone'):ad<320?(R<.62?'pounce':'stone'):R<.6?'stone':'';if(k===e.last&&k!=='swing')k=k==='stone'?'pounce':'swing';if(k==='swing'&&ad>210)k='pounce';if(k)e.last=k;
   if(k==='swing'){const f=Math.random()<.5;shStart(e,{n:f?'XA':'XB',tell:.46*tm});e.seq=[{n:f?'XB':'XA',tell:.26*tm,d:.9}];if(R<.24)e.seq.push({n:'XC',tell:.44*tm,d:1.2})}else if(k)e.act={k,t:0,tell:(k==='pounce'?.50:.62)*tm}}
  else if(n_===1){// what he did, done to him, in the order he did it
   const q=e.rec.slice(-3).filter((r,i,A)=>!i||r.n!==A[i-1].n||r.n!=='JUMP').map((r,i)=>({n:r.n,pre:r.pre,w:r.w,cp:1,tell:(i?.32:.54)*tm,d:i?.9:1.05}));while(q.length<2)q.push({n:CHAIN[F.pen][q.length],w:F.pen,cp:1,tell:(q.length?.32:.54)*tm});
   const rg=q[0].n==='JUMP'?420:F.pen==='bian'?250:q[0].pre?300:170;if(ad<rg){const f=q.shift();if(f.w!==F.pen){F.pen=f.w;F.tf=0;F.wpts=null;F.wh=[]}e.seq=q;shStart(e,f)}else if(ad>340&&R<h*2.4)shStart(e,{n:'JUMP',tell:.5*tm,cp:1})}
  else if(nuOwn(e,'zhi','')){e.last='zhi';e.zh=zhPlan(e);e.mem=[];e.act={k:'zhi',i:0,t:0,tell:.62*tm}}
  else if(e.nb>=e.lim_){e.act={k:'fall',t:0,l:2.1,go:1};e.lim_=2+(Math.random()*2|0)}
  else{e.lim_=e.lim_||2;k=ad<190?(R<.56?'reel':R<.78?'spew':'flop'):ad<420?(R<.5?'spew':'flop'):'';if(k===e.last)k=k==='reel'?'flop':'reel';if(k==='reel'&&ad>230)k='spew';if(k)e.last=k;
   if(k==='reel'){const L_=['XAu','XBu','XCu'],q=[0,1,2].map(i=>({n:any(L_),tell:rnd(.28,.62)*tm,d:.95,dr:1}));q[0].tell=max(.42,q[0].tell);const f=q.shift();e.seq=q;shStart(e,f)}else if(k)e.act={k,t:0,tell:(k==='spew'?.74:.52)*tm}}
  if(e.act){fin();return}}
 // the walk: on its knuckles, or up like a man, or like a man who has been at the wine
 const near=n_===0?110:n_===1?120:80,sp=n_===0?250:n_===1?200:120+70*sin(T*2.1);if(ad>near+30)v=sp;else if(ad<near-50&&n_<2)v=-sp*.6;e.vx=v*e.f;if(v)hopUp(e,230);if(e.hop>0){e.hop-=h;e.vx=e.hv}walk(e,h,W_,{g:G_,edge:1});
 if(n_===0){const mv=abs(e.vx)>20&&!e.wall;if(mv)e.ph=(e.ph+e.vx*e.f*h/(118*S)+1)%1;TT.set(HOME.sheng);if(mv||!e.gr){const g=e.ph*TAU,q=(o)=>[cos(g+o)*17,max(0,-sin(g+o))*13],r=q(0),l=q(.9),p=q(PI),s=q(PI+.9);TT[PX.ax]+=r[0];TT[PX.ay]+=r[1];TT[PX.lx]+=l[0]+2;TT[PX.ly]+=l[1];TT[PX.px]=-11+p[0]*1.1;TT[PX.py]=p[1];TT[PX.pp]=p[1]*3+10;TT[PX.qx]=-6+s[0]*1.1;TT[PX.qy]=s[1];TT[PX.qp]=s[1]*3+10;TT[PX.y]+=sin(g*2)*2.4+2;TT[PX.cP]+=sin(g*2+1)*5;TT[PX.hP]-=sin(g*2+1)*5}else{const b=sin(T*2.3+e.hx);TT[PX.y]+=b*.8;TT[PX.cP]+=b*1.6;TT[PX.nY]+=12*sin(T*1.3)}}
 else{const mv=abs(e.vx)>16&&!e.wall&&e.gr;if(mv){e.ph=(e.ph+e.vx*e.f*h/(STRIDE*F.sc*.80)+1)%1;runPose(TT,e.ph,cl(abs(e.vx)/260,.2,.7));for(const i of ARMS)TT[i]=e.home[i];const s=sin(e.ph*TAU)*7;TT[PX.lx]=e.home[PX.lx]+s;TT[PX.ly]=e.home[PX.ly];TT[PX.lz]=e.home[PX.lz];TT[PX.y]-=2;TT[PX.cP]+=8;if(n_>1)TT[PX.ax]-=s}else idlePose(TT,T+e.hx,{p:e.home});
  if(n_>1){const w=sin(T*2.1),q=sin(T*1.37);TT[PX.rot]=w*7;TT[PX.cR]+=q*10;TT[PX.nR]-=q*14;TT[PX.nP]+=8+6*sin(T*1.9);TT[PX.x]+=w*4}}
 if(!!v!==e.mv_){e.mv_=!!v;F.blend(16)}fin()};
/* eyes on him, mouth with the act */
function shFace(e,h){const F=e.F,a=e.act,go=a&&(a.go||a.c&&a.t>a.tell),q=a&&a.k==='turn'?(a.go?1:.2):a&&a.k==='daze'?.5:a&&a.k==='fall'?.35+.2*sin(T*3):go?.9:a?.35:.06;F.mo=lp(F.mo||0,F.dk?.7:q,min(1,h*14));F.bk=e.broken>0||a&&a.k==='fall'?.9:n2_(e)}
const n2_=e=>(e.cn|0)>1?.45+.15*sin(T*1.6):(T*.7+e.hx)%3<.09?1:0;
/* ---- a stone, thrown; and a mouthful of wine ---- */
HOST.shi=(s,h)=>{if(s.hold){if(s.src.act?.s!==s)s.t=99;return}const f=FX.ground(s.x,s.y-s.vy*h-8,s.y+10);if(Math.hypot(P.x-s.x,P.y-50-s.y)<40||abs(P.x-s.x)<16&&s.y>P.y-92&&s.y<P.y-6){if(hurtHero(s.d,sgn(s.vx)||1,s.src,{y:s.y,pro:s})&&!s.own)s.t=99}if(f!==null&&f>-9e4&&s.vy>0||s.t>=99){s.t=99;const y=f??s.y;for(let i=0;i<10;i++)FX.add({s:'shard',x:s.x,y:y-8,vx:rnd(-320,320),vy:-rnd(120,460),g:1300,k0:rnd(.16,.4),k1:.08,r:rnd(0,6),vr:rnd(-9,9),l:rnd(.4,.8),c:HX(any(['#4a4650','#7a7480','#2a2730'])),z:1});FX.dust(s.x,y,1,4);FX.dust(s.x,y,-1,4);SND.play('crack',.7,1,pan(s.x));SND.play('land',.5,.8,pan(s.x));shove(0,.4,0)}};
HPT.shi=s=>{const r=s.a0+(s.hold?0:s.t*7*(sgn(s.vx)||1));GL.putr(FXS.stone,s.x,s.y,r,.62,.62,1,HX('#8f8a94'));GL.putr(FXS.stone,s.x-3,s.y-4,r+.4,.40,.36,.55,HX('#d8d2cc'))};
HOST.jiu=(s,h)=>{const f=FX.ground(s.x,s.y-s.vy*h-6,s.y);if(Math.random()<h*30)FX.add({s:'drop',x:s.x,y:s.y,vx:s.vx*.2,vy:s.vy*.2,g:500,k0:rnd(.08,.16),k1:.03,l:.3,c:HX('#e0b060'),z:0});if(Math.hypot(P.x-s.x,P.y-50-s.y)<27||abs(P.x-s.x)<13&&s.y>P.y-90&&s.y<P.y-8){hurtHero(s.d,sgn(s.vx)||1,s.src,{y:s.y,pro:s});s.t=99}if(f!==null&&f>-9e4&&s.vy>0){s.t=99;FX.add({s:'spl'+(rnd(0,4)|0),x:s.x,y:f,r:rnd(0,6),k0:.1,k1:.32,ky:.4,l:.5,c:HX('#c08a3a'),a:.7,z:0})}};
HPT.jiu=s=>{const r=Math.atan2(s.vy,s.vx);GL.putr(FXS.drop,s.x,s.y,r+PI/2,.34,.52,1,HX('#8a5a1e'));GL.putr(FXS.drop,s.x,s.y,r+PI/2,.24,.38,1,HX('#f0c878'))};
/* ================= the body: gold fur, a dark mantle, blue in the face ================= */
function apeBody(F,z){const M=GL.M,J=F.J,H=F.H,C=F.C,N=F.N,S=F.sc,U=UVS,t=F.t,k=1.12,mo=F.mo||0,dr=F.drk||0,f=F.f,o_=M.sub,hold=F.wp==='brush',FU=[U.white[0]+.004,U.white[1]+.004,U.white[2]-.004,U.white[3]-.004],HU=U.plume;
 M.z=z;M.fl=F.flash;M.ds=F.dis;M.gw=F.glow;M.sp=.1;M.mat=0;M.r=M.g=M.b=1;{const q=F.tn_;if(q){M.tr=q[0];M.tg=q[1];M.tb=q[2]}}M.sub=2;
 const tint=(r,g,b,gw=F.glow)=>{M.r=r;M.g=g;M.b=b;M.gw=gw},gold=(q=1)=>tint(1.08*q,.68*q,.30*q),dark=()=>tint(.62,.46,.44),blue=(q=1)=>tint(.42*q,.66*q,.84*q),lag=cl(-F.wx*.016,-9,9);
 // the long tail, always a thought behind
 {const b=mad3(J.hip,H.F,-7*S,H.U,1*S),Q=[b];for(let i=1;i<10;i++){const u=i/9,w=sin(t*2.6-i*.62)*(1+u*7),c=-f*(5+u*50+6*sin(u*5.2+t*.6))*S+lag*u*1.4;Q.push([b[0]+c,b[1]-(-6*sin(u*3)+46*u*u-10*sin(u*4.4+1.2)+w)*S,b[2]+sin(t*1.7-i*.5)*u*7*S])}M.sp=.25;gold(.94);wisp(Q,[3.6,3.5,3.2,2.9,2.7,2.6,2.6,2.9,3,.2].map(v=>v*S),FU,10,7);dark();wisp(Q.slice(6),[1.9,3.1,3.4,.2].map(v=>v*S),FU,11,7)}
 // legs, bent, and feet that could hold a branch
 for(const[a,m,b,ba,fr_,u,id,s]of[[J.hiL,J.knL,J.anL,J.baL,F.fL,F.uL,2,-1],[J.hiR,J.knR,J.anR,J.baR,F.fR,F.uR,1,1]]){M.sp=.28;gold(s>0?.90:.74);M.id=s>0?5:id;limb(a,m,b,[10.2,9.4,7.6,6.4,6,5,4].map(v=>v*S),FU,H.F,10);const R_=crs(fr_,u);blue(.62);M.id=id+2;[[-4,-2.6,2.2],[-1,-2.4,4],[5,-3,3.8],[10,-3.4,2.6]].forEach(([d,h,r],i)=>{for(let c=0;c<3;c++){LC[i*3+c]=b[c]+(fr_[c]*d+u[c]*h)*S;LA[i*3+c]=R_[c];LB[i*3+c]=u[c]}RA[i]=r*S;RB[i]=r*.76*S});loft(4,8,FU);for(const q of[-1.4,-.4,.6,1.5])wisp([mad3(b,fr_,8*S,u,-3.2*S,R_,q*2.2*S),mad3(b,fr_,13*S,u,-2.8*S,R_,q*2.8*S),mad3(b,fr_,16.4*S,u,-5*S,R_,q*3*S)],[1.7*S,1.5*S,.5*S],FU,id+2,5)}
 const tuft=(p,D,B,l,w,id)=>wisp([p,mad3(p,D,l*.5*S,B,l*.26*S),[p[0]+(D[0]*l*.98+B[0]*l*.10)*S+lag*.3,p[1]+(D[1]*l*.98+B[1]*l*.10)*S+1.5*S,p[2]+(D[2]*l+B[2]*l*.1)*S]],[w*S,w*.86*S,.15*S],FU,id,5,.62);
 for(const[a,m,s]of[[J.hiL,J.knL,-1],[J.hiR,J.knR,1]]){gold(s>0?.98:.78);const D=nrm([m[0]-a[0],m[1]-a[1],m[2]-a[2]]),B=nrm(crs(D,H.R)),q=B[0]*H.F[0]+B[1]*H.F[1]+B[2]*H.F[2]>0?B.map(v=>-v):B;for(let i=0;i<4;i++)tuft(mad3([0,1,2].map(c=>lp(a[c],m[c],.22+i*.24)),q,(6.8-i*.7)*S,H.R,s*(i%2?2.4:-.6)*S),D,q,8.6-i*.6,2.6,s>0?5:2)}
 // trunk
 const ring=(i,p,b,u,d,ra,rb,b2,q)=>{for(let c=0;c<3;c++){const R_=b2?lp(b.R[c],b2.R[c],q):b.R[c],F_=b2?lp(b.F[c],b2.F[c],q):b.F[c];LC[i*3+c]=p[c]+(b.U[c]*u+F_*d)*S;LA[i*3+c]=R_;LB[i*3+c]=F_}RA[i]=ra*S;RB[i]=rb*S},br=1+.02*sin(t*2.3);
 M.id=5;M.sp=.3;gold();ring(0,J.chest,C,9.4,.6,5.6,5.4);ring(1,J.chest,C,6.8,0,11.6,8);ring(2,J.chest,C,2.6,.4,14.6,10.2*br);ring(3,J.chest,C,-3,1,14,11*br);ring(4,J.mid,C,2,1.4,12.2,10.4,H,.35);ring(5,J.mid,H,-4,1.4,11.4,10.2);ring(6,J.hip,H,3,.2,11.6,10);ring(7,J.hip,H,-4,-.6,10,8.8);ring(8,J.hip,H,-8.6,-1,4,4);loft(9,16,FU);
 // pale down the front, and the part of a macaque nobody mentions
 M.id=6;tint(1.16,1.02,.78);ring(0,J.chest,C,6.6,3.6,5,4.6);ring(1,J.chest,C,2,3.8,9.4,8.4*br);ring(2,J.chest,C,-4,4.6,9.6,8.8*br);ring(3,J.mid,C,0,4.8,8.8,8,H,.5);ring(4,J.hip,H,3,3.8,7.6,7);ring(5,J.hip,H,-4,2,4,4);loft(6,14,FU);
 tint(1.05,.42,.34);M.id=7;for(const s of[-1,1])ball(mad3(J.hip,H.F,-8.2*S,H.U,-4*S,H.R,s*3.8*S),H.R,H.F,H.U,4*S,FU,9,.9);
 // the mantle: long dark hair over shoulders and back, hung in rows
 dark();M.sp=.35;for(let j=0;j<4;j++){const p=j===0?J.chest:j===1?J.chest:j===2?J.mid:J.hip,b=j<3?C:H,u=[6.4,-1,-1,1][j],w=[12,13,11.6,9.6][j],d=[-4.6,-8.4,-8.4,-8][j],n=7,L_=[22,22,20,15][j];for(let i=0;i<n;i++){const q=(i/(n-1)-.5)*2,x=q*w,y=d*(1-.42*q*q),sw=sin(t*2.1+i*1.3+j)*1.3,a=mad3(p,b.R,x*S,b.U,(u+1.5)*S,b.F,y*S),m=mad3(a,b.U,-L_*.5*S,b.F,(-2.6+q*q*1.2)*S,b.R,q*2*S),e=mad3(a,b.U,-L_*S,b.F,(-1.2-2*q*q)*S,b.R,(q*3.4+sw)*S);m[0]+=lag*.4;e[0]+=lag*1.1;e[1]+=4*S;m[1]+=1.4*S;wisp([a,m,e],[2.4*S,3.1*S,.2*S],HU,20+j,6,.6)}}
 // arms like ropes, with a fringe
 for(const[a,m,b,s,id]of[[J.shL,J.elL,J.haL,-1,12],[J.shR,J.elR,J.haR,1,13]]){M.sp=.28;gold(s>0?1:.86);brawn(a,m,b,S,.98,FU,id);dark();const D=nrm([b[0]-m[0],b[1]-m[1],b[2]-m[2]]);for(let i=0;i<4;i++){const q=.12+i*.21,p=[0,1,2].map(c=>lp(m[c],b[c],q)),B=mad3(p,C.F,-3.4*S,[0,1,0],2*S);wisp([p,mad3(B,D,3*S,C.F,-1.6*S),[B[0]+D[0]*9*S+lag*.5-f*3*S,B[1]+D[1]*9*S+5*S,B[2]]],[3*S,2.3*S,.2*S],HU,id+16,5,.6)}
  // hands
  const id2=id+4;if(s>0&&hold){blue(.62);fist(b,F.wd,S,id2,1.16);continue}M.id=id2;M.sp=.2;blue(.62);const Q=nrm(crs(D,C.F)),B=nrm(crs(Q,D));ball(mad3(b,D,2.4*S),Q,B,D,4.9*S,FU,9,1.05);const op=cl(1-mo*0-(F.P[PX.y]<30&&!F.dk?1:0),0,1);for(let i=0;i<4;i++){const x=(i-1.5)*2.5*S,l=lp(4.6,9.6,op)*(i===1||i===2?1.08:.96);wisp([mad3(b,D,5*S,Q,x),mad3(b,D,(5+l*.7)*S,Q,x*1.16,B,1.2*S),mad3(b,D,(5+l*(op>.5?1.1:.5))*S,Q,x*1.2,B,(op>.5?-1.4:-3.4)*S)],[2*S,1.8*S,.8*S],FU,id2,5)}wisp([mad3(b,D,1.6*S,B,2*S,Q,-3*S),mad3(b,D,5*S,B,4.6*S,Q,-3.6*S)],[1.9*S,.9*S],FU,id2,5)}
 /* the head */
 const at=(x,y,q)=>mad3(J.head,N.R,x*S*k,N.U,y*S*k,N.F,q*S*k),R=S*k;M.sp=.28;M.id=30;gold(1.02);ball(at(0,2,-1.4),N.R,N.F,N.U,9.8*R,FU,14,1.02);
 // ruff
 for(let i=0;i<15;i++){const g=-PI*.62+i/14*PI*1.24+PI/2+PI*0,a=i/14*TAU,c=cos(a),s=sin(a);gold(i%2?1.05:.9);wisp([at(c*7.4,s*7.8+1,3.4),at(c*11,s*11+1,1.2),at(c*(14.4+sin(t*3+i)*.3),s*13.4+(s<0?-1.4:1.2),-2.4)].map((p,j)=>[p[0]+lag*.12*j,p[1],p[2]]),[2.5*R,2.5*R,.2*R],FU,31,5,.7)}
 // white ears, big ones, set back
 for(const s of[-1,1]){const n=nrm(mad3([0,0,0],N.R,s*.86,N.F,.46,N.U,.10)),up=nrm(mad3([0,0,0],N.U,.90,N.F,-.40)),b=nrm(crs(up,n)),E=mad3(at(s*9.4,5.2,-3.4),n,1.2*R),disc=(o,rx,ry,h,uv,id)=>{M.id=id;[[h,.04],[h*.9,.62],[h*.45,.94],[-.5,1],[-1.6,.7]].forEach(([d,q],i)=>{for(let c=0;c<3;c++){LC[i*3+c]=o[c]+n[c]*d*R;LA[i*3+c]=b[c];LB[i*3+c]=up[c]}RA[i]=rx*q*R;RB[i]=ry*q*R});const o0=M.sub;M.sub=1;loft(5,14,uv);M.sub=o0};
  M.sp=.3;tint(1.18,1.18,1.16);disc(mad3(E,up,2.4*R),6.4,8.2,1.3,FU,32);tint(.72,.40,.38);disc(mad3(E,up,1.8*R,n,1.2*R),3.4,5.2,.8,U.flat,33);tint(1.18,1.18,1.16);for(let i=0;i<9;i++){const a=-1.6+i*.4,p=mad3(E,up,(2.2+cos(a)*6.6)*R,b,sin(a)*5*R);wisp([p,mad3(p,up,cos(a)*2.5*R,b,sin(a)*2.2*R,N.F,-.8*R)],[1.9*R,.4*R],FU,32,5,.6)}for(let i=0;i<3;i++){const p=mad3(E,up,(-1.4+i*1.2)*R,b,(i-1)*2.2*R,n,1.6*R);wisp([p,mad3(p,up,4.2*R,n,.6*R,b,(i-1)*.8*R)],[1.2*R,.1*R],FU,34,4,.6)}}
 // the blue mask: brow, two hollows, a pale muzzle
 M.id=33;M.sp=.22;blue(1.05);ball(at(0,3.4,3),N.R,N.F,N.U,7.7*R,U.flat,14,.98);blue(.92);for(const s of[-1,1])ball(at(s*3.5,3.6,6.4),N.R,N.F,N.U,3.9*R,U.flat,10,1);if(dr>.05||F.puf){tint(1,.42*(1),.36,F.glow+.1*dr);for(const s of[-1,1])ball(at(s*5.4,-1,6),N.R,N.F,N.U,(2.6+(F.puf?2.4:0))*R*max(dr,F.puf||0),U.flat,9,.8)}
 M.id=34;tint(.86,.88,.84);ball(at(0,-2.4,7),N.R,N.F,N.U,5.4*R,U.flat,12,.78);M.id=35;tint(.74,.78,.78);ball(at(0,-5-mo*4,5.4),N.R,N.F,N.U,4.5*R,U.flat,11,.70);if(mo>.18){M.id=36;tint(.42,.06,.07);ball(at(0,-4.6-mo*1.7,8),N.R,N.F,N.U,(3.2+mo)*R,U.flat,10,.30+.62*mo);tint(1,.96,.84);for(const s of[-1,1]){wisp([at(s*2.7,-3.6,10.6),at(s*2.8,-3.8-3.4*min(1,mo*1.5),10.6)],[1*R,.1*R],U.flat,37,5);wisp([at(s*2.4,-6-mo*4,9.6),at(s*2.4,-3.8-mo*2.2,10)],[.9*R,.1*R],U.flat,37,5)}for(const x of[-1.1,0,1.1])ball(at(x,-3.7,11.2),N.R,N.F,N.U,.72*R,U.flat,5,.9)}
 else{M.id=36;tint(.20,.13,.15);wisp([at(-4,-3.6,9.6),at(-2,-4.3,11.4),at(0,-4.1,12),at(2,-4.3,11.4),at(4,-3.6,9.6)],[.2*R,.5*R,.5*R,.5*R,.2*R],U.flat,36,4)}
 tint(.10,.08,.10);M.id=37;for(const s of[-1,1])ball(at(s*1.35,-.2,11.4),N.R,N.F,N.U,.95*R,U.flat,6,1.1);
 // red eyes under a heavy brow
 const bk=F.bk||0;for(const s of[-1,1]){const n=nrm(mad3([0,0,0],N.F,1,N.R,s*.24)),b=nrm(crs(N.U,n)),E=at(s*3.6,3.9,9.1);M.sp=1;M.id=38;tint(1,.95,.80);ball(E,b,n,N.U,2.5*R,U.flat,10,1-.8*bk);tint(1,.16,.08,.55);ball(mad3(E,n,1.1*R),b,n,N.U,1.75*R,U.flat,9,1-.8*bk);if(bk<.7){tint(.05,.02,.03);ball(mad3(E,n,2.3*R),b,n,N.U,.85*R,U.flat,7);tint(1,1,1,.8);ball(mad3(E,n,2.9*R,N.U,.7*R,b,-.5*R),b,n,N.U,.36*R,U.flat,5)}}
 dark();M.sp=.3;for(const s of[-1,1])wisp([at(s*.6,5.6-mo*.6,11),at(s*3.4,7.4,10.6),at(s*7.2,6.8+mo,7.6)],[1.1*R,1.7*R,.3*R],HU,39,5,.8);
 // a crest swept back
 for(let i=0;i<7;i++){const q=(i-3)/3,w=sin(t*2.4+i)*.7;wisp([at(q*3.2,9.6-abs(q),3),at(q*4.6,14.2-abs(q)*2+w,-3),at(q*5.6,12.4-abs(q)*2+w*2,-10.6)].map((p,j)=>[p[0]+lag*.22*j,p[1],p[2]]),[2.2*R,2.6*R,.2*R],HU,40,5,.7)}
 /* the gourd, slung across its back on a red cord, or up to its mouth */
 {M.sp=.7;const dk=F.dk,w=F.gw_||(F.gw_=[0,0]);w[0]=lp(w[0],cl(-F.wx*.012,-6,6)+sin(t*2.2)*.5,.12);const D=dk?nrm(mad3([0,0,0],N.F,1,N.U,.22)):nrm(mad3([0,0,0],C.U,-.86,C.R,.42)),g=dk?at(0,-4,17):mad3(J.chest,C.F,-13.6*S,C.U,4*S,C.R,-2.4*S);if(!dk){g[0]+=w[0]*.4}const a=mad3(g,D,(dk?10:1)*S),b=mad3(g,D,(dk?1.5:11)*S),R1=dk?6.4:4.4,R2=dk?4.2:7;tint(1.1,.72,.36);M.id=50;ball(a,C.R,nrm(crs(D,C.R)),D,R1*S,U.gold,11);ball(b,C.R,nrm(crs(D,C.R)),D,R2*S,U.gold,12);const nk=mad3(g,D,(dk?-3.4:-4.6)*S);tint(.42,.25,.15);wisp([mad3(g,D,(dk?-1:-2)*S),nk],[1.9*S,1.5*S],U.flat,51,6);tint(.92,.18,.12);{const m=mad3(g,D,(dk?6:5.4)*S),Q=nrm(crs(D,C.R)),n=9;for(let i=0;i<n;i++){const q=i/(n-1)*TAU;for(let c=0;c<3;c++){LC[i*3+c]=m[c]+(C.R[c]*sin(q)+Q[c]*cos(q))*4*S;LB[i*3+c]=C.R[c]*sin(q)+Q[c]*cos(q);LA[i*3+c]=D[c]}RA[i]=RB[i]=1.3*S}M.id=52;M.sub=1;loft(n,6,U.flat);wisp([m,[m[0]-f*3*S+w[0],m[1]+6*S,m[2]+3*S],[m[0]-f*5*S+w[0]*2.4,m[1]+13*S,m[2]+3*S]],[1*S,1.6*S,2.2*S],U.red,53,5,.6);
   // the cord
   const n2=13;for(let i=0;i<n2;i++){const q=i/(n2-1)*TAU,x=sin(q),y=cos(q);for(let c=0;c<3;c++){LC[i*3+c]=J.chest[c]+(C.R[c]*x*15.2+C.F[c]*(y*12.2+.6)+C.U[c]*(-1+x*6.5))*S;LB[i*3+c]=C.R[c]*x+C.F[c]*y;LA[i*3+c]=C.U[c]}RA[i]=1.7*S;RB[i]=1.1*S}M.id=54;loft(n2,6,U.flat);M.sub=2}}
 M.r=M.g=M.b=1;M.gw=F.glow;M.sub=o_;if(hold&&!o_hide(F))F.weapon();
 M.sub=o_;M.mat=0;M.sp=.1;M.fl=M.ds=M.gw=0;M.r=M.g=M.b=1;M.tr=M.tg=M.tb=1}
DRESS.sheng={sc:1.42,own:apeBody,any:1,al:19.5,sw:11.4,rt:[11,10,11,13,14,5]};
