'use strict';
/* ---- what stands about answers when it is struck: a bell rings and swings, a drum speaks, stone chips, a bough lets go of its leaves.
   none of it is worth anything in a fight: no harm, no ink, no combo, and a stroke is not over any sooner for having touched it ---- */
/* where each thing may be struck, in the numbers it was painted with in scene.js, picture by picture:
   what it is made of, its middle, half its width, top, bottom. of all that a stroke touches in one picture the first named answers.
   a standing bell is given the air under it as well: a heavy stroke runs along the ground, and a bell one has charged at has to ring */
const ECZ={
 zhu:{o:['bam 0 54 -430 0','bam 6 58 -430 0','bam 0 54 -430 0','bam 6 58 -430 0','stone 8 32 -150 0;bam -70 16 -520 0;bam 84 16 -450 0','stone 62 34 -150 0;bam -70 34 -540 0'],i:['bam -5 62 -190 0','stone 0 32 -140 0','bam -4 82 -86 0','stone 0 66 -58 0;bam 0 66 -230 -58'],h:['vine 0 40 -6 200','vine 0 40 -6 150','vine 0 46 -6 160']},
 qing:{o:['tree 0 26 -190 0;crown 0 130 -430 -190','wood -170 16 -230 0;wood -68 16 -290 0;wood 68 16 -290 0;wood 170 16 -230 0;wood 0 190 -330 -200','lamp 110 32 -150 0;tree -60 24 -170 0;crown -40 120 -370 -170','lamp -120 26 -120 0;stone 0 54 -190 0','lan 72 30 -302 -236;lan 20 22 -296 -248;wood 2 10 -330 0;tree -120 20 -140 0;crown -120 90 -290 -140','wood 20 72 -340 0;tree -150 18 -120 0;crown -150 80 -250 -120'],i:['lamp 0 34 -160 0','stone 0 50 -170 0','wax 4 12 -60 0;stone -70 40 -130 0;stone 80 40 -130 0','lan -46 24 -214 -158;lan 46 24 -214 -158;wood 0 9 -236 0'],h:['lan -34 24 64 118;lan 40 30 106 176','cloth 0 104 -8 190','vine 0 40 -6 190']},
 tian:{o:['tree 0 24 -130 0;crown 0 100 -330 -130','bell 0 56 -204 -10;wood -95 14 -210 0;wood 95 14 -210 0;wood 0 134 -290 -206','tree -50 20 -100 0;tree 60 22 -130 0;crown 10 150 -340 -110','wood 2 11 -400 0;cloth -120 90 -310 -60;cloth 120 90 -310 -60','ice -60 80 -190 0;ice 60 64 -250 0','drum 4 46 -124 -8;wood -75 14 -150 0;wood 75 14 -150 0;wood 0 106 -170 -146;tree -150 18 -90 0;crown -150 74 -230 -90'],i:['bell 0 40 -160 -10;wood -65 13 -170 0;wood 65 13 -170 0;wood 0 96 -188 -160','ice 0 90 -150 0','drum 2 36 -100 -8;wood -60 13 -124 0;wood 60 13 -124 0;wood 0 90 -142 -118','stone 0 42 -170 0'],h:['ice 0 114 -6 90','ice 0 90 -6 130','bell 0 32 54 142;ice 0 90 -6 48']},
 feng:{o:['tree 0 26 -190 0;crown 0 140 -420 -190','cloth 160 44 -290 -100;wood 120 9 -310 0;tree -30 24 -160 0;crown -30 120 -350 -160','tree 0 26 -180 0;crown 0 130 -390 -180','iron 130 62 -190 0;wood -40 62 -116 0;wood 50 120 -80 -16','cloth 12 54 -326 -110;wood -40 9 -350 0;iron 70 50 -170 0;tree -170 18 -110 0;crown -170 80 -250 -110','wood 0 152 -140 0;tree 150 18 -140 0;crown 150 90 -300 -140'],i:['iron 0 62 -190 0','iron 80 34 -130 0;wood 0 56 -112 0','cloth 14 36 -240 -88;wood -20 9 -260 0','drum -4 46 -114 0;wood 0 50 -40 0'],h:['chain -43 16 -8 200;chain 32 20 -8 152','cloth 0 100 -8 160','vine 0 46 -6 160']},
 chang:{o:['stone 0 90 -340 0','stone 0 48 -240 0;stone 120 60 -64 0','dead 0 28 -200 0;crown 0 120 -350 -200','chain 152 14 -336 -112;stone 152 34 -112 -80;stone -60 110 -150 0;wood 78 14 -330 0','stone 24 102 -80 0;stone -20 34 -180 -80;stone -150 46 -60 0','stone -90 28 -322 0;stone 90 28 -322 0;chain 0 66 -250 -150'],i:['stone 0 44 -190 0','stone 0 96 -120 0','stone 0 52 -180 0','iron 30 66 -236 -90;wood 4 16 -190 0;stone 20 56 -30 0'],h:['chain -50 15 -8 210;chain 46 32 -8 196','stone 0 100 -8 110','chain 0 28 -8 206']},
 huang:{o:['bone 0 180 -270 0','dead 0 28 -190 0;crown 0 130 -360 -190','bone 10 110 -146 0;bone 150 74 -110 0','stone -120 22 -284 0;stone -40 20 -190 0;stone 70 20 -300 0','bone -110 48 -64 0;dead 40 26 -170 0;crown 70 110 -300 -170','cloth 156 40 -208 -80;wood 120 9 -224 0;wood -70 56 -96 0;wood 60 50 -94 0'],i:['bone 10 86 -116 0','bone 0 114 -190 0','clay 0 84 -72 0','stone 0 38 -180 0'],h:['vine 0 46 -6 170','bone 0 96 40 190','stone 0 100 -8 80']},
 zhong:{o:['wax 0 38 -370 0;wax -70 28 -240 0;wax 74 24 -180 0;wax -124 18 -110 0','stone 0 72 -430 0','ding 0 102 -230 -70;ding 0 56 -70 0','wax -40 24 -150 0;stone 60 76 -150 0','cand -76 50 -350 -100;cand 76 50 -350 -100;iron 2 14 -340 0','wax 70 32 -220 0;stone -60 54 -300 0'],i:['wax -46 20 -130 0;wax 0 28 -220 0;wax 50 18 -100 0','stone 0 90 -110 0','cand -66 16 -190 -130;cand 66 16 -190 -130;iron 0 12 -220 0','stone 0 52 -250 0'],h:['stone 0 110 -8 140','cand 0 48 84 154;chain 0 14 -8 110','stone 0 86 -8 170']},
 ze:{o:['tree 0 44 -200 0;crown 0 130 -430 -200','lotus 10 116 -350 0','shroom -70 66 -170 0;shroom 74 84 -240 0;shroom 140 36 -90 0','tree 0 28 -190 0;crown 0 130 -380 -190','wood 0 26 -340 0;wood 0 82 -340 -60','shroom 120 50 -130 0;tree -60 36 -150 0;crown -60 100 -320 -150'],i:['shroom -60 56 -130 0;shroom 40 66 -180 0','lotus 0 90 -230 0','shroom 0 112 -90 0','stone 0 40 -180 0'],h:['vine 0 48 -6 190','vine 0 42 -6 220','vine 0 98 -6 190']},
 ming:{o:['ice 0 124 -290 0','wood 10 26 -440 0;cloth -8 170 -440 -150','bone 0 160 -260 0','anchor 0 100 -170 0;anchor 0 54 -310 -170;ice -120 50 -110 0','ice -80 90 -210 0;ice 80 64 -150 0','wood 0 186 -130 0'],i:['ice 0 84 -180 0','ice -60 54 -120 0;ice 60 72 -160 0','bone 0 114 -180 0','wood 0 96 -100 0'],h:['ice 0 116 -8 120','ice 0 92 -8 170','chain -20 16 -8 160;ice 20 84 -8 64']},
 home:{o:['tree 0 26 -180 0;crown 0 130 -420 -180','bam 6 66 -500 0','tree 0 24 -130 0;crown 0 100 -330 -130','tree 0 26 -170 0;crown 0 120 -360 -170','lamp 0 32 -150 0;bam -90 14 -380 0','wood 0 152 -80 0;tree 60 20 -140 0;crown 60 90 -280 -140'],i:['lamp 0 30 -140 0'],h:['vine 0 40 -6 180']},
 ting:{o:['tree 0 24 -130 0;crown 0 100 -330 -130','tree -50 20 -110 0;tree 60 22 -140 0;crown 10 150 -340 -110','lamp 0 34 -160 0','lan 64 28 -272 -210;wood 2 10 -300 0','tree 0 22 -120 0;crown 0 90 -280 -120','lamp -50 28 -130 0;tree 80 20 -120 0;crown 80 90 -300 -120'],i:['lamp 0 30 -140 0'],h:['vine 0 40 -6 180']}
};
/* what hangs loose is painted apart from what holds it, so that it can swing. x,y is where a bell is hung, the middle of a drum, the middle of a lantern */
const ECM={tian:{o:{1:[['bell',0,-196,104]],5:[['drum',6,-66,56]]},i:{0:[['bell',0,-154,72]],2:[['drum',4,-54,44]]},h:{2:[['bell',0,66,58,70]]}},feng:{i:{3:[['drum',0,-56,56]]}},
 qing:{o:{4:[['lan',72,-268,26],['lan',20,-272,18]]},i:{3:[['lan',-46,-184,20],['lan',46,-184,20]]},h:{0:[['lan',-34,90,20,62],['lan',40,140,26,104]]}},ting:{o:{3:[['lan',64,-240,24]]}}};
/* Parse local boxes once per sprite. A mirror changes the centre, never the half-width. */
function ecLocal(z){
 let m=0;
 return z.split(';').filter(Boolean).map(s=>{const[k,x,w,t,b]=s.split(' ');return{k,x:+x,w:+w,t:+t,b:+b,m:/^(bell|drum|lan)$/.test(k)?m++:-1}})
}
const ecGroup={o:'out',i:'ins',h:'hang'};
/* One upload per step, including each of the tassels. The loading screen can run straight through. */
function* ecBake(s,g,i,o,kd,hz){
 const M=o.pm||ECM[s.k]?.[g]?.[i];if(!M?.length)return;
 const [a,b,c]=g==='o'?[-520,.10,.28]:g==='i'?[-300,.02,.16]:[0,0,0];
 o.mv=[];
 for(const[k,x,y,w,l=14]of M){let py=y,p;
  if(k==='bell'){const u=g==='h'?l:0;py=y-u;p=[-w*.62,-w*.3-(u?8:0),w*.62,u+w*1.4,q=>{if(u)edge(q,[[0,-6],[0,u-w*.16]],3,'#4a3022',1);bell(q,0,u,w)}]}
  else if(k==='drum'&&l==='gu'){p=[-w*1.45,-w*1.28,w*1.45,w*1.28,q=>{q.scale(w/60,w/60);q.translate(0,114);pix(q,'gu')}]}
  else if(k==='drum')p=[-w*1.05,-w*1.12,w*1.05,w*1.12,q=>drum(q,0,0,w)];
  else{const u=w*1.3+l;py=y-u;p=[-w*3.5,u-w*3.5,w*3.5,u+w*3.5,q=>lantern(q,0,u,w,{str:l})]}
  const h=b?{haze:[a-py,20-py,b*hz,c*hz]}:{};
  const t=s.k==='guan'&&k==='drum'?ymDrumSpr(w,!!o.pm):spr(p[0],p[1],p[2],p[3],kd,p[4],h);
  const m={k,x,y:py,w,l:k==='bell'?(g==='h'?l:0)+w*.7:k==='lan'?w*1.3+l:0,t,ts:l==='gu'?[]:0};o.mv.push(m);yield 1;
  if(m.ts)for(const d of[-1,1]){
   m.ts.push(spr(d<0?-w*.9:-w*.2,-w*.3,d<0?w*.2:w*.9,w*.9,kd,q=>{q.scale(w/60,w/60);q.translate(-d*80,110.25);q.beginPath();q.rect(d<0?-130:0,-220,130,230);q.clip();pix(q,'gutas')},h));yield 1
  }
 }
}
function ecPaint(s,kd,hz){
 for(const g in ecGroup){const a=s[ecGroup[g]];for(let i=0;i<a.length;i++)for(const _ of ecBake(s,g,i,a[i],kd,hz)){}}
}
/* Keep the old stand complete until the new drum and both tassels are ready. */
function ecPrep(s,g,i){
 const p=s[ecGroup[g]][i],M=PIXS[pixPlace(s.k)][g+i][2]?.mv;
 if(!M?.length)return true;
 if(!p.prep){
  const prev=ECM[s.k]?.[g]?.[i];
  if(s.k!=='guan'&&p.mv&&prev&&M.length===prev.length&&M.every((m,j)=>m.length===prev[j].length&&m.every((v,n)=>v===prev[j][n])))return true;
  p.prep={pm:M};p.prep.work=ecBake(s,g,i,p.prep,min(1.2,A.k),s.q.night?0:1)
 }
 return p.prep.work.next().done
}
function ecPaintOne(s,g,i,p){
 const a=s[ecGroup[g]],old=a[i];
 if(old.prep){p.mv=old.prep.mv;delete old.prep}
 else if(p.pm?.length){p.mv=old.mv;old.lent=true}
 // Keep the swing, but use the new local boxes, mirror and mushroom lights.
 for(const d of L.dec)if((d.k==='hang'?'h':d.k?'i':'o')===g&&d.i%a.length===i){
  if(d.eA===s)d.ez=ecZones(d,p);
  if(d.zg)d.zg=undefined
 }
}
const ecParts=p=>!p||p.lent?[]:[...(p.mv||[]),...(p.prep?.mv||[])].flatMap(m=>[m.t,...(m.ts||[])]);
const ecDrop=s=>[...(s.out||[]),...(s.ins||[]),...(s.hang||[])].flatMap(ecParts);
/* drawn right after the thing that holds it; sh is how far that leans just now */
function ecDraw(d,p,kx,sh,alpha=1){const e=d.ec;p.mv.forEach((m,i)=>{const q=e&&e.m[i],lean=d.k==='hang'?sh*(m.y-p.y)*d.s:-sh*p.y*d.s*(p.y+p.h-m.y)/p.h,x=d.x+m.x*kx+lean+(d.jx||0),y=d.y+m.y*d.s;
 if(m.k==='drum'){const a=q?q.a:0,cx=x+a*9*(q?q.f:1)*d.s,sx=kx*(1-.16*a),sy=d.s*(1+.09*a);GL.putr(m.t,cx,y,0,sx,sy,alpha);if(m.ts)m.ts.forEach((t,j)=>GL.putr(t,cx+(j?1:-1)*m.w*4/3*sx,y+m.w*.0625*sy,.05*sin(T*1.3+d.x+j*2)+(q?q.a*q.f*.55+q.v*.006:0),kx,d.s,alpha))}
 else GL.putr(m.t,x,y,-((q?q.a:0)+(m.k==='lan'?.035*sin(T*1.2+d.x+i*2):.005*sin(T*.9+d.x))),kx,d.s,alpha)})}
/* ================= finding what was touched ================= */
const EC_LOUD=/^(bell|drum|ding|anchor)$/,EC_SOFT=/^(tree|dead|crown|bam|vine|lotus|cloth|chain)$/;
function ecZones(d,fresh){const S=A.s&&A.s.k===L.sc&&A.s[d.k==='hang'?'hang':d.k?'ins':'out'];if(!S||!S.length)return[];const p=fresh||S[d.i%S.length],f=(p.nf?1:d.f)*d.s;
 if(!p.local)p.local=ecLocal(p.pz||ECZ[L.sc]?.[d.k==='hang'?'h':d.k?'i':'o']?.[d.i%S.length]||'');
 return p.local.map(({k,x,w,t,b,m})=>{const X=d.x+x*f,W_=w*d.s;return{k,x0:X-W_,x1:X+W_,y0:d.y+t*d.s,y1:d.y+b*d.s,m,p}})}
/* Centre, half-width and vertical limits from the feet of the painted gate. */
const ECPOST={
 old:[[-160,8,-190,0],[-64,8,-234,0],[64,8,-234,0],[160,8,-190,0]],
 tian:[[-126,14,-196,0],[126,14,-196,0]],
 yuan:[[-102,14,-196,0],[89,15,-196,0]],
 ze:[[-119,11,-196,0],[119,11,-196,0]],
 zhang:[[-124,13,-198,0],[122,13,-198,0]],
 xuan:[[-103,10,-202,-47],[103,10,-202,-47]]
};
/* the pedlar's stall and the two gates stand in front of the rest: they answer for themselves, and what is wholly behind a curtain does not.
   the last number of a part says whether one can see through it */
function ecFront(){
 const posts=A?.s?.g?.gate?.pic&&ECPOST[pixPlace(L.sc)]||ECPOST.old;
 const o=[],gate=(g,x,y,k,pan)=>o.push({o:g,z:[...(pan?[['cloth',x-53,x+53,y-170,y-10,1]]:[]),...posts.map(([u,w,t,b])=>['wood',x+(u-w)*k,x+(u+w)*k,y+t*k,y+b*k,0])]}),g=L.gate0,e=L.exit,s=L.shop;
 if(g&&run&&run.at==='map')gate(g,g.x,sit(L,g.x,g.y),.92);if(e&&forkOn())for(const r of L.roads)o.push({o:r,z:[...[-128,128].map(d=>['wood',r.x+d-8,r.x+d+8,r.y-292,r.y,0]),...(r.pic?[['cloth',r.x-100,r.x+100,r.y-286,r.y-12,1]]:[])]});else if(e&&e.to&&!e.pic)gate(e,e.x,e.y,1,1);if(s)o.push({o:s,z:s.inn?[['wood',s.x-375,s.x+321,s.y-206,s.y,1]]:[['cloth',s.x-216,s.x+216,s.y-236,s.y-66,1],['wood',s.x-206,s.x+206,s.y-66,s.y,1]]});return o}
/* one stroke wakes each thing once; a stroke of many blows, once a blow. o.by: whatever did it, when it was not the brush in his hand */
function echoHit(ax,ay,bx,by,w=1,o={}){if(!L||!P)return 0;const a=o.by||P.act||P,sub=o.by?0:P.act&&a.sub!==undefined?(a.sub+2)*4+a.w:T;if(a.ecS!==sub||!a.ecH){a.ecS=sub;a.ecH=new Map()}const X0=min(ax,bx),X1=max(ax,bx),Y0=min(ay,by),Y1=max(ay,by),f=o.f||P.f,H_=a.ecH;let n=0;
 // in a fight the blows come first: the scenery is quieter, and never holds his hand or moves the picture. a stroke reaches the scenery before it reaches
 // the man in front of it, so ask who is near, not who has been hit
 const near=foes.some(e=>!e.dead&&!e.hid&&abs(e.x-P.x)<300&&abs(e.y-P.y)<260),v=(o.v??1)*(near&&!o.by?.55:1),busy=!!o.by||near;
 // A drawn slash has its own bell strikes. Ordinary scenery keeps the swing's effects and random sequence.
 const fr=ecFront(),hid=q=>{const x0=max(X0,q.x0),x1=min(X1,q.x1),y0=max(Y0,q.y0),y1=min(Y1,q.y1);return fr.some(F=>F.z.some(z=>z[5]&&x0>=z[1]&&x1<=z[2]&&y0>=z[3]&&y1<=z[4]))};
 for(const d of L.dec){if(d.x<X0-330||d.x>X1+330||d.y<Y0-10&&d.k!=='hang'||d.y<Y0-300||d.y>Y1+700)continue;const z=d.ez&&d.eA===A.s?d.ez:(d.eA=A.s,d.ez=ecZones(d)),hits=o.bells&&z.some(q=>q.k==='bell')?o.bells:H_,l=min(hits.get(d)??z.length,z.length);for(let i=0;i<l;i++){const q=z[i];if(X1<q.x0||X0>q.x1||Y1<q.y0||Y0>q.y1||fr.length&&hid(q))continue;hits.set(d,i);n++;ecRing(d,q,w,cl((X0+X1)/2,q.x0,q.x1),cl((Y0+Y1)/2,q.y0,q.y1),f,v,busy);break}}
 for(const g of L.gm){if(g.k==='spring'){if(H_.has(g)||X1<g.x-44||X0>g.x+44||Y1<g.y-44||Y0>g.y)continue;H_.set(g,0);n++;g.s=max(g.s||0,.5);const x=cl((X0+X1)/2,g.x-40,g.x+40);if(g.v==='drum')ecDrum(g.x,g.y-24,40,w,f,v);else if(g.v==='shroom')ecBit('shroom',x,g.y-24,w,f,v);else{ecSnd('cloth',.4*v,.8,x);ecSnd('wood',.4*v,1.1,x)}}
  else if(g.k==='vine'){if(H_.has(g)||X1<g.x-15||X0>g.x+15||Y1<g.y0||Y0>g.y1)continue;H_.set(g,0);n++;g.sw=cl((g.sw||0)+f*.35*w,-1.2,1.2);ecBit(/feng|chang|zhong|ming|qing/.test(L.sc)?'chain':'vine',g.x,cl((Y0+Y1)/2,g.y0,g.y1),w,f,v)}}
 for(const F of fr)for(const[k,x0,x1,y0,y1]of F.z){if(H_.has(F.o)||X1<x0||X0>x1||Y1<y0||Y0>y1)continue;H_.set(F.o,0);n++;ecBit(k,cl((X0+X1)/2,x0,x1),cl((Y0+Y1)/2,y0,y1),w,f,v)}
 for(const g of L.wp){if(H_.has(g)||X1<g.x-26||X0>g.x+26||Y1<g.y-100||Y0>g.y)continue;H_.set(g,0);n++;ecBit('stone',cl((X0+X1)/2,g.x-24,g.x+24),cl((Y0+Y1)/2,g.y-96,g.y-8),w,f,v)}
 return n}
/* ================= how it answers ================= */
/* the same dull thing struck over and over gets quieter; a bell and a drum never do */
const EC_T={};
function ecSnd(n,v,r,x,rm=.1){const q=EC_T[n]||(EC_T[n]={t:-9,n:0});q.n=max(0,q.n-(T<q.t?9:(T-q.t)*2.2));if(T>=q.t&&T-q.t<.04)return;q.t=T;SND.play(n,v/(1+.28*q.n),r*rnd(.94,1.07),pan(x),rm);q.n=min(5,q.n+1)}
const ecOf=d=>{if(!d.ec){d.ec={q:0,v:0,j:0,s:0,sv:0,m:[]};(L.ecs||(L.ecs=[])).push(d)}return d.ec};
const ecSwing=(d,m,v,f)=>{const e=ecOf(d);const q=e.m[m]||(e.m[m]={a:0,v:0,f:1});q.v+=v;q.f=f;return q};
function ecRing(d,q,w,x,y,f,v,busy){const k=q.k,e=ecOf(d),hvy=w>1,mv=q.m>=0&&q.p.mv&&q.p.mv[q.m];
 if(k==='bell'){if(d.du&&L.sc==='du')duHit(q.x0,q.y0,q.x1,q.y1);const W_=(mv?mv.w:80)*d.s;ecSwing(d,q.m,f*(hvy?1.35:.8),f);{const Y=mv?d.y+(mv.y+(mv.l||mv.w*.6))*d.s:(q.y0+q.y1)/2;ecBell((q.x0+q.x1)/2,Y,x,min(y,Y+W_*.5),cl(Math.pow(98/W_,.8),.82,2.1),hvy,v,d)};e.j=max(e.j,hvy?1.6:.8)}
 else if(k==='drum'){const R_=(mv?mv.w:50)*d.s;ecSwing(d,q.m,hvy?34:22,f);ecDrum((q.x0+q.x1)/2,(q.y0+q.y1)/2,R_,w,f,v,d);e.j=max(e.j,hvy?2:1)}
 else if(k==='lan'){ecSwing(d,q.m,f*(hvy?5:3),f);ecBit(k,x,y,w,f,v)}
 else{if(k==='shroom')e.sv-=hvy?9:6;else if(EC_SOFT.test(k)||d.k==='hang'&&k!=='ice'&&k!=='stone')e.v+=f*(hvy?1.7:1)*({tree:.30,dead:.22,crown:.42,bam:.62,vine:.9,lotus:.75,cloth:.5,chain:.8,bone:.6,cand:.6}[k]||.2);else e.j=max(e.j,(hvy?2.6:1.5)*({clay:1.5,bone:1.2,wood:1,iron:1.1}[k]||.75));
  if(k==='ding'||k==='anchor')ecBell((q.x0+q.x1)/2,(q.y0+q.y1)/2,x,y,k==='ding'?1.32:.9,hvy,v,d,k);
  ecBit(k,x,y,w,f,v);if(/^(tree|crown|bam|dead)$/.test(k)){const s=d.s,h=k==='bam'?(d.k?130:rnd(150,330)):d.k?150:260;ecFall(d.x,min(d.y-h*s,y-20),100*s,(hvy?7:3)+(k==='crown'?3:0),k)}if(k==='lamp'){const X=(q.x0+q.x1)/2,Y=lp(q.y0,q.y1,.32);ecFlame(X,Y,hvy?7:4,L.sc==='qing'?1:0,f)}}
 if(!busy){const loud=EC_LOUD.test(k),hard=loud||!EC_SOFT.test(k)&&k!=='shroom'&&k!=='lan';if(loud){P.hs=max(P.hs,hvy?.055:.03);shove(f,0,hvy?1:0)}else if(hard)shove(f*.5,0,0);if(hard)rumble(loud?hvy?'hit2':'hit1':'hit0')}}
/* the note goes out in rings, and what is light enough moves when they pass */
function ecBell(X,Y,x,y,r,hvy,v,d,k='bell'){SND.play('bell',(hvy?1:.74)*v*(k==='anchor'?.34:1),r,pan(X),.4);SND.play('clash',(k==='anchor'?.42:.13)*v,k==='anchor'?.8:1.5,pan(X));SND.play('wood',.4*v,.62,pan(X));SND.duck(hvy?.75:.5);const R_=(hvy?250:180)/Math.sqrt(max(.8,r)),c=HX('#ffe7ae');
 FX.add({s:'star',x,y,k0:.35,k1:hvy?1.05:.75,l:.13,c:C_WHITE,hold:.4,z:2});FX.lit(x,y,170,1,.25,HX('#ffd98a'));for(let i=0;i<(hvy?9:5);i++){const a=rnd(0,TAU);FX.add({s:'line',x,y,vx:cos(a)*rnd(120,460),vy:sin(a)*rnd(120,460)-60,g:900,dr:2,k0:rnd(.12,.26),k1:.04,ky:2,l:rnd(.2,.4),c:HX(any(['#fff2c8','#ffd06a','#ffb04a'])),vel:1,ad:0x80000000,z:2})}
 for(let i=0;i<(hvy?3:2);i++)later(i*.17,()=>{FX.ring(X,Y,R_*(1+.28*i),15-4*i,.62);FX.add({s:'ring',x:X,y:Y,r:rnd(0,6),k0:.35,k1:R_*(1+.28*i)/68,ky:.94,l:.62,a:.62-.15*i,c,hold:.05,z:0,e:u=>1-(1-u)*(1-u)})});ecAir(X,Y,hvy?460:320,hvy?1:.6);ecWake(d,X,Y,k==='bell'?230:190)}
function ecDrum(X,Y,R_,w,f,v,d){const hvy=w>1,r=cl(Math.pow(52/R_,.55),.85,1.5);SND.play(hvy?'drum':'tap',(hvy?1:.85)*v,r,pan(X),hvy?.3:.18);SND.duck(hvy?.6:.4);const x=X-R_*.3*f;FX.ring(X,Y,hvy?210:140,hvy?20:12,hvy?.42:.3);FX.add({s:'ring',x:X,y:Y,r:rnd(0,6),k0:R_/90,k1:(hvy?165:110)/68,l:.3,a:.75,c:HX('#ffe9c4'),hold:.1,z:0});FX.lit(x,Y,130,.7,.16,HX('#ffd9a0'));
 // whatever was lying on the skin jumps
 for(let i=0;i<(hvy?13:7);i++){const a=-PI/2+rnd(-1.25,1.25);FX.add({s:i%3?'dot':'puff'+i%3,x:X+rnd(-.5,.5)*R_,y:Y-R_*rnd(.2,.95),vx:cos(a)*rnd(50,260),vy:sin(a)*rnd(90,hvy?380:250),g:520,dr:1.6,l:rnd(.4,.9),k0:i%3?rnd(.06,.16):.14,k1:i%3?.03:rnd(.3,.5),a:i%3?.95:.6,c:i%2?C_DUST:HX('#fff8e6'),z:1})}ecAir(X,Y,hvy?320:210,hvy?.8:.45);if(d)ecWake(d,X,Y,170)}
/* the first time a bell or a drum is sounded a little colour comes back around it. small: a won fight is what brings back a whole stretch */
const ecWake=(d,x,y,r)=>{if(d.woke||!run||run.at!=='map')return;d.woke=1;bloom(x,y,r,.9)};
function ecAir(x,y,r,k){for(const t of L.tf){const dx=t.x-x,D_=Math.hypot(dx,(t.y-y)*.6);if(D_<r)t.v+=sgn(dx)*6*k*(1-D_/r)}
 for(const d of L.dec){if(abs(d.x-x)>r||abs(d.y-y)>r+200)continue;const z=d.eA===A.s&&d.ez?d.ez:(d.eA=A.s,d.ez=ecZones(d)),q=z[0];if(!q)continue;const X=(q.x0+q.x1)/2,Y=(q.y0+q.y1)/2,D_=Math.hypot(X-x,(Y-y)*.6);if(D_>r||D_<20)continue;const u=k*(1-D_/r),s=sgn(X-x);if(q.k==='lan')for(const p of z)if(p.k==='lan')ecSwing(d,p.m,s*2.4*u,s);if(EC_SOFT.test(q.k)){ecOf(d).v+=s*u*.12;if(q.k==='tree'&&Math.random()<u)ecFall(d.x,d.y-(d.k?150:250)*d.s,90*d.s,1,q.k)}else if(q.k==='ice'&&d.k==='hang'&&Math.random()<u)FX.add({s:'shard',x:rnd(q.x0,q.x1),y:q.y0+20,vy:20,g:900,l:.8,k0:rnd(.12,.26),k1:.08,r:PI/2,c:HX('#dff2f8'),z:1})}}
const ecSnow=()=>L.sc==='tian';
function ecFall(x,y,w,n,k){if(k==='dead'||L.sc==='chang'||L.sc==='huang'){for(let i=0;i<n;i++)FX.add({s:'line',x:x+rnd(-w,w),y:y+rnd(-30,50),vx:rnd(-40,40),vy:rnd(0,60),g:620,l:rnd(.6,1),k0:rnd(.10,.22),k1:.08,ky:2.4,r:rnd(0,3),vr:rnd(-7,7),c:HX('#4a3630'),z:1});return}
 if(ecSnow()){for(let i=0;i<n*2;i++)FX.add({s:i%2?'dot':'puff'+i%3,x:x+rnd(-w,w),y:y+rnd(-40,60),vx:rnd(-20,20),vy:rnd(10,90),g:i%2?260:120,dr:.6,l:rnd(.7,1.4),k0:i%2?rnd(.08,.2):.16,k1:i%2?.05:rnd(.35,.6),a:.95,c:C_WHITE,z:1});return}
 for(let i=0;i<n;i++)FX.leaf(x+rnd(-w,w)*.8,y+rnd(-40,60),L.b,1)}
const ecFlame=(x,y,n,blue,f=0)=>{const C=blue?['#8fc4ff','#dff0ff','#5f9cff']:['#ff7a2a','#ffc04a','#ffe9a8'];FX.add({s:'glow',x,y,k0:.8,k1:2,l:.3,a:.9,c:HX(C[0]),ad:0xc0000000,z:1});FX.lit(x,y,190,.9,.35,HX(C[0]));for(let i=0;i<n;i++)FX.add({s:i%2?'dot':'flame'+(rnd(0,2)|0),x:x+rnd(-8,8),y:y+rnd(-8,6),vx:rnd(-60,60)+f*rnd(10,120),vy:-rnd(50,230),dr:1.2,k0:i%2?rnd(.05,.12):rnd(.16,.3),k1:.02,l:rnd(.35,.9),c:HX(any(C)),ad:0x90000000,r:rnd(-.4,.4),z:1})};
const ecChips=(x,y,f,n,s,C,o={})=>{for(let i=0;i<n;i++)FX.add({s,x:x+rnd(-6,6),y:y+rnd(-10,10),vx:-f*rnd(-60,240),vy:-rnd(40,320),g:1200,l:rnd(.45,.85),k0:rnd(.10,.28),k1:.06,r:rnd(0,6),vr:rnd(-12,12),bounce:.3,c:HX(any(C)),z:1,...o})};
const ecSpark=(x,y,f,n)=>{for(let i=0;i<n;i++)FX.add({s:'line',x,y,vx:-f*rnd(40,460),vy:rnd(-360,120),g:900,dr:2,k0:rnd(.10,.22),k1:.04,ky:2,l:rnd(.14,.3),c:HX(any(['#fff2c8','#ffc55a','#ff8a3a'])),vel:1,ad:0x80000000,z:2})};
function ecBit(k,x,y,w,f,v){const n=w>1?2:1,g=n>1?1.25:1,S=(a,b,c,r)=>ecSnd(a,b*g*v,c,x,r),star=s=>FX.add({s:'star',x,y,r:rnd(0,3),k0:.2*s,k1:.5*s*g,l:.1,c:C_WHITE,hold:.4,z:2});
 switch(k){
 case'stone':case'lamp':S('crack',.30,.72);S('stamp',.18,1.5);star(1);ecSpark(x,y,f,2+n);ecChips(x,y,f,3*n,'stone',[...A.s.q.rk.slice(0,3),'#8a8078']);FX.dust(x,y,-f,n,.7);break;
 case'wood':S('wood',.55,.8,.15);S('th',.2,.7);star(.8);ecChips(x,y,f,3*n,'shard',['#c99a62','#8a5a34',A.s.q.wood[1]]);break;
 case'bam':S('wood',.5,1.38,.2);S('cloth',.22,1.5);ecChips(x,y,f,2*n,'shard',['#8fae6a','#5f8a4a','#d8dca0'],{k0:.14});break;
 case'tree':case'dead':S('wood',.44,.6);S('cloth',.26,1.4);ecChips(x,y,f,2*n,'shard',['#4a342a','#7a5a42']);break;
 case'crown':S('cloth',.4,1.45);break;
 case'ice':S('ice',.26,1.3,.25);SND.play('bell',.10*v,rnd(3.2,3.9),pan(x),.3);star(1.1);ecChips(x,y,f,4*n,'shard',['#ffffff','#cfe9f2','#8fc4d8']);break;
 case'bone':S('wood',.5,1.75,.2);S('crack',.12,1.5);star(.7);ecChips(x,y,f,3*n,'shard',['#f3e9cc','#d8c8a0','#a08c68'],{k0:.16});FX.dust(x,y,-f,n,.7);break;
 case'clay':S('wood',.42,1.5,.2);SND.play('gong',.16*v,rnd(2.3,2.6),pan(x),.2);star(.7);ecChips(x,y,f,2*n,'stone',['#d8a86a','#9a6a3c']);break;
 case'iron':S('clash',.34,.85,.25);star(1.1);ecSpark(x,y,f,5*n);break;
 case'chain':S('clash',.16,.7,.2);for(let i=0;i<2+n;i++)later(.03+i*.075,()=>ecSnd('coin',.42*v*(1-i*.2),.62,x,.2));ecSpark(x,y,f,2*n);break;
 case'anchor':case'ding':ecSpark(x,y,f,4*n);if(k==='ding')ecFlame(x,y-60,8*n,0,f);break;
 case'cloth':S('cloth',.6,.82);S('paper',.18,.8);break;
 case'vine':case'lotus':S('cloth',.34,1.3);ecFall(x,y,14,1+n,k);break;
 case'wax':S('stamp',.16,1.3);S('fire',.22,1.5);ecChips(x,y,f,2*n,'dot',['#c8402c','#e8a06a'],{k0:.09});ecFlame(x,y-10,4*n,0,f);break;
 case'cand':S('clash',.2,1.1,.2);S('fire',.2,1.5);ecSpark(x,y,f,2*n);ecFlame(x,y,5*n,0,f);break;
 case'lan':S('paper',.42,.8);S('wood',.18,1.6);ecFlame(x,y,3+3*n,0,f);break;
 case'shroom':{S('splat',.24,1.5);S('cloth',.3,.7);const C=['#e0a0ff','#c9f07a','#f4e6a0'];for(let i=0;i<9*n;i++)FX.add({s:i%4?'dot':'puff'+i%3,x:x+rnd(-26,26),y:y-rnd(0,26),vx:rnd(-90,90),vy:-rnd(20,150),dr:1.8,l:rnd(.8,1.8),k0:i%4?rnd(.05,.13):.14,k1:i%4?.02:.5,a:i%4?.95:.45,c:HX(any(C)),ad:0x70000000,z:1})}}}
/* ================= settling down again ================= */
/* what he throws wakes things too, and so does whoever is thrown at them */
function echoStep(h){if(!L||!P)return;
 for(const s of shots)if(s.own&&s.t>=0&&s.t<90&&s.k!=='ring8'&&s.k!=='crn'){const r=min(60,(s.r||24)*.7);echoHit(s.x-r,s.y-r,s.x+r,s.y+r,(s.hv||0)>1?2:1,{by:s,f:sgn(s.vx||P.f),v:.7})}
 for(const e of foes){const v=abs(e.kx||0);if(e.dead||e.hid||e.B.boss)continue;if(v<300){if(e.ecH&&v<60)e.ecH=null;continue}echoHit(e.x-12,e.y-e.cy-16,e.x+12,e.y-e.cy+16,v>420?2:1,{by:e,f:sgn(e.kx),v:.8})}
 if(L.ecs&&L.ecs.length)L.ecs=L.ecs.filter(d=>{const e=d.ec,hg=d.k==='hang';let on=0;
  {const k=hg?30:70,c=hg?1.3:2.8;e.v+=(-e.q*k-e.v*c)*h;e.q=cl(e.q+e.v*h,-.22,.22);d.q=e.q;if(abs(e.q)+abs(e.v)*.1>.0008)on=1}
  e.j*=Math.exp(-9*h);d.jx=e.j*sin(T*88+d.x);if(e.j>.05)on=1;
  e.sv+=(-e.s*320-e.sv*9)*h;e.s=cl(e.s+e.sv*h,-.4,.4);d.sq=e.s;if(abs(e.s)+abs(e.sv)*.05>.004)on=1;
  const p=e.m.length&&d.ez&&d.ez[0]&&d.ez[0].p;e.m.forEach((q,i)=>{const m=p&&p.mv&&p.mv[i];if(!m)return;if(m.k==='drum'){q.v+=(-q.a*1700-q.v*17)*h;q.a=cl(q.a+q.v*h,-1,1);if(abs(q.a)+abs(q.v)*.02>.01)on=1}else{const l=max(20,m.l*d.s),k=m.k==='bell'?1500/l:1700/l,c=m.k==='bell'?.75:1.15,mx=m.k==='bell'?.27:.8;q.v+=(-sin(q.a)*k-q.v*c)*h;q.a+=q.v*h;if(abs(q.a)>mx){q.a=cl(q.a,-mx,mx);q.v*=-.3}if(abs(q.a)+abs(q.v)*.2>.003)on=1}});
  if(!on){d.q=0;d.jx=0;d.sq=0;d.ec=null}return on})}
