'use strict';
/* ---- three weapons that ask something of him first: ink to be ground, arrows to be caught, coins to be picked up.
   here is all of each: how it is built, held and swung, what it asks, and what it pays ----
   W3[weapon]: sure(e,A,o,a) how much heavier this blow is because he did his part, 0 if he did not | hit() after it has landed
   step(h) once a tick with it in hand | hold(h) while the button is held down, answers how far along he is | echo() for the shadow that repeats the signature */
const W3={};
/* the broad side of a flat thing is turned to the one who watches, however the hand is turned. returns [across, out of the picture] */
function broad_(W,N,k=.7){const m=Math.hypot(W[0],W[1]);if(m>.2){let e=[-W[1]/m,W[0]/m,0];if(e[0]*N[0]+e[1]*N[1]<0)e=e.map(v=>-v);N=nrm(mad3([0,0,0],N,1-k,e,k))}N=nrm(mad3(N,W,-(N[0]*W[0]+N[1]*W[1]+N[2]*W[2])));let Z=nrm(crs(W,N));if(Z[2]<0)Z=Z.map(v=>-v);return[N,Z]}

/* ================================ 墨锭: a brick of ink. short, heavy, dirty ================================ */
PENS.mo={mk:'mo',a:-11,b:0,r:1,L:46,w:1,fl:0,R:116,rad:25,pi:.80,c:21};
/* what is pressed into it takes the metal of the grade: bare, copper, silver, gold, white gold, violet */
const MOF=[[.74,.66,.50],[.98,.62,.40],[.72,.88,1],[1,.80,.36],[1,.95,.78],[.78,.52,.98]],MOL=[.98,.60,.17];
ARMS_.mo=(F,rod)=>{const M=GL.M,h=F.J.haR,S=F.sc,W=F.wd,U=UVS,g=F.pin||0,q=PIN[g],n=F.mn??(g===4?5:0),t=F.t||0,[N,Z]=broad_(W,F.wn),c=MOF[g],up=N[0]*W[1]-N[1]*W[0]>0?1:-1;slung_(F);
 M.sp=.3;tone_(q.t);rod(h,W,-11,5,3.5,q.sh||'mHemp',40);tone_();
 // the sleeve he holds it by, one band for every step of its grade
 M.id=44;M.sp=.7;M.gw=F.glow+(q.gw||0);box_(mad3(h,W,8.4*S),W,N,Z,4.7*S,11.4*S,7.9*S,U[q.m]);M.gw=F.glow;tone_(q.rt);M.sp=1;M.id=43;const rings=M.n;for(let i=0;i<(q.n||0);i++)box_(mad3(h,W,(5.4+i*3.1)*S),W,N,Z,.75*S,12*S,8.5*S,U[q.rm]);if(q.n)WEN.clearFace(F,rings);
 // the ink itself, and the rim that says it is full
 const rim=n>4?.9+.35*sin(t*7):0,o=mad3(h,W,29*S);tone_([.155,.14,.175]);M.id=42;M.sp=n>0?1.7:.9;M.gw=F.glow+(F.gl||0)*.4;if(g<2){box_(o,W,N,Z,16.6*S,10.4*S,7*S,U.flat);box_(o,W,N,Z,18*S,8.4*S,5.2*S,U.flat)}
 else{const start=M.n;tone_(q.t);cutBlock_(F,'ink',h,W,N,Z,7,U[q.m],U[q.rm]);WEN.clearFace(F,start)}
 M.id=43;M.sp=1;M.gw=F.glow+rim;tone_(rim?MOL:q.rt);box_(mad3(h,W,44.4*S),W,N,Z,1.2*S,11.3*S,7.9*S,U[q.rm]);box_(mad3(h,W,13.8*S),W,N,Z,1*S,11.5*S,8*S,U[q.rm]);
 if(rim){M.gw=F.glow+rim;M.sp=0;tone_(MOL);for(const i of[1,-1])for(const j of[1,-1]){const b=mad3(h,N,i*10.6*S,Z,j*7.1*S);pt(0,mad3(b,W,13*S));pt(1,mad3(b,W,45*S));RA[0]=RB[0]=RA[1]=RB[1]=.95*S;frames(2,0,-1,.2);loft(2,4,U.flat)}}
 // four words, lit one after another
 {const u=U.moF,v=[0,.289,.502,.713,1],k=[14.6,21.9,29.1,36.3,43.4],f=mad3(h,Z,7.2*S);M.id=42;M.sp=.8;for(let i=0;i<4;i++){const l=cl(n-i);M.gw=F.glow+(F.gl||0)*.5+l*(.56+.16*sin(t*5-i*.9));tone_(c.map((x,j)=>lp(x*.72,MOL[j],l)));const b=M.n;for(const[a,s]of[[i,-1],[i,1],[i+1,1],[i+1,-1]]){const p=mad3(f,W,k[a]*S,N,s*up*10.2*S);M.v(p[0],p[1],p[2],Z[0]+N[0]*s*.12,Z[1]+N[1]*s*.12,Z[2]+N[2]*s*.12,s<0?u[0]:u[2],lp(u[1],u[3],v[a]))}M.q(b,b+1,b+2,b+3)}}
 M.gw=F.glow;tone_();M.sp=.4;WEN.trim(F,'mo',h,W,N);sui_(F,mad3(h,W,-12.2*S),46,q)};
/* standing: under the arm and out in front like a ram. running: the same, hugged close */
STN.mo={idle:hold(GUARD,{...WIDE,x:-4,y:35.5,cP:9,hY:44,rh:[-7,-13,13],rd:[.965,.25,.06],lh:[21,4,7]}),run:hold(GUARD,{...LEAN,cP:46,rh:[-10,-11,14],rd:[.97,.20,.12],lh:[17,3,9]}),air:grip_({rh:[-3,-11,13],rd:[.88,.46,.1]})};
Object.assign(STN.mo.air,{lx:20,ly:6,lz:7});
FRONT.mo=facing(STN.mo.idle,{rh:[-19,-6,13],rd:[-.50,.86,-.06],lh:SMALL});
{const TB={gw:1,g:-7},ON={gw:0},BK={x:3,y:36,hP:5,cP:12,cY:42,hY:34,nP:-3,aa:-104,ar:14,wr:120,wt:0,ax:-3,ay:0,az:12,...ON,lx:20,ly:4,lz:7,px:-18,py:0,pp:8,qx:19,qy:0,qp:0};
/* 拍: one hand, over the top, the flat of it arriving late and all at once */
mv('M1',.42,[[0,{}],[.085,{x:-5,y:40,hY:48,cY:78,cP:-6,hP:-2,nY:24,nP:-2,aa:130,ar:21,wr:34,wt:14,ax:-1,ay:4,az:8,...ON,lx:15,ly:4,lz:-10,px:-15,qx:12,qy:7,qp:-14},'o'],[.125,{x:4,y:38,hY:22,cY:26,cP:10,aa:54,ar:26,wr:56,qx:19,qy:0,qp:0},'q'],[.155,{x:11,y:33,hY:8,cY:-4,cP:26,hP:11,nP:-12,aa:-10,ar:28.4,wr:-8,px:-20,pp:32,qx:24,lx:-5,ly:4},'l'],[.21,{cY:-30,aa:-52,ar:26,wr:-26,lx:-13,ly:8,y:32},'o'],[.42,{x:4,y:35,cY:-22,cP:18,hP:7,aa:-66,ar:23,wr:-30,px:-17,pp:12}]],{a:.11,b:.19,link:.225,free:.31,mv:[[0,20],[.09,330],[.16,90],[.21,0]],dmg:13,kb:[150,40],heavy:1,stroke:'拍'});
/* 抹: it does not stop there. its weight pulls him round after it, low, and it draws a ring on the ground */
mv('M2',.54,[[0,{}],[.07,{spin:-46,x:-2,y:31,hY:26,cY:10,cP:4,hP:2,nY:30,nP:-4,aa:-34,ar:28,wr:-14,wt:0,ax:0,ay:-3,az:4,...TB,px:-12,qx:13,pp:20},'o'],[.28,{spin:-330,y:29.5,cP:-6,hP:-4,cY:4,px:-9,pp:42,qx:11,qp:-8},'l'],[.34,{spin:-376,cY:-6,cP:10,aa:-22,wr:-6,px:-18,pp:30,qx:20,qp:0},'l'],[.40,{spin:-368,aa:-16,wr:0},'o'],[.54,{spin:-360,y:35,x:2,cY:20,cP:10}]],{a:.045,b:.345,link:.375,free:.46,mv:[[0,60],[.08,210],[.30,180],[.36,0]],dmg:9,multi:[.045,.255],kb:[130,-60],big:1,low:1,smear:7,fn:'enso',stroke:'抹'});
/* 撞: stood up in front of him like a door, and he goes through whoever is on the other side */
mv('M3',.56,[[0,{}],[.10,{x:-7,y:33,hY:50,cY:70,cP:6,hP:4,nY:22,nP:-4,aa:-46,ar:23,wr:134,wt:0,ax:0,ay:3,az:5,...ON,lx:9,ly:9,lz:-1,la:90,lt:0,px:-19,pp:10,qx:12,qy:8,qp:-16},'o'],[.145,{x:16,y:30,hY:22,cY:30,cP:30,hP:20,nP:-24,aa:-30,ar:28,wr:108,px:-33,pp:58,qx:28,qy:0,qp:0,lx:17,ly:8,lz:0},'q'],[.20,{x:20,y:29,aa:-24,wr:96,ar:28.5},'o'],[.30,{x:20}],[.56,{x:4,y:36,hY:34,cY:36,cP:14,hP:6,nP:-3,aa:-50,ar:20,wr:120,px:-17,pp:10,qx:19}]],{a:.115,b:.21,link:.315,free:.41,mv:[[0,-20],[.10,120],[.12,820],[.19,260],[.24,0]],dmg:18,kb:[430,-110],heavy:1,arm:1,want:70,dry:1,fn:'ram',stroke:'撞'});
/* 砸: both hands, right over the back, and down through the floor */
mv('M4',.92,[[0,{}],[.13,{x:-5,y:45,hY:34,cY:40,cP:-18,hP:-8,nP:0,aa:98,ar:24,wr:44,wt:4,ax:-2,ay:6,az:6,...TB,px:-15,qx:14,qy:10,qp:-22},'o'],[.205,{x:-7,y:47,cP:-28,aa:106,wr:56},'io'],[.26,{x:15,y:26,hY:14,cY:12,hP:30,cP:50,nP:-20,aa:-24,ar:28.4,wr:-16,ay:-2,px:-27,pp:46,qx:29,qy:0,qp:0},'xi'],[.32,{y:23.5,aa:-29,wr:-9},'o'],[.52,{}],[.92,{x:3,y:36,hP:6,cP:12,cY:40,hY:34,nP:-3,aa:-60,ar:16,wr:70,ax:-3,ay:0,az:12,px:-17,pp:8,qx:18}]],{a:.225,b:.295,link:.50,free:.62,mv:[[0,20],[.2,60],[.22,520],[.27,60],[.3,0]],dmg:38,kb:[330,-190],slam:1,heavy:2,arm:1,ttl:.30,fn:'blot',stroke:'砸'});
/* up: dug in under them like a spade, and heaved */
mv('MU',.54,[[0,{}],[.085,{x:1,y:26,hY:36,cY:56,cP:38,hP:20,nP:-22,aa:-56,ar:22,wr:26,wt:0,ax:0,ay:-2,az:8,...TB,px:-16,pp:24,qx:18},'o'],[.135,{x:9,y:39,cY:30,hY:22,cP:10,hP:4,aa:6,ar:28,wr:16,qx:22},'q'],[.18,{x:9,y:53,cY:10,cP:-17,hP:-6,nP:-28,aa:66,ar:28.4,wr:16,ay:5,px:-12,py:3,pp:60,qx:14,qy:3,qp:42},'l'],[.27,{y:51,aa:72,wr:24,cP:-20},'o'],[.54,{x:2,y:38,cP:6,hP:2,nP:-5,cY:38,hY:30,aa:52,ar:22,wr:14,ay:-2,px:-15,py:0,pp:8,qx:16,qy:0,qp:0}]],{a:.10,b:.205,link:.26,free:.38,mv:[[0,30],[.09,260],[.19,60],[.25,0]],dmg:16,kb:[50,-650],launch:1,heavy:1,fn:'heave',stroke:'掀'});
/* down: shoved along the floor at their shins */
mv('MD',.50,[[0,{}],[.08,{x:-6,y:27,hY:42,cY:60,cP:34,hP:20,nP:-20,aa:-92,ar:15,wr:76,wt:0,ax:-2,ay:-3,az:9,...TB,px:-18,pp:30,qx:14},'o'],[.125,{x:15,y:23,hY:12,cY:4,cP:50,hP:26,nP:-34,aa:-36,ar:28.4,wr:24,ax:0,px:-34,pp:60,qx:31},'q'],[.22,{x:17,aa:-34,wr:28},'o'],[.50,{x:4,y:34,hY:34,cY:40,cP:14,hP:6,nP:-4,aa:-70,ar:16,wr:80,px:-17,pp:12,qx:18}]],{a:.09,b:.205,link:.265,free:.35,mv:[[0,20],[.08,520],[.17,220],[.24,0]],dmg:13,kb:[190,-240],trip:1,low:1,dry:1,R:132,smear:8,fn:'shove_',stroke:'铲'});
/* out of the roll: the roll goes on into the arms, and the brick comes over his head */
mv('MR',.50,[[0,{y:27,x:0,hP:26,cP:44,cY:50,hY:36,nP:10,aa:150,ar:14,wr:40,wt:6,ax:0,ay:2,az:9,...TB,px:-14,pp:44,qx:13}],[.06,{y:33,x:3,cP:22,aa:112,ar:22,wr:44,ay:5},'o'],[.115,{x:16,y:26,hP:28,cP:48,cY:10,hY:14,nP:-20,aa:-22,ar:28.4,wr:-14,ay:-2,px:-31,pp:56,qx:30,qp:0},'i'],[.22,{y:24.5,aa:-26},'o'],[.50,{x:4,y:35,hP:8,cP:14,cY:40,hY:32,nP:-4,aa:-66,ar:17,wr:78,px:-17,pp:10,qx:18}]],{a:.075,b:.155,link:.27,free:.36,mv:[[0,360],[.05,700],[.12,420],[.18,40],[.22,0]],dmg:19,kb:[260,-120],heavy:1,slam:1,pierce:1,stroke:'盖'});
/* in the air */
const AL={px:-13,py:14,pp:52,qx:12,qy:22,qp:34};
mv('MA1',.38,[[0,{}],[.075,{y:48,cY:72,hY:46,cP:-6,hP:-2,aa:126,ar:21,wr:34,wt:12,ax:-1,ay:4,az:8,...ON,lx:15,ly:5,lz:-10,...AL},'o'],[.135,{x:5,cY:-2,hY:14,cP:26,hP:10,aa:-8,ar:28.4,wr:-6,lx:-6,ly:5,py:18,qy:26},'q'],[.19,{cY:-28,aa:-54,wr:-26},'o'],[.38,{x:0,cP:12,cY:-6,aa:-70,ar:22,wr:10}]],{a:.095,b:.175,link:.205,free:.27,air:1,mv:[[0,60],[.08,220],[.17,60]],dmg:13,kb:[110,-140],heavy:1,stroke:'拍'});
mv('MA2',.44,[[0,{}],[.06,{spin:-40,y:47,cY:14,cP:6,aa:-14,ar:27,wr:-6,wt:0,ax:0,ay:-3,az:5,...TB,...AL},'o'],[.24,{spin:-326,y:49,cP:-6,px:-9,py:10,qx:10,qy:16},'l'],[.30,{spin:-372,cP:8},'l'],[.44,{spin:-360,...AL}]],{a:.05,b:.29,link:.31,free:.35,air:1,mv:[[0,60],[.08,200],[.28,60]],dmg:8,multi:[.05,.22],kb:[110,-180],big:1,stroke:'抡'});
/* the third turns him right over: the brick goes first and the rest of him follows */
mv('MA3',.58,[[0,{}],[.10,{y:52,rot:-18,hP:-10,cP:-22,cY:38,hY:28,aa:112,ar:23,wr:46,wt:4,ax:-1,ay:6,az:6,...TB,px:-12,py:20,pp:58,qx:12,qy:28,qp:40},'o'],[.25,{rot:300,y:50,hP:26,cP:40,nP:20,vx:4,vy:6,aa:24,ar:28,wr:6,px:-4,py:24,qx:8,qy:30},'l'],[.295,{rot:378,cP:44,hP:26,nP:-10,vx:0,aa:-30,ar:28.4,wr:-18,px:-12,py:22,pp:62,qx:14,qy:26},'xi'],[.36,{rot:374},'o'],[.58,{rot:360,cP:12,hP:4,...AL,aa:-66,ar:20,wr:40}]],{a:.13,b:.335,link:.40,free:.45,air:1,mv:[[0,60],[.1,150],[.30,60]],dmg:26,kb:[110,820],spike:1,heavy:2,big:1,ttl:.26,stroke:'翻'});
/* grinding: on one knee, both fists on the end of it, round and round */
mv('MH',2,[[0,{}],[.13,{x:-3,y:23,hY:22,hP:18,cY:24,cP:36,nY:34,nP:20,aa:0,ar:13,wr:-85,wt:0,ax:5,ay:5.5,az:9,...TB,px:-23,py:3,pp:66,pz:8,qx:17,qy:0,qp:0},'o'],[2,{}]],{hold:1});
MO.MH.wob=(T,t)=>{const k=cl((t-.10)/.12),g=t*TAU*2.3,c=cos(g)*k,s=sin(g)*k,D=(n,v)=>T[PX[n]]+=v;D('ax',c*6.5);D('az',s*8);D('wr',c*5);D('wt',s*7);D('x',cos(g-.7)*2.2*k);D('cR',s*4);D('cY',-s*6);D('y',abs(s)*-1.2);D('nY',-c*4)};
/* let go: through the puddle and up, and the puddle goes with it */
mv('MC',.80,[[0,{y:23,x:-6,hP:20,cP:36,cY:66,hY:44,nP:-10,aa:-100,ar:22,wr:-60,wt:-34,ax:0,ay:0,az:6,...TB,px:-20,pp:40,qx:16}],[.05,{x:6,y:28,cY:30,cP:26,aa:-34,ar:28,wr:0,wt:-12,qx:24},'q'],[.095,{x:15,y:46,cY:2,cP:-10,hP:-4,nP:-20,aa:44,ar:28.4,wr:10,wt:0,ay:4,px:-20,pp:52,qx:24,qy:0},'l'],[.17,{y:49,aa:62,wr:20,cP:-16,cY:-10},'o'],[.42,{}],[.80,{x:3,y:36,cP:10,hP:5,nP:-3,cY:40,hY:34,aa:40,ar:16,wr:-10,ax:-2,ay:0,az:11,px:-17,pp:6,qx:18}]],{a:.02,b:.125,link:.43,free:.52,mv:[[0,480],[.08,380],[.13,60],[.17,0]],dmg:33,kb:[380,-460],heavy:2,arm:1,R:140,ttl:.32,fn:'splash2',stroke:'泼'});
/* straight down, standing on it */
mv('MP',9,[[0,{y:55,hP:4,cP:10,cY:30,hY:24,aa:40,ar:20,wr:90,wt:0,ax:1,ay:4,az:7,...TB,px:-8,py:26,pp:56,qx:10,qy:34,qp:36}],[.10,{y:60,hP:14,cP:30,nP:24,cY:20,hY:16,aa:-52,ar:19,wr:-38,ax:2,ay:-1,az:3,px:-6,py:30,pp:34,qx:8,qy:33,qp:24},'o']],{a:.05,b:9,dmg:30,kb:[180,-380],plunge:1,heavy:2,sx:6,stroke:'钉'});
mv('ME',.52,[[0,{y:26,x:-8,hP:24,cP:34,nP:-6,cY:28,hY:22,aa:-6,ar:19,wr:-84,wt:0,ax:2,ay:4,az:7,...TB,px:-20,pp:52,qx:18}],[.17,{y:24.5},'o'],[.52,{y:34,x:0,cP:16,hP:8,nP:-4,cY:40,hY:32,aa:-50,ar:17,wr:50,px:-17,pp:14}]],{link:.22,free:.30});
/* 墨潮: hauled up as high as it goes, planted, and the ink comes up out of the ground to both sides */
mv('MS',1.0,[[0,{}],[.17,{x:-4,y:50,hY:42,cY:50,cP:-20,hP:-8,nP:-26,aa:92,ar:27,wr:4,wt:0,ax:0,ay:6,az:6,...TB,px:-13,py:2,pp:50,qx:13,qy:2,qp:42},'o'],[.25,{y:52,cP:-24,aa:98},'io'],[.305,{x:-2,y:23,hY:24,cY:24,hP:20,cP:34,nP:-14,aa:-8,ar:18,wr:-81,ax:5,ay:6,az:8,px:-23,py:3,pp:66,pz:8,qx:18,qy:0,qp:0},'xi'],[.38,{y:21.5},'o'],[.66,{}],[1.0,{x:0,y:36,hP:5,cP:10,nP:-3,cY:42,hY:34,aa:-60,ar:16,wr:70,ax:-3,ay:0,az:12,px:-17,py:0,pp:8,pz:8,qx:18}]],{a:.29,b:.35,link:.60,free:.68,mv:[[0,0]],dmg:18,kb:[260,-420],slam:2,heavy:3,arm:1,big:1,fn:'tide',stroke:'潮'});
MO.GD_mo={...MO.GD,k:MO.GD.k.map((k,i)=>i?{...k,p:pose({aa:-24,ar:25,wr:112,wt:0,ax:0,ay:-3,az:5,gw:0,lx:12,ly:9,lz:-2,la:90,lt:0,cP:7},k.p)}:k)};MO.GD_mo.k.free=1}
/* what those strokes leave behind them */
const MOFX={
 shove_(a,A,x,y,f){for(let i=0;i<9;i++)FX.add({s:'line',x:x+f*rnd(-10,70),y:y-rnd(4,34),vx:f*rnd(200,640),k0:rnd(.5,1.1),k1:.2,ky:rnd(1,2),dr:6,l:rnd(.14,.24),c:C_INK,a:.8,z:i&1});FX.ink(x+f*70,y-6,f>0?-.45:PI+.45,12,520,{sp:.4,k:1.1});FX.dust(x+f*50,y,f,4,1);SND.play('roll',.4,.7,pan(x))},
 ram(a,A,x,y,f){FX.add({s:'wave',x:x+f*62,y:y-52,vx:f*430,r:f>0?0:PI,k0:.26,k1:.46,ky:1.15,ky1:.9,dr:7,l:.18,a:.9,c:C_INK,hold:.3,z:0});FX.add({s:'wave',x:x+f*66,y:y-52,vx:f*470,r:f>0?0:PI,k0:.18,k1:.34,ky:1.15,ky1:.9,dr:7,l:.12,a:.85,c:HX('#ffe9b8'),hold:.3,z:0});for(let i=0;i<10;i++)FX.add({s:'line',x:x-f*rnd(0,50),y:y-rnd(14,100),vx:f*rnd(200,620),k0:rnd(.6,1.3),k1:.2,ky:rnd(1,2.2),dr:6,l:rnd(.14,.24),c:C_INK,a:.75,z:i&1});FX.dust(x-f*20,y,-f,4,1)},
 enso(a,A,x,y,f){FX.add({s:'ring',x:x+f*4,y:y+2,k0:.36,k1:.86,ky:.27,ky1:.27,l:1.5,a:.85,r:f>0?.4:-.4,c:C_INK,hold:.72,z:0});SND.play('roll',.35,.62,pan(x))},
 blot(a,A,x,y,f){later(.06,()=>{const X=x+f*66,g=floorY(X);if(g!==null&&abs(g-P.y)<40){zone('ink',X,g,38,2.4,0);FX.ink(X,g-6,-PI/2,16,430,{sp:1.5,k:1.2})}})},
 heave(a,A,x,y,f){FX.ink(x+f*44,y-8,f>0?-1.15:PI+1.15,16,620,{sp:.45,k:1.2});FX.dust(x+f*40,y,f,3,.9)},
 splash2(a,A,x,y,f){const c=a.chg>=1?1:.6;FX.ink(x+f*40,y-26,f>0?-.7:PI+.7,Math.round(38*c),820,{sp:.55,k:1.5});for(let i=0;i<3;i++)FX.add({s:'jet'+i,x:x+f*(70+i*14),y:y-44-i*26,vx:f*rnd(160,320),vy:-rnd(120,260),r:f>0?-.35-i*.3:PI+.35+i*.3,k0:.25,k1:(.55+.12*i)*c,ky:1.1,ky1:.3,dr:4,l:.26+i*.04,c:C_INK,hold:.4,z:1});SND.play('splat',.9,.8,pan(x))},
 tide(a,A,x,y,f){tide(x+f*20,P.y,1,W3.mo.wet(a)?1:0)}};
for(const n of['M1','M2','M3','M4','MU','MD','MR','MA1','MA2','MA3','MH','MC','MP','ME','MS','GD_mo']){const A=MO[n];A.id=n;if(typeof A.fn==='string')A.fn=MOFX[A.fn]}
KIT.mo={c:['M1','M2','M3','M4'],UP:'MU',DN:'MD',RL:'MR',A1:'MA1',A2:'MA2',A3:'MA3',CH:'MH',CR:'MC',PL:'MP',PE:'ME',in:'M3',sp:'MS'};CHAIN.mo=KIT.mo.c;AIRART.delete('mo');ARTS.mo=()=>{begin('MS',{sp:1})};
/* two walls of ink roll away from where it fell. they follow the floor, wet whoever they pass over and leave it black behind them. one wave: who stands where it rises is not struck by both halves */
function tide(x,y,k=1,cw=0){const hm=new Map();for(const f of[1,-1])shots.push({k:'chao',own:1,hm,x:x+f*16,y,vx:f*540,vy:0,r:46,t:0,l:.95,d:44,f,km:k,sp:1,cw,n:0,sd:rnd(0,1)});FX.ink(x,y-8,-PI/2,34,760,{sp:2.6,k:1.4});FX.ring(x,y-20,260,24,.42);SND.play('splat',1,.7,pan(x),.3);SND.play('slow',.55,.62,pan(x));SND.play('quake',.5,.8,pan(x),.3)}
OWN.chao=(s,h)=>{const g=floorY(s.x,s.y);if(g===null||abs(g-s.y)>42){if(!s.end){s.end=1;s.vx=0;s.l=min(s.l,s.t+.22)}}else if(!s.end)s.y=g;if(s.end)return;
 if((s.n-=h)<0){s.n=.052;const b=s.x-s.f*rnd(20,60);FX.add({s:'drop',x:s.x+s.f*rnd(0,30),y:s.y-rnd(50,86),vx:s.f*rnd(60,420),vy:-rnd(40,260),g:1100,k0:rnd(.2,.5),k1:.06,l:rnd(.3,.6),vel:1,ink:1,c:C_INK,z:1});if(Math.random()<.5)FX.decal(b,s.y,rnd(.3,.6));if(s.dz===undefined||abs(s.x-s.dz)>96){s.dz=s.x;zone('ink',s.x,s.y,50,3.2,2*s.km)}}
 touchOwn(s,s.x+s.f*8,s.y-38,s.r,{heavy:1,kb:[240,-250],dmg:s.d},{soak:1,pc:.8,crit:s.cw})};
/* a line through these points, bending as a wrist does. every point: along, up, half as wide as the brush lies there */
const bend_=(Q,m=5)=>{const R=[],n=Q.length;for(let i=0;i<n-1;i++)for(let j=0;j<m;j++){const v=j/m,p=[Q[max(0,i-1)],Q[i],Q[i+1],Q[min(n-1,i+2)]];R.push([0,1,2].map(c=>.5*(2*p[1][c]+(p[2][c]-p[0][c])*v+(2*p[0][c]-5*p[1][c]+4*p[2][c]-p[3][c])*v*v+(3*p[1][c]-p[0][c]-3*p[2][c]+p[3][c])*v*v*v)))}R.push(Q[n-1]);return R};
/* the hollow of the wave, its back and the lip that falls over; then the foam, which is only paper left bare; then the claws */
const chaoQ=[[[-74,1,1],[-52,5,7],[-28,11,15],[-6,20,21],[12,34,19],[24,49,13],[35,62,7],[46,70,1]],[[-124,0,.5],[-96,4,5],[-70,12,11],[-47,25,17],[-26,42,21],[-5,60,20],[17,75,15],[38,82,10],[55,77,6.5],[66,65,3.6],[69,53,.6]]].map(q=>bend_(q)),
chaoF=[[[-60,34,.2],[-38,54,1.6],[-14,77,2.8],[10,91,3.2],[32,94,2.6],[52,88,1.8],[66,76,.3]],[[-26,22,.2],[-8,33,1.6],[8,49,2],[20,63,1.2],[28,70,.2]],[[-72,14,.2],[-48,27,1.3],[-28,45,1.6],[-12,60,.9],[-2,68,.2]],[[-8,56,.2],[8,68,1.1],[26,75,1.2],[42,75,.2]]].map(q=>bend_(q)),
chaoC=[[70,58,.95],[66,70,1.05],[57,80,1.1],[45,87,1],[31,91,.85],[15,90,.7]].map(([x,y,k])=>bend_([[x-9*k,y+1*k,.6],[x,y+3*k,3.2*k],[x+9*k,y-1*k,2.6*k],[x+14*k,y-9*k,1.7*k],[x+12*k,y-17*k,.3]],3));
OPT.chao=(s,u)=>{const f=s.f,k=(s.km<1?.78:1)*(1-pow_(1-min(1,s.t*7),2))*(1-ss(.72,1,u)),b=sin(s.t*13+s.sd*9)*3,lean=1+.10*sin(s.t*9+s.sd*5),at=(x,y)=>[s.x+f*(x*lean+y*.12)*k,s.y+2-(y+b*cl(y/70))*k],wave=(Q,c,l,uu)=>{const n=Q.length;GL.strip(n,i=>{const p=at(...Q[max(0,i-1)]),q=at(...Q[min(n-1,i+1)]),dx=q[0]-p[0],dy=q[1]-p[1],m=(Math.hypot(dx,dy)||1)*f,o=Q[i],[x,y]=at(o[0],o[1]),w=max(.2,o[2])*k;return[x-dy/m*w,y+dx/m*w,x+dy/m*w,y-dx/m*w,uu??1-i/(n-1),l,s.sd]},c,0)};
 wave(chaoQ[0],HX('#2c2833',.97),.05+u*.3,.22);wave(chaoQ[1],HX('#0b0a0e',.98),.03+u*.3,.2);chaoC.forEach((q,i)=>wave(q.map(p=>[p[0]+sin(s.t*21+i*1.7)*2,p[1]+cos(s.t*18+i*2.1)*2.4,p[2]]),HX('#0b0a0e',1),.02,.1));for(const q of chaoF)wave(q,HX('#f4ead2',.94),.08+u*.5,.3);GL.trails();
 for(let i=0;i<7;i++){const[x,y]=at(76+i*8+sin(s.t*20+i*2)*5,78-i*i*2-(i%3)*9+cos(s.t*16+i*3)*5);GL.putr(FXS.dot,x,y,0,(.20-.022*i)*k,(.20-.022*i)*k,.95,i%3===1?HX('#f4ead2'):C_INK)}};
W3.mo={
 /* is it ground? the finest always is */
 wet:a=>shen('mo')||P.wet>0||a&&a.wt,
 sure(e,A,o,a){if(o.pj)return 0;if(shen('mo'))return 1.8;if(a&&a.wt)return 1.8;if(P.wet<=0||!a)return 0;P.wet--;a.wt=1;if(!P.wet)later(.12,()=>SND.play('wood',.4,.7,pan(P.x)));return 1.8},
 hit(e,A,o,x,y,cr,kill,a){if(o.pj)return;if(A.id==='M4'||A.id==='MC')soak(e,2.4);if(a&&a.wt||cr){FX.ink(x,y,-PI/2+P.f*.9,9,520,{sp:.9,k:1.2});for(let i=0;i<5;i++)FX.add({s:'dot',x,y,vx:P.f*rnd(40,360)+rnd(-90,90),vy:-rnd(20,300),g:620,k0:rnd(.1,.24),k1:.02,l:rnd(.3,.6),c:HX('#ffdc8a'),ad:0x60000000,z:2})}},
 /* what the cake itself shows: how far it is ground, how many blows are left in it */
 step(h){const F=P.F,s=shen('mo'),n=s?5:P.wet>0?P.wet>4?5:P.wet:P.mo*3.99;F.mn=lp(F.mn||0,n,min(1,h*(n>(F.mn||0)?16:10)));if((P.wet>0||s)&&Math.random()<h*(P.wet>4||s?9:5)){const t=F.J.tip,k=rnd(.35,1),x=lp(F.J.haR[0],t[0],k),y=lp(F.J.haR[1],t[1],k)+6;FX.add({s:'drop',x,y,vy:20,g:760,k0:rnd(.12,.24),k1:.08,l:.5,vel:1,ink:1,c:C_INK,z:1})}},
 /* on his knee, round and round: a second fills it. he may be driven off it at any moment, and what is ground stays ground */
 hold(h){const a=P.act,F=P.F,t=F.J.tip,x=t[0],y=P.y;if(a.t<.12)return 0;const full=shen('mo')||a.full;if(!a.pz)a.pz=zone('ink',x,y,12,9,1.5)||{};a.pz.l=(a.pz.t||0)+2.8;if(!full)P.mo=min(1,P.mo+h/.92);const u=full?1:P.mo;a.pz.w=max(a.pz.w||0,lp(12,46,u));
  const q=a.t*4.6|0;if(q!==a.qn){a.qn=q;SND.play('paper',.16+.10*u,.50+.34*u,pan(x));SND.play('roll',.10,.55+.2*u,pan(x));FX.add({s:'ringS',x,y:y+1,k0:.12+.1*u,k1:.20+.34*u,ky:.26,ky1:.26,l:.42,a:.8,c:C_INK,r:rnd(0,6),z:0})}
  if(Math.random()<h*(16+26*u)){const r=rnd(-1,1);FX.add({s:'drop',x:x+r*lp(8,36,u),y:y-2,vx:r*rnd(40,170),vy:-rnd(60,220),g:900,k0:rnd(.1,.26),k1:.04,l:.4,vel:1,ink:1,c:C_INK,z:1})}
  if(u>=1&&!a.full){a.full=1;P.mo=0;P.wet=6;F.mn=5;F.flash=.6;SND.play('chime',.7,1.2);SND.play('stamp',.5,1.4,pan(x));FX.ring(x,y-26,120,12,.28);FX.add({s:'glow',x,y:y-26,k0:.5,k1:1.7,l:.3,a:.9,c:HX('#ffcf6a'),ad:0xc0000000,z:2});FX.ink(x,y-4,-PI/2,14,380,{sp:2.2})}
  return a.full?1:u},
 echo(x,y,f,k){later(.29,()=>tide(x+f*20,floorY(x,y)??y,k))}};

/* ================================ 油纸伞: shut it is a rapier, open it is a wall and a wheel ================================ */
PENS.san={mk:'san',a:-14,b:0,r:1,L:72,w:1,fl:0,pi:1.12,c:30};
/* sixteen ribs on a ring and paper between them. o its top, C where that points, op how far open, a how far round it has turned, lit how many of its eight pairs are lit */
function canopy_(o,C,op,S,a,q,g,lit,t,wearer){const M=GL.M,u=g?UVS[q.m]:UVS.sanP,n=16,R=43*S,G=M.gw,X=nrm(crs(abs(C[1])>.92?[1,0,0]:[0,1,0],C)),Y=crs(C,X),th=lp(.07,1.44,op),V=[0,.36,.72,1],ins=op>.3&&C[2]<.04,Q=(j,s,k)=>{const f=a+j*TAU/n,h=th*(1-.17*op*s),d=[0,1,2].map(c=>X[c]*cos(f)+Y[c]*sin(f));return[mad3(o,C,-R*s*cos(h),d,(1.7*S+(R-(s===1?op*S*WEN.notch(g,Math.round(j)):0))*s*sin(h))*k),d,h]};
 for(let i=0;i<n;i++){const on=lit>(i>>1),mend=i===5,w=on?1+.18*sin(t*6+i):0;M.id=45;M.sp=q.n>2?1:.55;M.gw=G+(q.fg||0)+w*.34+(ins?.10:0);tone_(on?[1,.80,.40]:mend&&!g?[.86,.30,.22]:q.fan.map((v,c)=>v*(i%2?.93:1.04)*(ins?[1.02,.86,.66][c]:1)));
  for(const e of[0,1]){const b=M.n;for(const s of V)for(const k of[0,1]){const mid=e!==k,j=i+(e+k)*.5,[p,d,h]=Q(j,s,mid?lp(.46,.975,op):1),y=lp(.8,.14,op)*(e?-1:1);let N=[0,1,2].map(c=>d[c]*cos(h)+C[c]*sin(h)+(Y[c]*cos(a+j*TAU/n)-X[c]*sin(a+j*TAU/n))*y);if(ins)N=N.map(v=>-v);M.v(p[0],p[1],p[2],N[0],N[1],N[2],lp(u[0],u[2],g?((i%4)+(e+k)*.5)*.25:(e+k)*.5),lp(u[1],u[3],s))}for(let r=0;r<3;r++)M.q(b+r*2,b+r*2+1,b+r*2+3,b+r*2+2)}}
 // the ribs: their tips stand out past the paper, and from inside one sees them whole
 tone_();M.gw=G;M.sp=.5;if(op>.06)for(let i=0;i<n;i++){const[p]=Q(i,ins?.06:.97,1),[r]=Q(i,1.07,1);if(ins){p[0]-=C[0]*S;p[1]-=C[1]*S;p[2]-=C[2]*S-1}pt(0,p);pt(1,r);RA[0]=RB[0]=1*S;RA[1]=RB[1]=.8*S;M.id=42;frames(2,.1,.2,1);loft(2,3,UVS.sLang);if(ins&&i%2===0){const[w]=Q(i,.56,1);pt(0,mad3(o,C,-R*.52));pt(1,w);RA[0]=RB[0]=.9*S;RA[1]=RB[1]=.7*S;frames(2,.1,.2,1);loft(2,3,UVS.sDark)}}
 // Distinct stops on the open ribs. They contract with the paper, including on the thrown umbrella.
 if(g&&op>.1){
   const k=ss(.1,.8,op)*S,first=M.n;
   for(let i=0;i<n;i+=g===1?4:2){
     if(g===5&&(i===4||i===10))continue;
     const [p,d]=Q(i,1.065,1),b=g===1?2:g===2?3.2:g===3?4.4:g===4?5.6:2+(i*7%6);
     M.id=43;tone_(q.ct);M.sp=.84;
     pt(0,p);pt(1,mad3(p,C,-k*b*.8,d,k*1.3));pt(2,mad3(p,C,-k*b*1.9,d,k*(g===3?-.7:2)));
     RA[0]=RB[0]=k*1.2;RA[1]=RB[1]=k*(g===1?1.6:g===3?2.9:2.3);RA[2]=RB[2]=k*(g===1?1.6:.18);
     frames(3,.1,.2,1);loft(3,4,UVS[q.cu]);
     if(g===4&&!(i%4)){tone_([.5,1,.9]);M.gw=G+.16;ball(mad3(p,C,-k*(14+sin(t*1.8+i)*1.8),d,k*2),C,X,Y,k*2,UVS.flat,5);M.gw=G}
   }
   tone_();if(wearer)WEN.clearFace(wearer,first);
 }
 return X}
ARMS_.san=(F,rod)=>{const M=GL.M,S=F.sc,W=F.wd,U=UVS,g=F.pin||0,q=PIN[g],op=F.away?0:F.fo||0,b=mad3(F.J.haR,W,-14*op*S);slung_(F);if(F.away)return;
 M.sp=.4;tone_(q.t);rod(b,W,-15,57,1.75,q.sh||'sFei',40);tone_(q.lt);M.gw=F.glow+(q.lg||0);rod(b,W,-13,5,2.5,g===1?'mHemp':q.lh,41);tone_();M.gw=F.glow;
 rim_(b,W,-16,-13.4,3,S,q,43);rim_(b,W,5,7.4,3,S,q,43);const rings=M.n;for(let i=0;i<(q.n||0);i++)rim_(b,W,9.4+i*2.7,11+i*2.7,2.7,S,q,43);if(q.n)WEN.clearFace(F,rings);
 // the point of it
 rim_(b,W,56,59.5,2.9,S,q,43);M.id=41;M.sp=1.3;tone_(g===4?[1.1,1.02,.8]:null);pt(0,mad3(b,W,59*S));pt(1,mad3(b,W,63*S));pt(2,mad3(b,W,72*S));RA[0]=RB[0]=1.5*S;RA[1]=RB[1]=1.8*S;RA[2]=RB[2]=.12*S;frames(3,0,-1,.2);loft(3,5,U.steel);tone_();
 // the painted side is always the one we see, unless he has it over his shoulder
 const k=op*(F.ut??.66)*(1-.5*W[1]*W[1]);M.gw=F.glow+(F.gl||0)*.4;canopy_(mad3(b,W,58*S),nrm([W[0],W[1]-k*.22,W[2]+k*(W[2]<0&&k>0?1.5:1)]),op,S,F.ua||0,q,g,F.ul||0,F.t||0,F);M.gw=F.glow;M.sp=.4;
 WEN.trim(F,'san',b,W);sui_(F,mad3(b,W,-16.4*S),46,q)};
STN.san={idle:hold(GUARD,{...WIDE,x:-4,y:41,cP:-2,hP:-1,nP:-4,cY:46,hY:38,px:-13,qx:13,qp:14,rh:[15,-13,10],rd:[.86,-.50,.12],lh:[-9,-17,-10]}),run:hold(GUARD,{...LEAN,cP:42,rh:[-3,-13,13],rd:[-.94,.30,.14],lh:[14,-10,-8]}),air:grip_({rh:[14,-4,12],rd:[.76,.63,.12]})};
Object.assign(STN.san.air,{lx:-13,ly:3,lz:-12});
FRONT.san=facing(STN.san.idle,{rh:[-10,-9,13],rd:[-.34,.80,-.50],lh:SMALL});
/* hanging under it: one arm straight up, the rest of him a pendulum */
const under_=()=>{const s=sin(T*2.1);return{aa:91+s*3,ar:28.4,wr:2-s*2,wt:-3,ax:1,ay:6,az:5,gw:0,lx:-11,ly:-3+s*2,lz:-13,cP:-5+s*2,hP:-3+s*3,cR:s*3,nP:4,cY:34,hY:26,px:-7+s*2,py:7,pp:52,qx:8+s*3,qy:15,qp:38}};
W3.san={
 /* anything stopped in the air */
 got(){const F=P.F;P.san=8;F.uw=max(F.uw||0,24);SND.play('chime',.45,1.5)},
 block(d,dir,src,o){if(!o.pro||P.F.away||dir&&P.f===dir)return 0;const s=o.pro,x=P.x+P.f*58,y=cl(s.y,P.y-104,P.y-14);this.got();P.inv=.05;P.F.kick({x:-90,ax:-120});P.vx=-P.f*60;if(shen('san'))deflect(s);else{s.t=9;FX.add({s:'ringS',x,y,k0:.12,k1:.5,ky:1.5,l:.2,a:.9,c:C_INK,z:2});for(let i=0;i<8;i++)FX.add({s:'drop',x,y,vx:-P.f*rnd(-300,80)+rnd(-60,60),vy:rnd(-300,60),g:900,k0:rnd(.1,.22),k1:.03,l:rnd(.2,.4),vel:1,ink:1,c:C_INK,z:2})}SND.play('tap',.8,.9,pan(x));SND.play('paper',.5,1.2,pan(x));shove(-P.f,0,0);return 1},
 sure(e,A,o){return!o.pj&&P.san>0?1.85:0},
 hit(e,A,o,x,y,cr){if(cr&&!o.pj)for(let i=0;i<4;i++)FX.add({s:'petal',x,y,vx:P.f*rnd(20,260),vy:-rnd(60,260),g:300,dr:1.5,r:rnd(0,6),vr:rnd(-8,8),k0:rnd(.3,.5),k1:.2,l:rnd(.5,.9),c:HX('#ffdc8a'),z:2})},
 /* leaning on the wheel: it bites eight times a second, and it stops what flies */
 hold(h){const a=P.act,c=cl(P.chg/.55);if(a.t<.12)return c;a.A.sv=18+c*20;if((a.tk=(a.tk||0)-h)<0){a.tk=.125;const X=P.x+P.f*70,Y=P.y-56;let n=0;around(X,Y,58,(e,p)=>{land_(e,WHEEL,p[0],p[1],P.f>0?-.4:PI+.4,p[3]??1,{multi:1});n=1});if(n)P.hs=0;SND.play('wl',.16+.16*c,1.2+.5*c,pan(X));for(let i=0;i<2;i++){const q=rnd(0,TAU);FX.add({s:'line',x:X+cos(q)*26,y:Y+sin(q)*44,vx:-sin(q)*rnd(200,420),vy:cos(q)*rnd(260,560),k0:rnd(.3,.7),k1:.1,dr:5,l:rnd(.12,.22),vel:1,c:C_INK,a:.8,z:1})}}
  for(const s of shots)if(!s.own&&(s.cut_||DEFL.test(s.k))&&abs(s.x-P.x-P.f*58)<46&&abs(s.y-P.y+58)<62){if(s.cut_)s.cut_(s);else this.block(0,0,s.src,{pro:s})}return c},
 step(h){const F=P.F,op=F.fo||0;P.san=max(0,(P.san||0)-h);F.ul=P.san;F.away=shots.some(s=>s.k==='sanu'&&!s.gh)?1:0;const a=P.act,A=a&&a.A,w0=op>.25?(A&&A.sv?A.sv:a&&a.n==='GD'?3.2:P.fr>.8?.5:1.6):0;F.uw=lp(F.uw||0,w0,min(1,h*(w0>(F.uw||0)?14:4.5)));if(a&&a.bk&&a.t>.27&&!P.gr){if(a.bk<2){a.bk=2;P.vy=-150;P.hang=0;F.uw=16;SND.play('flap',.8,1.1,pan(P.x))}P.vy=min(P.vy,60)}if(a&&a.wl&&op>.5&&P.gr){const x=P.x+P.f*rnd(60,84);if(Math.random()<h*70)FX.add({s:Math.random()<.4?'dot':'line',x,y:P.y-3,vx:-P.f*rnd(120,520),vy:-rnd(30,260),g:900,k0:rnd(.2,.5),k1:.05,l:rnd(.16,.34),vel:1,c:Math.random()<.3?HX('#ffcf7a'):C_INK,z:1})}F.ua=((F.ua||0)+F.uw*h)%TAU;F.ut=lp(F.ut??.66,P.fr>.8?-.55:.66,min(1,h*7))},
 echo(x,y,f,k){later(.22,()=>umbrella(x+f*10,y-130,f,k,1))}};
const WHEEL={dmg:3.4,kb:[34,-10],heavy:0,id:'WHEEL'};
MO.GD_san={...MO.GD,k:MO.GD.k.map((k,i)=>i?{...k,p:pose({...grip_({rh:[19,-6,9],rd:[.95,.26,.16]}),gw:1,g:-9,cP:9,nP:-3},k.p)}:k)};MO.GD_san.k.free=1;MO.GD_san.id='GD_san';
{const ONE_={gw:0},TWO_={gw:1,g:-9},AL={px:-13,py:14,pp:52,qx:12,qy:22,qp:34},open=(a,b,k=1)=>t=>t>a&&t<b?k:0,BK={x:2,y:40,hP:2,cP:4,cY:38,hY:34,nP:-4,aa:-128,ar:15,wr:104,wt:4,ax:0,ay:1,az:8,...ONE_,lx:-9,ly:-14,lz:-10,px:-13,py:0,pp:6,qx:15,qy:0,qp:6};
/* 刺: the arm, the shoulder and the back leg all arrive together */
mv('U1',.33,[[0,{}],[.06,{x:-6,y:38,hY:46,cY:70,cP:0,hP:0,nY:26,nP:-2,aa:-152,ar:15,wr:153,wt:6,ax:0,ay:3,az:7,...ONE_,lx:18,ly:7,lz:-9,la:20,lt:0,px:-14,qx:10,qy:7,qp:-16},'o'],[.098,{x:13,y:33,hY:8,cY:-26,cP:20,hP:9,nP:-10,aa:4,ar:28.5,wr:-3,lx:-17,ly:5,lz:-9,px:-26,pp:42,qx:28,qy:0,qp:0},'q'],[.15,{x:15,cY:-31,aa:6},'o'],[.33,BK]],{a:.066,b:.135,link:.165,free:.24,mv:[[0,10],[.06,560],[.11,130],[.16,0]],dmg:10,kb:[90,0],thrust:1,sv:0,stroke:'刺'});
/* 点: twice more, at the eyes and at the belt, faster than the first */
mv('U2',.44,[[0,{}],[.045,{x:1,y:40,hY:26,cY:20,cP:6,hP:3,aa:-140,ar:12,wr:150,ax:1,ay:5,az:7,...ONE_,lx:4,ly:4,px:-17,pp:18,qx:18},'o'],[.08,{x:9,cY:-28,aa:19,ar:28.5,wr:-7,ay:4,lx:-16,ly:7,qx:21},'q'],[.128,{x:7,y:38,cY:12,cP:12,aa:-134,ar:13,wr:128,ay:1,lx:0,ly:0},'o'],[.165,{x:16,y:31,hY:6,cY:-33,cP:27,hP:11,nP:-14,aa:-11,ar:28.5,wr:3,lx:-17,ly:9,px:-29,pp:48,qx:30},'q'],[.225,{x:18,cY:-36},'o'],[.44,{...BK,cY:44}]],{a:.05,b:.205,link:.235,free:.32,mv:[[0,60],[.05,320],[.09,40],[.13,460],[.18,90],[.22,0]],dmg:7,multi:[.05,.135],kb:[70,0],thrust:1,stroke:'点'});
/* 抡: he shows them his back, and the skirt of it flares as it comes round */
mv('U3',.52,[[0,{}],[.075,{spin:-52,x:0,y:39,hY:20,cY:-14,cP:8,hP:2,nY:36,aa:-8,ar:26,wr:10,wt:10,ax:0,ay:1,az:3,...ONE_,lx:8,ly:6,lz:-12,px:-10,qx:12},'o'],[.215,{spin:-300,y:46,cP:-7,hP:-4,cY:6,aa:10,ar:28.4,wr:2,wt:6,lx:-20,ly:8,lz:-8,px:-4,py:13,pp:60,qx:6,qp:-6},'l'],[.265,{spin:-392,y:39,cY:-22,cP:13,hP:6,aa:2,wr:-14,px:-19,py:0,pp:32,qx:21,qp:0},'l'],[.33,{spin:-378,cY:-30,aa:-12,wr:-26},'o'],[.52,{spin:-360,...BK}]],{a:.06,b:.27,link:.30,free:.39,mv:[[0,60],[.06,300],[.20,230],[.27,0]],dmg:15,kb:[170,-60],big:1,op:t=>t>.05&&t<.30?.34:0,sv:9,heavy:1,ttl:.22,band:12,fn:'whirl',stroke:'抡'});
/* 开: both hands, and all at once it is a wall. whoever stood there does not stand there any more */
mv('U4',.78,[[0,{}],[.12,{x:-9,y:34,hY:52,cY:80,cP:6,hP:5,nY:20,nP:-4,aa:-158,ar:15,wr:168,wt:6,ax:0,ay:1,az:8,gw:1,g:30,px:-19,pp:10,qx:10,qy:9,qp:-20},'o'],[.165,{x:13,y:33,hY:18,cY:14,cP:22,hP:12,nP:-12,aa:4,ar:28,wr:4,g:14,px:-29,pp:50,qx:28,qy:0,qp:0},'q'],[.23,{x:16,y:32},'o'],[.43,{x:14,cP:18}],[.78,{...BK}]],{a:.128,b:.205,link:.42,free:.52,mv:[[0,-30],[.12,420],[.18,90],[.23,0]],dmg:28,kb:[640,-170],heavy:2,arm:1,dry:1,big:0,op:open(.112,.47),sv:26,fn:'clap',want:66,stroke:'开'});
/* up: a spike first, then a roof under their feet */
mv('UU',.60,[[0,{}],[.08,{x:0,y:27,hY:38,cY:56,cP:28,hP:17,nP:-22,aa:-38,ar:14,wr:112,wt:0,ax:2,ay:-4,az:8,...TWO_,px:-14,pp:26,qx:15},'o'],[.13,{x:7,y:49,hY:18,cY:14,cP:-8,hP:-3,nP:-26,aa:68,ar:28.4,wr:6,ay:5,px:-10,py:3,pp:58,qx:12,qy:3,qp:42},'q'],[.20,{y:54,aa:76,wr:8},'o'],[.32,{y:52}],[.60,{...BK,y:42}]],{a:.092,b:.215,link:.31,free:.40,mv:[[0,30],[.09,240],[.19,50],[.25,0]],dmg:16,kb:[30,-660],launch:1,heavy:1,dry:1,op:open(.105,.42),sv:24,fn:'bloom',stroke:'撑'});
/* down: on one knee, and it runs along the ground at their shins like a wheel off its cart */
mv('UD',.64,[[0,{}],[.075,{x:-5,y:29,hY:42,cY:62,cP:20,hP:12,nP:-12,aa:-150,ar:13,wr:146,wt:6,ax:2,ay:0,az:8,...TWO_,px:-19,pp:32,qx:13},'o'],[.12,{x:10,y:25,hY:20,cY:24,cP:30,hP:18,nP:-24,aa:-6,ar:27,wr:10,ay:2,px:-30,py:2,pp:60,qx:25},'q'],[.44,{x:17,y:24.5},'l'],[.64,{...BK}]],{a:.10,b:.43,link:.45,free:.52,mv:[[0,20],[.09,430],[.16,210],[.42,60],[.46,0]],dmg:5,multi:[.10,.19,.28,.37],kb:[95,-60],low:1,trip:1,dry:1,op:open(.085,.48),sv:34,fn:'wheel',stroke:'转'});
/* out of the roll: shut, straight, and through */
mv('UR',.48,[[0,{y:26,x:-2,hP:30,cP:40,cY:52,hY:40,nP:0,aa:-160,ar:15,wr:160,wt:0,ax:0,ay:2,az:8,...ONE_,lx:14,ly:0,lz:-8,px:-14,pp:46,qx:12}],[.045,{y:30,x:5,hP:20,cP:30,cY:10,px:-22},'o'],[.085,{x:19,y:31,hY:4,cY:-32,cP:32,hP:18,nP:-22,aa:4,ar:28.5,wr:-3,lx:-20,ly:9,lz:-6,px:-35,pp:62,qx:31},'q'],[.20,{x:21},'o'],[.48,{...BK}]],{a:.076,b:.19,link:.25,free:.34,mv:[[0,420],[.05,1040],[.14,420],[.19,60],[.23,0]],dmg:17,kb:[120,-60],pierce:1,thrust:1,heavy:1,stroke:'穿'});
/* in the air: a stab, a saw, and a dive that ends hanging from it */
mv('UA1',.34,[[0,{}],[.06,{y:48,cY:66,hY:44,cP:4,hP:0,aa:-164,ar:14,wr:146,wt:4,ax:0,ay:4,az:7,...ONE_,lx:16,ly:8,lz:-10,...AL},'o'],[.10,{x:8,cY:-26,hY:10,cP:28,hP:14,nP:-6,aa:-18,ar:28.5,wr:-2,lx:-18,ly:12,px:-18,py:20,pp:66,qx:12,qy:27},'q'],[.16,{x:9},'o'],[.34,{x:0,cP:10,hP:4,cY:30,aa:-120,ar:15,wr:110,...AL}]],{a:.07,b:.15,link:.18,free:.25,air:1,mv:[[0,60],[.07,300],[.15,60]],dmg:12,kb:[90,-140],thrust:1,stroke:'刺'});
mv('UA2',.50,[[0,{}],[.06,{y:47,cY:50,hY:36,cP:10,aa:-150,ar:14,wr:146,wt:6,ax:1,ay:2,az:8,...TWO_,...AL},'o'],[.10,{x:6,cY:10,hY:14,cP:20,hP:10,aa:-4,ar:27,wr:4,px:-18,py:20,pp:64,qx:9,qy:27,qp:30},'q'],[.36,{x:9,cP:24},'l'],[.50,{x:0,cP:10,...AL}]],{a:.08,b:.35,link:.36,free:.41,air:1,mv:[[0,60],[.08,330],[.30,160],[.36,60]],dmg:7,multi:[.08,.17,.26],kb:[80,-190],dry:1,op:open(.066,.40),sv:36,fn:'wheel',want:58,stroke:'转'});
mv('UA3',.62,[[0,{}],[.10,{y:53,hP:-10,cP:-20,cY:46,hY:34,nP:14,aa:104,ar:21,wr:-176,wt:2,ax:0,ay:7,az:7,gw:1,g:-9,px:-10,py:22,pp:60,qx:11,qy:30,qp:44},'o'],[.15,{y:48,x:8,hP:26,cP:42,cY:8,hY:14,nP:-10,aa:-46,ar:28.4,wr:-20,ay:0,px:-16,py:26,pp:66,qx:13,qy:30},'xi'],[.22,{aa:-49},'o'],[.34,{y:47,x:0,hP:0,cP:-2,cY:34,hY:26,nP:4,aa:88,ar:28.4,wr:4,wt:-3,ax:1,ay:6,az:5,gw:0,lx:-12,ly:6,lz:-12,px:-8,py:8,pp:54,qx:9,qy:16,qp:40}],[.62,{}]],{a:.118,b:.19,link:.40,free:.46,air:1,mv:[[0,40],[.1,150],[.2,40]],dmg:22,kb:[80,840],spike:1,heavy:2,thrust:1,op:open(.27,9),sv:12,fn:'brake',stroke:'坠'});
/* held: the wheel, pushed at them with both hands. it turns faster the longer he leans on it, and nothing flying comes past */
mv('UH',2,[[0,{}],[.07,{x:-6,y:35,hY:46,cY:70,cP:4,hP:4,aa:-156,ar:15,wr:160,wt:6,ax:0,ay:0,az:8,gw:1,g:20,px:-17,qx:12},'o'],[.13,{x:7,y:34,hY:24,cY:22,cP:17,hP:9,nP:-10,aa:-2,ar:26,wr:6,g:-9,px:-25,pp:38,qx:23},'q'],[2,{x:9}]],{hold:1,op:open(.08,9),sv:18});
/* let go: shut, drawn back, and opened once more with everything he has */
mv('UC',.86,[[0,{x:-8,y:33,hY:54,cY:82,cP:8,hP:6,nY:20,nP:-4,aa:-160,ar:15,wr:170,wt:6,ax:0,ay:1,az:8,gw:1,g:30,px:-20,pp:16,qx:11,qy:6,qp:-14}],[.09,{x:-10,y:32},'o'],[.135,{x:18,y:31,hY:16,cY:10,cP:28,hP:16,nP:-18,aa:3,ar:28.4,wr:5,g:14,px:-34,pp:60,qx:32,qy:0,qp:0},'q'],[.20,{x:21},'o'],[.46,{x:18}],[.86,{...BK}]],{a:.10,b:.185,link:.45,free:.55,mv:[[0,0],[.09,780],[.16,220],[.21,0]],dmg:34,kb:[760,-300],heavy:2,arm:1,pierce:1,dry:1,op:open(.092,.52),sv:34,fn:'clap2',ttl:.3,stroke:'绽'});
/* down out of the air standing on its point, and it opens round his feet like a lotus */
mv('UF',9,[[0,{y:54,hP:4,cP:10,cY:32,hY:26,aa:66,ar:22,wr:70,wt:0,ax:1,ay:5,az:6,...TWO_,px:-8,py:26,pp:56,qx:10,qy:34,qp:36}],[.10,{y:64,hP:10,cP:20,nP:28,cY:24,hY:20,aa:-60,ar:21,wr:-30,ax:3,ay:1,az:4,px:-6,py:31,pp:36,qx:8,qy:35,qp:26},'o']],{a:.05,b:9,dmg:26,kb:[180,-400],plunge:1,heavy:2,sx:4,stroke:'落'});
mv('UE',.60,[[0,{y:35,x:-10,hP:17,cP:22,nP:0,cY:32,hY:26,aa:-4,ar:26,wr:-94,wt:0,ax:4,ay:5,az:7,...TWO_,px:-19,pp:50,qx:17}],[.24,{y:33},'o'],[.60,{...BK}]],{link:.26,free:.36,op:open(.0,.34),sv:22});
/* 墨雨: thrown straight up, turning */
mv('US',.72,[[0,{}],[.12,{x:-3,y:28,hY:40,cY:58,cP:26,hP:15,nP:-18,aa:-52,ar:15,wr:128,wt:0,ax:2,ay:-3,az:8,...TWO_,px:-15,pp:26,qx:15},'o'],[.175,{x:5,y:51,hY:16,cY:14,cP:-12,hP:-5,nP:-30,aa:82,ar:28.5,wr:6,ay:6,gw:0,lx:-14,ly:-4,lz:-10,px:-11,py:4,pp:60,qx:12,qy:4,qp:46},'q'],[.30,{y:52,aa:88},'o'],[.72,{x:1,y:41,hP:2,cP:4,cY:40,hY:34,nP:-8,aa:44,ar:15,wr:34,wt:-20,ax:3,ay:1,az:7,lx:16,ly:9,lz:-4,px:-13,py:0,pp:6,qx:15,qy:0,qp:4}]],{a:.135,b:.20,link:.34,free:.42,mv:[[0,0]],dmg:9,kb:[60,-420],heavy:1,launch:1,dry:1,op:open(.10,9),sv:36,fn:'rain',stroke:'雨'})}
const SANFX={
 clap(a,A,x,y,f,k=1){const X=x+f*66,Y=y-60;P.F.uw=30;FX.ring(X,Y,240*k,24,.30);FX.add({s:'ring',x:X,y:Y,k0:.3,k1:1.25*k,ky:1.5,l:.20,a:.9,c:HX('#fff4dc'),hold:.25,z:0});FX.add({s:'wave',x:X+f*20,y:Y,vx:f*520,r:f>0?0:PI,k0:.34,k1:.74*k,ky:1.35,ky1:1,dr:6,l:.24,a:.9,c:C_INK,hold:.3,z:0});
  for(let i=0;i<16*k;i++){const q=rnd(-1.25,1.25);FX.add({s:'line',x:X+f*cos(q)*20,y:Y+sin(q)*46,vx:f*cos(q)*rnd(420,980),vy:sin(q)*rnd(420,820),k0:rnd(.5,1.2),k1:.12,ky:1.5,dr:6,l:rnd(.16,.28),vel:1,c:i%4?C_INK:HX('#fff0c8'),z:1})}for(let i=0;i<7*k;i++)FX.add({s:'petal',x:X,y:Y+rnd(-40,40),vx:f*rnd(80,460),vy:-rnd(20,240),g:220,dr:2,r:rnd(0,6),vr:rnd(-9,9),k0:rnd(.3,.55),k1:.2,l:rnd(.6,1.1),c:HX('#b8352a'),z:i&1});FX.dust(x+f*30,P.y,f,5,1.1);SND.play('flap',1,.82,pan(X),.25);SND.play('drum',.55*k,1.7,pan(X),.2);SND.play('paper',.8,.8,pan(X))},
 clap2(a,A,x,y,f){SANFX.clap(a,A,x,y,f,1.3);shots.push({k:'wave',own:1,x:x+f*90,y:y-56,vx:f*760,vy:0,r:54,t:0,l:.34,d:14,hit:new Set(),f,ro:f>0?0:PI,hv:1})},
 bloom(a,A,x,y,f){const X=x+f*22,Y=y-150;P.F.uw=28;FX.ring(X,Y,150,16,.26);for(let i=0;i<9;i++){const q=-PI/2+rnd(-.9,.9);FX.add({s:'line',x:X+cos(q)*20,y:Y+30+sin(q)*20,vx:cos(q)*rnd(200,640),vy:sin(q)*rnd(300,760),r:q,k0:rnd(.5,1.1),k1:.15,ky:1.4,dr:6,l:rnd(.15,.26),vel:1,c:C_INK,z:1})}SND.play('flap',.8,1.05,pan(X),.15);SND.play('paper',.6,1,pan(X))},
 whirl(a,A,x){SND.play('flap',.35,1.7,pan(x))},
 wheel(a,A){P.F.uw=36;a.wl=1;SND.play('flap',.6,1.2,pan(P.x));SND.play('roll',.45,1.5,pan(P.x))},
 brake(a){a.bk=1},
 rain(a,A,x,y,f){const J=P.F.J;umbrella(x+f*10,J.haR[1]-50,f,1,0);P.F.away=1}};
for(const n of['U1','U2','U3','U4','UU','UD','UR','UA1','UA2','UA3','UH','UC','UF','UE','US']){const A=MO[n];A.id=n;if(typeof A.fn==='string')A.fn=SANFX[A.fn]}
KIT.san={c:['U1','U2','U3','U4'],UP:'UU',DN:'UD',RL:'UR',A1:'UA1',A2:'UA2',A3:'UA3',CH:'UH',CR:'UC',PL:'UF',PE:'UE',in:'U3',sp:'US'};CHAIN.san=KIT.san.c;ARTS.san=()=>{begin('US',{sp:1})};
/* it goes up by itself, finds whoever is worth raining on, and comes home. gh: only the shadow of one, which does not come home */
function umbrella(x,y,f,k=1,gh=0){const t=ahead(420)||nearest(P.x,P.y-60,380),X=t?t.x:P.x+f*150;shots.push({k:'sanu',own:1,x,y,x0:x,y0:y,tx:X,ty:(t?min(P.y,t.y):P.y)-218,vx:0,vy:0,r:44,t:0,l:9,d:7,km:k,f,gh,sp:1,n:0,a:P.F.ua||0,q:P.F.pin||0});SND.play('flap',.7,1.1,pan(x));SND.play('wl',.6,.8,pan(x))}
OWN.sanu=(s,h)=>{const U=.30,H_=1.62,u=s.t/U;s.a+=h*(u<1?30:22);if(s.back===undefined&&s.t<U){const e=1-pow_(1-u,2.4),x0=s.x,y0=s.y;s.x=lp(s.x0,s.tx,u*u*(3-2*u));s.y=lp(s.y0,s.ty,e);s.dx=(s.x-x0)/h;touchOwn(s,s.x,s.y+14,40,{heavy:1,kb:[40,-380],dmg:s.d,launch:1},{});return}
 if(s.t<U+H_){const e=nearest(s.x,P.y-50,300),X=e?e.x:s.x;s.dx=cl((X-s.x)*2.6,-150,150);s.x+=s.dx*h;s.y=s.ty+sin(s.t*5)*4;if((s.n-=h)<0){s.n+=.052;const a=e&&Math.random()<.52?e.x+rnd(-e.r,e.r)*.8:s.x+rnd(-92,92);needle_(cl(a,s.x-96,s.x+96),s.y+rnd(0,16),s)}if(Math.random()<h*60){const x=s.x+rnd(-108,108);FX.add({s:'line',x,y:s.y+rnd(10,40),vx:(s.dx||0)*.1,vy:rnd(820,1000),r:PI/2,k0:rnd(.35,.7),k1:.3,ky:1.1,l:.2,a:.55,c:C_INK,z:Math.random()<.5?0:1})}if(Math.random()<h*26)FX.add({s:'drop',x:s.x+rnd(-1,1)*74,y:s.y+12,vx:rnd(-30,30),vy:40,g:900,k0:rnd(.1,.2),k1:.06,l:.5,vel:1,ink:1,c:C_INK,z:0});return}
 if(s.gh){s.l=min(s.l,s.t+.25);s.fade=1;return}
 if(!s.back){s.back=1;s.hit=new Set();s.v=240;SND.play('wl',.5,1,pan(s.x))}const J=P.F.J,X=P.x+P.f*14,Y=P.y-112,a=Math.atan2(Y-s.y,X-s.x);s.v+=h*3600;s.dx=cos(a)*s.v;s.x+=cos(a)*s.v*h;s.y+=sin(a)*s.v*h;touchOwn(s,s.x,s.y,40,{heavy:1,kb:[80,-160],dmg:s.d+4},{});
 if(Math.hypot(X-s.x,Y-s.y)<max(24,s.v*h*1.2)){s.t=99;P.F.away=0;if(run.w==='san'&&!P.dead){P.F.fo=1;P.F.uw=20;P.F.ua=s.a;P.F.kick({y:-60,ay:-120});FX.ring(X,Y,90,10,.2);SND.play('tap',.8,.8,pan(X));SND.play('flap',.6,1.3,pan(X))}}};
/* a needle of ink. it goes in, and what is left of it runs */
const needle_=(x,y,s)=>{shots.push({k:'zhen',own:1,x,y,vx:rnd(-24,24)+(s.dx||0)*.15,vy:1080,r:13,t:0,l:.6,d:4.3,km:s.km,sp:1,gy:floorY(x)??P.y+20});if(Math.random()<.42)SND.play('tap',.10,rnd(1.5,2.1),pan(x))};
OWN.zhen=(s,h)=>{touchOwn(s,s.x,s.y,s.r,{kb:[8,-30],dmg:s.d,rain:1},{pc:.12});if(s.y>=s.gy&&s.t<9){s.t=99;FX.add({s:'drop',x:s.x,y:s.gy-2,vx:rnd(-90,90),vy:-rnd(60,170),g:900,k0:rnd(.1,.18),k1:.03,l:.26,vel:1,ink:1,c:C_INK,z:1});if(Math.random()<.35)FX.decal(s.x,s.gy,rnd(.12,.24))}};
OPT.zhen=s=>{const r=Math.atan2(s.vy,s.vx);GL.putr(FXS.line,s.x-s.vx*.02,s.y-34,r,.9,.8,.5,C_INK);GL.putr(FXS.lens,s.x,s.y,r,.52,.50,1,C_INK);GL.putr(FXS.lens,s.x+1.4,s.y+15,r,.12,.12,.9,HX('#fff4d8'))};
SOLID.sanu=[1.05,(s,z)=>{const M=GL.M,F=debrisF,S=1,l=cl((s.dx||0)*.0011,-.42,.42),up=nrm([l,-1,0]),o=[s.x+up[0]*20,s.y+up[1]*20,0];M.z=z;M.fl=0;M.ds=s.fade?cl(1-(s.l-s.t)/.25):s.gh?.35:0;M.gw=0;M.r=M.g=M.b=1;const q=PIN[s.q],b=mad3(o,up,-58*S);M.sp=.4;tone_(q.t);for(const[k0,k1,r,uv,id]of[[-15,57,1.75,q.sh||'sFei',40],[-13,5,2.5,q.lh,41]]){pt(0,mad3(b,up,k0));pt(1,mad3(b,up,k1));RA[0]=RB[0]=RA[1]=RB[1]=r;M.id=id;frames(2,0,0,1);loft(2,6,UVS[uv]);tone_(q.lt)}tone_();canopy_(o,nrm([up[0],up[1]*.9,.34]),1,S,s.a,q,s.q,s.gh?0:P.san||0,s.t);M.ds=0;M.gw=0;M.sp=.1}];

/* ================================ 算盘: a frame of beads. it slaps, it spills, it settles ================================ */
PENS.suan={mk:'suan',a:-13,b:0,r:1,L:67,w:1,fl:0,rad:24,pi:.94,c:29};
/* beads by grade: date wood, ebony, blue glass, ivory, ink jade, old violet. never gold: gold is what they turn when there is money about */
const BDC=[[.50,.21,.13],[.34,.22,.19],[.34,.62,1.04],[1.05,.96,.78],[.22,.22,.28],[.58,.36,.74]];
const bead_=(c,D,r,h=.5)=>{pt(0,mad3(c,D,-r*h));pt(1,mad3(c,D,-r*.12));pt(2,mad3(c,D,r*.12));pt(3,mad3(c,D,r*h));RA[0]=RB[0]=RA[3]=RB[3]=r*.56;RA[1]=RB[1]=RA[2]=RB[2]=r;frames(4,.1,.25,1);loft(4,7,UVS.white)};
ARMS_.suan=(F,rod)=>{const M=GL.M,h=F.J.haR,S=F.sc,W=F.wd,U=UVS,g=F.pin||0,q=PIN[g],fl=F.uf||0;slung_(F);let[N,Z]=broad_(W,F.wn,.82);const fc=F.uy||0;
 // turned toward the blow: a board is seen on its edge
 if(fc>.01){const c=cos(fc*1.5),s=sin(fc*1.5),n=nrm(mad3([0,0,0],N,c,Z,-s));Z=nrm(crs(W,n));if(Z[2]<0)Z=Z.map(v=>-v);N=n}
 // laid flat, its face is to the sky
 if(fl>0){const up=nrm(mad3([0,-1,0],W,W[1]));Z=nrm(mad3([0,0,0],Z,1-fl,up,fl));N=nrm(crs(Z,W));if(N[2]<0&&fl>.5)N=N.map(v=>-v)}
 M.sp=.3;tone_(q.t);rod(h,W,-13,9,2.7,q.sh||'mHemp',40);tone_();M.gw=F.glow;for(let i=0;i<=(q.n||0);i++)rim_(h,W,8.6-i*3.1,10.2-i*3.1,3.5,S,q,43);
 const up_=(1-fl)*max(0,-Z[1]),dk=1-.45*up_,bar=(k,n,a,b,c,id,uv,t)=>{M.id=id;tone_((t||[1,1,1]).map(v=>v*dk));box_(mad3(h,W,k*S,N,n*S),W,N,Z,a*S,b*S,c*S,U[uv])};
 M.sp=max(.04,.7-1.5*up_);M.gw=F.glow+(q.gw||0);
 const start=M.n;
 if(g<2){
   for(const n of[12.4,-12.4])bar(38,n,28.4,1.9,3.1,44,q.m);
   for(const k of[10.6,65.4])bar(k,0,1.9,13,3.1,44,q.m);
 }
 else{
   M.id=44;tone_([dk,dk,dk]);
   cutBlock_(F,'lintel',h,W,N,Z,3.1,U[q.m],U[q.rm]);
   cutBlock_(F,'feet',h,W,N,Z,3.1,U[q.m],U[q.rm]);
 }
 M.gw=F.glow;M.sp=max(.05,1-2*up_);bar(38,4.2,26.4,1,2.3,43,q.rm,q.rt);
 if(g<2){for(const k of[10.6,65.4])for(const n of[12.4,-12.4])bar(k,n,2.9,2.9,3.7,43,q.rm,q.rt)}
 else{
   for(const k of[10.6,65.4])bar(k,0,2.2,13.6,3.7,43,q.rm,q.rt);
   WEN.clearFace(F,start);
 }
 tone_();
 // what is on it is what is in his purse, ones at the far end
 const lit=F.uq||0,out=F.ub||0,B=F.bd,t=F.t||0;let num=F.num??168;const dg=[];for(let i=6;i>=0;i--){dg[i]=num%10;num=Math.floor(num/10)}for(let i=0;i<7;i++){const k=15.4+i*7.55,c=mad3(h,W,k*S),on=i<lit,d=B?B[i]:0,w=min(1,abs(d)*1.25);M.sp=.9;M.gw=F.glow;M.id=41;pt(0,mad3(c,N,-11*S));pt(1,mad3(c,N,11*S));RA[0]=RB[0]=RA[1]=RB[1]=.7*S;frames(2,.1,.2,1);loft(2,4,U.steel);if(6-i<out*7)continue;
  M.id=42;M.sp=1.05;M.gw=F.glow+(q.fg||0)*.6+(on?.19+.05*sin(t*9-i):0);tone_(on?[1.02,.60,.20]:BDC[g]);const a=dg[i]>4,n=dg[i]%5,up=d>0?1:0;bead_(mad3(c,N,lp(a?6.7:9.4,up?9.4:6.7,w)*S),N,3.7*S,.39);for(let j=0;j<4;j++)bead_(mad3(c,N,(1.75-2.9*j-lp(j<n?0:2.6,up?0:2.6,w))*S),N,3.7*S,.39)}
 M.gw=F.glow;tone_();M.sp=.4;WEN.trim(F,'suan',h,W,N);sui_(F,mad3(h,W,-14.4*S),46,q)};
STN.suan={idle:hold(GUARD,{...WIDE,x:-4,y:38.5,cP:8,cY:50,hY:42,nP:2,rh:[-1,-19,13],rd:[.94,.26,.20],lh:[27,2,12]}),run:hold(GUARD,{...LEAN,cP:40,rh:[7,-13,15],rd:[-.975,.13,.10],lh:[15,-10,-8]}),air:grip_({rh:[12,-11,12],rd:[.88,-.44,.14]})};
/* nobody about: he stands and does his sums. every flick sends a bead along its rod */
FRONT.suan=facing(STN.suan.idle,{rh:[-31,-21,12],rd:[.985,.13,.10],lh:[4,-15,22]});
MO.GD_suan={...MO.GD,face:.62,k:MO.GD.k.map((k,i)=>i?{...k,p:pose({...grip_({rh:[27,-25,6],rd:[.10,.99,.03]}),gw:0,lx:20,ly:9,lz:-3,la:90,lt:0,cP:9},k.p)}:k)};MO.GD_suan.k.free=1;MO.GD_suan.id='GD_suan';
{const ONE_={gw:0},TWO_={gw:1,g:-7},AL={px:-13,py:14,pp:52,qx:12,qy:22,qp:34},BK={x:0,y:39,hP:3,cP:8,cY:46,hY:38,nP:0,aa:-112,ar:16,wr:126,wt:0,ax:0,ay:-1,az:12,...ONE_,lx:19,ly:-2,lz:9,px:-14,py:0,pp:6,qx:16,qy:0,qp:0};
/* 拨: a slap with the flat of it, the way one strikes a table */
mv('N1',.38,[[0,{}],[.028,{aa:46,ar:19,wr:26,wt:86,ax:-1,ay:-2,az:8},'i'],[.065,{x:-5,y:40,hY:50,cY:88,cP:-3,hP:-1,nY:26,nP:0,aa:136,ar:20,wr:30,wt:64,ax:-1,ay:2,az:6,...ONE_,lx:16,ly:3,lz:-11,px:-14,qx:12,qy:6,qp:-12},'o'],[.105,{x:7,y:37,hY:16,cY:10,cP:14,hP:5,aa:18,ar:28.2,wr:8,wt:45,ay:0,qx:22,qy:0,qp:0,px:-17,pp:28,lx:-4,ly:3},'q'],[.142,{x:11,cY:-34,aa:-20,ar:28,wr:-14,wt:56,lx:-15,ly:8},'l'],[.20,{x:12,cY:-46,aa:-30,wr:-20},'o'],[.38,{x:4,y:39,cY:-32,cP:8,aa:-34,ar:25,wr:0,px:-14,pp:8}]],{a:.074,b:.16,link:.195,free:.28,mv:[[0,20],[.06,320],[.15,70],[.2,0]],dmg:9,kb:[120,0],heavy:1,band:15,ttl:.17,fn:'clack',stroke:'拨'});
/* 打: and back again, rising */
mv('N2',.40,[[0,{}],[.06,{x:0,y:35,hY:0,cY:-58,cP:22,hP:5,nY:20,aa:-116,ar:20,wr:-32,wt:20,ax:1,ay:-1,az:-1,...ONE_,lx:-3,ly:6,lz:-14,px:-15,qx:16},'o'],[.10,{x:9,y:42,hY:20,cY:6,cP:4,hP:1,aa:-6,ar:28,wr:2,wt:12,qx:21,pp:26},'q'],[.142,{y:47,cY:50,cP:-9,hP:-3,aa:48,ar:28.2,wr:20,wt:6,lx:-11,ly:-5,px:-13,pp:48},'l'],[.205,{cY:58,cP:-11,aa:55,wr:28},'o'],[.40,{y:42,cP:-2,aa:50,wr:20,pp:10}]],{a:.072,b:.158,link:.205,free:.29,mv:[[0,30],[.06,300],[.15,60],[.2,0]],dmg:11,kb:[100,-80],heavy:1,fn:'clack',stroke:'打'});
/* 撒: held out level, and the left hand sends a row of beads across the counter */
mv('N3',.54,[[0,{}],[.10,{x:-6,y:36,hY:46,cY:70,cP:10,hP:5,nY:20,nP:-2,aa:-112,ar:15,wr:121,wt:0,ax:0,ay:0,az:8,...ONE_,lx:7,ly:7,lz:9,la:0,lt:0,px:-17,qx:12,qy:6,qp:-12},'o'],[.145,{x:11,y:32,hY:18,cY:8,cP:24,hP:12,nP:-13,aa:-52,ar:16,wr:56,ax:1,az:9,lx:32,ly:1,lz:7,px:-26,pp:44,qx:27,qy:0,qp:0},'q'],[.21,{x:13,lx:30,ly:16,lz:1,la:50},'o'],[.33,{lx:27,ly:17}],[.54,BK]],{a:.108,b:.185,link:.30,free:.38,mv:[[0,-20],[.10,340],[.16,90],[.21,0]],dmg:6,kb:[110,-40],heavy:1,dry:1,fn:'rake',want:86,R:140,stroke:'撒'});
/* 结: the sum is done. both hands, flat on the counter, and everything on it jumps */
mv('N4',.90,[[0,{}],[.13,{x:-4,y:46,hY:38,cY:46,cP:-13,hP:-6,nP:-4,aa:82,ar:26,wr:38,wt:2,ax:1,ay:5,az:7,...TWO_,px:-12,py:0,pp:20,qx:14,qy:17,qp:-6},'o'],[.205,{x:-6,y:49,cP:-21,aa:90,wr:54,qy:20},'io'],[.258,{x:12,y:22,hY:24,cY:26,hP:30,cP:50,nP:-34,aa:-56,ar:28.4,wr:55,wt:0,ax:0,ay:0,az:7,px:-28,pp:58,qx:25,qy:0,qp:0},'xi'],[.32,{y:20},'o'],[.56,{}],[.90,BK]],{a:.222,b:.292,link:.50,free:.62,mv:[[0,20],[.2,60],[.215,560],[.265,60],[.3,0]],dmg:31,kb:[300,-260],slam:1,heavy:2,arm:1,ttl:.30,face:.62,lay:t=>t>.212&&t<.62?1:0,fn:'settle',stroke:'结'});
/* up: tossed like something in a pan */
mv('NU',.56,[[0,{}],[.085,{x:0,y:27,hY:40,cY:60,cP:34,hP:19,nP:-22,aa:-62,ar:20,wr:44,wt:4,ax:1,ay:-3,az:8,...TWO_,px:-16,pp:26,qx:16},'o'],[.13,{x:8,y:41,cY:28,hY:22,cP:6,hP:4,aa:0,ar:28,wr:20,qx:21},'q'],[.175,{y:53,hY:16,cY:8,cP:-13,hP:-6,nP:-27,aa:48,ar:28.4,wr:30,ay:3,px:-11,py:4,pp:60,qx:13,qy:3,qp:42},'l'],[.26,{y:52,aa:54,wr:36},'o'],[.56,BK]],{a:.098,b:.20,link:.27,free:.38,mv:[[0,30],[.09,240],[.19,60],[.25,0]],dmg:15,kb:[40,-650],launch:1,heavy:1,face:t=>t>.05&&t<.34?.40:0,fn:'toss',stroke:'进'});
/* down: a handful rolled along the floor. nobody stands on beads */
mv('ND',.50,[[0,{}],[.085,{x:-4,y:27,hY:46,cY:66,cP:32,hP:18,nP:-18,aa:-84,ar:19,wr:82,wt:0,ax:-2,ay:-4,az:10,...ONE_,lx:8,ly:-18,lz:8,la:0,px:-18,pp:32,qx:14},'o'],[.13,{x:10,y:23,hY:24,cY:26,cP:42,hP:24,nP:-32,aa:-50,ar:27,wr:46,ax:0,lx:30,ly:-19,lz:7,px:-31,pp:58,qx:27},'q'],[.20,{x:12,lx:33,ly:-9},'o'],[.50,BK]],{a:.095,b:.175,link:.27,free:.35,mv:[[0,20],[.09,340],[.16,100],[.2,0]],dmg:7,kb:[90,-200],low:1,trip:1,dry:1,R:128,fn:'marbles',stroke:'散'});
/* out of the roll, onto it: nose in hand, both feet on the frame, as every child has done */
const SURF={x:2,y:25,hY:66,cY:74,hP:16,cP:58,nY:34,nP:-52,aa:-62,ar:27,wr:-120,wt:0,ax:-2,ay:-2,az:5,...ONE_,lx:-14,ly:17,lz:-10,la:150,lt:0,px:-13,py:9,pp:0,pz:4,qx:17,qy:9,qp:0,qz:0},
 /* it goes under him and comes back under him, never past his face */
 HOP={x:0,y:49,hY:56,cY:66,hP:14,cP:32,nP:-20,nY:24,aa:-26,ar:26,wr:-72,wt:0,ax:1,ay:-1,az:7,...ONE_,lx:7,ly:16,lz:-12,la:120,lt:0,px:-9,py:21,pp:30,qx:13,qy:25,qp:10},
 OFF={x:-5,y:45,hY:46,cY:44,hP:2,cP:7,nP:-6,aa:-10,ar:28.4,wr:-84,wt:0,ax:5,ay:2,az:9,lx:-13,ly:9,lz:-10,la:90,px:-13,py:4,pp:34,pz:6,qx:16,qy:0,qp:-16,qz:-4};
mv('NR',.66,[[0,{}],[.036,HOP,'o'],[.078,{...SURF,y:24},'q'],[.31,{y:26,lx:-16,ly:20},'l'],[.375,OFF,'o'],[.455,{x:-3,y:39,cP:12,aa:-20,ar:25,wr:18,ax:2,ay:-2,lx:6,ly:2,py:0,pp:12,qp:0},'o'],[.66,{...BK,pz:8,qz:-6}]],{a:.06,b:.32,link:.40,free:.48,mv:[[0,420],[.04,980],[.24,720],[.32,200],[.38,0]],dmg:9,multi:[.06,.19],kb:[130,-170],pierce:1,low:1,trip:1,dry:1,lay:t=>t>.02&&t<.335?1:0,face:t=>t>.32&&t<.46?.5:0,fn:'surf',stroke:'滑'});
/* in the air: a slap, a handful, and the counter comes down on them */
mv('NA1',.36,[[0,{}],[.028,{aa:46,ar:19,wr:26,wt:86,ax:-1,ay:-2,az:8},'i'],[.065,{y:48,cY:78,hY:46,cP:-6,hP:-2,aa:130,ar:20,wr:34,wt:52,ax:-1,ay:3,az:7,...ONE_,lx:15,ly:6,lz:-11,...AL},'o'],[.115,{x:6,cY:2,hY:14,cP:22,hP:9,aa:2,ar:28.4,wr:-2,wt:30,lx:-7,ly:6,py:18,qy:26},'q'],[.16,{cY:-32,aa:-54,wr:-24,wt:26},'o'],[.36,{x:0,cP:10,cY:-10,aa:-70,ar:22,wr:20}]],{a:.08,b:.165,link:.195,free:.26,air:1,mv:[[0,60],[.08,220],[.17,60]],dmg:12,kb:[110,-140],heavy:1,fn:'clack',stroke:'拨'});
mv('NA2',.44,[[0,{}],[.075,{y:49,cY:64,hY:44,cP:14,hP:4,aa:-30,ar:16,wr:4,wt:0,ax:0,ay:3,az:11,...ONE_,lx:10,ly:8,lz:8,la:-20,lt:0,...AL},'o'],[.12,{x:6,cY:16,hY:18,cP:30,hP:12,nP:-8,aa:-26,ar:26,wr:0,lx:29,ly:-12,lz:6,px:-17,py:19,pp:62,qy:26},'q'],[.19,{lx:32,ly:-4},'o'],[.44,{cP:12,lx:14,ly:2,aa:-40,ar:19,wr:40,...AL}]],{a:.085,b:.165,link:.22,free:.29,air:1,mv:[[0,60],[.08,160],[.17,60]],dmg:7,kb:[80,-160],heavy:1,dry:1,R:130,fn:'spill',stroke:'撒'});
mv('NA3',.60,[[0,{}],[.10,{y:53,hP:-9,cP:-18,cY:44,hY:32,aa:86,ar:26,wr:52,wt:2,ax:1,ay:5,az:7,...TWO_,px:-12,py:20,pp:58,qx:12,qy:30,qp:42},'o'],[.155,{y:47,x:7,hP:26,cP:46,cY:22,hY:20,nP:-20,aa:-56,ar:28.4,wr:52,ax:0,ay:0,az:7,px:-15,py:28,pp:66,qx:15,qy:31},'xi'],[.23,{aa:-60,wr:58},'o'],[.60,{hP:4,cP:12,aa:-60,ar:18,wr:70,...AL}]],{a:.122,b:.195,link:.29,free:.34,air:1,mv:[[0,50],[.1,130],[.2,40]],dmg:24,kb:[90,830],spike:1,heavy:2,big:1,face:t=>t<.13?.62:0,lay:t=>t>.118&&t<.42?1:0,fn:'clack',ttl:.24,stroke:'扣'});
/* held: he reckons, faster and faster, and every rod he has finished with is ready to go */
mv('NH',2,[[0,{}],[.10,{x:-4,y:35,hY:48,cY:72,cP:14,hP:7,nY:26,nP:16,aa:-128,ar:19,wr:133,wt:0,ax:-3,ay:-4,az:12,...ONE_,lx:8,ly:-11,lz:20,la:-40,lt:0,px:-16,qx:15},'o'],[2,{}]],{hold:1,face:.34});
MO.NH.wob=(T_,t)=>{const k=cl((t-.08)/.1),g=t*(6+min(1,t/.7)*7),u=g%2<1?g%1:1-g%1;T_[PX.lx]+=(u*24-9)*k;T_[PX.ly]+=abs(sin(g*PI*2))*3.6*k;T_[PX.nY]+=(u-.5)*-10*k;T_[PX.wr]+=sin(g*PI*2)*1.5*k;T_[PX.y]+=sin(t*30)*.3*k};
/* let go: a full swing from behind the ear, and the whole account flies off the frame */
mv('NC',.82,[[0,{}],[.03,{x:-5,y:34,hY:56,cY:86,cP:6,hP:4,aa:46,ar:19,wr:26,wt:86,ax:-2,ay:-4,az:8,...ONE_},'i'],[.082,{x:-10,y:35,hY:62,cY:104,cP:1,hP:3,nY:16,nP:0,aa:142,ar:22,wr:30,wt:66,ax:-2,ay:0,az:6,...TWO_,px:-18,qx:10,qy:8,qp:-18},'o'],[.128,{x:9,y:33,hY:24,cY:24,cP:18,hP:10,nP:-9,aa:20,ar:28.2,wr:6,wt:48,ay:-1,px:-27,pp:46,qx:27,qy:0,qp:0},'q'],[.168,{x:14,cY:-28,cP:12,aa:-52,ar:26,wr:-24,wt:98,...ONE_,lx:-14,ly:4,lz:-8},'l'],[.248,{x:15,y:35,cY:-56,cP:6,hY:8,aa:-104,ar:22,wr:-40,wt:124,lx:-18,ly:6},'o'],[.47,{}],[.82,BK]],{a:.098,b:.186,link:.45,free:.54,mv:[[0,0],[.08,560],[.175,140],[.235,0]],dmg:24,kb:[420,-260],heavy:2,arm:1,ttl:.26,band:18,fn:'account',stroke:'清'});
/* down out of the air, riding it. he does not stop at once */
mv('NP',9,[[0,{}],[.045,{...HOP,hP:2,cP:20},'o'],[.10,{...SURF,y:27,nP:-30},'q']],{a:.05,b:9,dmg:28,kb:[180,-380],plunge:1,heavy:2,sx:4,lay:1,dry:1,stroke:'压'});
mv('NE',.64,[[0,{...SURF,y:22,cP:62}],[.10,{y:20},'o'],[.235,{y:25},'l'],[.31,OFF,'o'],[.40,{x:-3,y:39,cP:12,aa:-20,ar:25,wr:18,ax:2,ay:-2,lx:6,ly:2,py:0,pp:12,qp:0},'o'],[.64,{...BK,pz:8,qz:-6}]],{link:.30,free:.40,lay:t=>t<.26?1:0,face:t=>t>.24&&t<.40?.5:0,mv:[[0,330],[.2,120],[.3,0]]});
/* 清盘: hauled up over his head by both ends, and slapped empty */
mv('NS',1.0,[[0,{}],[.13,{x:-1,y:33,hY:50,cY:70,cP:16,hP:8,nP:-6,aa:-104,ar:15,wr:104,wt:0,ax:-9,ay:0,az:12,...ONE_,lx:24,ly:-11,lz:10,la:90,lt:0,px:-15,qx:15},'o'],[.185,{x:0,y:53,hY:60,cY:78,cP:-8,hP:-4,nP:-22,aa:86,ar:28.4,wr:-74,ax:-7,ay:8,az:5,lx:12,ly:31,lz:-1,px:-10,py:3,pp:58,qx:11,qy:3,qp:52},'q'],[.30,{y:55},'o'],[.64,{y:50,cP:-3,py:0,pp:24,qy:0,qp:14}],[.735,{y:30,hY:50,cY:66,cP:24,hP:12,nP:-10,aa:-96,ar:14,wr:98,ax:-8,ay:0,az:13,lx:24,ly:-11,lz:12,px:-19,pp:18,qx:18,qp:0},'q'],[.80,{y:29},'o'],[1.0,BK]],{a:.155,b:.22,link:.46,free:.52,mv:[[0,0]],dmg:15,kb:[120,-240],heavy:2,arm:1,big:1,dry:1,lay:t=>t>.145&&t<.675?1:0,fn:'empty',stroke:'清'});
MO.NS.wob=(T_,t)=>{const k=cl((t-.2)/.06)*cl((.66-t)/.06);T_[PX.wr]+=sin(t*46)*1.6*k;T_[PX.y]+=sin(t*46+1)*.5*k}}
/* a bead on its own: thrown, bounced, spent */
const bead1=(x,y,vx,vy,o={})=>shots.push({k:'zhuz',own:1,x,y,vx,vy,g:1050,r:14,t:0,l:.9,d:3.6,b:0,q:P.F.pin||0,f:sgn(vx)||1,...o});
OWN.zhuz=(s,h)=>{const y=floorY(s.x,s.y);if(y!==null&&s.vy>0&&s.y>y-5){s.y=y-5;if(s.b++>1)s.l=min(s.l,s.t+(s.roll?.6:.16));s.vy*=s.roll?-.16:-.50;s.vx*=s.roll?.95:.72;if(s.b<4)SND.play('tap',.16,rnd(1.5,2.1),pan(s.x))}if(!s.dn&&touchOwn(s,s.x,s.y,s.r,{kb:s.roll?[50,-190]:[70,-40],trip:s.roll,dmg:s.d,heavy:0},{zu:1,pc:.3})){s.dn=1;s.vx*=-.3;s.vy=-rnd(200,340);s.l=min(s.l,s.t+.36);SND.play('tap',.3,rnd(1.2,1.6),pan(s.x))}};
SOLID.zhuz=[.12,(s,z)=>{const M=GL.M,u=cl((s.l-s.t)/.14),a=s.t*(s.roll?s.vx*.12:26);M.z=z;M.fl=M.ds=0;M.id=60;M.sp=1.6;M.gw=P.qt!==undefined&&T-P.qt<3?.5:(PIN[s.q].fg||0)*.6;tone_(M.gw>.4?[1,.72,.26]:BDC[s.q]);bead_([s.x,s.y,0],[cos(a),sin(a),.5],5*u+.2);tone_();M.gw=0;M.sp=.1}];
OPT.zhuz=s=>{const v=Math.hypot(s.vx,s.vy);if(v>240)GL.putr(FXS.line,s.x-s.vx/v*18,s.y-s.vy/v*18,Math.atan2(s.vy,s.vx),cl(v/900,.2,.8),.9,.55,C_INK)};
/* the whole account at once: out in a ring, a moment to look at it, and home */
OWN.pan9=(s,h)=>{// home already, and the frame still over his head: they go round him till it comes down
 if(!s.gh&&s.t>.578&&P.act&&P.act.A===MO.NS&&P.act.t<.70){s.t=.578;s.a+=h*9*s.f}if(!s.gh){s.x=lp(s.x,P.x,min(1,h*14));s.y=lp(s.y,P.y-58,min(1,h*14))}const a=.27,b=.09,c=.25,t=s.t,u=t<a?1-pow_(1-t/a,2.3):t<a+b?1:1-pow_(cl((t-a-b)/c),1.7),back=t>a+b;s.R=214*s.km*u;s.a+=h*(2.6-1.5*u)*s.f;if(back&&!s.bk){s.bk=1;for(const g of s.G)g.hm=null;SND.play('wl',.6,1.3,pan(s.x))}
 for(let i=0;i<s.B.length;i++){const f=s.a+i*TAU/s.B.length,q=s.B[i];q[0]=s.x+cos(f)*s.R;q[1]=s.y+sin(f)*s.R*.27;q[2]=sin(f)*s.R*.4;if(s.R>26){const g=s.G[i%3];g.x=q[0];g.y=q[1];g.vx=(q[0]-s.x)*(back?-1:1)||1;touchOwn(g,q[0],q[1],17,{heavy:1,kb:back?[110,-120]:[190,-150],dmg:s.d},{zu:2,pc:.2})}}
 if(t>a+b+c&&!s.end){s.end=1;s.t=99;if(s.gh)return;P.F.ub=0;const x=P.x+P.f*30,y=P.y-42;FX.ring(x,y,170,20,.26);FX.add({s:'star',x,y,k0:.3,k1:.8,l:.12,c:HX('#ffe2a8'),hold:.3,z:2});around(x,y,92,(e,p)=>pj(s,e,p,{heavy:2,kb:[260,-300],dmg:s.d*1.7},{pc:.4}));SND.play('wood',1,.8,pan(x),.2);SND.play('stamp',.7,1.3,pan(x));SND.play('coin',.5,.8,pan(x));P.F.bd&&P.F.bd.fill(1);shove(0,1,1)}};
SOLID.pan9=[1.5,(s,z)=>{const M=GL.M;if(!(s.R>8))return;M.z=z;M.fl=0;M.ds=s.gh?.35:0;M.sp=1.6;M.id=60;M.gw=(PIN[s.q].fg||0)*.6;tone_(BDC[s.q]);for(let i=0;i<s.B.length;i++){const q=s.B[i],a=s.t*24+i;bead_(q,[cos(a),sin(a),.6],5.6)}M.ds=0;M.gw=0;tone_();M.sp=.1}];
OPT.pan9=s=>{const k=s.bk?-1:1;for(const q of s.B){const dx=q[0]-s.x,dy=q[1]+q[2]*.24-s.y,m=Math.hypot(dx,dy)||1;GL.putr(FXS.line,q[0]-dx/m*20*k,q[1]+q[2]*.24-dy/m*20*k,Math.atan2(dy,dx),.75,1,.6*min(1,s.R/60),C_INK)}};
function spread9(x,y,f,k=1,gh=0){shots.push({k:'pan9',own:1,x,y,vx:0,vy:0,r:30,t:0,l:4,d:11,km:k,f,gh,sp:1,a:rnd(0,1),R:0,q:P.F.pin||0,B:Array.from({length:21},()=>[x,y,0]),G:[0,1,2].map(()=>({k:'pan9',own:1,f,km:k,sp:1,t:0,x,y,vx:f}))});FX.ring(x,y,190*k,20,.30);for(let i=0;i<12;i++){const q=i/12*TAU;FX.add({s:'line',x:x+cos(q)*24,y:y+sin(q)*10,vx:cos(q)*640,vy:sin(q)*220,r:q,k0:.9,k1:.2,dr:4,l:.22,c:C_INK,a:.8,z:i&1})}SND.play('wood',1,1.1,pan(x),.2);SND.play('clash',.4,1.6,pan(x));for(let i=0;i<5;i++)later(i*.028,()=>SND.play('tap',.4,1.3+i*.12,pan(x)))}
const SUANFX={
 clack(a,A,x,y,f){P.F.bz=1;SND.play('tap',.35,1.3,pan(x));SND.play('tap',.25,1.7,pan(x))},
 rake(a,A,x,y,f){const J=P.F.J,F=P.F;F.ub=.6;F.ur=.42;const v=[[620,-250],[800,-190],[930,-90],[700,-20]];v.forEach(([vx,vy],i)=>later(i*.018,()=>bead1(x+f*(30+i*13),J.haR[1]-4,f*vx*rnd(.92,1.08),vy+rnd(-40,40))));SND.play('wood',.6,1.4,pan(x));for(let i=0;i<4;i++)later(i*.03,()=>SND.play('tap',.42,1.2+i*.16,pan(x)))},
 spill(a,A,x,y,f){const J=P.F.J;P.F.ub=.5;P.F.ur=.4;[[430,180],[620,120],[760,20]].forEach(([vx,vy],i)=>later(i*.018,()=>bead1(x+f*(30+i*12),J.haR[1],f*vx,vy+rnd(-30,30))));for(let i=0;i<3;i++)later(i*.03,()=>SND.play('tap',.4,1.3+i*.16,pan(x)))},
 marbles(a,A,x,y,f){P.F.ub=.5;P.F.ur=.42;[[430,-60],[560,-90],[690,-40]].forEach(([vx,vy],i)=>later(i*.022,()=>bead1(x+f*(34+i*13),P.y-10,f*vx,vy,{roll:1,l:1.3,d:4})));SND.play('roll',.5,1.5,pan(x));for(let i=0;i<4;i++)later(i*.05,()=>SND.play('tap',.34,1.5-i*.1,pan(x)))},
 toss(a,A,x,y,f){P.F.ub=.3;P.F.ur=.35;for(let i=0;i<2;i++)bead1(x+f*(40+i*16),P.y-60,f*(150+i*110),-560-i*50,{l:1,g:1250});SND.play('tap',.4,1.6,pan(x))},
 settle(a,A,x,y,f){later(.05,()=>{const X=x+f*50;for(let i=0;i<9;i++)FX.add({s:'coin',x:X+rnd(-60,70),y:P.y-4,vx:rnd(-160,200),vy:-rnd(220,560),g:1300,k0:rnd(.16,.24),k1:.14,r:rnd(0,6),vr:rnd(-14,14),l:rnd(.4,.65),c:HX(i%3?'#d8a04a':'#6a3a22'),z:i&1});SND.play('wood',1,.72,pan(X),.2);SND.play('tap',.6,1,pan(X));P.F.bz=1})},
 account(a,A,x,y,f){const n=3+Math.round(6*cl(a.chg??0)),F=P.F;F.ub=1;F.ur=.62;for(let i=0;i<n;i++){const q=lp(-.42,.24,n>1?i/(n-1):.5),v=rnd(760,1060);later(i%3*.012,()=>bead1(x+f*rnd(46,74),y-56+rnd(-12,12),f*cos(q)*v,sin(q)*v-90))}SND.play('wood',1,.95,pan(x),.2);SND.play('clash',.4,1.5,pan(x));for(let i=0;i<6;i++)later(i*.022,()=>SND.play('tap',.42,1.1+i*.11,pan(x)))},
 surf(a,A){a.wl=1;SND.play('roll',.7,1.35,pan(P.x));SND.play('wood',.5,1.2,pan(P.x))},
 empty(a,A,x,y,f){P.F.ub=1;P.F.ur=9;spread9(x,P.y-58,f)}};
for(const n of['N1','N2','N3','N4','NU','ND','NR','NA1','NA2','NA3','NH','NC','NP','NE','NS']){const A=MO[n];A.id=n;if(typeof A.fn==='string')A.fn=SUANFX[A.fn]}
KIT.suan={c:['N1','N2','N3','N4'],UP:'NU',DN:'ND',RL:'NR',A1:'NA1',A2:'NA2',A3:'NA3',CH:'NH',CR:'NC',PL:'NP',PE:'NE',in:'N3',sp:'NS'};CHAIN.suan=KIT.suan.c;AIRART.delete('suan');ARTS.suan=()=>{begin('NS',{sp:1})};
W3.suan={
 rich:()=>P.qt!==undefined&&T-P.qt<3?3-(T-P.qt):0,
 sure(e,A,o){return this.rich()&&(!o.pj||o.zu===1)?1.8+(shen('suan')?min(.9,run.coin/300):0):0},
 /* a sound blow shakes a copper out of them. two from a small one, eight from a great one, and never two at once. the stake in the yard pays without end, but no faster than a great one does in a real fight */
 hit(e,A,o,x,y,cr){if(o.pj&&o.zu!==1)return;const big=e.B.big,F_=A.id==='N4'||A.id==='NC'||A.id==='NA3'||A.id==='NP';if((e.qn||0)<(run.dojo?99:big?8:2)&&T-(e.qa??-9)>(run.dojo?7.5:big?6:2.4)&&(F_||cr&&Math.random()<.3)){e.qn=(e.qn||0)+1;e.qa=T;coins(x,y-10,1);SND.play('coin',.45,1.4,pan(x))}if(cr)for(let i=0;i<4;i++)FX.add({s:'coin',x,y,vx:P.f*rnd(20,300),vy:-rnd(120,380),g:1200,k0:.15,k1:.1,r:rnd(0,6),vr:rnd(-14,14),l:rnd(.3,.5),c:HX('#ffd76a'),z:2})},
 step(h){const F=P.F,a=P.act,A=a&&a.A,J=F.J,W=F.wd,B=F.bd||(F.bd=new Float32Array(7)),V=F.bv||(F.bv=new Float32Array(7)),p=F.bp||(F.bp=[J.haR[0],J.haR[1],W[0],W[1]]),q=[J.haR[0],J.haR[1],W[0],W[1]],m=Math.hypot(W[0],W[1])||1,nx=-W[1]/m,ny=W[0]/m,sg=nx*F.wn[0]+ny*F.wn[1]<0?-1:1;let hit_=0;
  // every rod is carried through the air on its own line; the beads would rather stay behind
  for(let i=0;i<7;i++){const k=15.4+i*7.55,vx=(q[0]-p[0]+(q[2]-p[2])*k)/h,vy=(q[1]-p[1]+(q[3]-p[3])*k)/h,v=(vx*nx+vy*ny)*sg,g=abs(v)<130?0:cl(-v*.0034,-1,1);V[i]+=((g-B[i])*760-V[i]*17)*h;B[i]+=V[i]*h;if(abs(B[i])>1){if(abs(V[i])>9)hit_++;B[i]=sgn(B[i]);V[i]*=-.35}}F.bp=q;if((F.bc=(F.bc||0)-h)<0&&hit_>2){F.bc=.07;SND.play('tap',.10,rnd(1.4,2),pan(P.x))}
  if(a&&a.g==='CH');else{const r=this.rich();F.uq=r>0?Math.ceil(r/3*7):0}const home=shots.some(s=>s.k==='pan9'&&!s.gh);if(home)F.ub=1;else{F.ur=(F.ur||0)-h;if(F.ub>0&&F.ur<=0){F.ub=max(0,F.ub-h*4.5)}if(F.ur>5)F.ur=0}
  const v_=q=>A?typeof q==='function'?q(a.t):q||0:0;F.uy=lp(F.uy||0,A?v_(A.face):P.fr*.36,min(1,h*22));F.uf=lp(F.uf||0,v_(A&&A.lay),min(1,h*26));F.num=run.coin||0;if(a&&a.wl&&P.gr&&a.t<.32&&Math.random()<h*80)FX.add({s:Math.random()<.35?'dot':'line',x:P.x-P.f*rnd(10,34),y:P.y-3,vx:-P.f*rnd(120,460),vy:-rnd(20,200),g:900,k0:rnd(.2,.5),k1:.05,l:rnd(.14,.3),vel:1,c:Math.random()<.4?HX('#ffcf7a'):C_INK,z:1})},
 hold(h){const a=P.act,c=cl(P.chg/.62),n=Math.floor(c*7);if(a.t<.08)return 0;P.F.uq=n;if(n!==a.qn){a.qn=n;if(n){SND.play('tap',.5,1+n*.12,pan(P.x));SND.play('wood',.16,1.6+n*.06,pan(P.x));const t=P.F.J.haR,W=P.F.wd,k=15.4+(n-1)*7.55;FX.add({s:'star',x:t[0]+W[0]*k,y:t[1]+W[1]*k+t[2]*.24,k0:.12,k1:.36,l:.12,c:HX('#ffe2a0'),z:2})}if(n===7)SND.play('coin',.5,1.2,pan(P.x))}return c},
 /* standing about: a run of quick flicks, a pause to look up, and on */
 rest(T_,k,h){const F=P.F,V=F.bv;if(!V)return;if((F.rw=(F.rw??.8)-h)<0){if((F.rn=(F.rn??5)-1)<0){F.rn=3+Math.random()*6|0;F.rw=rnd(1.2,2.6)}else{F.rw=rnd(.13,.25);F.rj=2+Math.floor(Math.random()*5);F.rk=Math.random()<.5?-1:1;V[F.rj]+=F.rk*34;SND.play('tap',.07*k,rnd(1.5,2),pan(P.x))}}const j=F.rj??4;F.rx=lp(F.rx??j,j,1-Math.exp(-h*20));F.rk=(F.rk||0)*Math.exp(-h*9);T_[PX.lx]+=(F.rx*7.55-20)*k;T_[PX.ly]+=(F.rk*2.6)*k;T_[PX.nP]+=(F.rn>0?6:0)*k*.5},
 echo(x,y,f,k){later(.16,()=>spread9(x,y-58,f,k,1))}};
