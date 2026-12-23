'use strict';
/* ---- a run is three painted regions; the first two are dealt from a deck of rooms, so no two climbs match.
   heights in rooms are given upward, world y points down ---- */
const COL=8;
const BIOME=[{n:'竹海',sub:'第一幕',pg:[1,3,1,3],foes:['wolf','spear','wolf','spear','blade'],late:['ci'],mul:1},{n:'枫崖',sub:'第二幕',pg:[2,0,3,2],foes:['spear','blade','bow','wolf','shield','ci'],late:['wu','blade'],mul:2.1},{n:'龙门',sub:'第三幕',pg:[0,2,0,1],foes:['tong','shield','bow','ci','wu','spear'],late:['chui','ci'],mul:3.6}];
/* the way on is chosen, not given */
const MODS={xian:{n:'险路',d:'多两只精英，每场围杀多一波。展卷出珍品的机会大增',c:'险'},you:{n:'幽径',d:'敌人少三成，路上多两颗桃。但少一场围杀，也就少一次展卷',c:'幽'},bao:{n:'宝山',d:'多两口宝箱，箱里的兵器更好。敌人的血厚两成',c:'宝'},yu:{n:'夜雨',d:'敌人一开始就浸着墨，火和雷格外凶。他们出手也更勤',c:'雨'}};
/* each room: w = width, h = [[from,height]…] (null is a drop), l = ledges [x,width,height,kind], e = foes [x,height], t = treasure */
const ROOMS=[
 {w:1080,h:[[0,0]],l:[[250,210,150,'c'],[600,230,250,'c']],e:[[420,0],[640,0],[840,0],[700,250]]},
 {w:1180,h:[[0,0],[260,90],[520,180],[840,90]],l:[[430,200,320,'c'],[900,190,240,'c']],e:[[380,90],[640,180],[760,180],[1000,90]]},
 {w:1120,h:[[0,0],[250,null],[870,0]],l:[[300,180,40,'c'],[520,170,130,'c'],[700,160,30,'c']],e:[[380,40],[600,130],[980,0]],air:2},
 {w:900,h:[[0,0]],l:[[110,270,140,'t'],[470,290,270,'t'],[130,280,400,'t'],[480,250,530,'t']],e:[[320,0],[560,0],[240,140],[620,270],[260,400]],t:[600,530,'chest']},
 {w:1240,h:[[0,0],[230,-170],[980,0]],l:[[420,200,-20,'c'],[690,200,60,'c']],e:[[480,-170],[800,-170]],big:[650,-170]},
 {w:1160,h:[[0,0],[200,null],[960,0]],l:[[190,780,0,'b']],e:[[430,0],[620,0],[800,0]],air:2},
 {w:1200,h:[[0,0]],l:[[190,240,150,'c'],[420,560,270,'t']],e:[[360,0],[600,0],[830,0],[640,270]],t:[890,270,'chest']},
 {w:1120,h:[[0,0],[330,160],[800,310]],l:[[120,190,190,'c'],[560,190,330,'c']],e:[[480,160],[660,160],[940,310]],t:[1020,310,'peach']},
 {w:1040,h:[[0,0],[380,-120],[700,60]],l:[[430,240,60,'c'],[250,200,210,'c'],[600,210,240,'c']],e:[[520,-120],[640,-120],[860,60],[690,240]]},
 {w:1300,h:[[0,0],[230,null],[1070,0]],l:[[220,860,0,'b'],[290,180,190,'c'],[830,180,190,'c']],e:[[450,0],[640,0],[830,0],[380,190],[920,190]]},
 {w:1080,h:[[0,0],[300,130],[640,290]],l:[[90,190,150,'c'],[330,200,290,'t'],[420,190,430,'c']],e:[[420,130],[540,130],[760,290],[920,290],[510,430]],t:[500,430,'chest']},
 {w:1260,h:[[0,0],[210,null],[1040,0]],l:[[250,220,20,'c'],[520,230,110,'c'],[800,210,20,'c'],[540,190,300,'t']],e:[[360,20],[630,110],[900,20],[1140,0]],air:1,t:[630,300,'chest']},
 {w:1340,h:[[0,0],[240,-90],[1100,0]],l:[[330,200,80,'c'],[820,200,80,'c'],[560,240,220,'c']],e:[[420,-90],[560,-90],[720,-90],[900,-90],[680,220]],big:[660,-90]},
 {w:1060,h:[[0,0],[360,210],[700,0]],l:[[140,190,120,'c'],[740,190,120,'c'],[400,260,360,'t']],e:[[220,0],[460,210],[600,210],[860,0],[530,360]],t:[540,360,'peach']}];
const ALTAR={w:900,h:[[0,0],[290,70],[620,0]],l:[[60,180,190,'c'],[690,180,190,'c']],e:[],elite:[640,0],t:[455,70,'scroll']};
/* closed ground: whoever walks in fights every wave before the ink lets go */
const ARENA=[{w:1240,h:[[0,0]],l:[[190,210,150,'c'],[840,210,150,'c'],[510,220,275,'c']],e:[]},{w:1280,h:[[0,0],[400,70],[880,0]],l:[[130,190,165,'c'],[960,190,165,'c']],e:[]},{w:1240,h:[[0,0]],l:[[200,840,190,'b']],e:[]}];
const SHOP={w:900,h:[[0,0]],l:[],e:[]};
function buildLevel(b,R_){const mod=run&&run.mod||'',L={b,mod,bio:BIOME[b],hs:[],led:[],foes:[],items:[],dec:[],blooms:[],ar:[],len:0};let x=0,base=0,el=0;const rnd=R_||Math.random,pick=a=>a[rnd()*a.length|0],few=mod==='you'?.68:1,Df=run?run.df||0:0;
 const add=(r,flip,o={})=>{const X0=x,F=u=>flip?r.w-u:u,k_=o.k||0;const at=u=>{let v=r.h[0][1];for(const[a,q]of r.h)if(u>=a)v=q;return v};const enter=at(flip?r.w-1:0)??0,off=base-enter;for(let u=0;u<r.w;u+=COL){const v=at(F(u));L.hs.push(v===null?null:-(v+off)+3.5*Math.sin((X0+u)/83)+2.5*Math.sin((X0+u)/37))}
  for(const[a,w,h,k]of r.l){const p=flip?r.w-a-w:a;L.led.push({x0:X0+p,x1:X0+p+w,y:-(h+off),k,s:(rnd()*4|0)})}
  const foe=(u,h,k,el)=>L.foes.push({x:X0+F(u),y:-(h+off),k,el}),pool=[...L.bio.foes,...(k_>=3?L.bio.late:[])];
  if(!o.calm){for(const[u,h]of r.e)if(rnd()<few)foe(u+(rnd()-.5)*50,h,pick(pool));if(Df>1&&r.e.length)foe(r.e[0][0]+90,r.e[0][1],pick(pool));for(let i=0;i<(r.air||0);i++)foe(r.w*(.35+.3*i),240,'crow');if(rnd()<.45*few)foe(r.w*.5,260,'crow');if(r.big&&b>0)foe(r.big[0],r.big[1],rnd()<.5&&b>1?'chui':'ox');if(r.elite)foe(r.elite[0],r.elite[1],['bi','kui','tao'][b],0);if(o.el&&r.e.length){const q=r.e[r.e.length-1];foe(q[0]+30,q[1],pick(L.bio.foes.filter(k=>k!=='wolf')),1)}}
  if(r.t&&(r.t[2]!=='peach'||rnd()<.7))L.items.push({x:X0+F(r.t[0]),y:-(r.t[1]+off),k:r.t[2]});if(o.item)L.items.push({x:X0+r.w*.5,y:-((at(F(r.w*.5))??0)+off),k:o.item});
  if(o.waves)L.ar.push({x0:X0+26,x1:X0+r.w-26,y:-off,w:o.waves,i:-1,t:0});
  for(let u=40;u<r.w-40;u+=70+rnd()*150){const v=at(F(u)),w=at(F(u+44)),z=at(F(u-44));if(v===null||v!==w||v!==z)continue;L.dec.push({x:X0+u,y:-(v+off)+4,i:rnd()*6|0,s:.72+rnd()*.5,f:rnd()<.5?-1:1})}
  base=(at(F(r.w-1))??0)+off;x+=r.w};
 // a wave is a handful with a shape to it, not a heap
 const wave=(n,late)=>{const f=L.bio.foes,q=[];for(let i=0;i<n;i++)q.push(late&&i===0?pick(L.bio.late):rnd()<.16?'crow':pick(f));return q},waves=late=>{const n=(b?3:2)+(late?1:0)+(mod==='xian'?1:0),w=[];for(let i=0;i<n;i++)w.push(wave(3+(i>0?1:0)+(b>1&&i===n-1?1:0)+(Df>1?1:0),late&&i===n-1));return w};
 const boss=(k,w,l)=>{L.boss={k,x0:x+60};add({w,h:[[0,0]],l,e:[]},false,{calm:1});L.boss.x1=x-60};
 const den=k=>k==='liu'?boss(k,1500,[[200,230,160,'c'],[560,220,290,'c'],[860,200,150,'c']]):k==='dragon'?boss(k,1900,[[230,230,170,'c'],[1440,230,170,'c'],[580,230,310,'c'],[1090,230,310,'c'],[835,230,160,'c']]):k==='kun'?boss(k,1840,[[270,240,176,'c'],[1330,240,176,'c']]):b?boss(k,1500,[[250,220,160,'c'],[1030,220,160,'c'],[640,220,290,'c']]):boss(k,1560,[[230,220,170,'c'],[1110,220,170,'c']]);
 // the practice ground: a short walk, then one closed room
 if(run&&run.dojo){const k=run.dojo.foe;add({w:520,h:[[0,0]],l:[],e:[]},false,{calm:1});L.start={x:300,y:L.hs[37]};if(run.dojo.rush)L.items.push({x:430,y:L.hs[53],k:'scroll',rare:run.dojo.i%3===0?1:0});if(BOSSES.some(q=>q.includes(k)))den(k);else{const X=x;add({w:1560,h:[[0,0]],l:[[230,220,150,'c'],[1110,220,150,'c'],[660,240,280,'c']],e:[]},false,{calm:1});L.yard=[X+40,x-40];if(YAO.includes(k))L.foes.push({x:X+900,y:L.hs[(X+900)/COL|0],k,el:0})}add({w:200,h:[[0,0]],l:[],e:[]},false,{calm:1});L.len=x;L.exit=null;L.total=1;return L}
 const START={w:b?720:1040,h:[[0,0]],l:[],e:[]},END={w:760,h:[[0,0]],l:[[230,200,150,'c']],e:[]};add(START,false,{calm:1});L.start={x:210,y:L.hs[26]};
 if(b===0&&run&&run.ws){const y=u=>L.hs[u/COL|0],a=rollPen(['lang']),c=rollPen(['lang',a.w]);a.q=c.q=0;a.af=[];c.af=[];L.items.push({x:470,y:y(470),k:'pen',...a,grp:1},{x:610,y:y(610),k:'pen',...c,grp:1},{x:850,y:y(850),k:'scroll'})}
 const deck=ROOMS.map((_,i)=>i).sort(()=>rnd()-.5),n=b<2?5:4,rooms=deck.slice(0,n);if(!rooms.includes(3)&&!rooms.includes(6)&&!rooms.includes(10)&&!rooms.includes(11))rooms[1]=[3,6,10][rnd()*3|0];const arena=late=>add(ARENA[rnd()*ARENA.length|0],rnd()<.5,{calm:1,waves:waves(late)});let k=0;const room=()=>{const xt=mod==='xian'&&(k===1||k===3),it=mod==='you'&&(k===0||k===2)?'peach':mod==='bao'&&(k===1||k===3)?'chest':null;add(ROOMS[rooms[k]],rnd()<.5,{k,el:xt||Df>2&&k%2===1,item:it});k++};
 room();if(b<2)room();arena(0);{const X=x;add(SHOP,false,{calm:1});L.shop={x:X+440,y:L.hs[((X+440)/COL)|0],met:0}}room();add(ALTAR,rnd()<.5);room();if(mod!=='you')arena(1);if(k<n)room();
 const bk=run&&run.bp||pick(BOSSES[b].filter(k=>run&&run.demo||!save.seen['b_'+k]).length?BOSSES[b].filter(k=>!save.seen['b_'+k]):BOSSES[b]);den(bk);
 if(b<2)add(END,false,{calm:1});L.len=x;L.exit=b<2?{x:x-230,y:L.hs[((x-230)/COL)|0]}:null;L.total=L.foes.length+L.ar.reduce((a,q)=>a+q.w.reduce((c,w)=>c+w.length,0),0)+6;L.done=0;return L}
