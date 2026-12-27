'use strict';
/* ---- later arrivals: the one who is not where you looked, the one who writes back, the heavy one, and the tiger ---- */
Object.assign(DRESS,{
 ci:{sc:.97,torso:'torsoS',arm:'armS',leg:'legS',boot:'bootS',face:'faceS',rt:[7,5.9,6.6,8.7,9,4],hood:1,scarf:1,skirt:{f:{nx:4,ny:4,len:20,w0:11,w1:15},b:{nx:5,ny:5,len:34,w0:16,w1:22},uv:'shade'},tint:[.56,.52,.72]},
 wu:{sc:1.03,torso:'torsoS',arm:'armS',leg:'legS',boot:'bootS',face:'faceS',hat:'hatD',hatR:15.5,rt:[7.6,6.4,7,9,9.4,4.2],wide:1,wuv:'robe',cape:{nx:6,ny:8,len:52,w0:22,w1:38,uv:'robe'},skirt:{f:{nx:5,ny:6,len:38,w0:13,w1:21},b:{nx:6,ny:6,len:40,w0:20,w1:33},uv:'robe'}},
 seller:{sc:1.02,torso:'torsoS',arm:'armS',leg:'legS',boot:'bootS',face:'face',hat:'hat',hatR:17,rt:[8.8,8.2,8.2,9.6,9.8,4.4],wide:1,wuv:'robe',skirt:{f:{nx:5,ny:6,len:36,w0:14,w1:22},b:{nx:6,ny:6,len:37,w0:21,w1:33},uv:'robe'},gourd:1},
 chui:{sc:1.34,torso:'torsoG',arm:'armG',leg:'legG',boot:'bootS',face:'faceS',helm:1,pads:1,rt:[10.4,9.8,10,12.4,12.8,4.8],skirt:{f:{nx:4,ny:4,len:24,w0:16,w1:21},b:{nx:5,ny:4,len:26,w0:25,w1:32},uv:'gen'},tint:[.96,.86,.80]}});
/* ---- what the chosen carry with them ---- */
function affix(e,h){if((e.aft-=h)<0){e.aft=.25;
  if(e.af.includes('hu')){for(const o of foes)if(o!==e&&!o.dead&&Math.hypot(o.x-e.x,o.y-e.y)<290){if(!(o.ward>0))arcs.push({x0:e.x,y0:e.y-e.cy,x1:o.x,y1:o.y-o.cy,t:0,l:.25,s:3,rope:2});o.ward=.6}}
  if(e.af.includes('fen')&&e.gr&&!e.B.fly&&(abs(e.vx)>40||e.act)&&!e.exq&&e.broken<=0){zone('efire',e.x-e.f*14,e.y,24,2.4,7)}}
 if(e.af.includes('ying')&&e.gr!==false&&!e.act&&e.broken<=0&&e.st==='idle'&&(e.yt=(e.yt??2)-h)<0&&abs(P.x-e.x)<520&&!P.dead){e.yt=rnd(3.4,5.4);if(e.B.fly)return;const X=P.x-P.f*rnd(78,110),g=colY(X);if(g!==null&&g>-9e4&&abs(g-P.y)<60&&(!lock||X>lock[0]+24&&X<lock[1]-24)){puffAt(e.x,e.y-e.cy);e.x=X;e.y=g;e.gr=true;e.on=null;puffAt(e.x,e.y-e.cy);if(e.F){turnFoe(e,sgn(P.x-X));for(const c of e.F.cl)c.reset()}else e.f=sgn(P.x-X);e.cd=.28;SND.play('cloth',.6,.8,pan(X))}}}
const puffAt=(x,y)=>{for(let i=0;i<8;i++)FX.add({s:'puff'+(i%3),x:x+rnd(-14,14),y:y+rnd(-40,40),vx:rnd(-70,70),vy:-rnd(0,60),k0:.2,k1:.62,l:.42,c:C_INK,a:.85,z:1});FX.ink(x,y,-PI/2,8,320,{sp:2.4})};
/* gone, and behind you */
function blink_(e,h){const a=e.act,F=e.F,TT=F.T;e.vx=0;TT.set(e.home);TT[PX.y]-=6;TT[PX.cP]+=16;const d=a.tell;
 if(a.t<d){F.dis=e.dis=cl(a.t/d);if(!a.p){a.p=1;SND.play('cloth',.5,1.5,pan(e.x))}walk(e,h,14,{edge:1});return}
 if(!a.go){a.go=1;const b=Math.random()<.75?-P.f:P.f;let X=P.x+b*86,g=colY(X);if(g===null||g<-9e4||abs(g-P.y)>90||lock&&(X<lock[0]+20||X>lock[1]-20)){X=P.x-b*86;g=colY(X)}if(g!==null&&g>-9e4&&abs(g-P.y)<240&&(!lock||X>lock[0]+20&&X<lock[1]-20)){puffAt(e.x,e.y-50);e.x=X;e.y=g;e.on=null;e.gr=true;for(const c of F.cl)c.reset()}turnFoe(e,sgn(P.x-e.x)||1);puffAt(e.x,e.y-50);SND.play('cloth',.6,.9,pan(e.x))}
 F.dis=e.dis=1-cl((a.t-d)/.14);walk(e,h,14,{edge:1});if(a.t>d+.14){F.dis=e.dis=0;e.act=null;startAct(e,{...ATK.ci[0],tell:.34})}}
/* the one who writes back */
function cast_(e,h){const a=e.act,F=e.F,TT=F.T,u=cl(a.t/a.tell),k=a.c.c;e.vx=0;walk(e,h,14,{edge:1});turnFoe(e,sgn(P.x-e.x)||e.f);TT.set(HOME.wu);const q=a.t<a.tell?ss(0,.7,u):1-ss(a.tell+.15,a.tell+.5,a.t);TT[PX.ar]=lp(17,24,q);TT[PX.aa]=lp(-14,46,q);TT[PX.wr]=lp(96,46,q);TT[PX.ay]=lp(-8,2,q);TT[PX.lx]=lp(14,20,q);TT[PX.ly]=lp(-8,16,q);TT[PX.cP]=lp(6,-8,q);TT[PX.nP]=lp(6,-10,q);TT[PX.y]+=2*q;F.gl=q;const tp=F.J.tip,x=tp[0],y=tp[1]+tp[2]*.24;
 if(a.t<a.tell){if(Math.random()<h*44){const g=rnd(0,TAU),r=rnd(26,60);FX.add({s:'drop',x:x+cos(g)*r,y:y+sin(g)*r,vx:-cos(g)*r*3.4,vy:-sin(g)*r*3.4,k0:rnd(.12,.26),k1:.04,l:.26,vel:1,c:HX(k==='heal'?'#3f9c86':'#7a4ab0'),z:1})}if(!a.s0){a.s0=1;SND.play('charge',.28,1.6,pan(e.x));if(k==='sigil'){a.sx=P.x;shots.push({k:'sigil',x:cl(P.x,lock?lock[0]+30:P.x,lock?lock[1]-30:P.x),y:floorY(P.x)??P.y,t:0,l:a.tell+.62,fuse:a.tell+.28,r:56,d:e.d*1.3,src:e,sg:Math.random()*8|0})}}return}
 if(!a.go){a.go=1;a.n_=0;FX.add({s:'ringS',x,y,k0:.2,k1:.8,l:.24,c:HX('#7a4ab0'),z:2});SND.play('magic',.5,.8,pan(e.x));if(k==='heal'){let b=null;for(const o of foes)if(o!==e&&!o.dead&&abs(o.x-e.x)<460&&(!b||o.hp/o.mx<b.hp/b.mx))b=o;b=b||e;b.hp=min(b.mx,b.hp+b.mx*.28);b.ward=3.2;arcs.push({x0:x,y0:y,x1:b.x,y1:b.y-b.cy,t:0,l:.4,s:9,rope:2});FX.say(b.x,b.y-b.cy*2-14,'续墨',6,.9);for(let i=0;i<12;i++)FX.add({s:'dot',x:b.x+rnd(-20,20),y:b.y-rnd(0,80),vy:-rnd(40,120),k0:rnd(.1,.22),k1:.02,l:rnd(.4,.8),c:HX('#3f9c86'),z:1})}}
 if(k==='hex'&&a.n_<(e.el?5:3)&&a.t>a.tell+a.n_*.13){const g=Math.atan2(P.y-54-y,P.x-x)+(a.n_-1)*.5*(a.n_%2?1:-1);a.n_++;shots.push({k:'hex',x,y,vx:cos(g)*260,vy:sin(g)*260,r:15,t:0,l:3.6,d:e.d,src:e,hm:1});SND.play('wl',.3,1.5,pan(x))}
 if(a.t>a.tell+.62){e.act=null;F.gl=0;e.cd=rnd(1.1,2)*df().cd;F.blend(13)}}
/* ---- the tiger ---- */
const wolfTail=(e,h,up)=>{if(!e.tail)e.tail=[...Array(6)].map(()=>[e.x,e.y-40,0]);const sp=e.vx+(e.kx||0);for(let i=0;i<6;i++){const p=e.tail[i],b=i?e.tail[i-1]:wolfAt(e,-37,44,0),tx=b[0]-e.f*(6.2-i*.5),ty=b[1]-(up-i*1.5)+sin(T*2.6+i*-.8)*1.8-(e.vy||0)*.004*i,m=Math.hypot(tx-b[0],ty-b[1])||1;p[0]=lp(p[0]+sp*h*.6,b[0]+(tx-b[0])/m*8.4*e.sc,min(1,h*18));p[1]=lp(p[1],b[1]+(ty-b[1])/m*8.4*e.sc,min(1,h*18));p[2]=sin(T*2.2-i*.6)*i*1.6}};
const headOf=e=>wolfAt(e,50,60+(e.hd||0)*8,0);
/* three torn lines where a paw has passed */
function clawFx(x,y,f,k,dn){for(let i=-1;i<2;i++){FX.add({s:'lens',x:x+i*17*k-f*i*6,y:y+i*20*k,r:(dn?.75:-.75)*f+(f<0?PI:0),k0:.5*k,k1:1.15*k,ky:2.6,ky1:.3,l:.17,c:C_INK,hold:.5,z:2});FX.add({s:'lens',x:x+i*17*k-f*i*6,y:y+i*20*k,r:(dn?.75:-.75)*f+(f<0?PI:0),k0:.5*k,k1:1.05*k,ky:1.2,ky1:.1,l:.13,c:HX('#ffb08a'),hold:.5,z:2})}}
BEAST.hu=(e,h)=>{const dx=P.x-e.x,ad=abs(dx),a=e.act,q=e.sq,S=e.sc,Df=df(),tm=1-.045*(run.df||0),red=a&&a.red;q.v+=(-(q.y-1)*260-q.v*17)*h;q.y=cl(q.y+q.v*h,.62,1.28);q.vx+=(-q.x*300-q.vx*18)*h;q.x=cl(q.x+q.vx*h,-22,22);const pre=a&&!a.go;
 wolfTail(e,h,pre?7:3.4);e.hd=lp(e.hd||0,e.broken>0?-.5:a?(a.k==='roar'?(a.go?1.1:-.4):a.go?.25:-.35):0,min(1,h*10));e.maw=lp(e.maw||0,a?(a.k==='roar'?1.3:a.go?1:.55):e.broken>0?.5:.06,min(1,h*10));e.low=lp(e.low||0,e.broken>0?1.9:pre&&a.k!=='roar'?1.15:0,min(1,h*(e.broken>0?9:8)));e.gp=((e.gp||0)+abs(e.vx)*h/(abs(e.vx)>130?300:175)*(e.vx*e.f<0?-1:1)+1)%1;
 if(e.st==='spawn'){e.st='idle'}
 if(e.broken>0||e.st==='broken'){e.st='broken';e.vx=0;walk(e,h,60,{g:1700});if(Math.random()<h*8)FX.add({s:'star',x:e.x+e.f*70+rnd(-40,40),y:e.y-rnd(110,150),k0:.12,k1:.28,l:.4,c:C_GOLD,z:1});if(e.broken<=0){e.st='idle';e.cd=.35;e.act=null}return}
 if(e.st==='stun'){e.vx=0;walk(e,h,60,{fr:6});if(e.t>e.dur){e.st='idle';e.cd=.2}return}if(e.st==='hurt'||e.st==='air'||e.st==='down')e.st='idle';
 const glint=()=>{if(!a.gl&&a.t>a.tell-.22){a.gl=1;const p=headOf(e);FX.add({s:'star',x:p[0],y:p[1],k0:.4,k1:1.3,l:.2,vr:6,c:HX('#ffe9c0'),z:2});FX.add({s:'glow',x:p[0],y:p[1],k0:1,k1:a.red?4:2.4,l:.22,a:.9,c:HX(a.red?'#ff2a1a':'#ff9a5a'),ad:0xff000000,z:2});SND.play('th',.35,1.5,pan(e.x));if(a.red)SND.play('gong',.4,1.7,pan(e.x))}};
 const box=(x,y,r,d,o)=>{if(!a.hit&&Math.hypot(P.x-x,P.y-50-y)<r+18){if(hurtHero(d,sgn(P.x-e.x)||e.f,e,o)){a.hit=1;e.hs=.08}else if(P.inv>0)a.hit=1}return e.act!==a};
 if(a){a.t+=h;glint();
  if(a.k==='pounce'){if(!a.go){if(ad>14)e.f=sgn(dx);e.vx=-e.f*30;walk(e,h,60,{edge:1});if(a.t>a.tell){a.go=1;a.t=0;e.vy=-560;e.gr=false;e.jumped=1;a.vx=e.f*cl(ad*1.55,360,980);q.v=5;SND.play('growl',.9,.8,pan(e.x),.2);SND.play('wh',.7,.8,pan(e.x));FX.dust(e.x-e.f*60,e.y,-e.f,9,1.8)}return}
   if(!a.land){e.vx=a.vx;walk(e,h,60,{g:1700});const p=headOf(e);if(!a.cl&&e.vy>-120){a.cl=1;clawFx(p[0]+e.f*10,p[1]+10,e.f,1.5,1)}if(box(p[0]-e.f*20,p[1]+34,70,e.d*1.1))return;if(e.wall)a.vx=0;if(e.gr&&a.t>.12){a.land=1;a.t=0;q.v=-4;slam(e.x+e.f*50,e.y,1.05,0,{foe:1});if(e.enr)for(const d of[-1,1])shots.push({k:'quake',x:e.x+d*70,y:e.y,vx:d*430,vy:0,r:28,t:0,l:.85,d:e.d*.7,src:e})}}
   else{e.vx=a.vx*Math.exp(-a.t*9);walk(e,h,60,{edge:1});if(a.t>(e.enr&&a.n<2?.20:.46)){if(e.enr&&a.n<2){e.f=sgn(dx)||e.f;e.act={k:'pounce',t:0,tell:.30*tm,n:a.n+1}}else{e.act=null;e.cd=rnd(.5,1)*Df.cd}}}return}
  if(a.k==='swipe'){const W_=[[0,.12],[.34,.46],[.70,.82]],n=e.enr?3:2;swing(a,W_.slice(0,n));if(!a.go){if(ad>14)e.f=sgn(dx);e.vx=0;walk(e,h,60);if(a.t>a.tell){a.go=1;a.t=0;a.i=0}return}for(let i=a.i;i<n;i++)if(a.t>=W_[i][0]){a.i=i+1;a.hit=0;q.v=i%2?4:-3;q.vx+=e.f*420;const p=wolfAt(e,62,38,0);clawFx(p[0],p[1],e.f,1.9,i%2===0);SND.play('wh',.8,1+i*.08,pan(e.x));SND.play('growl',.4,1.1,pan(e.x))}const k=a.i-1,on=a.t<W_[k][1];e.vx=on?e.f*470:0;walk(e,h,60,{edge:1});if(on){const p=wolfAt(e,60,36,0);if(box(p[0],p[1],84,e.d))return}if(a.t>W_[n-1][1]+.34){e.act=null;e.cd=rnd(.45,.9)*Df.cd}return}
  if(a.k==='charge'){if(!a.go){if(ad>14&&a.t<a.tell-.2)e.f=sgn(dx);e.vx=-e.f*22;walk(e,h,60);if((a.p=(a.p||0)-h)<0){a.p=.15;FX.dust(e.x-e.f*70,e.y,-e.f,3,1.4);SND.play('step',.5,.6,pan(e.x))}if(a.t>a.tell){a.go=1;a.t=0;SND.play('roar',.6,1.5,pan(e.x),.3)}return}e.vx=e.f*lp(300,e.enr?880:780,cl(a.t/.16));walk(e,h,62);if((a.p=(a.p||0)-h)<0){a.p=.05;FX.dust(e.x-e.f*70,e.y,-e.f,2,1.5);if(ad<600)cam.tr=max(cam.tr,.2)}const p=headOf(e);if(box(p[0],p[1]+30,72,e.d*1.25,{red:1}))return;if(e.wall){e.broken=2.3;e.exd=0;e.po=0;e.st='broken';e.act=null;q.v=-7;shove(e.f,0,3);SND.play('quake',1,1,pan(e.x),.5);FX.say(e.x,e.y-190,'破',1,2);FX.ring(e.x+e.f*110,e.y-70,220,26,.45);FX.dust(e.x+e.f*110,e.y-60,-e.f,18,1.8);for(let i=0;i<14;i++)FX.add({s:'stone',x:e.x+e.f*110,y:e.y-rnd(10,150),vx:-e.f*rnd(60,380),vy:-rnd(60,460),g:1500,l:rnd(.6,1.2),k0:rnd(.25,.6),r:rnd(0,6),vr:rnd(-12,12),c:HX('#3a3540'),bounce:1,hold:.8,z:1});return}if(a.t>1.5){e.act=null;e.cd=rnd(.6,1.1)*Df.cd}return}
  if(a.k==='roar'){e.vx=0;walk(e,h,60);if(!a.go){if(a.t>a.tell){a.go=1;a.t=0;const p=headOf(e);SND.play('roar',1,1.1,pan(e.x),.6);FX.ring(p[0],p[1],430,34,.6);FX.ring(p[0],p[1],300,24,.45);shove(0,-.6,3);cam.tr=max(cam.tr,.8);PST.zx=p[0];PST.zy=p[1];PST.zoom=1;for(let i=0;i<26;i++){const g=rnd(-.9,.9)+(e.f>0?0:PI);FX.add({s:'line',x:p[0]+cos(g)*50,y:p[1]+sin(g)*50,vx:cos(g)*rnd(500,1200),vy:sin(g)*rnd(300,800),r:g,k0:rnd(.6,1.4),k1:.2,ky:2,dr:4,l:rnd(.2,.4),c:C_INK,z:2})}if(Math.hypot(P.x-p[0],P.y-50-p[1])<300)hurtHero(e.d*.8,sgn(P.x-e.x),e,{red:1});if(a.big){for(const d of[-1,1]){const X=cl(e.x+d*260,lock?lock[0]+60:e.x-260,lock?lock[1]-60:e.x+260),w=new Foe('wolf',X,colY(X)??e.y);w.st='spawn';w.dis=1;w.aw=1;w.sum=1;foes.push(w);L.total++;run.total++}}for(let i=0;i<(e.enr?4:3);i++){const X=cl(P.x+(i-1)*150+rnd(-40,40),lock?lock[0]+30:-1e9,lock?lock[1]-30:1e9);quill(X+rnd(-60,60),(colY(X)??P.y)-640-i*110,0,820,e,{mk:1,l:2.6})}}return}if(a.t>.7){e.act=null;e.cd=rnd(.5,.9)*Df.cd}return}}
 // pacing, weighing the distance
 if(e.cd<0&&e.gr&&!P.dead){const R=Math.random(),l=e.last;let k=ad<190?(R<.62?'swipe':R<.85?'pounce':'roar'):ad<430?(R<.60?'pounce':R<.80?'charge':'roar'):(R<.5?'charge':'pounce');if(k===l&&Math.random()<.6)k=k==='pounce'?'charge':'pounce';e.last=k;e.f=sgn(dx)||e.f;e.act={k,t:0,n:0,tell:{pounce:.52,swipe:.44,charge:.86,roar:.72}[k]*tm,red:k==='charge'||k==='roar'};SND.play('growl',.7,k==='swipe'?1:.7,pan(e.x),.2);return}
 let v=0;if(ad>20)e.f=sgn(dx);if(ad>330)v=e.f*230;else if(ad<150)v=-e.f*120;else v=e.f*60*sin(T*1.3+e.hx);e.vx+=(v-e.vx)*min(1,h*6);walk(e,h,60,{edge:1})};
/* 食人从首始: in the second sentence it goes for the head. up on its wings, across him at the height of his hat from one side, then from the other, then straight down. one word for each, and the red word cannot be met.
   a crossing turned aside brings it down there and then. after the fall its claws are in the ground and have to be pulled out again */
const HUA=/^(shou|stuck|fall)$/,HUH=210,HUR=326;
function huShou(e,h){let a=e.act;const tm=1-.045*(run.df||0);
 if(!a||!HUA.test(a.k)||e.broken>0||/broken|stun/.test(e.st)){e.air_=0;if(e.rot){e.th=0;e.rot=abs(e.rot)<.6?0:lp(e.rot,0,min(1,h*11))}
  if(a||!e.enr||e.cd>=0||!e.gr||e.broken>0||e.st!=='idle'||P.dead||nuPick(e,'')!=='shou')return false;
  e.last='shou';e.f=sgn(P.x-e.x)||e.f;e.th=e.vv=0;a=e.act={k:'shou',i:0,t:0,tell:.50*tm,sl:e.nuF?1.2:1};SND.play('growl',.8,.75,pan(e.x),.2);SND.play('flap',.6,.8,pan(e.x))}
 const q=e.sq,Df=df(),k=a.k,i=a.i,lo=(lock?lock[0]:e.x-900)+92,hi=(lock?lock[1]:e.x+900)-92,G=colY(e.x,min(P.y,e.y)-40)??P.y,g=min(G,P.gr?P.y:G),dx=P.x-e.x,px=e.x,py=e.y;
 if(e.st!=='idle')e.st='idle';
 /* frozen in the air it has dropped out of its own path: it lets go of the whole thing */
 if(k==='shou'&&a.py!==undefined&&abs(e.y-a.py)>24){e.act=null;e.cd=.45;return false}
 a.t+=h;springy(e,h);wolfTail(e,h,k==='shou'?5:2.5);
 const to=(v,x,r)=>{e[v]=lp(e[v]||0,x,min(1,h*r))},wing=(w,o,r=14)=>{to('wa',w,r);to('wo',o,r)},
  /* two beats of the wings hold it up: the body sinks while they rise */
  beat=(m,v=15)=>{const f0=e.wb_||0;e.wb_=(f0+h*v)%TAU;if(e.wb_<f0)SND.play('flap',.42,1,pan(e.x));wing(m+42*sin(e.wb_),1,26);return-9*cos(e.wb_)},
  /* drawn to a place in the air as if on a spring: it overshoots a little and settles */
  glide=(x,y,w)=>{e.vx+=((x-e.x)*w*w-1.55*w*e.vx)*h;e.vv+=((y-e.y)*w*w-1.55*w*e.vv)*h;e.x=cl(e.x+e.vx*h,lo,hi);e.y=min(e.y+e.vv*h,G-14)},
  /* to face the other way it stands on its tail and falls over: nose up, there it changes hands */
  face=(f,th,r=13)=>{if(e.f!==f){to('th',1.75,17);wing(92,1,24);if(e.th>1.36)e.f=f}else to('th',th,r)},
  /* which side has the room for a run at him */
  side=s=>{const R=s=>s>0?hi-P.x:P.x-lo;return R(s)<190&&R(-s)>R(s)?-s:s},
  next=(i,tell,red)=>{e.act={k:'shou',i,t:0,tell:tell*tm*a.sl,red:red?1:0,s:side(sgn(e.x-P.x)||-e.f),sl:a.sl}},
  /* the pitch that wolfAt gives by itself is taken off again: here the path says how it lies in the air */
  done=()=>{const b=e.act;e.rot=((b?b.go&&!b.land?cl(-(e.vy||0)*.0011,-.36,.36):.13:0)-(e.th||0))/DG;e.air_=e.gr?0:1;e.kx=0;if(b)b.py=e.y;return true},
  /* the word hangs in the air between them, where the blow is going to come through */
  word=(w,c)=>{const p=headOf(e),k=c===1?.8:.42;FX.say(lp(p[0],P.x,k),lp(p[1]+20,P.y-110,c===1?.52:k),w,c,1.9)},
  glint=(l=.22)=>{if(a.gl||a.t<a.tell-l)return;a.gl=1;const p=wolfAt(e,i>2?30:62,i>2?20:48,0);FX.add({s:'star',x:p[0],y:p[1],k0:.4,k1:1.5,l:.22,vr:6,c:HX('#ffe9c0'),z:2});FX.add({s:'glow',x:p[0],y:p[1],k0:1,k1:a.red?4:2.6,l:.24,a:.9,c:HX(a.red?'#ff2a1a':'#ff9a5a'),ad:0xff000000,z:2});SND.play('th',.4,1.5,pan(e.x));if(a.red)SND.play('gong',.5,1.6,pan(e.x))};
 if(k==='shou'){const u=a.t/a.tell;to('maw',a.go?1.1:.5,12);to('hd',a.go?.35:-.35,10);
  if(i===0){
   if(e.gr){if(abs(dx)>14)e.f=sgn(dx);e.vx=0;walk(e,h,60);to('low',1.75,14);wing(100,1,15);to('th',.10,12);if(u>.42){a.s=side(sgn(e.x-P.x)||-e.f);e.gr=false;e.jumped=1;e.vy=0;e.vv=-900;e.vx=-e.f*60;q.v=8;e.low=0;SND.play('flap',1,.75,pan(e.x),.3);SND.play('jump',.7,.6,pan(e.x));FX.dust(e.x,e.y,1,9,1.8);FX.dust(e.x,e.y,-1,9,1.8);shove(0,-.35,1)}}
   else{const b=beat(120,24);glide(cl(P.x+a.s*HUR,lo,hi),g-HUH+b,9.5);face(-a.s,.5);if(a.t>=a.tell&&e.y<g-150)next(1,.50)}
   return done()}
  if(!a.go){const last=i>2;to('low',0,12);if(!a.w){a.w=1;word('从首始'[i-1],last?1:4);if(last)SND.play('growl',.9,.6,pan(e.x),.3)}
   if(!last){const b=beat(118),r=cl((a.t-a.tell+.17)/.13);glide(cl(P.x+a.s*(HUR+22*r),lo,hi),g-HUH-16*r+b,10);if(r>0&&e.f===-a.s)wing(94,1,24);face(-a.s,r>0?.55:.06);glint();
    if(a.t>a.tell&&e.f===-a.s&&e.th<1){a.go=1;a.t=0;const X=cl(P.x+cl(P.vx*.2,-60,60),lo,hi);a.x0=e.x;a.y0=e.y;a.X=X;a.y=min(G,P.gr?P.y:G)-30;a.t1=cl(abs(X-e.x)/960,.25,.40);a.v=abs(X-e.x)/a.t1*1.4;SND.play('wh',1,.72,pan(e.x),.2);SND.play('growl',.8,1.25,pan(e.x))}}
   else{const f=a.lk?e.f:sgn(dx)||e.f,b=beat(112,19),L_=a.t>a.tell-.20;if(!a.lk){a.x=cl(P.x,lo-30,hi+30);if(L_&&e.f===f)a.lk=1}glide(cl(a.x-e.f*46,lo,hi),g-258+b*.6-(L_?14:0),a.lk?17:9.5);face(f,L_?.62:.22);if(L_)wing(90,1,26);glint(.24);
    if(a.t>a.tell&&a.lk){a.go=1;a.t=0;a.v=420;a.g=colY(e.x+e.f*46,e.y)??G;SND.play('wh',1,.5,pan(e.x),.3);SND.play('roar',.5,1.5,pan(e.x),.3);e.vx=0}}
   return done()}
  if(i<3){const f=e.f;
   // down along a curve, flat where his head is, and up again on the far side
   if(a.t<a.t1){const v=a.t/a.t1;e.x=lp(a.x0,a.X,v*(.6+.4*v));e.y=lp(a.y0,a.y,1-Math.pow(1-v,2))}else{const v=a.t-a.t1;e.x=cl(e.x+f*max(430,a.v*(1-v*1.5))*h,lo,hi);e.y=lp(a.y,g-HUH-22,Math.pow(min(1,v/.36),1.65));if(v>.34){next(i+1,i<2?.36:.65,i>1);return done()}}
   e.vx=(e.x-px)/h;e.vv=(e.y-py)/h;to('th',cl(Math.atan2(-e.vv,abs(e.vx)+90)*.9,-.85,.9),20);wing(a.t<a.t1*.72?138:104,a.t<a.t1*.72?.62:1,18);e.low=0;
   const c=wolfAt(e,52,26,0);if(!a.cl&&(c[0]-P.x)*f>-34){a.cl=1;for(let j=-1;j<2;j++)for(const[c_,k_,l_]of[[C_INK,1.25,.2],[HX('#ffb08a'),1.05,.14]])FX.add({s:'lens',x:c[0]+f*(26-j*12),y:c[1]+j*15,vx:f*300,r:(f<0?PI:0)+f*.2,k0:.4,k1:k_,ky:c_===C_INK?2.2:1.1,ky1:.2,l:l_,c:c_,hold:.5,z:2});SND.play('wh',.8,1.2,pan(e.x))}
   if(Math.random()<h*70)FX.add({s:'line',x:e.x-f*rnd(20,90),y:e.y-rnd(30,150),vx:f*rnd(120,260),r:Math.atan2(e.vv,e.vx),k0:rnd(.8,1.6),k1:.2,ky:1.4,l:.2,a:.65,c:C_INK,z:Math.random()<.5?0:1});for(const t of L.tf)if(abs(t.x-e.x)<130&&e.y>g-150)t.v+=f*h*70;
   if(!a.hit&&Math.hypot(P.x-c[0],cl(c[1],P.y-88,P.y-24)-c[1])<54){if(hurtHero(e.d,f,e)){a.hit=1;e.hs=.09}else if(P.inv>0)a.hit=1;if(e.act!==a)return done()}
   return done()}
  // the third word: wings shut, claws first
  a.v=min(1900,a.v+5200*h);e.y+=a.v*h;to('th',-1.2,24);wing(100,.24,20);e.vv=a.v;if(Math.random()<h*90)FX.add({s:'line',x:e.x+rnd(-60,60),y:e.y-rnd(60,220),vy:260,r:PI/2,k0:rnd(1,2),k1:.3,ky:1.5,l:.18,a:.7,c:C_INK,z:1});
  if(e.y>=a.g){const X=e.x+e.f*46;e.y=a.g;e.gr=true;e.vy=e.vx=0;q.v=-9;q.y=.8;e.th=-.5;e.act={k:'stuck',t:0,go:1,tell:0,l:1.76,p:.42};slam(X,a.g,1.55,0,{foe:1});for(let j=0;j<9;j++)FX.add({s:'stone',x:X+rnd(-30,30),y:a.g-6,vx:rnd(-330,330),vy:-rnd(160,560),g:1500,l:rnd(.6,1.1),k0:rnd(.25,.6),r:rnd(0,6),vr:rnd(-12,12),c:HX('#3a3540'),bounce:1,hold:.8,z:1});if(abs(P.x-X)<112&&P.y>a.g-92)hurtHero(e.d*1.25,sgn(P.x-X)||e.f,e,{red:1});if(!P.dead)e.hs=.06}
  return done()}
 e.vv=0;
 // claws in the ground to the wrist: it heaves, and heaves, and the last heave has it out
 if(k==='stuck'){e.vx=0;walk(e,h,60,{edge:1});const n=a.l-a.t;to('low',1.15-.5*(a.j||0),12);to('hd',-.55+.7*(a.j||0),12);to('maw',.2+.9*(a.j||0),16);if((a.p-=h)<0&&n>.12){a.p=.40;a.j=1;q.vx=-e.f*330;SND.play('growl',.5,1.2,pan(e.x));SND.play('hm',.3,.8,pan(e.x));const X=e.x+e.f*50;for(let j=0;j<4;j++)FX.add({s:'stone',x:X+rnd(-26,26),y:e.y-4,vx:rnd(-160,160),vy:-rnd(90,300),g:1300,l:rnd(.4,.7),k0:rnd(.16,.34),r:rnd(0,6),vr:rnd(-9,9),c:HX('#3a3540'),bounce:1,hold:.8,z:1});FX.dust(X,e.y,-e.f,3,1.2)}a.j=max(0,(a.j||0)-h*3.4);to('th',-.46+.36*a.j,18);wing(lp(192,118,a.j),lp(.5,1,a.j),14);
  if(n<=0){e.act=null;e.cd=rnd(.5,.8)*Df.cd;q.v=7;e.kx=-e.f*230;const X=e.x+e.f*50;FX.dust(X,e.y,1,7,1.6);FX.dust(X,e.y,-1,7,1.6);SND.play('cloth',.6,.6,pan(e.x));SND.play('growl',.7,.9,pan(e.x));e.vy=-250;e.gr=false;e.jumped=1;for(let j=0;j<8;j++)FX.add({s:'stone',x:X+rnd(-26,26),y:e.y-8,vx:-e.f*rnd(-60,300),vy:-rnd(200,520),g:1400,l:rnd(.6,1),k0:rnd(.2,.5),r:rnd(0,6),vr:rnd(-12,12),c:HX('#3a3540'),bounce:1,hold:.8,z:1})}return done()}
 // turned aside in the middle of a crossing: it comes down on its chin and lies there
 if(!a.land){e.vx=a.v;walk(e,h,60,{g:2300,vm:1300});to('th',-.75,9);wing(60+30*sin(T*40),1,18);to('maw',1.2,16);if(e.gr){a.land=1;a.t=0;q.v=-10;q.vx=e.f*300;slamFx(e.x+e.f*60,e.y,1.1);SND.play('quake',.6,1.1,pan(e.x),.4);SND.play('hh',.7,.7,pan(e.x),.3);shove(0,.7,2);FX.dust(e.x+e.f*70,e.y,1,9,1.7);FX.dust(e.x-e.f*60,e.y,-1,9,1.7)}}
 else{const n=a.l-a.t,r=cl(1-n/.34);e.vx=a.v*Math.exp(-a.t*6);walk(e,h,60,{edge:1});to('th',(-.16+.05*sin(a.t*9)*Math.exp(-a.t*2))*(1-r),14);to('low',lp(2,.4,r),12);to('hd',lp(-.7,0,r),9);to('maw',.45+.2*sin(a.t*8),10);wing(lp(207+4*sin(a.t*7),170,r),lp(.9,.2,r),12);yaoStars(e,h*(1-r),150);if(n<=0){e.act=null;e.cd=.35}}
 return done()}
/* a crossing met with the guard: no third word. where it falls it stays for a while */
function huBack(e,d){const a=e.act;if(!a||a.k!=='shou'||!a.go||a.i>2)return false;e.po+=98*(1+.005*bv('j1'))*(nuOn(e)?NU.po:1);e.cd=.5;e.gr=false;e.vy=-190;e.th=e.th||0;if(e.po>=e.pm){e.breakGuard({dir:d});return true}
 e.act={k:'fall',t:0,go:1,tell:0,l:1.8,v:d*250};e.sq.v=4;return true}
/* what a machine that plays may know of it */
function huBot(e){const a=e.act;if(!a)return;if(a.k==='stuck'||a.k==='fall')return 0;if(a.k!=='shou')return;if(!a.go||a.hit)return 0;if(a.i>2)return a.g-e.y<a.v*.15&&abs(P.x-e.x-e.f*46)<150?'red':0;const c=wolfAt(e,52,26,0),d=(P.x-c[0])*e.f;return d>-30&&d<150?1:0}
/* the earth it is stuck in lies over its claws */
function huOver(e,top){const a=e.act;if(top!==undefined||!a||a.k!=='stuck')return;const X=e.x+e.f*50,k=min(1,a.t*9)*(1+.5*max(0,1-a.t*5)),j=(a.j||0)*2.4;for(let i=0;i<7;i++){const u=(i-3)/3,x=X+u*40+sin(i*7.1)*5;GL.putr(FXS.stone,x+sin(T*50+i)*j,e.y-3-(1-u*u)*7*k,i*1.7,(1.1-abs(u)*.5)*k,(.72-abs(u)*.3)*k,1,HX(i%2?'#2c2833':'#1d1a22'))}}
/* its shadow on the ground while it is up; where the third word will fall, a ring that closes */
function huUnder(e){const a=e.act;if(!a||a.k!=='shou'&&a.k!=='stuck')return;if(a.k==='stuck'){const X=e.x+e.f*50,k=min(1,a.t*9);GL.putr(FXS.crack,X,e.y+3,0,.72*k,.9*k,.85,C_INK);return}
 const g=colY(e.x,e.y)??e.y,u=cl((g-e.y)/300);if(!e.gr)GL.putr(FXS.shadow,e.x,g+4,0,lp(1.25,.85,u),.42,lp(.55,.34,u),HX('#141018'));
 if(a.i>2){const X=a.x??P.x,y=(a.g??colY(X,P.y-40))??P.y,l=a.go?1:cl(a.t/a.tell);HPT.spot({x:X,y,t:l,l:1,R:112});if(a.lk)GL.putr(FXS.shadow,X,y+3,0,1.1,.5,.7,HX('#5a0a08'))}}
/* ---- things sent at him ---- */
const HOST={
 hex(s,h){if(s.t<2.6){const a=Math.atan2(P.y-52-s.y,P.x-s.x),v=Math.hypot(s.vx,s.vy),b=Math.atan2(s.vy,s.vx),d=((a-b+PI*3)%TAU)-PI,q=b+cl(d,-1.7*h,1.7*h);s.vx=cos(q)*v;s.vy=sin(q)*v}if(Math.random()<h*30)FX.add({s:'dot',x:s.x+rnd(-6,6),y:s.y+rnd(-6,6),vx:-s.vx*.1,vy:-s.vy*.1,k0:rnd(.1,.24),k1:.02,l:.4,c:HX(any(['#7a4ab0','#2a1c3a'])),z:0});const f=colY(s.x);if(f!==null&&s.y>f-8){FX.ink(s.x,f-8,-PI/2,6,240,{sp:1,c:HX('#3a2058')});s.t=99;return}if(Math.hypot(P.x-s.x,P.y-52-s.y)<34){if(hurtHero(s.d,sgn(s.vx),s.src,{y:s.y,pro:s})&&!s.own)s.t=99}},
 sigil(s,h){if(s.t<s.fuse)return;if(!s.b){s.b=1;SND.play('boom',.6,.9,pan(s.x));slamFx(s.x,s.y,.7,{c:HX('#2a1c3a'),glow:HX('#a060ff')});for(let i=0;i<14;i++)FX.add({s:'flame'+(i&1),x:s.x+rnd(-s.r,s.r)*.7,y:s.y,vy:-rnd(240,620),dr:2.4,k0:rnd(.6,1.1),k1:.08,l:rnd(.3,.5),c:HX(any(['#7a4ab0','#c08aff','#3a2058'])),ad:0x60000000,z:1})}if(!s.dn&&s.t<s.fuse+.2&&abs(P.x-s.x)<s.r&&P.y>s.y-150&&P.y<s.y+20){s.dn=1;hurtHero(s.d,sgn(P.x-s.x),s.src,{red:1})}},
 mine(s,h){const f=FX.ground(s.x,s.y-s.vy*h-4,s.y);if(f!==null&&s.vy>0){s.y=f-6;s.vy=0;s.vx=0;s.g=0}if(s.t>.92&&!s.b){s.b=1;boomFx(s.x,s.y-14,.8,'m');SND.play('boom',.6,1.1,pan(s.x));if(Math.hypot(P.x-s.x,P.y-40-s.y)<s.r+8)hurtHero(s.d,sgn(P.x-s.x),null,{by:'zboom'})}}};
const HPT={
 hex(s){const a=Math.atan2(s.vy,s.vx),c=s.own?HX('#b8261c'):HX('#2a1c3a');GL.putr(FXS.glow,s.x,s.y,0,.62,.62,.85,s.own?HX('#ff7a4a'):HX('#a060ff'));GL.putr(FXS.jet1,s.x+cos(a)*6,s.y+sin(a)*6,a+PI,.30,.40,1,c);GL.putr(FXS['spl'+(s.t*9&3)],s.x,s.y,T*6,.17,.17,1,c);GL.putr(FXS.dot,s.x,s.y,0,.30,.30,1,s.own?C_PAPER:HX('#d8b8ff'))},
 sigil(s){const u=min(1,s.t/s.fuse),on=s.t>=s.fuse,a=on?max(0,1-(s.t-s.fuse)*3):.45+.5*u,k=s.r/56;GL.putr(FXS.ringS,s.x,s.y+2,0,k*1.0*(on?1.2:lp(1.5,1,u)),k*.30*(on?1.2:lp(1.5,1,u)),a,HX('#8a2ac0'));GL.putr(FXS.glow,s.x,s.y,0,k*1.3,.32,a*(.4+.5*u),HX('#c03aff'),0x60000000);if(!on)GL.rect(s.x-s.r*u,s.y-1,s.r*2*u,2.4,HX('#e0503a',.8))},
 mine(s){const p=1+.2*sin(s.t*30*s.t);GL.putr(FXS['spl'+(s.x&3)],s.x,s.y,0,.15*p,.15*p,1,C_INK);GL.putr(FXS.glow,s.x,s.y,0,.5*p,.5*p,.9,HX('#ff5a3a'));GL.putr(FXS.dot,s.x,s.y,0,.24*p,.24*p,1,HX('#ff7a4a'))}};
/* a mark over the heads of the chosen, and lines between those who are bound */
function eliteDraw(e,top){if(!e.af.length)return;const s=e.af.map(a=>EAF[a]).join('');GL.putr(text(s,22,2),e.x,top-16,0,1);GL.rect(e.x-s.length*11-5,top-29,s.length*22+10,2,HX('#b8261c'));GL.rect(e.x-s.length*11-5,top-4,s.length*22+10,2,HX('#b8261c'))}
