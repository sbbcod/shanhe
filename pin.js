'use strict';
/* ---- 品: the grade of a weapon. what it is made of, the tassel that says so from across the road, how it lies there to be found,
   what may be cut into it, and the slip of paper that tells him all of it before he takes it ----
   凡 plain | 良 one line | 珍 two | 绝 three | 神 three and a rule of its own | 逸 one, and a strong rule that costs him something.
   red belongs to danger in this game: what cannot be blocked, a finished 正. so the best is gold, never red */
const QG=['#cfc4ae','#7fe0a8','#7fc0ff','#ffd05a','#fffbe8','#c48ae0'],PIN=[
 {t:[.68,.64,.60],cu:'sDou',ct:[.92,.80,.70],n:0,m:'mWood',rm:'sDou',rt:[.8,.7,.62],lh:'mHemp',fan:[.80,.77,.70]},
 {sh:'sQ1',t:[1,1,1],cu:'gold',ct:[1.02,.66,.46],n:1,s:{l:16,c:[.20,.62,.38]},m:'mQ1',rm:'gold',rt:[1,.66,.46],lh:'ink',fan:[1,1,1]},
 {sh:'sQ2',t:[1,1,1],cu:'steel',ct:[1.04,1.06,1.12],n:2,s:{l:24,c:[.20,.44,.90],bd:[.50,.95,.78]},m:'mQ2',rm:'steel',rt:[1,1.03,1.1],lh:'ink',lt:[1.2,1.5,2.4],fan:[.66,.80,1.02]},
 {sh:'sQ3',t:[1,1,1],cu:'gold',ct:[1.05,1,.94],n:3,s:{l:23,c:[1.02,.74,.18],db:1},m:'mQ3',rm:'gold',rt:[1,1,1],lh:'mSilk',fan:[1,.95,.84]},
 {sh:'sQ4',t:[1,1,1],cu:'gold',ct:[1.08,1.04,1],n:3,gw:.075,s:{l:35,c:[1,1,1],rb:1},m:'mQ4',rm:'gold',rt:[1.05,1.03,1],lh:'white',lg:.35,fan:[.96,1.06,1.02],fg:.08},
 {sh:'sQ5',t:[1,1,1],cu:'sQ5',ct:[.96,.9,1],n:0,wr:1,s:{l:23,c:[.46,.32,.52],fr:1},m:'mQ5',rm:'sQ5',rt:[1,.93,1],lh:'mHemp',lt:[.62,.44,.66],fan:[.68,.58,.60]}];
const tone_=c=>{const M=GL.M;M.r=c?c[0]:1;M.g=c?c[1]:1;M.b=c?c[2]:1};
/* Inlay on the last row of the figure atlas. U winds around the rod, V follows
   its length. Keep broad bays of dark and light between the fine gold wires. */
function pinPattern(c,H_){
 const {cell,grad}=H_,black='#11101a',bone='#fff3ca',gold='#edb952';
 const wash=(x,y,...colors)=>grad(0,0,x,y,colors.map((v,i)=>[i/(colors.length-1),v]));
 const rect=(f,x,y,w,h)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
 function path(points,f,s,b=1){
  c.beginPath();c.moveTo(points[0],points[1]);
  for(let i=2;i<points.length;){
   const a=points[i++];
   if(Array.isArray(a))c.bezierCurveTo(...a);else c.lineTo(a,points[i++]);
  }
  if(f){c.closePath();c.fillStyle=f;c.fill()}
  if(s){c.strokeStyle=s;c.lineWidth=b;c.stroke()}
 }
 const line=(s,b,...p)=>path(p,null,s,b);
 function dot(x,y,r,f){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=f;c.fill()}
 function at(x,y,a,d,fn){c.save();c.translate(x,y);c.scale(a,d);fn();c.restore()}
 function band(y,h,f){
  rect(black,0,y-1.5,76,h+3);rect(f,0,y,76,h);rect(bone,0,y,76,1);
 }
 function border(f){
  c.strokeStyle=black;c.lineWidth=7;c.strokeRect(5,5,66,118);
  c.strokeStyle=f;c.lineWidth=3;c.strokeRect(5,5,66,118);
  c.lineWidth=1;c.strokeRect(9,9,58,110);
 }
 const copper=wash(70,9,'#884c28','#fcc989','#cc8843','#ffe3a4','#875233');
 const wire=wash(60,28,'#d58e26','#fff5ac','#bc7426','#ffcf54','#f6edb3');
 const nacre=wash(42,9,'#f6d4ef','#69d3db','#eeffe1','#72dfb8','#cca7ec');
 const violet=wash(31,7,'#9982ca','#faf5fd','#b69fe1','#9289bf');
 // A squared return cut into copper, then blackened in the grooves.
 function key(x,y,z){
  at(x,y,z,z,()=>{
   line('#301912',6,0,17,0,0,18,0,18,13,7,13,7,6,12,6);
   line(copper,3.5,0,17,0,0,18,0,18,13,7,13,7,6,12,6);
   line('#ffe4a6',1,0,-1,18,-1);
  });
 }
 // The wide end of the cloud curls back into the pearl. Its tail thins to a hair.
 function cloud(x,y,a,b){
  at(x,y,a,b,()=>{
   path([-23,19,[-3,15,-19,2,-5,-3],[-7,-17,12,-19,14,-8],[33,-5,22,15,9,9],[-1,6,-4,15,-23,19]],'#459d90',black,2.8);
   path([-23,19,[-8,11,-15,1,-3,-3],[-3,-16,15,-14,11,-4],[8,-9,2,-6,4,-1],[6,5,17,2,14,-6],[28,-4,23,12,12,8],[2,2,-5,15,-23,19]],nacre);
   line('#eaffde',1.6,-17,15,[-7,11,-12,4,-4,0]);
   dot(7,-2,2.7,'#132236');
  });
 }
 // The scallops overlap like armour. Black roots separate the lit crests.
 function scale(x,y,z){
  at(x,y,z,z,()=>{
   path([-12,0,[-11,9,-6,13,0,16],[6,13,11,9,12,0],12,-6,-12,-6],'#162943');
   line('#090e1f',6,-12,0,[-11,9,-6,13,0,16],[6,13,11,9,12,0]);
   line(wire,3.8,-12,0,[-11,9,-6,13,0,16],[6,13,11,9,12,0]);
   path([-6,4,-1,9,0,6,5,4,0,12],gold);
  });
 }
 // A mineral-blue fold in the white ground. One long unpainted stroke is the river.
 function peaks(y,z){
  at(0,y,z,z,()=>{
   path([-2,21,8,9,19,17,32,-2,42,8,49,2,55,20,55,28,-2,28],'#86bdb0');
   path([-2,20,8,16,12,10,16,12,20,4,23,7,28,20,33,13,36,14,41,9,47,15,55,13,55,39,-2,39],'#296f74','#173748',1.8);
   path([0,23,10,17,12,12,16,16,20,5,17,22,13,18,8,24],'#70d1ae');
   path([1,26,15,24,20,20,24,23,29,19,39,22,44,15,48,16,55,23,55,41,-2,41],'#143344');
   path([-3,38,[4,30,38,32,28,26],[23,23,23,21,44,19],[10,26,55,24,28,36],22,43,-3,43],'#fff9d9');
   line('#eab750',1.7,1,22,8,16,12,10,16,12,20,4,23,7,28,20,33,13,36,14,41,9);
   line(gold,1.1,36,25,[42,30,26,36,21,43]);
  });
 }
 // Broken lacquer, joined with silver under the bindings.
 function fault(x,y,a,b){
  at(x,y,a,b,()=>{
   const p=[-19,-4,-5,4,0,15,-7,28,9,37,7,44,24,62];
   line(black,7,...p);line(violet,3.8,...p);
   line('#f6f1e2',1.8,0,15,9,11,20,14,23,6,47,2);
   line('#d1a0c2',1.4,-7,28,-25,31,-26,42,-49,58);
   path([-5,4,-.5,5,0,15],bone);
   path([-7,28,-1,23,0,30,9,37],'#927baf');
   line(violet,2,7,44,-3,53,-9,50,-21,62);
  });
 }
 function seal(y,slope){
  c.save();c.translate(0,y);c.rotate(slope);
  rect(black,-15,-2,117,23);rect('#beaad1',-15,0,117,18);
  rect('#faefd7',-15,2,117,13);rect('#40253e',-15,16,117,1);
  for(let i=-10;i<90;i+=27){
   line('#301c3e',2.4,i,11,i+8,11,i+8,4,i+19,4,i+19,11,i+16,11,i+16,8);
   path([i,3,i+6,3,i+2,8],'#642f68');
  }
  c.restore();
 }
 const wood=()=>wash(51,0,'#553523','#a66939','#ce9150','#83522d','#553523');
 const jade=()=>wash(51,0,'#101425','#244054','#142434','#3d5364','#101425');
 const dusk=()=>wash(51,0,'#100e1a','#332641','#67446a','#291d34','#100e1a');
 function paint(g,w,h,shaft){
  c.lineJoin='round';c.lineCap='round';
  if(g===1){
   rect(wood(),0,0,w,h);
   for(let i=1;i<w;i+=5)line('#46281566',1.4,i,0,[i+5,31,i-5,72,i+1,h]);
   if(shaft){
    for(const y of [21,101,181]){
     band(y,5,copper);band(y+30,4,copper);
     for(let j=0;j<2;j++)key(5+j*23.5,y+10,1);
    }
   }else{
    for(const y of [20,54,88]){
     rect('#49301f',7,y-4,64,27);
     key(14,y,1.12);key(42,y,1.12);line(copper,2,9,y+23,67,y+23);
    }
    border(copper);
   }
  }else if(g===2){
   rect(jade(),0,0,w,h);
   if(shaft){
    for(let i=0;i<6;i++){
     const y=22+42*i,a=i%2?1:-1;
     for(let k=0;k<2;k++)cloud(14+23.5*k,y,a*.52,1);
     line('#d4e7fc',1.6,-1,y+23,52,y+23);
    }
   }else{
    path([38,13,64,42,55,54,66,83,38,114,10,83,21,54,12,42],'#122237',nacre,3);
    cloud(39,40,1.08,1.22);cloud(37,87,-1.08,-1.22);
    path([38,50,47,64,38,78,29,64],nacre,black,3);
    path([38,52,38,64,31,64],bone);
    for(const x of [14,62])dot(x,64,3,nacre);
    border(nacre);
   }
  }else if(g===3){
   rect('#121b2e',0,0,w,h);
   if(shaft){
    for(let j=13;j>=0;j--)for(let i=-1;i<3;i++)scale(2+23.5*i+(j%2)*11.75,19*j,.98);
    for(const y of [30,114,198]){band(y,8,wire);band(y+12,2,gold)}
   }else{
    for(let j=5;j>=0;j--)for(let i=0;i<4;i++)scale(24*i+j%2*12,18*j+10,1);
    path([8,37,31,48,38,41,45,48,68,37,63,85,38,106,13,85],black,wire,3);
    for(const s of [-1,1])at(38,0,s,1,()=>{
     path([1,52,20,36,15,28,9,31,8,21,25,22,31,40,22,57,12,57,6,75],wire,black,2.6);
     line('#fff3bd',1.5,1,52,22,36,16,28);
     line(black,2.7,7,52,23,42,26,31,19,29);
     dot(17,66,9,wire);dot(17,66,5.5,'#0a1728');dot(15,64,2.5,'#73e3cc');
     path([25,75,20,92,13,83],bone);
     line(wire,3.6,3,78,9,77,12,86,5,90);
    });
    path([38,28,43,38,38,50,33,38],gold,black,2);border(wire);
   }
  }else if(g===4){
   rect(wash(w,0,'#bedbca','#fffdea','#fff5d0','#f8ffed','#bedbca'),0,0,w,h);
   if(shaft){
    for(let i=0;i<3;i++){
     const y=25+i*84;
     for(const x of [11,36])dot(x,y-7,6,'#dfa331');
     peaks(y,1);
     band(y+44,4,wire);
     line('#3e8279',1.7,0,y+54,51,y+54);
    }
   }else{
    dot(47,36,17,'#d79328');dot(47,36,14,'#ffcc57');
    line('#fffde4',3,16,29,41,29);line('#fffde4',1.5,19,34,30,34);
    path([11,24,21,26,28,22,22,29],'#122732');
    peaks(46,1.5);
    path([3,97,18,92,24,94,29,92,14,101,9,117,0,120],'#132834');
    border(wire);
   }
  }else{
   rect(dusk(),0,0,w,h);
   if(shaft){
    for(let i=0;i<4;i++){
     const y=i*64;
     fault(15,y,1,1);fault(43,y+5,-.72,1);
    }
    for(const y of [19,130,202]){line('#100c1a',9,0,y+19,51,y);line('#946fa8',4,0,y+19,51,y);seal(y,-.22)}
   }else{
    fault(26,2,1,1);fault(57,61,-1,1);
    fault(19,66,.82,1);fault(66,1,-.8,1);
    seal(19,.21);seal(94,-.21);
    path([6,57,[28,39,47,40,71,52],[54,76,34,88,6,57]],bone,black,4);
    dot(38,59,12,'#6f386b');path([38,46,44,59,38,74,32,59],black);dot(35,54,2.8,bone);
    line(violet,2.4,49,41,43,48,50,60,46,71,58,75);border('#9071aa');
   }
  }
 }
 for(let i=0;i<5;i++){
  cell('sQ'+(i+1),1152+i*51,3840,51,256,(w,h)=>paint(i+1,w,h,true),2);
  cell('mQ'+(i+1),1664+i*76,3840,76,128,(w,h)=>paint(i+1,w,h,false),2);
 }
}
/* Shared skin cells. No fetch or second GPU texture. */
function pinSkin(c,H_){const{cell,grad,mottle}=H_,Y=3840;seed(8811);
 pinPattern(c,H_);
 // white, so that one picture serves every colour
 cell('sui',1408,Y,64,256,(w,h)=>{c.fillStyle='#d8d8d8';c.fillRect(0,0,w,h);for(let i=0;i<70;i++){const x=rr(0,w);stroke(c,[[x,-6],[x+rr(-3,3),h*.5],[x+rr(-5,5),h+6]],rr(1.2,3.6),i%3?(i%2?'#ffffff':'#a8a8a8'):'#6c6c6c',rr(.35,.9),{seed:i,pr:()=>1})}},2);
 cell('sQr',1472,Y,64,256,(w,h)=>{c.fillStyle='#fdfaf0';c.fillRect(0,0,w,h);c.fillStyle='#d8a83e';c.fillRect(0,0,6,h);c.fillRect(w-6,0,6,h);c.fillStyle='#26202a';c.font='38px "Ma Shan Zheng",KaiTi,serif';c.textAlign='center';c.textBaseline='middle';[...'山河入画神'].forEach((z,i)=>{if(i>3)c.fillStyle='#c22a1c';c.fillText(z,w/2,30+i*49)})},2);
 const slab=(n,i,cs,f)=>cell(n,1536+(i%4)*128,Y+(i/4|0)*128,128,128,(w,h)=>{c.fillStyle=grad(0,0,w,h,[[0,cs[0]],[.5,cs[1]],[1,cs[2]]]);c.fillRect(0,0,w,h);f(w,h)},2),edge=(w,h,col,lw=6)=>{c.strokeStyle=col;c.lineWidth=lw;c.strokeRect(lw/2+1,lw/2+1,w-lw-2,h-lw-2)};
 slab('mWood',0,['#a5774a','#80562f','#54341a'],(w,h)=>{for(let i=0;i<16;i++){const y=i*9+rr(-3,3);stroke(c,[[-4,y],[w*.4,y+rr(-6,6)],[w+4,y+rr(-4,4)]],rr(1.4,3.6),i%3?'#3e2410':'#c49a68',.55,{seed:i,pr:()=>1})}edge(w,h,'#3a2210',7)});
 slab('mHemp',6,['#c8b083','#a88d5e','#7a6238'],(w,h)=>{for(let i=-14;i<16;i++){c.strokeStyle=i%2?'#e2cfa4':'#5e4826';c.lineWidth=4;c.beginPath();c.moveTo(0,i*9);c.lineTo(w,i*9+70);c.stroke()}});
 slab('mSilk',7,['#ffe9a4','#d9a23c','#8a5a18'],(w,h)=>{for(let i=-14;i<16;i++){c.strokeStyle=i%2?'#fff6cf':'#a06a1c';c.lineWidth=3.4;c.beginPath();c.moveTo(0,i*9);c.lineTo(w,i*9+60);c.stroke()}});
 // the face of the ink cake: black, a raised border, four words pressed in. pale, so that one picture takes the metal of every grade
 cell('moF',1664,Y+128,64,128,(w,h)=>{c.fillStyle=grad(0,0,w,h,[[0,'#2e2a34'],[.5,'#1d1a21'],[1,'#121015']]);c.fillRect(0,0,w,h);mottle(w,h,26,['#3a3642','#0c0b0e'],.35,2,9);c.strokeStyle='#d8caa4';c.lineWidth=2.6;c.strokeRect(4,4,w-8,h-8);c.strokeStyle='#8a7f66';c.lineWidth=1.2;c.strokeRect(8,8,w-16,h-16);c.font='33px "Ma Shan Zheng",KaiTi,serif';c.textAlign='center';c.textBaseline='middle';[...'一笔山河'].forEach((z,i)=>{c.save();c.translate(w/2,23+i*27.4);c.scale(1.34,.92);c.fillStyle='#000';c.fillText(z,1.2,1.5);c.fillStyle='#fff3cf';c.fillText(z,0,0);c.fillText(z,.5,0);c.restore()})},2);
 // one gore of the umbrella, from its top to its edge: oiled paper, a rib down either side, a ring of blossom and a dark hem
 cell('sanP',1728,Y+128,64,128,(w,h)=>{c.fillStyle=grad(0,0,0,h,[[0,'#cdb88c'],[.25,'#f2e6c8'],[.62,'#fbf3df'],[1,'#ecdcb8']]);c.fillRect(0,0,w,h);mottle(w,h,34,['#fffaf0','#c9b184'],.3,2,10);
  c.fillStyle='#2a2028';c.fillRect(0,0,w,13);c.fillStyle='#d9a441';c.fillRect(0,13,w,3);c.fillStyle='#3a2f38';c.fillRect(0,30,w,3);c.fillRect(0,36,w,1.6);
  c.save();c.translate(w/2,66);c.scale(1.5,.98);for(let i=0;i<5;i++){c.save();c.rotate(i*TAU/5);c.fillStyle='#a92c20';c.beginPath();c.ellipse(0,-10,7.4,8.6,0,0,TAU);c.fill();c.fillStyle='rgba(255,190,160,.5)';c.beginPath();c.ellipse(-1.6,-12,2.4,4,0,0,TAU);c.fill();c.restore()}c.fillStyle='#ffe39a';c.beginPath();c.arc(0,0,4.4,0,TAU);c.fill();c.restore();
  c.fillStyle='#262029';c.fillRect(0,98,w,17);c.fillStyle='#e9dcbc';c.fillRect(0,104,w,3);c.fillStyle='#3a2f38';c.fillRect(0,93,w,1.8);c.fillStyle='#6a4a2a';c.fillRect(0,h-6,w,6);
  for(const x of[0,w-5]){c.fillStyle='#6e4c2c';c.fillRect(x,0,5,h);c.fillStyle='#a67c4c';c.fillRect(x+(x?0:3.4),0,1.6,h)}},2);
 WEN.palette(c.canvas)}
/* a ring round whatever is held at o along D */
const rim_=(o,D,k0,k1,r,S,q,id)=>{const M=GL.M;tone_(q.ct);M.sp=.95;band_(o,D,k0,k1,r,UVS[q.cu],S,id);tone_()};
/* the shaft of a brush, bare or dressed: collar at the hair, rings below it, thread where it has split */
function pinRod(F,rod,o,D,P,id,q){const M=GL.M,S=F.sc;
 // armItem lays both pens at the same point. Record the start of this pen
 // so the tip, shaft, carving and cords can be displayed as one piece.
 if(F.bare&&F.pen==='pan'&&F.pin>=2&&M.F)M.penStart=M.n;
 M.sp=q.sh?.6:.35;M.gw=F.glow+(q.gw||0);tone_(q.t);rod(o,D,P.a,P.b,P.r,q.sh||P.sh,id);M.gw=F.glow;const r=P.r;tone_(q.ct);M.id=id+1;M.sp=.9;const U=UVS[q.cu];
 [[P.b-3,r*1.05],[P.b-2,r*1.6],[P.b+5,r*1.7],[P.b+6,r*1.25]].forEach(([k,w],i)=>{for(let c=0;c<3;c++)LC[i*3+c]=o[c]+D[c]*k*S;RA[i]=RB[i]=w*S});frames(4,0,-1,.2);loft(4,8,U);tone_();
 const rings=M.n;
 if(q.n)rim_(o,D,P.b-14,P.b-11,r*1.42,S,q,id+1);
 if(q.n>=2)rim_(o,D,P.a+2.5,P.a+6.5,r*1.45,S,q,id+1);
 if(q.wr){tone_([.62,.42,.70]);M.sp=.3;for(const k of[P.b-16,P.a+(P.b-P.a)*.34])for(let i=0;i<3;i++)band_(o,D,k+i*2.7,k+i*2.7+1.5,r*1.32,UVS.mHemp,S,id+1);tone_()}
 if(M.n>rings)WEN.clearFace(F,rings);
 WEN.trim(F,F.pen,o,D,null,id===49)}
/* the tassel: hung from e, it swings behind the way the hand goes. every tier has its own length and its own shape, so that it can be told on a phone and without colour */
function sui_(F,e,id,q){
 const start=GL.M.n;
 pinCord(F,e,id,q);
 if(q.s)WEN.clearFace(F,start);
 const M=GL.M;
 if(F.bare&&F.pen==='pan'&&F.pin>=2&&M.F){
   const d=F.wd,s=(id===43?1:-1)*F.sc,x=d[0],y=d[1]+M.ob*d[2],k=s/(Math.hypot(x,y)||1);
   const dx=(7*x-12*y)*k,dy=(7*y+12*x)*k-5*F.sc;
   for(let i=8*M.penStart,end=8*M.n;i<end;i+=8){M.F[i]+=dx;M.F[i+1]+=dy}
 }
}
function pinCord(F,e,id,q){const M=GL.M,S=F.sc,U=UVS,s=q.s;tone_(q.n>1||q.s?q.ct:q.t);M.id=id;M.sp=.6;ball(e,[1,0,0],[0,0,1],[0,1,0],(s?2.5:2.9)*S,U[q.cu],7);tone_();if(!s)return;
 // a pendulum, driven by where its nail goes
 let a=sin((F.t||0)*2.3+id)*.05;if(!F.nosw){const w=F.sws||(F.sws={}),g=w[id]||(w[id]={x:e[0],y:e[1],t:F.t,a:0,v:0}),dt=min(.034,F.t-g.t);if(dt>1e-4){const vx=(e[0]-g.x)/dt,vy=(e[1]-g.y)/dt,tg=Math.atan2(-vx,420+max(-260,-vy*.5))*.86;g.v+=((tg-g.a)*150-g.v*8.5)*dt;g.a=cl(g.a+g.v*dt,-1.9,1.9);g.x=e[0];g.y=e[1];g.t=F.t}else if(dt<0)w[id]=null;a+=g.a}
 const P_=(l,n,lag,f)=>{let x=e[0]+(f||0)*S,y=e[1],i=0;for(;i<n;i++){const k=i/(n-1),b=a*(1-lag*(1-k))+(lag?sin((F.t||0)*5-k*4.2+id)*.16*k:0);if(i){x+=sin(b)*l*S/(n-1);y+=cos(b)*l*S/(n-1)}LC[i*3]=x;LC[i*3+1]=y;LC[i*3+2]=e[2]+1.4*S}};
 if(s.rb){// a ribbon with four characters on it, longer than anything else he carries
  const length=s.l*(F.pen==='quan'?.51:F.pen==='juan'||F.pen==='mo'||F.pen==='shan'?.76:1);
  for(const[d,l]of[[-.5,length],[.6,length*.72]]){P_(l,9,.55,d);const b=M.n;M.id=id+(d>0?2:1);M.mat=0;M.sp=.3;M.gw=F.glow+.18;tone_(s.c);for(let i=0;i<9;i++){const j=min(7,i),tx=LC[j*3+3]-LC[j*3],ty=LC[j*3+4]-LC[j*3+1],m=Math.hypot(tx,ty)||1,w=(i>7?1.2:3.1)*S,z=sin((F.t||0)*4.6-i*.8+d)*2.2*S;for(const h of[-1,1])M.v(LC[i*3]-ty/m*w*h,LC[i*3+1]+tx/m*w*h,LC[i*3+2]+z*h*.5+(d>0?-1:0),-ty/m*h*.5,tx/m*h*.5,.85,lp(U.sQr[0],U.sQr[2],(1-h)/2),lp(U.sQr[1],U.sQr[3],i/8))}for(let i=0;i<8;i++)M.q(b+i*2,b+i*2+1,b+i*2+3,b+i*2+2)}M.mat=0;M.gw=F.glow;tone_();return}
 if(s.fr){// three ends of one cord, none as long as the others
  tone_(s.c);M.sp=.2;for(const[d,l]of[[0,s.l],[-1.6,s.l*.66],[1.7,s.l*.46]]){P_(l,5,.4,d);for(let i=0;i<5;i++)RA[i]=RB[i]=(d?.75:1.25)*(1-i*.12)*S;for(let i=1;i<5;i++)LC[i*3]+=sin(i*2.1+d*3)*1.5*S;M.id=id+1;frames(5,0,0,1);loft(5,5,U.sui)}tone_();return}
 for(const d of s.db?[-3.1,3.1]:[0]){P_(s.l,6,.25,d);const cap=[LC[3],LC[4],LC[5]],n=[LC[6]-LC[3],LC[7]-LC[4],0],m=Math.hypot(n[0],n[1])||1;n[0]/=m;n[1]/=m;const y0=LC[1];RA[0]=RB[0]=.8*S;[1.5,2.2,2.6,2.9,3.3].forEach((r,i)=>RA[i+1]=RB[i+1]=r*S);M.id=id+(d>0?2:1);M.sp=.35;tone_(s.c);frames(6,0,0,1);loft(6,8,U.sui);tone_(q.ct);M.sp=.9;band_(cap,n,-.4,2.2,2,U[q.cu],S,id+3);tone_();if(s.bd&&!d){tone_(s.bd);M.sp=1;M.id=id+4;ball([e[0]+(cap[0]-e[0])*.6,e[1]+(cap[1]-e[1])*.6+1.2*S,e[2]+1.4*S],[1,0,0],[0,0,1],[0,1,0],3*S,U.flat,8);tone_()}}}
/* ---- what is found: one row for each step of fortune. an act is a step; a stall, a lord of the road, a beast and a gilded chest are one step on ---- */
const ODDS=[[.48,.37,.12,.03,0],[.22,.38,.28,.10,.02],[.08,.27,.38,.22,.05],[0,.16,.42,.33,.09],[0,0,.38,.47,.15]],AFN=[0,1,2,3,3,1];
const rollQ=k=>{let x=Math.random(),q=0;for(const p of ODDS[cl(k|0,0,4)]){if((x-=p)<=0)break;q++}return min(4,q)};
/* lines that would do nothing on such a weapon are never cut into it */
const afOk=(w,k)=>!(k==='lao'&&w==='quan'||k==='gou'&&w==='juan'||k==='jq'&&(w==='fei'||w==='juan')||k==='zhen'&&/^(pan|shan|bian|juan|san)$/.test(w)||k==='chang'&&w==='juan');
function rollAf(w,n,a=[],old=[]){const k=AFK.filter(c=>!a.includes(c)&&!old.includes(c)&&afOk(w,c));while(n-->0&&k.length)a.push(k.splice(Math.random()*k.length|0,1)[0]);return a}
function rollPen(not=[],up=0,fl=0){const R=Math.random;let c=WK.filter(w=>!not.includes(w));if(!c.length)c=WK;const w=any(c);if(up==='yi')return{w,q:5,af:[any(AFY)],cd:0};const q=max(fl,rollQ((L?L.b:0)+up+(R()*4<pm('luck')?1:0)+(R()<(run.df||0)*.18?1:0)));return{w,q,af:rollAf(w,AFN[q]),cd:0}}
/* ---- what the lines and the rules do, called from where the blow is struck ---- */
const PIH={
 // before the number is made: how much more this one is worth
 dmg(e,a,fin,o){let k=1;a=o.fi||a;if(o.pj&&!o.fi||o.sk)return k;if(fin&&af('hui')&&a&&(a.hui||run.coin>=2&&CIZ.good(e)&&!(e.ev>0))){if(!a.hui){a.hui=1;pay(2,'挥金',1);SND.play('coin',.5,1.3);for(let i=0;i<3;i++)FX.add({s:'coin',x:P.x+P.f*40,y:P.y-60,vx:P.f*rnd(80,320),vy:-rnd(160,360),g:1100,k0:.5,k1:.3,l:.5,vr:rnd(-9,9),c:HX('#ffd76a'),z:2})}k*=2}return k},
 // the word written by it: strokes more
 zi:(fin,o)=>fin&&!o.sk?af('wei'):0,
 full:e=>CIZ.full(e),
 hit(e,A,a,o,kill){
  if(shen('pan')&&kill&&a&&a.n==='PS'){cw().cd=0;FX.say(P.x,P.y-124,'再来',4,.95);SND.play('chime',.7,1.5)}
  if(shen('quan')&&a&&a.n==='QS'&&!o.pj&&alive(e)&&!a.po_){a.po_=1;if(e.pm)e.po=min(e.pm*1.05,(e.po||0)+e.pm*.5)}},
 // the first instant of a stroke
 open(a,A,x,y,f){if(A.cast)return;if(af('jq')&&run.hp>=maxHp()&&!A.wave&&!A.waves&&!a.sp&&!A.plunge){CIZ.edge(f);if(shen())CIZ.edge(-f)}
  if(shen('fei')&&A.wave)later(.07,()=>wave_(P.f,A.wave>1?14:8,A.wave>1?50:36,{vx:600,r0:-.55}));
  if(shen('lang')&&A.id==='L4'&&!a.sh_){a.sh_=1;const s=shade(x-f*26,y,f,0,.7,1.1);s.t=.1;s.wait=1;s.ciPast=P.ciz.base;later(.13,()=>{s.wait=0;if(P.dead||!shades.includes(s))return;s.act={A,t:0,hit:new Set(),w:0,sub:-1};s.F.play(A,40)})}
  if(shen('dou')&&A.splash)later(.28,()=>{if(!P.dead)blobs(P.x+P.f*30,P.y-60,P.f,1)});
  if(shen('shan')&&A.toss)later(.1,()=>shots.push({k:'fan',own:1,x:P.x+f*50,y:P.y-54,x0:P.x+f*40,y0:P.y-84,vx:f*600,vy:0,f,r:34,t:0,l:1.5,d:8,sp:a.sp}))},
 roll:c=>CIZ.roll(c),hurt:src=>CIZ.hurt(src),parry:()=>CIZ.parry(),slain:()=>CIZ.slain()};
/* ---- what a stroke of such a weapon leaves in the air: only its bright edge changes, the ink stays ink ---- */
const PTR=[null,'#b4f0cc','#8fc6ff','#ffd050','#ffe9a0','#c792ea'];
function pinInk(o){const q=P.F.pin||0;if(!q)return o;const c={...o,hot:HX(PTR[q])};if(q===4)c.out=(o.out||1.06)*1.07;if(q===5)c.col=HX('#1c0f22',.96);return c}
function pinFleck(J,tx,ty,h){const q=P.F.pin||0;if(q<3||Math.random()>h*(q===4?95:60))return;const k=rnd(.55,1.05),x=lp(J.haR[0],tx,k),y=lp(J.haR[1]+J.haR[2]*.24,ty,k);
 if(q===5)FX.add({s:'drop',x,y,vx:rnd(-30,30),vy:rnd(-30,60),g:500,k0:rnd(.12,.3),k1:.03,l:rnd(.25,.5),c:HX('#3a1a4a'),vel:1,z:0});
 else FX.add({s:'dot',x,y,vx:rnd(-40,40),vy:rnd(-90,20),g:120,k0:rnd(.08,.2),k1:.02,l:rnd(.3,.7),c:HX(q===4&&Math.random()<.5?'#ffffff':'#ffd05a'),ad:0x50000000,z:1})}
/* standing still with it: the finest sheds a drop of gold now and then, a living one breathes out small words */
let pinT=0;function pinIdle(h){const F=P.F,q=F.pin||0;if(q<3||q===5&&P.act)return;if((pinT-=h)>0)return;const j=F.pen==='yanchui'&&F.ych?F.ych.Q[YLN+1]:F.J.tip,x=j[0],y=j[1]+j[2]*.24;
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
 const g=wcE('span','dp');if(ref){const v=n-dpsOf(ref);g.append(wcE('small','',`伤害 ${n}`));if(v)g.append(wcE('b',v>0?'up':'dn',`${v>0?'▲':'▼'}${abs(v)}`))}else g.append(wcE('small','',`伤害 ${n}`));h.append(g);d.append(h);const art=WEN.icon(o.w,q,'width:100%;height:clamp(12px,calc(12vh - 20px),36px)');if(art)d.append(art);if(!old||wcX){/* what it asks of him comes first */if(W3[o.w])d.append(wcE('p','c',W_.d));d.append(wcE('p','k',`技「${W_.sp}」${W_.sd}`))}
 if(q===4)d.append(wcE('p','r',SHEN[o.w]));
 const u=wcE('ul'),lines=ciLines(o);
 for(const a of lines){
  const l=wcE('li',AFY.includes(a)?'y':''),body=wcE('span'),desc=ciText(a,q);
  // Keep the operation and its number together even on the narrower comparison slip.
  for(const bit of desc.split(/([+]?\d+(?:\.\d+)?%?)/)){
   if(!bit)continue;
   if(!/\d/.test(bit))body.append(bit);
   else{const n=wcE('strong','',bit);n.style.whiteSpace='nowrap';n.style.fontVariantNumeric='tabular-nums';body.append(n)}
  }
  body.style.textWrap='pretty';l.append(wcE('b','brush',AFF[a][0]),body);u.append(l)
 }
 if(lines.length)d.append(u);else if(!old)d.append(wcE('p','k no','没有词条'));
 if(H<360&&W>=580)d.style.width='min('+ (old?276:302)+'px, calc((100vw - 24px - var(--il) - var(--ir)) / 2))';
 return d}
function wcOff(){wcO=wcTap=null;wcK='';wcX=0;const e=$('wc');if(e)e.hidden=true}
function pinCard(near){const e=$('wc');if(!e)return;
 if(wcTap&&(wcTap.got||!L.items.includes(wcTap)||P.dead||P.hurt>0||Math.hypot(wcTap.x-P.x,wcTap.y-P.y)>760||isPen(near)&&near!==wcTap&&near!==wcN))wcTap=null;
 // wcN: the one he stood at when he asked about another. as soon as he stands anywhere else it is that one's turn
 if(!wcTap)wcN=near;else if(near!==wcN)wcN=null;
 const o=wcTap||(isPen(near)&&!wcBusy()?near:null);if(!o||P.dead||cine){if(!e.hidden)wcOff();return}
 if(o!==wcO&&!wcTap)wcX=0;wcO=o;const at=o===near,tc=touch&&!padUI,big=W>=980&&H>=520,held=run.ws.length>1?cw():null,ref=held||cw(),both=!!(big||wcX),cost=o.cost,k=[W,H,wcX,o.w,o.q,(o.af||[]).join(),at,tc,padUI&&padB,both,ref.w,ref.q,ref.af.join(),run.ws.length,cost,run.coin>=(cost||0),o.x|0].join();
 if(k!==wcK){wcK=k;const d=wcSlip(o,ref),f=wcE('div','ft brush'),row=(key,t,go,no)=>{const b=wcE(go?'button':'span',no?'no':tc&&!go?'far':'');b.append(...(tc?[t]:keyed(key+' '+t)));if(go)b.addEventListener('pointerdown',v=>{v.preventDefault();v.stopPropagation();go()});f.append(b)};
  // with thumbs on the glass the two round buttons take it or pawn it: the slip only says for how much
  if(at){if(o.k==='ware')row(by('E','','[Y]'),`买，${cost} 文`,0,run.coin<cost);else{if(!tc)row(by('E','','[Y]'),held?`换下${WPN[held.w].n}`:'拿起');if(!o.grp)row(by('G','','[BK]'),`${tc?'当掉得':'当'} ${penWorth(o)} 文`)}}else f.append(wcE('span','far','走近了再拿'));
  if(tc&&!big)row('',both?'收起':'比一比',()=>{wcX=both?0:1;wcTap=both?null:o;wcK=''});d.append(f);const x=[d];if(both)x.push((()=>{const c=wcSlip(ref,null,1);c.prepend(wcE('div','tg',held?'手里的':'现在用的'));return c})());e.replaceChildren(...x);
  e.style.flexDirection=both&&W<500&&W<H?'column':'row';
  e.style.zoom='';e.hidden=false;e.classList.toggle('up',tc||!big);
  if(!big&&e.offsetHeight>H-24)e.style.zoom=String((H-24)/e.offsetHeight)
 }
 e.hidden=false;
 // beside the thing itself where there is room, under the upper edge where there is not
 if(!tc&&big){const w=e.offsetWidth,h=e.offsetHeight,X=(o.x-cam.x)*Z+W/2,Y=(o.y-cam.y)*Z+H/2,up=o.k==='ware'?150:116;let x=X-w/2,y=Y-up*Z-h;if(y<10){y=10;x=X+(X<W/2?64*Z:-64*Z-w)}e.style.left=cl(x,10,W-w-10)+'px';e.style.top=cl(y,10,H-h-10)+'px';e.classList.remove('up')}else{e.style.left=e.style.top='';e.classList.add('up')}}
