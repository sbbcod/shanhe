'use strict';
/* ---- what moves, gives way, throws, burns or bites. every country has its own set, and they all speak the same way:
   what rides on a curl of cloud travels; what is cracked will fall; what shines blue is only there half the time ---- */
/* ================= what floats ================= */
const curl_=(c,x,y,s,a=1)=>{c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=a;c.beginPath();c.moveTo(-46,4);c.bezierCurveTo(-60,4,-60,-14,-44,-14);c.bezierCurveTo(-42,-32,-14,-34,-9,-18);c.bezierCurveTo(2,-34,32,-28,28,-11);c.bezierCurveTo(48,-15,56,6,38,8);c.quadraticCurveTo(10,16,-46,4);c.closePath();c.fillStyle=lin(c,0,-30,0,12,[0,'#fffdf6'],[1,'#cddcdc']);c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();for(const[X,Y,r,d]of[[-42,-4,7,1],[-9,-10,9,1],[27,-2,8,-1]]){c.lineWidth=2;c.beginPath();for(let i=0;i<=20;i++){const u=i/20,g=u*1.5*TAU,q=r*(1-u*.85);c.lineTo(X+cos(g*d)*q,Y+sin(g*d)*q)}c.stroke()}c.restore()};
const PLT={
 raft(c,w,q){curl_(c,-w*.24,36,.62);curl_(c,w*.26,38,.56);for(let r=0;r<2;r++){const y=2+r*11;c.fillStyle=lin(c,0,y-6,0,y+6,[0,q.wood[1]],[.4,q.wood[0]],[1,q.wood[2]]);c.beginPath();c.roundRect(-w/2+r*7,y-6,w-r*14,12,6);c.fill();c.lineWidth=2.6;c.strokeStyle=INK;c.stroke();for(let x=-w/2+24+r*13;x<w/2-10;x+=38)edge(c,[[x,y-6],[x,y+6]],2.4,INK,.75)}for(const u of[-.34,.34]){c.strokeStyle='#d8c08a';c.lineWidth=6;c.beginPath();c.moveTo(w*u,-6);c.lineTo(w*u+4,20);c.stroke();c.strokeStyle=INK;c.lineWidth=1.4;c.stroke()}},
 blink(c,w,q){glow_(c,0,6,w*.62,q.k==='zhong'?'#ff8a4a':'#7fb4ff',.30);c.fillStyle=lin(c,0,-4,0,16,[0,q.k==='zhong'?'#ffb27a':'#cfe4ff'],[1,q.k==='zhong'?'#7a2f2a':'#4a62a8']);c.beginPath();c.roundRect(-w/2,-4,w,17,5);c.fill();c.lineWidth=3;c.strokeStyle=q.k==='zhong'?'#3a1216':'#1c2450';c.stroke();c.fillStyle=q.k==='zhong'?'#ffe0a0':'#ffffff';for(let x=-w/2+18;x<w/2-6;x+=30){c.beginPath();c.moveTo(x,-1);c.quadraticCurveTo(x+9,5,x,11);c.quadraticCurveTo(x-9,5,x,-1);c.fill()}for(const s of[-1,1])for(let i=0;i<3;i++)stroke(c,qpts([s*w*(.42-i*.14),13],[s*w*(.44-i*.14)+6,26],[s*w*(.40-i*.14)-4,36+i*5],8),6-i,q.k==='zhong'?'#ff9a4a':'#8fc0ff',.7,{pr:k=>1-k})},
 cloud(c,w,q,s){seed(s+w);const n=Math.max(3,Math.round(w/54));c.save();c.shadowColor='rgba(90,130,150,.35)';c.shadowBlur=10;c.shadowOffsetY=8;for(let p=0;p<2;p++){c.beginPath();c.moveTo(-w/2,14);for(let i=0;i<n;i++){const x0=-w/2+i*w/n,x1=x0+w/n;c.bezierCurveTo(x0-4,-10-8*h1(i,s),x1+4,-10-8*h1(i+3,s),x1,4+4*h1(i,s+4))}c.quadraticCurveTo(w/2+16,20,w*.36,25);for(let i=n-1;i>=0;i--){const x=-w/2+(i+.5)*w/n;c.quadraticCurveTo(x,25+13*h1(i,s+7),x-w/n*.4,23)}c.quadraticCurveTo(-w/2-16,20,-w/2,14);c.closePath();if(!p){c.fillStyle=lin(c,0,-12,0,34,[0,'#ffffff'],[.55,'#eef5f6'],[1,'#a9c6d2']);c.fill();c.shadowColor='transparent'}else{c.lineWidth=3;c.strokeStyle=INK;c.stroke()}}c.restore();for(let i=0;i<n;i++){const X=-w/2+(i+.5)*w/n,r=8,d=i%2?1:-1;c.lineWidth=2;c.strokeStyle=rgba(INK,.75);c.beginPath();for(let k=0;k<=20;k++){const u=k/20,g=u*1.5*TAU,Q=r*(1-u*.85);c.lineTo(X+cos(g*d)*Q,9+sin(g*d)*Q)}c.stroke()}},
 chain(c,w,q){for(const s of[-1,1])chain(c,s*w*.40,-4,s*w*.40,-72,0,10);c.fillStyle=lin(c,0,-4,0,16,[0,q.wood[1]],[1,q.wood[2]]);c.fillRect(-w/2,-4,w,20);for(let x=-w/2+30;x<w/2-8;x+=36)edge(c,[[x,-4],[x,16]],2.2,INK,.7);edge(c,line(-w/2-2,-4,w/2+2,-4,8,.6),3.2,INK,.95);edge(c,line(-w/2,16,w/2,16,8,.6),3.6,INK,.95);for(const s of[-1,1]){c.fillStyle='#55505a';c.fillRect(s*w*.40-9,-8,18,28);c.lineWidth=2.6;c.strokeStyle=INK;c.strokeRect(s*w*.40-9,-8,18,28)}for(const x of[-w*.18,w*.18])poly(c,[[x-7,16],[x+7,16],[x,38]],lin(c,x-7,0,x+7,0,[0,'#d8d2c4'],[1,'#5a565c']),2.4)},
 slab(c,w,q,s){seed(s+3);const P_=[[-w/2,-4],[w/2,-4],[w/2-4,14],[w*.3,rr(20,28)],[w*.05,rr(17,24)],[-w*.22,rr(20,30)],[-w/2+5,13]];poly(c,P_,lin(c,0,-4,0,28,[0,q.rk[3]],[.3,q.rk[2]],[1,q.rk[0]]),3.4);for(let i=0;i<3;i++){const x=(i-1)*w*.28+rr(-8,8);edge(c,[[x,-3],[x+rr(-9,9),7],[x+rr(-9,9),14],[x+rr(-14,14),23]],2.6,INK,.86)}for(let i=0;i<6;i++){c.fillStyle=rgba(INK,.4);c.beginPath();c.arc(rr(-w/2,w/2),rr(30,46),rr(1.4,3.4),0,7);c.fill()}},
 rib(c,w,q,s){seed(s);const n=Math.max(3,Math.round(w/34));for(let i=0;i<n;i++){const x=-w/2+(i+.5)*w/n;edge(c,qpts([x,4],[x+6,26],[x-10,48+10*sin(i*1.7)],8),8,'#cdb98a',1,{pr:k=>1.1-k*.7});edge(c,qpts([x-3,4],[x+3,26],[x-13,48+10*sin(i*1.7)],8),1.8,INK,.8)}edge(c,qpts([-w/2,2],[0,-5],[w/2,2],14),15,'#ecdfba',1);edge(c,qpts([-w/2-3,-5],[0,-12],[w/2+3,-5],14),2.8,INK,.95);edge(c,qpts([-w/2-3,9],[0,2],[w/2+3,9],14),3,INK,.95);for(let i=0;i<=n;i++){const x=-w/2+i*w/n;c.fillStyle='#f4ead0';c.beginPath();c.ellipse(x,1-3*sin(PI*i/n),6.5,9,0,0,7);c.fill();c.lineWidth=2;c.strokeStyle=INK;c.stroke()}},
 lily(c,w,q,s){seed(s+9);c.fillStyle=lin(c,0,-6,0,15,[0,'#8fae4a'],[.5,'#5f8a3a'],[1,'#33502a']);c.beginPath();c.moveTo(-w/2,-7);c.quadraticCurveTo(-w*.46,3,-w*.36,7);c.quadraticCurveTo(0,17,w*.36,7);c.quadraticCurveTo(w*.46,3,w/2,-7);c.quadraticCurveTo(w*.3,-1,0,-2);c.quadraticCurveTo(-w*.3,-1,-w/2,-7);c.closePath();c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();for(let i=-4;i<=4;i++)edge(c,qpts([i*w*.02,10],[i*w*.07,4],[i*w*.115,-1],6),1.6,'#c9d88a',.6);edge(c,qpts([0,11],[8,40],[-6,96],10),6,'#4a6a34',.9);if(s%2){const x=w*.30;for(let i=-2;i<=2;i++){c.fillStyle=i?'#e8a8b8':'#f8d8de';c.beginPath();c.ellipse(x+i*6,-13,5,13,i*.42,0,7);c.fill();c.lineWidth=1.8;c.strokeStyle=INK;c.stroke()}}},
 floe(c,w,q,s){seed(s+5);const P_=[[-w/2,-3],[-w*.2,-6],[w*.2,-4],[w/2,-3],[w/2-6,14],[w*.26,rr(24,40)],[w*.02,rr(18,30)],[-w*.25,rr(28,46)],[-w/2+8,15]];poly(c,P_,lin(c,0,-6,0,44,[0,'#ffffff'],[.28,'#cfe6ec'],[.6,'#7fb4c6'],[1,'#3a6f8c']),3.2,'#16303f');poly(c,[[-w*.30,0],[-w*.05,-2],[-w*.16,14]],'rgba(255,255,255,.55)');poly(c,[[w*.14,0],[w*.32,1],[w*.24,17]],'rgba(20,60,86,.26)');for(let i=0;i<4;i++)edge(c,line(rr(-w*.4,w*.4),4,rr(-w*.4,w*.4),24,4,2),1.5,'#16303f',.36)},
 lift(c,w,q){for(const s of[-1,1])chain(c,s*w*.42,-6,s*w*.42,-72,0,12,'#6a5c60');poly(c,[[-w/2,-4],[w/2,-4],[w/2-6,20],[-w/2+6,20]],lin(c,0,-4,0,20,[0,q.rk[3]],[.3,q.rk[1]],[1,q.rk[0]]),3.6);c.strokeStyle=rgba(INK,.6);c.lineWidth=2;for(let x=-w/2+20;x<w/2-14;x+=26){c.beginPath();c.moveTo(x,2);c.lineTo(x+14,2);c.lineTo(x+14,12);c.lineTo(x+5,12);c.lineTo(x+5,7);c.stroke()}},
 sand(c,w,q,s){c.fillStyle=lin(c,0,-4,0,90,[0,'#f0d79c'],[.3,'#dcb674'],[1,'rgba(168,116,58,.0)']);c.beginPath();c.moveTo(-w/2,0);for(let i=0;i<=20;i++)c.lineTo(-w/2+w*i/20,2*sin(i*1.3));c.lineTo(w/2,96);c.lineTo(-w/2,96);c.closePath();c.fill();for(let k=0;k<4;k++){const y=8+k*13,W_=w*(.78-k*.17),p=[];for(let i=0;i<=24;i++){const a=PI*i/24;p.push([-cos(a)*W_/2,y+sin(a)*(9-k)])}edge(c,p,2.6,'#8a5a2c',.42-.07*k)}}
};
/* ================= what bites, painted by the running yard ================= */
const HZW=88;
const HAZ={
 stake(c,q){seed(4);for(let i=0;i<7;i++){const x=-38+i*12.6+rr(-3,3),h=rr(30,48),a=rr(-.14,.14),r=rr(5,7);c.save();c.translate(x,8);c.rotate(a);c.fillStyle=lin(c,-r,0,r,0,[0,'#c9d88a'],[.4,'#8aa04a'],[1,'#4a5a28']);c.beginPath();c.moveTo(-r,0);c.lineTo(-r,-h*.62);c.lineTo(r*.9,-h-9);c.lineTo(r,0);c.closePath();c.fill();c.lineWidth=2.6;c.strokeStyle=INK;c.stroke();c.fillStyle='#f0e6b8';c.beginPath();c.moveTo(-r,-h*.62);c.lineTo(r*.9,-h-9);c.lineTo(r*.6,-h*.60);c.closePath();c.fill();c.stroke();edge(c,[[-r,-h*.3],[r,-h*.3]],2,INK,.7);c.restore()}},
 spear(c,q){seed(6);for(let i=0;i<7;i++){const x=-38+i*12.6+rr(-3,3),h=rr(34,56),a=rr(-.26,.26);c.save();c.translate(x,8);c.rotate(a);edge(c,[[0,0],[0,-h+14]],5,'#5a3a24',1);poly(c,[[-6,-h+16],[0,-h-10],[6,-h+16],[0,-h+22]],lin(c,-6,0,6,0,[0,'#f2ebda'],[.5,'#a49e98'],[1,'#4a464c']),2.4);if(i%3===0)stroke(c,[[0,-h+20],[9,-h+28],[7,-h+42]],6,'#b8261c',.95,{pr:k=>1.1-k});c.restore()}},
 axe(c,q){seed(8);for(let i=0;i<4;i++){const x=-33+i*22+rr(-3,3),h=rr(26,40),f=i%2?1:-1;c.save();c.translate(x,8);c.scale(f,1);c.rotate(rr(-.2,.2));edge(c,[[0,0],[0,-h]],6,'#4a3026',1);c.fillStyle=lin(c,-2,0,26,0,[0,'#4a4448'],[.6,'#a09a94'],[1,'#efe8d8']);c.beginPath();c.moveTo(-4,-h-8);c.quadraticCurveTo(14,-h-12,24,-h-26);c.quadraticCurveTo(34,-h,24,-h+24);c.quadraticCurveTo(14,-h+10,-4,-h+8);c.closePath();c.fill();c.lineWidth=2.8;c.strokeStyle=INK;c.stroke();c.restore()}},
 ice(c,q){seed(3);for(let i=0;i<8;i++){const x=-39+i*11.2+rr(-3,3),h=rr(24,56),r=rr(5,8.5);poly(c,[[x-r,9],[x+rr(-3,3),-h],[x+r,9]],lin(c,x-r,0,x+r,0,[0,'#ffffff'],[.42,'#bcdde6'],[.5,'#6fa8be'],[1,'#2f6480']),2.4,'#16303f')}},
 fox(c,q){seed(2);for(let i=0;i<5;i++){const x=-34+i*17,r=rr(9,14);c.fillStyle=lin(c,0,-r,0,8,[0,'#8a90b8'],[1,'#343a64']);c.beginPath();c.ellipse(x,2,r,r*.62,0,0,7);c.fill();c.lineWidth=2.6;c.strokeStyle=INK;c.stroke()}},
 fire(c,q){for(const x of[-22,22]){poly(c,[[x-18,9],[x-14,-8],[x-8,-14],[x+8,-14],[x+14,-8],[x+18,9]],lin(c,x-18,0,x+18,0,[0,'#c9a45a'],[.4,'#8a7040'],[1,'#3a3428']),3);c.fillStyle='#140d10';c.beginPath();c.ellipse(x,-12,8,3.4,0,0,7);c.fill();for(const s of[-1,1]){c.fillStyle='#ffb24a';c.beginPath();c.arc(x+s*7,-3,2.4,0,7);c.fill()}}},
 pois(c,q){c.fillStyle=lin(c,0,-6,0,80,[0,'rgba(190,220,80,.95)'],[.12,'rgba(120,160,50,.94)'],[.6,'rgba(70,90,50,.95)'],[1,'rgba(60,44,70,.97)']);c.fillRect(-HZW/2,0,HZW,90);for(let i=0;i<8;i++){const x=(i*31)%HZW-HZW/2,y=16+(i*23)%60;c.strokeStyle='rgba(220,240,140,.55)';c.lineWidth=2;c.beginPath();c.arc(x,y,3+i%3*2,0,7);c.stroke()}},
 sea(c,q){c.fillStyle=lin(c,0,-6,0,90,[0,'rgba(150,200,210,.95)'],[.12,'rgba(70,130,152,.94)'],[.6,'rgba(28,66,90,.96)'],[1,'rgba(14,30,46,.98)']);c.fillRect(-HZW/2,0,HZW,90)},
 // what the sand keeps: ribs and horns, points up
 sand(c,q){seed(14);for(let i=0;i<7;i++){const x=-39+i*13+rr(-3,3),h=rr(28,50),b=rr(-15,15),r=rr(4.4,6.6),L=[],R_=[];for(let k=0;k<=8;k++){const u=k/8,X=x+b*u*u,Y=8-h*u,w=r*(1-u*u*.96);L.push([X-w,Y]);R_.push([X+w,Y])}poly(c,L.concat(R_.reverse()),lin(c,x-r,0,x+r,0,[0,'#fff6dc'],[.45,'#e6d3a4'],[1,'#a08455']),2.6);edge(c,[[x-r*.2,2],[x+b*.3,8-h*.55]],1.4,'#8a6f42',.6);if(i%3===1){const X=x+b*.18;poly(c,[[X-r*1.5,8-h*.34],[X-r*1.2,8-h*.46],[X+r*1.3,8-h*.44],[X+r*1.5,8-h*.32]],'#d8c290',2)}}}
};
const LIQ={pois:['#cfe86a','#7fa03a'],sea:['#eef6f2','#4f8ca0']},SPR={spring:'bow',shroom:'shroom'};
// Country painters keep the ferry net, pail, hot chains, spear pit and cave fungus.
function parkSlots(q){
 if(!q||q.k==='home'||q.k==='ting')return {};
 const k=q.k,d={};
 if(q.sw==='press')d.nx07_press='press';
 if(q.sw&&q.sw!=='none')d[q.sw==='ram'?'nx07_ram':'nx07_log']='log';
 if(k==='yi')return d;
 d.nx08_wall='wall';d.nx08_crack='crack';
 if(k!=='du')d.nx02_bow='bow';
 d.nx02_spring_drum='drum';if(k!=='zhang')d.nx02_shroom='shroom';
 if(k!=='du'&&k!=='guan')d['nx05_'+(q.haz==='sand'?'sand_horn':q.haz)]='haz';
 if(k!=='du'&&k!=='yan'){
  const kind={tian:'hemp',huang:'hemp',feng:'iron',chang:'iron',ming:'iron',qing:'iron',zhong:'bronze',guan:'ladder',bing:'ice'}[k]||'vine';
  d['nx06_'+kind]='vine';d['nx06_'+kind+'_end']='vend'
 }
 if(k==='feng'||k==='guan'){d.nx06_zip_pole='pole';d.nx06_zip_rope='zipRope'}
 return d
}
const parkKeys=q=>Object.keys(parkSlots(q));
const parkPair={vine:'vend',vend:'vine',wall:'crack',crack:'wall',pole:'zipRope',zipRope:'pole'};
// Leave the old monument up until both faces and the moving sun are on the GPU.
function parkStele(g,k){
 const n=k==='stele0'?'stoneOff':k==='stele1'?'stoneOn':'stoneSun';
 if(g.st0||g[n]||!pixOk(k)||k==='stele1'&&!pixOk('stelesun'))return false;
 g[n]=spr(...PIXD[k][1],min(1.5,A.k),c=>{
  pix(c,k);
  if(k==='stele1'){c.globalCompositeOperation='destination-out';pix(c,'stelesun');c.globalCompositeOperation='source-over'}
 },{dry:1});
 if(g.stoneOff&&g.stoneOn&&g.stoneSun){
  if(g.stele){g.st0=g.stele;delete g.stele}
  pixSwap(g,'st0',g.stoneOff);g.st1=g.stoneOn;g.sts=g.stoneSun;
  delete g.stoneOff;delete g.stoneOn;delete g.stoneSun
 }
 return true
}
// Bake one at a time. Leave a waiting half in the scene bank so dropScene can free it.
function parkLate(s,k){
 if(k==='stele0'||k==='stele1'||k==='stelesun')return parkStele(s.g,k);
 const g=s.g,n=s.park?.[k];if(!n||g[n]?.pic||g['wait_'+n]||!pixOk(k))return false;
 const mate=parkPair[n],kk=min(k.startsWith('nx06_')?2:1.5,A.k);
 let p;
 if(n==='wall'||n==='haz'||n==='zipRope'||n==='vine'){
  // Fill the complete texel grid at fractional resolutions, especially across water.
  const b=PIXD[k][1],im=n==='wall'?pixTile(k,128,460,s.tone&&s.tone.map(v=>v*.8)):PIX[k].im;
  p=spr(...b,kk,c=>{c.save();c.setTransform(1,0,0,1,0,0);c.imageSmoothingQuality='high';c.drawImage(im,0,0,c.canvas.width,c.canvas.height);c.restore()});
  if(n==='wall')im.width=im.height=0;
  p.pic=1
 }else p=pixPart(k,kk);
 if(mate){
  const pending='wait_'+mate;
  if(!g[pending]){g['wait_'+n]=p;return true}
  pixSwap(g,mate,g[pending]);delete g[pending]
 }
 pixSwap(g,n,p);return true
}
const parkPaint=s=>{const q=s.q,k=A.k,g=s.g,kk=min(1.5,k);
 s.park=parkSlots(q);for(const key in s.park)parkLate(s,key);
 g.haz=g.haz||spr(-HZW/2,-78,HZW/2,q.haz==='pois'||q.haz==='sea'?90:12,kk,c=>HAZ[q.haz](c,q));
 g.bow=g.bow||spr(-62,-52,62,14,kk,c=>{poly(c,[[-46,8],[-40,-8],[-24,-8],[-18,8]],'#8a7a5a',3);poly(c,[[18,8],[24,-8],[40,-8],[46,8]],'#8a7a5a',3);const p=qpts([-46,-4],[0,-66],[46,-4],20);stroke(c,p,13,INK,1,{pr:()=>1});stroke(c,p,9,q.wood[0],1,{pr:()=>1});stroke(c,p.map(a=>[a[0]-1,a[1]-2]),3,q.wood[1],1,{pr:()=>1});for(const i of[4,8,12,16])edge(c,[[p[i][0]-3,p[i][1]-5],[p[i][0]+3,p[i][1]+5]],2.4,INK,.8);edge(c,[[-34,-6],[34,-6]],2.6,'#d8c08a',1)});
 g.drum=g.drum||spr(-62,-52,62,14,kk,c=>{c.fillStyle=lin(c,-44,0,44,0,[0,'#7a2016'],[.4,'#c0402a'],[1,'#5a170f']);c.beginPath();c.moveTo(-42,-30);c.quadraticCurveTo(-52,-8,-40,9);c.lineTo(40,9);c.quadraticCurveTo(52,-8,42,-30);c.closePath();c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();c.fillStyle=GOLD;for(let i=-4;i<=4;i++){c.beginPath();c.arc(i*10,-22,2.4,0,7);c.fill();c.beginPath();c.arc(i*9.6,4,2.4,0,7);c.fill()}c.fillStyle='#efdcb0';c.beginPath();c.ellipse(0,-31,43,10,0,0,7);c.fill();c.lineWidth=3;c.stroke();c.strokeStyle='rgba(150,50,30,.7)';c.lineWidth=2;c.beginPath();c.ellipse(0,-31,24,5,0,0,7);c.stroke()});
 g.shroom=g.shroom||spr(-62,-60,62,14,kk,c=>shroom(c,0,8,74,104,q.k==='ze'?'#a8483a':'#8a4a7a'));
 const ch=/feng|chang|zhong|ming|qing/.test(q.k);g.vend=g.vend||spr(-24,-4,24,56,kk,c=>{if(ch){chain(c,0,0,0,16,0,12,q.k==='zhong'?'#a8864a':'#5a545c');c.lineWidth=9;c.strokeStyle=INK;c.beginPath();c.arc(0,32,13,-1.2,PI+.6);c.stroke();c.lineWidth=5;c.strokeStyle=q.k==='zhong'?'#c8a45a':'#7d7780';c.beginPath();c.arc(0,32,13,-1.2,PI+.6);c.stroke()}else{const C=q.k==='tian'||q.k==='huang'?'#cdb27a':'#6f8a3c',o=[[-5,0],[5,0],[6,16],[-6,16]];poly(c,o,C,2.6);c.fillStyle=C;c.beginPath();c.ellipse(0,18,9,8,0,0,7);c.fill();c.lineWidth=2.6;c.strokeStyle=INK;c.stroke();for(let i=-2;i<=2;i++)stroke(c,[[i*2,24],[i*3.4,36],[i*4.6+rr(-2,2),rr(42,52)]],3.4,i%2?C:INK,1,{pr:k=>1.1-k})}});g.vine=g.vine||spr(-20,-2,20,122,kk,c=>{if(ch){chain(c,0,0,0,120,0,12,q.k==='zhong'?'#a8864a':'#5a545c')}else{for(const o of[-3.4,3.4]){const p=[];for(let i=0;i<=24;i++)p.push([o*cos(i/24*TAU*2),i*5]);edge(c,p,5.6,INK,1);edge(c,p,3.4,q.k==='tian'||q.k==='huang'?'#cdb27a':'#6f8a3c',1)}if(q.k!=='tian'&&q.k!=='huang')for(let i=0;i<9;i++){const y=8+i*13,s=i%2?1:-1,a=s>0?.5:PI-.5;c.fillStyle=['#2f6b4c','#5f9a55','#3f7a3f'][i%3];c.beginPath();c.ellipse(s*11,y+4,10,4.4,s*.5,0,7);c.fill();c.lineWidth=1.4;c.strokeStyle=INK;c.stroke()}}});
 g.press=g.press||spr(-90,-130,90,50,kk,c=>{poly(c,[[-60,-126],[60,-126],[60,-104],[-60,-104]],'#5a4a48',3);poly(c,[[-78,-104],[78,-104],[82,0],[-82,0]],lin(c,-82,0,82,0,[0,q.rk[3]],[.35,q.rk[1]],[1,q.rk[0]]),4.4);c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.arc(-30,-66,9,0,7);c.moveTo(39,-66);c.arc(30,-66,9,0,7);c.stroke();c.fillStyle='#d8543a';for(const x of[-30,30]){c.beginPath();c.arc(x,-66,4,0,7);c.fill()}edge(c,[[-48,-86],[-16,-78]],6,INK,1);edge(c,[[48,-86],[16,-78]],6,INK,1);poly(c,[[-44,-40],[44,-40],[50,-16],[-50,-16]],'#1a1418',3);c.fillStyle='#e6d8b4';for(let i=0;i<6;i++){c.beginPath();c.moveTo(-42+i*14.4,-40);c.lineTo(-35+i*14.4,-24);c.lineTo(-28+i*14.4,-40);c.fill()}for(let i=0;i<9;i++)poly(c,[[-80+i*18,0],[-71+i*18,20],[-62+i*18,0]],'#8d857c',2.2)});
 g.log=g.log||spr(-40,-40,40,40,kk,c=>{if(q.sw==='ram'){c.fillStyle=rad(c,-8,-8,40,[0,'#8d8a92'],[.6,'#4a484e'],[1,'#1f1d22']);c.beginPath();c.arc(0,0,25,0,7);c.fill();c.lineWidth=3.4;c.strokeStyle=INK;c.stroke();for(let i=0;i<8;i++){const a=i/8*TAU;c.save();c.rotate(a);poly(c,[[23,-7],[38,0],[23,7]],'#c9c4b8',2.6);c.restore()}}else{c.fillStyle=rad(c,-6,-6,34,[0,'#d8b27a'],[.5,'#a87a48'],[1,'#5a3a22']);c.beginPath();c.arc(0,0,30,0,7);c.fill();c.lineWidth=3.6;c.strokeStyle=INK;c.stroke();c.lineWidth=2;for(const r of[8,15,22]){c.beginPath();c.arc(1,1,r,0,7);c.stroke()}for(let i=0;i<10;i++){const a=i/10*TAU;c.save();c.rotate(a);poly(c,[[28,-5],[38,0],[28,5]],'#d8cba8',2.2);c.restore()}}});
 g.crack=g.crack||spr(-60,-60,60,60,kk,c=>{seed(5);for(let i=0;i<6;i++){let a=i/6*TAU+rr(-.3,.3),x=0,y=0;const p=[[0,0]];for(let j=0;j<4;j++){a+=rr(-.6,.6);x+=cos(a)*14;y+=sin(a)*14;p.push([x,y])}edge(c,p.map(q=>[q[0]+1.5,q[1]+2]),3,'#f6e8c8',.6,{pr:k=>1-k*.7});edge(c,p,5,INK,.95,{pr:k=>1.1-k*.8})}});
 g.pole=g.pole||spr(-20,-120,20,10,kk,c=>{poly(c,[[-7,8],[-6,-104],[6,-104],[7,8]],lin(c,-7,0,7,0,[0,q.wood[1]],[1,q.wood[2]]),3);c.fillStyle='#5a545c';c.beginPath();c.arc(0,-100,10,0,7);c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke()});
 if(pixOk('stele0')&&pixOk('stele1')&&pixOk('stelesun')){
  for(const n of ['stele0','stele1','stelesun'])parkLate(s,n)
 }
 else g.stele=spr(-46,-150,46,14,kk,c=>{poly(c,[[-38,10],[-32,-10],[32,-10],[38,10]],'#6f6a62',3);stele(c,0,-8,50,124,{ch:'界',a:'#8f8b82',b:'#4a484a'})})};
/* ================= how they behave ================= */
const phs=(T,p,o=0)=>((T+o)%p+p)%p/p,isLiq=k=>k==='pois'||k==='sea';
function parkRide(l,dx,dy){for(const b of[P,...foes])if(b&&b.on===l&&(b.gr||b===P&&b.coy>.05)){const nx=b.x+dx,t=dx?colY(nx+sgn(dx)*13,l.y):0;if(!(t!==null&&dx&&t<l.y-13))b.x=nx;b.y=l.y;if(b===P&&P.F){P.F.x+=dx;
 // Keep both ends of the execution on the same platform through the follow-through.
 const a=P.act;if(a?.n==='EX'&&a.ride===l){if(b.x===nx){a.x0+=dx;a.x1+=dx}a.y0+=dy;a.y1+=dy}}}}
/* it comes to whichever end he is at and waits there. stand on it and it goes up; at the top, hold down and it goes down */
function liftStep(l,h){const u=l.up,x=(l.x0+l.x1)/2,on=P.on===l&&(P.gr||P.coy>.05),at=(u.y0-l.y)/(u.y0-u.y1),q=L.cur,shut=q&&abs(u.y0-q.y)<70&&q.up?.some(X=>abs(X-x)<SHW),t0=u.to;
 if(on){u.s=at<.02&&!I.d&&(abs(P.vx)<90||I.u)||at>.98&&I.d?u.s+h:0;if(I.d&&at>.02&&at<.98||at>.98&&u.s>.14)u.to=0;else if(I.u&&at>.02||at<.02&&u.s>.20)u.to=1;
  // A lift coming from below must finish bringing him in, even with another shaft directly above.
  if(shut)u.to=0;else if(q&&abs(u.y1-q.y)<70&&q.dn?.some(X=>abs(X-x)<SHW))u.to=1}
 else{u.s=0;if(abs(P.x-x)<460){if(abs(P.y-u.y0)<130)u.to=0;else if(abs(P.y-u.y1)<130&&!shut)u.to=1}}
 const d=(u.to?u.y1:u.y0)-l.y,v=sgn(d)*min(on?430:640,Math.sqrt(2400*abs(d)));if(u.to!==t0&&abs(d)>40&&abs(P.x-x)<700){SND.play('wood',.45,.8,pan(x));SND.play('crack',.18,.7,pan(x))}u.v+=cl(v-u.v,-2600*h,2600*h);let dy=u.v*h;if(abs(dy)>=abs(d)||abs(d)<.6){if(abs(d)>.6&&abs(P.x-x)<700)SND.play('wood',.4,1.1,pan(x));dy=d;u.v=0}l.y+=dy;if(dy)parkRide(l,0,dy)}
function parkStep(h){for(const l of L.led){
  if(l.up)liftStep(l,h);
  if(l.mv){const m=l.mv,u=.5-.5*cos(TAU*phs(T,m.T,m.p)),e=m.hold?ss(.12,.88,u):u,x=m.x+m.ax*e,y=m.y+m.ay*e,dx=x-l.x0,dy=y-l.y,w=l.x1-l.x0;l.x0=x;l.x1=x+w;l.y=y;if(dx||dy)parkRide(l,dx,dy)}
  if(l.cr){const c=l.cr;if(c.t>0){c.t+=h;if(c.t<.62){l.jx=sin(T*90)*2.4*(c.t/.62);if(Math.random()<h*26)FX.dust(rnd(l.x0,l.x1),l.y+16,0,1,.6)}else if(c.t<c.back){if(!l.off){l.off=1;l.vy=60;const X=pan((l.x0+l.x1)/2);if(l.v==='cloud')SND.play('cloth',.4,1.3,X);else{SND.play('crack',.6,.72,X);SND.play('quake',.22,1.5,X)}for(let i=0;i<6;i++)FX.dust(rnd(l.x0,l.x1),l.y+8,i%2?1:-1,1,.9);for(const b of[P,...foes])if(b.on===l){b.on=null;b.gr=false}}l.vy+=1500*h;l.jy=(l.jy||0)+l.vy*h;l.a=max(0,1-(c.t-.62)/.5)}else if(c.t<c.back+.4){l.jy=0;l.jx=0;l.a=(c.t-c.back)/.4}else{c.t=0;l.off=0;l.a=1;if(c.once)delete l.cr}}else if(P.on===l&&P.gr&&!c.once){c.t=.001;SND.play('wood',.4,1.3,pan(P.x))}}
  if(l.bl!==undefined){const on=L.sc==='zhong'?eyeDay(T)===(l.bl===0):phs(T,4.6,l.bl*2.3)<.60,u=L.sc==='zhong'?0:phs(T,4.6,l.bl*2.3);l.a=on?(u>.48?.55+.45*sin(T*26):1):.14;if(on===!!l.off){l.off=on?0:1;if(!on)for(const b of[P,...foes])if(b.on===l){b.on=null;b.gr=false}if(abs((l.x0+l.x1)/2-P.x)<520&&abs(l.y-P.y)<340){for(let i=0;i<5;i++)FX.add({s:'glow',x:rnd(l.x0,l.x1),y:l.y+rnd(-4,16),vy:-rnd(10,60),k0:.1,k1:.4,l:.4,a:.7,c:HX(L.sc==='zhong'?'#ff9a4a':'#8fc0ff'),ad:0xff000000,z:1})}}}
  if(l.sk){const s=l.sk;s.y??=l.y;const on=P.on===l&&P.gr;s.d=cl(s.d+(on?s.v:-s.v*.8)*h,0,s.m);const y=s.y+s.d+(s.b?sin(T*1.7+s.y+l.x0*.01)*s.b:0),dy=y-l.y;l.y=y;if(dy)parkRide(l,0,dy);l.off=s.d>=s.m-.5?1:l.off&&s.d>s.m*.35?1:0;if(l.off&&on){P.on=null;P.gr=false}l.a=l.off?.35:1}}
 for(const g of L.gm)GIM[g.k]&&GIM[g.k](g,h)}
const near_=(x,y,m=700)=>abs(P.x-x)<m&&abs(P.y-y)<m*.8;
const toss=(v,o={})=>{P.act=null;P.tr.end();P.tr2.end();P.os={A:MO.flip,t:0};P.F.play(MO.flip,36);P.loc='air';P.vy=-v;P.gr=false;P.on=null;P.jumped=1;P.coy=0;P.air=0;P.ac=0;P.adc=0;P.slp=0;P.hang=0;if(o.vx!==undefined)P.vx=o.vx};
/* a thing in the world hurts him: a fixed bite, a hop clear of it, and a moment to get away */
function bite(g,d,dir,o={}){if(P.inv>0||P.dead||st!=='play'||cine)return false;const hp=run.hp;if(!hurtHero(d*(1+.32*L.b),dir,null,{red:1,haz:1,...o}))return false;run.by=o.by||'haz';if(run.hp<=0)return true;P.inv=1.1;P.ih=1.1;if(o.up!==0){P.act=null;P.hurt=0;P.vy=-(o.up||600);P.vx=dir*(o.vx??150);P.gr=false;P.on=null;P.jumped=1;P.air=0;P.adc=0;P.loc='air'}return hp>run.hp}
/* the same for how it looks: (g,z,vis) */
const GIMD={};
const GIM={
 // floor that must not be touched
 haz(g,h){if(P.x>g.x0-6&&P.x<g.x1+6&&P.y>g.y-(isLiq(g.v)?-10:20)&&P.y<g.y+(g.d||40)+30){if(g.v==='fire'&&!g.on)return;if(!P.dead&&P.inv<=0){const mid=(g.x0+g.x1)/2,to=P.x<mid?-1:1;if(bite(g,isLiq(g.v)?11:10,to,{by:'haz_'+g.v,up:isLiq(g.v)?690:620})){if(isLiq(g.v))splashAt(P.x,g.y,g.v);else FX.ink(P.x,P.y-10,-PI/2,10,300,{c:HX('#b8261c')})}}}
  if(g.v==='fire'){const u=phs(T,2.9,g.p||0),on=u>.52;if(u>.40&&u<.52&&near_(g.x0,g.y)&&Math.random()<h*30)FX.add({s:'puff1',x:rnd(g.x0,g.x1),y:g.y-14,vy:-rnd(30,90),k0:.1,k1:.4,l:.4,a:.6,c:HX('#ff9a4a'),ad:0xc0000000,z:1});if(on&&!g.on&&near_(g.x0,g.y,620))SND.play('fire',.30,1.1,pan(g.x0));g.on=on}
  if((g.t=(g.t||0)-h)<0){g.t=.45;if(g.v!=='fire'||g.on)for(const e of foes)if(!e.dead&&!e.B.fly&&!e.B.boss&&e.x>g.x0&&e.x<g.x1&&e.y>g.y-16&&e.y<g.y+(g.d||40)+30){
   // A captive already ignores damage. Don't knock it off the shared deck between blows.
   if(g.v==='sea'&&e.exq&&e.on&&P.act?.ride===e.on)continue;
   if(eb(e,34*(1+.8*L.b),{lv:1,ky:-300}))FX.say(e.x,e.y-90,'中计',2,.8);e.vy=-480;e.gr=false;e.kx=(e.x<(g.x0+g.x1)/2?-1:1)*260;if(isLiq(g.v))splashAt(e.x,g.y,g.v)}}},
 spring(g,h){g.s=(g.s||0)*Math.exp(-h*7);g.cd=(g.cd||0)-h;
  // whoever comes down on it from the floor above is caught, not thrown back up; a hop on it and it throws
  if(P.gr)g.fromHole=P.on&&P.on.hole&&P.y<g.y-300;if(g.rest){if(abs(P.x-g.x)<64&&P.y>g.y-46)return;g.rest=0;g.hop=T+2.5}if(g.cd>0||P.dead||P.hurt>0||P.act&&P.act.n==='EX')return;if(abs(P.x-g.x)<36&&P.vy>=0&&P.y>g.y-40&&P.y<g.y+8){if(P.gr&&abs(P.x-g.x)>22)return;if((g.fromHole||T>(g.hop||0)&&P.safe&&P.safe[1]<g.y-300)&&!P.gr&&!(P.act&&P.act.n==='PL')){g.rest=1;g.s=.7;P.vy=min(P.vy,300);SND.play('cloth',.5,.7,pan(g.x));SND.play('land',.4,1.3,pan(g.x));FX.dust(g.x,g.y,1,2,.7);FX.dust(g.x,g.y,-1,2,.7);return}
  // who is on his way down, with down held, only sinks into it, and may let go of the key once he stands there
  if(I.d&&!(P.act&&P.act.n==='PL')){if(!P.gr&&P.vy>200){g.s=.55;g.cd=.25;SND.play('cloth',.5,.7,pan(g.x))}g.rest=1;return}g.cd=.3;g.s=1;g.n=(g.n||0)+1;const v=Math.sqrt(3800*(g.h||420));toss(v);P.x=lp(P.x,g.x,.5);P.y=g.y-34;cam.sl=0;FX.ring(g.x,g.y-24,130,16,.3);FX.dust(g.x,g.y,1,4,1);FX.dust(g.x,g.y,-1,4,1);if(g.v==='drum')SND.play('drum',.9,1.12,pan(g.x),.2);else SND.play('boom',.55,1.35,pan(g.x));SND.play('jump',.7,.9);shove(0,-1,1)}},
 draft(g,h){const on=!g.T||phs(T,g.T,g.p||0)<.56;g.on=on;if(on&&near_((g.x0+g.x1)/2,cl(P.y,g.y0,g.y1),620)&&Math.random()<h*40){const sp=g.v==='spout';FX.add({s:sp?'drop':'line',x:rnd(g.x0,g.x1),y:rnd(max(g.y0,cam.y-300),min(g.y1,cam.y+320)),vy:-rnd(260,560),r:sp?0:PI/2,vel:sp?1:0,k0:sp?.3:.7,k1:.2,ky:sp?1:1.4,l:.5,a:.55,c:HX(sp?'#d6eef0':L.sc==='zhong'?'#ffb27a':'#ffffff'),z:1})}if(!on||P.dead||P.act&&/EX|climb|VINE/.test(P.act.n))return;if(P.x>g.x0-6&&P.x<g.x1+6&&P.y>g.y0&&P.y<g.y1+4&&!(I.d&&(!P.gr||P.on&&!(lock&&P.on.hole)))){const top=P.y<g.y0+70;if(P.gr&&(g.auto||I.jh||P.vy<0)||!P.gr){if(P.gr){P.gr=false;P.on=null;P.jumped=1}P.vy=lp(P.vy,top?-120:-(g.v==='spout'?620:470),min(1,h*7))-1900*h*.96;P.air=0;P.adc=0;P.up_=.1}}},
 gust(g,h){const u=phs(T,g.T||5.2,g.p||0),on=u<.5;g.on=on;if(on&&P.x>g.x0&&P.x<g.x1&&P.y>g.y0&&P.y<g.y1){const v=g.d*(P.gr?70:190),t=colY(P.x+sgn(v)*20);if(!P.dead&&!(P.act&&/EX|climb|VINE|GD/.test(P.act.n))&&!(t!==null&&t<P.y-13))P.x+=v*h;if(Math.random()<h*60)FX.add({s:'line',x:cam.x-g.d*W/Z*.5+rnd(-60,60),y:cam.y+rnd(-240,240),vx:g.d*rnd(900,1500),k0:rnd(.8,2),k1:.4,ky:.9,l:.8,a:.45,c:HX('#f6e2b0'),z:1});if(!g.s0){g.s0=1;SND.play('cloth',.6,.6)}}else g.s0=0},
 // the stone face comes down, and goes up slowly
 press(g,h){const u=phs(T,g.T,g.p),b=g.b,H_=g.bot-g.top,k=u<.52?0:u<.60?((u-.52)/.08)**2:u<.70?1:1-(u-.70)/.30,y=g.top+H_*k,dn=y>b.y1,was=b.y1;b.y1=y;b.y0=y-104;
  // no room left on top: slip off before the rising stone carries him into the roof
  if(y<was)for(const e of[P,...foes])if(!e.dead&&e.x>b.x0&&e.x<b.x1&&e.y>=b.y0-1&&e.y<y&&ceil_(e.x,e.y)>b.y0-tall(e)){e.x=e.x<(b.x0+b.x1)/2?b.x0-20:b.x1+20;e.y=max(e.y,ceil_(e.x,g.bot-32)+tall(e));e.gr=false;e.on=null}
  if(u>.44&&u<.52){g.sh=sin(T*70)*2.4}else g.sh=0;if(k===1&&!g.hit_){g.hit_=1;if(near_((b.x0+b.x1)/2,y,560)){shove(0,1,2);SND.play('quake',.5,1.1,pan(b.x0));for(let i=0;i<8;i++)FX.dust(rnd(b.x0,b.x1),y,i%2?1:-1,1,1.2)}}else if(k<1)g.hit_=0;if(dn&&u<.62){if(P.x>b.x0-10&&P.x<b.x1+10&&P.y>was&&P.y-72<y&&P.y>b.y0){const d=P.x<(b.x0+b.x1)/2?-1:1;if(bite(g,17,d,{by:'haz_press',up:200,vx:320})||P.inv>0)P.x=d<0?b.x0-15:b.x1+15}for(const e of foes)if(!e.dead&&!e.B.boss&&e.x>b.x0-8&&e.x<b.x1+8&&e.y>was&&e.y-e.cy<y&&e.y>b.y0-10){const d=e.x<(b.x0+b.x1)/2?-1:1;eb(e,80*(1+.8*L.b),{lv:2,kx:200});e.x=d<0?b.x0-20:b.x1+20;FX.say(e.x,e.y-90,'中计',2,.8)}}},
 // a beam on a rope
 pend(g,h){const a=g.a*sin(TAU*phs(T,g.T,g.p)),x=g.x+sin(a)*g.l,y=g.y+cos(a)*g.l,v=(x-(g.px??x))/max(h,1e-4);g.px=x;g.bx=x;g.by=y;g.an=a;if(near_(x,y,560)&&abs(a)<.12&&!g.w){g.w=1;SND.play('wh',.35,.8,pan(x))}else if(abs(a)>.3)g.w=0;if(abs(P.x-x)<38&&P.y-90<y+26&&P.y>y-26&&!P.dead){if(bite(g,13,sgn(v)||1,{by:'haz_log',up:330,vx:420})){SND.play('hh',.8,.9,pan(x))}}for(const e of foes)if(!e.dead&&!e.B.boss&&(e.ptm=(e.ptm||0)-h)<0&&abs(e.x-x)<e.r+30&&abs(e.y-e.cy-y)<e.cy+26){e.ptm=.8;eb(e,46*(1+.8*L.b),{lv:2,kx:260});e.kx=sgn(v)*420}},
 // cracked stone: two blows, or one from above
 crack(g){if(g.b.off)return},
 zip(g,h){if(P.dead||P.act&&P.act.n!=='AD'||P.zcd>T)return;const t=cl((P.x-g.x0)/(g.x1-g.x0)),ly=lp(g.y0,g.y1,t),d=sgn(g.x1-g.x0);if((P.x-g.x0)*d>-10&&(g.x1-P.x)*d>30&&abs(P.y-96-ly)<26&&(I.u||!P.gr&&P.vy>-200))takeZip(g)},
 // the wooden man at home: he swings on his root and comes back
 dum(g,h){g.v+=(-g.s*190-g.v*7)*h;g.s+=g.v*h},
 vine(g){if(P.dead||P.hurt>0||P.vcd>T||!(I.u||I.d&&!P.gr))return;const n=P.act&&P.act.n;if(P.act&&!/^(AD|land|pick|roll)$/.test(n))return;/* the last of it is not worth catching for one who has just let himself through the floor */if(abs(P.x-g.x)<26&&P.y>g.y0+40&&P.y-90<g.y1-(I.u?0:70)&&(!P.gr||I.u))takeVine(g)}
};
const splashAt=(x,y,k)=>{const c=(LIQ[k]||LIQ.sea).map(q=>HX(q));SND.play('splat',.6,1.1,pan(x));for(let i=0;i<14;i++)FX.add({s:'drop',x:x+rnd(-18,18),y,vx:rnd(-190,190),vy:-rnd(160,460),g:1100,l:.7,k0:rnd(.14,.34),k1:.05,vel:1,c:c[i%2],z:1})};
/* ---- hand over hand ---- */
const VPOSE=pose({y:45,x:-2,hY:14,cY:22,nY:22,hP:-3,cP:-4,nP:-20,gw:0,lx:9,ly:27,lz:-5,px:-4,py:12,pp:52,qx:7,qy:20,qp:36,aa:-122,ar:21,wr:-44,wt:-18},GUARD);
function takeVine(g){const F=P.F;P.act={n:'VINE',A:{d:1e9},t:0,v:g,hit:new Set(),k:1,w:0,u:P.y};P.os=null;P.loc='';P.air=0;P.ac=0;P.adc=0;P.hang=0;P.vx=P.vy=0;P.gr=false;P.on=null;P.q=null;F.blend(20);SND.play('cloth',.5,1.1,pan(P.x));g.sw=(g.sw||0)+P.f*.5;P.tr.end();P.tr2.end()}
function takeZip(g){takeVine(g);P.act.zip=1;P.act.s=60;P.f=g.x1>g.x0?1:-1;SND.play('wl',.5,.8)}
const offVine=(vx,vy)=>{P.act=null;P.loc='air';P.F.blend(24);P.vx=vx;P.vy=vy;P.vcd=T+.22;P.zcd=T+.35;P.jumped=1;P.gr=false;P.coy=0};
function vineStep(c,h){const g=c.v,F=P.F,mv=mvx();P.vx=P.vy=0;P.inv=max(P.inv,0);if(c.zip){c.s=min(660,c.s+720*h);const D=Math.hypot(g.x1-g.x0,g.y1-g.y0),ux=(g.x1-g.x0)/D,uy=(g.y1-g.y0)/D;if(c.r===undefined)c.r=cl(((P.x-g.x0)*ux+(P.y-96-g.y0)*uy)/D)*D;c.r+=c.s*h;P.x=g.x0+ux*c.r;P.y=g.y0+uy*c.r+96;c.gy=g.y0+uy*c.r;if(Math.random()<h*40)FX.add({s:'line',x:P.x,y:P.y-96,vx:-ux*200,vy:-rnd(0,60),k0:.4,k1:.1,l:.2,c:HX('#ffd98a'),z:1});if(I.jmp>0){I.jmp=0;offVine(P.f*min(430,c.s),-600);SND.play('jump',.5)}else if(c.r>D-26||inRock(P.x+P.f*18,P.y-40)){offVine(P.f*min(380,c.s),-260)}return}
 const up=(I.u?1:0)-(I.d?1:0),v=up>0?-262:up<0?340:0,y0=P.y;P.y+=v*h;P.x+=(g.x-P.f*7-P.x)*min(1,h*18);c.u+=abs(P.y-y0);if(v&&(c.sd=(c.sd||0)-h)<0){c.sd=.26;SND.play('cloth',.22,1.2+Math.random()*.2,pan(P.x))}const t=ceil_(P.x,P.y);if(P.y-TALL<t)P.y=t+TALL;let f=colY(P.x,P.y-40);for(const l of L.led)if(!l.off&&!l.hid&&P.x>l.x0-4&&P.x<l.x1+4&&l.y>=y0-2&&l.y<=P.y+4&&(f===null||l.y<f))f=l.y;
 if(mv&&mv!==P.f){P.f=mv;F.f=mv}
 // the top of it: over the edge if there is one, otherwise hang there
 if(P.y<g.y0+58){if(up>0&&g.top!==undefined){offVine(0,-Math.sqrt(3800*(P.y-g.top+34)));return}P.y=max(P.y,g.y0+58)}if(P.y-92>g.y1){offVine(0,0);return}if((up<0||mv&&!up)&&f!==null&&P.y>=f-(up<0?0:3)){P.y=f;P.act=null;P.gr=true;P.loc='';F.blend(20);return}
 if(I.jmp>0){I.jmp=0;const d=mv||(I.d?0:P.f);offVine(d*400,I.d?60:-640);if(!I.d)SND.play('jump',.5);if(d&&d!==P.f)face(d)}else if(I.roll>0&&mv){I.roll=0;offVine(0,0);dodge(mv)}else if(P.q){P.act=null;P.loc='air';P.vcd=T+.3;P.vy=-160;P.hang=.1}}
function vinePose(TT,c){const p=c.u/54*TAU,s=sin(p),q=cos(p);TT.set(VPOSE);if(c.zip){TT[PX.px]=-14;TT[PX.py]=9;TT[PX.qx]=-4;TT[PX.qy]=16;TT[PX.hP]=-14;TT[PX.cP]=-10;return}TT[PX.y]=45+1.4*q;TT[PX.cY]=22+9*s;TT[PX.hY]=14-9*s;TT[PX.ly]=25+5*s;TT[PX.px]=-3+3*s;TT[PX.py]=13+8*s;TT[PX.qx]=7-2*s;TT[PX.qy]=17-8*s;TT[PX.ay]=2+6*q}
/* the whole of him while he hangs there */
function vineTick(h){const F=P.F,w=I,c=P.act,g=c.v;if(!c.t&&!c.zip&&w.u&&w.ut<=h)w.jmp=0;for(const k of['jmp','roll','act','gp','sp','sw','rg'])w[k]-=h;if(P.q)P.q.t-=h;if(w.atk){w.atk=0;P.q={t:.26}}if(P.q&&P.q.t<=0)P.q=null;w.drk=0;c.t+=h;P.wsl=0;P.wall=0;{const u=c.u;vineStep(c,h);if(lid())c.u=u}if(P.act===c){vinePose(F.T,c);const want=c.zip?c.gy:P.y-88;if(c.hy===undefined||c.zip)c.hy=c.h2=want;else if(abs(want-c.h2)>34)c.h2=want+sgn(want-c.h2)*24;c.hy+=(c.h2-c.hy)*min(1,h*22);F.grip={x:c.zip?P.x+P.f*2:g.x,y:c.hy,z:-4,k:ss(0,.08,c.t)}}else F.grip=null;F.ong=0;F.lift=0;F.fopen=0;F.update(h,P.x,P.y,P.f,F.T,{wind:c.zip?60:16});P.tr.update(T);P.tr2.update(T)}
/* what the feet of others keep clear of */
const footHot=(x,y)=>{for(const g of L.gm)if(g.k==='haz'&&x>g.x0-6&&x<g.x1+6&&abs(y-g.y)<(g.d||20)+30&&(g.v!=='fire'||g.on||phs(T,2.9,g.p||0)>.36))return true;return false};
/* where a hand would be a bad thing to put down */
const parkHot=(x,y)=>{for(const g of L.gm){if(g.k==='haz'&&x>g.x0-90&&x<g.x1+90&&abs(y-g.y)<150)return true;if(g.k==='press'&&x>g.b.x0-40&&x<g.b.x1+40&&y>=g.top-104&&y<g.bot+60)return true;if(g.k==='pend'&&abs(x-g.x)<sin(g.a)*g.l+50&&y>g.y&&y<g.y+g.l+120)return true}return false};
/* a stroke against stone: does it come down? */
function parkHit(x0,y0,x1,y1,w=1,ec){const a=ec||P.act;let n=qianHit(x0,y0,x1,y1);echoHit(x0,y0,x1,y1,w,ec);{const p=pl_();if(p&&p.hit)p.hit(x0,y0,x1,y1,w)}for(const g of L.gm)if(g.k==='dum'){if(max(x0,x1)<g.x-30||min(x0,x1)>g.x+44||max(y0,y1)<g.y-150||min(y0,y1)>g.y||a&&a.hit.has(g))continue;if(a)a.hit.add(g);n=1;const y=cl((y0+y1)/2,g.y-130,g.y-40);g.v+=P.f*(w>1?9:5);SND.play(w>1?'hh':'hm',.55,1.25,pan(g.x));SND.play('wood',.7,rnd(.9,1.2),pan(g.x));shove(P.f,0,w>1?2:1);P.hs=max(P.hs,w>1?.07:.035);FX.add({s:'star',x:g.x-P.f*10,y,k0:.4,k1:1.1,l:.14,c:C_WHITE,z:2});for(let i=0;i<5+w*3;i++)FX.add({s:'shard',x:g.x,y,vx:P.f*rnd(40,320),vy:-rnd(40,320),g:1100,l:rnd(.4,.8),k0:rnd(.12,.3),k1:.05,vr:rnd(-12,12),c:HX(any(['#c99a62','#8a5a34','#e6c894'])),z:1})}else if(g.k==='cage'){if(g.n<=0||max(x0,x1)<g.x-64||min(x0,x1)>g.x+64||max(y0,y1)<g.y-144||min(y0,y1)>g.y+8||a&&a.hit.has(g))continue;if(a)a.hit.add(g);n=1;cageHit(g,w,cl(P.x,g.x-52,g.x+52),cl((y0+y1)/2,g.y-120,g.y-20))}else if(g.k==='crack'&&!g.b.off){const b=g.b;if(max(x0,x1)<b.x0-8||min(x0,x1)>b.x1+8||max(y0,y1)<b.y0-10||min(y0,y1)>b.y1+10)continue;n=1;if(a&&a.hit.has(g))continue;if(a)a.hit.add(g);g.hp-=w;g.fl=1;const cx=cl((x0+x1)/2,b.x0,b.x1),cy=cl((y0+y1)/2,b.y0,b.y1);SND.play('crack',.6,.8,pan(cx));shove(P.f,0,1);for(let i=0;i<7;i++)FX.add({s:'stone',x:cx,y:cy,vx:-P.f*rnd(20,260),vy:-rnd(60,360),g:1200,l:.8,k0:rnd(.2,.5),k1:.1,vr:rnd(-9,9),bounce:.3,c:HX('#8a8078'),z:1});if(g.hp<=0)breakUp(g)}return n}
function breakUp(g){const b=g.b;b.off=1;g.fl=0;SND.play('quake',.7,1.1);SND.play('boom',.55,1.25);SND.play('crack',.9,.7);shove(P.f,.4,3);slowmo(.4,.14);const cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2;bloom(cx,cy,360);for(let i=0;i<26;i++)FX.add({s:'stone',x:rnd(b.x0,b.x1),y:rnd(b.y0,b.y1),vx:rnd(-260,260)+P.f*160,vy:-rnd(60,460),g:1300,l:rnd(.8,1.4),k0:rnd(.3,.8),k1:.2,vr:rnd(-9,9),bounce:.3,c:HX(any(['#8a8078','#6a625c','#b0a698'])),z:1});for(let i=0;i<8;i++)FX.dust(rnd(b.x0,b.x1),b.y1,i%2?1:-1,2,1.4);FX.say(cx,cy-40,'别有洞天',2,1);run.sec=(run.sec||0)+1}
/* ================= how they look ================= */
// The rope and the moving hand still use the original segment ends.
function parkCord(p,x,y,X,Y,v){
 if(p.prev)GL.quad(p.prev.t.t,x-20,y,x+20,y,X+20,Y,X-20,Y,0,0,1,v,HX('#ffffff',1-p.blend),0);
 GL.quad(p.t.t,x-20,y,x+20,y,X+20,Y,X-20,Y,0,0,1,v,p.prev?HX('#ffffff',p.blend):GL.WHITE,0)
}
function parkZip(S,g){
 const dx=g.x1-g.x0,dy=g.y1-g.y0,D=Math.hypot(dx,dy),n=Math.ceil(D/60),p=S.zipRope,a=p?(S.pole.blend??1):0;
 if(a<1){
  const r=Math.atan2(dy,dx);
  for(let i=0;i<n;i++){const u=(i+.5)/n;GL.putr(FXS.line,lp(g.x0,g.x1,u),lp(g.y0,g.y1,u)+sin(PI*u)*10,r,.72,1.5,1-a,HX('#2a2024'))}
 }
 if(a){
  // Share the two vertices of every join. Lay the twist left to right on either slope.
  const col=HX('#ffffff',a);let x0,y0,x1,y1;
  for(let i=0;i<=n;i++){
   const u=dx>0?i/n:1-i/n,x=g.x0+dx*u,y=g.y0+dy*u+sin(PI*u)*10;
   const r=(dy+PI*10*cos(PI*u))/dx,h=4/Math.sqrt(1+r*r),w=r*h;
   if(i)GL.quad(p.t.t,x0,y0,x+w,y-h,x-w,y+h,x1,y1,0,0,1,1,col,0);
   x0=x+w;y0=y-h;x1=x-w;y1=y+h
  }
 }
 GL.put(S.pole,g.x0,g.y0+100);GL.put(S.pole,g.x1,g.y1+100)
}
function parkWall(S,g){
 const b=g.b,w=b.x1-b.x0,h=b.y1-b.y0,cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2;
 g.fl=(g.fl||0)*.9;
 const j=g.fl*3*sin(T*80),n=max(1,Math.round(h/64)),m=max(1,Math.round(w/64)),k=.62*(g.hp<2?1.25:1);
 const a=S.wall?(S.crack.blend??1):0;
 if(a<1){
  const f=A.s.q.rk;
  GL.rect(b.x0+j,b.y0,w,h,HX(f[1]));
  for(let i=0;i<n;i++)for(let t=0;t<m;t++)GL.rect(b.x0+t*w/m+j+1.5,b.y0+i*h/n+1.5,w/m-3,h/n-3,HX(f[(i+t)%2?0:2],.55));
  for(const[X,Y,W_,H_]of[[b.x0,b.y0,w,3],[b.x0,b.y1-3,w,3],[b.x0,b.y0,3,h],[b.x1-3,b.y0,3,h]])GL.rect(X+j,Y,W_,H_,HX(INK,.9))
 }
 if(a)GL.put(S.wall,cx+j,cy,w/64,a,h/230);
 for(let i=0;i<n;i++)for(let t=0;t<m;t++)GL.putr(S.crack,b.x0+(t+.5)*w/m+j,b.y0+(i+.5)*h/n,i*1.7+t,k,k,.95)
}
function parkDraw(z,x0,x1,y0,y1){const S=A.s.g,q=A.s.q,vis=(a,b,c,d)=>b>x0-90&&a<x1+90&&d>y0-120&&c<y1+120;if(z===0)for(const l of L.led)if(l.k==='p'&&!l.hid&&l.x1>x0-60&&l.x0<x1+60&&l.y>y0-90&&l.y<y1+110){const a=l.a??1;if(l.up){const p=S.vine,w=l.x1-l.x0;for(const s of[-1,1])for(let y=l.y-70,X=(l.x0+l.x1)/2+s*w*.42;y>max(l.up.y1-60,y0-20);y-=120){const v=min(1,(y-(l.up.y1-60))/120);parkCord(p,X,y-122*v,X,y,v)}}if(a>.01)GL.put(ledge(l),(l.x0+l.x1)/2+(l.jx||0),l.y+(l.jy||0),1,a)}for(const g of L.gm){
  if(GIMD[g.k]){GIMD[g.k](g,z,vis);continue}
  if(z===0){
   if(g.k==='vine'){if(!vis(g.x,g.x,g.y0,g.y1))continue;const on=P.act&&P.act.v===g;g.sw=(g.sw||0)*.985;const am=(on?3:0)+g.sw*8,len=g.y1-g.y0;for(let y=max(g.y0,y0-130);y<min(g.y1,y1+20);y+=120){const v=min(1,(g.y1-y)/120),u0=(y-g.y0)/len,u1=(y+120*v-g.y0)/len,a=(sin(T*1.6+g.x)*4+am*sin(T*5))*u0,b=(sin(T*1.6+g.x)*4+am*sin(T*5))*u1,p=S.vine;parkCord(p,g.x+a,y-2,g.x+b,y+122*v,v)}{const e=S.vend,b=sin(T*1.6+g.x)*4+am*sin(T*5);GL.put(e,g.x+b,g.y1-2,1,1)}}
   else if(g.k==='haz'&&!isLiq(g.v)){if(!vis(g.x0,g.x1,g.y,g.y))continue;const n=max(1,Math.round((g.x1-g.x0)/HZW)),w=(g.x1-g.x0)/n;for(let i=0;i<n;i++){const X=g.x0+(i+.5)*w;GL.put(S.haz,X,g.y+(g.o||0),w/HZW*(i%2?-1:1),1,1)}if(g.v==='fox'||g.v==='fire'&&g.on){const fx=g.v==='fox';for(let i=0;i<n*3;i++){const X=g.x0+(i+.5)*(g.x1-g.x0)/(n*3),k=(fx?.5:.95)+.16*sin(T*9+i*2.1),Y=g.y-(fx?20:44)*k;GL.putr(FXS['flame'+(((T*12|0)+i)%2)],X,Y,.12*sin(T*7+i),(fx?.62:.80)*k,(fx?.8:1.7)*k,.95,HX(fx?'#5f9cff':'#ff7a2a'),0x40000000);GL.putr(FXS['flame'+(((T*12|0)+i+1)%2)],X,Y+8*k,0,(fx?.34:.46)*k,(fx?.5:1.1)*k,.95,HX(fx?'#dff0ff':'#ffe08a'),0x80000000)}GL.putr(FXS.glow,(g.x0+g.x1)/2,g.y-30,0,(g.x1-g.x0)/90,1.6,.5,HX(fx?'#6fa8ff':'#ff8a3a'),0xb0000000)}}
   else if(g.k==='spring'){if(!vis(g.x,g.x,g.y,g.y))continue;const s=g.s||0,w=sin(s*18)*s*.34,p=S[g.v||'bow'];GL.put(p,g.x,g.y,1+w*.5,1,1-w);if(near_(g.x,g.y,300)){const b=.5+.5*sin(T*3);GL.putr(FXS.line,g.x,g.y-60-b*8,-PI/2,.26,1.8,.55,HX('#fff2d0'))}}
   else if(g.k==='press'){const b=g.b;if(!vis(b.x0,b.x1,g.top-200,b.y1))continue;for(const s of[-34,34])for(let y=g.top-150;y<b.y0+4;y+=11)GL.putr(FXS.disc,(b.x0+b.x1)/2+s,y,0,.07,.13,1,HX('#2a2428'));GL.put(S.press,(b.x0+b.x1)/2+(g.sh||0),b.y1,(b.x1-b.x0)/160,1,1)}
   else if(g.k==='pend'){if(!vis(g.x-g.l,g.x+g.l,g.y,g.y+g.l))continue;const x=g.bx??g.x,y=g.by??g.y+g.l,n=Math.round(g.l/13);for(let i=1;i<n;i++){const u=i/n;GL.putr(FXS.disc,lp(g.x,x,u),lp(g.y,y,u),0,i%2?.075:.11,.10,1,HX('#241f24'))}GL.putr(FXS.disc,g.x,g.y,0,.2,.2,1,HX('#3a3438'));GL.putr(S.log,x,y,-g.an*2+T*.0,1,1)}
   else if(g.k==='zip'){if(vis(min(g.x0,g.x1),max(g.x0,g.x1),min(g.y0,g.y1)-60,max(g.y0,g.y1)+60))parkZip(S,g)}
   else if(g.k==='crack'&&!g.b.off){const b=g.b;if(vis(b.x0,b.x1,b.y0,b.y1))parkWall(S,g)}
  }else if(g.k==='haz'&&isLiq(g.v)){if(!vis(g.x0,g.x1,g.y,g.y+90))continue;const c=LIQ[g.v],n=max(1,Math.round((g.x1-g.x0)/HZW)),w=(g.x1-g.x0)/n;for(let i=0;i<n;i++)GL.put(S.haz,g.x0+(i+.5)*w,g.y,w/HZW,.86,((g.d||60)+34)/90);const m=Math.round((g.x1-g.x0)/22);for(let i=0;i<=m;i++){const X=g.x0+i*(g.x1-g.x0)/m,Y=g.y+2.6*sin(T*2.2+X*.05)+1.6*sin(T*3.7+X*.11);GL.putr(FXS.disc,X,Y+2,0,.30,.085,.95,HX(c[1]));GL.putr(FXS.disc,X,Y-1,0,.26,.05,.95,HX(c[0]))}if(g.v==='pois')for(let i=0;i<m/3;i++){const u=phs(T,2.2,h1(i,g.x0|0)*2.2),X=g.x0+h1(i+7,g.x0|0)*(g.x1-g.x0);GL.putr(FXS.ringS,X,g.y+26*(1-u),0,.10+.10*u,.10+.10*u,u<.94?.8:0,HX('#dff08a'))}}
  else if(g.k==='cage'){if(vis(g.x,g.x,g.y-140,g.y))cageDraw(g)}
  else if(g.k==='draft'&&g.on&&g.v==='spout'){const cx=(g.x0+g.x1)/2;if(!vis(g.x0,g.x1,g.y0,g.y1))continue;for(let y=g.y1;y>g.y0;y-=26){const u=(g.y1-y)/(g.y1-g.y0),w=.9+.24*sin(T*9+y*.06);GL.putr(FXS['puff'+(abs(y/26|0)%3)],cx+8*sin(T*7+y*.05),y,T*2+y,(.42+.2*u)*w*(g.x1-g.x0)/90,.42,.55,HX('#cfe8ec'))}GL.putr(FXS.glow,cx,g.y0+20,0,2,1.2,.6,HX('#ffffff'))}
  // wind that lifts: a handful of loose strokes climbing, dark ones on a pale sky, bright ones by candlelight
  else if(g.k==='draft'&&g.on){if(!vis(g.x0,g.x1,g.y0,g.y1))continue;const cx=(g.x0+g.x1)/2,w=(g.x1-g.x0)/2,H_=g.y1-g.y0,nt=q.night,a_=HX(nt?'#ffe2b0':'#ffffff'),b_=HX(nt?'#ff9a4a':'#4a6478'),n=11,M=9;for(let i=0;i<n;i++){const u=phs(T,1.8,i*.618*1.8),hy=g.y1-(H_+140)*u+30,o=(i*.382%1*2-1)*w*.86,f=Math.sin(PI*min(1,u*1.04))*.9;let px=0,py=0;for(let j=0;j<=M;j++){const y=hy+j*17,x=cx+o+sin(y*.021+i*1.9+T*.8)*w*.24;if(j&&y<g.y1+2&&y>g.y0-60){const v=j/M,al=f*sin(PI*cl(v*.96+.04)),an=Math.atan2(y-py,x-px),mx=(x+px)/2,my=(y+py)/2;GL.putr(FXS.line,mx+2.5,my,an,.44,2.5*(1-v*.5),al*.72,b_);GL.putr(FXS.line,mx,my,an,.42,1.3*(1-v*.5),al,a_)}px=x;py=y}}
   for(let i=0;i<4;i++){const u=phs(T,1.1,i*.275);GL.putr(FXS['puff'+i%3],cx+(i-1.5)*w*.42*(1+u*.5),g.y1-4-u*44,i+u*2,.40+.4*u,.18+.24*u,(1-u)*.5,i%2?b_:a_)}}}}
