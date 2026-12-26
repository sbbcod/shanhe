'use strict';
/* ---- the breath of 瘴林, and what can be done about it.
   the whole wood draws one breath every eleven seconds: light runs up into the caps, the violet comes out of the low ground, stands, and goes down again.
   it is not a wall. he may walk into it; it fills him first and hurts him after. a lamp eats a hole in it. a flame in the thick of it sets off the lot, whoever is inside ---- */
const MIT=11,MFU=.55,MIV=900,MIA={lg:0,ht:0,cg:0,th:0,c:[],fr:0,near:null},MLO=/^(sheying|xiegou|fei)$/;
const miaMix=(a,b,k)=>HX('#'+mx(a,b,k).map(v=>(v|0).toString(16).padStart(2,'0')).join(''));
/* from violet to alight, in nine steps: the low, the middle, the high */
const MRA=[['#451a5c','#ff5a1e'],['#8a4fa8','#ff8a2c'],['#dcc0f0','#ffd27a']].map(([a,b])=>[...Array(9)].map((_,i)=>miaMix(a,b,i/8)));
/* ================= how full the low ground is ================= */
const miaBr=u=>u<.20?ss(0,.20,u):u<.62?1:u<.80?1-ss(.62,.80,u):0,
 miaLv=g=>{let l=g.hold??miaBr(phs(T,MIT,g.p||0));const d=g.dry??-99;return T<d?0:T<d+2.6?l*ss(0,2.6,T-d):l},
 /* the caps are the clock: they light up a moment before it rises */
 miaGl=x=>{const u=phs(T,MIT,miaP(x));return u<.62?1:u<.82?1-.72*ss(.62,.82,u):u<.88?.28:.28+.72*ss(.88,1,u)},
 miaP=x=>-x*.00055,
 /* how far a lamp reaches just now */
 miaR=g=>!(g.t>0)?0:(g.r||205)*ss(0,.5,12-g.t)*(g.t<2.6?.35+.65*ss(0,2.6,g.t):1),
 miaHole=(x,y)=>{let k=1;for(const g of MIA.lit){const r=miaR(g),d=Math.hypot(x-g.x,(y-g.y+52)*1.15);if(d<r)k=min(k,ss(r*.66,r,d))}return k};
MIA.lit=[];
/* how thick it is just here: 0 is clean air. loose clouds count as well */
function miaTh(x,y){let m=0;if(!L)return 0;for(const g of L.gm)if(g.k==='zq'&&g.lv>.04&&x>g.x0&&x<g.x1&&y<g.y+30&&y>g.y-g.h*g.lv-6)m=max(m,g.lv*min(1,(x-g.x0)/50,(g.x1-x)/50));for(const c of MIA.c){const d=Math.hypot(x-c.x,(y-c.y)*1.2);if(d<c.r)m=max(m,.95*min(1,c.t*5,(c.l-c.t)*1.6)*min(1,(c.r-d)/40))}return m>0?m*miaHole(x,y):0}
const miaAt=(x,y)=>{for(const g of L.gm)if(g.k==='zq'&&x>g.x0-20&&x<g.x1+20&&y<g.y+60&&y>g.y-g.h-90)return g;return null};
/* a cloud that belongs to no hollow: out of a bladder, out of a hoofprint */
const miaCloud=(x,y,r,l,o={})=>{if(MIA.c.length>18)MIA.c.shift();const f=colY(x,y-12);MIA.c.push({x,y,r,l,t:0,vx:0,vy:0,fy:f!==null&&f<y+r?f:1e9,s:Math.random()*99|0,...o})},
 /* said once, however many of them walked into it */
 miaSaid=(x,y,s='中计',k=.9)=>{if(T-(MIA.sy??-9)<.35&&T>=MIA.sy)return;MIA.sy=T;FX.say(x,y,s,2,k)};
/* ================= a flame in the thick of it ================= */
function miaFuse(g,x){if(g.fu||g.bx||(g.lv||0)<.55||T<(g.dry??-99)+1)return 0;g.fu={t:0,x:cl(x,g.x0+10,g.x1-10),lv:g.lv};SND.play('fire',.9,1.5,pan(x),.3);SND.play('charge',.6,2.1,pan(x));MIA.fr=T;return 1}
function miaBang(g,x){const y=miaFl(g,x)??g.y,h=g.h*(g.bx.lv||1);if(y-g.y<-h)return;const n=g.bx.k++;if(n%2===0){boomFx(x,y-h*.45,h/118,'f');FX.add({s:'puff'+(n%3),x,y:y-h*.7,vy:-rnd(60,130),dr:1.4,k0:.7,k1:2.1,l:rnd(.8,1.3),a:.62,c:HX('#3a2338'),r:rnd(0,6),vr:rnd(-1,1),z:1})}else{for(let i=0;i<7;i++)FX.add({s:'flame'+(i&1),x:x+rnd(-34,34),y:y-rnd(0,20),vx:rnd(-120,120),vy:-rnd(260,760),dr:2.4,k0:rnd(.6,1.25),k1:.08,l:rnd(.25,.5),c:HX(any(['#ff6a2a','#ffb03a','#e02a1a'])),ad:0x80000000,z:1});FX.add({s:'glow',x,y:y-h*.4,k0:1,k1:2.6,l:.2,a:.8,c:HX('#ffb03a'),ad:0xff000000,z:2})}
 if(n<2||n%4===0)SND.play('boom',n<2?1:.45,n<2?.72:.95,pan(x),n<2?.5:0);FX.dust(x,y,x<g.bx.x?-1:1,2,1.1)}
/* what it does to whoever is in it */
function miaBurn(g,e,b){const dir=sgn(e.x-b.x)||1;if(e.B.zbang)return e.B.zbang(e,g,b);const r=eb(e,(e.B.big?92:62)*(1+.8*L.b),{lv:2,kx:230,ky:-540,launch:!e.B.big&&!e.B.mini,dir,x:e.x,y:e.y-e.cy,nc:5,fire:1,stag:3,ang:-PI/2});if(r)miaSaid(e.x,e.y-e.cy-56);if(alive(e)&&!e.B.boss)ignite(e,1.6)}
GIM.zq=(g,h)=>{const was=g.lv||0;g.lv=miaLv(g);const mid=(g.x0+g.x1)/2,near=P.x>g.x0-760&&P.x<g.x1+760&&abs(P.y-g.y)<560;
 if(near&&g.lv>.02&&was<=.02&&!g.dry0){SND.play('slow',.20,.52,pan(mid));SND.play('cloth',.30,.45,pan(mid))}
 if(g.fu){const f=g.fu;f.t+=h;const E=max(f.x-g.x0,g.x1-f.x)*cl(f.t/MFU);if(near)for(const s of[-1,1]){const x=f.x+s*E;if(x>g.x0&&x<g.x1&&Math.random()<h*90){const y=(miaFl(g,x)??g.y)-g.h*g.lv*rnd(.4,.95);FX.add({s:'star',x,y,k0:.12,k1:.34,l:.14,r:rnd(0,3),c:HX('#fff0b0'),z:2});FX.add({s:'line',x,y,vx:-s*rnd(60,260),vy:rnd(-160,60),g:500,k0:.24,k1:.04,ky:2,vel:1,l:.24,c:HX('#ffb03a'),ad:0x80000000,z:2})}}
  if(f.t>=MFU){g.bx={x:f.x,t:0,n:0,k:0,lv:max(.7,f.lv),hit:new Set()};g.fu=null;g.dry=T+9.6;if(near){shove(0,-1,3);slowmo(.32,.26);if(!calm)PST.impact=max(PST.impact||0,.06);SND.duck(.7);SND.play('thunder',.5,.8,pan(mid));rumble('crack')}}}
 if(g.bx){const b=g.bx;b.t+=h;const d=b.t*MIV;while(b.n*90<d&&b.n<40){for(const s of b.n?[-1,1]:[1]){const x=b.x+s*b.n*90;if(x>g.x0-10&&x<g.x1+10&&near)miaBang(g,x)}b.n++}
  const top=g.y-g.h*b.lv;for(const e of foes.slice())if(alive(e)&&!b.hit.has(e)&&e.x>g.x0-30&&e.x<g.x1+30&&abs(e.x-b.x)<d&&e.y>top-14&&e.y-e.cy<g.y+20){b.hit.add(e);miaBurn(g,e,b)}
  if(!b.me&&!P.dead&&P.x>g.x0-16&&P.x<g.x1+16&&abs(P.x-b.x)<d&&P.y>top+16&&P.y<g.y+30){b.me=1;MIA.lg*=.4;bite(g,15,sgn(P.x-b.x)||P.f,{by:'zhangbao',up:620,vx:240})}
  if(d>max(b.x-g.x0,g.x1-b.x)+MIV*.4)g.bx=null}};
/* the floor under a place in the hollow. asked once */
const MFL=new WeakMap();
function miaFl(g,x){let m=MFL.get(g);if(!m)MFL.set(g,m=new Map());const i=Math.round(x/16);let y=m.get(i);if(y===undefined){y=colY_(x,g.y-g.h*.6);if(y===null||y>g.y+70)y=g.y;m.set(i,y)}return y}
/* ================= the lamps ================= */
/* the face of the one who drives sickness out, on a post, with a basket of coals on his head. struck, his four eyes open */
function miaLight(g,by=1){if(g.t>0){if(!by||g.t>10.6)return;/* put out on purpose only: never in the press of a fight */if(foes.some(e=>alive(e)&&abs(e.x-g.x)<190&&abs(e.y-g.y)<130)){g.s=1;return}g.t=0;g.s=1;SND.play('fire',.5,2,pan(g.x));for(let i=0;i<8;i++)FX.add({s:'puff'+(i%3),x:g.x+rnd(-8,8),y:g.y-126,vx:rnd(-40,40),vy:-rnd(30,120),dr:1.6,k0:.16,k1:.6,l:rnd(.5,1),a:.6,c:HX('#6a5668'),z:1});return}
 g.t=12;g.s=1;if(by)MIA.lt=1;SND.play('fire',.95,.85,pan(g.x),.3);SND.play('gong',.30,1.7,pan(g.x));FX.lit(g.x,g.y-120,300,1.5,.4,HX('#ffb050'));FX.ring(g.x,g.y-70,190,16,.42);for(let i=0;i<12;i++)FX.add({s:'line',x:g.x,y:g.y-124,vx:rnd(-240,240),vy:-rnd(80,420),g:760,dr:1,k0:rnd(.12,.3),k1:.04,ky:2,vel:1,l:rnd(.3,.7),c:HX(any(['#ffd27a','#ff9a3a','#fff0c0'])),ad:0x80000000,z:2});
 bloom(g.x,g.y-60,300,.8);const q=miaAt(g.x,g.y-40);if(q)miaFuse(q,g.x)}
GIM.zd=(g,h)=>{g.s=(g.s||0)*Math.exp(-h*8);if(g.t>0){g.t-=h;if(abs(P.x-g.x)<800&&abs(P.y-g.y)<520){const k=g.t<2.6?.55+.45*g.t/2.6:1;if(Math.random()<h*26*k)FX.add({s:'flame'+(rnd(0,2)|0),x:g.x+rnd(-9,9),y:g.y-124,vx:rnd(-16,16),vy:-rnd(60,170),dr:1,k0:rnd(.28,.52)*k,k1:.05,l:rnd(.28,.5),c:HX(any(['#ff7a2a','#ffb03a','#ffd98a'])),ad:0x90000000,z:1});if(Math.random()<h*4)FX.add({s:'dot',x:g.x+rnd(-8,8),y:g.y-130,vx:rnd(-20,20),vy:-rnd(60,150),k0:.12,k1:.03,l:rnd(.6,1.2),c:HX('#ffcf7a'),ad:0x80000000,z:1})}
  if(g.t<=0){g.t=0;for(let i=0;i<5;i++)FX.add({s:'puff'+(i%3),x:g.x,y:g.y-126,vx:rnd(-20,20),vy:-rnd(30,80),k0:.14,k1:.5,l:.8,a:.5,c:HX('#6a5668'),z:1})}}};
/* ================= the ones that burst ================= */
const miaDaze=(e,t=.9,l=3.6)=>{if(!alive(e)||e.B.boss)return;e.zdz=T+t+l;e.zdn=T+t;if(e.B.big||e.B.mini||e.el){e.po+=e.pm*.3;e.cd=max(e.cd,.7);return}e.act=null;if(e.tr&&e.tr.end)e.tr.end();if(e.F){e.F.draw=0;e.F.gl=0}if(e.st==='air'||e.st==='down'||!e.gr&&!e.B.fly)return;if(e.F){e.set('hurt',t);e.rc=0;e.rk=.9}else{e.st='hurt';e.t=0;e.dur=t}};
function miaBurst(g){g.t=14;g.s=1;const x=g.x,y=g.y-34;SND.play('splat',.7,1.5,pan(x),.2);SND.play('cloth',.6,.7,pan(x));SND.play('boom',.25,1.9,pan(x));shove(P.f*.3,-.2,1);P.hs=max(P.hs,.04);FX.ring(x,y,170,15,.4);
 for(let i=0;i<20;i++){const a=rnd(-PI,0)+rnd(-.3,.3),v=rnd(60,420);FX.add({s:'puff'+(i%3),x,y,vx:cos(a)*v,vy:sin(a)*v*.7,dr:2.8,k0:rnd(.16,.3),k1:rnd(.7,1.4),l:rnd(.7,1.5),a:.74,c:HX(any(['#e6c552','#f4e2a0','#c98a9a'])),r:rnd(0,6),vr:rnd(-1.4,1.4),z:1})}for(let i=0;i<16;i++)FX.add({s:'dot',x,y,vx:rnd(-260,260),vy:-rnd(20,330),g:120,dr:1.6,k0:rnd(.06,.16),k1:.03,l:rnd(.8,1.9),c:HX(any(['#fff0b0','#ffe27a'])),ad:0x60000000,z:1});
 for(let i=0;i<7;i++)FX.add({s:'petal',x,y,vx:rnd(-220,220),vy:-rnd(90,330),g:760,dr:.8,k0:rnd(.3,.6),k1:.2,l:rnd(.6,1.1),r:rnd(0,6),vr:rnd(-9,9),c:HX(any(['#9a5684','#f4e6c4'])),z:1});
 around(x,y,148,e=>{miaDaze(e);if(!e.B.boss&&!e.B.big)miaSaid(e.x,e.y-e.cy-50,'乱',.8)})}
GIM.zb=(g,h)=>{g.s=(g.s||0)*Math.exp(-h*6);if(g.t>0)g.t=max(0,g.t-h)};
/* the ones who have breathed that in: what they swing at the first thing they see, and it is not always him */
function miaMad(h){for(const e of foes){if(!(e.zdz>T)||!alive(e))continue;if(T>e.zdn&&!e.zdg){e.zdg=1;const o=foes.filter(q=>q!==e&&alive(q)&&abs(q.x-e.x)<230&&abs(q.y-e.y)<50).sort((a,b)=>abs(a.x-e.x)-abs(b.x-e.x))[0];if(o&&e.F&&e.gr&&!e.B.big&&ATK[e.k]&&!e.act){const c=ATK[e.k].filter(c=>!c.fn&&!/SHOT|CAST|THROW|BLINK|JUMP/.test(c.n));if(c.length){e.st='idle';startAct(e,any(c),.42);turnFoe(e,sgn(o.x-e.x))}}}
  const a=e.act;if(!a||e.zda===a)continue;const on=a.A&&a.A.a!==undefined?a.u>=a.A.a&&a.u<=a.A.b:a.go;if(!on)continue;for(const o of foes)if(o!==e&&alive(o)&&(o.x-e.x)*e.f>-16&&(o.x-e.x)*e.f<(e.F?108:74)*e.sc&&abs(o.y-e.y)<70){e.zda=a;eb(o,e.d*1.9,{lv:1,kx:200,ky:-60,dir:e.f,x:lp(e.x,o.x,.7),y:o.y-o.cy,stag:1.4});miaSaid(o.x,o.y-o.cy-52,'中计',.8);SND.play('cut',.6,1,pan(o.x));break}}
 for(const e of foes)if(e.zdg&&!(e.zdz>T))e.zdg=0}
/* ================= what it does to him ================= */
function miaStep(h){MIA.lit.length=0;for(const g of L.gm)if(g.k==='zd'&&g.t>0)MIA.lit.push(g);
 for(const c of MIA.c){c.t+=h;c.x+=c.vx*h;c.y+=c.vy*h;c.vx*=1-h*1.6;c.vy*=1-h*1.6}if(MIA.c.length&&MIA.c[0].t>MIA.c[0].l)MIA.c=MIA.c.filter(c=>c.t<c.l);
 const live=st==='play'&&!cine&&!P.dead,th=MIA.th=live?miaTh(P.x,P.y-(P.act&&P.act.n==='roll'?30:58)):0,was=MIA.lg;MIA.lg=cl(MIA.lg+(th>.12?th*h/(MIA.sl||3.4):-h/1.5));
 if(live){MIA.cg-=h;if(MIA.lg>.38&&MIA.cg<0){MIA.cg=lp(1.7,.75,MIA.lg);if(!P.act||P.act.n==='run')P.F.kick({cP:300,nP:520,y:-60});SND.play('hl',.16,.62,pan(P.x));for(let i=0;i<3;i++)FX.add({s:'puff'+i,x:P.x+P.f*13,y:P.y-72,vx:P.f*rnd(30,120)+P.vx*.4,vy:-rnd(0,50),dr:2,k0:.08,k1:.34,l:rnd(.4,.8),a:.7,c:HX('#b48ad6'),z:1})}
  if(MIA.lg>=1&&th>.12){if((MIA.ht-=h)<0){MIA.ht=.72;miaHurt(4)}}else MIA.ht=.2;
  // in it up to the neck, and out over the top of it while it still stood: he has learnt that much
  if(MIA.lg>.4)MIA.pk=1;else if(MIA.pk&&MIA.lg<.25){MIA.pk=0;if(L.gm.some(g=>g.k==='zq'&&g.lv>.6&&P.x>g.x0-260&&P.x<g.x1+260&&abs(P.y-g.y)<360))MIA.out=1}}
 // who does not come from here coughs too, and is the slower for it. nobody from here minds
 for(const e of foes){const t=MLO.test(e.k)||!alive(e)||e.B.boss?0:miaTh(e.x,e.y-e.cy);e.zq=t;if(t>.3&&(e.zqc=(e.zqc??rnd(.3,1.4))-h)<0&&abs(e.x-P.x)<700){e.zqc=rnd(1.2,2.4);if(e.F&&!e.act)e.F.kick({cP:340,nP:620});for(let i=0;i<2;i++)FX.add({s:'puff'+i,x:e.x+e.f*14,y:e.y-e.cy*1.45,vx:e.f*rnd(30,90),vy:-rnd(0,40),dr:2,k0:.07,k1:.28,l:.6,a:.6,c:HX('#b48ad6'),z:1})}}
 miaMad(h);
 // what else is burning in here
 if((MIA.fc=(MIA.fc||0)-h)<0){MIA.fc=.1;for(const g of L.gm){if(g.k!=='zq'||!(g.lv>.55)||g.fu||g.bx||P.x<g.x0-900||P.x>g.x1+900||abs(P.y-g.y)>600)continue;const hot=(x,y)=>x>g.x0+16&&x<g.x1-16&&y>g.y-g.h*g.lv&&y<g.y+30&&miaTh(x,y-10)>.5;for(const z of zones)if(/fire|lava/.test(z.k)&&z.t>.12&&hot(z.x,z.y-12)){miaFuse(g,z.x);break}for(const e of foes)if(e.burn>0&&alive(e)&&!e.B.boss&&hot(e.x,e.y-20)){if((e.zbt=(e.zbt||0)+1)>3){e.zbt=0;miaFuse(g,e.x);break}}for(const s of suns)if(hot(s.x,min(s.y+s.r*.8,g.y-10)))miaFuse(g,s.x)}}}
const miaHurt=d=>{if(P.act&&P.act.n==='EX'||bossDead&&T-bossDead<5)return;d*=df().dmg*(1-.01*bv('j4'));run.hp-=d;run.by='zhangqi';run.took=(run.took||0)+d;PST.hurt=max(PST.hurt,.55);P.F.flash=.6;P.F.kick({cP:420,nP:760,y:-90});SND.play('hm',.45,.8);SND.play('cloth',.4,.6);if(run.hp<=0)fall_(0)};
/* in it their feet are heavy */
{const f=clingStep;clingStep=function(e,h){const r=f(e,h);return e.zq>.3?r*(1-.36*e.zq):r}}
/* a stroke that meets a lamp, or a puffball, or the air itself when it is on fire */
function miaHit(x0,y0,x1,y1){for(const g of L.gm){if(g.k!=='zd'&&g.k!=='zb')continue;const w=g.k==='zd'?28:38,t=g.k==='zd'?140:78;if(max(x0,x1)<g.x-w||min(x0,x1)>g.x+w||max(y0,y1)<g.y-t||min(y0,y1)>g.y+4)continue;if(P.act){if(P.act.hit.has(g))continue;P.act.hit.add(g)}if(g.k==='zd')miaLight(g);else if(!(g.t>0))miaBurst(g)}
 const a=P.act;if(a&&a.A&&(a.A.fire||P.rg>0&&bl('xfk')))for(const x of[x0,x1]){const y=(y0+y1)/2;if(miaTh(x,y)>.5){const g=miaAt(x,y);if(g&&miaFuse(g,x))break}}}
/* ================= the rooms ================= */
const miaPool=(r,a,b,y,h)=>{const[x0,x1]=r.xx(a,b);return r.gim('zq',{x0,x1,y,h,p:miaP((x0+x1)/2)})},
 miaDeng=(r,u,h=0)=>{const x=r.at(u);return r.gim('zd',{x,y:sit(r.L,x,r.y-h-6),t:0})},
 miaBo=(r,u,h=0)=>{const x=r.at(u);return r.gim('zb',{x,y:sit(r.L,x,r.y-h-6),t:0,s0:r.rnd()*9|0})},
 miaCap=(r,u,w,h,fl)=>{const l=r.led(u,w,h,'p',{v:'cap'}),x=(l.x0+l.x1)/2;r.gim('zs',{x,y0:l.y+10,y1:fl===undefined?sit(r.L,x,r.y-6):r.y-fl,w});return l};
/* a hollow with a lamp at the bottom of it and somewhere to be above it: the whole rule in one place */
ROOM_.hollow={w:[880,1240],f(r){const w=r.w,a=w*.16,b=w*.84;r.dn(a,b,118);miaPool(r,a,b,r.y+118,126);miaDeng(r,w*.5,-118);miaCap(r,w*.24,138,28);miaCap(r,w*.61,138,28);const l=r.led(w*.5-92,184,150,'p',{v:'cap'});r.gim('zs',{x:(l.x0+l.x1)/2+40,y0:l.y+10,y1:sit(r.L,(l.x0+l.x1)/2+40,r.y+112),w:184});miaBo(r,w*.76,-118);
 r.foe(w*.34,-118);r.foe(w*.44,-118);r.foe(w*.64,-118);r.foe(w*.93,0);r.foe(w*.5,152);if(r.rnd()<.6)r.item(w*.5,150,'soul',{n:4})}};
/* from cap to cap over the long pool. below there is more to pick up, and less to breathe */
ROOM_.caps={w:[960,1420],f(r){const w=r.w,a=w*.10,b=w*.90,n=w>1180?4:3;r.dn(a,b,104);miaPool(r,a,b,r.y+104,122);for(let i=0;i<n;i++){const u=lp(a,b,(i+.5)/n);miaCap(r,u-68,136,[34,86,46,96][(i+(r.s_||0))%4])}miaDeng(r,w*.32,-104);miaDeng(r,w*.70,-104);miaBo(r,w*.5,-104);
 r.foe(w*.22,-104);r.foe(w*.42,-104);r.foe(w*.60,-104);r.foe(w*.80,-104);r.foe(w*(n%2?.665:.5),0,'xiegou');r.item(w*.5+46,-104,r.rnd()<.35&&r.o.gift?r.o.gift():'soul',{n:5})}};
/* under the hill it lies along the floor from end to end. somebody has been through with lamps before him */
ROOM_.lampway={w:[840,1260],roof:1,f(r){const w=r.w,n=w>1020?3:2;miaPool(r,24,w-24,r.y,108);for(let i=0;i<n;i++)miaDeng(r,w*(.18+.64*i/(n-1)));const l=r.led(w*.5-90,180,150);r.foe(w*.30,0);r.foe(w*.52,0);r.foe(w*.70,0);r.foe(w*.92,0);if(r.rnd()<.5)miaBo(r,w*.40);if(r.rnd()<.6)r.item(w*.5,150,'soul',{n:4})}};
KITS.zhang={hollow:6,caps:6,lampway:5,vale:3,wide:3,trench:3,spring:3,shelf:2,steps:2,ledges:2};SIGN.zhang=[['hollow',820],['caps',860],['lampway',760],['wide',860]];BITS.zhang='hop perch bump';
/* and what goes over all of it once the rest is built */
function miaMade(L,rnd){const at=(x,y)=>sit(L,x,y-40);for(const l of L.led)if(l.cr&&l.v==='slab')l.v='capo';
 for(const g of L.gm.slice())if(g.k==='spring')g.v='shroom';
 for(const r of L.rm||[])if(r.k==='vale'){const x0=r.x+r.w*.22,x1=r.x+r.w*.78,y=r.y+104;L.gm.push({k:'zq',x0,x1,y,h:112,p:miaP((x0+x1)/2)});const x=lp(x0,x1,.5+(rnd()-.5)*.3);L.gm.push({k:'zd',x,y:at(x,y),t:0})}
 for(const a of L.ar){const y=a.y,x0=a.x0+26,x1=a.x1-26;L.gm.push({k:'zq',x0,x1,y,h:110,p:miaP((x0+x1)/2)});let n=0;for(const u of[.5,.40,.60,.30,.70]){const x=lp(x0,x1,u),v=at(x,y);if(abs(v-y)>90||n)continue;n=1;L.gm.push({k:'zd',x,y:v,t:0})}for(const u of[.14,.86]){const x=lp(x0,x1,u+(rnd()-.5)*.06),v=at(x,y);if(abs(v-y)<16&&rnd()<.75)L.gm.push({k:'zb',x,y:v,t:0,s0:rnd()*9|0})}}
 for(const d of L.dec)if(!d.k&&d.i===2&&rnd()<.5)d.i=6;
 // no two alike side by side, and the stump with the face only now and then
 for(const[K,al,r]of[[d=>!d.k,[0,1,3,5,6,2],640],[d=>d.k==='in',[0,1,2,3,4,5],430]]){const O=L.dec.filter(K).sort((a,b)=>a.x-b.x);O.forEach((d,i)=>{if(d.k)d.i%=6;const nb=O.slice(max(0,i-6),i).filter(o=>abs(o.y-d.y)<240&&d.x-o.x<(!d.k&&o.i===4&&d.i===4?1500:r));if(nb.some(o=>o.i===d.i)){const c=al.filter(k=>!nb.some(o=>o.i===k));if(c.length)d.i=c[(d.x*7|0)%c.length]}})}
 const O={zs:-1,zq:1,zd:2,zb:2};L.gm.sort((a,b)=>(O[a.k]||0)-(O[b.k]||0));if(L.kind==='den'&&typeof feiDen==='function')feiDen(L,rnd)}
/* ================= how it looks ================= */
/* one heap of it: soft below, and along the top the curls the old painters gave to every cloud, in ink. white, so that it can be dyed */
function miaPuff(c,sd){seed(sd);const B=[],n=10;for(let i=0;i<n;i++){const a=(i+.5)/n,e=sin(PI*a);B.push([lp(-112,112,a)+rr(-10,10),-8-50*Math.pow(e,.8)*rr(.45,1.15),lp(26,54,e)*rr(.85,1.15)])}
 c.fillStyle=lin(c,0,-70,0,44,[0,'rgba(255,255,255,0)'],[.35,'rgba(246,240,252,.34)'],[.72,'rgba(236,226,246,.52)'],[1,'rgba(236,226,246,0)']);c.beginPath();c.ellipse(0,-6,142,46,0,0,7);c.fill();
 for(const[x,y,r]of B){c.fillStyle=rad(c,x-r*.2,y-r*.2,r*1.3,[0,'rgba(255,255,255,.70)'],[.5,'rgba(240,232,250,.50)'],[1,'rgba(224,212,240,0)']);c.beginPath();c.arc(x,y,r*1.3,0,7);c.fill()}
 for(let i=0;i<n;i+=1){const[x,y,r]=B[i];c.fillStyle=rad(c,x+r*.25,y+r*.75,r*1.05,[0,'rgba(70,40,96,.30)'],[1,'rgba(70,40,96,0)']);c.beginPath();c.arc(x+r*.25,y+r*.75,r*1.05,0,7);c.fill()}
 for(let i=1;i<n-1;i++){const[x,y,r]=B[i],d=i<n/2?1:-1,p=[];for(let j=0;j<=26;j++){const u=j/26,a=(d>0?PI*.92:PI*.08)+d*u*TAU*1.12,q=r*(.86-.66*Math.pow(u,1.25));p.push([x+cos(a)*q,y+sin(a)*q])}if(i%2)stroke(c,p,rr(3,5),INK,.58,{seed:i+sd,pr:k=>(.35+.9*sin(PI*min(1,k*1.35)))*(1-k*.55)});else stroke(c,p.slice(0,11),rr(2.2,3.4),INK,.38,{seed:i+sd,pr:k=>.4+.8*sin(PI*k)})}
 for(let i=0;i<9;i++){const x=rr(-120,120),y=rr(-10,26),l=rr(40,110);stroke(c,qpts([x-l/2,y],[x,y-rr(3,9)],[x+l/2,y+rr(-2,2)],8),rr(5,12),'#fbf6ff',.34,{seed:i,pr:k=>sin(PI*k)})}}
/* what is torn off the top of it */
function miaVeil(c,sd){seed(sd);for(let i=0;i<13;i++){const x=rr(-90,90),y=rr(-24,24),l=rr(90,230),s=R()*99,p=[];for(let j=0;j<=14;j++){const u=j/14;p.push([x-l/2+l*u,y+9*fb(u*2.4,s)-7*sin(PI*u)])}stroke(c,p,rr(7,21)*(1-abs(y)/34),'#ffffff',rr(.16,.40),{seed:i,pr:k=>Math.pow(sin(PI*k),.8)})}for(let i=0;i<4;i++){const x=rr(-90,60),y=rr(-14,14),p=[];for(let j=0;j<=22;j++){const u=j/22,a=PI*.95+u*TAU*1.05,q=17*(1-.62*u);p.push([x+cos(a)*q,y+sin(a)*q*.8])}for(let j=1;j<7;j++)p.unshift([p[0][0]-9,p[0][1]+1.4*sin(j)]);stroke(c,p,2.8,INK,.42,{seed:i,pr:k=>.3+.8*sin(PI*k)})}}
/* the lamp */
function miaLampPic(c,lit){seed(9);const y=10;if(lit)glow_(c,0,-112,60,'#ff9a3a',.7);
 // a post that was a young tree, three stones to keep it up, straw rope
 stroke(c,[[1,y],[3,-40],[-1,-92]],15,INK,1,{pr:k=>1.12-k*.2});stroke(c,[[1,y],[3,-40],[-1,-92]],10,ZP.bone[1],1,{pr:k=>1.12-k*.2});stroke(c,[[-2,y],[0,-40],[-3,-92]],3.4,ZP.bone[0],.95,{pr:()=>1});stroke(c,[[5,y],[7,-40],[3,-90]],3,ZP.bone[2],.7,{pr:()=>1});
 for(const[x,r,k]of[[-15,11,.7],[14,13,.72],[0,9,.7]]){c.fillStyle=lin(c,0,y-r*2,0,y+4,[0,'#b39ab0'],[1,'#4a3450']);c.beginPath();c.ellipse(x,y-r*.45,r,r*k,0,0,7);c.fill();c.lineWidth=2.6;c.strokeStyle=INK;c.stroke()}
 // the basket: iron, three ribs, coals
 for(const s of[-1,1])stroke(c,qpts([0,-88],[s*19,-92],[s*21,-116],8),5.4,INK,1,{pr:()=>1});c.beginPath();c.moveTo(-24,-116);c.quadraticCurveTo(-20,-94,0,-92);c.quadraticCurveTo(20,-94,24,-116);c.closePath();c.fillStyle=lin(c,-24,0,24,0,[0,lit?'#8a3a22':'#5c4e5e'],[.5,lit?'#d8622a':'#463a4a'],[1,'#1f1722']);c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();for(const x of[-12,0,12])edge(c,[[x*.7,-93],[x,-116]],2.6,INK,.9);for(let i=0;i<7;i++){const x=-17+i*5.7;c.fillStyle=lit?['#ffe09a','#ff9a3a','#ffc860'][i%3]:['#2c2430','#4a3c4c'][i%2];c.beginPath();c.arc(x,-117-(i%2)*3,5,0,7);c.fill();c.lineWidth=1.8;c.strokeStyle=lit?'#7a2414':INK;c.stroke()}
 // his face
 for(let j=0;j<17;j++){const a=-PI/2+(j-8)*.20,q=rr(33,41);stroke(c,[[cos(a)*20,-52+sin(a)*20],[cos(a)*q*.85,-52+sin(a)*q*.85],[cos(a)*q+rr(-2,2),-50+sin(a)*q]],5.2,j%2?'#c9a654':'#7a5c2a',1,{pr:k=>1.1-k*.75})}zlMask(c,0,-52,25,0,0);if(lit)for(const[a,b]of[[7,-59],[15.5,-61.5]])for(const s of[-1,1]){glow_(c,s*a,b,12,'#ffd040',.95);c.fillStyle='#fff6c8';c.beginPath();c.arc(s*a,b,3.2,0,7);c.fill()}
 for(let j=0;j<9;j++)stroke(c,[[-13+j*3.3,-27],[-15+j*3.8+rr(-2,2),rr(-12,-4)]],3.4,j%3?'#c9a654':'#7a5c2a',1,{pr:k=>1-k*.6})}
/* what a standing cap stands on */
function miaStalk(c){seed(5);const A=[],B=[],T0=.09;for(let i=0;i<=20;i++){const u=lp(T0,1,i/20),v=(u-T0)/(1-T0),r=8.4+10*Math.pow(u,4)+13*Math.pow(1-v,9)+1.4*fb(u*7,3)*v;A.push([-r,u*200]);B.push([r,u*200])}const cap_=[];for(let i=1;i<8;i++){const a=PI+PI*i/8;cap_.push([cos(a)*A[0][0]*-1,A[0][1]+sin(a)*7])}c.beginPath();A.slice().reverse().forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));cap_.forEach(p=>c.lineTo(...p));B.forEach(p=>c.lineTo(...p));c.closePath();c.fillStyle=lin(c,-18,0,20,0,[0,'#cdbfc4'],[.3,'#f2eade'],[.62,'#c0abbc'],[1,'#6a4f74']);c.fill();c.save();c.clip();c.fillStyle=lin(c,0,8,0,128,[0,'rgba(120,250,226,.95)'],[.4,'rgba(47,224,196,.34)'],[1,'rgba(47,224,196,0)']);c.fillRect(-40,0,80,130);for(let i=0;i<7;i++){const x=rr(-10,10);edge(c,line(x*1.6,14,x*1.3,200,10,1.2),rr(1,2.2),'#5a4466',.42)}c.restore();edge(c,A.slice(1),2.6,INK,.92);edge(c,B.slice(1),3.6,INK,.95);
 // the ring it wore when it was young
 const q=[];for(let i=0;i<=12;i++){const v=i/12*2-1;q.push([v*17,47+Math.sqrt(max(0,1-v*v))*4+(i%2?7:1)])}c.beginPath();c.moveTo(-9,40);q.forEach(p=>c.lineTo(...p));c.lineTo(9,40);c.closePath();c.fillStyle=lin(c,-17,0,17,0,[0,'#f8efe0'],[.55,'#d6c4cc'],[1,'#7e6488']);c.fill();edge(c,[[-9,40],...q,[9,40]],2.2,INK,.9)}
/* a cap that has begun to rot. it will bear him for a breath */
PLT.capo=(c,w,q,s)=>{seed(s*7+(w|0));const P_=[],Q_=[],n=16;for(let i=0;i<=n;i++){const u=i/n*2-1;P_.push([u*w/2,-4+12*Math.pow(abs(u),6)+(i%3===1&&abs(u)<.9?rr(0,4):0)])}for(let i=0;i<=n;i++){const u=1-i/n*2;Q_.push([u*w/2*(.98-.04*(i%2)),14+9*Math.sqrt(max(0,1-u*u))+(i%2?rr(3,10):-2)])}c.beginPath();[...P_,...Q_].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=lin(c,0,-6,0,28,[0,'#e2d2bc'],[.4,'#a98a92'],[1,'#53384e']);c.fill();c.save();c.clip();for(let i=0;i<w/10;i++){c.fillStyle=rgba(['#4a2c44','#6d6c30','#efe2c4'][i%3],.6);c.beginPath();c.ellipse(rr(-.48,.48)*w,rr(-2,22),rr(2,8),rr(1.4,4),0,0,7);c.fill()}c.restore();edge(c,[...P_],3.2,INK,.96);edge(c,Q_,3,INK,.95);
 for(let i=0;i<3;i++){const x=(i-1)*w*.28+rr(-9,9);edge(c,[[x,-3],[x+rr(-8,8),5],[x+rr(-8,8),12],[x+rr(-12,12),21]],2.6,INK,.9)}for(let i=0;i<5;i++){const x=rr(-.42,.42)*w,l=rr(12,36);edge(c,[[x,20],[x+rr(-3,3),20+l*.6],[x+rr(-4,4),20+l]],1.8,'#cbb9b4',.85)}};
/* ferns, small lights and moss, instead of grass */
const miaTuft=(c,i)=>{seed(i*13+5);const G_=SCN.zhang.grass;for(let j=0;j<8;j++){const x=rr(-17,17),h=rr(9,24),l=rr(-9,9);stroke(c,[[x,2],[x+l*.35,-h*.55],[x+l,-h]],rr(1.8,3.6),G_[j%4],rr(.85,1),{pr:k=>1.1-k})}if(i%3===0){zlFern(c,-8,2,rr(30,38),1,'#a8a43c',3.4);zlFern(c,9,2,rr(20,27),-1,'#7d8436',2.8)}else if(i%3===1){zlBud(c,-9,3,rr(24,34),20,i);zlBud(c,8,3,rr(15,22),14,i+3)}else{zlFern(c,3,2,rr(24,34),i%2?1:-1,'#a8a43c',3);zlBud(c,-13,3,15,12,i)}};
/* the den follows the road on the same pictures: painting them again would leave the first set behind on the graphics card */
function* miaBake(L){const s=A.s,k=min(1.4,A.k);if(s.g.mia)return;s.g.mia=[0,1,2,3].map(i=>spr(-172,-124,172,52,min(1,A.k),c=>miaPuff(c,i*17+3)));yield 1;s.g.miv=[0,1,2].map(i=>spr(-200,-46,200,46,min(1,A.k),c=>miaVeil(c,i*11+2)));s.g.deng=spr(-50,-176,50,18,k,c=>miaLampPic(c,0));s.g.deng1=spr(-50,-176,50,18,k,c=>miaLampPic(c,1));yield 1;s.g.zbo=[3,5].map(i=>spr(-66,-84,66,14,k,c=>{zlPuff(c,0,6,34,i);zlBud(c,-36,8,22,17,i);zlBud(c,38,8,16,13,i+1)}));s.g.stk=spr(-34,0,34,200,k,miaStalk);s.g.mub=spr(-30,-30,30,7,k,zlBlister);
 GL.drop(s.g.shroom.t);s.g.shroom=spr(-70,-66,70,14,k,c=>{zlBud(c,-46,8,26,20,4);zlBud(c,48,8,20,16,5);miaSpring(c)});for(let i=0;i<7;i++){GL.drop(s.tuft[i].t);s.tuft[i]=spr(-30,-46,30,6,k,c=>miaTuft(c,i))}yield 1}
/* the one that throws him: fat, tight as a drum */
function miaSpring(c){const Y=-26;stroke(c,[[0,10],[0,Y+4]],46,INK,1,{pr:k=>1.1-k*.2});stroke(c,[[0,10],[0,Y+4]],40,'#efe6dc',1,{pr:k=>1.1-k*.2});stroke(c,[[9,10],[9,Y+6]],14,'#a893ae',.8,{pr:()=>1});glow_(c,0,Y+4,56,ZP.teal,.5);c.beginPath();c.moveTo(-56,Y);c.bezierCurveTo(-54,Y-44,54,Y-44,56,Y);c.quadraticCurveTo(0,Y+24,-56,Y);c.closePath();c.fillStyle=lin(c,0,Y-34,0,Y+12,[0,'#c26a9c'],[.4,ZP.cap[0]],[.74,ZP.cap[1]],[1,ZP.cap[2]]);c.fill();c.save();c.clip();c.beginPath();c.ellipse(0,Y+4,48,8,0,0,7);c.fillStyle=ZP.teal;c.fill();for(const[x,y,r]of[[-32,-13,7],[-10,-24,9],[16,-21,7],[36,-11,6],[4,-10,5],[-20,-5,4]]){c.fillStyle='#f4e8c8';c.beginPath();c.ellipse(x,Y+y,r,r*.62,0,0,7);c.fill();c.lineWidth=1.8;c.strokeStyle=INK;c.stroke()}edge(c,qpts([-55,Y-3],[0,Y+17],[55,Y-3],12),4,ZP.sul,.9);c.restore();edge(c,[...qpts([-56,Y],[-54,Y-33],[0,Y-33],8),...qpts([0,Y-33],[54,Y-33],[56,Y],8)],3.8,INK,.96);edge(c,qpts([-56,Y],[0,Y+24],[56,Y],12),3.4,INK,.96)}
/* where the light sits under each of the big caps: [x, y, how wide, how deep], measured from the foot of the picture */
const MGL={o:{1:[[14,-370,220,46]],3:[[122,-194,115,24],[-102,-280,160,34]],4:[[116,-84,30,11],[105,-140,24,9],[-114,-49,26,10]],6:[[-110,-69,34,8]]},i:{0:[[-48,-194,110,23],[100,-125,70,15]],5:[[-18,-54,28,7]]}};
const MGLpic={o:{1:[[14,-346,212,20]],3:[[124,-181,108,10],[-103,-260,150,13]],4:[[116,-78,20,5],[105,-133,24,6],[-115,-42,20,5]],6:[[-108,-58,25,5]]},i:{0:[[-48,-190,105,17],[100,-124,66,11]],5:[[-18,-48,12,4]]}};
const miaPuts=(S,x,y,r,kx,ky,a,c,ad)=>{if(a>.012)GL.putr(S,x,y,r,kx,ky,a,c,ad)};
GIMD.zs=(g,z,vis)=>{if(z||!vis(g.x,g.x,g.y0,g.y1))return;const p=A.s.g.stk,w=cl((g.w||138)/138,.8,1.5);GL.quad(p.t.t,g.x-34*w,g.y0-8,g.x+34*w,g.y0-8,g.x+34*w,g.y1+6,g.x-34*w,g.y1+6,0,0,1,1,GL.WHITE,0)};
GIMD.zq=(g,z,vis)=>{const lv=g.lv||0,b=g.bx;if(lv<.015&&!b||!vis(g.x0,g.x1,g.y-g.h-70,g.y+30))return;const S=A.s.g.mia,V=A.s.g.miv,W_=g.x1-g.x0,n=max(3,Math.round(W_/84)),st_=W_/n,D=b?b.t*MIV:0,fu=g.fu?cl(g.fu.t/MFU):0,FX_=b?b.x:g.fu?g.fu.x:0,mxd=max(FX_-g.x0,g.x1-FX_,1),lv_=b?b.lv:lv,hK=g.h/120;
 // rows: 0 the floor of it, 1 what heaps up on that, 2 what is torn off the top, 3 and 4 the same again, thinner, before the figures
 for(let i=0;i<n;i++)for(let r=z?3:0;r<(z?5:3);r++){const j=i*5+r,q0=h1(j,3),q1=h1(j,7),x_=g.x0+(i+[.5,1,.25,.75,.4][r])*st_;if(x_>g.x1-4||!vis(x_,x_,g.y-g.h,g.y))continue;const ed=min(1,(x_-g.x0)/120,(g.x1-x_)/120),e=.42+.58*ed,li=cl(lv_*1.32-.32*q0);if(li<=.02)continue;
  let k=(.58+.42*li)*hK*e*(1+.05*sin(T*1.25+j*2.1))*[1,.70+.42*q1,.9,.95,.8][r];const hw=138*k*.9,x=cl(x_+13*sin(T*.45+j*1.7),g.x0+hw-10,g.x1-hw+10),f=miaFl(g,x);if(f<g.y-g.h*lv_)continue;const sh=(g.y-f)/g.h,H_=(g.h-(g.y-f))*li*(.72+.28*ed);let a=[.94,.80,.66,.50,.36][r]*min(1,li*1.5),c=[0,1,2,0,2][r],y=[f-14,f-H_*(.30+.36*q1),f-H_*(.84+.24*q1+.05*sin(T*.7+j)),f-8,f-H_*(.30+.3*q1)][r],q=0,ad=0;if(sh>.3)k*=1-.5*sh;
  if(MIA.lit.length)a*=miaHole(x,y-10);
  if(b){const d=D-abs(x-b.x);if(d>0){const u=d/MIV/.24;if(u>=1)continue;q=8;a*=1-u;k*=1+u*.7;y-=u*40;ad=0x90000000}else q=min(7,4+3*cl(1+d/200)|0)}else if(fu)q=cl(fu*1.5-abs(x-FX_)/mxd)*7|0;
  if(r===2||r===4)miaPuts(V[j%3],x,y,.05*sin(T*.5+j),k*(j&1?-1:1)*1.02,k*(r===4?.8:1.1),a,MRA[c][q],ad);else miaPuts(S[(i+r)%4],x,y,.03*sin(T*.6+j),k*(j&1?-1:1)*[.92,.86,0,.70][r],k*[.80,.84,0,.46][r]*(.45+.55*li),a,MRA[c][q],ad)}
 // sparks of the fuse, and light in it
 if(fu&&!z)for(const s of[-1,1]){const x=FX_+s*mxd*fu;if(x>g.x0&&x<g.x1)GL.putr(FXS.glow,x,g.y-g.h*lv*.5,0,1.5,1.1,.9,HX('#ff9a3a'),0xff000000)}};
GIMD.zd=(g,z,vis)=>{const R_=230;if(!vis(g.x-R_,g.x+R_,g.y-240,g.y+30))return;const on=g.t>0,S=A.s.g,s=g.s||0,k=on?(g.t<2.6?.5+.5*g.t/2.6:1):0,fl=1+.07*sin(T*17+g.x)+.05*sin(T*29);if(!z){GL.putr(on?S.deng1:S.deng,g.x,g.y,s*.09*sin(s*24),1,1,1,GL.WHITE);if(on){const y=g.y-118;GL.putr(FXS.glow,g.x,g.y-70,0,3.6*k*fl,2.6*k*fl,.46,HX('#ff9a3a'),0xff000000);for(let i=0;i<5;i++){const w=sin(T*(7+i*1.9)+i*2.2);GL.putr(FXS['flame'+(i&1)],g.x+(i-2)*6.5+w*2.4,y-3,w*.16,(.44+.1*w)*k,(i===2?1.05:.74)*k*fl,.96,HX(['#ff5a1e','#ff8a2a','#ffd070','#ff9a30','#ff6420'][i]),i===2?0xa0000000:0x60000000)}}else if(near_(g.x,g.y,260)&&MIA.th>.1&&!(g.cue>T)){/* only just enough to see that it could be lit */const b=.5+.5*sin(T*5);GL.putr(FXS.ring,g.x,g.y-108,0,.34+.05*b,.34+.05*b,.35+.35*b,HX('#ffcf7a'))}if(g.cue>T){/* now. it will not hold its breath for ever */const y=g.y-112,a=min(1,(g.cue-T)*3),u=(T*1.7)%1,b=.5+.5*sin(T*21);GL.putr(FXS.glow,g.x,y,0,1.5+.3*b,1.3+.3*b,.60*a,HX('#ffb040'),0xff000000);for(let i=0;i<2;i++){const v=(u+i*.5)%1,q=lp(1.25,.26,v*(2-v));GL.putr(FXS.ring,g.x,y,0,q,q,a*min(1,v*3)*.95,HX('#ffd98a'))}for(let i=0;i<3;i++)GL.putr(FXS['flame'+(i&1)],g.x+(i-1)*7,y-9,sin(T*9+i*2)*.2,.30,.34+.16*sin(T*19+i*2.1),on?0:.9*a,HX(['#ff8a2a','#ffe0a0','#ffb040'][i]),0x90000000)}}
 else if(on){/* the edge of what it has eaten */const r=miaR(g);GL.putr(FXS.glow,g.x,g.y-104,0,1.3*k*fl,1.2*k*fl,.62,HX('#ffc060'),0xff000000);const q=miaAt(g.x,g.y-30);if(q&&q.lv>.3&&r>40)for(let i=0;i<14;i++){const a=PI+PI*(i+.5)/14+.06*sin(T+i),x=g.x+cos(a)*r*.93,y=g.y-52+sin(a)*r*.80;if(y>q.y-q.h*q.lv-6&&y<q.y-4)GL.putr(FXS['puff'+(i%3)],x,y,a+T*.2,.34,.30,.40*q.lv,HX('#ffb46a'))}}};
GIMD.zb=(g,z,vis)=>{if(z||!vis(g.x-60,g.x+60,g.y-90,g.y+20))return;const s=g.s||0,u=g.t>0?g.t>13.4?0:ss(3.4,0,g.t):1,b=A.s.g.zbo[g.s0%2],w=.05*sin(T*1.6+g.x)+.22*s*sin(s*20),k=.34+.66*u;if(g.t>3.4&&g.t<13.5){GL.putr(b,g.x,g.y,0,.62,.20,.9,HX('#a08898'));return}GL.putr(b,g.x,g.y,0,k*(1+w*.6),k*(1-w),1,GL.WHITE);if(u>=1)GL.putr(FXS.glow,g.x,g.y-30,0,.7+.06*sin(T*2),.6,.24,HX('#ffe27a'),0xff000000)};
/* the light under the caps, which the grey does not reach */
function miaCaps(x0,x1,y0,y1){const TL=HX('#2fe0c4'),PL=HX('#b8fff0');for(const d of L.dec){if(d.k==='hang'||d.x<x0-340||d.x>x1+340||d.y<y0-40||d.y>y1+640)continue;
 const S=d.k?A.s.ins:A.s.out,j=d.i%S.length,p=S[j],caps=p.pm?MGLpic:MGL,M_=(d.k?caps.i:caps.o)[j];if(!M_)continue;
 const sh=sin(T*.8+d.x)*.010+(d.q||0),gl=miaGl(d.x),sq=p.pm?d.sq||0:0,sy=d.s*(1-sq*p.y/p.h);
 if(d.zg===undefined)d.zg=M_.map(([X,Y])=>{const x=d.x+d.f*d.s*X,y=d.y+Y*d.s;return inRock(x,y-4)||L.led.some(l=>l.x0<x+20&&l.x1>x-20&&y>l.y-12&&y<l.y+76)?0:1});
 // Follow the cropped picture as it bends and squashes.
 for(let i=0;i<M_.length;i++){if(!d.zg[i])continue;const[X,Y,rx,ry]=M_[i],u=p.pm?p.y*(p.y+p.h-Y)/p.h:Y,x=d.x+d.f*d.s*X-sh*u*d.s+(d.jx||0),y=d.y+(Y+sq*u)*d.s;GL.putr(FXS.disc,x,y,0,rx*d.s/50*.95,ry*sy/50*.95,.30*gl,TL,0xff000000);GL.putr(FXS.glow,x,y+ry*sy*.3,0,rx*d.s/112*1.15,ry*sy/112*2.4,.62*gl,TL,0xff000000);GL.putr(FXS.glow,x,y+ry*sy*.2,0,rx*d.s/112*.5,ry*sy/112*1.1,.5*gl,PL,0xff000000)}}}
/* the mud: it swells, it shakes, it bursts, and somewhere else it swells again */
function miaMud(g){const w=g.x1-g.x0,n=max(2,Math.round(w/30)),y=g.y+(g.o||0)-8,B=A.s.g.mub;for(let i=0;i<n;i++){const pe=1.5+1.7*h1(i,7),t=T/pe+h1(i,3)*9+g.x0*.013,cy=Math.floor(t),u=t-cy,R=.34+.82*Math.pow(h1(i+5,cy%89),1.3),X=lp(g.x0+15,g.x1-15,(i+.15+.7*h1(i,cy%97))/n);if(u<.80){const q=u/.80,k=R*Math.pow(q,.62),s=ss(.72,1,q),o=.05*sin(T*7+i*2)+.10*s*sin(T*46+i);GL.putr(B,X,y,0,k*(1+o),k*(1-o)*(1+.10*s),1,GL.WHITE)}else{const v=(u-.80)/.20,e=1-v;GL.putr(FXS.ring,X,y+1,0,R*(.30+.42*v),R*(.10+.12*v),e,HX('#f8e6a4'));GL.putr(FXS['puff'+(i%3)],X,y-10-46*R*v,i+v*.6,R*(.24+.62*v),R*(.20+.50*v),.72*e,HX('#a96cc8'));for(let j=-1;j<2;j++)GL.putr(FXS.dot,X+j*(8+44*v)*R,y-14*R-70*R*v*(1-v)*(j?1:1.6)+18*v*v,0,.17*R+.05,.17*R+.05,min(1,e*2),HX(j?'#c8923c':'#f0d684'))}}}
function miaDraw(z,x0,x1,y0,y1){if(z===0){miaCaps(x0,x1,y0,y1);for(const g of L.gm)if(g.k==='haz'&&g.v==='mud'&&g.x1>x0-30&&g.x0<x1+30&&g.y>y0-60&&g.y<y1+40)miaMud(g);const l=MIA.lg;if(l>.03&&!(P.rg>0)){const w=l>=1?.12*sin(RT_*16):0;P.F.tn_=[lp(1,.80+w,l),lp(1,.56,l),lp(1,.98,l)]}
  // clouds that have got loose
  for(const c of MIA.c){const a=min(1,c.t*4,(c.l-c.t)*1.6),k=c.r/120*ss(-.2,.5,c.t);for(let i=0;i<4;i++){const q=c.s+i*1.57+T*.3;const u=k*.80;miaPuts(A.s.g.mia[(c.s+i)%4],c.x+cos(q)*c.r*.30,min(c.y+c.r*.34+sin(q)*c.r*.20,c.fy-34*u+4),.06*sin(T+i)*(c.fy<9e8?.4:1),k*(i&1?-.72:.72),u,a*.72*miaHole(c.x,c.y),MRA[i&1?1:0][0])}}}
 else if(z===1){for(const c of MIA.c){const a=min(1,c.t*4,(c.l-c.t)*1.6),k=c.r/120;miaPuts(A.s.g.mia[(c.s+2)%4],c.x+10*sin(T+c.s),min(c.y+c.r*.46,c.fy-34*k*.6+4),0,k*.7,k*.6,a*.42,MRA[1][0])}
  // who has breathed in the wrong thing sees stars
  for(const e of foes)if(e.zdz>T&&!e.dead&&e.x>x0&&e.x<x1)for(let i=0;i<3;i++){const a=T*5+i*TAU/3;GL.putr(FXS.star,e.x+cos(a)*17*e.sc,e.y-e.cy*2-16+sin(a)*5,a,.15,.15,.95,HX('#ffd84a'))}
  // a string of beads beside his hat: one for every tenth of a chestful
  const l=MIA.lg,a=ss(.015,.10,l);if(a>0&&!P.dead){const full=l>=1,b=full?1+.16*sin(RT_*15):1,x=P.x-P.f*36,y=P.y-122;for(let i=0;i<10;i++){const u=-PI/2+(i+.5)/10*TAU,on=i<l*10,X=x+cos(u)*14*b,Y=y+sin(u)*14*b,k=(on?.29:.20)*b;GL.putr(FXS.dot,X,Y,0,k*1.42,k*1.42,a*.92,C_INK);GL.putr(FXS.dot,X,Y,0,k,k,a,on?HX(full?'#ff3a4a':l>.7?'#e05ad0':'#b47aff'):HX('#cfc2d6'))}}}
 else{const l=MIA.lg;if(l>.4&&!P.dead){const a=(l-.4)*.95+(l>=1?.10*sin(RT_*9):0),c=HX('#2c0a44'),cx=(x0+x1)/2,cy=(y0+y1)/2,w=x1-x0,h=y1-y0;for(const s of[-1,1]){GL.putr(FXS.glow,cx+s*w*.5,cy,0,w*.30/112,h*.9/112,a,c);GL.putr(FXS.glow,cx,cy+s*h*.5,0,w*.8/112,h*.30/112,a*.9,c)}}}}
Object.assign(PLACE.zhang,{made:miaMade,bake:miaBake,hit:miaHit,draw:miaDraw,step:miaStep,clear(){MIA.lg=MIA.pk=0;MIA.c=[];MIA.lit.length=0;MIA.th=0},glyphs:'疫乱盲',know:{zq1:()=>MIA.out,zq2:()=>MIA.lt},
 teach:[['zq1',()=>L.sc==='zhang'&&MIA.lg>.22,()=>'瘴气涨上来了。吸满了伤身，往高处站',5],['zq2',()=>L.sc==='zhang'&&L.gm.some(g=>g.k==='zd'&&abs(g.x-P.x)<240&&abs(g.y-P.y)<170),()=>'砍亮灯，瘴气让开一圈。瘴正浓时点灯，一池都炸',7]]});
WHO3.zhangqi='瘴气';WHO3.zhangbao='点着的瘴气';WHO3.haz_mud='热泥';
