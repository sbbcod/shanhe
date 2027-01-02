'use strict';
/* ---- where nobody fights: the inn between two countries, and the house he comes home to.
   both are walked through like any other place. what can be done there stands on the ground: go up to it, press E ---- */
/* what the table (game.js) lets others ask of it */
const UI={};
/* ================= twelve earths to dye a robe with, one from each of the great ones ================= */
const DYE={'':['朱砂','#c2261d','出门时就穿着的红'],bi:['朱膘','#e2662a','毕方烧过的林子，土是这个颜色'],hu:['赭石','#8f4c2a','穷奇磨爪子的那块石头'],fox:['蛤粉','#e9e1d0','月光底下的狐狸毛'],jiang:['藤黄','#dea62c','帝江的肚皮'],kui:['花青','#2c4a72','夔牛出水时的天色'],general:['铜绿','#3f8d78','从蚩尤的面具上刮下来的'],xing:['胭脂','#a5264c','刑天脖子上的那圈红'],taow:['泥金','#b38a34','梼杌滚过的沙'],tao:['玄墨','#2b2931','饕餮吞剩下的夜'],dragon:['紫矿','#69397c','烛龙闭眼那一刻的云'],liu:['石绿','#3f9358','相柳泽里没毒的那种绿'],kun:['石青','#2a68ab','鲲鹏背上的海']};
const dyed=()=>save.dye&&DYE[save.dye]&&owned(save.dye)?save.dye:'';
/* only what was red is dyed, and it keeps its folds: how bright each thread was is how bright it stays */
function dyeSkin(cv){const k=dyed();if(!k)return cv;const c=cv.getContext('2d'),D=hx(DYE[k][1]),box=[[0,0,1024,512],[0,512,256,256],[768,768,1024,256]];{const a=UVS.arm;if(a)box.push([Math.floor(a[0]*SK_)-3,Math.floor(a[1]*SKH_)-3,Math.ceil((a[2]-a[0])*SK_)+6,Math.ceil((a[3]-a[1])*SKH_)+6])}
 for(const[x,y,w,h]of box){const im=c.getImageData(x,y,w,h),d=im.data;for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],b=d[i+2],hi=max(r,g,b),lo=min(r,g,b),s=hi?(hi-lo)/hi:0;if(hi!==r||s<.30)continue;const hue=(g-b)/(hi-lo||1),t=cl((s-.30)/.22)*cl((.62-abs(hue-.02))/.24);if(t<=0)continue;const v=hi/196,m=v>1?min(.6,(v-1)*.9):0,q=min(1,v);d[i]=lp(r,lp(D[0]*q,255,m),t);d[i+1]=lp(g,lp(D[1]*q,250,m),t);d[i+2]=lp(b,lp(D[2]*q,238,m),t)}c.putImageData(im,x,y)}return cv}
/* on the way in */
function campHello(){if(run.base){if(!save.seen.home){save.seen.home=1;keep();later(1.8,()=>tip('这是你的草堂。'+by('走近什么，按 E 就能用','走近后点右边的红键，出门点「入」','走近什么，按 [Y] 就能用')+'。往右走，出门又是一程',8))}return}
 if(run.got)later(1.4,()=>tip(`${run.got} 滴墨魄记在账上，人倒了也不丢`,5))}
const GLYC='茶馆歇脚普芽磨笔路快稳草堂山海录墨练武场货喝茶暖手展卷翻开用墨魄挑起手兵器染衣裳添墨出门入画';
/* ================= things made of wood, clay and stone ================= */
const plank_=(c,x0,x1,y,t=12)=>{c.fillStyle=lin(c,0,y,0,y+t,[0,'#b57e54'],[.35,'#84533a'],[1,'#4f2d1d']);c.fillRect(x0,y,x1-x0,t);edge(c,line(x0-3,y,x1+3,y,12,.8),3);edge(c,line(x0,y+t,x1,y+t,12,.8),2.6);for(let i=0;i<4;i++)edge(c,line(x0+rr(0,30),y+rr(3,t-2),x1-rr(0,30),y+rr(3,t-2),8,.6),1.1,INK,.32)};
const leg_=(c,x,y0,y1,w=9,a='#4a2c1c',b='#94603c')=>{c.fillStyle=lin(c,x-w/2,0,x+w/2,0,[0,a],[.38,b],[1,a]);c.fillRect(x-w/2,y0,w,y1-y0);edge(c,line(x-w/2,y0,x-w/2,y1,6,.6),2);edge(c,line(x+w/2,y0,x+w/2,y1,6,.6),2.6)};
const crate_=(c,x0,y0,x1,y1,a='#84533a',b='#4f2d1d',n=6)=>{c.fillStyle=lin(c,0,y0,0,y1,[0,a],[1,b]);c.fillRect(x0,y0,x1-x0,y1-y0);for(let i=1;i<n;i++){const x=lp(x0,x1,i/n);edge(c,line(x,y0+2,x,y1-2,5,.5),1.3,INK,.42)}poly(c,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],0,2.8)};
function jar_(c,x,y,w,h,col='#7a4a30',o={}){const a=mx2(col,'#ffeccc',.42),b=mx2(col,INK,.55);c.beginPath();c.moveTo(x-w*.28,y);c.bezierCurveTo(x-w*.62,y-h*.30,x-w*.58,y-h*.80,x-w*(o.m||.24),y-h*.90);c.lineTo(x-w*(o.m||.24)-2,y-h);c.lineTo(x+w*(o.m||.24)+2,y-h);c.lineTo(x+w*(o.m||.24),y-h*.90);c.bezierCurveTo(x+w*.58,y-h*.80,x+w*.62,y-h*.30,x+w*.28,y);c.closePath();c.fillStyle=lin(c,x-w/2,0,x+w/2,0,[0,a],[.36,col],[1,b]);c.fill();c.strokeStyle=INK;c.lineWidth=2.7;c.stroke();c.strokeStyle='rgba(255,246,224,.5)';c.lineWidth=2.4;c.beginPath();c.moveTo(x-w*.36,y-h*.34);c.quadraticCurveTo(x-w*.40,y-h*.58,x-w*.30,y-h*.74);c.stroke();if(o.lid){c.fillStyle=o.lid;c.beginPath();c.ellipse(x,y-h,w*(o.m||.24)+5,5,0,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=2.2;c.stroke()}if(o.ch){c.save();c.translate(x+w*.02,y-h*.48);c.rotate(PI/4);c.fillStyle='#b8261c';c.fillRect(-w*.19,-w*.19,w*.38,w*.38);c.restore();c.fillStyle='#f6e8c8';c.font=`${w*.34}px "Ma Shan Zheng","Kaiti SC",KaiTi,serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(o.ch,x+w*.02,y-h*.47)}}
const word_=(c,s,x,y,z,col='#e9cf8e')=>{c.fillStyle=col;c.font=`${z}px "Ma Shan Zheng","Kaiti SC",KaiTi,serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y)};
/* a signboard */
const sign_=(c,s,x,y,w,h,z,bg='#1f2b33')=>{c.fillStyle=bg;c.fillRect(x-w/2,y-h/2,w,h);c.strokeStyle=GOLD;c.lineWidth=2.4;c.strokeRect(x-w/2+3,y-h/2+3,w-6,h-6);poly(c,[[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]],0,2.6);word_(c,s,x,y+z*.03,z)};
/* a roof of straw, combed down and cut along the edge */
function straw_(c,x,y,w,h,sd=5){seed(sd);const P_=[];for(let i=0;i<=26;i++){const u=i/26*2-1;P_.push([x+u*w/2,y-h*.02+rr(-3,7)+abs(u)**3*4])}const top=[[x+w*.34,y-h*.94],[x+w*.20,y-h],[x-w*.20,y-h],[x-w*.34,y-h*.94]];const all=[...P_,...top];c.beginPath();all.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=lin(c,0,y-h,0,y,[0,'#d6b878'],[.4,'#b8925a'],[1,'#7a5a34']);c.fill();c.save();c.clip();for(let i=0;i<150;i++){const u=rr(-1,1),v=rr(0,.8),X=x+u*w*lp(.30,.5,v),Y=y-h*(1-v);stroke(c,[[X,Y],[X+u*10,Y+rr(14,34)]],rr(1.2,3),['#5a3f22','#e8cf94','#8f6c3e','#3a2816'][R()*4|0],rr(.3,.75),{pr:k=>1-k*.6})}for(const k of[.30,.62])edge(c,line(x-w*.5,y-h*k,x+w*.5,y-h*k,16,2),2.4,'#5a3f22',.55);c.restore();edge(c,[...P_],3.2);edge(c,[[x+w/2,y],...top,[x-w/2,y]],3);edge(c,line(x-w*.24,y-h-1,x+w*.24,y-h-1,12,1.4),8,'#7a5a34',1);edge(c,line(x-w*.25,y-h-4,x+w*.25,y-h-4,12,1.4),2.6)}
/* ================= what stands at the inn and at the house. name: [x0,y0,x1,y1,paint] ================= */
const HOUSE={
 tea:[-196,-262,212,14,c=>{seed(21);c.fillStyle='rgba(34,28,34,.55)';c.fillRect(-140,-176,280,130);plank_(c,-128,128,-124,8);for(const[x,w,h,k,ch]of[[-104,34,38,'#6d5a34',''],[-62,30,44,'#7a4a30','普'],[-18,32,36,'#3f5a5a',''],[26,30,42,'#7a4a30','芽'],[70,34,38,'#8a6a3a',''],[108,28,34,'#4a5a3a','']])jar_(c,x,-125,w,h,k,{lid:mx2(k,INK,.35),ch});for(const s of[-1,1])leg_(c,s*146,-178,6,12);straw_(c,0,-164,372,86,7);for(let i=0;i<4;i++){const x=-111+i*74;poly(c,[[x-34,-162],[x+34,-162],[x+34+rr(-3,3),-126+rr(-3,3)],[x-34+rr(-3,3),-126+rr(-3,3)]],lin(c,0,-162,0,-126,[0,'#2c4258'],[1,'#456780']),2.2);word_(c,'茶馆歇脚'[i],x,-144,25,'#f0e2bf')}
  crate_(c,-134,-50,134,6,'#8f5d3e','#4a2a1a',9);plank_(c,-148,148,-62,13);
  // the kettle on its stove, and bowls
  jar_(c,-96,-62,40,26,'#8a5a3a',{m:.40});c.fillStyle=rad(c,-96,-74,12,[0,'#ffd27a'],[.6,'#ff7a2a'],[1,'rgba(120,20,10,0)']);c.fillRect(-110,-84,28,16);c.fillStyle=lin(c,-116,0,-76,0,[0,'#c99a5a'],[.4,'#8a5a2c'],[1,'#3f2814']);c.beginPath();c.ellipse(-96,-102,21,16,0,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=2.6;c.stroke();edge(c,qpts([-78,-106],[-62,-108],[-58,-120],8),5,'#8a5a2c',1);edge(c,qpts([-78,-108],[-62,-111],[-58,-122],8),1.8);c.beginPath();c.arc(-96,-120,13,PI,0);c.stroke();for(const x of[-30,2,34]){c.fillStyle='#e8ead8';c.beginPath();c.moveTo(x-12,-74);c.quadraticCurveTo(x-10,-62,x-5,-62);c.lineTo(x+5,-62);c.quadraticCurveTo(x+10,-62,x+12,-74);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();c.fillStyle='#9a7a3a';c.beginPath();c.ellipse(x,-73.5,10.5,2.6,0,0,7);c.fill()}
  for(let i=0;i<3;i++)for(let j=0;j<3-i;j++){c.fillStyle='#efe0ba';c.beginPath();c.ellipse(86+j*17+i*8,-68-i*10,8.4,5.6,0,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=1.8;c.stroke()}banner(c,168,8,236,{sd:4,w:.21,ch:'茶'});for(const s of[-1,1])lantern(c,s*158,-132,13,{str:20,g:2.6})}],
 desk:[-132,-176,132,14,c=>{seed(31);// a low table, a scroll let down over the front of it
  for(const s of[-1,1]){leg_(c,s*92,-46,6,11,'#2c1a14','#6d3a26');edge(c,qpts([s*88,-20],[s*70,-34],[s*88,-40],6),4,'#3a2016',1)}plank_(c,-112,112,-58,12);c.fillStyle=lin(c,-36,0,40,0,[0,'#fbf1d8'],[.7,'#f0e0ba'],[1,'#dcc698']);c.beginPath();c.moveTo(-40,-60);c.lineTo(44,-60);c.lineTo(42,-4);c.quadraticCurveTo(2,2,-38,-4);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=2.4;c.stroke();c.save();c.translate(2,-6);c.scale(.17,.17);mound(c,0,-240,190,220,8,.6);c.restore();c.fillStyle='#b8261c';c.fillRect(24,-24,11,11);for(const y of[-62,-4]){c.fillStyle='#7a3e20';c.beginPath();c.roundRect(-46,y-4,94,9,4);c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke()}
  jar_(c,-84,-58,28,34,'#4a6a72',{m:.34});for(const[x,l,k]of[[-94,52,'#b8261c'],[-86,60,'#2a2430'],[-78,48,'#7a4a2c'],[-73,40,'#3f6a5a']]){edge(c,[[x*.5-42,-88],[x*1.02-2,-88-l]],3.6,k,1);edge(c,[[x*.5-41,-88],[x*1.02-1,-88-l]],1.2,INK,.6);stroke(c,[[x*1.02-2,-88-l],[x*1.02-3,-98-l],[x*1.02-5,-108-l]],7,'#1a171c',1,{pr:k=>1-k})}c.fillStyle='#2a2730';c.beginPath();c.ellipse(78,-64,20,6,0,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();c.fillStyle='#0c0a0e';c.beginPath();c.ellipse(78,-65,13,3.4,0,0,7);c.fill();candle(c,102,-58,9,26,{sd:3,col:'#d9c49a'});glow_(c,102,-94,46,'#ffb45a',.6)}],
 mill:[-150,-190,150,14,c=>{seed(41);// the stone he whets a brush on, water running down onto it
  for(const s of[-1,1]){leg_(c,s*56,-92,6,12);edge(c,[[s*56,-60],[s*92,6]],8,'#4a2c1c',1);edge(c,[[s*57,-60],[s*93,6]],2.2)}c.save();c.translate(0,-66);for(const[r,k]of[[56,'#5d5a58'],[52,'#a39d92'],[36,'#8d877d'],[14,'#5d5a58']]){c.fillStyle=k;c.beginPath();c.ellipse(0,0,r*.94,r,0,0,7);c.fill()}c.strokeStyle=INK;c.lineWidth=3.4;c.beginPath();c.ellipse(0,0,52.6,56,0,0,7);c.stroke();for(let i=0;i<26;i++){const a=rr(0,7),r=rr(18,50);edge(c,[[cos(a)*r*.94,sin(a)*r],[cos(a+rr(.1,.4))*r*.94,sin(a+rr(.1,.4))*r]],1.3,INK,.3)}c.restore();leg_(c,0,-72,-60,10);edge(c,[[4,-66],[30,-66],[34,-44]],7,'#3a2a22',1);edge(c,[[4,-68],[31,-68],[36,-44]],2);plank_(c,-74,74,-96,10);
  edge(c,line(-128,-176,-30,-140,8,1),13,'#7f9a4e',1);edge(c,line(-128,-182,-30,-146,8,1),2.4);edge(c,line(-128,-170,-30,-134,8,1),2.6);leg_(c,-118,-176,6,10,'#4f6a34','#93ad60');edge(c,[[-32,-138],[-25,-122],[-23,-102]],4,'#bfe0e6',.8);jar_(c,112,6,62,44,'#4a5a5e',{m:.42});c.fillStyle='#86b2ba';c.beginPath();c.ellipse(112,-38,25,5,0,0,7);c.fill();sign_(c,'磨笔',88,-128,72,36,28);edge(c,[[88,-110],[88,4]],7,'#4a2c1c',1)}],
 niche:[-92,-226,92,14,c=>{seed(61);const S1='#a39d92',S2='#5d5a58';c.fillStyle='#17131a';c.beginPath();c.moveTo(-46,6);c.lineTo(-46,-116);c.quadraticCurveTo(0,-158,46,-116);c.lineTo(46,6);c.fill();for(const s of[-1,1]){for(let j=0;j<5;j++)poly(c,[[s*46,6-j*28],[s*(78-rr(0,4)),6-j*28],[s*(78-rr(0,4)),-20-j*28],[s*46,-20-j*28]],lin(c,-80,0,80,0,[0,'#c3bda9'],[.5,S1],[1,S2]),2.4)}c.beginPath();c.moveTo(-84,-130);c.lineTo(-48,-130);c.quadraticCurveTo(0,-166,48,-130);c.lineTo(84,-130);c.lineTo(78,-168);c.quadraticCurveTo(0,-206,-78,-168);c.closePath();c.fillStyle=lin(c,0,-200,0,-130,[0,'#c3bda9'],[.5,S1],[1,S2]);c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();for(let i=0;i<8;i++)edge(c,line(rr(-70,70),rr(-180,-136),rr(-70,70),rr(-180,-136),4,1),1.4,INK,.26);poly(c,[[-88,6],[88,6],[92,14],[-92,14]],S2,2.4);for(let i=0;i<12;i++){c.fillStyle=['#4c7a55','#6f9a58'][i%2];c.beginPath();c.ellipse(rr(-80,80),-172+rr(-10,8),rr(4,10),rr(2,4),0,0,7);c.fill()}}],
 slab:[-54,-164,54,12,c=>{seed(62);c.beginPath();c.moveTo(-46,6);c.lineTo(-46,-116);c.quadraticCurveTo(0,-158,46,-116);c.lineTo(46,6);c.closePath();c.fillStyle=lin(c,-46,0,46,0,[0,'#8f897e'],[.5,'#6f6a64'],[1,'#454248']);c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();c.save();c.clip();for(let i=0;i<14;i++)stroke(c,line(rr(-46,46),rr(-140,0),rr(-46,46),rr(-140,0),6,3),rr(1,2.6),INK,rr(.14,.32),{pr:k=>1-k});for(const y of[-108,-20])edge(c,line(-46,y,46,y,8,.6),6,'#4a4448',1);c.restore();c.fillStyle=GOLD;for(const s of[-1,1]){c.beginPath();c.arc(s*9,-62,6,0,7);c.fill();c.lineWidth=2;c.stroke();c.beginPath();c.arc(s*9,-52,8,.3,PI-.3);c.stroke()}edge(c,[[0,-146],[0,6]],2.6)}],
 moon:[-50,-50,50,50,c=>{c.fillStyle='#fff0d0';c.beginPath();c.arc(0,0,44,0,7);c.fill();c.globalCompositeOperation='destination-out';c.beginPath();c.arc(20,-11,39,0,7);c.fill()}],
 post:[-150,-330,150,14,c=>{seed(71);// two posts and a beam to hang a picture from
  for(const s of[-1,1]){leg_(c,s*128,-292,8,15);poly(c,[[s*108,8],[s*148,8],[s*142,-12],[s*114,-12]],'#8d8574',2.4)}plank_(c,-148,148,-300,14);roof(c,0,-300,330,34,{col:'#3f3a52',lit:'#7a76a0'})}],
 /* ---- the house ---- */
 hut:[-360,-400,360,14,c=>{seed(81);c.fillStyle=lin(c,0,-220,0,6,[0,'#f3ecd8'],[1,'#d8caa6']);c.fillRect(-270,-222,540,228);for(let i=0;i<30;i++)mist(c,rr(-260,260),rr(-200,0),rr(30,90),rr(10,30),.18);for(const x of[-270,-150,150,270])leg_(c,x,-226,8,16);for(const y of[-222,-150])edge(c,line(-276,y,276,y,20,.8),9,'#6a3f26',1);edge(c,line(-276,-226,276,-226,20,.8),2.6);
  // a round door, and behind it somebody's evening
  c.save();c.beginPath();c.arc(0,-92,86,0,7);c.clip();c.fillStyle=lin(c,0,-180,0,0,[0,'#4a3a30'],[1,'#2a2024']);c.fillRect(-90,-180,180,190);c.fillStyle='#e9dbbc';c.fillRect(-26,-150,40,70);c.save();c.translate(-6,-84);c.scale(.13,.13);mound(c,0,-240,150,220,3,.6);c.restore();edge(c,[[-26,-150],[14,-150],[14,-80],[-26,-80],[-26,-150]],1.8);plank_(c,-60,64,-44,8);jar_(c,40,-44,22,30,'#4a6a72');glow_(c,34,-108,90,'#ffb45a',.55);c.restore();c.lineWidth=13;c.strokeStyle='#6a3f26';c.beginPath();c.arc(0,-92,88,0,7);c.stroke();c.lineWidth=2.8;c.strokeStyle=INK;for(const r of[81,95]){c.beginPath();c.arc(0,-92,r,0,7);c.stroke()}
  for(const x of[-210,210]){c.fillStyle='#f6e6bc';c.fillRect(x-42,-138,84,76);glow_(c,x,-100,80,'#ffcf7a',.35);for(let i=0;i<=4;i++){edge(c,[[x-42+i*21,-138],[x-42+i*21,-62]],3.2,'#5a3420',1)}for(let j=0;j<=3;j++)edge(c,[[x-42,-138+j*25.3],[x+42,-138+j*25.3]],3.2,'#5a3420',1);poly(c,[[x-46,-142],[x+46,-142],[x+46,-58],[x-46,-58]],0,3)}
  poly(c,[[-290,6],[290,6],[300,14],[-300,14]],'#8d8574',2.6);straw_(c,0,-206,690,166,11);sign_(c,'草堂',0,-196,112,42,34);for(const s of[-1,1])lantern(c,s*118,-176,14,{str:16})}],
 stone:[-150,-176,150,14,c=>{seed(91);// the inkstone: everything here was ground on it
  for(const s of[-1,1])poly(c,[[s*96,6],[s*72,6],[s*66,-48],[s*102,-48]],lin(c,-100,0,100,0,[0,'#b5af9f'],[.5,'#8f8b80'],[1,'#5d5a56']),2.8);poly(c,[[-124,-46],[124,-46],[118,-64],[-118,-64]],lin(c,0,-64,0,-46,[0,'#c3bda9'],[1,'#7d786e']),3);c.fillStyle=lin(c,-90,0,90,0,[0,'#4a4654'],[.4,'#2f2c38'],[1,'#16141b']);c.beginPath();c.moveTo(-92,-64);c.quadraticCurveTo(-98,-96,-66,-98);c.quadraticCurveTo(0,-108,66,-98);c.quadraticCurveTo(98,-96,92,-64);c.closePath();c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();c.fillStyle='#0b090d';c.beginPath();c.ellipse(-8,-92,62,8.5,0,0,7);c.fill();c.fillStyle='rgba(150,190,196,.6)';c.beginPath();c.ellipse(-26,-94,24,2.6,-.04,0,7);c.fill();for(const[x,y,r]of[[74,-92,9],[60,-104,6]]){c.fillStyle='#5d5a66';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.lineWidth=2;c.stroke()}
  // an ink stick leaning in it
  c.save();c.translate(30,-92);c.rotate(.42);c.fillStyle=lin(c,-8,0,8,0,[0,'#3a3540'],[1,'#141218']);c.fillRect(-8,-50,16,52);c.strokeRect(-8,-50,16,52);c.fillStyle=GOLD;c.fillRect(-4,-42,8,26);c.restore();
  // brushes hung up to dry
  for(const x of[-132,-60])edge(c,[[x,-62],[x,-158]],5,'#5a3420',1);edge(c,line(-140,-156,-52,-156,8,1),7,'#7a4a2c',1);edge(c,line(-140,-160,-52,-160,8,1),2);for(const[x,l,k]of[[-120,44,'#b8261c'],[-104,54,'#3f6a5a'],[-88,40,'#2a2430'],[-73,50,'#8a6a2a']]){edge(c,[[x,-152],[x+1,-152+l]],4,k,1);stroke(c,[[x+1,-152+l],[x+1,-142+l],[x+2,-130+l]],8,'#17141a',1,{pr:k=>1.05-k})}}],
 rack:[-212,-196,212,14,c=>{seed(101);for(const s of[-1,1]){leg_(c,s*188,-176,6,14,'#43190f','#8f3422');poly(c,[[s*166,8],[s*210,8],[s*198,-10],[s*176,-10]],'#5a2418',2.6);c.fillStyle=GOLD;c.beginPath();c.arc(s*188,-182,8,0,7);c.fill();c.lineWidth=2.4;c.strokeStyle=INK;c.stroke()}for(const y of[-150,-44]){plank_(c,-186,186,y,12);for(let i=0,n=RACK_W.length;i<n;i++){c.fillStyle='#2a1712';c.beginPath();c.arc(-168+i*336/(n-1),y+2,5,0,PI);c.fill()}}}],
 books:[-190,-272,190,14,c=>{seed(111);for(const s of[-1,1])leg_(c,s*158,-212,8,14);c.fillStyle='#33241e';c.fillRect(-152,-208,304,212);for(let j=0;j<4;j++){const y=-158+j*52;plank_(c,-154,154,y,8);let x=-146;while(x<136){const k=R();if(k<.22){for(let i=0;i<3;i++){c.fillStyle='#e6d5ae';c.beginPath();c.arc(x+9+(i%2)*15-(i>1?7:0)+0,y-8-(i>1?14:0),7.4,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=1.7;c.stroke();c.beginPath();c.arc(x+9+(i%2)*15-(i>1?7:0),y-8-(i>1?14:0),2.4,0,7);c.stroke()}x+=36}else if(k<.72){const n=3+R()*3|0;for(let i=0;i<n;i++){const w=rr(7,11),h=rr(28,42);c.fillStyle=['#3f5a6e','#7a2f22','#d8c698','#4a6a4c','#8a6a34','#2f3448'][R()*6|0];c.fillRect(x,y-h,w,h);c.strokeStyle=INK;c.lineWidth=1.6;c.strokeRect(x,y-h,w,h);c.fillStyle='#efe0ba';c.fillRect(x+w*.3,y-h+5,w*.4,11);x+=w+1}x+=6}else{const n=2+R()*3|0;for(let i=0;i<n;i++){c.fillStyle=['#3f5a6e','#7a2f22','#d8c698'][i%3];c.fillRect(x+rr(-2,2),y-8-i*8,38,8);c.strokeStyle=INK;c.lineWidth=1.6;c.strokeRect(x,y-8-i*8,38,8)}x+=46}}}roof(c,0,-208,384,54,{col:'#3f5a4a',lit:'#7f9f86'});sign_(c,'山海录',0,-226,118,34,26)}],
 vats:[-236,-244,236,14,c=>{seed(121);for(const x of[-206,0,206]){edge(c,line(x,8,x+rr(-3,3),-214,10,1.2),9,'#7f9a4e',1);edge(c,line(x-4,8,x-4,-214,10,1),2);edge(c,line(x+4,8,x+4,-214,10,1),2.4)}edge(c,line(-228,-206,228,-210,20,2),8,'#93ad60',1);edge(c,line(-228,-210,228,-214,20,2),2);edge(c,line(-228,-202,228,-206,20,2),2.4);for(const[x,k]of[[-120,'#6a3a28'],[6,'#4a4448'],[128,'#5a4a34']])jar_(c,x,8,96,66,k,{m:.44})}],
 cloth:[-19,-4,19,124,c=>{seed(131);const n=14,A_=[],B_=[];for(let i=0;i<=n;i++){const u=i/n;A_.push([-15-2*sin(u*5),120*u]);B_.push([15+2*sin(u*5+1),118*u])}c.beginPath();[...A_,...B_.slice().reverse()].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=lin(c,-16,0,16,0,[0,'#ffffff'],[.3,'#c9c9c9'],[.5,'#ffffff'],[.75,'#b9b9b9'],[1,'#f0f0f0']);c.fill();edge(c,A_,2);edge(c,B_,2.4);edge(c,[A_[n],B_[n]],2.2)}],
 mo:[-92,-150,92,14,c=>{seed(141);jar_(c,0,8,150,104,'#2f3a48',{m:.40});c.save();c.beginPath();c.ellipse(0,-96,66,11,0,0,7);c.clip();c.fillStyle='#0d0b10';c.fillRect(-70,-110,140,30);c.fillStyle='rgba(140,170,180,.5)';c.beginPath();c.ellipse(-20,-98,26,3,-.05,0,7);c.fill();c.restore();c.lineWidth=3.4;c.strokeStyle=INK;c.beginPath();c.ellipse(0,-96,66,11,0,0,7);c.stroke();edge(c,[[30,-98],[64,-146]],6,'#7a4a2c',1);edge(c,[[32,-98],[66,-146]],2);c.save();c.translate(0,-44);c.rotate(PI/4);c.fillStyle='#b8261c';c.fillRect(-22,-22,44,44);c.strokeStyle=GOLD;c.lineWidth=2;c.strokeRect(-18,-18,36,36);c.restore();word_(c,'墨',0,-43,34,'#f6e8c8')}],
 yard:[-104,-226,104,14,c=>{seed(151);// two wooden swords crossed on a board
  leg_(c,0,-190,8,14);for(const s of[-1,1]){c.save();c.translate(0,-140);c.rotate(s*.72);c.fillStyle=lin(c,-6,0,6,0,[0,'#caa06a'],[1,'#7a5430']);c.fillRect(-5,-78,10,116);c.strokeStyle=INK;c.lineWidth=2.2;c.strokeRect(-5,-78,10,116);c.fillStyle='#4a2c1c';c.fillRect(-14,22,28,7);c.strokeRect(-14,22,28,7);c.restore()}sign_(c,'练武场',0,-112,120,38,30)}],
 anvil:[-64,-84,64,14,c=>{seed(171);// a stump, and the iron that sits on it
  c.fillStyle=lin(c,-34,0,34,0,[0,'#4a2c1c'],[.4,'#94603c'],[1,'#3a2016']);c.beginPath();c.moveTo(-34,8);c.lineTo(-30,-30);c.lineTo(30,-30);c.lineTo(36,8);c.closePath();c.fill();c.lineWidth=2.6;c.strokeStyle=INK;c.stroke();for(let i=0;i<7;i++)edge(c,line(rr(-28,28),-28,rr(-30,30),6,4,1),1.3,INK,.4);edge(c,line(-33,-14,34,-14,6,.6),4,'#3a3a40',1);
  c.fillStyle=lin(c,0,-58,0,-30,[0,'#a9adb3'],[.3,'#6d717a'],[1,'#33353c']);c.beginPath();c.moveTo(-54,-56);c.lineTo(38,-58);c.lineTo(38,-46);c.quadraticCurveTo(18,-44,16,-36);c.lineTo(24,-30);c.lineTo(-24,-30);c.lineTo(-16,-36);c.quadraticCurveTo(-18,-46,-54,-56);c.closePath();c.fill();c.lineWidth=2.8;c.stroke();c.fillStyle='rgba(255,250,236,.6)';c.fillRect(-30,-56,64,2);
  // the piece he is working on
  c.fillStyle=lin(c,-4,0,48,0,[0,'#fff0b0'],[.5,'#ff8a3a'],[1,'#8f2a1c']);c.fillRect(-6,-63,46,5);c.lineWidth=1.6;c.strokeRect(-6,-63,46,5);glow_(c,6,-62,26,'#ffb45a',.8)}],
 herb:[-78,-156,78,14,c=>{seed(181);// trays of leaves, drying one over another
  for(const s of[-1,1])edge(c,line(s*56,8,s*52,-138,7,.8),6,'#7f9a4e',1),edge(c,line(s*59,8,s*55,-138,7,.8),1.8);for(const[y,k]of[[-118,'#7f9a5a'],[-82,'#a9743a'],[-46,'#5a7a4a']]){c.fillStyle='#b98a52';c.beginPath();c.ellipse(0,y,66,9,0,0,7);c.fill();c.lineWidth=2.4;c.strokeStyle=INK;c.stroke();for(let i=0;i<34;i++){const a=rr(0,7),r=Math.sqrt(R());c.fillStyle=mx2(k,R()<.5?'#e8e0a8':INK,rr(0,.35));c.beginPath();c.ellipse(cos(a)*r*56,y-3+sin(a)*r*5-rr(0,4),rr(3,7),rr(1.6,3),rr(-1,1),0,7);c.fill()}c.beginPath();c.ellipse(0,y,66,9,0,0,PI);c.lineWidth=3;c.stroke()}
  jar_(c,-20,8,40,28,'#8d8574',{m:.44});edge(c,[[-18,-18],[-4,-50]],6,'#b5a98e',1);edge(c,[[-15,-18],[-1,-50]],1.8);jar_(c,30,8,30,34,'#7a4a30',{lid:'#3a2016',ch:'药'})}],
 dum:[-60,-170,60,14,c=>{seed(161);leg_(c,0,-150,8,30,'#6a4628','#c99a62');for(const y of[-128,-96,-60])edge(c,line(-16,y,16,y,5,.6),2.4,INK,.7);for(const[x,y,a,l]of[[0,-116,-.25,54],[0,-92,.12,50],[0,-116,PI+.25,46]]){edge(c,[[x,y],[cos(a)*l,y+sin(a)*l]],10,'#b8864e',1);edge(c,[[x,y-5],[cos(a)*l,y-5+sin(a)*l]],2);edge(c,[[x,y+5],[cos(a)*l,y+5+sin(a)*l]],2.4)}edge(c,[[4,-36],[34,-22],[38,6]],10,'#b8864e',1);edge(c,[[4,-31],[29,-18],[33,6]],2.2);edge(c,[[4,-41],[38,-26],[43,6]],2.2);c.fillStyle='#b8261c';c.beginPath();c.arc(0,-136,7,0,7);c.fill();poly(c,[[-38,14],[38,14],[30,2],[-30,2]],'#8d8574',2.4)}]
};
/* where the house is lit: two lanterns, two windows, a candle. across, down, how wide, how bright */
const HUTL=[[-115,-174,1.3,.5],[116,-174,1.3,.5],[-213.5,-119.5,1.9,.26],[219.5,-119.5,1.9,.26],[-52.5,-87,.72,.55]];
const HSET={ting:['moon','tea','desk','mill','gui','niche','slab','post'],home:['hut','stone','rack','books','vats','cloth','mo','yard','dum','anvil','herb']};
/* Keep the stone frame and the doors together. A late download must not move the lights on an old drawing. */
function* campPaint(s){let pair=false;for(const k of HSET[s.k]||(SCN[s.k].base?['post']:[])){
 if(k==='niche')pair=pixOk('niche')&&pixOk('slab');
 const src=k==='moon'?'nx10_crescent':k,[x0,y0,x1,y1,f]=HOUSE[k],pic=k==='niche'||k==='slab'?pair:pixOk(src);
 s.g[k]=pic?spr(...PIXD[src][1],min(1.7,A.k),c=>{pix(c,src)}):spr(x0,y0,x1,y1,min(1.6,A.k),f);if(pic)s.g[k].pic=1;yield 1}
 if(s.k==='home'&&pixOk('maple'))s.g.maple=spr(...PIXD.maple[1],min(1.6,A.k),c=>{pix(c,'maple')})}
/* the country beyond, on silk: its own sky, its own mountains, its name down the side, and what is said of the road */
// A landmark and its neighbour: which outdoor piece, foot, scale. No empty racks.
const ROADVIEW={
 chang:[[0,-40,.315],[4,18,.19]],du:[[0,-30,.30],[3,2,.17]],
 feng:[[4,-3,.30],[3,-55,.19]],guan:[[0,0,.26],[7,-62,.14]],
 huang:[[1,-53,.32],[2,-20,.246]],ming:[[1,-31,.27],[3,16,.214]],
 qing:[[0,-42,.31],[3,17,.35]],tian:[[0,2,.36],[4,-43,.23]],
 ze:[[0,8,.28],[2,-47,.2]],zhong:[[0,-37,.28],[2,15,.23]],
 zhu:[[0,-45,.25],[4,10,.19]],zhang:[[0,-49,.23],[1,0,.19]],
 yan:[[0,-52,.24],[1,-5,.24]],bing:[[0,-56,.22],[1,1,.24]],
 plain:[[0,-52,.30],[1,18,.34]]
};
function roadKeys(sc){
 if(!PIXON)return [];
 const p=pixPlace(sc),view=ROADVIEW[sc]||ROADVIEW.plain;
 return ['far0','far1','far2','mid','cun',...view.map(([i])=>'o'+i)].map(n=>p+'_'+n).filter(k=>PIXD[k])
}
function roadPic(r){
 const q=SCN[r.sc],Y=LAY[r.sc],met=lords(r.sc).filter(k=>save.seen['b_'+k]),view=ROADVIEW[r.sc]||ROADVIEW.plain;
 const used=[],pick=n=>{const X=pixAt(r.sc,n);if(X)used.push(X.k);return X};
 const before=S;try{const pic=spr(-112,-292,112,8,min(1.6,A.k),c=>{seed(7);c.fillStyle='#263a4a';c.fillRect(-100,-280,200,274);c.strokeStyle=GOLD;c.lineWidth=2;c.strokeRect(-95,-275,190,264);c.fillStyle='#efe2c2';c.fillRect(-86,-262,172,238);
 c.save();c.beginPath();c.rect(-80,-256,122,226);c.clip();c.fillStyle=lin(c,0,-256,0,-40,...q.sky.map((v,i)=>[i/(q.sky.length-1),v]));c.fillRect(-80,-256,122,226);const o=q.night?'#fbf3df':r.sc==='chang'?'#cf4028':'#fff6dc';glow_(c,-34,-214,60,o,.6);c.fillStyle=o;c.beginPath();c.arc(-34,-214,r.sc==='chang'?17:12,0,7);c.fill();
 // A single strip more than fills the narrow window.
 for(const[j,k,y]of[[0,.105,-128],[1,.12,-100],[2,.15,-74]]){
  c.save();c.translate(-19+j*30,y);c.scale(k,k);const X=pick('far'+j);
  if(X){if(!j&&r.sc==='guan')ymRoadSky(c);pix(c,X.k)}else Y.far(c,j);c.restore()
 }
 const mid=pick('mid');if(mid){c.save();c.translate(r.sc==='tian'||r.sc==='guan'?15:-19,-62);c.scale(.17,.17);c.globalAlpha=.85;pix(c,mid.k);c.restore()}
 c.fillStyle=lin(c,0,-60,0,-30,[0,q.rk[1]],[1,q.rk[0]]);c.beginPath();c.moveTo(-80,-46);for(let i=0;i<=16;i++)c.lineTo(-80+i*8,-48-10*fb(i*.3,3)-(i-8)**2*.08);c.lineTo(44,-30);c.lineTo(-80,-30);c.fill();
 const cun=pick('cun');if(cun){c.save();c.clip();pix(c,cun.k,[-81,-68,43,56]);c.restore()}
 for(const[i,x,k]of view){const X=pick('o'+i);c.save();c.translate(x,-46);c.scale(k,k);X?pix(c,X.k):Y.out[i%Y.out.length](c,i);c.restore()}c.restore();c.strokeStyle=INK;c.lineWidth=2;c.strokeRect(-80,-256,122,226);
 // A terrain label on the landscape leaves the seal for the road's modifier.
 const risk=LAND_RISK[r.sc];
 c.fillStyle=['#255749','#255749','#81511b','#9c3825','#861d17'][risk];c.fillRect(-78,-254,72,33);
 word_(c,RISK_NAME[risk],-42,-236,26,'#fff4d9');
 const n=[...q.n];n.forEach((g,i)=>word_(c,g,64,-236+i*36,33,INK));c.fillStyle='#b8261c';c.fillRect(49,-78,30,30);word_(c,MODS[r.mod]?MODS[r.mod].c:'路',64,-62,25,'#f6e8c8');if(met.length){c.globalAlpha=.85;let y=-236+n.length*36+12;for(const k of met){for(const g of BNAME[k][0]){word_(c,g,64,y,16,'#7a2a1c');y+=18}y+=7}c.globalAlpha=1}
 for(const y of[-284,-8]){c.fillStyle=lin(c,0,y-6,0,y+6,[0,'#a8663a'],[1,'#4f2a18']);c.beginPath();c.roundRect(-112,y-6,224,12,5);c.fill();c.strokeStyle=INK;c.lineWidth=2.4;c.stroke()}},{dry:1});
 pic.used=used;return pic
 }finally{S=before} // a late picture must not move the brush seed
}
/* ================= the inn ================= */
const LIMT=[420,870],LIMK=[12,16];
/* what happens on the way in: the book is written up, the purse is counted, and two roads are thought of */
function restIn(){noteMark();const b=run.lvl;save.soul+=run.soul;run.got=run.soul;run.soul=0;run.flask=max(run.flask,flasks_());run.rd=0;
 const w=[{sc:plainOf(b+1),mod:''}];
 run.rs={way:w,pen:rollPen(run.ws.map(w=>w.w),1),t:run.t,k:run.nhb||0,d1:run.t<=LIMT[b]?1:0,d2:(run.nhb||0)>=LIMK[b]?1:0};run.nh=run.nhb=0;keep()}
const flasks_=()=>max(1,3+pm('flask')+bl('w2')-DIFF[run.df].fl);
/* what is still flying to him is his as well */
const stash=()=>{run.best=best;layNow();const r=JSON.parse(JSON.stringify(run));for(const o of orbs)if(!o.got){if(o.c){r.coin+=o.c;r.earn=(r.earn||0)+o.c}else r.soul++}save.run={b:run.lvl,r};keep()};
function buildRest(b){const L=blankLevel('rest',b,'ting',3400),S=run.rs||(restIn(),run.rs),G=x=>sit(L,x,0);dig(L.co,0,L.len,SKY,und);
 // the pictures hang on a terrace, three steps up
 for(const[x,h]of[[2600,24],[2636,48],[2672,72]])fill(L.co,x,L.len,u=>und(2672)*.3-h,()=>200);fill(L.co,0,64,SKY,()=>0);fill(L.co,L.len-64,L.len,SKY,()=>0);
 L.start={x:300,y:G(300)};L.gate0={x:180,y:0};L.y1=460;L.st=[];const st_=(k,x,o)=>{const q={k,x,y:G(x),w:70,...o};L.st.push(q);return q};
 st_('tea',600,{lab:()=>S.tea?'':run.hp<maxHp()?'喝茶':'喝茶暖手',w:96,f(){S.tea=1;const k=ren('yao')?.65:.4;run.hp=min(maxHp(),run.hp+maxHp()*k);SND.play('gulp',.9);SND.play('chime',.5,1.1);begin('tea',{bk:60});FX.say(P.x,P.y-96,'茶',1);for(let i=0;i<16;i++)FX.add({s:'dot',x:P.x+rnd(-24,24),y:P.y-rnd(0,80),vy:-rnd(40,130),k0:rnd(.1,.24),k1:.02,l:rnd(.4,.9),c:HX('#8fc07a'),z:1});stash()}});
 st_('desk',946,{lab:()=>S.scr?'':'展卷',f(){S.scr=1;SND.play('paper',.9);UI.pick()}});
 st_('mill',1230,{lab:()=>'磨笔',f(){UI.tab('mo')}});counter(L,st_,1860);
 folk(L,ren('yao')?'yao':'cha',510,G(510),-1);if(ren('shuo'))folk(L,'shuo',1050,G(1050),-1);if(ren('tie'))folk(L,'tie',1330,G(1330),-1);
 const mm=t=>`${t/60|0}分${String(t%60|0).padStart(2,'0')}秒`;for(const[k,x,z,yes,no]of[['d1',2390,'快','来得快，开着',`${mm(LIMT[b])}之内赶到才开。这回${S.t>LIMT[b]&&S.t<LIMT[b]+1?'慢了不到一秒':'用了'+mm(S.t)}`],['d2',2550,'稳','没挨打，开着',`一下不挨，连斩 ${LIMK[b]} 个才开。这回最多 ${S.k} 个`]]){const q=st_('niche',x,{d:k,z,no,w:46});if(S[k]===1)L.items.push(q.it={x,y:q.y,k:'chest',rare:1})}
 {const x0=S.way.length>1?2876:3036;L.roads=S.way.map((r,i)=>({...r,x:x0+i*320,y:G(x0+i*320)}))}for(const r of L.roads)st_('road',r.x,{r,w:92,v:'入',lab:()=>'入画',f(){if(st!=='play')return;UI.fade(()=>UI.onward('map',{sc:r.sc,mod:r.mod}))}});
 for(const x of[420,770,1100,2310])L.dec.push({x,y:G(x)+4,i:x%5===0?0:3,s:.8+Math.random()*.4,f:Math.random()<.5?-1:1});L.blooms.push({x:L.len/2,y:0,r:9000,t:9,l:1});L.bare=[[430,770,0],[840,1050,0],[1130,1360,0],[1450,2260,0],[2310,2630,0],[2760,3340,-72]];return L}
/* ================= the house. it gets its colour back a patch at a time: one for each of the great ones he has beaten ================= */
const BEATS=()=>BOSSES.flatMap((a,b)=>[...ALT[b],...a]),beaten=()=>BEATS().filter(k=>(save.bk||{})[k]>0);
function base(){UI.loose();run={...UI.blank(save.own[save.s0]?save.s0:'lang',min(save.df||0,save.tier||0,4)),base:1,at:'home',coin:0,inf:{},hp:100};run.hp=maxHp();run.ink=maxInk();run.flask=flasks_();run.rl=worn();UI.enter(0,{at:'home'})}
function buildHome(){const L=blankLevel('home',0,'home',3630),G=x=>sit(L,x,0);dig(L.co,0,L.len,SKY,und);fill(L.co,0,64,SKY,()=>0);fill(L.co,L.len-64,L.len,SKY,()=>0);L.y1=460;L.start={x:1890,y:G(1890),f:1};if(!run.base){L.start={x:760,y:G(760)};plant(L,0,L.len,0,Math.random);return L}
 L.st=[];const st_=(k,x,o)=>{const q={k,x,y:G(x),w:80,...o};L.st.push(q);return q};
 st_('books',430,{lab:()=>'翻开山海录',w:110,f(){UI.album()}});st_('stone',880,{lab:()=>'用墨魄',w:90,f(){UI.tab('yan')}});st_('rack',1418,{lab:()=>'挑起手兵器',w:126,f(){UI.tab('qi')}});st_('hut',1890,{w:0});
 st_('vats',2500,{lab:()=>'染衣裳',w:120,f(){UI.tab('ran')}});st_('mo',2806,{lab:()=>'添墨',w:66,f(){save.df=(save.df+1)%(min(4,save.tier||0)+1);keep();SND.play('gulp',.8,.7);SND.play('splat',.4,.8);FX.ink(2806,G(2806)-100,-PI/2,14,380,{sp:.9});const d=DIFF[save.df];say(d.n,1.2);tip(`${d.n}：${d.d}${save.tier<4&&save.df===(save.tier||0)?`。通关一次，解开${DIFF[(save.tier||0)+1].n}`:''}`,5)}});st_('yard',3020,{lab:()=>'练武场',w:64,f(){UI.dojo()}});st_('dum',3152,{w:0});L.gm.push({k:'dum',x:3152,y:G(3152),s:0,v:0,b:{off:1}});
 L.exit={x:3390,y:G(3390),to:'out'};if(ren('shuo'))folk(L,'shuo',640,G(640),-1);if(ren('yao')){folk(L,'yao',2160,G(2160),1);st_('herb',2226,{w:0})}if(ren('tie')){folk(L,'tie',1100,G(1100),1,{anv:1156});st_('anvil',1160,{w:0})}if(ren('ran'))folk(L,'ran',2660,G(2660),-1);
 const B=beaten(),all=BEATS();if(B.length>=all.length)L.blooms.push({x:L.len/2,y:0,r:9000,t:9,l:1});else for(const k of B){const i=all.indexOf(k),x=150+(i+.5)*(L.len-300)/all.length;L.blooms.push({x:x+40*h1(i,3),y:-60-90*h1(i,4),r:250+70*h1(i,5),t:9,l:1})}
 for(const x of[180,700,1046,1640,2300,2700,2920,3220])L.dec.push({x,y:G(x)+4,i:(x/10|0)%6,s:.7+.4*h1(x,2),f:x%20?1:-1});L.bare=[[240,700,0],[730,1030,0],[1060,1640,0],[1560,2300,0],[2260,2750,0],[2710,3210,0],[3230,3550,0]];return L}
/* ================= walking about in either ================= */
function campNear(){if(near&&near.k==='exit'&&run.base&&hintT<.2&&UI.saved()&&st==='play')tip('上回那一程还停在半路，出了这扇门就没了。要接着走，回首页点「续笔」',.7);if(near||!L.st||P.dead)return;let b=null,m=1e9;for(const q of L.st){if(!q.lab||abs(P.y-q.y)>60)continue;const d=abs(P.x-q.x);if(d<q.w&&d<m){m=d;b=q}}if(b){const l=b.lab();if(b.say&&hintT<.2&&st==='play'){const s=b.say();if(s)tip(s,.7)}if(l)near={k:'st',s:b,v:val(b.v),x:b.x,y:b.y-({tea:128,ji:96,dang:96,biao:96,rack:70,books:120,vats:110,road:180,niche:60,stone:40,mo:20,yard:90,desk:10,mill:40}[b.k]||0),lab:l}}
 for(const q of L.st)if(q.k==='niche'&&!q.it&&abs(P.x-q.x)<q.w&&hintT<.2&&!run.rs[q.d])tip(q.no,.7);else if(q.k==='road'&&abs(P.x-q.x)<q.w&&hintT<.2&&st==='play')roadTip(q.r)}
/* what is said in front of a picture */
const roadTip=r=>{const m=MODS[r.mod],q=SCN[r.sc];tip(`${q.n}　地形${RISK_NAME[LAND_RISK[r.sc]]}　${m?m.n+'：'+m.d:q.sub}`,.7)};
/* the two of them at the end of a plain road. there is no dead spot between them: he always stands before one or the other */
const forkAt=()=>L.roads.reduce((a,r)=>abs(r.x-P.x)<abs(a.x-P.x)?r:a),forkOn=()=>L.exit.to==='fork'&&!!L.roads;
/* The top roller sits eight steps inside the silk. Narrow forks take both pictures down to the same scale. */
function campRoad(r,a,k=1){const s=A.s.g.post;GL.put(s,r.x,r.y+4,k);if(!r.pic)return;
 GL.putr(FXS.glow,r.x,r.y-150*k,0,3.6*k,4.2*k,a+.06*sin(T*2),HX('#ffd9a0'));
 GL.putr(pixPivot(r.pic,()=>({y:s.pic?-9:4})),r.x,r.y+4-(s.pic?297:300)*k,sin(T*1.1+r.x)*.006,k)}
function forkDraw(){const R=L.roads,k=A.s.g.post.pic&&R.length>1?min(1,abs(R[1].x-R[0].x)/302):1;for(const r of R)campRoad(r,near&&near.r===r?.62:.30,k)}
function campStep(h){folkStep(h);if(L.st&&run.rs)for(const q of L.st)if(q.it&&q.it.got&&run.rs[q.d]===1){run.rs[q.d]=2;stash()}
 if(L.sc==='ting'&&Math.random()<h*7){const q=L.st&&L.st[0],pic=A?.s?.g?.tea?.pic;if(q&&abs(P.x-q.x)<900)FX.add({s:'puff'+(rnd(0,3)|0),x:q.x-(pic?53:58),y:q.y-(pic?104:120),vx:rnd(-6,14),vy:-rnd(26,54),k0:.10,k1:.42,l:rnd(1,1.8),a:.20,c:HX('#f3ead6'),z:0})}}
/* A long sill sits over more than one rise in the road. Only the drawing moves. */
const CAMP_FOOT={books:9,stone:9,rack:8,hut:8,vats:10,gui:8,niche:7};
/* Thirteen notches on the painted rail. Two short arms share a cord, one above the other. */
const RACK_W=[['lang'],['dou'],['quan','chi'],['zhu'],['yin'],['fei'],['bian','mo'],['shan','dou2'],
 ['juan','suan'],['pan','cai'],['san'],['gong'],['yanchui']];
function rackEach(f){for(let i=0;i<RACK_W.length;i++){const a=RACK_W[i],x=-168+i*336/(RACK_W.length-1);
 for(let j=0;j<a.length;j++){const w=a[j];if(w==='lang'||save.own[w])f(w,x,a.length===2?(j?25:-25):0)}}}
function campVats(q,s,y){const cloth=A.s.g.cloth,C=cloth.pic||s.pic?cloth:{...cloth,y:0},K=Object.keys(DYE).filter(k=>!k||owned(k)),n=K.length;
 K.forEach((k,i)=>{const x=q.x-200+400*(i+.5)/n,h=s.pic?y-213:q.y-206-abs(x-q.x)*.01;
  GL.putr(C,x,h,sin(T*1.3+i*.9)*(s.pic?.025:.05),.92,.92+.02*sin(T+i),1,HX(DYE[k][1]))});
 const on=ren('ran');for(const d of[-120,6,128])GL.putr(FXS.disc,q.x+d,s.pic?y-57:q.y-57,0,s.pic?.4:.62,s.pic?.065:.1,on?.95:.9,HX(!on?'#2a2428':d===6?DYE[dyed()][1]:d<0?'#2a68ab':'#dea62c'))}
/* Keep the rack in front of the maple, and the maple behind the house. */
function campDraw(vis){const S=A.s.g,Q=L.st||[],hut=S.hut&&Q.find(q=>q.k==='hut');
 if(hut&&vis(hut.x,500)){const u=hut.x,v=hut.y+(S.hut.pic?CAMP_FOOT.hut:4);
  if(S.maple)GL.putr(S.maple,u-299,v,.004*sin(T*.7),1,1,S.maple.blend??1);GL.put(S.hut,u,v);
  if(S.hut.pic)for(const[x,y,r,a]of HUTL)GL.putr(FXS.glow,u+x,v+y,0,r+.03*r*sin(T*(a>.4?9:2.3)+x),r,a,HX('#ffb060'),0x90000000)}
 for(const q of Q){if(q===hut||!vis(q.x,420))continue;if(q.k==='road'){campRoad(q.r,.34);continue}
  const s=S[q.k];if(!s)continue;const p=s.pic,x=q.x,y=q.y+(p&&CAMP_FOOT[q.k]||4);
  if(q.k==='dum'){const g=L.gm.find(g=>g.k==='dum');GL.putr(s,x,y,(g?g.s:0)*.35);continue}
  if(q.k==='anvil'&&p){GL.put(s,x-5,y,.81);continue}
  if(q.k==='niche'){const o=run.rs[q.d],k=p?.91:1;GL.put(s,x,y,k,1,1);
   if(o)GL.putr(FXS.glow,x,p?y-54:q.y-60,0,1.7+.1*sin(T*3),2,.7,HX('#ffcf7a'));else GL.put(S.slab,x,y,k,1,1);
   GL.putr(text(q.z,p?30:34,o?1:0),x,(p?y:q.y)-164);continue}
  GL.put(s,x,y);
  if(q.k==='gui'&&p){GL.putr(FXS.glow,x+370,y-153,0,1.1+.06*sin(T*3),1.1,.48,HX('#ffb060'),0x90000000);guiBox(x,q.y)}
  else if(q.k==='tea')for(const d of[-158,158])GL.putr(FXS.glow,x+d,(p?y:q.y)-128,0,1.5+.1*sin(T*3+d),1.5,.6,HX('#ffb060'),0x90000000);
  else if(q.k==='desk')GL.putr(FXS.glow,x+102,(p?y:q.y)-90,0,1.1+.1*sin(T*7),1.1,.55,HX('#ffb060'),0x90000000);
  else if(q.k==='stone')GL.putr(FXS.glow,x-10,(p?y:q.y)-94,0,1.5,.6,.35+.15*sin(T*2),HX('#5ec7b3'),0x90000000);
  else if(q.k==='mo'){const d=save.df||0,v=p?y-130:q.y-160;for(let i=0;i<=d;i++)GL.putr(FXS.drop,x-d*9+i*18,v+sin(T*2+i)*3,PI/2,.42,.42,1,C_INK);GL.putr(text(DIFF[d].n,26,0),x,v-(p?26:24))}
  else if(q.k==='vats')campVats(q,s,y);
  else if(q.k==='rack'&&p)rackEach((w,dx,dy)=>{const u=x+dx;
   GL.rect(u-1,y-146,2,54+dy,HX('#431e15'));GL.rect(u-.35,y-146,.7,54+dy,HX('#bb8548'));
   if(w==='quan'||w==='juan')GL.rect(u-10,y-93+dy,20,2,HX('#784823'))})}}
/* A hanging brush turns just enough to catch the light. */
function rackDraw(vis,lay){const q=L.st&&L.st.find(q=>q.k==='rack');if(!q||!vis(q.x,260))return;const p=A.s.g.rack.pic;
 rackEach((w,dx,dy)=>{
  const on=save.s0===w,x=q.x+dx,y=q.y-92+dy+(p?CAMP_FOOT.rack:0),a=on?.13*sin(T*1.6):0;
  const k=dy?(on?.64:.58):(on?.86:.76);lay(.62,z=>armItem(w,x,y,z,a,k,{fo:.1}))})}
