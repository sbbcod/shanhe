'use strict';
/* ---- 品: the grade of a weapon. what it is made of, the tassel that says so from across the road, how it lies there to be found,
   what may be cut into it, and the slip of paper that tells him all of it before he takes it ----
   凡 plain | 良 one line | 珍 two | 绝 three | 神 three and a rule of its own | 逸 one, and a strong rule that costs him something.
   red belongs to danger in this game: what cannot be blocked, a finished 正. so the best is gold, never red */
const QG=['#cfc4ae','#7fe0a8','#7fc0ff','#ffd05a','#fffbe8','#c48ae0'],PIN=[
 {t:[.68,.64,.60],cu:'sDou',ct:[.92,.80,.70],n:0,m:'mWood',rm:'sDou',rt:[.8,.7,.62],lh:'mHemp',fan:[.80,.77,.70]},
 {t:[1,1,1],cu:'gold',ct:[1.02,.66,.46],n:1,s:{l:16,c:[.20,.62,.38]},m:'bronze',rm:'gold',rt:[1,.66,.46],lh:'ink',fan:[1,1,1]},
 {sh:'sQ2',t:[1,1,1],cu:'steel',ct:[1.04,1.06,1.12],n:2,s:{l:24,c:[.20,.44,.90],bd:[.50,.95,.78]},m:'jade',rm:'steel',rt:[1,1.03,1.1],lh:'ink',lt:[1.2,1.5,2.4],fan:[.66,.80,1.02]},
 {sh:'sQ3',t:[1,1,1],cu:'gold',ct:[1.05,1,.94],n:3,s:{l:26,c:[1.02,.74,.18],db:1},m:'mLac',rm:'gold',rt:[1,1,1],lh:'mSilk',fan:[1.02,.84,.42]},
 {sh:'sQ4',t:[1,1,1],cu:'gold',ct:[1.08,1.04,1],n:3,gw:.22,s:{l:50,c:[1,1,1],rb:1},m:'mJadw',rm:'gold',rt:[1.05,1.03,1],lh:'white',lg:.35,fan:[.96,1.06,1.02],fg:.25},
 {sh:'sQ5',t:[1,1,1],cu:'sQ5',ct:[.62,.50,.66],n:0,wr:1,s:{l:23,c:[.46,.32,.52],fr:1},m:'mOld',rm:'sQ5',rt:[.72,.6,.7],lh:'mHemp',lt:[.62,.44,.66],fan:[.68,.58,.60]}];
const tone_=c=>{const M=GL.M;M.r=c?c[0]:1;M.g=c?c[1]:1;M.b=c?c[2]:1};
/* the last column of the sheet: lacquer, vermilion, jade and split bamboo for shafts, silk for tassels, and slabs for what has no shaft */
function pinSkin(c,H_){const{cell,grad,mottle}=H_,Y=3840;seed(8811);
 const rod=(n,x,a,b,d,f)=>cell(n,x,Y,64,256,(w,h)=>{c.fillStyle=grad(0,0,w,0,[[0,d],[.28,a],[.52,b],[.72,a],[1,d]]);c.fillRect(0,0,w,h);f(w,h)},1);
 rod('sQ2',1152,'#1d1a24','#5a5468','#0c0a10',(w,h)=>{for(let i=0;i<46;i++){const x=rr(2,w-2),y=rr(0,h);c.fillStyle=['#8fe0d0','#e6a8d0','#9ab8ff','#f0f4ea'][i%4];c.globalAlpha=rr(.5,.95);c.beginPath();c.moveTo(x,y-rr(2,4));c.lineTo(x+rr(1.4,3),y);c.lineTo(x,y+rr(2,4));c.lineTo(x-rr(1.4,3),y);c.fill()}c.globalAlpha=1;c.fillStyle='#cfd6e2';for(const y of[8,122,136,248]){c.fillRect(0,y,w,2.4)}});
 rod('sQ3',1216,'#8f1c12','#e0523a','#3a0907',(w,h)=>{c.strokeStyle='#ffd978';c.lineWidth=2.2;for(let j=0;j<6;j++)for(const s of[0,1]){const x=12+s*34,y=22+j*42+s*20;c.beginPath();for(let i=0;i<=14;i++){const a=i/14*5.4+j,r=9*(1-i/17);c.lineTo(x+cos(a)*r,y+sin(a)*r)}c.stroke()}c.fillStyle='#ffe08a';for(const y of[0,6,124,130,250]){c.fillRect(0,y,w,2.6)}});
 rod('sQ4',1280,'#bfe4d2','#fbfff8','#6fae98',(w,h)=>{for(let i=0;i<12;i++){const x=rr(0,w),y=rr(0,h);stroke(c,[[x,y],[x+rr(-16,16),y+rr(20,50)],[x+rr(-20,20),y+rr(50,90)]],rr(1.4,4),i%2?'#8fd0b4':'#ffffff',.5,{seed:i,pr:k=>sin(PI*k)})}c.strokeStyle='#dcae4a';c.lineWidth=2.4;for(let i=-1;i<9;i++){c.beginPath();c.moveTo(0,i*34);c.lineTo(w,i*34+24);c.stroke()}});
 rod('sQ5',1344,'#7a6848','#c0ac7c','#3a2e1c',(w,h)=>{for(let i=0;i<7;i++){const x=rr(6,w-6),y=rr(-20,h-60);stroke(c,[[x,y],[x+rr(-5,5),y+rr(24,50)],[x+rr(-7,7),y+rr(60,110)]],rr(1.6,4),'#14100c',.92,{seed:i,pr:k=>sin(PI*k)})}for(const y of[34,118,206])for(let i=0;i<9;i++){c.strokeStyle=i%2?'#8a6a92':'#5a3f62';c.lineWidth=2.6;c.beginPath();c.moveTo(0,y+i*3-6);c.lineTo(w,y+i*3+2);c.stroke()}});
 // white, so that one picture serves every colour
 cell('sui',1408,Y,64,256,(w,h)=>{c.fillStyle='#d8d8d8';c.fillRect(0,0,w,h);for(let i=0;i<70;i++){const x=rr(0,w);stroke(c,[[x,-6],[x+rr(-3,3),h*.5],[x+rr(-5,5),h+6]],rr(1.2,3.6),i%3?(i%2?'#ffffff':'#a8a8a8'):'#6c6c6c',rr(.35,.9),{seed:i,pr:()=>1})}},2);
 cell('sQr',1472,Y,64,256,(w,h)=>{c.fillStyle='#fdfaf0';c.fillRect(0,0,w,h);c.fillStyle='#d8a83e';c.fillRect(0,0,6,h);c.fillRect(w-6,0,6,h);c.fillStyle='#26202a';c.font='38px "Ma Shan Zheng",KaiTi,serif';c.textAlign='center';c.textBaseline='middle';[...'山河入画神'].forEach((z,i)=>{if(i>3)c.fillStyle='#c22a1c';c.fillText(z,w/2,30+i*49)})},2);
 const slab=(n,i,cs,f)=>cell(n,1536+(i%4)*128,Y+(i/4|0)*128,128,128,(w,h)=>{c.fillStyle=grad(0,0,w,h,[[0,cs[0]],[.5,cs[1]],[1,cs[2]]]);c.fillRect(0,0,w,h);f(w,h)},2),edge=(w,h,col,lw=6)=>{c.strokeStyle=col;c.lineWidth=lw;c.strokeRect(lw/2+1,lw/2+1,w-lw-2,h-lw-2)};
 slab('mWood',0,['#a5774a','#80562f','#54341a'],(w,h)=>{for(let i=0;i<16;i++){const y=i*9+rr(-3,3);stroke(c,[[-4,y],[w*.4,y+rr(-6,6)],[w+4,y+rr(-4,4)]],rr(1.4,3.6),i%3?'#3e2410':'#c49a68',.55,{seed:i,pr:()=>1})}edge(w,h,'#3a2210',7)});
 slab('mStone',1,['#b9b6ae','#8c8982','#5a5852'],(w,h)=>{mottle(w,h,70,['#d8d5cc','#4a4842','#a09c92'],.4,2,14);edge(w,h,'#46443e',7)});
 slab('mJadw',2,['#ffffff','#e6f8ee','#a8d8c4'],(w,h)=>{mottle(w,h,26,['#c0ead6','#ffffff'],.5,6,24);c.strokeStyle='#d8a83e';c.lineWidth=3;for(const[x,y]of[[36,40],[88,64],[44,94]]){c.beginPath();for(let i=0;i<=18;i++){const a=i/18*6,r=15*(1-i/22);c.lineTo(x+cos(a)*r,y+sin(a)*r*.8)}c.stroke()}edge(w,h,'#d8a83e',6)});
 slab('mOld',3,['#6a5a6c','#4a3c4e','#2a2030'],(w,h)=>{mottle(w,h,40,['#8a768c','#1c1420'],.4,3,16);for(let i=0;i<6;i++){const x=rr(10,w-10);stroke(c,[[x,-4],[x+rr(-16,16),h*.35],[x+rr(-22,22),h*.7],[x+rr(-20,20),h+4]],rr(2,4),'#0e0a12',.95,{seed:i,pr:()=>1})}c.save();c.translate(w*.52,h*.5);c.rotate(-.16);c.fillStyle='#e6cf86';c.fillRect(-19,-70,38,140);c.fillStyle='#b8281c';c.font='34px "Ma Shan Zheng",KaiTi,serif';c.textAlign='center';c.textBaseline='middle';c.fillText('封',0,-20);c.fillText('禁',0,20);c.restore()});
 slab('mLac',4,['#d84a30','#a32216','#5a0e0a'],(w,h)=>{c.strokeStyle='#ffd978';c.lineWidth=3.2;for(const[x,y,d]of[[38,38,1],[90,40,-1],[64,86,1]]){c.beginPath();for(let i=0;i<=20;i++){const a=i/20*6.4*d,r=19*(1-i/24);c.lineTo(x+cos(a)*r,y+sin(a)*r*.85)}c.stroke()}edge(w,h,'#ffd05a',8)});
 slab('mHemp',6,['#c8b083','#a88d5e','#7a6238'],(w,h)=>{for(let i=-14;i<16;i++){c.strokeStyle=i%2?'#e2cfa4':'#5e4826';c.lineWidth=4;c.beginPath();c.moveTo(0,i*9);c.lineTo(w,i*9+70);c.stroke()}});
 slab('mSilk',7,['#ffe9a4','#d9a23c','#8a5a18'],(w,h)=>{for(let i=-14;i<16;i++){c.strokeStyle=i%2?'#fff6cf':'#a06a1c';c.lineWidth=3.4;c.beginPath();c.moveTo(0,i*9);c.lineTo(w,i*9+60);c.stroke()}});
 // the face of the ink cake: black, a raised border, four words pressed in. pale, so that one picture takes the metal of every grade
 cell('moF',1664,Y+128,64,128,(w,h)=>{c.fillStyle=grad(0,0,w,h,[[0,'#2e2a34'],[.5,'#1d1a21'],[1,'#121015']]);c.fillRect(0,0,w,h);mottle(w,h,26,['#3a3642','#0c0b0e'],.35,2,9);c.strokeStyle='#d8caa4';c.lineWidth=2.6;c.strokeRect(4,4,w-8,h-8);c.strokeStyle='#8a7f66';c.lineWidth=1.2;c.strokeRect(8,8,w-16,h-16);c.font='33px "Ma Shan Zheng",KaiTi,serif';c.textAlign='center';c.textBaseline='middle';[...'一笔山河'].forEach((z,i)=>{c.save();c.translate(w/2,23+i*27.4);c.scale(1.34,.92);c.fillStyle='#000';c.fillText(z,1.2,1.5);c.fillStyle='#fff3cf';c.fillText(z,0,0);c.fillText(z,.5,0);c.restore()})},2);
 // one gore of the umbrella, from its top to its edge: oiled paper, a rib down either side, a ring of blossom and a dark hem
 cell('sanP',1728,Y+128,64,128,(w,h)=>{c.fillStyle=grad(0,0,0,h,[[0,'#cdb88c'],[.25,'#f2e6c8'],[.62,'#fbf3df'],[1,'#ecdcb8']]);c.fillRect(0,0,w,h);mottle(w,h,34,['#fffaf0','#c9b184'],.3,2,10);
  c.fillStyle='#2a2028';c.fillRect(0,0,w,13);c.fillStyle='#d9a441';c.fillRect(0,13,w,3);c.fillStyle='#3a2f38';c.fillRect(0,30,w,3);c.fillRect(0,36,w,1.6);
  c.save();c.translate(w/2,66);c.scale(1.5,.98);for(let i=0;i<5;i++){c.save();c.rotate(i*TAU/5);c.fillStyle='#a92c20';c.beginPath();c.ellipse(0,-10,7.4,8.6,0,0,TAU);c.fill();c.fillStyle='rgba(255,190,160,.5)';c.beginPath();c.ellipse(-1.6,-12,2.4,4,0,0,TAU);c.fill();c.restore()}c.fillStyle='#ffe39a';c.beginPath();c.arc(0,0,4.4,0,TAU);c.fill();c.restore();
  c.fillStyle='#262029';c.fillRect(0,98,w,17);c.fillStyle='#e9dcbc';c.fillRect(0,104,w,3);c.fillStyle='#3a2f38';c.fillRect(0,93,w,1.8);c.fillStyle='#6a4a2a';c.fillRect(0,h-6,w,6);
  for(const x of[0,w-5]){c.fillStyle='#6e4c2c';c.fillRect(x,0,5,h);c.fillStyle='#a67c4c';c.fillRect(x+(x?0:3.4),0,1.6,h)}},2)}
/* a ring round whatever is held at o along D */
const rim_=(o,D,k0,k1,r,S,q,id)=>{const M=GL.M;tone_(q.ct);M.sp=.95;band_(o,D,k0,k1,r,UVS[q.cu],S,id);tone_()};
/* the shaft of a brush, bare or dressed: collar at the hair, rings below it, thread where it has split */
function pinRod(F,rod,o,D,P,id,q){const M=GL.M,S=F.sc;M.sp=q.sh?.6:.35;M.gw=F.glow+(q.gw||0);tone_(q.t);rod(o,D,P.a,P.b,P.r,q.sh||P.sh,id);M.gw=F.glow;const r=P.r;tone_(q.ct);M.id=id+1;M.sp=.9;const U=UVS[q.cu];
 [[P.b-3,r*1.05],[P.b-2,r*1.6],[P.b+5,r*1.7],[P.b+6,r*1.25]].forEach(([k,w],i)=>{for(let c=0;c<3;c++)LC[i*3+c]=o[c]+D[c]*k*S;RA[i]=RB[i]=w*S});frames(4,0,-1,.2);loft(4,8,U);tone_();
 for(let i=0;i<q.n;i++)rim_(o,D,P.b-11-i*7.6,P.b-7.8-i*7.6,r*1.5,S,q,id+1);if(q.n>2)rim_(o,D,P.a+2.5,P.a+6.5,r*1.55,S,q,id+1);if(q.wr){tone_([.62,.42,.70]);M.sp=.3;for(const k of[P.b-16,P.a+(P.b-P.a)*.34])for(let i=0;i<3;i++)band_(o,D,k+i*2.7,k+i*2.7+1.5,r*1.32,UVS.mHemp,S,id+1);tone_()}}
/* the tassel: hung from e, it swings behind the way the hand goes. every tier has its own length and its own shape, so that it can be told on a phone and without colour */
function sui_(F,e,id,q){const M=GL.M,S=F.sc,U=UVS,s=q.s;tone_(q.n>1||q.s?q.ct:q.t);M.id=id;M.sp=.6;ball(e,[1,0,0],[0,0,1],[0,1,0],(s?2.5:2.9)*S,U[q.cu],7);tone_();if(!s)return;
 // a pendulum, driven by where its nail goes
 let a=sin((F.t||0)*2.3+id)*.05;if(!F.nosw){const w=F.sws||(F.sws={}),g=w[id]||(w[id]={x:e[0],y:e[1],t:F.t,a:0,v:0}),dt=min(.034,F.t-g.t);if(dt>1e-4){const vx=(e[0]-g.x)/dt,vy=(e[1]-g.y)/dt,tg=Math.atan2(-vx,420+max(-260,-vy*.5))*.86;g.v+=((tg-g.a)*150-g.v*8.5)*dt;g.a=cl(g.a+g.v*dt,-1.9,1.9);g.x=e[0];g.y=e[1];g.t=F.t}else if(dt<0)w[id]=null;a+=g.a}
 const P_=(l,n,lag,f)=>{let x=e[0]+(f||0)*S,y=e[1],i=0;for(;i<n;i++){const k=i/(n-1),b=a*(1-lag*(1-k))+(lag?sin((F.t||0)*5-k*4.2+id)*.16*k:0);if(i){x+=sin(b)*l*S/(n-1);y+=cos(b)*l*S/(n-1)}LC[i*3]=x;LC[i*3+1]=y;LC[i*3+2]=e[2]+1.4*S}};
 if(s.rb){// a ribbon with four characters on it, longer than anything else he carries
  for(const[d,l]of[[-.5,s.l],[.6,s.l*.72]]){P_(l,9,.55,d);const b=M.n;M.id=id+(d>0?2:1);M.mat=1;M.sp=.3;M.gw=F.glow+.18;tone_(s.c);for(let i=0;i<9;i++){const j=min(7,i),tx=LC[j*3+3]-LC[j*3],ty=LC[j*3+4]-LC[j*3+1],m=Math.hypot(tx,ty)||1,w=(i>7?1.2:3.1)*S,z=sin((F.t||0)*4.6-i*.8+d)*2.2*S;for(const h of[-1,1])M.v(LC[i*3]-ty/m*w*h,LC[i*3+1]+tx/m*w*h,LC[i*3+2]+z*h*.5+(d>0?-1:0),-ty/m*h*.5,tx/m*h*.5,.85,lp(U.sQr[0],U.sQr[2],(h+1)/2),lp(U.sQr[1],U.sQr[3],i/8))}for(let i=0;i<8;i++)M.q(b+i*2,b+i*2+1,b+i*2+3,b+i*2+2)}M.mat=0;M.gw=F.glow;tone_();return}
 if(s.fr){// three ends of one cord, none as long as the others
  tone_(s.c);M.sp=.2;for(const[d,l]of[[0,s.l],[-1.6,s.l*.66],[1.7,s.l*.46]]){P_(l,5,.4,d);for(let i=0;i<5;i++)RA[i]=RB[i]=(d?.75:1.25)*(1-i*.12)*S;for(let i=1;i<5;i++)LC[i*3]+=sin(i*2.1+d*3)*1.5*S;M.id=id+1;frames(5,0,0,1);loft(5,5,U.sui)}tone_();return}
 for(const d of s.db?[-3.1,3.1]:[0]){P_(s.l,6,.25,d);const cap=[LC[3],LC[4],LC[5]],n=[LC[6]-LC[3],LC[7]-LC[4],0],m=Math.hypot(n[0],n[1])||1;n[0]/=m;n[1]/=m;const y0=LC[1];RA[0]=RB[0]=.8*S;[1.5,2.2,2.6,2.9,3.3].forEach((r,i)=>RA[i+1]=RB[i+1]=r*S);M.id=id+(d>0?2:1);M.sp=.35;tone_(s.c);frames(6,0,0,1);loft(6,8,U.sui);tone_(q.ct);M.sp=.9;band_(cap,n,-.4,2.2,2,U[q.cu],S,id+3);tone_();if(s.bd&&!d){tone_(s.bd);M.sp=1;M.id=id+4;ball([e[0]+(cap[0]-e[0])*.6,e[1]+(cap[1]-e[1])*.6+1.2*S,e[2]+1.4*S],[1,0,0],[0,0,1],[0,1,0],3*S,U.flat,8);tone_()}}}
/* ---- what is found: one row for each step of fortune. an act is a step; a stall, a lord of the road, a beast and a gilded chest are one step on ---- */
const ODDS=[[.48,.37,.12,.03,0],[.22,.38,.28,.10,.02],[.08,.27,.38,.22,.05],[0,.16,.42,.33,.09],[0,0,.38,.47,.15]],AFN=[0,1,2,3,3,1];
const rollQ=k=>{let x=Math.random(),q=0;for(const p of ODDS[cl(k|0,0,4)]){if((x-=p)<=0)break;q++}return min(4,q)};
/* lines that would do nothing on such a weapon are never cut into it */
const afOk=(w,k)=>!(k==='lao'&&w==='quan'||k==='gou'&&w==='juan'||k==='jq'&&(w==='fei'||w==='juan')||k==='zhen'&&/^(pan|shan|bian|juan|san)$/.test(w)||k==='chang'&&w==='juan');
function rollAf(w,n,a=[]){const k=AFK.filter(c=>!a.includes(c)&&afOk(w,c));while(n-->0&&k.length)a.push(k.splice(Math.random()*k.length|0,1)[0]);return a}
function rollPen(not=[],up=0,fl=0){const R=Math.random;let c=WK.filter(w=>!not.includes(w));if(!c.length)c=WK;const w=any(c);if(up==='yi')return{w,q:5,af:[any(AFY)],cd:0};const q=max(fl,rollQ((L?L.b:0)+up+(R()*4<pm('luck')?1:0)+(R()<(run.df||0)*.18?1:0)));return{w,q,af:rollAf(w,AFN[q]),cd:0}}
/* ---- what the lines and the rules do, called from where the blow is struck ---- */
const PIH={
 // before the number is made: how much more this one is worth
 dmg(e,a,fin,o){let k=1;a=o.fi||a;if(o.pj&&!o.fi||o.sk)return k;if(o.fi);else if(af('lao')){if(P.laoE===e)P.lao=min(10,P.lao+1);else{P.laoE=e;P.lao=0}}else P.lao=0;if(fin&&af('hui')&&a&&(a.hui||run.coin>=2)){if(!a.hui){a.hui=1;pay(2,'挥金',1);SND.play('coin',.5,1.3);for(let i=0;i<3;i++)FX.add({s:'coin',x:P.x+P.f*40,y:P.y-60,vx:P.f*rnd(80,320),vy:-rnd(160,360),g:1100,k0:.5,k1:.3,l:.5,vr:rnd(-9,9),c:HX('#ffd76a'),z:2})}k*=2}return k},
 // the word written by it: strokes more
 zi:(fin,o)=>fin&&!o.sk&&af('wei')?1:0,
 full(e){if(!af('ding'))return;if(zbig(e))e.chl=max(e.chl,1.2);else if(!(e.frz>0))freeze(e,1,1)},
 // after it landed
 hit(e,A,a,o,kill){const w=run.w;if(!o.pj&&!o.sk&&!P.gr&&af('yue')&&P.air>0&&P.yue_<3){P.air=0;P.yue_++}
  if(!o.pj&&!o.sk&&af('gou')&&A.id===CHAIN[w][2]&&!kill&&alive(e)&&!e.B.big&&!e.B.boss&&!e.B.fly&&!e.pull&&!(e.frz>0)){const x=P.x+P.f*62,d=(e.x-x)*P.f;if(d>16){const g=floorY(x);if(g!==null&&abs(g-e.y)<40){e.act=null;e.tr&&e.tr.end&&e.tr.end();e.pull={x0:e.x,y0:e.y,x1:x,y1:g,t:0};arcs.push({x0:P.x+P.f*24,y0:P.y-58,x1:e.x,y1:e.y-e.cy,t:0,l:.2,s:7,rope:1})}}}
  if(shen('pan')&&kill&&a&&a.n==='PS'){cw().cd=0;FX.say(P.x,P.y-124,'再来',4,.95);SND.play('chime',.7,1.5)}
  if(shen('quan')&&a&&a.n==='QS'&&!o.pj&&alive(e)&&!a.po_){a.po_=1;if(e.pm)e.po=min(e.pm*1.05,(e.po||0)+e.pm*.5)}},
 // the first instant of a stroke
 open(a,A,x,y,f){if(A.cast)return;if(af('jq')&&run.hp>=maxHp()*.97&&!A.wave&&!A.waves&&!a.sp&&!A.plunge)wave_(f,7,38,{r0:rnd(-.3,.3)});
  if(shen('fei')&&A.wave)later(.07,()=>wave_(P.f,A.wave>1?14:8,A.wave>1?50:36,{vx:600,r0:-.55}));
  if(shen('lang')&&A.id==='L4'&&!a.sh_){a.sh_=1;const s=shade(x-f*26,y,f,0,.7,1.1);s.t=.1;later(.13,()=>{if(P.dead||!shades.includes(s))return;s.act={A,t:0,hit:new Set(),w:0,sub:-1};s.F.play(A,40)})}
  if(shen('dou')&&A.splash)later(.28,()=>{if(!P.dead)blobs(P.x+P.f*30,P.y-60,P.f,1)});
  if(shen('shan')&&A.toss)later(.1,()=>shots.push({k:'fan',own:1,x:P.x+f*50,y:P.y-54,x0:P.x+f*40,y0:P.y-84,vx:f*600,vy:0,f,r:34,t:0,l:1.5,d:8,sp:a.sp}))},
 // he rolls through somebody
 roll(c){if(!af('chuan'))return;const S=c.thr||(c.thr=new Set());for(const e of foes)if(alive(e)&&!e.hid&&!S.has(e)&&abs(e.x-P.x)<e.r+16&&abs(e.y-e.cy-P.y+46)<e.cy+30){S.add(e);tally(e,2);const[x,y]=cxy(e);FX.add({s:'line',x,y,vx:P.f*420,r:0,k0:.9,k1:.3,ky:2.4,l:.2,c:C_INK,z:2});SND.play('cut',.4,1.5,pan(x))}},
 // somebody got through to him
 hurt(src){if(af('fan')&&src&&src.hurt&&alive(src)){tally(src,3);const[x,y]=cxy(src);FX.ink(x,y,-PI/2,10,320,{sp:1.2})}},
 parry(){if(af('zhong'))P.zhg=3},
 slain(){if(af('chu')&&cw().cd>0){cw().cd=0;SND.play('chime',.7,1.4);FX.say(P.x,P.y-146,'技',4,1)}}};
/* ---- what a stroke of such a weapon leaves in the air: only its bright edge changes, the ink stays ink ---- */
const PTR=[null,'#b4f0cc','#8fc6ff','#ffd050','#ffe9a0','#c792ea'];
function pinInk(o){const q=P.F.pin||0;if(!q)return o;const c={...o,hot:HX(PTR[q])};if(q===4)c.out=(o.out||1.06)*1.07;if(q===5)c.col=HX('#1c0f22',.96);return c}
function pinFleck(J,tx,ty,h){const q=P.F.pin||0;if(q<3||Math.random()>h*(q===4?95:60))return;const k=rnd(.55,1.05),x=lp(J.haR[0],tx,k),y=lp(J.haR[1]+J.haR[2]*.24,ty,k);
 if(q===5)FX.add({s:'drop',x,y,vx:rnd(-30,30),vy:rnd(-30,60),g:500,k0:rnd(.12,.3),k1:.03,l:rnd(.25,.5),c:HX('#3a1a4a'),vel:1,z:0});
 else FX.add({s:'dot',x,y,vx:rnd(-40,40),vy:rnd(-90,20),g:120,k0:rnd(.08,.2),k1:.02,l:rnd(.3,.7),c:HX(q===4&&Math.random()<.5?'#ffffff':'#ffd05a'),ad:0x50000000,z:1})}
/* standing still with it: the finest sheds a drop of gold now and then, a living one breathes out small words */
let pinT=0;function pinIdle(h){const F=P.F,q=F.pin||0;if(q<3||q===5&&P.act)return;if((pinT-=h)>0)return;const j=F.J.tip,x=j[0],y=j[1]+j[2]*.24;
 if(q===3){pinT=1.9;FX.add({s:'drop',x,y,vy:12,g:620,k0:.2,k1:.16,l:.62,c:HX('#e8b030'),vel:1,z:1});FX.add({s:'glow',x,y,k0:.12,k1:.34,l:.3,a:.7,c:HX('#ffd98a'),ad:0xb0000000,z:1})}
 else if(q===4){pinT=.34;const s='一笔山河入画来'[Math.random()*7|0];if(Math.random()<.3)FX.n.push({x:x+rnd(-14,14),y:y-6,s,st:0,vx:rnd(-8,8),vy:-34,t:.08,l:1.3,k:.42});FX.add({s:'dot',x:x+rnd(-12,12),y:y+rnd(-8,8),vy:-rnd(24,60),k0:rnd(.07,.15),k1:.02,l:rnd(.5,1),c:HX(Math.random()<.4?'#ffffff':'#ffe08a'),ad:0x40000000,z:1})}
 else{pinT=.55;FX.add({s:'puff'+(Math.random()*3|0),x:x+rnd(-8,8),y,vx:rnd(-14,14),vy:-rnd(14,40),k0:.08,k1:.3,l:.7,a:.5,c:HX('#3a1a4a'),z:0})}}
/* ---- lying on the ground: how high it stands and what rises from it says how good it is, seen from the other end of a room ---- */
function pinGlow(o,b){const q=o.q||0,x=o.x,y=o.y,c=HX(QG[q]),t=T*1+x;
 if(!q){GL.putr(FXS.shadow,x,y+2,0,.46,.3,.5,HX('#141018'));return}
 const u=o.gt=min(1,(o.gt||0)+.03);if(o.fall)return;
 GL.putr(FXS.ringS,x,y-3,0,(q===1?.5:.62)*u,.13*u,q===1?.55:.8,c);GL.putr(FXS.glow,x,y-48,0,1.15+.1*sin(t*4),1.15+.1*sin(t*4),.55,c);
 // a shaft of light on pale paper has to be drawn like everything else here: a stroke of ink, with the gold inside it
 if(q===3||q===4){const g=q===4,H_=(g?560:300)*u,w=(g?40:26)*(1+.05*sin(t*2.6)),bar=(k,h,c0,a)=>{const n=9;GL.strip(n,i=>{const v=i/(n-1),r=w*k*(1-v*.35)*(1+.10*sin(v*7+t*2.2)),X=x+sin(v*3.2+t*1.3)*5*v;return[X-r,y-H_*h*v,X+r,y-H_*h*v,1-v,.10+.55*v,.37]},HX(c0,a),0)};bar(1,1,g?'#17131c':'#8a5a10',g?.62:.34);bar(.5,.94,g?'#d8a02e':'#ffc83c',.85);bar(.18,.86,'#fff6cf',.95);GL.trails()}
 if(q===5){for(let i=0;i<3;i++){const a=t*.8+i*2.1;GL.putr(FXS.glow,x+cos(a)*16,y-40+sin(a*1.3)*14,0,.7,.7,.42,HX('#7a3a9a'))}}
 if(!o.nt||T-o.nt>(q===4?.09:q===3?.16:q===2?.34:.7)){o.nt=T;if(q===5)FX.add({s:'puff'+(Math.random()*3|0),x:x+rnd(-20,20),y:y-rnd(4,20),vx:rnd(-10,10),vy:-rnd(20,60),k0:.12,k1:.42,l:.9,a:.55,c:HX('#2c1238'),z:0});else if(q>1){const g=q>2;FX.add({s:g?'dot':'drop',x:x+rnd(-22,22),y:y-rnd(0,18),vx:rnd(-6,6),vy:-rnd(40,q>2?190:110),k0:rnd(.1,.22),k1:.02,l:rnd(.6,1.3),c:g?HX(q===4&&Math.random()<.5?'#ffffff':'#ffd05a'):HX('#2a5a9a'),vel:g?0:1,ad:g?0x50000000:undefined,z:0})}}
 // the first time one of the best is seen, a bell
 if(q>2&&!o.rung&&abs(x-P.x)<560&&abs(y-P.y)<330&&st==='play'){o.rung=1;SND.play('bell',q===4?.8:.45,q===5?.7:1.15,pan(x));SND.play('chime',.6,q===5?.6:1.3,pan(x));if(q>3)FX.ring(x,y-50,q===4?260:160,18,.6)}
}
/* how it hangs there: a plain one lies flat, a cursed one shivers */
const pinLie=(o,b,z)=>{const q=o.q||0;if(!q&&!o.fall)armItem(o.w,o.x,o.y-9,z,0,.86,{q,lie:1});else armItem(o.w,o.x+(q===5?sin(T*31+o.x)*1.1:0),o.y-(q===4?58:q===3?52:46)+b,z,q===5?.34+sin(T*2)*.05:T*(q>2?1.1:1.4)+o.x,.86,{q})};
/* ---- the slip of paper: what it is, how it compares with the one it would replace, and every line said in full.
   it comes up by itself when he stands at a weapon and nobody is about; a tap or a click on any weapon in sight brings it up too, and lays the one in his hand beside it ---- */
const PDPS={lang:60,dou:66,fei:57,zhu:60,pan:58,quan:68,yin:66,shan:58,bian:55,juan:48,mo:52,san:50,suan:50},dpsOf=o=>Math.round((PDPS[o.w]||58)*QM[o.q||0]);
const isPen=o=>o&&(o.k==='pen'||o.k==='ware'&&o.g==='pen');
let wcO=null,wcK='',wcTap=null,wcX=0,wcAt=-1e9,wcN=null;
const wcE=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const wcBusy=()=>!!lock||foes.some(e=>alive(e)&&!e.ill&&e.aw&&abs(e.x-P.x)<400&&abs(e.y-P.y)<200);
/* which weapon is under a finger */
function pinAt(x,y){const w=toW(x,y);let b=null,m=max(52,30/Z);for(const o of L.items){if(o.got||!isPen(o))continue;const d=Math.hypot(o.x-w.x,(o.y-(o.k==='ware'?88:o.q?48:14)-w.y)*.8);if(d<m){m=d;b=o}}return b}
function pinTap(x,y){const o=pinAt(x,y);if(!o){wcTap=null;return false}if(wcBusy()&&o!==wcO)return false;if(wcO===o&&wcTap===o)wcX=wcX?0:1;else{wcTap=o;wcX=1}SND.play('paper',.5,1.2);wcK='';wcAt=performance.now();return true}
function wcSlip(o,ref,old){const q=o.q||0,d=wcE('div','wcd'+(old?' old':'')),W_=WPN[o.w],n=dpsOf(o),h=wcE('div','wh');d.style.setProperty('--q',QC[q]);if(q===4)d.classList.add('shen');h.append(wcE('b','sl brush',QN[q]),wcE('span','nm brush',W_.n));
 const g=wcE('span','dp');if(ref){const v=n-dpsOf(ref);g.append(wcE('small','',`伤害 ${n}`));if(v)g.append(wcE('b',v>0?'up':'dn',`${v>0?'▲':'▼'}${abs(v)}`))}else g.append(wcE('small','',`伤害 ${n}`));h.append(g);d.append(h);if(!old||wcX){/* what it asks of him comes first */if(W3[o.w])d.append(wcE('p','c',W_.d));d.append(wcE('p','k',`技「${W_.sp}」${W_.sd}`))}
 if(q===4)d.append(wcE('p','r',SHEN[o.w]));const u=wcE('ul');for(const a of o.af||[])if(AFF[a]){const l=wcE('li',AFY.includes(a)?'y':'');l.append(wcE('b','brush',AFF[a][0]),wcE('span','',AFF[a][1]));u.append(l)}if((o.af||[]).length)d.append(u);else if(!old)d.append(wcE('p','k no','没有词条'));return d}
function wcOff(){wcO=wcTap=null;wcK='';wcX=0;const e=$('wc');if(e)e.hidden=true}
function pinCard(near){const e=$('wc');if(!e)return;
 if(wcTap&&(wcTap.got||!L.items.includes(wcTap)||P.dead||P.hurt>0||Math.hypot(wcTap.x-P.x,wcTap.y-P.y)>760||isPen(near)&&near!==wcTap&&near!==wcN))wcTap=null;
 // wcN: the one he stood at when he asked about another. as soon as he stands anywhere else it is that one's turn
 if(!wcTap)wcN=near;else if(near!==wcN)wcN=null;
 const o=wcTap||(isPen(near)&&!wcBusy()?near:null);if(!o||P.dead||cine){if(!e.hidden)wcOff();return}
 if(o!==wcO&&!wcTap)wcX=0;wcO=o;const at=o===near,tc=touch&&!padUI,big=W>=980&&H>=520,held=run.ws.length>1?cw():null,ref=held||cw(),both=!!(big||wcX),cost=o.cost,k=[o.w,o.q,(o.af||[]).join(),at,tc,padUI&&padB,both,ref.w,ref.q,ref.af.join(),run.ws.length,cost,run.coin>=(cost||0),o.x|0].join();
 if(k!==wcK){wcK=k;const d=wcSlip(o,ref),f=wcE('div','ft brush'),row=(key,t,go,no)=>{const b=wcE(go?'button':'span',no?'no':tc&&!go?'far':'');b.append(...(tc?[t]:keyed(key+' '+t)));if(go)b.addEventListener('pointerdown',v=>{v.preventDefault();v.stopPropagation();go()});f.append(b)};
  // with thumbs on the glass the two round buttons take it or pawn it: the slip only says for how much
  if(at){if(o.k==='ware')row(by('E','','[Y]'),`买，${cost} 文`,0,run.coin<cost);else{if(!tc)row(by('E','','[Y]'),held?`换下${WPN[held.w].n}`:'拿起');if(!o.grp)row(by('G','','[BK]'),`${tc?'当掉得':'当'} ${penWorth(o)} 文`)}}else f.append(wcE('span','far','走近了再拿'));
  if(tc&&!big)row('',both?'收起':'比一比',()=>{wcX=both?0:1;wcTap=both?null:o;wcK=''});d.append(f);const x=[d];if(both)x.push((()=>{const c=wcSlip(ref,null,1);c.prepend(wcE('div','tg',held?'手里的':'现在用的'));return c})());e.replaceChildren(...x)}
 e.hidden=false;
 // beside the thing itself where there is room, under the upper edge where there is not
 if(!tc&&big){const w=e.offsetWidth,h=e.offsetHeight,X=(o.x-cam.x)*Z+W/2,Y=(o.y-cam.y)*Z+H/2,up=o.k==='ware'?150:116;let x=X-w/2,y=Y-up*Z-h;if(y<10){y=10;x=X+(X<W/2?64*Z:-64*Z-w)}e.style.left=cl(x,10,W-w-10)+'px';e.style.top=cl(y,10,H-h-10)+'px';e.classList.remove('up')}else{e.style.left=e.style.top='';e.classList.add('up')}}
