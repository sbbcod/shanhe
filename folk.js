'use strict';
/* ---- the people who do not fight: their faces, their clothes, their work, and what they say.
   they wear a sheet of their own, half the size of the big one. what they share with everybody (boots, hands, iron, hair) is copied across ---- */
let FSK=null;const FU={};
const SKN_=['#f3cda6','#dda277'];
function folkSheet(){const S=1024,cv=mk(S,S),c=cv.getContext('2d'),big=paintSkins(1);let X=0,Y=0,H=0;seed(880);
 const cell=(n,w,h,f)=>{if(X+w>S){X=0;Y+=H;H=0}if(n)FU[n]=[(X+1.5)/S,(Y+1.5)/S,(X+w-1.5)/S,(Y+h-1.5)/S];c.save();c.beginPath();c.rect(X,Y,w,h);c.clip();c.translate(X,Y);f(w,h);c.restore();X+=w;H=max(H,h)};
 const G=(h,...k)=>lin(c,0,0,0,h,...k),weave=(w,h,a=.07)=>{c.fillStyle=`rgba(0,0,0,${a})`;for(let y=0;y<h;y+=2)c.fillRect(0,y,w,.7);c.fillStyle=`rgba(255,240,220,${a*.7})`;for(let x=0;x<w;x+=2)c.fillRect(x,0,.7,h)};
 const fold=(w,h,n,a)=>{for(let i=0;i<n;i++){const x=rr(0,w),b=rr(w*.03,w*.12),g=c.createLinearGradient(x-b,0,x+b,0),d=R()<.6;g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,d?`rgba(10,2,8,${a})`:`rgba(255,235,210,${a*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-b,-2,2*b,h+4)}};
 const L_=(p,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()},Q_=(a,b,d,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...b,...d);c.stroke()};
 /* ---- robes, the lining one column to the right ---- */
 const robe=(n,a,b,hem,trim,line,deco)=>{cell(n,128,128,(w,h)=>{c.fillStyle=G(h,[0,a],[1,b]);c.fillRect(0,0,w,h);fold(w,h,12,.2);weave(w,h);if(deco)deco(w,h);c.fillStyle=hem;c.fillRect(0,h-14,w,14);c.fillRect(0,0,5,h);c.fillRect(w-5,0,5,h);c.fillStyle=trim;c.fillRect(5,0,1.3,h-14);c.fillRect(w-6.3,0,1.3,h-14);c.fillRect(0,h-15.4,w,1.5)});cell(0,128,128,(w,h)=>{c.fillStyle=line;c.fillRect(0,0,w,h);fold(w,h,8,.26);weave(w,h)})};
 const leaf_=(x,y,s,a,k)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=k;c.beginPath();c.moveTo(0,-s);c.quadraticCurveTo(s*.6,0,0,s);c.quadraticCurveTo(-s*.6,0,0,-s);c.fill();c.strokeStyle='rgba(20,30,20,.5)';c.lineWidth=.8;c.beginPath();c.moveTo(0,-s);c.lineTo(0,s*1.3);c.stroke();c.restore()};
 robe('rYao','#566f4e','#8aa673','#2c3a30','#cbb27a','#8c7550',(w,h)=>{for(let i=0;i<14;i++)leaf_(rr(10,w-10),rr(8,h-24),rr(4,7),rr(0,6),['rgba(206,220,160,.55)','rgba(38,58,40,.5)'][i%2]);c.fillStyle='#7d6a48';c.fillRect(64,52,27,25);L_([[64,52],[91,52],[91,77],[64,77],[64,52]],1.4,'#3a2c1c');for(let i=0;i<5;i++)L_([[66+i*5.4,50],[67+i*5.4,55]],1,'#e6d5ae')});
 robe('rShuo','#41566e','#7d97ae','#1c2734','#cdd8dc','#c9bfa6',(w,h)=>{for(let i=0;i<8;i++){const x=rr(12,w-12),y=rr(10,h-28);for(let j=0;j<3;j++){c.strokeStyle='rgba(222,232,236,.32)';c.lineWidth=1.2;c.beginPath();c.arc(x+j*7,y,5.5-j,PI,0);c.stroke()}}});
 robe('rTie','#7a4a2c','#4f2c1a','#2f1a10','#b98a52','#2a2028',(w,h)=>{for(let i=0;i<26;i++){c.fillStyle=`rgba(24,10,6,${rr(.15,.5)})`;c.beginPath();c.ellipse(rr(0,w),rr(h*.3,h),rr(1.5,7),rr(1.5,5),0,0,7);c.fill()}c.setLineDash([4,3]);L_([[11,0],[11,h-19],[w-11,h-19],[w-11,0]],1.3,'#e0b070');c.setLineDash([])});
 robe('rRan','#a83e58','#d9788a','#2f4a78','#f0dcae','#efe2c6',(w,h)=>{for(let i=0;i<17;i++){c.fillStyle=['rgba(42,104,171,.75)','rgba(222,166,44,.8)','rgba(63,147,88,.7)','rgba(250,240,220,.75)'][i%4];const x=rr(8,w-8),y=rr(h*.24,h-18),r=rr(2,7);c.beginPath();c.arc(x,y,r,0,7);c.fill();for(let j=0;j<4;j++){c.beginPath();c.arc(x+rr(-1.8,1.8)*r,y+rr(-1.8,1.8)*r,r*rr(.1,.3),0,7);c.fill()}}});
 robe('rCha','#7d5f38','#a98a56','#3a2a1c','#d9c08a','#e6d8b6',(w,h)=>{for(let j=0;j<7;j++)L_([[0,j*18+6],[w,j*18+6]],1,'rgba(50,30,14,.35)');for(let i=0;i<8;i++)L_([[i*18+4,0],[i*18+4,h]],1,'rgba(50,30,14,.35)')});
 robe('rZhang','#3a2444','#5e4068','#1a1220','#d9ab55','#6a2430',(w,h)=>{for(let j=0;j<3;j++)for(let i=0;i<3;i++){const x=i*46+(j%2)*23+16,y=j*37+20;c.strokeStyle='#d9ab55';c.lineWidth=1.7;c.beginPath();c.arc(x,y,9.5,0,7);c.stroke();c.strokeRect(x-3,y-3,6,6);c.strokeStyle='rgba(217,171,85,.4)';c.beginPath();c.arc(x,y,12.5,0,7);c.stroke()}});
 robe('wZhang','#241a2a','#33263a','#120c16','#d9ab55','#6a2430');robe('wCha','#efe4c8','#cdbf9a','#8c7a58','#fff6dc','#cdbf9a');
 /* ---- faces. the front of the head is the middle of the cell, the eyes sit on its equator ---- */
 const face=(n,o)=>cell(n,170,170,()=>{c.scale(170/256,170/256);const w=256,h=256,sk=o.skin||SKN_,d=o.dark||'#8f5432';c.fillStyle=G(h,[0,sk[0]],[1,sk[1]]);c.fillRect(0,0,w,h);
  for(const s of[-1,1]){const x=w/2+s*(o.gap||20),e=o.eye;c.fillStyle=o.blush||'rgba(196,92,66,.26)';c.beginPath();c.ellipse(w/2+s*33,158,15,10,0,0,7);c.fill();
   if(e==='smile'){Q_([x-11,134],[x,122],[x+11,134],4.6,'#1c161a')}
   else if(e==='slit'){Q_([x-11,133],[x,127],[x+12,132],5,'#1c161a');Q_([x-9,137],[x,139],[x+9,136],1.6,d)}
   else{const r=e==='big'?1.25:1;c.fillStyle='#fbf6ea';c.beginPath();c.ellipse(x,132,10.5*r,6.6*r,0,0,7);c.fill();c.fillStyle='#1b1518';c.beginPath();c.ellipse(x+1.5,132,4.8*r,6*r,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+3,129.6,1.7*r,0,7);c.fill();Q_([x-12*r,133],[x,122-3*r],[x+12*r,132],4.4,'#17141a');if(e==='big')L_([[x+s*12,131],[x+s*17,126]],3,'#17141a')}
   if(o.brow)Q_([x-14,o.brow[0]+(s>0?o.brow[1]:0)],[x,o.brow[0]-6],[x+15,o.brow[0]+(s>0?0:o.brow[1])],o.brow[2],o.bc||'#17141a');
   if(o.old){Q_([x+s*13,136],[x+s*18,139],[x+s*22,144],1.8,d);Q_([x+s*13,130],[x+s*19,130],[x+s*23,133],1.6,d);Q_([w/2+s*11,158],[w/2+s*21,165],[w/2+s*19,182],2.4,d);Q_([x-9,143],[x,147],[x+9,143],1.6,d)}
   if(o.specs){c.strokeStyle='#241c20';c.lineWidth=3.2;c.beginPath();c.arc(w/2+s*20,133,15.5,0,7);c.stroke();c.fillStyle='rgba(220,240,240,.22)';c.fill();L_([[w/2+s*35,130],[w/2+s*62,124]],2.6,'#241c20')}}
  if(o.specs)L_([[w/2-5,131],[w/2+5,131]],2.6,'#241c20');if(o.old)for(const y of[98,105])Q_([w/2-22,y],[w/2,y-4],[w/2+22,y],1.5,d);
  Q_([w/2+2,140],[w/2+9,154],[w/2,156],2.6,d);
  if(o.mouth==='red'){c.fillStyle='#b8261c';c.beginPath();c.moveTo(w/2-8,173);c.quadraticCurveTo(w/2-3,168,w/2,171);c.quadraticCurveTo(w/2+3,168,w/2+8,173);c.quadraticCurveTo(w/2,181,w/2-8,173);c.fill()}else if(o.mouth==='grin'){c.fillStyle='#5a1a14';c.beginPath();c.moveTo(w/2-15,170);c.quadraticCurveTo(w/2,175,w/2+15,170);c.quadraticCurveTo(w/2,190,w/2-15,170);c.fill();c.fillStyle='#fff6e6';c.fillRect(w/2-9,172,18,4)}else Q_([w/2-12,173],[w/2,o.mouth==='sad'?170:180],[w/2+12,173],3.2,'#7a2a20');
  if(o.dot){c.fillStyle='#c2261d';for(let i=0;i<4;i++){c.beginPath();c.ellipse(w/2+[0,5,0,-5][i],101+[-5,0,5,0][i],2.8,2.8,0,0,7);c.fill()}}
  const hr=o.hair,H1=(p,k)=>{c.fillStyle=k;c.beginPath();p();c.fill()};if(hr){const y=o.line||102;H1(()=>{c.moveTo(0,0);c.lineTo(w,0);c.lineTo(w,h);c.lineTo(w*.82,h);c.quadraticCurveTo(w*.76,176,w*.735,118);c.quadraticCurveTo(w*.64,y-16,w*.5,y-8);c.quadraticCurveTo(w*.36,y-16,w*.265,118);c.quadraticCurveTo(w*.24,176,w*.18,h);c.lineTo(0,h);c.closePath()},hr[0]);for(let i=0;i<90;i++){const a=R()<.62,x=a?(R()<.5?rr(0,w*.24):rr(w*.76,w)):rr(w*.24,w*.76);stroke(c,a?[[x,rr(0,40)],[x+rr(-5,5),130],[x+rr(-7,7),h]]:[[x,0],[x+rr(-6,6),y*.5],[x+rr(-8,8),y-rr(14,30)]],rr(1,3.2),hr[1+(R()*(hr.length-1)|0)],.75,{seed:i,pr:()=>1})}if(o.fringe)for(let i=0;i<9;i++)stroke(c,[[w*.32+i*11.5,y-34],[w*.32+i*11.5+rr(-3,3),y-10],[w*.33+i*11.2+rr(-4,4),y+rr(4,13)]],7,hr[0],1,{pr:k=>1.1-k})}
  if(o.beard){c.fillStyle=o.beard;c.beginPath();c.moveTo(w*.24,142);c.quadraticCurveTo(w*.31,160,w*.40,164);c.quadraticCurveTo(w*.5,158,w*.60,164);c.quadraticCurveTo(w*.69,160,w*.76,142);c.lineTo(w*.8,h);c.lineTo(w*.2,h);c.closePath();c.fill();c.fillStyle='#7a2a20';c.beginPath();c.ellipse(w/2,176,11,4.5,0,0,7);c.fill();for(let i=0;i<60;i++){const x=rr(w*.24,w*.76);stroke(c,[[x,rr(172,186)],[x+rr(-4,4),h]],rr(1.4,3),i%3?'#0c0a0e':'#4a4252',.7,{seed:i,pr:()=>1})}}
  if(o.tache)for(const s of[-1,1])Q_([w/2+s*2,165],[w/2+s*13,161],[w/2+s*22,o.tache],o.tw||4.4,'#17141a');if(o.goat)for(let i=0;i<7;i++)L_([[w/2-7+i*2.4,188],[w/2-4+i*1.4,226]],3,'#17141a');
  if(o.stub)for(let i=0;i<130;i++){const x=rr(w*.30,w*.70),y=rr(166,216);if(abs(x-w/2)<13&&y<184)continue;c.fillStyle='rgba(40,30,34,.42)';c.fillRect(x,y,1.6,3)}});
 const BLK=['#17141b','#3a3444','#0a080c','#4a4454'];
 face('fYao',{eye:'smile',old:1,brow:[116,3,3.6],bc:'#a9a294',mouth:'',hair:['#b4ada0','#e6dfd0','#8b8577','#f7f2e6','#77705f'],line:96,blush:'rgba(206,92,66,.34)'});
 face('fShuo',{eye:'',brow:[113,3,5],mouth:'',tache:178,goat:1,hair:BLK,line:98});
 face('fTie',{skin:['#dba074','#a9683e'],dark:'#6d3a1e',eye:'',brow:[115,-2,10],mouth:'',beard:'#17141b',hair:BLK,line:92});
 face('fRan',{skin:['#f8dcc0','#ecb996'],eye:'big',brow:[110,1,3.4],mouth:'red',dot:1,hair:BLK,line:108,fringe:1,blush:'rgba(226,96,86,.36)'});
 face('fCha',{skin:['#e9bb8e','#c68a5c'],dark:'#7d4a2c',eye:'smile',brow:[112,4,6],mouth:'grin',stub:1,hair:BLK,line:92});
 face('fZhang',{skin:['#f3d9b8','#d9b088'],eye:'slit',brow:[111,2,3.6],mouth:'sad',tache:188,tw:3,specs:1,hair:BLK,line:88});
 /* ---- coats: back seam at the edges, the chest in the middle ---- */
 const coat=(n,o)=>cell(n,128,128,(w,h)=>{c.fillStyle=G(h,[0,o.a],[1,o.b]);c.fillRect(0,0,w,h);if(o.bare){for(const s of[-1,1]){Q_([w/2+s*3,40],[w/2+s*14,46],[w/2+s*25,36],1.8,'#7a4426');L_([[w/2+s*8,54],[w/2+s*9,60]],1.4,'#7a4426')}}else{fold(w,h,9,.2);weave(w,h)}if(o.deco)o.deco(w,h);const sk=o.skin||SKN_[0];
  if(!o.bare){c.fillStyle=sk;c.beginPath();c.moveTo(w*.34,0);c.lineTo(w*.66,0);c.lineTo(w*.5,h*.24);c.fill();if(o.lap){L_([[w*.65,-3],[w*.58,17],[w*.47,46]],13,o.trim);L_([[w*.65,-3],[w*.58,17],[w*.47,46]],10.6,o.lap);L_([[w*.61,-3],[w*.55,17],[w*.45,44]],3,'#f6eedb');L_([[w*.35,-3],[w*.42,17],[w*.53,43],[w*.68,75]],13,o.trim);L_([[w*.35,-3],[w*.42,17],[w*.53,43],[w*.68,75]],10.6,o.lap);L_([[w*.395,-3],[w*.455,17],[w*.565,43]],3,'#f6eedb')}else{c.fillStyle=o.trim;c.fillRect(0,0,w,9);L_([[w*.5,8],[w*.5,h]],1.5,o.trim);for(let i=0;i<4;i++){L_([[w*.46,20+i*16],[w*.54,20+i*16]],3,o.trim);c.fillStyle=o.trim;c.beginPath();c.arc(w*.54,20+i*16,2.6,0,7);c.fill()}}}
  if(o.sash){c.fillStyle=o.sash;c.fillRect(0,h*.66,w,h*.17);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(0,h*.66,w,1.6);c.fillRect(0,h*.83-1.6,w,1.6);for(let i=0;i<9;i++)L_([[i*15,h*.70],[i*15+12,h*.72]],1.4,'rgba(255,240,210,.35)')}});
 coat('tYao',{a:'#5f7a56',b:'#4c6446',lap:'#2c3a30',trim:'#cbb27a',sash:'#7a5230'});coat('tShuo',{a:'#5a7088',b:'#465c74',lap:'#1c2734',trim:'#cdd8dc',sash:'#17202a'});
 coat('tTie',{bare:1,a:'#c98a58',b:'#a9683e',sash:'#8f2a1c',deco:(w,h)=>{c.fillStyle=G(h,[0,'#7a4a2c'],[1,'#5a3420']);c.beginPath();c.moveTo(w*.38,h*.30);c.lineTo(w*.62,h*.30);c.lineTo(w*.80,h*.62);c.lineTo(w*.82,h);c.lineTo(w*.18,h);c.lineTo(w*.20,h*.62);c.closePath();c.fill();c.strokeStyle='#2f1a10';c.lineWidth=2;c.stroke();for(const s of[-1,1])L_([[w/2+s*w*.10,h*.31],[w/2+s*w*.16,0]],4,'#4f2c1a');c.fillStyle='#d9ab55';for(const s of[-1,1]){c.beginPath();c.arc(w/2+s*w*.10,h*.34,2.2,0,7);c.fill()}}});
 coat('tRan',{a:'#c25a70',b:'#a83e58',lap:'#2f4a78',trim:'#f0dcae',sash:'#2f4a78',skin:'#f3cfb0'});coat('tCha',{a:'#8a6a40',b:'#6d5230',lap:'#efe4c8',trim:'#4a3420',sash:'#2f3f56',skin:'#dba074'});
 coat('tZhang',{a:'#2a2030',b:'#1f1724',trim:'#d9ab55',skin:'#e6c49e',deco:(w,h)=>{for(const x of[w*.24,w*.76,2,w-2]){c.strokeStyle='#d9ab55';c.lineWidth=1.8;c.beginPath();c.arc(x,h*.42,13,0,7);c.stroke();c.strokeRect(x-4,h*.42-4,8,8)}}});
 cell('basket',128,128,(w,h)=>{c.fillStyle=G(h,[0,'#c99a5a'],[1,'#8a5f32']);c.fillRect(0,0,w,h);for(let j=0;j<12;j++)for(let i=0;i<16;i++){c.fillStyle=(i+j)%2?'rgba(70,40,16,.42)':'rgba(255,232,180,.28)';c.fillRect(i*8,j*10.7,7,9.4)}c.fillStyle='#6a4222';c.fillRect(0,0,w,11);c.fillRect(0,h-8,w,8)});
 /* ---- arms ---- */
 const arm=(n,a,b,cut,o={})=>cell(n,64,128,(w,h)=>{c.fillStyle=o.skin||'#e9b78e';c.fillRect(0,0,w,h);if(cut){c.fillStyle=G(h*cut,[0,a],[1,b]);c.fillRect(0,0,w,h*cut);fold(w,h*cut,6,.22);weave(w,h*cut);c.fillStyle=o.cuff||INK;c.fillRect(0,h*cut-5,w,5)}if(o.stain){c.fillStyle=lin(c,0,h*.72,0,h,[0,'rgba(42,104,171,0)'],[.5,'rgba(42,104,171,.7)'],[1,'#2a5a9b']);c.fillRect(0,h*.7,w,h*.3)}if(o.wrap)for(let i=0;i<5;i++)L_([[0,h*.70+i*7],[w,h*.73+i*7]],3.4,o.wrap)});
 arm('aYao','#5f7a56','#6f8a60',.82,{cuff:'#2c3a30'});arm('aShuo','#5a7088','#6d86a0',1,{cuff:'#1c2734'});arm('aTie','','',0,{skin:'#b87848',wrap:'#5a3420'});arm('aRan','#c25a70','#d9788a',.52,{cuff:'#2f4a78',skin:'#f3cfb0',stain:1});arm('aCha','#efe4c8','#d9cba6',.62,{cuff:'#8c7a58',skin:'#dba074'});arm('aZhang','#4a2f54','#5e4068',1,{cuff:'#d9ab55'});
 cell('leafy',64,128,(w,h)=>{c.fillStyle=G(h,[0,'#8fc07a'],[1,'#3f6a4a']);c.fillRect(0,0,w,h);for(let i=0;i<9;i++)L_([[w/2,i*15],[(i%2)*w,i*15-10]],1.6,'rgba(20,50,30,.5)');L_([[w/2,0],[w/2,h]],2.4,'rgba(240,250,210,.6)')});
 /* ---- and what everybody has ---- */
 cell('hand',64,128,(w,h)=>{c.fillStyle='#e4b087';c.fillRect(0,0,w,h);for(let i=0;i<24;i++){c.fillStyle='rgba(176,116,78,.22)';c.beginPath();c.ellipse(rr(0,w),rr(0,h),rr(3,9),rr(2,6),0,0,7);c.fill()}});for(const n of['legS','bootS','ink','white','red','steel','gold'])cell(n,64,128,(w,h)=>{const u=UVS[n],B=big.width,Q=big.height;c.drawImage(big,u[0]*B,u[1]*Q,(u[2]-u[0])*B,(u[3]-u[1])*Q,0,0,w,h)});
 for(const n of['sDark','sLang','sDou'])cell(n,32,192,(w,h)=>{const u=UVS[n],B=big.width,Q=big.height;c.drawImage(big,u[0]*B,u[1]*Q,(u[2]-u[0])*B,(u[3]-u[1])*Q,0,0,w,h)});for(const n of['fan','page'])cell(n,n==='fan'?256:128,128,(w,h)=>{const u=UVS[n],B=big.width,Q=big.height;c.drawImage(big,u[0]*B,u[1]*Q,(u[2]-u[0])*B,(u[3]-u[1])*Q,0,0,w,h)});cell('flat',32,32,(w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h)});
 return cv}
const fuOn=()=>{const k={};for(const n in FU){k[n]=UVS[n];UVS[n]=FU[n]}return k};
/* ================= hats, buns, beards and baskets ================= */
const hd_=(F,x,y,z)=>{const h=F.J.head,N=F.N,S=F.sc;return[0,1,2].map(c=>h[c]+(N.R[c]*x+N.U[c]*y+N.F[c]*z)*S)},bd_=(F,x,y,z)=>{const h=F.J.chest,C=F.C,S=F.sc;return[0,1,2].map(c=>h[c]+(C.R[c]*x+C.U[c]*y+C.F[c]*z)*S)};
const dye_=k=>{const M=GL.M,q=hx(k);M.r=q[0]/255;M.g=q[1]/255;M.b=q[2]/255},plain_=()=>{const M=GL.M;M.r=M.g=M.b=1};
/* rings about the head: height, half width, half depth, shifted forward */
const crown_=(F,id,uv,rs,K=14)=>{GL.M.id=id;const h=F.J.head,N=F.N,S=F.sc;rs.forEach(([y,a,b=a,z=0],i)=>{for(let c=0;c<3;c++){LC[i*3+c]=h[c]+(N.U[c]*y+N.F[c]*z)*S;LA[i*3+c]=N.R[c];LB[i*3+c]=N.F[c]}RA[i]=a*S;RB[i]=b*S});loft(rs.length,K,uv)};
const bun_=(F,id,p,r,uv,sy=1)=>{GL.M.id=id;ball(hd_(F,...p),F.N.R,F.N.F,F.N.U,r*F.sc,uv,9,sy)};
const wisp_=(F,id,uv,ps,rs,K=6)=>{GL.M.id=id;ps.forEach((p,i)=>{pt(i,p);RA[i]=RB[i]=rs[i]*F.sc});frames(ps.length,0,0,1);loft(ps.length,K,uv)};
const MORE={
 yao(F){const U=UVS,M=GL.M,S=F.sc,C=F.C,sw=sin(F.t*1.7)*.4;M.sp=.2;bun_(F,50,[0,6.4,-7.2],4.8,U.white,.9);dye_('#7a4a2a');wisp_(F,51,U.flat,[hd_(F,-7,8.6,-8.4),hd_(F,7.4,5.6,-7.4)],[.9,.7],5);plain_();
  // a basket on her back, with the morning's picking in it
  M.id=52;M.sp=.15;[[-13,6.6],[-6,8.2],[3,9.4],[7,10],[7.4,8.6]].forEach(([y,r],i)=>{for(let c=0;c<3;c++){LC[i*3+c]=F.J.chest[c]+(C.U[c]*y-C.F[c]*(14.5+y*.08))*S;LA[i*3+c]=C.R[c];LB[i*3+c]=C.F[c]}RA[i]=r*S;RB[i]=r*.86*S});loft(5,12,U.basket);
  for(let i=0;i<7;i++){const a=i*.9,x=sin(a)*5.6,z=-14.5+cos(a)*4.6,h=11+(i*5%7);wisp_(F,53+i%3,U.leafy,[bd_(F,x*.6,3,z),bd_(F,x+sw,6+h*.5,z-1),bd_(F,x*1.7+sw*2,5+h,z-3-(i%3))],[1.2,3,.2],5)}
  dye_('#5a3a22');for(const s of[-1,1])wisp_(F,57,U.flat,[bd_(F,s*7,4.4,-7),bd_(F,s*7.4,7.6,0),bd_(F,s*6.6,3,7.4),bd_(F,s*7,-6,6.6)],[1.1,1.1,1.1,1],5);plain_()},
 shuo(F){const U=UVS,M=GL.M;M.sp=.25;dye_('#242c38');crown_(F,50,U.flat,[[2.6,9],[4,9.3],[11,8.8],[15.4,7.6,6.4,-.6],[15.6,.4]],10);plain_();dye_('#7fb5a0');bun_(F,51,[0,7.4,8.5],1.8,U.flat);dye_('#242c38');for(const s of[-1,1]){const w=sin(F.t*2+s)*1.2-F.wx*.012;wisp_(F,52,U.flat,[hd_(F,s*3,6,-8),hd_(F,s*3.6+w,-1,-10.4),hd_(F,s*4.4+w*2,-9,-11)],[1.5,1.7,1.9],5)}plain_();
  wisp_(F,53,U.ink,[hd_(F,0,-6.6,6.6),hd_(F,0,-10.6,8.4),hd_(F,sin(F.t*1.6)*.6,-16,8.2)],[2.2,1.8,.2],6)},
 tie(F){const U=UVS,M=GL.M,S=F.sc;M.sp=.2;crown_(F,50,U.red,[[1.6,8.9],[3,9.2],[5.4,8.8]],12);for(const s of[-1,1]){const w=sin(F.t*3+s)*1.4-F.wx*.016;wisp_(F,51,U.red,[hd_(F,s,3.4,-8.6),hd_(F,s*2.4+w,1,-13),hd_(F,s*3.6+w*2,-5,-15.4)],[1,1.4,1.7],5)}bun_(F,52,[0,9.6,-3.4],3.7,U.ink,1.1);
  M.id=53;const N=F.N,h=F.J.head;[[-3.6,6.4,3.4,4.4],[-8,6.8,4,5.4],[-13,5.2,3.2,5.8],[-17.6,1.4,1,5.2]].forEach(([y,a,b,z],i)=>{for(let c=0;c<3;c++){LC[i*3+c]=h[c]+(N.U[c]*y+N.F[c]*z)*S;LA[i*3+c]=N.R[c];LB[i*3+c]=N.F[c]}RA[i]=a*S;RB[i]=b*S});loft(4,9,U.ink);
  // the hammer
  const W=F.wd,o=F.J.haR;M.sp=.5;M.id=54;for(let i=0;i<4;i++){const k=lp(-9,30,i/3);for(let c=0;c<3;c++)LC[i*3+c]=o[c]+W[c]*k*S;RA[i]=RB[i]=1.9*S}frames(4,0,-1,.2);loft(4,7,U.sDou);const n=F.wn,Z=nrm(crs(W,n));M.id=55;M.sp=1.2;box_(mad3(o,W,29*S),W,n,Z,5*S,9.6*S,5*S,U.steel)},
 ran(F){const U=UVS,M=GL.M;M.sp=.3;for(const s of[-1,1]){bun_(F,50+(s>0),[s*6.6,8.2,-1.6],4.1,U.ink,1.05);dye_(s>0?'#dea62c':'#2a68ab');bun_(F,52,[s*5.4,5.4,-1.2],3.1,U.flat,.42);const w=sin(F.t*2.2+s)*1.5-F.wx*.015;wisp_(F,53,U.flat,[hd_(F,s*7,5.4,-3),hd_(F,s*9+w,-1,-4),hd_(F,s*9.4+w*2,-9,-4.4)],[.8,1.2,1.5],5);plain_()}dye_('#f2d27a');bun_(F,54,[6.2,4.4,5.8],1.5,U.flat);plain_()},
 cha(F){const U=UVS,M=GL.M,S=F.sc;M.sp=.12;dye_('#e8dcc0');crown_(F,50,U.flat,[[2.2,8.9],[4,9.4],[8,8.4],[10.6,5.2],[11.6,.4]],12);for(const s of[-1,1]){const w=sin(F.t*2+s)*.8;wisp_(F,51,U.flat,[hd_(F,s*1.6,3.6,-8.4),hd_(F,s*5+w,4.6,-12.4),hd_(F,s*8+w,1.6,-13.6)],[1.4,2.2,.6],5)}
  // the cloth he wipes the cups with
  for(const[a,b]of[[7.6,5],[-7.4,-6]])wisp_(F,52,U.flat,[bd_(F,-8,8.4,0),bd_(F,-8.6,6,a),bd_(F,-8.8,-5,b+(a>0?3:-3))],[2.6,2.8,3],4);dye_('#3f6a8a');wisp_(F,53,U.flat,[bd_(F,-8.8,-4,8.2),bd_(F,-8.8,-5.6,8.2)],[3.2,3.2],4);plain_()},
 zhang(F){const U=UVS,M=GL.M,S=F.sc;M.sp=.35;dye_('#241c2a');crown_(F,50,U.flat,[[2.4,9.1],[5.6,9.2],[9.4,7.4],[12,3.8],[12.8,.4]],12);dye_('#a9803f');crown_(F,51,U.flat,[[2,9],[2.2,9.6],[4.2,9.6],[4.4,9]],12);dye_('#c2261d');bun_(F,52,[0,13.6,0],2.1,U.flat);plain_();
  // the day's page
  const o=F.J.haL,C=F.C;M.id=54;M.sp=.2;box_(mad3(o,[F.f*.3,-1,.2],5*S),[F.f,0,.3],[0,-1,.25],[-.3*F.f,.25,1],6.5*S,8.6*S,1.3*S,U.page)}};
const GOWN=(n,o)=>({boot:'bootS',leg:'legS',torso:'t'+n,arm:'a'+n,face:'f'+n,rt:[8.6,7.8,8,9.4,9.6,4.2],skirt:{f:{nx:5,ny:6,len:36,w0:14,w1:22},b:{nx:6,ny:6,len:37,w0:21,w1:33},uv:'r'+n},wide:1,wuv:'r'+n,more:MORE[n.toLowerCase()],...o});
const FOLK={
 yao:()=>GOWN('Yao',{sc:.92,gourd:1}),shuo:()=>GOWN('Shuo',{sc:1.02,skirt:{f:{nx:5,ny:7,len:40,w0:14,w1:21},b:{nx:6,ny:7,len:41,w0:21,w1:31},uv:'rShuo'}}),
 tie:()=>GOWN('Tie',{sc:1.12,wide:0,rt:[10.2,9.4,9.8,11.4,11.9,5.2],ar:[7.4,6.8,5.8,5.2,5.4,4.8,4],skirt:{f:{nx:5,ny:6,len:33,w0:16,w1:22},b:{nx:5,ny:4,len:16,w0:20,w1:24},uv:'rTie'}}),
 ran:()=>GOWN('Ran',{sc:.94,wide:0,rt:[7.8,6.2,6.8,8.8,8.9,3.9],skirt:{f:{nx:5,ny:7,len:38,w0:13,w1:26},b:{nx:6,ny:7,len:39,w0:20,w1:38},uv:'rRan'}}),
 cha:()=>GOWN('Cha',{sc:1,wuv:'wCha',rt:[9.4,9.2,9,9.8,9.8,4.4],skirt:{f:{nx:5,ny:5,len:27,w0:15,w1:21},b:{nx:6,ny:5,len:28,w0:21,w1:28},uv:'rCha'}}),
 zhang:()=>GOWN('Zhang',{sc:.98,wuv:'rZhang',rt:[9,9,8.8,9.4,9.4,4.2]})};
const FP={
 yao:pose({y:38,hY:38,cY:48,cP:20,nY:30,nP:-8,aa:-40,ar:13,wr:0,ax:7,ay:-6,az:7,lx:13,ly:-13,lz:-2,px:-7,qx:8},GUARD),
 shuo:pose({y:42,hY:34,cY:46,cP:-2,nY:30,nP:2,aa:18,ar:15,wr:64,wt:0,ax:5,ay:3,az:8,lx:7,ly:-15,lz:-7,px:-7,qx:8},GUARD),
 tie:pose({y:41,hY:36,cY:46,cP:8,nY:32,nP:4,aa:-62,ar:17,wr:-78,wt:-8,ax:2,ay:-3,az:9,lx:14,ly:-6,lz:-4,px:-11,qx:12},GUARD),
 ran:pose({y:41,hY:36,cY:50,cP:4,nY:34,nP:-6,aa:-52,ar:12,wr:0,ax:8,ay:-5,az:6,lx:12,ly:-9,lz:-2,px:-7,qx:7},GUARD),
 cha:pose({y:41,hY:38,cY:50,cP:8,nY:34,aa:-24,ar:15,wr:0,ax:6,ay:-2,az:7,lx:16,ly:-4,lz:-3,px:-8,qx:9},GUARD),
 zhang:pose({y:41,hY:40,cY:52,cP:4,nY:34,nP:6,aa:-28,ar:14,wr:0,ax:5,ay:-4,az:7,lx:14,ly:-9,lz:-2,px:-7,qx:8},GUARD)};
const FPEN={shuo:'shan'};
/* what their hands are busy with, a little of it at a time */
const BUSY={
 tie(q,t){if(!q.anv)return;const u=(T+q.ph)%5.6,k=u<3.3?(u%1.1)/1.1:0;if(u>=3.3||q.s)return;const up=k<.52?ss(0,.52,k):k<.64?1-(k-.52)/.12:0;t[PX.aa]+=lp(18,-74,up);t[PX.wr]+=lp(16,-34,up);t[PX.cP]+=lp(9,-3,up);if(q.k0<.64&&k>=.64&&q.anv){const x=q.anv,y=q.y-42;if(abs(P.x-x)<620){SND.play('clash',.10,1.5+Math.random()*.2,pan(x),.3);for(let i=0;i<9;i++)FX.add({s:'line',x,y,vx:rnd(-190,190),vy:-rnd(60,250),g:700,k0:rnd(.10,.22),k1:.02,ky:1,l:rnd(.2,.5),c:HX('#ffcf7a'),vel:1,z:1})}}q.k0=k},
 ran(q,t){const a=T*2.1+q.ph;t[PX.ax]+=4*cos(a);t[PX.ay]+=2.4*sin(a);t[PX.aa]+=9*sin(a);t[PX.cP]+=2*sin(a)},
 yao(q,t){const u=(T*1.6+q.ph)%1,k=u<.6?ss(0,.6,u):1-(u-.6)/.4;t[PX.ay]-=5*k;t[PX.aa]-=10*k},
 shuo(q,t,F){F.fo+=((q.s?1:.12)-F.fo)*.12;const a=T*5.2;if(q.s)t[PX.wr]+=12*sin(a)},
 zhang(q,t){const a=T*7+q.ph;if((T+q.ph)%4<2.2){t[PX.ax]+=1.6*sin(a);t[PX.ay]+=1.2*sin(a*1.7)}},
 cha(q,t){const a=T*3+q.ph;t[PX.ax]+=5*sin(a);t[PX.aa]+=6*sin(a)}};
/* what they say when he comes near. never the same thing twice running */
const TALK={
 yao:['山里的草，认得就是药，不认得就是草。','慢点喝，烫。','毕方落过的林子，灰都能止血。','你这伤，是自己撞上去的吧。','腿上使劲，别拿脸接刀。'],
 shuo:['上回书说到哪儿了？','山有兽焉，后面那句最要紧。','路分两条，讲给人听的总是难走的那条。','打不过的，先记下来，回头写进书里。','断头路的尽头，才有故事。'],
 tie:['笔杆子断了也别扔，我能接。','铜要烧到发白，人也一样。','好兵器不挑人，挑的是手。','这把轻了，给你添二两。'],
 ran:['想穿什么颜色，先问山里那几位借。','血洗得掉，墨洗不掉。','红的显眼，挨打也显眼。','晾三天，比新的还好看。'],
 cha:['刚沏的，不要钱。','往前就没有茶喝了。','上一位客官，也往那幅画里走了。','刀放下，手暖一暖。'],
 zhang:['寄回家的，才是你的。','铜钱揣在身上，人倒了就散了。','当九给十三，一文不多要。','小本买卖，概不赊账。']};
const folk=(L,k,x,y,f=-1,o={})=>{if(!DRESS['n_'+k])DRESS['n_'+k]=FOLK[k]();const F=new Figure('n_'+k,FPEN[k]?'brush':'none',FPEN[k]||'lang');F.f=f;F.snap(FP[k]);F.x=x;F.y=y;const q={k,F,x,y,s:null,st:0,i:-1,cd:0,ph:Math.random()*9,...o};(L.folk=L.folk||[]).push(q);return q};
function folkStep(h){for(const q of L.folk||[]){const F=q.F,d=abs(P.x-q.x);if(d>1100||abs(P.y-q.y)>700)continue;const t=F.T;idlePose(t,T+q.ph,{p:FP[q.k]});if(q.cage){t[PX.y]-=9;t[PX.cP]+=16;t[PX.nP]-=10}else if(BUSY[q.k])BUSY[q.k](q,t,F);if(d<420&&d>16&&sgn(P.x-q.x)!==F.f&&!q.cage)F.turn();F.update(h,q.x,q.y,F.f,t,{wind:8});
 if(q.s){q.st+=h;if(q.st>q.sl){q.s=null;q.cd=6}}else if((q.cd-=h)<0&&d<190&&abs(P.y-q.y)<120&&!q.mute&&TALK[q.k]&&st==='play'&&!L.folk.some(o=>o.s)){const a=TALK[q.k];let i=Math.random()*a.length|0;if(i===q.i)i=(i+1)%a.length;q.i=i;sayFolk(q,q.cage?'解开，快解开。':a[i])}
 if(q.go!==undefined&&(q.go-=h)<0){puffAt(q.x,q.y-50);puffAt(q.x,q.y-70);SND.play('paper',.6);q.gone=1}}
 if(L.folk&&L.folk.some(q=>q.gone))L.folk=L.folk.filter(q=>!q.gone)}
const sayFolk=(q,s)=>{q.s=s;q.st=0;q.sl=2.2+s.length*.13};
/* words over a head, on a slip of paper */
function slip_(s){const k='slip|'+s;let t=TXT.get(k);if(t){t.use=performance.now();return t}const K=2,c=mk(4,4),q=c.getContext('2d'),F='600 16.5px "Noto Serif SC","Songti SC","STSong",serif';q.font=F;const w=Math.ceil(q.measureText(s).width)+38,h=36;c.width=w*K;c.height=(h+12)*K;q.scale(K,K);q.fillStyle='rgba(243,231,202,.97)';q.fillRect(0,1,w,h-2);q.fillStyle='#263a4a';q.fillRect(0,1,6,h-2);q.fillRect(w-6,1,6,h-2);q.beginPath();q.moveTo(w/2-7,h-2);q.lineTo(w/2+7,h-2);q.lineTo(w/2,h+10);q.fillStyle='rgba(243,231,202,.97)';q.fill();q.font=F;q.textAlign='center';q.textBaseline='middle';q.fillStyle=INK;q.fillText(s,w/2,h/2+.5);t={t:GL.tex(c,{lod:1}),x:-w/2,y:-h-10,w,h:h+12,use:performance.now()};TXT.set(k,t);return t}
function folkDraw(x0,x1){for(const q of L.folk)if(q.s&&q.x>x0-60&&q.x<x1+60){const a=max(0,min(1,q.st*7)*min(1,(q.sl-q.st)*4)),t=slip_(q.s),x=cl(q.x,x0+t.w/2+12,x1-t.w/2-12);GL.putr(t,x,q.y-(q.cage?150:q.k==='cha'||q.k==='yao'&&L.sc==='ting'?112:106)*q.F.sc-(1-a)*7,0,1,1,a)}}
