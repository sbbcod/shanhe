'use strict';
/* ---- the painted land: bake once per layer, replace a fallback as its picture arrives ---- */
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=max(1,Math.ceil(w));c.height=max(1,Math.ceil(h));return c};
/* whatever reaches the edge of its paper runs out into it: [left, top, right, bottom], how soon */
const soft_=(q,x0,y0,x1,y1,[l,t,r,b])=>{q.save();q.globalCompositeOperation='destination-out';const G=(a,c,d,e,x,y,w,h)=>{const g=q.createLinearGradient(a,c,d,e);g.addColorStop(0,'#000');g.addColorStop(.35,'rgba(0,0,0,.7)');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(x,y,w,h)};if(l)G(x0,0,x0+l,0,x0,y0,l,y1-y0);if(r)G(x1,0,x1-r,0,x1-r,y0,r,y1-y0);if(t)G(0,y0,0,y0+t,x0,y0,x1-x0,t);if(b)G(0,y1,0,y1-b,x0,y1-b,x1-x0,b);q.restore()};
/* the hour of the day over whatever is painted: a colour laid on everything (tint), and snow on whatever looks up (snow, how thick) */
let WASH=null;
function wash_(c,q,x0,y0,x1,y1,k,w){q.save();q.globalCompositeOperation='source-atop';if(w.tint){const t=w.tint;q.fillStyle=t.length>2?lin(q,0,y0,0,y1,[0,rgba(t[0],t[1])],[1,rgba(t[2],t[3])]):rgba(t[0],t[1]);q.fillRect(x0,y0,x1-x0,y1-y0)}
 if(w.snow&&k>.45){const m=mk(c.width,c.height),g=m.getContext('2d'),d=w.snow*k;g.drawImage(c,0,0);g.globalCompositeOperation='destination-out';for(const[a,b]of[[0,1],[-.28,.72],[.28,.72]])g.drawImage(c,a*d,b*d);g.globalCompositeOperation='source-in';g.fillStyle='#fbfdff';g.fillRect(0,0,m.width,m.height);q.setTransform(1,0,0,1,0,0);q.globalAlpha=.94;q.drawImage(m,0,0);m.width=m.height=0}q.restore()}
const spr=(x0,y0,x1,y1,k,f,o={})=>{const c=mk((x1-x0)*k,(y1-y0)*k),q=c.getContext('2d');q.scale(k,k);q.translate(-x0,-y0);f(q);if(o.fd)soft_(q,x0,y0,x1,y1,o.fd);if(o.haze){q.globalCompositeOperation='source-atop';const G=q.createLinearGradient(0,o.haze[0],0,o.haze[1]);G.addColorStop(0,rgba(PAPER,o.haze[2]));G.addColorStop(.72,rgba(PAPER,o.haze[3]));G.addColorStop(1,rgba(PAPER,o.haze[3]*.5));q.fillStyle=G;q.fillRect(x0,y0,x1-x0,y1-y0);q.globalCompositeOperation='source-over'}if(WASH&&!o.dry)wash_(c,q,x0,y0,x1,y1,k,WASH);const s={t:GL.tex(c,o),x:x0,y:y0,w:x1-x0,h:y1-y0};if(o.keep)s.c=c;else c.width=c.height=0;return s};
const PAPER='#e9dbbc';let A=null;
/* tufts at the foot of things; they lean, part and can be mown. every country has its own grass */
const tuft=(c,q,i)=>{seed(i*31+q.k.length*7+q.k.charCodeAt(0));const dry=/huang|ming|chang/.test(q.k),n=dry?8:12,cs=q.grass;for(let j=0;j<n;j++){const x=rr(-15,15),h=rr(12,30)*(q.k==='ze'?1.25:1),l=rr(-9,9);stroke(c,[[x,2],[x+l*.35,-h*.55],[x+l,-h]],rr(1.6,3.4),cs[R()*4|0],rr(.8,1),{pr:k=>1.1-k})}
 if(q.k==='feng'&&i%2)for(let j=0;j<4;j++){c.fillStyle=['#c8321f','#e98b35'][j%2];c.beginPath();c.ellipse(rr(-13,13),rr(-4,1),4,2.2,rr(0,3),0,7);c.fill()}
 if(q.k==='qing'||q.k==='home'||q.k==='yi')for(let j=0;j<3;j++){const x=rr(-12,12),y=-rr(10,28);for(let k=0;k<5;k++){const a=k/5*TAU;c.fillStyle=['#f4bccb','#ffe6ea'][j%2];c.beginPath();c.ellipse(x+cos(a)*2.6,y+sin(a)*2.6,2.4,1.8,a,0,7);c.fill()}}
 if(q.k==='huang')for(let j=0;j<2;j++){const x=rr(-10,10);stroke(c,[[x,0],[x+3,-14],[x+rr(-8,12),-rr(20,30)]],2,'#6a4a24',.9,{pr:k=>1-k})}
 if(q.k==='zhong'&&i%3===0)candle(c,rr(-8,8),2,7,rr(10,20),{sd:i});if(q.k==='ze'&&i%2)shroom(c,rr(-8,8),2,rr(14,24),rr(14,22),i%4?'#8a4a7a':'#5a7a3a');if(q.k==='tian')for(let j=0;j<4;j++){c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.ellipse(rr(-15,15),rr(-3,2),rr(5,10),rr(2,4),0,0,7);c.fill()}
 if(q.k==='ming'&&i%2)crystal(c,rr(-6,6),2,rr(16,30),2,i)};
function paintLand(k){A={k,led:{}};
 A.peak=[...Array(16)].map((_,i)=>spr(-170,-26,170,330,min(1.4,k),c=>mound(c,0,0,160,225,i*13+3,.40,{pg:PG[i%4]}),{keep:1}));
 A.mist=[0,1,2,3].map(j=>spr(-620,-230,620,230,.4,c=>{seed(j+7);for(let i=0;i<26;i++){const u=rr(-1,1);mist(c,u*300,rr(-40,46)*(1-u*u*.7),rr(60,150),rr(18,48),rr(.25,.6))}}));
 A.inkgrass=[...Array(5)].map((_,i)=>spr(-40,-40,40,8,min(1.4,k),c=>{seed(i*17+9);for(let j=0;j<16;j++){const x=rr(-26,26),h=rr(9,28),l=rr(-10,10);stroke(c,[[x,6],[x+l*.3,-h*.5],[x+l,-h]],rr(1.6,3.8),'#15131a',.95,{pr:k=>1.1-k})}}));
 A.gate=spr(-150,-270,150,20,k,c=>{c.save();c.translate(0,-125);crescent(c,108,-1.9,4.05,40,21,'#b8261c');c.restore()});
 A.peach=spr(-24,-30,24,20,k,c=>{const G=c.createRadialGradient(-5,-6,2,0,-2,20);G.addColorStop(0,'#fbe0c4');G.addColorStop(.6,'#f0a08a');G.addColorStop(1,'#cf4a3c');c.fillStyle=G;c.beginPath();c.moveTo(0,-19);c.bezierCurveTo(20,-20,22,8,0,15);c.bezierCurveTo(-22,8,-20,-20,0,-19);c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();stroke(c,[[0,-18],[-3,-6],[-1,6]],1.8,'#9c2f24',.8);for(const s of[-1,1]){c.fillStyle='#2f7a55';c.beginPath();c.moveTo(0,-18);c.quadraticCurveTo(s*12,-30,s*20,-20);c.quadraticCurveTo(s*10,-15,0,-18);c.fill();c.stroke()}});
 A.chest=spr(-46,-60,46,8,k,c=>{c.fillStyle='#6d2f1c';c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.roundRect(-36,-36,72,38,4);c.fill();c.stroke();c.fillStyle='#8a4226';c.beginPath();c.moveTo(-40,-34);c.quadraticCurveTo(0,-60,40,-34);c.closePath();c.fill();c.stroke();c.strokeStyle=GOLD;c.lineWidth=2.4;c.strokeRect(-30,-29,60,25);c.fillStyle=GOLD;c.beginPath();c.arc(0,-31,8,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke()});
 A.lid=spr(-46,-60,46,-28,k,c=>{c.fillStyle='#8a4226';c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.moveTo(-40,-34);c.quadraticCurveTo(0,-60,40,-34);c.closePath();c.fill();c.stroke()});
 A.scroll=spr(-40,-120,40,10,k,c=>{c.fillStyle='#f3e7ca';c.fillRect(-24,-104,48,92);c.strokeStyle=INK;c.lineWidth=2;c.strokeRect(-24,-104,48,92);c.fillStyle='#263a4a';c.fillRect(-24,-104,48,10);c.fillRect(-24,-22,48,10);c.fillStyle='#7a3e20';for(const y of[-110,-14]){c.beginPath();c.roundRect(-34,y,68,9,3);c.fill();c.stroke()}c.save();c.translate(0,-30);c.scale(.17,.17);mound(c,0,-260,220,300,8,.6);c.restore();c.fillStyle='#b8261c';c.fillRect(8,-42,11,11)});
 /* the pedlar's stall */
 A.stall=spr(-250,-262,250,12,min(1.5,k),c=>{seed(5);for(const x of[-196,196])stroke(c,[[x,6],[x+rr(-2,2),-100],[x,-206]],10,'#4a2f20',1,{pr:()=>1});c.fillStyle='#263a4a';c.fillRect(-186,-176,372,112);c.strokeStyle=INK;c.lineWidth=2.5;c.strokeRect(-186,-176,372,112);c.fillStyle='rgba(205,164,74,.5)';for(let i=0;i<9;i++)c.fillRect(-172+i*42,-176,2,112);c.fillStyle='#f0e2bf';c.beginPath();c.arc(0,-120,43,0,7);c.fill();c.strokeStyle='#b8261c';c.lineWidth=4;c.stroke();c.fillStyle='#b8261c';c.font='58px "Ma Shan Zheng","Kaiti SC",KaiTi,serif';c.textAlign='center';c.textBaseline='middle';c.fillText('货',0,-117);
  // striped awning with a scalloped hem
  const n=11,w=456/n;for(let i=0;i<n;i++){const x=-228+i*w;c.fillStyle=i%2?'#f0e2bf':'#b8261c';c.beginPath();c.moveTo(x*.90,-232);c.lineTo((x+w)*.90,-232);c.lineTo(x+w,-184);c.arc(x+w/2,-184,w/2,0,PI);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=1.6;c.stroke()}stroke(c,[[-208,-233],[0,-237],[208,-233]],7,INK,1,{seed:4,pr:()=>1});
  c.fillStyle='#6d3a22';c.fillRect(-212,-52,424,12);c.fillStyle='#7d2a1c';c.fillRect(-204,-40,408,46);c.fillStyle='rgba(240,226,191,.85)';for(let i=0;i<8;i++){c.beginPath();c.moveTo(-204+i*51,-40);c.lineTo(-153+i*51,-40);c.lineTo(-178.5+i*51,-22);c.fill()}stroke(c,[[-214,-52],[0,-54],[214,-52]],4.5,INK,1,{seed:8,pr:()=>1});stroke(c,[[-204,6],[204,6]],4,INK,1,{seed:9,pr:()=>1});
  for(const x of[-222,222]){stroke(c,[[x,-190],[x,-168]],2.4,INK,1,{pr:()=>1});c.fillStyle='#d8371f';c.beginPath();c.ellipse(x,-146,19,23,0,0,7);c.fill();c.fillStyle='rgba(255,214,130,.75)';c.beginPath();c.ellipse(x-2,-146,9,16,0,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.ellipse(x,-146,19,23,0,0,7);c.stroke();c.fillStyle='#3a2418';c.fillRect(x-9,-171,18,5);c.fillRect(x-9,-125,18,5);stroke(c,[[x,-120],[x+1,-98]],3.4,'#b8261c',1,{pr:q=>1-q*.4})}});
 A.gourd=spr(-24,-44,24,8,k,c=>{c.fillStyle='#c98a3a';c.strokeStyle=INK;c.lineWidth=2.6;c.beginPath();c.arc(0,-28,8.5,0,7);c.fill();c.stroke();c.beginPath();c.arc(0,-10,14,0,7);c.fill();c.stroke();c.fillStyle='#c98a3a';c.fillRect(-6,-26,12,8);c.fillStyle='#b8261c';c.fillRect(-9,-23,18,4);c.fillStyle='#5a3a26';c.fillRect(-2.5,-41,5,6);c.fillStyle='rgba(255,240,200,.6)';c.beginPath();c.ellipse(-5,-14,3,5,.5,0,7);c.fill()});
 A.drop=spr(-14,-20,14,14,k,c=>{c.fillStyle='#15131a';c.beginPath();c.moveTo(0,-17);c.bezierCurveTo(4,-8,10,-2,9,5);c.bezierCurveTo(8,13,-8,13,-9,5);c.bezierCurveTo(-10,-2,-4,-8,0,-17);c.fill();c.fillStyle='#5ec7b3';c.beginPath();c.ellipse(-3,3,2.2,4,.3,0,7);c.fill()});
 A.crane=[0,1,2,3,4,5].map(i=>spr(-60,-60,60,60,min(1.2,k),c=>crane(c,i)));A.dh=[0,1,2].map(m=>[0,.45,.95].map(o=>spr(-150,-160,190,110,min(2,k*1.2),c=>dhead(c,o,m))));
 const n=256,t=mk(n,n),q=t.getContext('2d'),im=q.createImageData(n,n);seed(5);const a=[],b=[];for(let i=0;i<n;i++){a.push(rr(-1,1));b.push(rr(-1,1))}for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=1+(a[y]*.5+b[x]*.5+rr(-1,1)*.7)*.016,i=(y*n+x)*4;im.data[i]=233*v;im.data[i+1]=219*v;im.data[i+2]=188*v;im.data[i+3]=255}q.putImageData(im,0,0);A.silk=GL.tex(t,{wrap:1})}
/* ================= one country at a time ================= */
const F3=h=>hx(h).map(v=>v/255);
function landProp(s,g,i){
 const key=s.k,X=pixAt(key,g+i),hz=s.q.night?0:1,kd=min(1.2,A.k);
 const f=LAY[key][{o:'out',i:'ins',h:'hang'}[g]][i],out=g==='o',hang=g==='h';
 const haze=hang?null:out?[-520,20,.10*hz,.28*hz]:[-300,20,.02*hz,.16*hz];
 const p=X?spr(...PIXD[X.k][1],min(1.7,A.k),c=>pix(c,X.k),{haze}):
  spr(...(out?OUTB:hang?HANB:INSB),out?kd*.96:kd,c=>f(c,i),{fd:out?[26,26,26,0]:hang?[20,0,20,20]:[20,20,20,0],haze});
 p.nf=X?!!X.nf:/ch:'/.test(f);p.pz=X&&X.z;p.pm=X&&(X.mv||[]);return p
}
function* paintScene(key){
 const hr=hourN(key),old=A.s,same=old?.ready&&old.k===key&&old.hr===hr;
 if(!same)dropScene();else{old.jobs=old.jobs.filter(j=>j.scene);old.keep=null}
 yield*pixWait(pixBegin(key,same));
 if(same){while(pixBake(old))yield 1;pixTrim();return}
 const q=sceneOf(key),Y=LAY[key],k=A.k,kd=min(1.2,k),s={k:key,hr,q,led:{},g:{},jobs:[]};A.s=s;WASH=q.tint||q.snow?q:null;
 s.sky=(()=>{const c=mk(2,256),g=c.getContext('2d');g.fillStyle=lin(g,0,0,0,256,...q.sky.map((v,i)=>[i/(q.sky.length-1),v]));g.fillRect(0,0,2,256);return pixTexture(c)})();
 s.far=[];for(const j of[0,1,2]){const X=pixAt(key,'far'+j);s.far.push(X?pixStrip(X,[.55,.68,.8][j]):spr(-2050,-800,2050,800,.40,c=>Y.far(c,j)));yield 1}
 {const X=pixAt(key,'mid');s.mid=X?pixStrip(X,1.1):spr(-WR/2-1,-700,WR/2+1,Y.mb,.62,Y.mid)}yield 1;{const b=Y.near.b;s.near=spr(...b,.5,Y.near.f,{fd:[120,60,120,0]})}
 s.out=[];s.ins=[];s.hang=[];
 for(const [g,name] of [['o','out'],['i','ins'],['h','hang']]){
  for(let i=0;i<Y[name].length;i++){s[name].push(landProp(s,g,i));if(g==='o')yield 1}
 }
 ecPaint(s,kd,q.night?0:1);yield 1;
 if(key==='zhu'&&pixGrass.every(pixOk)){s.tuft=pixGrass.slice(0,7).map(n=>pixPart(n,1.5));s.stub=pixPart(pixGrass[7],1.5)}
 else{s.tuft=[...Array(7)].map((_,i)=>spr(-30,-46,30,6,min(1.5,k),c=>tuft(c,q,i)));s.stub=spr(-30,-16,30,6,min(1.5,k),c=>{c.save();c.beginPath();c.rect(-30,-9,60,20);c.clip();tuft(c,q,2);c.restore()})}
 {const X=pixAt(key,'cun');s.C=pixTexture(X?pixTile(X.k,1024,1024):paintCun(q.cun),{wrap:1,mip:1});if(X)s.C.pic=1}yield 1;{const X=pixAt(key,'inn');s.I=pixTexture(X?pixTile(X.k,2048,1024):paintInn(key),{wrap:1,mip:1});if(X)s.I.pic=1}yield 1;
 const rock=pixRock(key);s.tone=rockTone(q);
 for(const part of ['rim','roof'])if(pixOk(rock+'_'+part)){
  s[part]=pixTexture(pixTile(rock+'_'+part,512,part==='rim'?96:160,s.tone),{wrapX:1})
 }
 for(const k of pixSky(key))if(k!=='nx10_crescent'&&pixOk(k)){
  s.g[pixSkySlot(k)]=spr(...PIXD[k][1],min(2,A.k),c=>pix(c,k),{dry:1});s.g[pixSkySlot(k)].pic=1
 }
 parkPaint(s);yield 1;gatePaint(s);yield 1;yield* campPaint(s);WASH=null;pixSceneJobs(s);pixTrim();s.ready=true;
 s.o={rim:s.rim,roof:s.roof,stone:F3(q.rk[1]),pal:q.pal.flatMap(p=>p.flatMap(F3)),cap:[...F3(q.cap[0]),q.cap[1]],kn:q.kn,bk:[...F3(q.bk[0]),q.bk[1]],ink:F3(INK),pap:F3(q.night?mx2(PAPER,q.bk[0],.55):PAPER),gold:F3(GOLD),ts:[{brick:430,scale:380,ripple:460,cut:520}[q.cun]||500,980]}}
const mx2=(a,b,k)=>'#'+mx(a,b,k).map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
function dropScene(){
 pixAdvance(true);
 const s=A&&A.s;if(!s)return;
 const seen=new Set(),drop=t=>{if(t?.t&&!seen.has(t.t)){seen.add(t.t);GL.drop(t)}};
 for(const p of[...ecDrop(s),...(s.far||[]),s.mid,s.near,...(s.out||[]),...(s.ins||[]),...(s.hang||[]),...(s.tuft||[]),s.stub,...Object.values(s.led),...Object.values(s.g).flat(Infinity)])drop(p?.t);
 freeRock(s);
 for(const t of[s.sky,s.C,s.I,s.rim,s.roof])drop(t);
 A.s=null
}
/* what one stands on when it is not the ground. c t: hanging rock; b: a bridge of planks; s: a shelf let into the wall; p: whatever the country floats */
/* Identify a finish without changing the shape or motion of a step. */
function ledgeFace(l,q){
 const k=q.k;
 if(l.k==='c'||l.k==='t')return pixRock(k)+'_ledge';
 if(l.k==='p'){
  const v=l.v||q.plat;
  if(k==='du'&&(v==='raft'||v==='slab')||k==='guan'&&v==='chain'||k==='xuan'&&v==='slab'||k==='bing'&&v==='lift')return '';
  return 'nx04_'+(v==='blink'?k==='zhong'?'blink_zhong':'blink_qing':k==='bing'&&v==='slab'?'jing':v)
 }
 if(k==='du'||k==='guan'||k==='xuan'||k==='yan')return '';
 if(l.k==='b')return 'nx03_bridge';
 return l.k==='s'&&(k==='zhu'||k==='home'||k==='ting'||k==='yi'||k==='tian'||k==='ming')?'nx03_shelf':''
}
function ledgeKeys(L){
 const keys=new Set(),ask=l=>{const k=ledgeFace(l,L.bio);if(k)keys.add(k)};
 for(const l of L.led)ask(l);for(const g of L.gm)if(g.led)ask(g.led);
 for(const [k,t] of [['nx03_bridge','nx03_post'],['nx03_shelf','nx03_strut']])if(keys.has(k)){
  keys.add(t);if(L.sc==='tian'||L.sc==='ming')keys.add(k+'_snow')
 }
 return [...keys].filter(k=>PIXON&&PIXD[k])
}
function freeRock(s){
 if(s.rockImage){s.rockImage.width=s.rockImage.height=0;s.rockImage=null}
}
/* Keep finished pictures through a reload of this country. Drop unclaimed ones after boss art. */
function ledgeSweep(before){
 if(before)A.s.waiting=new Map();else freeRock(A.s);
 const bank=A.s.led;
 for(const k in bank){
  const p=bank[k];
  if(before?!p.pic:p.stale){GL.drop(p.t);delete bank[k]}
  else if(before){p.stale=1;if(p.sizes)p.sizes={}}
 }
}
function ledgeCached(s,k){const p=s.led[k];if(p?.stale)p.stale=0;return p}
/* Bake once, before the source images are released. The old country-specific painters stay intact. */
function ledge(l){
 const s=A.s,held=s.waiting?.get(l);if(held)return held;
 const p=ledgeMake(l);
 if(!p.pic&&s.waiting&&PIXON&&PIXD[ledgeFace(l,s.q)])s.waiting.set(l,p);
 return p
}
function ledgeMake(l){
 const s=A.s,w=Math.round(l.x1-l.x0),k=ledgeFace(l,s.q);
 if(!k)return ledgeOld(l);
 if(l.k==='p'){
  let p=ledgeCached(s,k);
  if(!p){
   if(!pixOk(k))return ledgeOld(l);
   p=s.led[k]=ledgeSpr(PIXD[k][1],1.4,c=>{
    if(k==='nx04_blink_qing'||k==='nx04_blink_zhong')glow_(c,0,6,PIXD[k][2].w*.62,s.k==='zhong'?'#ff8a4a':'#7fb4ff',.30);
    pix(c,k)
   });p.sizes={}
  }
  // Width changes only the quad. All widths share one texture and one release.
  const r=w/PIXD[k][2].w;
  return p.sizes[w]||(p.sizes[w]={t:p.t,x:p.x*r,y:p.y,w:p.w*r,h:p.h,pic:1})
 }
 if(l.k==='b'||l.k==='s'){
  const b=l.k==='b',f=l.f||0,snow=s.k==='tian'||s.k==='ming',sd=snow?l.s||0:0,n=k+'_'+w+(b?'':'_'+f+'_'+sd);
  const hit=ledgeCached(s,n);if(hit)return hit;
  if(pixOk(k)&&pixOk(b?'nx03_post':'nx03_strut')&&(!snow||pixOk(k+'_snow')))
   return s.led[n]=b?ledgeSpr([-w/2-7,-44,w/2+7,16],1.4,c=>deckArt(c,w,snow)):ledgeSpr([-w/2-6,-16,w/2+6,53],1.5,c=>shelfArt(c,w,f,snow,sd));
  return ledgeOld(l)
 }
 const t=l.k==='t',sd=l.s||0;
 let h=t?min(86,l.dh||86):min(96+sd*16,l.dh||200);
 if(s.k==='bing')h=t?min(60,l.dh||60):min(74+sd*13,l.dh||150);
 if(s.k==='xuan')h*=t?.86:.84;
 const n=k+'_'+w+'_'+h;
 const hit=ledgeCached(s,n);if(hit)return hit;
 if(!pixOk(k))return ledgeOld(l);
 // The caller sinks a rock two steps into the ground. Offset the new tread by those same two.
 return s.led[n]=ledgeSpr([-w/2-8,-20,w/2+8,h+6],1.4,c=>ledgeRock(c,k,w,h,s.q))
}
function ledgeSpr(b,k,paint){
 const q=A.s.q,z=min(k,A.k),p=spr(...b,z,c=>{
  const x=c.canvas.width/(b[2]-b[0]),y=c.canvas.height/(b[3]-b[1]);
  c.setTransform(x,0,0,y,-b[0]*x,-b[1]*y);c.imageSmoothingQuality='high';
  paint(c);
  // At night keep the landing line distinct from the dark ground.
  if(q.tint||q.snow){if(q.night)c.globalAlpha=.55;wash_(c.canvas,c,...b,z,q)}
 },{dry:1});
 p.pic=1;return p
}
/* A long island continues along the artist's seam. Only the narrow overlap needs blending. */
function ledgeWide(im,u,join){
 if(u<=240||!join)return im;
 const n=max(1,Math.round((2*u-288)/join.span)),w=512+n*join.span,b=mk(w,256),c=b.getContext('2d');
 c.drawImage(im,0,0,512,256);
 const full=c.getImageData(0,0,w,256),a=full.data;
 for(let y=0;y<256;y++){
  const p=4*y*w,line=a.slice(p,p+2048),x=join.x[y];
  for(let j=1;j<=n;j++){
   const d=p+4*j*join.span;
   a.set(line.subarray((x+4)*4),d+(x+4)*4);
   for(let i=x-3;i<=x+3;i++){
    const r=4*i,v=d+r,f=(i-x+3.5)/7,t=f*f*(3-2*f),l=a[v+3]*(1-t),h=line[r+3]*t;
    if(l+h)for(let m=0;m<3;m++)a[v+m]=(l*a[v+m]+h*line[r+m])/(l+h);
    a[v+3]=l+h
   }
  }
 }
 c.putImageData(full,0,0);return b
}
/* The tread and the two ends stay pinned. Adjacent pieces always share an integer texel. */
function ledgeRock(c,k,w,h,q){
 const s=A.s,base=s.tone?(s.rockImage||(s.rockImage=pixTile(k,512,256,s.tone))):PIX[k].im;
 const b=min(48,w*.24),im=ledgeWide(base,w-2*b,PIXD[k][2]?.join),W_=c.canvas.width,H_=c.canvas.height;
 const X=x=>Math.round(x*W_/(w+16)),Y=y=>Math.round(y*H_/(h+26)),sx=[0,16,112,im.width-112,im.width-16,im.width],dx=[0,X(8),X(8+b),X(8+w-b),X(8+w),W_];
 const sy=[0,36,74,136,240,256],dy=[0,Y(18),Y(18+min(19,h*.24)),Y(18+h-min(52,h*.52)),Y(18+h),H_];
 c.save();c.setTransform(1,0,0,1,0,0);
 for(let i=0;i<5;i++)for(let j=0;j<5;j++)c.drawImage(im,sx[i],sy[j],sx[i+1]-sx[i],sy[j+1]-sy[j],dx[i],dy[j],dx[i+1]-dx[i],dy[j+1]-dy[j]);
 if(im!==base)im.width=im.height=0;
 c.globalCompositeOperation='source-atop';c.fillStyle=q.rk[1];c.globalAlpha=.15;c.fillRect(0,0,W_,H_);c.restore()
}
/* The posts follow the width. Boards repeat at their own pitch and end under the two outer posts. */
function deckArt(c,w,snow){
 const n=max(2,Math.round(w/130)),x=-w/2,dx=((65*(n%2)-w/2)%130+130)%130,W_=c.canvas.width;
 bridgeRopes(c,w);
 const X=u=>Math.round((u+7)*W_/(w+14));
 c.save();c.setTransform(1,0,0,1,0,0);c.beginPath();c.rect(X(0),0,X(w)-X(0),c.canvas.height);c.clip();
 for(let u=-dx;u<w;u+=130){
  const put=k=>c.drawImage(PIX[k].im,X(u),-6*c.canvas.height/60,X(u+130)-X(u),100*c.canvas.height/60);
  put('nx03_bridge');if(snow)put('nx03_bridge_snow')
 }
 c.restore();
 for(let j=0;j<=n;j++){c.save();c.translate(x+w*j/n,0);pix(c,'nx03_post');c.restore()}
}
/* Mirror the strut at the wall. Stretch only the smooth middle of the two canes. */
function shelfArt(c,w,f,snow,sd){
 for(const d of f?[f]:[-1,1]){
  c.save();c.scale(-d,1);
  if(w===132)pix(c,'nx03_strut');
  else{
   // Keep the metal ends round. Stretch the wood between the pins along the slope.
   const pin=w=>Math.hypot(w*.34,38),angle=w=>Math.atan2(-38,w*.34),a=pin(132),b=pin(w);
   c.translate(-.46*w,46);c.rotate(angle(w));
   for(const [x,u,r] of [[-18,-18,1],[10,10,(b-20)/(a-20)],[b-10,a-10,1]]){
    c.save();c.translate(x,0);c.scale(r,1);c.beginPath();c.rect(-.25,-16,(u===10?a-20:28)+.5,32);c.clip();
    c.translate(-u,0);c.rotate(-angle(132));c.translate(.46*132,-46);pix(c,'nx03_strut');c.restore()
   }
  }
  c.restore()
 }
 const lay=k=>{
  if(w===132){pix(c,k);return}
  const im=PIX[k].im,h=c.canvas.height,W_=c.canvas.width,e=min(48,w/2),src=[0,28+2*e,292-2*e,320],p=Math.round((6+e)*W_/(w+12)),dst=[Math.round(-8*W_/(w+12)),p,W_-p,W_+Math.round(8*W_/(w+12))];
  c.save();c.setTransform(1,0,0,1,0,0);
  for(let j=0;j<3;j++)if(dst[j+1]>dst[j])c.drawImage(im,src[j]*im.width/320,0,(src[j+1]-src[j])*im.width/320,im.height,dst[j],-10*h/69,dst[j+1]-dst[j],86*h/69);
  c.restore()
 };
 lay('nx03_shelf');if(snow){lay('nx03_shelf_snow');icicles(c,0,13,w*.8,A.s.k==='ming'?26:16,sd+4)}
}
/* A plain bridge uses width alone. Yan swaps its grate into the original slot after baking. */
function ledgeOld(l){const s=A.s,q=s.q,w=Math.round(l.x1-l.x0),dh=l.k==='t'?min(86,l.dh||86):min(96+(l.s||0)*16,l.dh||200),k=l.k==='b'&&s.k!=='yan'?'b'+w:l.k+w+'_'+(l.s||0)+(l.v||'')+(l.f||0)+(l.dh||'');return s.led[k]||(s.led[k]=l.k==='b'?spr(-w/2-10,-46,w/2+10,20,min(1.4,A.k),c=>bridge(c,w,q)):l.k==='s'?spr(-w/2-14,-26,w/2+14,60,min(1.5,A.k),c=>shelf(c,w,q,l.s||0,l.f||0)):l.k==='p'?spr(-w/2-30,-70,w/2+30,110,min(1.4,A.k),c=>PLT[l.v||q.plat](c,w,q,l.s||0)):spr(-w/2-46,-34,w/2+46,l.k==='t'?150:210,min(1.4,A.k),c=>{PAL.sc=q.rk;rock(c,w,dh,w+(l.s||0)*31+q.k.charCodeAt(0),'sc');capOn(c,w,q,l.s||0)}))}
/* snow, sand, moss or slime along the top of it */
function capOn(c,w,q,sd){const t=q.cap[1];if(t<5)return;seed(sd+w);const p=[],n=22;for(let i=0;i<=n;i++){const u=i/n;p.push([-w/2*.96+w*.96*u,-3+2*fb(u*6,sd)+abs(u-.5)*8])}const o=[...p.map(a=>[a[0],a[1]-t*.45]),...[...p].reverse().map((a,i)=>[a[0],a[1]+t*(.35+.9*h1(i,sd+3))])];curveP(c,o);c.fillStyle=q.cap[0];c.globalAlpha=.96;c.fill();c.globalAlpha=1;edge(c,p.map(a=>[a[0],a[1]-t*.45]),2.4,INK,.8)}
function bridgeRopes(c,w){for(const o of[-32,-3]){const p=[];for(let i=0;i<=20;i++)p.push([-w/2+w*i/20,o+(o<-9?16*sin(PI*i/20*Math.max(1,Math.round(w/260))%PI):0)]);stroke(c,p,o<-9?3:4,INK,.9,{pr:()=>1})}}
function bridge(c,w,q){const C=q.wood;for(let x=-w/2+6;x<w/2;x+=17){seed(x|0);c.fillStyle=C[R()*3|0];c.strokeStyle=INK;c.lineWidth=1.8;c.beginPath();c.rect(x,-3+rr(-1,1),14.5,11);c.fill();c.stroke()}bridgeRopes(c,w);const n=Math.max(2,Math.round(w/130));for(let i=0;i<=n;i++){const x=-w/2+i*w/n;stroke(c,[[x,10],[x,-16],[x,-40]],6,C[2],1,{pr:()=>1});stroke(c,[[x,10],[x,-16],[x,-40]],1.6,INK,.8,{pr:()=>1})}if(q.k==='tian'||q.k==='ming'){c.fillStyle=q.cap[0];for(let x=-w/2+4;x<w/2;x+=11){c.beginPath();c.ellipse(x,-3,rr(5,10),rr(2,4),0,0,7);c.fill()}}}
/* f: which side is the wall (-1 left, 1 right, 0 neither) */
function shelf(c,w,q,sd,f){seed(sd*7+w);const C=q.wood,k=q.k,G=(y0,y1)=>lin(c,0,y0,0,y1,[0,C[1]],[.5,C[0]],[1,C[2]]);
 const strut=()=>{for(const s of f?[f]:[-1,1]){edge(c,[[s*w*.46,46],[s*w*.12,8]],8,C[2],1);edge(c,[[s*w*.46+1,48],[s*w*.12+1,10]],2,INK,.85)}};
 if(k==='zhu'||k==='home'||k==='ting'){strut();for(let r=0;r<2;r++){const y=-2+r*8;for(let x=-w/2;x<w/2-4;){const l=min(w/2-x,rr(30,52));c.fillStyle=lin(c,0,y-5,0,y+5,[0,C[1]],[.45,C[0]],[1,C[2]]);c.fillRect(x,y-4.5,l,9);edge(c,[[x,y-5],[x,y+5]],2.4,INK,.8);x+=l}edge(c,[[-w/2,y-4.5],[w/2,y-4.5]],2,INK,.86);edge(c,[[-w/2,y+4.5],[w/2,y+4.5]],2.4,INK,.9)}for(const u of[-.34,.02,.36]){c.strokeStyle='#c9b27a';c.lineWidth=4;c.beginPath();c.moveTo(w*u,-8);c.lineTo(w*u+3,12);c.stroke();c.strokeStyle=rgba(INK,.7);c.lineWidth=1.2;c.stroke()}}
 else if(k==='chang'||k==='huang'){const P_=[[-w/2,-3],[w/2,-4],[w/2-rr(2,8),rr(16,22)],[w*.2,rr(18,26)],[-w*.1,rr(15,20)],[-w/2+rr(2,9),rr(17,23)]];poly(c,P_,lin(c,0,-4,0,24,[0,q.rk[2]],[.4,q.rk[1]],[1,q.rk[0]]),3.2);for(let i=0;i<7;i++)stroke(c,line(rr(-w/2,w/2),rr(0,14),rr(-w/2,w/2),rr(4,20),5,2),1.8,INK,.36,{pr:k=>1-k});if(f)poly(c,[[f*w*.5,16],[f*w*.5,46],[f*w*.22,18]],q.rk[0],3)}
 else if(k==='ze'){const g=['#7a5a3a','#b8905a','#e0c890'];for(let r=2;r>=0;r--){c.fillStyle=lin(c,0,-4+r*7,0,16+r*8,[0,g[2]],[.4,g[1]],[1,g[0]]);c.beginPath();const W_=w*(1-r*.14);c.moveTo(-W_/2,-3+r*6);c.quadraticCurveTo(-W_*.3,-7+r*6,0,-4+r*6);c.quadraticCurveTo(W_*.3,-7+r*6,W_/2,-3+r*6);c.quadraticCurveTo(W_*.42,18+r*9,0,17+r*9);c.quadraticCurveTo(-W_*.42,18+r*9,-W_/2,-3+r*6);c.fill();c.lineWidth=2.6;c.strokeStyle=INK;c.stroke()}for(let i=0;i<8;i++)edge(c,qpts([rr(-.4,.4)*w,2],[rr(-.4,.4)*w,8],[rr(-.4,.4)*w,13],5),1.3,INK,.3)}
 else{strut();c.fillStyle=G(-4,13);c.fillRect(-w/2,-4,w,16);for(let i=0;i<5;i++)edge(c,line(-w/2+rr(0,20),rr(-1,9),w/2-rr(0,20),rr(-1,9),8,1),1.2,INK,.34);edge(c,line(-w/2-2,-4,w/2+2,-4,10,.7),3,INK,.95);edge(c,line(-w/2,12,w/2,12,10,.7),3.4,INK,.95);for(const s of[-1,1])edge(c,[[s*w/2,-5],[s*w/2,13]],3,INK,.95);if(k==='qing'){c.fillStyle=GOLD;for(let x=-w/2+12;x<w/2;x+=20){c.beginPath();c.arc(x,4,2.5,0,7);c.fill()}}if(k==='zhong'){for(const s of f?[-f]:[-1])candle(c,s*w*.36,-4,9,18,{sd:sd+3})}if(k==='feng')for(const x of[-w*.36,w*.36]){c.fillStyle='#4a4448';c.fillRect(x-4,-6,8,20);c.lineWidth=1.6;c.strokeStyle=INK;c.strokeRect(x-4,-6,8,20)}}
 if(k==='tian'||k==='ming'){capOn(c,w,q,sd);icicles(c,0,13,w*.8,k==='ming'?26:16,sd+4)}else if(k==='huang')capOn(c,w,q,sd)}
/* get a whole level ready ahead of time, a little per frame, so nothing stalls once play begins */
function* bakeLevel(L){HuCast.enter(run.demo?null:L);let n=0;for(const step of paintScene(L.sc)){if(step===null){yield null;continue}n++;yield min(.8,n/24)}ledgeSweep(true);yield .82;L.fd=GL.field(landField(L));L.fb=[0,L.y0,Math.ceil(L.len/4)*4,Math.ceil((L.y1-L.y0)/4)*4];yield .9;for(const l of L.led){if(l.k==='c'||l.k==='t'){let h=999;for(const x of[l.x0+30,(l.x0+l.x1)/2,l.x1-30]){const y=colY_(x,l.y+20);if(y!==null)h=min(h,y-l.y)}l.dh=h<200?54:h<280?82:h<360?118:0}ledge(l)}for(const g of L.gm)if(g.led)ledge(g.led);yield .94;
 for(const _ of minionPaint(L))yield .94;if(L.folk&&!FSK){FSK=GL.tex(folkSheet(),{lod:2});yield .95}if(L.roads)for(const r of L.roads){r.pic=roadPic(r);yield .96}const bk=L.boss&&L.boss.k;if(bk==='kun'){kunSkin();yield .96;seaTex();yield .97}if(L.sea){seaTex();yield .97}if(bk&&JU[bk]){juSkin();yield .97}if(bk==='dragon'){zhuSkin();yield .97}if(bk==='liu'){xlSkin();yield .97}if(bk==='kua'){kuaSkin();yield .97;kuaArt();yield .98;seaTex();yield .98}{const p=PLACE[L.sc],q=[...(p&&p.bake?[p.bake(L)]:[]),...(bk&&FT[bk].bake?[FT[bk].bake(L)]:[])];for(const g of q)for(const _ of g)yield .98}
 ledgeSweep(false);
 L.tf=[];const thin=/huang|chang|ming/.test(L.sc)?.52:.20,put_=(x,y,l)=>L.tf.push({x,y,l,ox:l?x-l.x0:0,oy:l?y-l.y:0,i:Math.random()*7|0,s:.7+Math.random()*.55,f:Math.random()<.5?-1:1,b:0,v:0,cut:0,fr:Math.random()<.30});
 for(let x=20;x<L.len-20;x+=15+Math.random()*24){const i=x/COL|0,c=L.co[i],a=L.co[i-2],b=L.co[i+2];if(!c||!a||!b)continue;for(let j=0;j<c.length;j+=2){const y=c[j+1];if(y>=VOID||c[j+1]-c[j]<90)continue;const p=a[gap_(a,y)+1],q=b[gap_(b,y)+1];if(abs(p-y)>9||abs(q-y)>9||h1(x/170|0,y/90|0)<thin||L.bare&&L.bare.some(r=>x>r[0]&&x<r[1]&&abs(y-r[2])<60))continue;put_(x,y+2)}}for(const l of L.led)if(l.k==='c'||l.k==='t')for(let x=l.x0+8;x<l.x1-8;x+=18+Math.random()*34)put_(x,l.y+3,l)}
const dropLevel=L=>{HuCast.drop();pixAdvance(true);if(L&&L.fd){GL.drop(L.fd);L.fd=null}if(L&&L.roads)for(const r of L.roads)if(r.pic){GL.drop(r.pic.t);r.pic=null}};
/* what hangs in the sky of each country */
const CEL={
 zhu(X,Y,s,T){const q=A.s.hr;if(!q)return GL.putr(FXS.glow,X+190*s,Y-120*s,0,3.4*s,3.4*s,.40,HX('#fff6d8'));
  // dusk: the sun low behind the stalks. night: a great moon. snow: a white sun, hardly there
  const x=X+(q===1?-150:170)*s,y=Y+(q===1?30:-140)*s,C=[,['#ffb066','#f2703a','#f79a52',1.9],['#c4d2f4','#dfe6f6','#fdfbf0',1.35],['#ffffff','#ffffff','#fffef6',.8]][q];GL.putr(FXS.glow,x,y,0,6.6*s,6.6*s,.66,HX(C[0]));GL.putr((q===2?A.s.g.skyMoon:A.s.g.skySun)||FXS.disc,x,y,0,C[3]*s,C[3]*s,.95,HX(C[1]));GL.putr((q===2?A.s.g.skyMoon:A.s.g.skySun)||FXS.disc,x-2*s,y-2*s,0,C[3]*.93*s,C[3]*.93*s,.95,HX(C[2]))},
 qing(X,Y,s,T){const x=X+40*s,y=Y-120*s;GL.putr(FXS.glow,x,y,0,7.4*s,7.4*s,.62,HX('#b9b4e8'));GL.putr(A.s.g.skyMoon||FXS.disc,x,y,0,2.62*s,2.62*s,1,HX('#d9d2e6'));GL.putr(A.s.g.skyMoon||FXS.disc,x-3*s,y-3*s,0,2.54*s,2.54*s,1,HX('#fbf3df'));if(!A.s.g.skyMoon)for(const[a,b,r]of[[-46,-30,.34],[20,-58,.22],[36,20,.44],[-24,44,.28],[62,-12,.16]])GL.putr(FXS.disc,x+a*s,y+b*s,0,r*s,r*s,.16,HX('#8a86b0'));for(let i=0;i<5;i++){const u=((T*5+i*331)%1500)/1500;GL.put(A.crane[(T*7+i*2|0)%6],X+(760-1500*u)*s,Y+(-150+i*26+16*sin(T*.6+i))*s,.40*s,.75,.40*s)}},
 tian(X,Y,s,T){const x=X+150*s,y=Y-150*s;GL.putr(FXS.glow,x,y,0,6*s,6*s,.75,HX('#ffffff'));GL.putr(A.s.g.skySun||FXS.disc,x,y,0,.92*s,.92*s,.96,HX('#fffdf0'));GL.putr(FXS.ring,x,y,T*.01,2.9*s,2.9*s,.34,HX('#ffffff'));for(let i=0;i<4;i++){const u=((T*9+i*431)%1700)/1700;GL.put(A.crane[(T*8+i*3|0)%6],X+(-850+1700*u)*s,Y+(-60+i*30+14*sin(T*.7+i))*s,-.44*s,.9,.44*s)}},
 feng(X,Y,s,T){const x=X-190*s,y=Y-40*s;GL.putr(FXS.glow,x,y,0,6.4*s,6.4*s,.72,HX('#ffd08a'));GL.putr(A.s.g.skySun||FXS.disc,x,y,0,1.7*s,1.7*s,.92,HX('#f0843c'));GL.putr(A.s.g.skySun||FXS.disc,x,y,0,1.5*s,1.5*s,.9,HX('#f7a452'))},
 chang(X,Y,s,T){const x=X+60*s,y=Y+10*s;GL.putr(FXS.glow,x,y,0,8*s,8*s,.60,HX('#ff8a4a'));GL.putr(A.s.g.skySun||FXS.disc,x,y,0,3.5*s,3.5*s,.94,HX('#a82a20'));GL.putr(A.s.g.skySun||FXS.disc,x,y,0,3.34*s,3.34*s,.9,HX('#cf4028'))},
 huang(X,Y,s,T){const x=X-120*s,y=Y-150*s;GL.putr(FXS.glow,x,y,0,8*s,8*s,.80,HX('#fff3cc'));/* the one Kuafu runs after is the only sun there is */if(!(L.boss&&L.boss.k==='kua'))GL.putr(A.s.g.skySun||FXS.disc,x,y,0,.95*s,.95*s,.55,HX('#fffbe6'))},
 // 其瞑乃晦，其视乃明: it is what the night here is made of
 zhong(X,Y,s,T){const x=X+70*s,y=Y-130*s,op=eyeOpen(T),W_=300*s,H_=(6+op*92)*s,n=22;for(let i=0;i<46;i++){const a=h1(i,3)*TAU,r=(.2+h1(i,4))*620*s;GL.putr(FXS.dot,x+cos(a)*r,y+sin(a)*r*.5,0,.05*s*(1+h1(i,6)),.05*s*(1+h1(i,6)),.5+.4*sin(T*2+i),HX('#ffe6c0'))}GL.putr(FXS.glow,x,y,0,7*s,(1.2+4.2*op)*s,.30+.42*op,HX('#ff7a3a'),0xa0000000);const lid=u=>H_*Math.pow(sin(PI*u),.8);for(let i=0;i<n;i++){const u0=i/n,u1=(i+1)/n,a=lid(u0),b=lid(u1),x0=x-W_+2*W_*u0,x1=x-W_+2*W_*u1,sk=16*s,e0=(u0-.5)*sk,e1=(u1-.5)*sk;GL.quad(GL.white.t,x0,y-a+e0,x1,y-b+e1,x1,y+b*.8+e1,x0,y+a*.8+e0,0,0,1,1,HX('#d8561f',.92),0)}for(const[k,c,al]of[[.86,'#f2963a',.9],[.62,'#ffd06a',.9]])for(let i=0;i<n;i++){const u0=i/n,u1=(i+1)/n,W2=W_*k*.62,a=min(lid(.5)*k,H_)*Math.pow(sin(PI*u0),.6),b=min(lid(.5)*k,H_)*Math.pow(sin(PI*u1),.6),x0=x-W2+2*W2*u0,x1=x-W2+2*W2*u1;GL.quad(GL.white.t,x0,y-a,x1,y-b,x1,y+b*.8,x0,y+a*.8,0,0,1,1,HX(c,al*.8),0)}{const w_=(13+7*(1-op))*s;for(let i=0;i<14;i++){const u0=i/14*2-1,u1=(i+1)/14*2-1,a=w_*Math.sqrt(max(0,1-u0*u0)),b=w_*Math.sqrt(max(0,1-u1*u1)),m=H_*.92,v0=y+u0*m*(u0>0?.9:1),v1=y+u1*m*(u1>0?.9:1);GL.quad(GL.white.t,x-a,v0,x+a,v0,x+b,v1,x-b,v1,0,0,1,1,HX('#160a10',.96),0)}}for(const d of[-1,1])for(let i=0;i<n;i++){const u0=i/n,u1=(i+1)/n,a=lid(u0),b=lid(u1),q=(5+9*sin(PI*(u0+u1)/2))*s,x0=x-W_+2*W_*u0,x1=x-W_+2*W_*u1,k=d<0?1:.8;GL.quad(GL.white.t,x0,y+d*a*k,x1,y+d*b*k,x1,y+d*(b*k+q),x0,y+d*(a*k+q),0,0,1,1,HX('#0e0a14',.95),0)}},
 ze(X,Y,s,T){const x=X+150*s,y=Y-110*s;GL.putr(FXS.glow,x,y,0,7*s,7*s,.60,HX('#e6ec9a'));GL.putr(A.s.g.skySun||FXS.disc,x,y,0,1.25*s,1.25*s,.42,HX('#f4f4c0'))},
 ming(X,Y,s,T){const x=X-170*s,y=Y-150*s;GL.putr(FXS.glow,x,y,0,6*s,6*s,.60,HX('#e6f4f0'));GL.putr(A.s.g.skySun||FXS.disc,x,y,0,1.05*s,1.05*s,.80,HX('#f4f8ee'))},
 home(X,Y,s,T){GL.putr(FXS.glow,X-160*s,Y-110*s,0,6*s,6*s,.7,HX('#fff2cc'));GL.putr(A.s.g.skySun||FXS.disc,X-160*s,Y-110*s,0,1.0*s,1.0*s,.8,HX('#fffbe8'));for(let i=0;i<3;i++){const u=((T*8+i*531)%1700)/1700;GL.put(A.crane[(T*8+i*3|0)%6],X+(-850+1700*u)*s,Y+(-90+i*34+14*sin(T*.7+i))*s,-.42*s,.9,.42*s)}},
 ting(X,Y,s,T){const x=X+180*s,y=Y-150*s;GL.putr(FXS.glow,x,y,0,5*s,5*s,.6,HX('#ffe0b0'));if(A.s.g.moon)GL.putr(A.s.g.moon,x,y,0,s,s,.96)}
};
/* the great eye over Bell Mountain: shut is night, open is day, and the ledges there keep its hours */
const EYE=9.6,eyeOpen=T=>{const u=(T%EYE)/EYE;return u<.42?ss(0,.05,u):u<.50?1-ss(.42,.48,u):u<.94?.0:0+ss(.94,1,u)*.0},eyeDay=T=>(T%EYE)/EYE<.46;
/* grey under-painting: everything here takes colour back only where a beast has fallen */
function drawLand(L,cam,Z,W,H,T,o){const s=A.s,q=s.q,mod=(a,b)=>(a%b+b)%b,x0=cam.x-W/Z/2,x1=cam.x+W/Z/2,y0=cam.y-H/Z/2,y1=cam.y+H/Z/2,ox=W/2-cam.x*Z+o.sx,oy=H/2-cam.y*Z+o.sy;GL.begin();GL.setView(1,0,0);{const u=cam.x*Z*.3/256,v=cam.y*Z*.3/256;GL.quad(A.silk.t,0,0,W,0,W,H,0,H,u,v,u+W/256,v+H/256,GL.WHITE,0);GL.quad(s.sky.t,0,0,W,0,W,H,0,H,0,0,1,1,HX('#ffffff',q.night?.96:.80),0)}
 // how far down one is moves the distance less and less, so the hills never leave the window
 const py=cam.y+120,dy=py>0?300*(1-Math.exp(-py/520)):py*.7,hs=max(1,H/700),hz=H*.60-dy*Z*.22;CEL[q.k](W*.5-cam.x*Z*.02,hz-H*.16,hs,T);
 if(q.k==='ming')farFish(W,H,hz,hs,T,cam);
 for(let j=0;j<3;j++){const par=.05+.05*j,S_=(.30+.10*j)*hs,wd=2500*S_,d=mod(-cam.x*par*Z-j*430,wd);for(let i=-1;i<W/wd+1;i++)GL.put(s.far[j],d+i*wd,hz+H*.09*j-H*.06,S_,q.night?.62+.18*j:.42+.17*j)}
 {const S_=.74*Z*max(1,H/760*.9),wd=1760*S_,d=mod(-cam.x*.42*Z,wd),y=H*.86-dy*Z*.62;for(let i=-1;i<W/wd+1;i++)GL.put(s.mid,d+i*wd,y,S_,.92)}
 GL.setView(Z,ox,oy);const mc=q.mist?HX(q.mist,.62):q.night?HX(q.bk[0]==='#2c2444'?'#6a3a4a':'#8a86b8',.62):undefined;for(let i=Math.floor(x0/330)-2;i<x1/330+2;i++)GL.put(A.mist[mod(i,4)],i*330+h1(i,3)*170+sin(T*.1+i)*30,cam.y+130+240*h1(i,5),1.2+h1(i,6),q.night?.34:.62);
 const layer=(d,p,a)=>{const tint=a===1?GL.WHITE:HX('#ffffff',a),sh=(d.k==='hang'?sin(T*1.1+d.x)*.03:sin(T*.8+d.x)*.010)+(d.q||0),kx=(p.nf?1:d.f)*d.s,X0=d.x+p.x*kx+(d.jx||0),X1=X0+p.w*kx,Y1=d.y+(p.y+p.h)*d.s,Y0=d.y+p.y*d.s*(1+(d.sq||0));if(d.k==='hang'){const e=sh*(p.h*d.s);GL.quad(p.t.t,X0,Y0,X1,Y0,X1+e,Y1,X0+e,Y1,0,0,1,1,tint,0)}else GL.quad(p.t.t,X0-sh*(p.y*d.s),Y0,X1-sh*(p.y*d.s),Y0,X1,Y1,X0,Y1,0,0,1,1,tint,0);if(p.mv)ecDraw(d,p,kx,sh,a)},
 D=(d,arr)=>{const p=arr[d.i%arr.length];if(p.prev)layer(d,p.prev,1-p.blend);layer(d,p,p.blend??1)},see=d=>d.x>x0-300&&d.x<x1+300&&d.y>y0-300&&d.y<y1+700;
 const G={S:L.fd,C:s.C,I:s.I,box:L.fb,...s.o};
 if(o.veil)o.veil(x0,y0,x1,y1);if(L.back.some(b=>b.x1>x0&&b.x0<x1&&b.y1>y0&&b.y0<y1))GL.land(G,1);
 for(const d of L.dec)if(see(d)&&!d.k)D(d,s.out);
 for(const d of L.dec)if(see(d)&&d.k)D(d,d.k==='hang'?s.hang:s.ins);
 if(o.back)o.back();{const p=pl_();if(p&&p.under)p.under(x0,x1,y0,y1)}
 for(const t of L.tf)if(!t.fr&&t.x>x0-40&&t.x<x1+40&&t.y>y0-10&&t.y<y1+50){const a=tuftA(t);if(a>.02)drawTuft(t,T,a)}
 GL.land(G,2);
 for(const l of L.led)if(!l.hid&&l.k!=='p'&&l.x1>x0-60&&l.x0<x1+60&&l.y>y0-60&&l.y<y1+160){const a=l.a??1;if(a>.01)GL.put(ledge(l),(l.x0+l.x1)/2+(l.jx||0),l.y+(l.k==='b'||l.k==='s'||l.k==='p'?0:2)+(l.jy||0),1,a)}
 if(o.decals)o.decals();
 for(let i=Math.floor(x0/520)-1;i<x1/520+1;i++){const x=i*520+h1(i,13)*300-T*9%520,y=colY_(x,cam.y+60);if(y===null||y>y1+300||y<y0)continue;GL.put(A.mist[mod(i+2,4)],x,max(y+300,cam.y+210)+90*h1(i,15),1.5,q.night?.26:.55)}GL.flush()}
/* something very large goes by, a long way out */
function farFish(W,H,hz,s,T,cam){const u=(T*.018)%1,x=W*(1.35-1.7*u)-cam.x*.02,y=hz+34*s+10*s*sin(T*.5),k=1.5*s,c=HX('#1c3a4e',.42);GL.putr(FXS.disc,x,y,.04*sin(T*.4),3.1*k,.62*k,1,c);GL.putr(FXS.disc,x+90*k,y-3*k,.1,1.6*k,.32*k,1,c);const t=x+190*k,w=.35*sin(T*1.1);GL.quad(GL.white.t,t-40*k,y-6*k,t+66*k,y-(44+20*w)*k,t+30*k,y,t+66*k,y+(34-20*w)*k,0,0,1,1,c,0)}
/* what grows on a ledge shakes with it, falls with it and is gone while it is gone */
const tuftA=t=>{const l=t.l;if(!l)return 1;t.x=l.x0+t.ox+(l.jx||0);t.y=l.y+t.oy+(l.jy||0);return l.a??1};
function drawTuft(t,T,a=1,s=t.cut?A.s.stub:A.s.tuft[t.i]){if(s.prev){drawTuft(t,T,a*(1-s.blend),s.prev);a*=s.blend}const k=t.s,w=sin(T*1.9+t.x*.021)*.10+sin(T*4.3+t.x*.05)*.04+t.b,h=-s.y*k,X0=t.x+s.x*k*t.f,X1=X0+s.w*k*t.f,Y0=t.y+s.y*k*(1-min(.5,abs(t.b)*.3)),Y1=t.y+(s.y+s.h)*k,d=w*h;GL.quad(s.t.t,X0+d,Y0,X1+d,Y0,X1,Y1,X0,Y1,0,0,1,1,a<1?HX('#ffffff',a):GL.WHITE,0)}
