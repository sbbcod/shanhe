'use strict';
/* ---- the two giants of the second act. they were soldiers in bigger clothes; now each has a sheet of skin of its own
   and a body built by hand. the sheet carries every name the ordinary one does, so weapons and cloth come along ---- */
const GU={};let GSK=null,GSC=null;const JU={xing:1,general:1};
function juSkin(){if(GSK)return GSK;const NX=2048,NY=1024,cv=document.createElement('canvas');cv.width=NX;cv.height=NY;const c=cv.getContext('2d');
 const cell=(n,x,y,w,h,fn,p=3)=>{if(n)GU[n]=[(x+p)/NX,(y+p)/NY,(x+w-p)/NX,(y+h-p)/NY];c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);seed(x*3+y*7+11);fn(w,h);c.restore()};
 const grad=(x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(([k,q])=>g.addColorStop(k,q));return g};
 const spot=(w,h,n,cs,a,s0,s1)=>{for(let i=0;i<n;i++){c.fillStyle=rgba(cs[R()*cs.length|0],a*rr(.4,1));c.beginPath();c.ellipse(rr(0,w),rr(0,h),rr(s0,s1),rr(s0,s1)*rr(.35,1),rr(0,3),0,7);c.fill()}};
 const weave=(w,h,a=.07)=>{c.fillStyle=`rgba(0,0,0,${a})`;for(let y=0;y<h;y+=3)c.fillRect(0,y,w,1);c.fillStyle=`rgba(255,240,220,${a*.7})`;for(let x=0;x<w;x+=3)c.fillRect(x,0,1,h)};
 const folds=(w,h,n,a)=>{for(let i=0;i<n;i++){const x=rr(0,w),b=rr(w*.03,w*.12),g=c.createLinearGradient(x-b,0,x+b,0),d=R()<.6;g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,d?`rgba(10,2,8,${a})`:`rgba(255,225,200,${a*.7})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-b,-2,2*b,h+4)}};
 const curl=(x,y,r,d,col,lw,n=2,a0=0)=>{c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.beginPath();for(let i=0;i<=40;i++){const u=i/40,g=a0+u*n*TAU,q=r*(1-u*.88);c.lineTo(x+cos(g*d)*q,y+sin(g*d)*q)}c.stroke()};
 const L=(p,w,col,a=.8,k=k=>.35+sin(PI*k))=>stroke(c,p,w,col,a,{seed:p.length*7+(p[0][0]|0),pr:k});
 // square thunder scroll, cut in and gilded
 const lei=(x,y,s,d,col,lw)=>{c.strokeStyle=col;c.lineWidth=lw;c.lineJoin='miter';c.beginPath();[[0,0],[1,0],[1,1],[0,1],[0,.28],[.72,.28],[.72,.72],[.3,.72],[.3,.5]].forEach(([a,b],i)=>{const X=x+(d>0?a:1-a)*s,Y=y+b*s;i?c.lineTo(X,Y):c.moveTo(X,Y)});c.stroke()};
 const SK=[[0,'#5f2d1c'],[.16,'#84452a'],[.34,'#b46a40'],[.5,'#cd8653'],[.66,'#b46a40'],[.84,'#84452a'],[1,'#5f2d1c']];
 /* 刑天's trunk, neck at the top; the middle column is his front, and his front is his face */
 cell('xing',0,0,512,384,(w,h)=>{c.fillStyle=grad(0,0,w,0,SK);c.fillRect(0,0,w,h);spot(w,h,110,['#dc9c69','#77391f','#a85a34'],.16,8,40);const m=w/2,Y=v=>v*h;
  c.fillStyle=grad(0,0,0,Y(.16),[[0,'#4a120e'],[.5,'#7c2a1c'],[1,'rgba(124,42,28,0)']]);c.fillRect(0,0,w,Y(.16));
  for(const s of[-1,1]){const X=q=>m+s*q;
   // muscle: collar, breast, ribs, flank
   L([[X(6),Y(.25)],[X(50),Y(.23)],[X(112),Y(.27)]],6,'#5c2a18',.6);L([[X(4),Y(.34)],[X(3),Y(.48)]],6,'#5c2a18',.6);
   L([[X(5),Y(.50)],[X(40),Y(.535)],[X(84),Y(.50)],[X(108),Y(.40)]],8,'#4a1f12',.72);for(let i=0;i<4;i++)L([[X(78+i*5),Y(.55+i*.042)],[X(100+i*3),Y(.535+i*.042)],[X(120),Y(.50+i*.045)]],5,'#5a2817',.55);
   for(let i=0;i<4;i++)L([[X(84+i*4),Y(.565+i*.042)],[X(104+i*2),Y(.548+i*.042)]],2.4,'#eeb27e',.4);
   // folds the great mouth pulls down with it
   L([[X(16),Y(.52)],[X(58),Y(.58)],[X(80),Y(.68)],[X(74),Y(.80)]],7,'#4d2013',.62);L([[X(20),Y(.525)],[X(64),Y(.59)],[X(88),Y(.69)]],2.6,'#eeb27e',.35);
   L([[X(90),Y(.62)],[X(102),Y(.72)],[X(92),Y(.84)]],5,'#5a2817',.45);
   // war paint: a black flame round the eye, edged in bone, blowing up and out over the shoulder
   const fl=(k,q)=>{c.beginPath();c.moveTo(X(7-k),Y(.455)+k);c.bezierCurveTo(X(16),Y(.505)+k,X(56),Y(.505)+k,X(70+k),Y(.42));c.bezierCurveTo(X(80),Y(.40),X(98),Y(.37),X(126+k*2),Y(.255)-k);c.bezierCurveTo(X(104),Y(.300)-k,X(92),Y(.290)-k,X(98),Y(.215)-k*2);c.bezierCurveTo(X(80),Y(.275)-k,X(66),Y(.272)-k,X(64),Y(.215)-k*2);c.bezierCurveTo(X(54),Y(.290)-k,X(30),Y(.33)-k,X(7-k),Y(.375)-k);c.closePath();c.fillStyle=q;c.fill()};
   fl(5.5,'#efe0c0');fl(2.8,'#b3261a');fl(0,'#17100f');
   // the back and the sides carry clouds and thunder
   for(let i=0;i<3;i++){const y=Y(.36+i*.17),x=X(162+(i%2)*10);curl(x,y,17,s,'#1c1110',7,1.7);curl(x,y,17,s,'#c9341e',2.6,1.7);L([[x+s*16,y],[x+s*30,y+20],[x+s*22,y+44]],8,'#1c1110',.9);L([[x+s*16,y+1],[x+s*29,y+20],[x+s*22,y+40]],2.6,'#c9341e',.9)}
   for(let i=0;i<7;i++)lei(X(206)-(s<0?0:15),Y(.26)+i*32,15,s,'rgba(24,14,12,.85)',4);
   L([[X(206),Y(.20)],[X(176),Y(.24)],[X(150),Y(.34)]],7,'#4a1f12',.5)}
  L([[2,Y(.2)],[2,h]],10,'#3c1a10',.7);L([[w-2,Y(.2)],[w-2,h]],10,'#3c1a10',.7);
  // old wounds
  for(const[a,b,d,e]of[[.36,.60,.41,.66],[.63,.34,.68,.29],[.60,.88,.67,.84]]){L([[a*w,b*h],[d*w,e*h]],5,'#f0b890',.75);for(let i=0;i<4;i++){const x=lp(a,d,.2+i*.2)*w,y=lp(b,e,.2+i*.2)*h;L([[x-4,y-6],[x+4,y+6]],2.4,'#5a2414',.75,()=>1)}}});
 /* an arm: shoulder at the top, wrist at the foot */
 cell('bare',512,0,256,384,(w,h)=>{c.fillStyle=grad(0,0,w,0,[[0,'#8c4a2c'],[.25,'#bd7446'],[.5,'#d28b58'],[.75,'#bd7446'],[1,'#8c4a2c']]);c.fillRect(0,0,w,h);spot(w,h,60,['#e2a470','#7a3c22'],.18,6,30);
  for(let k=0;k<2;k++){const x0=k*w/2;L([[x0+4,h*.30],[x0+w*.24,h*.36],[x0+w*.46,h*.29]],7,'#5a2817',.6);L([[x0+w*.12,h*.40],[x0+w*.10,h*.50],[x0+w*.16,h*.58]],5,'#5a2817',.45);L([[x0+w*.34,h*.38],[x0+w*.38,h*.50],[x0+w*.32,h*.58]],5,'#5a2817',.45);
   // cloud and thunder on the shoulder
   for(const[a,b,r,d]of[[.13,.10,20,1],[.36,.13,19,-1],[.25,.225,15,1]]){curl(x0+w*a,h*b,r,d,'#1a100f',8,1.7);curl(x0+w*a,h*b,r,d,'#c9341e',2.8,1.7)}}
  for(let i=0;i<9;i++)lei(i*28.6+4,h*.425,19,i%2?1:-1,'rgba(26,14,12,.88)',4.6);c.fillStyle='#1a100f';c.fillRect(0,h*.405,w,4);c.fillRect(0,h*.492,w,4)});
 /* 'gen' is a war skirt here: tiger hide over cinnabar, bronze along the hem; its lining sits one column on */
 cell('gen',768,0,256,384,(w,h)=>{c.fillStyle=grad(0,0,0,h,[[0,'#3a1512'],[.5,'#6d1d16'],[1,'#8e271b']]);c.fillRect(0,0,w,h);folds(w,h,12,.26);weave(w,h,.08);
  for(let i=0;i<5;i++){const x=(i+.5)*w/5;c.fillStyle=grad(x-22,0,x+22,0,[[0,'#8f5a20'],[.3,'#dc9a4a'],[.6,'#f0bc74'],[1,'#8f5a20']]);c.beginPath();c.moveTo(x-22,0);c.lineTo(x+22,0);c.lineTo(x+20,h*.58);c.lineTo(x+6,h*.66);c.lineTo(x,h*.74);c.lineTo(x-8,h*.65);c.lineTo(x-20,h*.57);c.closePath();c.fill();c.strokeStyle='#24140e';c.lineWidth=3;c.stroke();for(let j=0;j<6;j++)for(const s of[-1,1])L([[x+s*21,18+j*36],[x+s*9,26+j*36],[x+s*3,38+j*36]],8,'#1d1210',.9,k=>1.1-k)}
  c.fillStyle=grad(0,h*.86,0,h,[[0,'#6f8f78'],[.5,'#35584b'],[1,'#1d3029']]);c.fillRect(0,h*.86,w,h*.12);for(let i=0;i<12;i++)lei(i*21.6+2,h*.882,15,i%2?1:-1,'#e2bd68',2.4);c.fillStyle='#e2bd68';c.fillRect(0,h*.855,w,4);c.fillRect(0,h*.975,w,5)});
 cell(0,1024,0,256,384,(w,h)=>{c.fillStyle=grad(0,0,0,h,[[0,'#1f0c0d'],[1,'#4a1512']]);c.fillRect(0,0,w,h);folds(w,h,12,.3);weave(w,h,.09);c.fillStyle='#b98a3e';c.fillRect(0,h-12,w,5)});
 /* thigh of rough cloth, shin of bronze */
 cell('legG',1280,0,256,384,(w,h)=>{c.fillStyle=grad(0,0,w,0,[[0,'#2a1012'],[.5,'#5a1c18'],[1,'#2a1012']]);c.fillRect(0,0,w,h);folds(w,h*.5,12,.3);weave(w,h*.5,.09);for(let i=0;i<6;i++)L([[rr(0,w*.4),rr(20,h*.44)],[w*.5,rr(30,h*.46)],[rr(w*.6,w),rr(20,h*.44)]],5,'#1a0a0c',.5);
  c.fillStyle=grad(0,0,w,0,[[0,'#24423a'],[.25,'#5f8f78'],[.5,'#a9c9a8'],[.75,'#4d7a66'],[1,'#24423a']]);c.fillRect(0,h*.50,w,h*.5);spot(w,h,0,[],0,0,0);c.save();c.beginPath();c.rect(0,h*.5,w,h*.5);c.clip();for(let i=0;i<34;i++){c.fillStyle=rgba(['#2b473d','#93c6a8','#8a7430'][i%3],.22);c.beginPath();c.ellipse(rr(0,w),rr(h*.5,h),rr(4,18),rr(3,9),rr(0,3),0,7);c.fill()}for(const x of[w*.5]){curl(x-26,h*.62,15,1,'#132019',5);curl(x+26,h*.62,15,-1,'#132019',5);curl(x-26,h*.62,15,1,'#e2bd68',2.2);curl(x+26,h*.62,15,-1,'#e2bd68',2.2);L([[x,h*.56],[x,h*.94]],6,'#132019',.8);L([[x,h*.56],[x,h*.94]],2.4,'#e2bd68',.9)}for(let i=0;i<9;i++)lei(i*29+4,h*.80,18,i%2?1:-1,'#e2bd68',2.2);c.restore();c.fillStyle='#e2bd68';for(const y of[.50,.755,.90,.975])c.fillRect(0,h*y,w,5)});
 cell('flag',1536,0,256,256,(w,h)=>{c.fillStyle=grad(0,0,w,0,[[0,'#7d1c18'],[1,'#ab2a1e']]);c.fillRect(0,0,w,h);folds(w,h,10,.24);weave(w,h,.08);c.strokeStyle='#d9ab55';c.lineWidth=9;c.strokeRect(10,10,w-20,h-20);c.fillStyle='#17141a';c.font='156px "Ma Shan Zheng",KaiTi,serif';c.textAlign='center';c.textBaseline='middle';c.fillText('黎',w/2,h/2+6)});
 cell(0,1792,0,256,256,(w,h)=>{c.fillStyle='#5a1411';c.fillRect(0,0,w,h);folds(w,h,10,.3)});
 cell('bootS',1536,256,256,128,(w,h)=>{c.fillStyle=grad(0,0,0,h,[[0,'#2b2226'],[1,'#120d10']]);c.fillRect(0,0,w,h);spot(w,h,30,['#4a3a38','#0a080a'],.5,5,20);for(let i=0;i<7;i++)L([[rr(0,60),rr(0,h)],[w/2,rr(0,h)],[rr(w-60,w),rr(0,h)]],4,'#8a5a3a',.4)});
 cell('hand',1792,256,128,128,(w,h)=>{c.fillStyle='#c98250';c.fillRect(0,0,w,h);spot(w,h,16,['#8a4a2c','#e6ab78'],.3,6,18)});
 cell('flat',1920,256,64,64,(w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h)},8);
 cell('gum',1984,256,64,64,(w,h)=>{const g=c.createRadialGradient(w/2,h/2,2,w/2,h/2,w*.6);g.addColorStop(0,'#0c0304');g.addColorStop(.6,'#2a0808');g.addColorStop(1,'#6e1712');c.fillStyle=g;c.fillRect(0,0,w,h)},4);
 cell('lip',1920,320,128,64,(w,h)=>{c.fillStyle=grad(0,0,w,0,[[0,'#3a100c'],[.5,'#a5402c'],[1,'#3a100c']]);c.fillRect(0,0,w,h);for(let i=0;i<20;i++)L([[rr(0,w),0],[rr(0,w),h]],2.4,'#4a1410',.4)});
 /* cast bronze gone green, thunder cut into every band */
 cell('bron',0,384,256,320,(w,h)=>{c.fillStyle=grad(0,0,w,0,[[0,'#2c4d42'],[.22,'#6b9c84'],[.5,'#b4cfa8'],[.78,'#5f8a75'],[1,'#2c4d42']]);c.fillRect(0,0,w,h);spot(w,h,90,['#2b473d','#93c6a8','#8a7430','#b0903f'],.26,4,20);
  // a beast's stare in the middle band
  for(const s of[-1,1]){const x=w/2+s*46;c.fillStyle='#12201b';c.beginPath();c.ellipse(x,h*.44,34,21,s*-.25,0,7);c.fill();c.fillStyle='#e2bd68';c.beginPath();c.ellipse(x,h*.44,25,14,s*-.25,0,7);c.fill();c.fillStyle='#8f1f1a';c.beginPath();c.arc(x,h*.44,8.5,0,7);c.fill();c.fillStyle='#120a08';c.beginPath();c.arc(x,h*.44,4,0,7);c.fill();for(const[o,q,lw]of[[2,'#12201b',8],[0,'#e2bd68',3.4]]){curl(x+s*34,h*.30+o,22,s,q,lw,1.7,PI);curl(x+s*20,h*.62+o,20,-s,q,lw,1.6)}}
  for(const[q,lw]of[['#12201b',10],['#e2bd68',4]]){c.strokeStyle=q;c.lineWidth=lw;c.lineCap='round';c.beginPath();c.moveTo(w/2,h*.22);c.lineTo(w/2,h*.56);c.moveTo(w/2-16,h*.60);c.quadraticCurveTo(w/2,h*.70,w/2+16,h*.60);c.stroke()}
  for(const y of[.02,.80])for(let i=0;i<9;i++){lei(i*29+5,h*y+7,20,i%2?1:-1,'rgba(12,24,20,.9)',5);lei(i*29+4,h*y+6,20,i%2?1:-1,'#e2bd68',2.2)}for(const y of[0,.125,.775,.90,.985]){c.fillStyle='rgba(12,24,20,.9)';c.fillRect(0,h*y,w,7);c.fillStyle='#e2bd68';c.fillRect(0,h*y+1.6,w,3)}});
 /* the shield, unrolled: boss at the top, rim at the foot, once round across */
 cell('shd',256,384,384,320,(w,h)=>{c.fillStyle=grad(0,0,0,h,[[0,'#d9b45e'],[.10,'#c7dcb8'],[.26,'#6b9c84'],[.62,'#3b6355'],[.86,'#24423a'],[1,'#16271f']]);c.fillRect(0,0,w,h);spot(w,h,120,['#2b473d','#93c6a8','#8a7430','#1b2f28'],.24,4,24);
  for(let i=0;i<16;i++){const x=i*24;lei(x+3,h*.70,18,i%2?1:-1,'rgba(12,24,20,.95)',5);lei(x+2,h*.70-1,18,i%2?1:-1,'#e2bd68',2.2)}for(let i=0;i<8;i++){const x=(i+.5)*48;for(const[o,q,lw]of[[1.5,'rgba(12,24,20,.95)',7],[0,'#e2bd68',2.8]]){curl(x,h*.44+o,17,i%2?1:-1,q,lw,1.8);L([[x+16,h*.44+o],[x+24,h*.54],[x+14,h*.60]],lw+1,q,.95)}}
  for(const y of[.185,.30,.62,.80,.93]){c.fillStyle='rgba(12,24,20,.95)';c.fillRect(0,h*y,w,9);c.fillStyle='#e2bd68';c.fillRect(0,h*y+2,w,4)}for(let i=0;i<24;i++){c.fillStyle='#e2bd68';c.beginPath();c.arc(i*16+8,h*.868,4.4,0,7);c.fill()}
  // it has been hit before
  for(let i=0;i<9;i++){const x=rr(0,w),y=rr(h*.25,h*.9);L([[x,y],[x+rr(-40,40),y+rr(-30,30)]],3.4,i%2?'#e9f2dc':'#0f1a15',.7,k=>1.2-k)}});
 /* 戚: one face of the axe to each half, the far half mirrored. shaft at the top, edge at the foot */
 cell('yue',640,384,384,320,(w,h)=>{for(const k of[0,1]){c.save();if(k){c.translate(w,0);c.scale(-1,1)}const W_=w/2;c.beginPath();c.rect(0,0,W_,h);c.clip();c.fillStyle=grad(0,0,0,h,[[0,'#24423a'],[.30,'#4f7f6b'],[.62,'#8fb795'],[.74,'#c9c08a'],[.80,'#e9e2c4'],[.90,'#ffffff'],[1,'#c4c6c0']]);c.fillRect(0,0,W_,h);for(let i=0;i<46;i++){c.fillStyle=rgba(['#1f372f','#a8d0b0','#8a7430'][i%3],.22);c.beginPath();c.ellipse(rr(0,W_),rr(0,h*.72),rr(4,20),rr(3,10),rr(0,3),0,7);c.fill()}
   const m=W_/2;for(const s of[-1,1]){const x=m+s*36;c.fillStyle='#0e1814';c.beginPath();c.ellipse(x,h*.40,25,15,s*.30,0,7);c.fill();c.fillStyle='#e2bd68';c.beginPath();c.arc(x,h*.40,10,0,7);c.fill();c.fillStyle='#8f1f1a';c.beginPath();c.arc(x,h*.40,5,0,7);c.fill();for(const[q,lw]of[['#0e1814',9],['#e2bd68',3.4]]){curl(x+s*24,h*.22,18,s,q,lw,1.6,PI);L([[m+s*8,h*.30],[x,h*.29],[x+s*30,h*.34]],lw,q,.95)}}
   // the mouth is cut right through, teeth left standing
   c.fillStyle='#0e1814';c.beginPath();c.moveTo(m-52,h*.52);c.quadraticCurveTo(m,h*.49,m+52,h*.52);c.quadraticCurveTo(m,h*.70,m-52,h*.52);c.fill();c.fillStyle='#cfe0b8';for(let i=0;i<7;i++){const x=m-42+i*14;c.beginPath();c.moveTo(x-6,h*.512);c.lineTo(x+6,h*.512);c.lineTo(x,h*.56);c.fill()}c.strokeStyle='#e2bd68';c.lineWidth=3.4;c.beginPath();c.moveTo(m-52,h*.52);c.quadraticCurveTo(m,h*.49,m+52,h*.52);c.quadraticCurveTo(m,h*.70,m-52,h*.52);c.stroke();
   c.fillStyle='#0e1814';c.fillRect(0,h*.735,W_,8);c.fillStyle='#e2bd68';c.fillRect(0,h*.735+2,W_,3.4);for(let i=0;i<22;i++)L([[rr(0,W_),h],[rr(0,W_),h*rr(.78,.92)]],2,'#7d8288',.4,k=>1-k);c.restore()}});
 const hair=cs=>(w,h)=>{c.fillStyle=cs[0];c.fillRect(0,0,w,h);for(let i=0;i<90;i++){const x=rr(0,w);stroke(c,[[x,-4],[x+rr(-5,5),h*.5],[x+rr(-8,8),h+4]],rr(1.4,4.6),cs[1+(R()*(cs.length-1)|0)],rr(.3,.85),{seed:i,pr:()=>1})}};
 cell('ink',1024,384,128,320,(w,h)=>{hair(['#141014','#322a30','#08060a','#4c424a','#1f1a20'])(w,h);c.fillStyle=grad(0,h*.55,0,h,[[0,'rgba(160,36,24,0)'],[1,'rgba(196,48,28,.95)']]);c.fillRect(0,0,w,h)});
 cell('sDark',1152,384,64,320,(w,h)=>{c.fillStyle=grad(0,0,w,0,[[0,'#150e10'],[.3,'#3c2a28'],[.55,'#6a4c40'],[1,'#150e10']]);c.fillRect(0,0,w,h);for(let i=0;i<26;i++){c.fillStyle=i%2?'#8f1f1a':'#4a1310';c.save();c.translate(0,i*13);c.transform(1,.22,0,1,0,0);if(i<11||i>17)c.fillRect(-2,-8,w+4,8);c.restore()}});
 cell('horn',1216,384,128,320,(w,h)=>{c.fillStyle=grad(0,0,0,h,[[0,'#2b2320'],[.40,'#6d5c48'],[.75,'#c9b894'],[1,'#f3ead0']]);c.fillRect(0,0,w,h);for(let i=0;i<22;i++){c.fillStyle='rgba(34,24,18,.45)';c.fillRect(0,i*14.6,w,4);c.fillStyle='rgba(255,244,214,.25)';c.fillRect(0,i*14.6+4,w,2)}});
 cell('steel',1344,384,64,320,(w,h)=>{c.fillStyle=grad(0,0,w,0,[[0,'#5d626b'],[.25,'#b9bdc2'],[.5,'#f7f6f0'],[.75,'#a4a8ae'],[1,'#5d626b']]);c.fillRect(0,0,w,h);for(let i=0;i<70;i++){c.fillStyle=`rgba(${R()<.5?'255,255,255':'40,44,56'},${rr(.05,.2)})`;c.fillRect(0,rr(0,h),w,rr(.6,2))}});
 cell('gv',1472,384,128,320,(w,h)=>{for(const k of[0,1]){c.save();if(k){c.translate(w,0);c.scale(-1,1)}const W_=w/2;c.beginPath();c.rect(0,0,W_,h);c.clip();c.fillStyle=grad(0,0,W_,0,[[0,'#24423a'],[.30,'#6b9c84'],[.36,'#e2bd68'],[.40,'#5d626b'],[.62,'#a9adb4'],[.80,'#d8dadb'],[.86,'#ffffff'],[1,'#ffffff']]);c.fillRect(0,0,W_,h);for(let i=0;i<13;i++){lei(4,i*25+5,15,i%2?1:-1,'#0e1814',3.4);lei(4,i*25+4,15,i%2?1:-1,'#e2bd68',1.7)}c.strokeStyle='rgba(90,96,106,.8)';c.lineWidth=1.8;c.beginPath();for(let y=0;y<=h;y+=4)c.lineTo(W_*.80+3*sin(y*.12)+1.5*sin(y*.31),y);c.stroke();for(let i=0;i<30;i++)L([[W_*.42,rr(0,h)],[W_*.8,rr(0,h)]],1.2,'#50555e',.25);c.restore()}});
 cell('gold',1408,384,64,320,(w,h)=>{c.fillStyle=grad(0,0,w,0,[[0,'#7a5320'],[.3,'#d9ab55'],[.5,'#fbe7a8'],[.75,'#c08c3c'],[1,'#7a5320']]);c.fillRect(0,0,w,h);spot(w,h,40,['#8f6426','#fff2c0'],.25,3,12)});
 // an eye wrapped round a ball: the middle looks at you
 const eye=(w,h,ir,pu)=>{c.fillStyle='#f4e9d2';c.fillRect(0,0,w,h);for(let i=0;i<26;i++){const a=rr(0,TAU),r0=rr(34,60);L([[w/2+cos(a)*r0,h/2+sin(a)*r0*.9],[w/2+cos(a)*(r0*.72)+rr(-4,4),h/2+sin(a)*r0*.7],[w/2+cos(a)*24,h/2+sin(a)*24]],2.4,'#b3261a',.55,k=>1-k*.8)}const g=c.createRadialGradient(w/2,h/2,3,w/2,h/2,27);ir.forEach(([k,q])=>g.addColorStop(k,q));c.fillStyle='#1a0c0a';c.beginPath();c.arc(w/2,h/2,28,0,7);c.fill();c.fillStyle=g;c.beginPath();c.arc(w/2,h/2,24.5,0,7);c.fill();for(let i=0;i<22;i++){const a=i/22*TAU;c.strokeStyle='rgba(120,30,12,.55)';c.lineWidth=1.4;c.beginPath();c.moveTo(w/2+cos(a)*9,h/2+sin(a)*9);c.lineTo(w/2+cos(a)*23,h/2+sin(a)*23);c.stroke()}c.fillStyle='#0a0506';c.beginPath();c.ellipse(w/2,h/2,pu[0],pu[1],0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.ellipse(w/2-8,h/2-10,5,3.6,-.5,0,7);c.fill()};
 cell('eye',1600,384,256,160,(w,h)=>eye(w,h,[[0,'#ffe9a0'],[.45,'#f0a030'],[1,'#b8361a']],[7.4,9.4]));
 cell('ivory',1600,544,128,160,(w,h)=>{c.fillStyle=grad(0,0,0,h,[[0,'#a8865a'],[.35,'#e9d9b0'],[1,'#fffaf0']]);c.fillRect(0,0,w,h);for(let i=0;i<16;i++)L([[rr(0,w),0],[rr(0,w),h]],1.8,'#8a6a40',.35)});
 cell('red',1728,544,128,160,hair(['#b3231a','#d9402c','#7d120f','#ef6a4c','#8e1512']));
 cell('fire',1856,384,192,320,(w,h)=>{c.fillStyle=grad(0,0,0,h,[[0,'#ffe9a8'],[.16,'#ffb040'],[.36,'#e04a22'],[.62,'#6a1410'],[.80,'#1a0e12'],[1,'#120c10']]);c.fillRect(0,0,w,h);for(let i=0;i<46;i++){const x=rr(0,w);L([[x,h],[x+rr(-12,12),h*.5],[x+rr(-16,16),rr(0,h*.3)]],rr(3,9),['#1a0e12','#ff8a30','#ffd070','#3a0e10'][i%4],rr(.2,.5),k=>1-k*.9)}});
 /* ---- third row: 蚩尤. iron leaves laced in red, a robe of fire, a copper head with an iron brow ---- */
 const leaf=(w,h,pw,ph,y0,y1,cs,lace)=>{for(let j=Math.ceil((y1-y0)/ph);j>=0;j--)for(let i=-1;i<=w/pw;i++){const x=i*pw+(j%2)*pw*.5,y=y0+j*ph;if(y>y1)continue;const q=R();c.fillStyle=grad(x,y,x+pw,y+ph,[[0,cs[q<.25?1:0]],[.55,cs[2]],[1,cs[3]]]);c.beginPath();c.moveTo(x+1,y-3);c.lineTo(x+pw-1,y-3);c.lineTo(x+pw-1,y+ph*.62);c.quadraticCurveTo(x+pw/2,y+ph*1.22,x+1,y+ph*.62);c.closePath();c.fill();c.strokeStyle='#0b090c';c.lineWidth=2.4;c.stroke();c.strokeStyle='rgba(222,178,96,.75)';c.lineWidth=1.5;c.beginPath();c.moveTo(x+3,y+ph*.60);c.quadraticCurveTo(x+pw/2,y+ph*1.12,x+pw-3,y+ph*.60);c.stroke();c.fillStyle=lace;c.fillRect(x+pw*.5-2,y+2,4,ph*.42)}};
 const IR=['#565260','#7b7688','#34313c','#17151b'];
 cell('torsoG',0,704,512,320,(w,h)=>{c.fillStyle='#17141a';c.fillRect(0,0,w,h);leaf(w,h,25.6,27,34,h,IR,'#c22a1c');c.fillStyle=grad(0,0,0,38,[[0,'#24423a'],[.5,'#8fb795'],[1,'#24423a']]);c.fillRect(0,0,w,38);for(let i=0;i<20;i++)lei(i*26+3,9,18,i%2?1:-1,'#e2bd68',2.2);c.fillStyle='#e2bd68';c.fillRect(0,0,w,4);c.fillRect(0,36,w,4);
  // breastplate
  const m=w/2;for(const[q,k]of[['#0f0c10',7],['#e2bd68',3],[null,0]]){c.beginPath();c.moveTo(m-74-k,44-k);c.lineTo(m+74+k,44-k);c.quadraticCurveTo(m+98+k,130,m+58+k,196+k);c.quadraticCurveTo(m,232+k*2,m-58-k,196+k);c.quadraticCurveTo(m-98-k,130,m-74-k,44-k);c.closePath();c.fillStyle=q||grad(m-90,40,m+90,210,[[0,'#7fae94'],[.5,'#4b7a67'],[1,'#22403a']]);c.fill()}
  for(const s of[-1,1]){for(const[o,q,lw]of[[1.5,'#0e1814',7],[0,'#e2bd68',2.8]]){curl(m+s*56,74+o,17,s,q,lw,1.8);curl(m+s*54,166+o,15,-s,q,lw,1.7)}}
  for(let i=0;i<20;i++)lei(i*26+3,h*.80,19,i%2?1:-1,'#e2bd68',2.2);c.fillStyle='#e2bd68';c.fillRect(0,h*.785,w,4);c.fillRect(0,h*.885,w,4)});
 cell('sk2',512,704,256,320,(w,h)=>{c.fillStyle='#17141a';c.fillRect(0,0,w,h);leaf(w,h,32,38,6,h-54,IR,'#c22a1c');c.fillStyle=grad(0,h-40,0,h,[[0,'#8e271b'],[1,'#4a1310']]);c.fillRect(0,h-38,w,38);c.fillStyle='#e2bd68';c.fillRect(0,h-42,w,5);for(let i=0;i<13;i++){c.fillStyle='#e2bd68';c.beginPath();c.moveTo(i*21-2,h);c.lineTo(i*21+8.5,h-22);c.lineTo(i*21+19,h);c.fill()}});
 cell(0,768,704,256,320,(w,h)=>{c.fillStyle=grad(0,0,0,h,[[0,'#1f0c0d'],[1,'#5a1814']]);c.fillRect(0,0,w,h);folds(w,h,12,.3);weave(w,h,.09)});
 cell('capG',1024,704,256,320,(w,h)=>{c.fillStyle=grad(0,0,0,h,[[0,'#5a1210'],[.45,'#a3241a'],[1,'#c93a1f']]);c.fillRect(0,0,w,h);folds(w,h,16,.26);weave(w,h,.08);
  for(const[a,b,r,d]of[[.25,.24,22,1],[.72,.30,24,-1],[.45,.48,26,1],[.82,.58,18,1],[.16,.58,18,-1]]){curl(w*a,h*b,r,d,'rgba(20,8,8,.75)',7,1.8);curl(w*a,h*b,r,d,'#e2b45c',2.8,1.8);L([[w*a-d*r,h*b],[w*a-d*r*2.1,h*b+12],[w*a-d*r*3,h*b-4]],4,'#e2b45c',.9,k=>1.1-k)}
  for(let i=0;i<9;i++){const x=(i+.5)*w/9;c.fillStyle='#140b0c';c.beginPath();c.moveTo(x-17,h+2);c.quadraticCurveTo(x-13,h-40-20*(i%2),x+rr(-7,7),h-76-26*(i%2));c.quadraticCurveTo(x+13,h-42,x+17,h+2);c.fill();L([[x-15,h],[x-10,h-38],[x,h-74-26*(i%2)]],3,'#e2b45c',.85,()=>1)}});
 cell(0,1280,704,256,320,(w,h)=>{c.fillStyle=grad(0,0,0,h,[[0,'#160a0c'],[1,'#3a1210']]);c.fillRect(0,0,w,h);folds(w,h,14,.3);weave(w,h,.09)});
 cell('armG',1536,704,128,320,(w,h)=>{c.fillStyle='#17141a';c.fillRect(0,0,w,h);leaf(w,h,21.3,22,0,h,IR,'#8f1f1a')});
 cell('ox',1664,704,320,320,(w,h)=>{c.fillStyle=grad(0,0,w,0,[[0,'#5a2a18'],[.2,'#8f4a28'],[.36,'#c4743c'],[.5,'#e09a58'],[.64,'#c4743c'],[.8,'#8f4a28'],[1,'#5a2a18']]);c.fillRect(0,0,w,h);spot(w,h,80,['#3f7a66','#e8b070','#6a3018','#5f9b84'],.20,4,22);const m=w/2;
  // cheeks cut with curls of hair
  for(const s of[-1,1])for(let i=0;i<4;i++)for(const[o,q,lw]of[[1.6,'rgba(30,12,10,.9)',6],[0,'#f0c070',2.4]]){curl(m+s*(82+(i%2)*30),40+i*50+o,16,s,q,lw,1.7);L([[m+s*(82+(i%2)*30+14),40+i*50+o],[m+s*(82+(i%2)*30+26),62+i*50],[m+s*(82+(i%2)*30+12),80+i*50]],lw,q,.9)}
  // the iron brow
  for(const[q,k]of[['#0f0c10',8],['#e2bd68',4],[null,0]]){c.beginPath();c.moveTo(m-60-k,20-k);c.lineTo(m+60+k,20-k);c.quadraticCurveTo(m+58+k,96,m+30+k,140+k);c.lineTo(m,216+k*2);c.lineTo(m-30-k,140+k);c.quadraticCurveTo(m-58-k,96,m-60-k,20-k);c.closePath();c.fillStyle=q||grad(m-60,0,m+60,0,[[0,'#2c2934'],[.35,'#6d6878'],[.5,'#b4b0bc'],[.65,'#6d6878'],[1,'#2c2934']]);c.fill()}
  for(const s of[-1,1]){curl(m+s*26,58,15,s,'#0f0c10',5,1.7);curl(m+s*26,58,15,s,'#e2bd68',2,1.7);for(let i=0;i<4;i++){c.fillStyle='#e2bd68';c.beginPath();c.arc(m+s*(48-i*7),34+i*30,3.6,0,7);c.fill()}}L([[m,40],[m,200]],5,'#0f0c10',.8,()=>1);L([[m,40],[m,200]],2,'#e2bd68',.9,()=>1);
  c.fillStyle=grad(0,h*.78,0,h,[[0,'rgba(40,14,12,0)'],[.5,'rgba(40,14,12,.75)'],[1,'#2a100e']]);c.fillRect(0,h*.78,w,h*.22);for(let i=0;i<5;i++)L([[m-70,h*(.80+i*.03)],[m,h*(.775+i*.03)],[m+70,h*(.80+i*.03)]],3,'#2a0f0c',.6)});
 cell('hoof',1984,704,64,320,(w,h)=>{c.fillStyle=grad(0,0,0,h,[[0,'#5a4636'],[.4,'#2b2220'],[.86,'#15100f'],[1,'#4a3c30']]);c.fillRect(0,0,w,h);for(let i=0;i<12;i++){c.fillStyle='rgba(200,170,130,.14)';c.fillRect(0,i*26,w,4)}});
 GSC=cv;return GSK=GL.tex(cv,{lod:2.5})}
/* inside the giants' own pass every name on the ordinary sheet means their sheet instead */
const juOn=()=>{const k={};for(const n in GU){k[n]=UVS[n];UVS[n]=GU[n]}return k},juOff=k=>{for(const n in k)if(k[n])UVS[n]=k[n];else delete UVS[n]};
/* a mesh of my own shape: nu x nv points from fn(i/nu,j/nv) -> [position, normal, u, v] */
const patch=(nu,nv,fn)=>{const M=GL.M,b=M.n;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const[p,n,u,v]=fn(i/nu,j/nv);M.v(p[0],p[1],p[2],n[0],n[1],n[2],u,v)}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=b+j*(nu+1)+i;M.q(a,a+1,a+nu+2,a+nu+1)}};
/* a cap cut from a ball: axis A, opening angle th, hung on side vector B */
const capOf=(o,A,B,r,th,uv,n=5,K=12)=>{const Q=crs(A,B);for(let i=0;i<n;i++){const a=i/(n-1)*th,h=cos(a)*r,q=max(.02,sin(a))*r;for(let c=0;c<3;c++){LC[i*3+c]=o[c]+A[c]*h;LA[i*3+c]=B[c];LB[i*3+c]=Q[c]}RA[i]=RB[i]=q}loft(n,K,uv)};
/* a thick arm: deltoid, biceps, elbow, the long swell of the forearm */
const brawn=(a,m,b,S,g,uv,id)=>{const M=GL.M,o=M.sub,mix=(p,q,k)=>[0,1,2].map(c=>lp(p[c],q[c],k)),e=[0,1,2].map(c=>.24*lp(a[c],m[c],.84)+.52*m[c]+.24*lp(m[c],b[c],.16));M.id=id;[a,mix(a,m,.24),mix(a,m,.55),mix(a,m,.84),e,mix(m,b,.22),mix(m,b,.48),mix(m,b,.80),b].forEach((p,i)=>pt(i,p));[6.8,7.9,7.3,5.9,5.5,6.3,6,4.8,4.1].forEach((r,i)=>{RA[i]=RB[i]=r*S*g});frames(9,0,-1,0);M.sub=2;loft(9,12,uv);M.sub=o};
/* cuff of bronze round a limb, k0..k1 of the way from m to b */
const cuff=(m,b,k0,k1,r0,r1,S,uv,id,K=12)=>{const M=GL.M;M.id=id;const D=[0,1,2].map(c=>b[c]-m[c]);[[k0-.03,r0*.92],[k0,r0*1.08],[lp(k0,k1,.18),r0*.98],[lp(k0,k1,.82),r1*.98],[k1,r1*1.10],[k1+.03,r1*.9]].forEach(([k,r],i)=>{for(let c=0;c<3;c++)LC[i*3+c]=m[c]+D[c]*k;RA[i]=RB[i]=r*S});frames(6,0,-1,0);loft(6,K,uv)};
/* a fist closed on a shaft that runs along W */
const fist=(o,W,S,id,g=1)=>{const M=GL.M,U=UVS;M.id=id;M.sp=.15;let Q=[0,0,1],d=W[2];Q=nrm([-W[0]*d,-W[1]*d,1-W[2]*d]);const B=crs(W,Q);ball(o,B,Q,W,4.7*S*g,U.hand,9,1);for(let i=0;i<4;i++)ball(mad3(o,W,(i-1.5)*2.3*S*g,Q,3.5*S*g,B,.5*S),B,Q,W,1.75*S*g,U.hand,6);ball(mad3(o,W,4.2*S*g,B,2.8*S*g,Q,1.8*S*g),B,Q,W,1.9*S*g,U.hand,6)};
/* legs: rough cloth above the knee, bronze below; a boot, or the split hoof of an ox */
const juLegs=(F,hoof)=>{const M=GL.M,J=F.J,H=F.H,S=F.sc,U=UVS,o=M.sub,V=[U.bron[0],lp(U.bron[1],U.bron[3],.13),U.bron[2],lp(U.bron[1],U.bron[3],.76)];
 for(const[a,m,b,id]of[[J.hiL,J.knL,J.anL,2],[J.hiR,J.knR,J.anR,1]]){M.id=id;M.sp=.35;pt(0,a);pl(1,a,m,.34);pl(2,a,m,.72);pt(3,m);pl(4,m,b,.16);pl(5,m,b,.36);pl(6,m,b,.70);pt(7,b);[8.8,9.2,7.6,6.6,6.8,7.1,5.6,4.8].forEach((r,i)=>{RA[i]=RB[i]=r*S});frames(8,H.F[0],H.F[1],H.F[2]);M.sub=2;loft(8,12,U.legG);M.sub=o;M.sp=.8;cuff(m,b,.05,.30,8.6,7.7,S,V,id+60);M.id=id+62;const D_=nrm([0,1,2].map(c=>(m[c]-a[c])+(m[c]-b[c])));ball(mad3(m,D_,2.6*S),H.R,D_,nrm(crs(H.R,D_)),5.9*S,V,10,1.05)}
 for(const[an,D,u,id]of[[J.anR,F.fR,F.uR,3],[J.anL,F.fL,F.uL,4]]){M.id=id;M.sp=.2;const R_=crs(D,u);if(!hoof){[[-4.2,-3.0,2],[-1.8,-2.6,4.4],[3.4,-2.6,4.5],[9.4,-3.3,4.3],[14,-3.6,2]].forEach(([d,h,r],i)=>{for(let c=0;c<3;c++){LC[i*3+c]=an[c]+(D[c]*d+u[c]*h)*S;LA[i*3+c]=R_[c];LB[i*3+c]=u[c]}RA[i]=r*1.05*S;RB[i]=r*(i>1?.78:1)*S});loft(5,9,U.bootS);continue}
  for(const s of[-1,1]){M.id=id+(s>0?70:0);[[2.6,-1,3.3,3.6],[.4,.6,3.6,4.6],[-2.6,2.6,3.9,6.2],[-5,4.2,4.1,7.6],[-5.7,4.2,3.6,6.9]].forEach(([h,d,a,b],i)=>{for(let c=0;c<3;c++){LC[i*3+c]=an[c]+(u[c]*h+D[c]*d+R_[c]*s*3.1)*S;LA[i*3+c]=R_[c];LB[i*3+c]=D[c]}RA[i]=a*S;RB[i]=b*S});loft(5,9,U.hoof)}
  M.sp=.1;for(let i=0;i<7;i++){const g=i/7*TAU+.3,k=mad3(an,u,3.4*S,D,cos(g)*4.2*S,R_,sin(g)*4.2*S),e=mad3(an,u,-3.6*S,D,(cos(g)*8+1.4)*S,R_,sin(g)*7.4*S);wisp([k,mad3(k,D,cos(g)*2.6*S,R_,sin(g)*2.6*S,u,-2.4*S),e],[2.1*S,1.9*S,.15*S],U.ink,id+74,6,.8)}}};
/* the stare cast on bronze: o centre, sd right, up, n out of the metal */
const stare=(o,sd,up,n,S,F)=>{const M=GL.M,U=UVS,P=(a,rr_,h)=>mad3(o,n,h*S,sd,cos(a)*rr_*S,up,sin(a)*rr_*1.16*S);
 for(const s of[-1,1]){M.id=46;ball(P(PI/2-s*1.0,7.6,6.4),sd,n,up,4.3*S,U.gold,10,.8);M.id=47;M.r=.62;M.g=.10;M.b=.07;M.gw=F.glow+(F.gl||0)*.8;ball(P(PI/2-s*.98,7.4,8.9),sd,n,up,2.2*S,U.flat,7);M.r=M.g=M.b=1;M.gw=F.glow;
  const hn=[[.34,3,8,1.6],[.56,8.2,7.4,1.9],[.90,12.6,5.6,1.7],[1.10,15.4,4,1.2],[.98,18,2.6,.2]];M.id=45;hn.forEach(([a,R_,h,w],i)=>{pt(i,P(PI/2-s*a,R_+1.4,h));RA[i]=RB[i]=w*S});frames(5,n[0],n[1],n[2]);loft(5,7,U.gold);
  M.id=45;[[2.6,11,6,1.5],[2.86,9.6,7.4,1.4],[3.04,13,7,.2]].forEach(([a,R_,h,w],i)=>{pt(i,P(PI/2-s*a,R_,h));RA[i]=RB[i]=w*S});frames(3,n[0],n[1],n[2]);loft(3,6,U.ivory)}
 M.id=46;[[6.4,7.4,1.5],[1,9.4,2.1],[-3.6,9.6,2.9],[-5.6,8.2,1.4]].forEach(([y,h,w],i)=>{for(let c=0;c<3;c++)LC[i*3+c]=o[c]+(n[c]*h+up[c]*y)*S;RA[i]=RB[i]=w*S});frames(4,n[0],n[1],n[2]);loft(4,8,U.gold)};
/* ================= 刑天：以乳为目，以脐为口，操干戚以舞 ================= */
function xingBody(F,z){const M=GL.M,J=F.J,K=F.K,H=F.H,C=F.C,S=F.sc,U=UVS,t=F.t,rg=F.rage_||0,gl=F.gl||0,mo=cl(F.mo??.1,0,1),en=F.nodun?1:0;
 M.z=z;M.fl=F.flash;M.ds=F.dis;M.gw=F.glow;M.sp=.1;M.mat=0;M.r=M.g=M.b=1;{const q=F.tn_;if(q){M.tr=q[0];M.tg=q[1];M.tb=q[2]}}
 const plain=()=>{M.r=M.g=M.b=1;M.gw=F.glow;M.sp=.1},tint=(r,g,b,gw=F.glow)=>{M.r=r;M.g=g;M.b=b;M.gw=gw};
 const o=M.sub;juLegs(F,0);
 // trunk. rings from the wound in the neck down to the groin; the front column is his face
 const br=1+.018*sin(t*2.1)+.02*rg*sin(t*7),ring=(i,p,b,u,d,ra,rb,b2,k)=>{for(let c=0;c<3;c++){const R_=b2?lp(b.R[c],b2.R[c],k):b.R[c],F_=b2?lp(b.F[c],b2.F[c],k):b.F[c];LC[i*3+c]=p[c]+(b.U[c]*u+F_*d)*S;LA[i*3+c]=R_;LB[i*3+c]=F_}RA[i]=ra*S;RB[i]=rb*S};
 M.id=5;M.sp=.28;ring(0,J.chest,C,10.4,-.8,5.2,4.6);ring(1,J.chest,C,8.4,-.8,7.4,6);ring(2,J.chest,C,5.8,-.4,13.6,8);ring(3,J.chest,C,2.6,.4,17,9.8*br);ring(4,J.chest,C,-2,1.3,17.4,11.2*br);ring(5,J.chest,C,-7,.8,16,10.4*br);ring(6,J.mid,C,2,1,14.2,10.3*br,H,.35);ring(7,J.mid,C,-4,1.8,13.6,11.2+mo*.8,H,.6);ring(8,J.hip,H,3,.4,12.6,9.8);ring(9,J.hip,H,-3,0,12,9);ring(10,J.hip,H,-7.5,0,9.6,7.6);M.sub=2;loft(11,20,U.xing);M.sub=o;
 for(const s of[-1,1]){M.id=5;ball(mad3(J.chest,C.R,s*7.8*S,C.U,-2.4*S,C.F,5.4*S),C.R,C.F,C.U,7*S,[U.xing[0]+(U.xing[2]-U.xing[0])*(.5+s*.05),U.xing[1]+(U.xing[3]-U.xing[1])*.42,U.xing[0]+(U.xing[2]-U.xing[0])*(.5+s*.1),U.xing[1]+(U.xing[3]-U.xing[1])*.47],8,.9)}
 // the wound: a collar of old blood, the bone, and what still burns there
 M.id=6;tint(.46,.08,.06);ball(mad3(J.chest,C.U,9.8*S,C.F,-.8*S),C.R,C.F,C.U,5*S,U.flat,10,.55);M.id=7;tint(.90,.82,.64);ball(mad3(J.chest,C.U,11.6*S,C.F,-1*S),C.R,C.F,C.U,2.2*S,U.flat,7,.8);plain();
 {const q=1+.35*rg+.5*gl,n=7;for(let i=0;i<n;i++){const a=i/n*TAU+t*.25,L_=(15+6*sin(t*3.1+i*2.4)+3*sin(t*7.7+i))*q*(i%2?.8:1),r=i?3.3:0,sw=cl(-F.wx*.020,-13,13),p=[0,.3,.62,1].map(k=>{const w=sin(t*5.2+i*1.9-k*4)*k*3.6;return[0,1,2].map(c=>J.chest[c]+(C.U[c]*(9.4+L_*k)*1+C.R[c]*(cos(a)*r*(1-k*.55)+w*.6)+C.F[c]*(sin(a)*r*(1-k*.5)-.8))*S+(c===0?sw*k*k:c===1?-6*k*S*.5:0))});M.gw=.42+.4*rg;M.sp=0;wisp(p,[2.7,3.1,1.9,.12].map(v=>v*S*(i%2?.85:1)),U.fire,56,7,.8)}plain()}
 /* --- the face --- */
 const at=(u,y,d)=>mad3(J.chest,C.R,u*S,C.U,y*S,C.F,d*S),gz=F.gz||[0,0],bk=F.bk||0,cr=F.crs_??.35;
 for(const s of[-1,1]){const E=at(s*7.7,-1.6,9.6),r=5.3*S,gx=gz[0]*.55-s*.06,gy=gz[1]*.45,A=nrm(mad3([0,0,0],C.F,cos(gx)*cos(gy),C.R,sin(gx)*cos(gy),C.U,sin(gy))),B=nrm(crs(C.U,A)),V=crs(A,B);const up=V[0]*C.U[0]+V[1]*C.U[1]+V[2]*C.U[2]>0?V:V.map(v=>-v),si=B[0]*C.R[0]+B[1]*C.R[1]+B[2]*C.R[2]>0?B:B.map(v=>-v);
  M.id=50+s;M.sp=1.1;if(rg||gl)tint(1,1-.25*rg,1-.45*rg,.25+.55*max(rg,gl));ball(E,si,A,up,r,U.eye,16);plain();
  // lids: the upper one hangs low at the bridge, the lower one bites up when he is angry
  const T_=(k,sd)=>{const ax=nrm(mad3([0,0,0],C.U,sd*cos(k),C.F,sin(k),C.R,-s*sd*(sd>0?.30+.22*cr:.10)));return ax};
  M.id=52+s;M.sp=.2;const dk=(ax,th)=>{capOf(E,ax,nrm(crs(ax,C.F)),r*1.10,th,[U.xing[0]+(U.xing[2]-U.xing[0])*.47,U.xing[1]+(U.xing[3]-U.xing[1])*.40,U.xing[0]+(U.xing[2]-U.xing[0])*.53,U.xing[1]+(U.xing[3]-U.xing[1])*.45],5,14)};tint(.34,.16,.13);dk(T_(.20+.12*cr+bk*.95-gz[1]*.1,1),1.08+bk*.35);tint(.46,.22,.16);dk(T_(.10+.16*cr+bk*.4,-1),.98+bk*.22);plain();
  // brow: three licks of ink with fire at the ends
  M.sp=.25;for(let i=0;i<3;i++){const k=i-1,w=sin(t*3+i+s)*.5,up_=(6.5+3.4*i+2.4*rg+w)*1;wisp([at(s*(1.6+i*1.5),1.2+i*.9-1.4*cr,12.4-i*.3),at(s*(6.4+i*1.2),4.6+i*1.1-.6*cr,12.3-i*.5),at(s*(11.6+i*.8),5.4+i*1.9,10.4-i*.4),at(s*(17.2+i*.5-1.2*k),4.4+up_*.62,7.6)],[1.5,2.4,1.9,.15].map(v=>v*S*(1-i*.12)),U.ink,54,6,.72)}}
 // the ridge between them, and two breaths of nostril
 M.id=5;M.sp=.3;tint(.92,.80,.74);{const X=U.xing,q=(a,b)=>[X[0]+(X[2]-X[0])*a,X[1]+(X[3]-X[1])*b];const a=q(.47,.56),b=q(.53,.60),V=[a[0],a[1],b[0],b[1]];ball(at(0,-7.6,11.7),C.R,C.F,C.U,3*S,V,8,1.15);for(const s of[-1,1])ball(at(s*2.7,-9,11.2),C.R,C.F,C.U,2*S,V,7,.85);tint(.10,.03,.03);M.id=55;for(const s of[-1,1])ball(at(s*2.2,-10.2,12.7),C.R,C.F,C.U,.95*S,U.flat,6,.7)}plain();
 /* the mouth. it lies on the belly and bends with it */
 const mR=[0,1,2].map(c=>C.R[c]*.55+H.R[c]*.45),mF=nrm([0,1,2].map(c=>C.F[c]*.55+H.F[c]*.45)),mU=nrm([0,1,2].map(c=>C.U[c]*.55+H.U[c]*.45)),mr=nrm(mR),hh=2.7+4.3*mo,mw=9.8-1*mo,cy=-3.4-.9*mo,sf=(x,y)=>{y=cl(y,-6,7);const b=12.9+mo*.8-(y>0?.050:.070)*y*y,q=1-(x/14)*(x/14);return b-11.2*(1-Math.sqrt(max(.04,q)))},mp=(x,y,o_)=>mad3(J.mid,mr,x*S,mU,(cy+y)*S,mF,(sf(x,y)+o_)*S),droop=x=>-2.3*(x/mw)*(x/mw)*(1-.4*mo);
 M.id=60;M.sp=.3;patch(12,3,(u,v)=>{const a=u*TAU,x=cos(a)*mw*v,y=sin(a)*hh*v+droop(x);return[mp(x,y,.5),mF,lp(U.gum[0],U.gum[2],.5+.48*cos(a)*v),lp(U.gum[1],U.gum[3],.5+.48*sin(a)*v)]});
 if(mo>.25){M.id=60;tint(.86,.24,.20);ball(mp(0,-hh*.52,.6+1.2*mo),mr,mF,mU,(3.6+1.6*mo)*S,U.flat,9,.42);plain()}
 // teeth, clenched when shut
 const fang=(x,y,dx,dy,L_,w,o_,id,bend=0)=>{M.id=id;const n=nrm([dx,dy,0]);[0,.45,.8,1].forEach((k,i)=>{const X=x+n[0]*L_*k+bend*k*k,Y=y+n[1]*L_*k;pt(i,mp(X,Y,o_+.5*sin(k*2.4)));RA[i]=w*[1,.86,.5,.06][i]*S*.62;RB[i]=w*[1,.86,.5,.06][i]*S});frames(4,mr[0],mr[1],mr[2]);loft(4,6,U.ivory)};
 M.sp=.7;for(const q of[-.74,-.47,-.16,.16,.47,.74]){const x=q*mw,e=hh*Math.sqrt(1-q*q),c_=abs(q)>.7;fang(x,e+droop(x)+.5,0,-1,min(e*(c_?1.6:1.08)+.5,c_?6:3.8),c_?1.55:1.5,1.1,62);fang(x*.94+.8*(q>0?1:-1)*0,-e+droop(x)-.5,0,1,min(e*.98+.4,3.1),1.35,.8,62)}
 // lips
 M.id=61;M.sp=.25;{const n=19;for(let i=0;i<n;i++){const a=i/(n-1)*TAU+PI/2,x=cos(a)*(mw+.7),y=sin(a)*(hh+.9)+droop(cl(x,-mw,mw));pt(i,mp(x,y,.35));RA[i]=RB[i]=(sin(a)>0?1.15:1.4)*S*(1-.25*abs(cos(a)))}frames(n,mF[0],mF[1],mF[2]);loft(n,7,U.lip)}
 // tusks that never go back in, whiskers, and a beard over the belt
 M.sp=.8;for(const s of[-1,1])fang(s*mw*.80,-hh*.55+droop(mw*.8)-.4,s*.30,1,8.4+1.2*mo,1.75,2.1,63,s*1.6);
 M.sp=.2;const lag=cl(-F.wx*.010,-7,7);for(const s of[-1,1])for(let i=0;i<2;i++){const w=sin(t*2.6+i*1.4+s)*1.2;const a=mp(s*(3+i*3.4),hh+1.4-i*.5+droop(3+i*3.4),1.1),b=mp(s*(9+i*2.4),hh+2.6-i*2.2+droop(8),1),c_=mp(s*(13+i*.4),hh-1.4-i*3.4+w*.4,.2),d=mp(s*(13.2+i*1.4),-hh-5.4-i*2.4+w,1);d[0]+=lag*.7;wisp([a,b,c_,d],[1.25,1.7,1.2,.12].map(v=>v*S),U.ink,64,6,.7)}
 for(let i=0;i<9;i++){const q=(i-4)/4,x=q*mw*.86,L_=(13-5.4*q*q)+1.4*sin(i*2.2),w=sin(t*2.2+i*.9)*.9,y0=-hh*Math.sqrt(1-q*q*.72)+droop(x)-1.2,a=mp(x,y0,.7),b=mp(x*1.04,y0-L_*.38,1.9),c_=mp(x*1.02+w*.5,y0-L_*.72,2),d=mp(x*.94+w,y0-L_,1.8);b[0]+=lag*.2;c_[0]+=lag*.6;d[0]+=lag;wisp([a,b,c_,d],[1.5,2.1,1.6,.12].map(v=>v*S),U.ink,65,6,.75)}
 // belt
 M.sp=.8;M.id=66;[[4.6,13.1,10.2],[4.2,13.9,11],[-.4,14,11.1],[-.9,13.2,10.3]].forEach(([u,a,b],i)=>{for(let c=0;c<3;c++){LC[i*3+c]=J.hip[c]+H.U[c]*(u-1.4)*S;LA[i*3+c]=H.R[c];LB[i*3+c]=H.F[c]}RA[i]=a*S;RB[i]=b*S});loft(4,20,U.bron,.0,.14);
 /* arms, cuffs, fists */
 M.sp=.28;for(const[a,m,b,s,id]of[[J.shL,J.elL,J.haL,-1,10],[J.shR,J.elR,J.haR,1,11]]){brawn(a,m,b,S,1,U.bare,id);M.id=id;ball(mad3(a,C.U,.6*S,C.R,s*.8*S),C.R,C.F,C.U,8.1*S,[U.bare[0],U.bare[1],U.bare[2],lp(U.bare[1],U.bare[3],.36)],12,1);M.sp=.8;cuff(m,b,.34,.86,6.9,5.4,S,[U.bron[0],lp(U.bron[1],U.bron[3],.14),U.bron[2],lp(U.bron[1],U.bron[3],.76)],id+57);cuff(a,m,.64,.80,7.9,7.2,S,U.gold,id+59);M.sp=.28}
 fist(J.haR,F.wd,S,15);if(en)fist(J.haL,F.wd,S,14);else fist(J.haL,nrm(crs(F.ld,[0,0,1])),S,14);plain();
 if(!o_hide(F))F.weapon();plain();
 for(const q of F.cl)q.mesh();M.mat=0;M.sp=.1;M.fl=M.ds=M.gw=0;M.r=M.g=M.b=1;M.tr=M.tg=M.tb=1}
/* 干戚: a bronze axe with a face cut through it, and a shield that stares */
ARMS_.ganqi=(F,rod)=>{const M=GL.M,J=F.J,S=F.sc,W=F.wd,N=F.wn,U=UVS,big=UVS.yue;if(!F.noaxe){M.sp=.4;rod(J.haR,W,-36,60,2.5,'sDark',40);M.sp=.9;ball(mad3(J.haR,W,-37*S),[1,0,0],[0,0,1],[0,1,0],3.4*S,U.gold,8);for(const[a,b,r]of[[37,40,3.9],[60,63,3.6]])band_(J.haR,W,a,b,r,U.gold,S,41);
  const o=mad3(J.haR,W,50*S),D=nrm(N).map(v=>-v),X=crs(W,D);M.id=42;M.sp=.9;M.gw=F.glow+(F.gl||0)*.8;
  [[1,5.6,3.1,0],[6,6,2.6,0],[13,9.4,2.1,.4],[19,14,1.6,.8],[24,18.8,1.2,.9],[27.4,21.8,.7,.6],[29,22.6,.12,.4]].forEach(([k,w,h,b],i)=>{for(let c=0;c<3;c++){LC[i*3+c]=o[c]+(D[c]*k+W[c]*b)*S;LB[i*3+c]=W[c];LA[i*3+c]=X[c]}RB[i]=w*S;RA[i]=h*S});loft(7,12,big||U.steel);
  // a horned poll behind, and hair below the blade
  M.gw=F.glow;M.sp=.8;M.id=43;[[0,4.2,3.6],[5,4.6,3.4],[9,3.4,2.6],[13,2,1.4],[17,.15,.15]].forEach(([k,w,h],i)=>{for(let c=0;c<3;c++){LC[i*3+c]=o[c]+(D[c]*-k+W[c]*(i*i*.34))*S;LB[i*3+c]=W[c];LA[i*3+c]=X[c]}RB[i]=w*S;RA[i]=h*S});loft(5,9,big?U.bron:U.steel,.8,.95);
  M.sp=.2;const p=mad3(J.haR,W,38.6*S);for(let i=0;i<3;i++){const w=sin(F.t*4+i*2)*3,L_=(15+i*2)*S;wisp([p,[p[0]-F.wx*.010+w*.3,p[1]+L_*.34,p[2]+(i-1)*2],[p[0]-F.wx*.024+w,p[1]+L_*.72,p[2]+(i-1)*4],[p[0]-F.wx*.036+w*1.7,p[1]+L_,p[2]+(i-1)*5]],[1.6,2.3,1.9,.2].map(v=>v*S),U.red,44,6)}}
 if(!F.nodun){const fl=big?1:0,n=nrm([F.ld[0],F.ld[1],F.ld[2]+(fl?.62:.35)]),r=nrm([-n[1]*F.f,n[0]*F.f,0]),q=crs(n,r),up=r[1]<0?r:r.map(v=>-v),sd=crs(up,n);M.id=48;M.sp=.8;const o=mad3(J.haL,n,2*S),P=(a,rr_,h)=>mad3(o,n,h*S,sd,cos(a)*rr_*S,up,sin(a)*rr_*1.16*S);
  [[8.4,.3],[8,3.6],[6.6,7.4],[5.2,12],[3,16.4],[0,20],[-2,19.6]].forEach(([h,R_],i)=>{for(let c=0;c<3;c++){LC[i*3+c]=o[c]+n[c]*h*S;LA[i*3+c]=up[c];LB[i*3+c]=sd[c]}RB[i]=R_*S;RA[i]=R_*1.16*S});loft(7,26,fl?U.shd:U.torsoG);
  // rim, and the beast on its face
  M.id=49;M.sp=1;const m=25;for(let i=0;i<m;i++){const a=i/(m-1)*TAU;pt(i,P(a,20,0));RA[i]=RB[i]=1.5*S}frames(m,n[0],n[1],n[2]);loft(m,6,U.gold);
   // every blow thrown back leaves a crack, and the cracks stay
   if(F.crk){const hh=r=>r>16.4?lp(3,0,(r-16.4)/3.6):r>12?lp(5.2,3,(r-12)/4.4):r>7.4?lp(6.6,5.2,(r-7.4)/4.6):7.8;M.r=.05;M.g=.03;M.b=.05;M.sp=.1;for(let i=0;i<F.crk;i++)for(const[b,l]of[[0,1],[.62,.62],[-.5,.46]]){const L_=[];for(let j=0;j<6;j++){const r=19.6-17*l*j/5;L_.push(P([2.35,-.62,.9][i%3]+b*j/5+(j%2?.11:-.09),r,hh(r)+.8))}wisp(L_,[1.7,1.5,1.2,1,.7,.1].map(v=>v*S),U.flat,51,5)}M.r=M.g=M.b=1;M.sp=1}
  if(fl)stare(o,sd,up,n,S,F);
  else ball(mad3(J.haL,n,10*S),q,r,n,5.4*S,U.gold,9)}};
DRESS.xing={...DRESS.xing,own:xingBody,more:null,sw:15.4,cr:1.5,rt:[13.8,9.6,10,12.8,13.4,5.4],skirt:{f:{nx:7,ny:7,len:50,w0:46,w1:62},b:{nx:9,ny:7,len:62,w0:88,w1:122},uv:'gen'}};
HOME.xing=G2({y:39,hY:66,hP:2,cY:84,cP:1,nY:40,aa:-108,ar:17,wr:222,wt:14,ax:-10,ay:0,az:9,gw:0,lx:30,ly:-10,lz:9,la:4,lt:24,px:-18,qx:18});
HOME.xing2=G2({y:37,hY:62,hP:6,cY:80,cP:9,nY:40,aa:-116,ar:20,wr:108,wt:10,ax:-6,ay:-6,az:12,gw:1,g:20,px:-19,qx:19});
/* eyes that follow, a mouth that shouts when the axe comes down, a blink now and then */
function faceLive(e,h){const F=e.F,C=e.k==='general'?F.N:F.C,o=e.k==='general'?F.J.head:F.J.chest,a=e.act,d=nrm([P.x-o[0],P.y-52-o[1],90]),g=F.gz||(F.gz=[0,0]),k=min(1,h*9),dt=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2];g[0]+=(cl(dt(d,C.R),-.9,.9)-g[0])*k;g[1]+=(cl(dt(d,C.U),-.8,.8)-g[1])*k;
 const go=a&&(a.go||a.c&&a.t>(a.tell||0)),q=e.broken>0||e.st==='stun'?.55:go?1:a?.30+.5*cl(a.t/(a.tell||.5)):e.enr?.22+.1*sin(T*5):.05+.05*sin(T*1.7);F.mo=lp(F.mo??.1,q,min(1,h*(go?22:9)));F.crs_=lp(F.crs_??.35,e.broken>0?.1:a||e.enr?1:.45,min(1,h*8));
 e.bkT=(e.bkT??2)-h;if(e.bkT<0)e.bkT=rnd(1.6,4.6);F.bk=e.broken>0?.55+.1*sin(T*6):e.bkT<.13?1:0}
/* ================= 蚩尤：铜头铁额，人身牛蹄，四目六手 ================= */
function chiBody(F,z){const M=GL.M,J=F.J,K=F.K,H=F.H,C=F.C,N=F.N,S=F.sc,U=UVS,t=F.t,f=F.f,gl=F.gl||0,rg=F.rage_||0,mo=cl(F.mo??0,0,1),o=M.sub;
 M.z=z;M.fl=F.flash;M.ds=F.dis;M.gw=F.glow;M.sp=.1;M.mat=0;M.r=M.g=M.b=1;{const q=F.tn_;if(q){M.tr=q[0];M.tg=q[1];M.tb=q[2]}}
 const plain=()=>{M.r=M.g=M.b=1;M.gw=F.glow;M.sp=.1},tint=(r,g,b,gw=F.glow)=>{M.r=r;M.g=g;M.b=b;M.gw=gw},lag=cl(-F.wx*.010,-8,8);
 juLegs(F,1);
 // trunk
 const br=1+.014*sin(t*2)+.02*rg*sin(t*7),ring=(i,p,b,u,d,ra,rb,b2,k)=>{for(let c=0;c<3;c++){const R_=b2?lp(b.R[c],b2.R[c],k):b.R[c],F_=b2?lp(b.F[c],b2.F[c],k):b.F[c];LC[i*3+c]=p[c]+(b.U[c]*u+F_*d)*S;LA[i*3+c]=R_;LB[i*3+c]=F_}RA[i]=ra*S;RB[i]=rb*S};
 M.id=5;M.sp=.55;ring(0,J.chest,C,7.4,-.6,6.8,6.2);ring(1,J.chest,C,5,-.2,12.6,8.4);ring(2,J.chest,C,1.6,.4,15.4,10*br);ring(3,J.chest,C,-3,.8,15.2,10.6*br);ring(4,J.chest,C,-8.4,.5,13.8,9.6);ring(5,J.mid,C,0,.3,12.4,9.2,H,.4);ring(6,J.hip,H,5,.2,11.6,9);ring(7,J.hip,H,-1,0,12,9);ring(8,J.hip,H,-7,0,10,8);M.sub=2;loft(9,20,U.torsoG);M.sub=o;
 M.sp=.9;stare(mad3(J.chest,C.U,-4.4*S,C.F,4.6*S),C.R,C.U,C.F,S*.66,F);
 // belt with a beast for a buckle
 M.sp=.8;M.id=66;[[4.8,12.4,9.8],[4.3,13.4,10.8],[-.5,13.5,10.9],[-1,12.6,10]].forEach(([u,a,b],i)=>{for(let c=0;c<3;c++){LC[i*3+c]=J.hip[c]+H.U[c]*(u-.6)*S;LA[i*3+c]=H.R[c];LB[i*3+c]=H.F[c]}RA[i]=a*S;RB[i]=b*S});loft(4,20,U.bron,0,.14);M.id=67;ball(mad3(J.hip,H.F,10.8*S,H.U,1.4*S),H.R,H.F,H.U,4.6*S,[U.bron[0],lp(U.bron[1],U.bron[3],.13),U.bron[2],lp(U.bron[1],U.bron[3],.76)],10,.9);
 // three banners of the nine Li
 for(const s of[-1,0,1]){const b=mad3(J.chest,C.F,-7*S,C.R,s*5*S),e=mad3(b,C.U,(50-abs(s)*4)*S,C.F,-(12+abs(s)*3)*S,C.R,s*22*S);M.id=30+s;M.sp=.4;pt(0,b);pt(1,e);RA[0]=RB[0]=1.2*S;RA[1]=RB[1]=.8*S;frames(2,0,0,1);loft(2,6,U.sDark);M.id=36;M.sp=1;ball(e,C.R,C.F,C.U,1.9*S,U.gold,7,1.5);const n=7,v=M.n,F_=U.flag;M.mat=1;M.sp=.5;M.id=34+s;for(let j=0;j<2;j++)for(let i=0;i<n;i++){const k=i/(n-1),w=sin(t*7-k*4+s)*k*7,X=e[0]-f*k*27*S-F.wx*.02*k,Y=e[1]+(1+j*22+k*6+w*.4+cl((F.wy||0)*-.02,-9,9)*k)*S,Z=e[2]+w*S*.7;M.v(X,Y,Z,.25*cos(t*7-k*4+s),-.1,1,lp(F_[0],F_[2],k),lp(F_[1],F_[3],j))}for(let i=0;i<n-1;i++)M.q(v+i,v+i+1,v+n+i+1,v+n+i);M.mat=0}
 M.sp=.1;
 /* the four hands behind the two */
 juArms(F);
 /* --- the head: copper, with an iron brow --- */
 const at=(u,y,d)=>mad3(J.head,N.R,u*S,N.U,y*S,N.F,d*S),dp=d=>d<0?-.02*d*d:-.030*d*d,hr=[[-9.6,.4,.4,1.6],[-8.6,4.8,4.8,1.4],[-5,8.2,8.2,1.2],[0,9.4,9.3,1],[5,8.4,7.9,.8],[9.6,6.1,6,.4],[13.6,5.3,4.7,.1],[17,5.9,4.5,0],[19,4.8,3.4,-.2],[19.9,1.2,1,-.3]];
 M.id=6;M.sp=.75;hr.forEach(([d,a,b,y],i)=>{pt(i,at(0,y+dp(d),d));for(let c=0;c<3;c++){LA[i*3+c]=N.R[c];LB[i*3+c]=N.U[c]}RA[i]=a*S;RB[i]=b*S});M.sub=2;loft(10,16,U.ox);M.sub=o;
 // jaw
 {const op=mo*.62,jd=(d,y)=>{const x=d-2,q=y+4.6;return at(0,-4.6+q*cos(op)-x*sin(op),2+x*cos(op)+q*sin(op))};M.id=8;M.sp=.5;[[1,4.6,2.6,-6.6],[6,5,2.6,-7.6],[11,4.2,2.2,-8.6],[15,3.7,1.9,-9.8],[17.4,2.4,1.2,-10.4],[18.2,.3,.2,-10.4]].forEach(([d,a,b,y],i)=>{const p=jd(d,y);pt(i,p);for(let c=0;c<3;c++){LA[i*3+c]=N.R[c];LB[i*3+c]=N.U[c]}RA[i]=a*S;RB[i]=b*S});loft(6,10,[U.ox[0],lp(U.ox[1],U.ox[3],.5),U.ox[0]+(U.ox[2]-U.ox[0])*.24,U.ox[3]]);
  if(mo>.1){M.id=60;M.sp=.4;tint(.42,.06,.05);const q=[jd(4,-5.4),jd(10,-6.6),jd(15.6,-8)];q.forEach((p,i)=>{const e=at(0,[-5,-6.4,-8.4][i]+dp([4,10,15][i])*.2,[4,10,15][i]);for(let c=0;c<3;c++){LC[i*3+c]=(p[c]+e[c])/2;LA[i*3+c]=N.R[c];LB[i*3+c]=N.U[c]}RA[i]=[4,3.9,3.2][i]*S;RB[i]=max(.6,Math.hypot(p[0]-e[0],p[1]-e[1],p[2]-e[2])/2/S)*S});loft(3,8,U.flat);plain()}
  M.id=62;M.sp=.8;for(const s of[-1,1]){const a=jd(14.4,-8.8);wisp([mad3(a,N.R,s*3.4*S),mad3(a,N.R,s*4.8*S,N.U,3.6*S,N.F,.6*S),mad3(a,N.R,s*4.6*S,N.U,7.2*S,N.F,-.4*S)],[1.5*S,1.2*S,.1*S],U.ivory,62,6);for(const[d,u]of[[16.4,3.6],[12.6,4.2]]){const b=at(s*u,-3.6+dp(d),d);wisp([b,mad3(b,N.U,-2*S,N.F,.3*S),mad3(b,N.U,-3.9*S)],[1.15*S,.9*S,.08*S],U.ivory,62,6)}}
  // beard of a goat
  M.sp=.2;for(let i=0;i<5;i++){const w=sin(t*2.4+i)*1.1,a=jd(12.5-i*2.2,-10.6+i*.7);wisp([a,mad3(a,N.U,-5*S,N.R,(i%2?1:-1)*1.4*S),[a[0]+lag*.8+w*S*.4-N.F[0]*2*S,a[1]+(13-abs(i-1.5)*2)*S,a[2]]],[2.2*S,2*S,.12*S],U.ink,64,6,.8)}}
 // nostrils, ring
 M.id=9;tint(.07,.02,.02);for(const s of[-1,1])ball(at(s*2.9,.6+dp(18.4),18.6),N.R,N.F,N.U,1.35*S,U.flat,7,.8);plain();M.sp=1.1;M.id=37;{const n=15,c0=at(0,-4.2+dp(18.6),19.2),sw=cl(lag*.10,-.5,.5)+.12*sin(t*2.4);for(let i=0;i<n;i++){const a=i/(n-1)*TAU+PI/2;pt(i,mad3(c0,N.R,cos(a)*3.5*S,N.U,(sin(a)*3.5)*S,N.F,(1-sin(a))*sw*3*S));RA[i]=RB[i]=.85*S}frames(n,N.F[0],N.F[1],N.F[2]);loft(n,6,U.gold)}
 // four eyes, a brow over each
 const g=.35+.65*max(rg,gl);for(const s of[-1,1])for(const[u,y,d,r]of[[7.1,2.8,6.2,2.7],[8.3,5.9,1.2,2.1]]){M.id=38;tint(.06,.02,.02);const p=at(s*u,y+dp(d),d);ball(p,N.R,N.F,N.U,(r+.9)*S,U.flat,9,.86);M.id=39;tint(1,.62+.2*g,.18,.45+.5*g);ball(mad3(p,N.R,s*1.5*S,N.F,.7*S),N.R,N.F,N.U,r*.86*S,U.flat,9,.78);tint(.30,.02,.01,.2);ball(mad3(p,N.R,s*(1.5+r*.55)*S,N.F,(.7+r*.55)*S),N.R,N.F,N.U,r*.42*S,U.flat,7,1.3);plain();M.sp=.8;M.id=40;wisp([at(s*(u-3.4),y+1+dp(d+4),d+4.4),at(s*(u-.4),y+3.6+dp(d+1.6),d+2),at(s*(u+1.6),y+4.4+dp(d),d-1.8),at(s*(u+2),y+5.8,d-5)],[1.2,1.7,1.4,.12].map(v=>v*S),U.steel,40,7,.7)}
 // ears, horns, the crest between them
 for(const s of[-1,1]){const w=sin(t*1.9+s)*1.2;M.sp=.3;wisp([at(s*7.4,2.6,-3.6),at(s*12,3.6+w*.4,-4.6),at(s*16.4,1.4+w,-5.6)],[2.6*S,3.2*S,.2*S],[U.ox[0],U.ox[1],U.ox[0]+(U.ox[2]-U.ox[0])*.25,U.ox[3]],41,8,.45);
  M.sp=.6;const hp=[[5.4,6.4,-1.4],[11.6,8.6,-1.8],[17.4,13.6,-1],[20.2,21.4,1.4],[18.4,29,5],[14.2,34.6,8.6]];wisp(hp.map(p=>at(s*p[0],p[1],p[2])),[3.9,3.8,3.2,2.5,1.5,.12].map(v=>v*S),U.horn,42,9);M.sp=1;for(const[a,b,k,r]of[[0,1,.55,4.3],[3,4,.35,2.7]]){const p=at(s*lp(hp[a][0],hp[b][0],k),lp(hp[a][1],hp[b][1],k),lp(hp[a][2],hp[b][2],k)),q=nrm([0,1,2].map(c=>at(s*hp[b][0],hp[b][1],hp[b][2])[c]-at(s*hp[a][0],hp[a][1],hp[a][2])[c]));band_(p,q,-1.1,1.1,r,U.gold,S,43,9)}}
 M.sp=.9;{const p=at(0,9.4,1.6);wisp([p,at(0,14,2.8),at(0,19,2.4),at(0,25,.4)],[2.6*S,3*S,2*S,.12*S],U.gold,44,7,.42);M.id=45;tint(.85,.12,.08,.35+.5*g);ball(at(0,9.4,5),N.R,N.F,N.U,1.7*S,U.flat,8);plain()}
 // a mane of ink down his back
 M.sp=.2;for(let i=0;i<11;i++){const s=(i-5)/5,w=sin(t*2.3+i*1.3)*1.6,p=at(s*6.4,6-abs(s)*4.4,-6.4),q=mad3(p,N.F,-6.4*S,N.R,s*3.4*S,N.U,-2*S),r=mad3(q,C.F,-3*S,N.R,s*3*S),L_=(19-5*abs(s))*S;r[1]+=L_*.5;r[0]+=lag*.6+w;const e=[r[0]+lag*1.2-f*2*S+w,r[1]+L_*.6,r[2]+s*3];wisp([p,q,r,e],[2.2,3.1,2.5,.15].map(v=>v*S),U.ink,46,6,.8)}
 /* arms, cuffs, the great shoulders */
 M.sp=.4;for(const[a,m,b,s,id]of[[J.shL,J.elL,J.haL,-1,10],[J.shR,J.elR,J.haR,1,11]]){brawn(a,m,b,S,.94,U.armG,id);M.sp=.8;cuff(m,b,.30,.88,6.7,5.3,S,[U.bron[0],lp(U.bron[1],U.bron[3],.14),U.bron[2],lp(U.bron[1],U.bron[3],.76)],id+57);
  const A=nrm(mad3([0,0,0],C.U,.86,C.R,s*.62)),B=C.F;M.sp=.7;for(let q=2;q>=0;q--){M.id=id+61+q;const p=mad3(a,C.R,s*(1+q*1.6)*S,C.U,(1.4-q*4.4)*S);if(q)capOf(p,A,B,(10.4-q*.5)*S,1.42,[U.bron[0],lp(U.bron[1],U.bron[3],.52),U.bron[2],lp(U.bron[1],U.bron[3],.905)],5,16);else capOf(p,A,B,11*S,1.36,[U.bron[0],lp(U.bron[1],U.bron[3],.0),U.bron[2],lp(U.bron[1],U.bron[3],.9)],5,16);const n=17,r_=(q?(10.4-q*.5):11)*sin(q?1.42:1.36)*S,h_=(q?(10.4-q*.5):11)*cos(q?1.42:1.36)*S,Q=crs(A,B);for(let i=0;i<n;i++){const g_=i/(n-1)*TAU;pt(i,mad3(p,A,h_,B,cos(g_)*r_,Q,sin(g_)*r_));RA[i]=RB[i]=.7*S}frames(n,A[0],A[1],A[2]);loft(n,5,U.gold)}
  for(let i=0;i<3;i++){const g_=(i-1)*.62,d=nrm(mad3([0,0,0],A,1,B,sin(g_)*.9)),p=mad3(a,C.R,s*S,C.U,1.4*S,d,10.4*S);wisp([p,mad3(p,d,4.4*S),mad3(p,d,8.6*S,C.U,1.6*S)],[2.2*S,1.5*S,.1*S],U.horn,id+66,7)}M.sp=.4}
 fist(J.haR,F.wd,S,15);fist(J.haL,F.wd,S,14);plain();if(!o_hide(F))F.weapon();plain();
 for(const q of F.cl)q.mesh();M.mat=0;M.sp=.1;M.fl=M.ds=M.gw=0;M.r=M.g=M.b=1;M.tr=M.tg=M.tb=1}
/* what he made with them: dagger-axe, sword, melon hammer, battle-axe. [side, angle at rest, how far it swings along, weapon, its own time, depth, how the weapon sits in the hand, from the grip to the tip] */
const SIX=[[1,128,-34,'ge',.0,.2,-28.6,56],[-1,58,30,'jian',1.9,.25,20,50],[1,176,-52,'mace',3.4,-.3,-63,41],[-1,12,44,'yue',5.1,-.35,57.3,41]],
 /* an order for each hand: k how far it obeys (0 it hangs as ever), a angle of the arm (0 forward, 90 up), w angle of the weapon against it, r reach, z depth, gl glint, up size, dig how deep it may bite the ground, off nothing in it */
 sixOf=F=>F.six||(F.six=SIX.map(()=>({k:0,a:0,w:0,r:25,z:.3,gl:0,up:0,dig:0,off:0})));
/* where a hand is and which way its weapon points: the picture and the blow both ask here */
function sixAt(F,i){const J=F.J,C=F.C,S=F.sc,f=F.f,t=F.t,w_=F.swg||0,o=sixOf(F)[i],[s,a0,sw,w,ph,ez,wo,len]=SIX[i],sh=mad3(s>0?J.shR:J.shL,C.F,-3.4*S,C.U,(i<2?1:-6)*S),
  an=lp(a0+sin(t*2+ph)*7+sw*w_*sin(PI*min(1,w_)*.5+.2)*(1+.3*sin(t*13+ph)*w_),o.a,o.k)*DG,B=nrm([f*cos(an),-sin(an),lp(s*.42+ez*.4,o.z,o.k)]),h=mad3(sh,B,lp(25+2.4*sin(t*1.7+ph),o.r,o.k)*S),m=[0,0,0],lim=F.y-9;if(h[1]>lim)h[1]=lim;ik(sh,h,14.4*S,14.4*S,-f*(i===3?-.2:.5),i<2?.7:.95,s*.35,m,1.08);
  const wa=an+lp(wo,o.w,o.k)*DG,D=nrm([f*cos(wa),-sin(wa),s*.18]),L_=len*(1+o.up)*S;
  // it slides along the ground, never through it
  if(o.k>.4){const lo=F.y-3+o.dig*S;if(h[1]+D[1]*L_>lo){const y=cl((lo-h[1])/L_,-1,1),q=Math.sqrt(1-y*y)/(Math.hypot(D[0],D[2])||1);D[0]*=q;D[2]*=q;D[1]=y}}
  return{s,i,w,sh,h,m,D,o,L:L_,tip:mad3(h,D,L_)}}
/* the weapon alone: in a hand, or stuck in the ground where it fell */
function sixArm(F,i,h,D,S,gl){const M=GL.M,f=F.f,U=UVS,t=F.t,w=SIX[i][3],V=[U.bron[0],lp(U.bron[1],U.bron[3],.14),U.bron[2],lp(U.bron[1],U.bron[3],.76)];M.id=80+i;M.sp=.45;const L_={ge:44,jian:8,mace:26,yue:27}[w];for(let k=0;k<3;k++){pt(k,mad3(h,D,lp(-13,L_,k/2)*S));RA[k]=RB[k]=1.8*S}frames(3,0,-1,.2);loft(3,7,U.sDark);M.sp=1;ball(mad3(h,D,-14*S),[1,0,0],[0,0,1],[0,1,0],2.4*S,U.gold,7);M.id=84+i;M.gw=F.glow+gl;const X=nrm([-D[1]*f,D[0]*f,0]),Y=crs(D,X);
   if(w==='jian'){M.sp=1;for(const[k,r]of[[8,5.4]]){pt(0,mad3(h,D,k*S,X,-r*S));pt(1,mad3(h,D,(k+1.4)*S));pt(2,mad3(h,D,k*S,X,r*S));RA[0]=RB[0]=RA[2]=RB[2]=1.1*S;RA[1]=RB[1]=2.2*S;frames(3,0,0,1);loft(3,7,U.gold)}M.sp=1.4;blade_(h,D,S,[[9,3.1],[13,3.5],[38,3.1],[50,.2]],U.steel,1.1)}
   else if(w==='ge'){const p=mad3(h,D,38*S);M.sp=1.3;[[-9,2.4,.9],[-3,3.2,1.3],[3,3.4,1.4],[12,3,1.1],[21,2,.7],[27,.15,.1]].forEach(([k,r,q],j)=>{for(let c=0;c<3;c++){LC[j*3+c]=p[c]+(X[c]*k-D[c]*k*k*.012)*S;LB[j*3+c]=D[c];LA[j*3+c]=Y[c]}RB[j]=r*S;RA[j]=q*S});loft(6,9,U.steel);blade_(h,D,S,[[42,2],[47,3],[58,.15]],U.steel,1);M.sp=1;band_(h,D,34,37,2.9,U.gold,S,84,8);M.gw=F.glow;for(let k=0;k<2;k++){const p2=mad3(h,D,33*S),q=sin(t*4+k*2)*2;wisp([p2,[p2[0]-F.wx*.012+q,p2[1]+6*S,p2[2]+k*2],[p2[0]-F.wx*.03+q*2,p2[1]+12*S,p2[2]+k*3]],[1.4*S,1.9*S,.2*S],U.red,88,6)}}
   else if(w==='yue'){const p=mad3(h,D,24*S);M.sp=.9;[[1,4,2.4],[5,4.6,2],[10,8.4,1.5],[15,12.2,1],[18.6,14.6,.6],[20,15.2,.1]].forEach(([k,r,q],j)=>{for(let c=0;c<3;c++){LC[j*3+c]=p[c]+X[c]*k*S;LB[j*3+c]=D[c];LA[j*3+c]=Y[c]}RB[j]=r*S;RA[j]=q*S});loft(6,12,U.yue)}
   else{const p=mad3(h,D,31*S);M.sp=.9;ball(p,X,Y,D,7.4*S,V,12,1.1);M.gw=F.glow;M.sp=1;for(let k=0;k<8;k++){const g=k/8*TAU,d=nrm(mad3([0,0,0],X,cos(g),Y,sin(g),D,(k%2)*.9-.45));wisp([mad3(p,d,6*S),mad3(p,d,9*S),mad3(p,d,12.6*S)],[2*S,1.3*S,.1*S],U.gold,85,6)}}
   M.gw=F.glow}
const juArms=F=>{const M=GL.M,S=F.sc,U=UVS,gl=F.gl||0,V=[U.bron[0],lp(U.bron[1],U.bron[3],.14),U.bron[2],lp(U.bron[1],U.bron[3],.76)];
  for(let i=0;i<4;i++){const q=sixAt(F,i),o=q.o;M.sp=.35;brawn(q.sh,q.m,q.h,S,.80,U.armG,52+i);M.sp=.8;cuff(q.m,q.h,.40,.88,5.6,4.6,S,V,76+i);fist(q.h,q.D,S,58+i,.86);if(!o.off)sixArm(F,i,q.h,q.D,S*(1+o.up),max(gl*.6*(1-o.k),o.gl))}
  // what has been knocked out of them lies where it fell. it does not flinch when he does
  if(F.fell&&F.fell.length){const fl=M.fl;M.fl=0;for(const d of F.fell){const D=nrm([cos(d.a),sin(d.a),.12]);sixArm(F,d.i,[d.x,d.y,d.z],D,S,d.gl||0)}M.fl=fl}};
DRESS.general={...DRESS.general,own:chiBody,more:null,flags:0,pads:0,helm:0,sw:14.6,cr:1.45,rt:[13.2,7.8,8.6,11.6,12.4,4.6],cape:{nx:9,ny:10,len:104,w0:50,w1:108,uv:'capG'},skirt:{f:{nx:7,ny:7,len:52,w0:44,w1:58},b:{nx:9,ny:7,len:62,w0:84,w1:112},uv:'sk2'}};
/* 偃月: a beast's mouth holding a moon */
ARMS_.glaive=(F,rod)=>{const M=GL.M,J=F.J,S=F.sc,W=F.wd,N=F.wn,U=UVS,big=!!U.gv,D=nrm(N).map(v=>-v),X=crs(W,D),at=(k,d,x=0)=>mad3(J.haR,W,k*S,D,d*S,X,x*S);M.sp=.4;rod(J.haR,W,-52,56,2.4,'sDark',40);M.sp=1;M.id=41;ball(at(-53,0),X,D,W,3.2*S,U.gold,8,1.2);band_(J.haR,W,-46,-43,3.3,U.gold,S,41);band_(J.haR,W,40,43,3.4,U.gold,S,41);
 // the socket: a head with its jaws open
 M.id=47;M.sp=.9;[[47,2.8,2.8,0],[50,4.8,4.4,0],[55,6,5,.4],[59,5.6,4.4,.6],[62,4.2,3.2,.8]].forEach(([k,a,b,d],i)=>{pt(i,at(k,d));for(let c=0;c<3;c++){LA[i*3+c]=X[c];LB[i*3+c]=D[c]}RA[i]=b*S;RB[i]=a*S});loft(5,10,big?U.bron:U.gold,.1,.7);for(const s of[-1,1]){M.id=48;ball(at(56,2.6,s*4),X,D,W,1.7*S,U.gold,7);wisp([at(58,-4),at(60,-8.4,s),at(56,-12,s*2)],[1.7*S,1.4*S,.1*S],U.gold,48,6);wisp([at(60,4.4,s*2.2),at(64,5.6,s*2),at(67,4.6,s*1.4)],[1.3*S,1*S,.1*S],big?U.ivory:U.gold,48,6)}
 M.id=43;M.sp=1.3;M.gw=F.glow+(F.gl||0);[[60,-2.6,3,1.9],[66,-4.4,6.6,1.8],[74,-5.2,9.6,1.6],[84,-4.6,11,1.4],[94,-2.2,10.4,1.1],[102,1.8,7.8,.8],[108,6.4,3.8,.5],[111,9.4,.2,.1]].forEach(([k,a,b,h],i)=>{const m=(a+b)/2,r=abs(b-a)/2;pt(i,at(k,m));for(let c=0;c<3;c++){LA[i*3+c]=X[c];LB[i*3+c]=D[c]}RA[i]=h*S;RB[i]=max(.1,r)*S});M.sub=2;loft(8,12,big?U.gv:U.steel);M.sub=1;
 // a hook on the back of the moon
 M.id=49;M.sp=1;M.gw=F.glow;wisp([at(76,-5),at(80,-9.6),at(88,-12.4)],[2.6*S,1.9*S,.1*S],big?U.bron:U.steel,49,6,.5);
 M.sp=.2;const p=at(46,0);for(let i=0;i<3;i++){const w=sin(F.t*4+i*2)*3,L_=(16+i*2)*S;wisp([p,[p[0]-F.wx*.010+w*.3,p[1]+L_*.34,p[2]+(i-1)*2],[p[0]-F.wx*.024+w,p[1]+L_*.72,p[2]+(i-1)*4],[p[0]-F.wx*.036+w*1.7,p[1]+L_,p[2]+(i-1)*5]],[1.6,2.4,2,.2].map(v=>v*S),U.red,44,6)}};
