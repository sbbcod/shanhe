'use strict';
/* Five tools of the studio. Only the names and numbers have to exist at save-load time.
   Keep everything else private except the normal weapon, motion and projectile tables. */
{
 Object.assign(PDPS,{cai:56,dou2:57,chi:58,gong:60,yanchui:59});
 const equip=(w,count,air=false)=>{
  const c=Array.from({length:count},(_,i)=>w+(i+1)),kit=KIT[w]={c};
  CHAIN[w]=c;
  for(const k of ['UP','DN','RL','A1','A2','A3','CH','CR','PL','PE','in','sp'])kit[k]=w+k;
  if(air)AIRART.add(w);
  ARTS[w]=()=>begin(kit.sp,{sp:1});
  return kit
 };
 // Right hand from chest, direction of the tool, left hand and its own edge.
 const hands=(x,y,a,l,m,b=0,t=0,z=10,d=-6)=>({aa:0,ar:0,ax:x,ay:y,az:z,wr:a,wt:t,gw:0,lx:l,ly:m,lz:d,la:b,lt:0});
 const body=(x,y,p,r,b=17,f=18)=>({x,y,cP:p,cY:r,hP:p*.54,hY:18+r*.43,nY:32,nP:-p*.63,px:-b,qx:f,pp:max(0,p*1.2),qp:0});
 const air={px:-11,py:17,pp:58,qx:13,qy:25,qp:20},kneel={px:-23,py:4,pp:68,qx:18,qy:0,qp:0};
 const key=(t,stance,grip,extra={},ease='io')=>[t,{...stance,...grip,...extra},ease];
 // The last key goes to this weapon's guard by the short arc, even after whole turns.
 function motion(w,id,d,keys,o){
  const A=mv(id,d,[[0,{}],...keys],{id,...o}),K=A.k,prev=K[K.length-1];
  if(prev.t<d&&!o.hold&&!o.plunge){
   const p=Float32Array.from(STN[w].idle);
   if(o.air)setP(p,air);
   for(const j of ANG)p[j]=prev.p[j]+wr180(p[j]-prev.p[j]);
   const i=PX.aa,j=PX.wr;
   p[j]=prev.p[i]+prev.p[j]+wr180(p[i]+p[j]-prev.p[i]-prev.p[j])-p[i];
   K.push({t:d,n:'s',e:EZ.s,p})
  }
  return A
 }
 function school(w,n,sky){
  const k=equip(w,n,sky);
  // Timing is in animation seconds. Keep the first and last windows explicit.
  function cut(id,stroke,d,a,b,link,dmg,kb,heavy,keys,extra={}){
   return motion(w,id,d,keys,{stroke,a,b,link,free:link+(d-link)*.35,dmg,kb,heavy,...extra})
  }
  function charge(keys,wob){motion(w,k.CH,2,keys,{hold:1,wob})}
  function plunge(stroke,from,to,land,back,sx,dmg,extra={}){
   motion(w,k.PL,9,[key(.05,body(0,54,-7,56),from,air,'o'),key(.13,body(0,54,24,21),to,{...air,nP:16,py:27,qy:32},'q')],
    {stroke,a:.09,b:9,plunge:1,sx,dmg,kb:[90,-340],heavy:2,...extra});
   motion(w,k.PE,.49,[key(.055,body(5,22,39,24),land,kneel,'o'),key(.16,body(4,26,26,31),back,{pp:48})],{link:.22,free:.31})
  }
  return {k,cut,charge,plunge}
 }
 const stepIn=(t,v=380)=>[[0,0],[t*.68,v*.34],[t,v],[t+.055,v*.25],[t+.10,0]];
 const gleam=(x,y,k=1,c=C_WHITE)=>FX.add({s:'star',x,y,k0:.17*k,k1:.8*k,l:.14,hold:.25,c,z:2});
 // Only the released arrow, the flying peg and the ruler's cast are direct.
 // A crossing, a recovery and a second stone spend their own ink. Their
 // strokes may complete 正 but cannot invoke another word, even after a swap.
 function strike(s,e,p,A,o){
  if(s.source===cw()){
   // land_ already has a separate, light impact for a shadow cast.
   const base=CIZ.source(s);
   if(base)return pj(s,e,p,A,{...o,ciPast:base});
   return o.after?CIZ.after(s,e,p,A,o):pj(s,e,p,A,{...o,ciShot:s})
  }
  const r=eb(e,A.dmg*s.power*(s.km||1)*(p[3]??1),{x:p[0],y:p[1],lv:A.heavy||0,dir:s.f,kx:A.kb[0],ky:A.kb[1]});
  if(r){CIZ.write(e,A.dmg*s.dm/17);if(o.soak)soak(e)}
  return !!r
 }
 function launch(s){s.source=cw();s.base=CIZ.past||P.ciz.base;s.power=power(s.base);s.dm=WPN[run.w].dm;s.own=1;s.t=0;shots.push(s);return s}
 // Ranged strokes skip the melee arc. Each missile gets its own scenery hit list.
 function scenery(s,x,y,w){
  const ec=s.ec||(s.ec={by:{},f:s.f,hit:new Set()});
  parkHit(x,y,s.x,s.y,w,ec)
 }
 const blocked=(x,y)=>inRock(x,y)||lock&&(x<=lock[0]||x>=lock[1]);
 // The nearest head is only a proxy. A different neck or a length of dragon
 // can be in reach, and a lodged arrow must stay with the part it struck.
 const inReach=(e,x,r)=>e.hs_||e.k==='dragon'||abs(e.x-x)<=r;
 const canPin=e=>alive(e)&&!e.exq&&!(e.ev>0)&&!turning(e);
 function anchor(s){
  const e=s.e,q=s.head;
  if(!alive(e))return;
  if(q)return q.slot>=0&&q.st!=='cut'&&q.st!=='gone'?[q.x,q.y]:null;
  return s.segment!=null?e.parts()[s.segment]:[e.x,e.y-e.cy]
 }
 function attach(s,e,p,parts){
  s.e=e;
  if(e.hs_)s.head=p[4];
  if(e.k==='dragon')s.segment=parts.indexOf(p);
  return anchor(s)||p
 }
 const ground=(x,y)=>{const g=floorY(x,y-32);return g!==null&&abs(g-y)<40?g:null};
 // An eight-pixel stone column, a lowered portcullis, and the end of a plank all stop a sliding step.
 function pathClear(x,to,y){
  const d=to-x,n=Math.ceil(abs(d)/6);
  for(let i=1;i<=n;i++){
   const a=x+d*i/n,g=ground(a,y);
   if(g===null||abs(g-y)>12||ceil_(a,g)>g-TALL||parkHot(a,g))return false
  }
  return true
 }
 function pointAt(e){if(e&&P.f!==sgn(e.x-P.x))face(-P.f)}
 function edgeMark(x,y,a,size){
  for(const c of [C_INK,C_PAPER])FX.add({s:'lens',x,y,r:a,k0:.14,k1:size,l:c===C_INK?.24:.15,ky:c===C_INK?1.4:.48,ky1:.04,c,z:2})
 }
 // One strip at the foot of the effects atlas. Paint at 3x, in the projectile's
 // own units, so a fixed nail and a fast arrow can share the same ink weight.
 let crests;
 function flying(){
  if(crests?.atlas===FXT)return crests;
  const cv=mk(972,144),c=cv.getContext('2d'),cells={atlas:FXT},ink='#181423',ivory='#fff8dc',
   gold='#f7bc42',brass='#a75819',jade='#6ff7d7',sea='#176674',blue='#153546';
  const row=FXT.h-cv.height-8,room=paintFx.end+8<=row&&FXT.w>=cv.width;
  const path=(fill,stroke,w,x,y,...points)=>{
   c.beginPath();c.moveTo(x,y);
   for(let i=0;i<points.length;){
    const p=points[i++];
    if(Array.isArray(p))c.bezierCurveTo(...p);
    else c.lineTo(p,points[i++])
   }
   if(fill){c.closePath();c.fillStyle=fill;c.fill()}
   if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
  };
  const cut=(col,...p)=>path(col,ink,1.38,...p),wash=(col,...p)=>path(col,null,0,...p),
   vein=(col,w,...p)=>path(null,col,w,...p),
   dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()},
   eye=(x,y,r)=>{dot(x,y,r,ink);dot(x,y,r*.71,jade);dot(x+.6,y,r*.34,ink);dot(x-.55,y-.9,.7,ivory)};
  let edge=0;
  function tile(name,w,origin,paint){
   c.save();c.translate((edge+origin)*3,72);c.scale(3,3);
   c.lineJoin=c.lineCap='round';paint();c.restore();
   const w0=room?FXT.w:cv.width,h0=room?FXT.h:cv.height,j=room?row:0;
   cells[name]={x:-origin,y:-24,w,h:48,u0:3*edge/w0,v0:j/h0,u1:3*(edge+w)/w0,v1:(j+cv.height)/h0};
   edge+=w
  }
  // 金翅大鹏. The hooked bill points along the velocity, crest swept back.
  tile('bill',34,29,()=>{
   cut(gold,-25,-10,-13,-7,[-8,-8,-5,-2,-3,-1],-5,4,-13,7,-21,5,-17,2,-24,0,-18,-2);
   wash(brass,-21,4,-12,2,-5,-2,-5,4,-14,6);
   wash(gold,-18,4,-10,3,-13,5.6);
   cut(ivory,-8,-3,[-5,-5,1,-2,0,4],-4,1,-9,3);
   wash(gold,-6,-2,-2.2,-1.4,-2.8,.6);eye(-12,-.4,4);
   vein(ink,1.7,-19,-6,-8,-2);vein(ivory,1.3,-20,-7,-8,-3);
   wash(ivory,-9,2,-7,2,-8,4.5)
  });
  tile('barbs',36,67,()=>{
   for(const s of [-1,1]){
    cut(s>0?brass:gold,-63,10*s,-50,8*s,-35,0,-53,2*s);
    wash(ivory,-60,8*s,-49,5*s,-39,1*s)
   }
   cut(gold,-62,-1.7,-51,-1.4,-44,0,-62,1.7)
  });
  // 毕方. White fire climbing the upper edge, a long sea-green flight feather.
  tile('fire',34,29,()=>{
   cut(sea,-26,-9,[-17,-10,-13,-6,-10,-7],0,0,-12,6,-25,6,-16,0);
   cut(ivory,-26,-14,[-22,-6,-11,-12,-6,-3],0,0,[-9,2,-12,9,-24,11],-13,1,-20,2,-11,-2);
   wash(jade,-23,-11,-10,-6,-6,-3,-15,-5);
   wash(gold,-20,9,-12,3,-8,3);
   cut(gold,-21,0,-11,-2,-3,0,-12,2.6);
   dot(-12,0,1.5,blue)
  });
  tile('plume',36,67,()=>{
   cut(sea,-62,10,[-58,-1,-48,3,-35,-1],[-43,6,-56,6,-62,10]);
   cut(ivory,-63,-16,[-50,-13,-44,-10,-35,0],-47,0,-55,-5,-48,-6,-56,-7);
   wash(jade,-60,-14,-41,-4,-52,-8);
   wash(ivory,-59,8,-51,3,-42,2);
   vein(gold,1.5,-60,0,-41,0)
  });
  // 螭吻. A split tail at the nail, the matching loop at the stationary end.
  tile('fang',36,31,()=>{
   cut(gold,-27,-11,-16,-7,-10,-6,-4,-3,-4,4,-16,7,-26,10,-21,1);
   wash(brass,-22,1,-7,-2,-4,3,-18,7,-25,9);
   cut(ink,-17,0,-7,-1,0,0,-7,3,-14,5);
   wash(ivory,-15,0,-12,0,-13,3.6);
   wash(ivory,-11,0,-8,0,-9,2.6);
   eye(-17,-2,3.9);vein(ivory,1.4,-23,-8,-13,-5,-7,-2);
   wash(jade,-21,-2,-25,-8,-20,-4);wash(gold,-23,8,-19,4,-13,5)
  });
  tile('clasp',32,16,()=>{
   cut(gold,-10,-11,3,-6,10,0,3,6,-10,11,-5,0);
   wash(brass,-8,-8,0,-3,-2,2,-8,8,-3,0);
   eye(0,0,5.6);vein(ivory,1.1,-8,-9,2,-5)
  });
  // 鲲. Whale-bone pin and twin flukes, a gold pearl between them.
  tile('pin',36,31,()=>{
   cut(sea,-26,-13,[-15,-10,-10,-3,0,0],-18,5,-26,11,-23,0);
   cut(ivory,-27,-4,-14,-7,0,0,[-9,1,-20,13,-28,4],-17,2);
   wash(jade,-24,-4,-13,-5,-4,-1,-17,-2);
   cut(gold,-19,-9,-15,-6,-15,6,-20,8);
   wash(ivory,-18,-7,-16,-5,-17,-2);dot(-17.5,0,2,blue)
  });
  tile('fluke',32,16,()=>{
   for(const s of [-1,1]){
    cut(sea,-10,16*s,[-10,11*s,-7,3*s,0,0],8,0,[0,15*s,-2,10*s,-10,16*s]);
    wash(ivory,-8,13*s,[-6,6*s,-3,4*s,4,1*s],[-1,10*s,-3,5*s,-8,13*s]);
    wash(jade,-8,13*s,-5,5*s,2,2*s)
   }
   cut(gold,-3,0,3,-4,10,0,3,4);dot(3,0,1.9,ivory)
  });
  // 玄武. The second falling stone carries the same moon within a coiled snake.
  tile('stone',48,24,()=>{
   cut(sea,-17,-9,-9,-17,10,-17,17,-9,17,10,9,17,-10,17,-17,9);
   dot(0,0,15,gold);dot(0,0,13,blue);
   vein(ivory,1.1,-10,10,[-7,14,-2,15,2,14]);
   wash(ivory,-8,-8,[-17,12,10,18,11,-2],[5,8,-9,5,-8,-8]);
   dot(6,-6,2.1,gold);
   const coil=[-18,2,[-21,-21,3,-24,12,-14],[23,-2,19,9,10,14]];
   for(const [col,w] of [[ink,6],[jade,3.7],[ivory,1.4]])vein(col,w,...coil);
   for(const [x,y] of [[-14,-11],[-6,-17],[4,-18],[13,-13]])dot(x,y,1.4,sea);
   cut(jade,14,8,17,15,5,18,7,11);
   wash(ivory,14,9,8,12,6,16);dot(11,13,1.5,ink)
  });
  // If more effects are added to paintFx later, don't overwrite their cells.
  if(room)GL.cell(FXT,0,row,cv);
  const t=room?FXT:GL.tex(cv,{lod:2});
  for(const k in cells)if(k!=='atlas')cells[k].t=t;
  return crests=cells
 }
 // Sprites are drawn over all characters. Let the new pieces disappear close
 // to the hero's face, independently at the arrowhead and fletching.
 function faceDistance(x,y){
  const h=P.F.J.head;
  return Math.hypot(x-h[0],y-h[1]-.24*h[2])
 }
 const flyAlpha=(x,y,r)=>ss(r+11,r+19,faceDistance(x,y));
 /* 裁刀. Follow the crease from the other side of the sheet. The crossing is a run
    through walk(), never a teleport. If the far foot has nowhere to land, cut in place. */
 {
  const {k,cut,charge,plunge}=school('cai',3,true),pair={both:1,ttl:.105,want:39};
  function slip(a,h,as){
   const e=a.foe;
   if(!a.checked){
    a.checked=1;
    if(!alive(e)||!P.gr||abs(e.x-P.x)>106||abs(e.y-P.y)>42)return;
    const x=e.x+P.f*min(56,e.r+24);
    if(!pathClear(P.x,x+P.f*14,P.y))return;
    a.goal=x;a.side=P.f;P.inv=max(P.inv,.105);P.wim=.12;
    SND.play('paper',.65,1.35,pan(P.x))
   }
   if(a.goal==null||a.cross||!P.gr)return;
   if(a.t<.115){
    const v=(a.goal-P.x)/max(h,(.112-a.t)/as);
    P.vx=cl(v,-1450,1450);
    if(a.t>.018&&Math.random()<h*56)edgeMark(P.x,P.y-28,-a.side*.2,.6)
   }
   if(a.t>=.108){
    a.cross=1;P.vx=0;
    if(alive(e)&&(P.x-e.x)*a.side>3){
     pointAt(e);P.caiBack=e;a.behind=e;P.F.blend(52)
    }
   }
  }
  const split=(a,A)=>A.split||A.scissors&&a?.sub===2;
  W3.cai={
   plain(){
    const e=P.caiBack;
    if(e&&alive(e)&&abs(e.x-P.x)<105&&abs(e.y-P.y)<75&&(!mvx()||P.ci%3===2)){
     pointAt(e);begin(k.c[P.ci%3],{keep:1});P.ci++;P.ct=1;P.caiBack=null;return true
    }
    P.caiBack=null
   },
   sure(e,A,o,a){return o.pj?0:split(a,A)&&e.soak>0?1.56:a?.behind===e?1.32:0},
   hit(e,A,o,x,y,cr,kill,a){
    if(o.pj||o.sk)return;
    if(A.wet||A.scissors&&a.sub<2)soak(e,1.65);
    if(!split(a,A)||!(e.soak>0))return;
    e.soak=0;
    for(const f of [-1,1]){edgeMark(x+f*8,y,-.8*f,1.25);FX.ink(x,y,f>0?-.6:PI+.6,6,520,{sp:.4})}
    SND.play('paper',.7,.86,pan(x));tally(e,.65);
    if(shen('cai'))around(x,y,146,(q,p)=>{if(q!==e&&!thru_(x,y,p[0],p[1])){tally(q,2);soak(q,2.4);edgeMark(p[0],p[1],.6,.76)}})
   },
   step(){if(P.ct<=0)P.caiBack=null},
   echo(){} // the shadow itself carries both blades
  };
  const low=hands(-15,-14,182,19,1,-35),open=hands(21,8,33,-14,-9,191),cross=hands(16,-12,-68,22,9,49,0,13,2);
  cut(k.c[0],'划',.28,.048,.111,.135,9,[44,-14],0,[
   key(.043,body(-5,31,18,66),low,{qy:5,qp:-16},'o'),
   key(.083,body(11,28,35,4,25,26),hands(26,-7,12,9,3,130),{qy:0},'l'),
   key(.136,body(9,34,16,-17,23,24),open,{cR:-9},'o')
  ],{...pair,wet:1,mv:stepIn(.063,520)});
  cut(k.c[1],'绕',.37,.118,.181,.207,10,[48,-26],0,[
   key(.053,body(9,21,54,65,25,8),hands(-18,-6,206,-10,7,158),{qy:8,nP:-40},'o'),
   key(.102,body(1,25,26,91,9,17),hands(4,14,87,18,-5,-26),{py:9,qy:0},'q'),
   key(.151,body(8,31,21,1,18,22),hands(25,1,-7,18,-2,4),{py:0,cR:9},'l'),
   key(.194,body(2,36,9,-31),cross,{},'o')
  ],{...pair,drive:slip,big:1,through:1,wet:1});
  cut(k.c[2],'裁',.49,.08,.16,.285,15,[170,-95],1,[
   key(.064,body(-4,38,-6,64),hands(1,20,120,10,-20,-105),{cR:-15},'o'),
   key(.117,body(13,27,32,19,25,27),hands(26,0,0,24,-1,3,0,9,3),{sq:-.08},'q'),
   key(.164,body(14,26,40,-12,26,28),cross,{cR:12},'l'),
   key(.25,body(9,30,24,-5),hands(6,-18,-130,14,8,86),{},'o')
  ],{...pair,split:1,big:1,mv:stepIn(.105,430)});
  cut(k.UP,'挑',.42,.075,.164,.211,14,[42,-650],1,[
   key(.062,body(-4,24,37,57),hands(-3,-20,-62,12,-17,-84),kneel),
   key(.119,body(11,39,5,17),hands(25,4,47,19,5,55),{py:0},'q'),
   key(.18,body(6,49,-12,-10),hands(12,23,110,22,12,73),{py:4,qy:3,pp:54},'o')
  ],{...pair,launch:1,mv:stepIn(.095),wet:1});
  cut(k.DN,'扫',.43,.057,.154,.226,13,[132,-180],0,[
   key(.045,body(-7,25,22,73),hands(-13,-16,198,12,7,22),kneel),
   key(.105,body(13,18,54,26,27,29),hands(24,-17,-14,-5,9,155),{pz:4,py:0},'l'),
   key(.183,body(7,23,36,-24),hands(16,-18,-63,17,1,23),{},'o')
  ],{...pair,trip:1,low:1,mv:stepIn(.076,690),wet:1});
  cut(k.RL,'穿',.39,.06,.17,.23,15,[95,-64],1,[
   key(.04,body(4,24,46,58),low,kneel),
   key(.116,body(14,24,43,12,27,27),hands(26,-4,4,24,2,-2),{py:0},'l'),
   key(.19,body(6,32,22,2),open,{},'o')
  ],{...pair,thrust:1,pierce:1,mv:stepIn(.068,860),wet:1});
  cut(k.A1,'掠',.32,.055,.132,.164,10,[52,-118],0,[
   key(.047,body(-2,48,-11,63),cross,air),
   key(.098,body(7,48,16,8),open,{py:25,qy:15},'l'),
   key(.159,body(5,47,19,-16),hands(13,16,81,-17,-4,207),{},'o')
  ],{...pair,air:1,wet:1,mv:stepIn(.07,280)});
  cut(k.A2,'回',.34,.067,.174,.196,11,[55,-166],0,[
   key(.052,body(2,48,12,33),open,{...air,spin:-41}),
   key(.121,body(0,49,-6,49),hands(21,-9,-22,-17,7,166),{spin:-248,py:28,qy:13},'l'),
   key(.181,body(5,51,3,10),cross,{spin:-362},'l')
  ],{...pair,air:1,wet:1,big:1});
  cut(k.A3,'断',.53,.087,.195,.31,19,[125,750],2,[
   key(.075,body(-3,51,-23,48),hands(-4,20,126,7,18,109),{...air,rot:-22}),
   key(.146,body(9,48,29,12),hands(23,-5,-43,22,-3,-58),{rot:18,qy:32},'q'),
   key(.213,body(4,47,39,17),hands(8,-21,-91,11,-17,-89),{rot:27},'o')
  ],{...pair,air:1,spike:1,split:1});
  charge([key(.14,body(-7,25,32,79),hands(-12,6,152,-8,-18,214),{...kneel,nP:-29},'o')]);
  cut(k.CR,'截',.62,.063,.19,.35,32,[270,-190],2,[
   key(.04,body(-6,25,35,70),low,kneel),
   key(.097,body(16,23,51,18,30,31),hands(26,1,2,24,1,-4),{py:0},'q'),
   key(.198,body(6,37,1,-19),hands(13,17,74,10,-19,-67),{cR:-17},'l'),
   key(.31,body(1,36,5,4),open)
  ],{...pair,split:1,pierce:1,big:1,mv:stepIn(.085,1050),ttl:.23});
  plunge('钉',open,hands(10,-18,-88,-1,-22,-97),hands(14,-19,-83,3,-21,-91),cross,12,25,{...pair,wet:1});
  cut(k.in,'开',.44,.06,.169,.25,16,[60,-90],1,[
   key(.051,body(-3,28,20,76),cross,kneel),
   key(.102,body(12,33,25,21),hands(27,-1,12,23,1,-14),{py:0},'l'),
   key(.175,body(3,42,-4,-12),hands(11,18,101,-4,-18,-113),{cR:-13},'o')
  ],{...pair,wet:1,mv:stepIn(.067,710)});
  cut(k.sp,'剪',.78,.088,.481,.56,22,[18,-25],1,[
   key(.07,body(-6,38,-8,63),cross,{qy:8}),
   key(.133,body(11,29,34,5,24,27),open,{qy:0},'l'),
   key(.203,body(2,24,27,-24),hands(3,21,115,1,-21,-109),{cR:-18},'o'),
   key(.269,body(11,39,7,35),cross,{cR:14},'q'),
   key(.37,body(-8,45,-15,78),hands(-12,15,137,-14,-12,209),{qy:12},'o'),
   key(.436,body(13,25,43,14,26,29),hands(26,-2,-9,25,0,12),{qy:0},'q'),
   key(.513,body(10,26,33,3),cross,{},'o')
  ],{...pair,scissors:1,big:1,R:117,arm:1,multi:[.088,.235,.414],mv:stepIn(.093,640),
   fn(){P.inv=max(P.inv,.19);SND.play('cut',.9,1.4,pan(P.x))}});
 }

 /* 墨斗. A nail flies out, then the reel bites. Reeling lets go of the two
    pegs but leaves a taut line where they were. Each crossing plucks it once. */
 {
  const {k,cut,charge,plunge}=school('dou2',3);
  const end=(x,y,f,d,slope=0)=>{
   let dx=0;
   while(dx<d){
    const next=min(d,dx+5);
    if(blocked(x+f*next,y+next*slope))break;
    dx=next
   }
   return dx
  };
  function cord(x,y,f,d,slope,options){
   const r=end(x,y,f,d,slope),tx=x+f*r,ty=y+r*slope;
   // The peg has to arrive before a buffered second stroke, even at full attack speed.
   const fly=r/1820/(options.primary?aspd():1);
   return launch({k:'dCord',x,y,ox:x,oy:y,tx,ty,vx:0,vy:0,f,l:2.9,r:6,d:14,fly,inside:new Set(),wall:r<d,...options})
  }
  const dist=(s,x,y)=>{
   const a=s.x-s.ox,b=s.y-s.oy,u=cl(((x-s.ox)*a+(y-s.oy)*b)/(a*a+b*b||1));
   return Math.hypot(x-s.ox-a*u,y-s.oy-b*u)
  };
  function peg(a,A,x,y,f){
   const old=P.dCord;
   if(old&&!old.fixed)old.t=old.l;
   const e=ahead(397,x,y-51,f),slope=e?cl((e.y-e.cy-y+51)/max(35,abs(e.x-x)),-.43,.43):0;
   P.dCord=cord(x+f*11,y-51,f,380*(1+.01*af('chang')),slope,{d:A.dmg,primary:1});
   SND.play('wood',.5,1.48,pan(x))
  }
  function net(x,y,f,km){
   for(let i=-1;i<=1;i++)cord(x-f*14,y-65+i*51,f,370,-i*.28,{d:25,km,sp:1,l:2.65,wait:(i+1)*.105,fixed:1});
   SND.play('crack',.92,1.12,pan(x))
  }
  function pluck(s,x,y){
   s.pluck=s.t;edgeMark(x,y,-PI/2,.93);FX.ink(x,y,-PI/2,8,450,{sp:.76});SND.play('crack',.56,1.25,pan(x))
  }
  OWN.dCord=(s,h)=>{
   if(s.wait>s.t)return;
   const u=cl((s.t-(s.wait||0))/max(.01,s.fly));
   if(!s.e&&!s.set){
    s.x=lp(s.ox,s.tx,u);s.y=lp(s.oy,s.ty,u);
    if(s.primary){
     for(const e of foes){
      if(!canPin(e)||!inReach(e,s.x,e.r+420))continue;
      const parts=e.parts(),p=parts.find(q=>(!s.wall||(q[0]-s.tx)*s.f<=0)&&Math.hypot(q[0]-s.x,q[1]-s.y)<q[2]+14&&!thru_(s.ox,s.oy,q[0],q[1]));
      if(!p)continue;
      [s.x,s.y]=attach(s,e,p,parts);
      strike(s,e,p,{dmg:s.d,kb:[14,0],heavy:0},{dir:s.f,soak:1});break
     }
    }
    if(s.e||u>=1){
     s.set=1;pluck(s,s.x,s.y);
     if(!s.sp)scenery(s,s.x-s.f*5,s.y,s.d>25?2:1);
     if(!s.wall&&!s.e&&s.primary){s.fixed=1;s.l=s.t+.48}
    }
   }else if(s.e&&!s.fixed){
    const p=anchor(s);
    if(!p||Math.hypot(p[0]-s.ox,p[1]-s.oy)>525)s.fixed=1;
    else [s.x,s.y]=p
   }
   if(thru_(s.ox,s.oy,s.x,s.y)){s.t=s.l;return}
   if(s.source.q===4&&(!s.km||s.km===1))for(const q of shots){
    if(!q.own&&q.t>=0&&q.t<q.l&&DEFL.test(q.k)&&dist(s,q.x,q.y)<(q.r||8)+8){
     q.ciPast=s.base;deflect(q);pluck(s,q.x,q.y)
    }
   }
   if(!s.set)return;
   for(const e of foes){
    if(!alive(e)||e===s.e)continue;
    if(!inReach(e,s.ox,620)){s.inside.delete(e);continue}
    const p=e.parts().find(q=>dist(s,q[0],q[1])<=q[2]+5&&(!s.wall||(q[0]-s.tx)*s.f<=0));
    if(!p){s.inside.delete(e);continue}
    if(s.inside.has(e))continue;
    s.inside.add(e);pluck(s,p[0],p[1]);
    strike(s,e,p,{dmg:s.d,heavy:1,kb:[35,-305]},{dir:s.f,soak:1,pc:.45,after:1})
   }
  };
  const gold=HX('#ffe19d'),paper=HX('#fff2ce'),wake=HX('#7ff8dc');
  OPT.dCord=s=>{
   if(s.wait>s.t)return;
   const a=s.x-s.ox,b=s.y-s.oy,m=Math.hypot(a,b)||1,u=min(1,(s.l-s.t)*4),age=s.t-(s.pluck??-3);
   const wave=s.set?sin(90*age)*Math.exp(-13*age)*13:6;
   const line=(w,col)=>GL.strip(11,i=>{
    const t=i/10,p=sin(t*PI),x=s.ox+a*t,y=s.oy+b*t+p*wave,r=w*(.77+.23*p);
    return [x-r*b/m,y+r*a/m,x+r*b/m,y-r*a/m,.18+.67*t,1-u,0]
   },col,0);
   const q=s.source.q;
   line(3.2,C_PAPER);line(2.15,C_INK);line(.67,age<.14||q===3?gold:q===4?wake:paper);
   if(q===3||q===4){
    GL.trails(); // Seat the two fittings above the wire, before the camera changes.
    const art=flying(),angle=a||b?Math.atan2(b,a):s.f<0?PI:0,side=cos(angle)<0?-1:1,
     nail=u*flyAlpha(s.x-13*cos(angle),s.y-13*sin(angle),20),
     // The root stays under the chin during a stationary cast. Fit it there.
     size=cl((faceDistance(s.ox,s.oy)-12)/(q===3?16:20)),root=u*ss(15,42,m)*ss(.03,.32,size);
    GL.putr(q===3?art.clasp:art.fluke,s.ox,s.oy,angle,size,side*size,root);
    GL.putr(q===3?art.fang:art.pin,s.x,s.y,angle,1,side,nail);
    if(age<.14)GL.putr(FXS.star,s.x,s.y,T*2,.19,.22,nail,gold);
    return
   }
   for(const x of [0,1]){
    const X=x?s.x:s.ox,Y=x?s.y:s.oy;
    GL.putr(FXS.drop,X,Y,Math.atan2(b,a),.36,.48,u,C_INK);
    GL.putr(FXS.star,X,Y,T*2,.19,.22,u,gold)
   }
  };
  function reel(a,A,x,y,f){
   const s=P.dCord;
   if(!s||s.fixed||s.t>=s.l||!s.set||thru_(x,y-52,s.x,s.y))return;
   s.fixed=1;pluck(s,s.x,s.y);
   const e=s.e,dir=sgn(s.x-x);
   if(alive(e)){
    a.hit.add(e);
    if(!canPin(e)||!anchor(s)||!land_(e,A,s.x,s.y,dir>0?PI:0,1,{ciPast:s.ciPast,ciShot:s})||!alive(e))return;
    const tx=x+dir*65,g=ground(tx,y);
    if(!mvx()&&!zbig(e)&&!e.B.fly&&abs(s.x-x)>85&&g!==null&&abs(e.y-y)<24&&pathClear(e.x,tx,y)&&!thru_(e.x,e.y-94,tx,g-94)){
     e.pull={x0:e.x,y0:e.y,x1:tx,y1:g,t:0};e.act=null;e.tr?.end?.();return
    }
   }
   if(abs(s.x-x)>82&&(s.wall||e)){
    a.to=s.x-dir*(s.wall?23:56);P.wim=.2
   }
  }
  function tow(a,h,as){
   if(a.to==null||a.t>.365)return;
   const d=a.to-P.x;
   P.vx=cl(d/h,-1170*as,1170*as);
   if(abs(d)<4||P.wall)a.to=null
  }
  W3.dou2={
   step(){const s=P.dCord;P.F.dLine=s&&s.t<s.l&&!s.fixed?s:null},
   sure(){return 0},
   plain(){
    const s=P.dCord;
    if(P.ci%3===0&&s&&!s.fixed&&s.t<s.l&&s.set)P.ci=1;
    if(P.ci%3===1&&s&&!s.fixed&&s.t<s.l){
     begin(k.c[1],{keep:1});P.ci=2;P.ct=1;return true
    }
   },
   echo(x,y,f,l){later(.19,()=>net(x,y,f,l))}
  };
  const back=hands(-10,-11,26,13,16,108),jab=hands(17,-8,8,27,-3,4,0,10,3),pull=hands(-16,-4,32,-5,9,75),top=hands(1,20,111,16,9,42);
  cut(k.c[0],'钉',.48,.078,.142,.274,15,[25,0],0,[
   key(.064,body(-5,33,14,58),back,{qy:6}),
   key(.103,body(9,32,28,68),jab,{qy:0,cR:-8},'l'),
   key(.22,body(7,34,18,63),hands(16,-9,6,22,2,12),{},'o')
  ],{ranged:1,dry:1,fn:peg});
  cut(k.c[1],'拽',.51,.065,.184,.315,18,[0,-38],1,[
   key(.052,body(11,29,38,65),jab,{pp:40}),
   key(.112,body(-8,37,-18,32),pull,{cR:12,qx:24,qp:-9},'q'),
   key(.194,body(-9,35,-13,12),hands(-12,4,15,-9,13,142),{},'o'),
   key(.34,body(3,29,26,58),back)
  ],{fn:reel,drive:tow});
  cut(k.c[2],'弹',.57,.109,.22,.34,24,[263,-108],1,[
   key(.082,body(-7,42,-14,57),top,{cR:-11,qy:7}),
   key(.159,body(14,27,39,3,26,28),hands(25,-8,-25,-15,5,162),{qy:0},'q'),
   key(.23,body(9,26,34,-18),hands(11,-19,-71,-13,10,143),{},'o')
  ],{mv:stepIn(.12,520),fn(a,A,x,y,f){SND.play('crack',.8,1.02,pan(x));edgeMark(x+f*56,y-44,.94*f,1.35)}});
  cut(k.UP,'起',.47,.082,.18,.25,15,[48,-630],1,[
   key(.065,body(-2,23,42,67),hands(6,-20,-41,25,-9,-27),kneel),
   key(.144,body(9,46,-10,11),hands(19,16,52,9,18,94),{py:0},'q'),
   key(.21,body(5,49,-22,-12),top,{py:6,qy:4},'o')
  ],{launch:1,mv:stepIn(.1)});
  cut(k.DN,'横',.47,.077,.203,.265,13,[110,-228],0,[
   key(.061,body(-6,25,29,73),hands(-11,-12,-9,21,3,-13),kneel),
   key(.135,body(10,19,49,7,26,29),hands(23,-16,-17,8,-10,6),{py:0},'l'),
   key(.22,body(8,22,33,3),hands(14,-17,-38,-12,-5,155),{},'o')
  ],{trip:1,low:1,fn(a,A,x,y,f){cord(x+f*85,y-22,f,151,0,{fixed:1,l:1.7,d:10})}});
  cut(k.RL,'连',.48,.055,.165,.25,14,[80,-60],1,[
   key(.045,body(3,28,38,61),pull,kneel),
   key(.11,body(14,29,30,28,28,25),hands(25,-8,2,14,0,0),{py:0},'l'),
   key(.19,body(7,34,14,29),jab,{},'o')
  ],{mv:stepIn(.06,560),thrust:1,fn:peg,ranged:1});
  cut(k.A1,'点',.36,.065,.153,.212,12,[80,-126],0,[
   key(.05,body(-4,48,-8,63),back,air),
   key(.096,body(7,49,14,5),hands(26,-1,16,-8,12,145),{qy:16},'q'),
   key(.162,body(5,48,3,-16),hands(22,4,48,-14,9,181),{},'o')
  ],{air:1,thrust:1,mv:stepIn(.09,360)});
  cut(k.A2,'引',.4,.071,.171,.228,13,[-60,-137],0,[
   key(.055,body(2,47,24,12),jab,air),
   key(.109,body(4,48,13,32),hands(21,-3,-28,17,6,8),{cR:14},'q'),
   key(.19,body(-6,48,-26,78),pull,{py:28,qy:14},'o')
  ],{air:1});
  cut(k.A3,'落',.53,.091,.197,.32,22,[80,680],2,[
   key(.08,body(-4,49,-22,62),top,{...air,rot:-27}),
   key(.144,body(7,49,27,17),hands(21,-8,-48,-11,8,152),{rot:14},'l'),
   key(.213,body(9,44,34,2),hands(7,-20,-92,-10,13,119),{rot:23},'o')
  ],{air:1,spike:1});
  charge([key(.17,body(-6,29,19,72),hands(-12,-12,14,24,7,9),{...kneel,cR:7})],(p,t)=>{p[PX.ly]+=sin(t*32)*1.4;p[PX.cR]+=sin(t*16)*1.6});
  cut(k.CR,'封',.62,.091,.199,.37,27,[90,-250],2,[
   key(.07,body(-9,31,-6,81),pull,{cR:18}),
   key(.124,body(10,33,26,62),jab,{qx:26},'q'),
   key(.23,body(7,29,31,53),hands(12,-12,1,23,-9,-13),{},'o')
  ],{fn(a,A,x,y,f){cord(x,y-55,f,a.chg>=1?396:258,.07,{d:A.dmg,fixed:1,l:3.4});SND.play('crack',.91,.84,pan(x))},ranged:1,dry:1});
  plunge('坠',top,hands(9,-16,-82,3,-17,-102),hands(16,-18,-77,15,-17,-65),pull,23,27);
  cut(k.in,'钩',.44,.065,.167,.24,17,[-92,-36],1,[
   key(.047,body(-4,39,-3,35),top),
   key(.099,body(12,31,26,15),hands(26,1,-20,9,7,49),{qx:27},'l'),
   key(.178,body(-4,36,-10,65),pull,{},'o')
  ],{mv:stepIn(.07,470),fn(a,A,x,y,f){cord(x+f*62,y-49,f,240,0,{fixed:1,d:9,l:1.45})}});
  cut(k.sp,'网',.87,.165,.297,.55,14,[20,-86],1,[
   key(.109,body(-6,25,19,71),pull,kneel),
   key(.183,body(6,45,-6,38),top,{py:0,cR:-17},'q'),
   key(.257,body(14,32,29,-7,26,28),hands(25,1,-5,-14,4,169),{cR:12},'l'),
   key(.41,body(10,22,42,5),hands(12,-18,-72,9,18,109),kneel,'o')
  ],{arm:1,fn(a,A,x,y,f){net(x,y,f,1)}})
 }

 /* 戒尺. Set the beat on contact, judge the next press (not the next hit)
    against that beat. Guard and parry never advance the measure. */
 {
  const {k,cut,charge,plunge}=school('chi',4);
  const tick=(x,y,l,n)=>{SND.play('wood',l,.92+n*.17,pan(x));gleam(x,y,.61+n*.12,C_GOLD)};
  function measure(x,y,f,n,km){
   for(let i=0;i<=n;i++){
    const X=x+f*(63+26*i),g=ground(X,y);
    if(g!==null&&!thru_(x,y-45,X,g-45))launch({k:'cRule',f,x:X,y:g,vx:0,vy:0,r:82,l:.55+i*.135,fall:.22+i*.135,d:i?14:42,km,sp:1})
   }
  }
  OWN.cRule=s=>{
   if(s.done||s.t<s.fall)return;
   s.done=1;tick(s.x,s.y-4,.86,2);slamFx(s.x,s.y,.6);shove(0,1,1);
   around(s.x,s.y-50,83,(e,p)=>{if(!thru_(s.x,s.y-51,p[0],p[1]))strike(s,e,p,{dmg:s.d,heavy:2,kb:[35,-115]},{dir:s.f})})
  };
  OPT.cRule=s=>{
   const v=s.t-s.fall,t=ss(-.19,0,v),a=t*(1-ss(.03,.3,v)),x=s.x,y=s.y-(1-t)*200;
   if(a<=0)return;
   GL.putr(FXS.jet1,x,y-171,PI/2,.75,.65,a,C_INK);
   GL.putr(FXS.lens,x,y-86,PI/2,.7,2.2,a,C_INK);
   GL.putr(FXS.line,x,y-86,PI/2,1.21,.7,a,C_GOLD);
   for(let i=1;i<=8;i++)GL.putr(FXS.line,x+5,y-16*i,0,i%3?.08:.15,.78,a,C_PAPER)
  };
  const window_=.083;
  // Keep the count at the press of U. The last beat can expire during the wind-up.
  ARTS.chi=()=>begin(k.sp,{sp:1,marks:P.chiN||0});
  W3.chi={
   plain(){
    const n=k.c[P.ci%4],m=MO[n],at=P.q?.at??T,beat=abs(at-(P.chiBeat??-9))<=window_,full=beat&&P.chiN===3;
    const A=full?{...m,heavy:3,dmg:m.dmg+22,kb:[435,-285],arm:1}:beat?{...m,heavy:1}:m;
    begin(n,{A,beat,measure:full});P.ci++;P.ct=1;return true
   },
   sure(e,A,o,a){return !o.pj&&a?.beat?1.36:0},
   hit(e,A,o,x,y,cr,kill,a){
    if(o.pj||o.sk||!a||!A.count)return;
    if(!a.ticked){
     a.ticked=1;P.chiN=a.beat&&!a.measure?(P.chiN||0)+1:0;
     P.chiBeat=T+.36/aspd();P.chiPing=0;
     if(a.beat)tick(x,y,.8,a.measure?4:P.chiN);
     if(a.measure){FX.ring(x,y,185,18,.3);SND.play('gong',.65,1.55,pan(x));P.F.kick({cP:-170,ax:-110})}
    }
    if(a.beat){tally(e,shen('chi')?2.4:.4);edgeMark(x,y,PI/2,a.measure?1.54:.71)}
   },
   step(){
    const dt=(P.chiBeat??-9)-T,F=P.F;
    if(dt< -window_&&!P.act?.beat)P.chiN=0;
    F.cNum=P.chiN||0;F.cBeat=abs(dt)<=window_?1:cl(1-(abs(dt)-window_)/.18)*.72;
    if(F.cBeat===1&&!P.chiPing){
     P.chiPing=1;const q=F.J.tip;
     tick(q[0],q[1]+q[2]*.24,.52,F.cNum);
     FX.add({s:'ringS',x:q[0],y:q[1],k0:.4,k1:.08,l:.155,c:C_GOLD,z:2})
    }
   },
   echo(x,y,f,l){later(.2,()=>measure(x,y,f,0,l))}
  };
  const held=hands(13,-15,84,21,-5,20),above=hands(-3,19,149,21,-1),flat=hands(27,1,0,-6,1),low=hands(14,-18,-36,-13,3);
  const count={count:1,want:65,fn(a,A,x,y,f){SND.play('tap',.64,1+P.ci%4*.11,pan(x))}};
  cut(k.c[0],'点',.43,.083,.164,.22,15,[94,-20],0,[
   key(.073,body(-3,41,-3,68),hands(4,8,79,24,1),{qy:5}),
   key(.121,body(8,38,14,12),flat,{qx:21,qy:0},'q'),
   key(.17,body(6,37,17,8),hands(24,-5,-15,-8,-1),{},'o')
  ],{...count,mv:stepIn(.086,315),thrust:1});
  cut(k.c[1],'拍',.46,.094,.17,.235,16,[93,-48],0,[
   key(.078,body(-3,43,-8,63),above,{cR:-8,pp:14},'o'),
   key(.123,body(9,35,23,8),hands(26,1,5,-10,-3),{cR:8},'q'),
   key(.194,body(7,29,34,-7),low,{px:-21,qx:21},'l')
  ],{...count,mv:stepIn(.103,320)});
  cut(k.c[2],'挑',.47,.082,.166,.235,17,[86,-102],0,[
   key(.07,body(-4,27,27,71),hands(7,-20,-17,5,13),kneel),
   key(.116,body(10,38,9,11),hands(24,0,13,-9,4),{py:0},'q'),
   key(.192,body(5,45,-11,-8),hands(17,15,77,-13,-4),{pp:18},'o')
  ],{...count,mv:stepIn(.09,422)});
  cut(k.c[3],'量',.55,.11,.211,.293,21,[166,-80],1,[
   key(.087,body(-6,42,-6,75),hands(-5,12,162,22,4,0,42),{cR:-16,qy:9}),
   key(.147,body(8,36,17,23),hands(24,0,41,13,-4,0,67),{qy:0,qx:24},'l'),
   key(.211,body(11,31,24,-29),hands(18,-8,-91,-13,8,0,67),{cR:14},'l'),
   key(.306,body(2,34,13,-15),hands(2,-12,-161,-12,3),{},'o')
  ],{...count,mv:stepIn(.13),big:1});
  cut(k.UP,'升',.51,.086,.185,.255,16,[52,-650],1,[
   key(.071,body(-4,25,24,62),low,kneel),
   key(.123,body(10,41,5,21),hands(24,3,27,6,1),{py:0},'l'),
   key(.198,body(6,51,-15,5),hands(11,23,94,-13,-3),{py:4,qy:5,pp:60},'o')
  ],{launch:1,mv:stepIn(.106)});
  cut(k.DN,'压',.49,.086,.181,.258,14,[98,-205],1,[
   key(.075,body(-3,34,14,68),held,{cR:-15}),
   key(.141,body(13,21,45,18,27,25),hands(23,-15,-9,9,-8),{cR:8},'q'),
   key(.209,body(11,19,54,-18),hands(15,-17,-19,3,-11),{pp:54},'o')
  ],{trip:1,low:1,mv:stepIn(.112,430)});
  cut(k.RL,'冲',.5,.07,.173,.271,17,[201,-70],1,[
   key(.051,body(-3,24,36,63),hands(-4,-12,2,8,-10),kneel),
   key(.113,body(12,32,21,11,28,26),hands(26,-8,7,14,-4),{py:0},'q'),
   key(.192,body(8,39,6,18),flat,{},'o')
  ],{thrust:1,mv:stepIn(.071,590)});
  cut(k.A1,'平',.37,.073,.148,.191,13,[70,-121],0,[
   key(.059,body(-3,48,-10,66),held,air),
   key(.109,body(9,47,13,26),flat,{qy:17},'q'),
   key(.168,body(4,48,15,-17),hands(20,-6,-15,-10,5),{},'o')
  ],{air:1,mv:stepIn(.072,330)});
  cut(k.A2,'举',.42,.069,.161,.224,14,[56,-192],1,[
   key(.055,body(-3,46,13,38),low,air),
   key(.109,body(8,48,5,4),hands(24,4,34,6,-8),{py:28},'l'),
   key(.194,body(3,52,-26,-12),above,{qy:14},'o')
  ],{air:1});
  cut(k.A3,'罚',.53,.11,.199,.33,21,[140,780],2,[
   key(.092,body(-5,54,-26,77),above,{...air,rot:-17}),
   key(.147,body(6,49,24,9),hands(25,-3,-28,-8,7),{rot:8},'q'),
   key(.207,body(7,45,33,4),low,{rot:19,qy:32},'o')
  ],{air:1,spike:1});
  charge([key(.14,body(-5,43,-5,74),hands(4,10,96,7,-10,0,0,13,12),{qx:4,qy:26,qp:42})],
   (p,t)=>{p[PX.wr]+=sin(t*16)*2;p[PX.cR]+=sin(t*9)*1.5});
  cut(k.CR,'正',.66,.104,.19,.37,32,[322,-225],2,[
   key(.082,body(-6,45,-20,59),above,{qy:16}),
   key(.139,body(15,33,25,8,28,29),flat,{qy:0},'q'),
   key(.213,body(13,26,32,2),low,{cR:10},'l'),
   key(.319,body(9,28,27,6),low,{},'o')
  ],{mv:stepIn(.107,651),arm:1,slam:1,fn(a,A,x,y,f){tick(x+f*63,y-42,.9,3)}});
  plunge('立',above,hands(13,-13,-90,13,-5),hands(16,-13,-87,13,-4),held,18,28);
  cut(k.in,'记',.43,.056,.141,.215,16,[98,-56],1,[
   key(.046,body(-3,39,7,73),hands(-4,1,119,15,5)),
   key(.096,body(11,34,23,9),flat,{qx:24},'l'),
   key(.164,body(3,42,-4,12),held,{},'o')
  ],{count:1,mv:stepIn(.07,580)});
  cut(k.sp,'天',.86,.161,.308,.54,28,[44,-222],2,[
   key(.132,body(0,22,36,72),hands(-4,-16,-34,19,-4),kneel),
   key(.217,body(12,44,-8,15),hands(24,8,34,-11,1),{py:0,pp:36},'q'),
   key(.3,body(5,51,-24,26),hands(8,25,89,-17,-3),{py:4,qy:6,cR:-11},'l'),
   key(.49,body(-2,45,-10,62),hands(2,19,96,10,11),{py:0,qy:0},'o')
  ],{arm:1,fn(a,A,x,y,f){measure(x,y,f,a.marks||0,1);P.chiN=0;P.chiBeat=-1}})
 }

 /* 笔弓. Loose on release, never on the down edge. Twenty actual arrows.
    Each stays where it struck, then pulls itself out and flies home. */
 {
  const {k,cut,charge,plunge}=school('gong',3,true);
  const FULL=20,STAY=5,ammo=()=>P.gArrows??FULL;
  const aim=(x,y,f)=>{
   const e=ahead(770,x,y,f);
   return e?cl((e.y-e.cy-y)/max(34,(e.x-x)*f),-.48,.48):0
  };
  function reclaim(s,hand){
   if(s.returned)return;
   s.returned=1;s.t=s.l;P.gArrows=min(FULL,ammo()+1);
   gleam(P.x,P.y-61,hand?.81:.5,C_GOLD);
   SND.play(hand?'arrow':'tap',hand?.48:.26,hand?1.31:1.84,pan(P.x));
   if(hand)torn(s,18)
  }
  // the finest arrows cut once more on the way out, whoever pulls them
  function torn(s,dmg){
   if(s.source.q===4){
    FX.ring(s.x,s.y,115,14,.25);
    around(s.x,s.y,81,(e,p)=>{if(!thru_(s.x,s.y,p[0],p[1]))strike(s,e,p,{dmg,kb:dmg>9?[130,-150]:[0,0],heavy:dmg>9?1:0},{dir:sgn(e.x-P.x),after:1})})
   }
  }
  // out of the wood tail first, then round and home: through stone, and hurting no one on the way
  function home(s,h){
   if(!s.back){
    s.back=.001;s.rest=0;s.e=null;s.vx=-cos(s.a)*330;s.vy=-sin(s.a)*330-150;
    FX.ink(s.x,s.y,s.a+PI,3,200,{sp:.6});SND.play('arrow',.2,1.7,pan(s.x));torn(s,5)
   }
   s.back+=h;
   const dx=P.x-s.x,dy=P.y-58-s.y,d=Math.hypot(dx,dy)||1,u=s.back,v=min(420+u*1700,2100),k=1-Math.exp(-h*(3+u*26));
   s.vx+=(dx/d*v-s.vx)*k;s.vy+=(dy/d*v-s.vy)*k;
   let t=Math.atan2(s.vy,s.vx)-s.a;t=Math.atan2(sin(t),cos(t));s.a+=t*(1-Math.exp(-14*h));
   if(d<34+v*h||u>2.5)reclaim(s,0)
  }
  function shoot(x,y,f,d,draw,sp=0,km=1){
   if(!sp&&!ammo())return;
   if(!sp)P.gArrows=ammo()-1;
   else if(km===1){let n_=0;for(const s of shots)if(s.k==='gArrow'&&!s.sp&&s.t<s.l&&!s.back)s.due=(n_++)*.025;}
   const slope=aim(x,y,f),v=(830+draw*500)/Math.hypot(1,slope);
   const q=launch({k:'gArrow',f,x,y,vx:f*v,vy:slope*v,r:sp?30:9,l:sp?.85:1e3,d,draw,sp,km,x0:x,
    a:Math.atan2(slope,f),max:(sp?850:485+draw*260)*(1+(km===1&&!CIZ.past ? .01*af('chang') : 0)),hit:new Set()});
   SND.play('bow',.64+.28*draw,1.22-.36*draw,pan(x));edgeMark(x+f*49,y,q.a,1.03);
   if(sp){FX.ring(x,y,164,20,.26);shove(-f,0,2)}
   else if(draw>=1){P.F.kick({cP:-125,ax:-100});shove(-f,0,1)}
  }
  function looseArrow(a,A,x,y,f){
   const draw=a.chg??.18;
   shoot(x,y-63,f,a.sp?80:3+draw*42,draw,a.sp);
   P.F.gDraw=0
  }
  function lodge(s,e,p,parts){
   s.vx=s.vy=0;s.rest=1;s.r=0;s.due=min(s.due??STAY,STAY);s.a+=.17*sin(ammo()*2.4);
   if(alive(e)){const [x,y]=attach(s,e,p,parts);s.dx=s.x-x;s.dy=s.y-y}
   s.walked=abs(P.x-s.x)>46;
   FX.ink(s.x,s.y,s.a+PI,5,270,{sp:.8});SND.play('arrow',.57,.87,pan(s.x));
   if(s.sp)s.t=s.l
  }
  OWN.gArrow=(s,h)=>{
   if(!s.sp&&P.dead&&s.back){s.t=s.l;return}
   if(s.back||s.due!==undefined&&(s.due-=h)<=0){home(s,h);return}
   if(s.rest){
    const p=anchor(s);
    if(p){s.x=p[0]+s.dx;s.y=p[1]+s.dy}
    else if(s.e)s.e=null;
    if(abs(P.x-s.x)>46)s.walked=true;
    if(s.walked&&!P.dead&&abs(s.x-P.x)<43&&abs(s.y-P.y+47)<69&&!thru_(P.x,P.y-44,s.x,s.y))reclaim(s,1);
    return
   }
   const dx=s.vx*h,dy=s.vy*h,n=Math.ceil(Math.hypot(dx,dy)/6),w=s.sp||s.draw>=1?2:1;
   const x0=s.x-dx,y0=s.y-dy;
   for(let i=1;i<=n;i++){
    const x=s.x-dx*(1-i/n),y=s.y-dy*(1-i/n);
    if(blocked(x,y)||abs(x-s.x0)>s.max){
     s.x=x-dx/n;s.y=y-dy/n;scenery(s,x0,y0,w);lodge(s);return
    }
    for(const e of foes){
     if(!canPin(e)||s.hit.has(e)||!inReach(e,x,e.r+420))continue;
     const parts=e.parts(),p=parts.find(p=>Math.hypot(p[0]-x,p[1]-y)<p[2]+s.r);
     if(!p)continue;
     s.hit.add(e);
     strike(s,e,p,{dmg:s.d,kb:[s.sp?260:85+110*s.draw,-45],heavy:s.sp?3:s.draw>=1?2:0,thrust:1},{dir:s.f,pc:s.sp||s.draw>=1?1:.55});
     if(!s.sp){s.x=x;s.y=y;scenery(s,x0,y0,w);lodge(s,e,p,parts);return}
    }
   }
   scenery(s,x0,y0,w);
   if(s.sp&&Math.random()<h*49)FX.add({s:'drop',x:s.x,y:s.y+rnd(-14,14),vx:-s.f*160,vy:rnd(-54,54),k0:.26,k1:.02,l:.27,vel:1,c:C_GOLD,z:1})
  };
  const amber=HX('#ffcc71'),quill=HX('#95e7db');
  OPT.gArrow=s=>{
   const a=s.a,k=s.sp?1.65:1,v=cos(a)*k,w=sin(a)*k,alpha=cl((s.l-s.t)*5);
   if(s.sp){
    GL.putr(FXS.jet2,s.x-v*75,s.y-w*75,a,1.07,1.26,alpha,C_INK);
    GL.putr(FXS.ring,s.x,s.y,a,.61,.61,alpha,amber)
   }
   const at=(name,x,y,t,h,b,c)=>GL.putr(FXS[name],s.x-v*x-w*y,s.y-w*x+v*y,a+t,k*h,k*b,alpha,c);
   if(!s.rest)at('line',86,0,0,1.27,.96,s.back?quill:C_PAPER);
   const q=s.source?.q;
   if(q===3||q===4){
    const art=flying(),ky=v<0?-k:k,head=flyAlpha(s.x-13*v,s.y-13*w,20*k),tail=flyAlpha(s.x-50*v,s.y-50*w,22*k);
    at('line',32,0,0,.44,2.4,C_INK);at('line',32,0,0,.44,.92,q===3?amber:quill);
    GL.putr(q===3?art.bill:art.fire,s.x,s.y,a,k,ky,alpha*head);
    GL.putr(q===3?art.barbs:art.plume,s.x,s.y,a,k,ky,alpha*tail)
   }else{
    at('line',29,0,0,.59,2.4,C_INK);at('line',29,0,0,.57,.92,amber);
    at('drop',4,0,0,.38,.59,C_INK);at('line',10,0,PI/2,.066,1.54,amber);
    for(const f of [-1,1])at('feather',51,2*f,-f*.27,.32,.42,quill)
   }
   if(s.rest){
    const g=max(ss(.6,.1,s.due),abs(P.x-s.x)<150?1:.35),r=(.23+.07*sin(T*7+s.x))*g;
    at('star',56,0,T,r,r,C_GOLD);at('glow',56,0,0,.36*g,.36*g,quill)
   }
  };
  function quick(){
   const near=nearest(P.x,P.y-48,115,e=>(e.x-P.x)*P.f> -26);
   if(ammo()&&!near){
    begin(k.CR,{g:'CR',chg:.18});P.ci=0
   }else{
    begin(k.c[P.ci%3]);P.ci++;P.ct=1;
    if(!near&&!ammo())SND.play('wood',.46,.72,pan(P.x))
   }
  }
  W3.gong={
   manual:1,
   plain(){
    if(I.hold&&ammo()){
     begin(k.CH,{g:'CH'});P.q=null;P.chg=0;P.sp=0;SND.play('bow',.32,.65,pan(P.x))
    }else quick();
    return true
   },
   hold(){return cl(P.chg/.65)},
   release(c){
    if(c<.235)quick();
    else{begin(k.CR,{keep:1,chg:c,g:'CR'});P.ci=0}
   },
   step(){
    const a=P.act,F=P.F;
    // counted afresh, so an arrow that something else swept away is never lost for good
    let out=0;for(const s of shots)if(s.k==='gArrow'&&!s.sp&&!s.returned)out++;P.gArrows=max(0,FULL-out);
    F.gDraw=a?.g==='CH'?cl(P.chg/.65,.01,1):a?.A.fn===looseArrow&&!a.e1?a.sp?ss(0,.15,a.t):a.chg||.18:0;
    F.gCount=max(0,ammo()-(F.gDraw&&!a?.sp?1:0));
    if(F.gDraw>0){
     const p=F.T,s=aim(P.x,P.y-63,P.f),u=a.g==='CH'?ss(.03,.18,a.t):1;
     p[PX.wr]-=Math.atan(s)/DG*u;
     p[PX.ay]-=s*17*u;p[PX.ly]+=s*19*u
    }
   },
   sure(){return 0},
   echo(x,y,f,l){later(.23,()=>shoot(x,y-63,f,80,1,1,l))}
  };
  const lift=hands(8,6,112,-12,0),hook=hands(21,-3,-20,-10,8),draw=hands(25,2,90,-14,5,0,0,7,4),loose=hands(25,3,82,-22,6);
  cut(k.c[0],'踢',.41,.071,.151,.222,14,[72,-73],0,[
   key(.057,body(-2,41,-9,63),lift,{px:1,py:24,pp:39,qx:4}),
   key(.118,body(6,43,-27,69),hands(-9,-4,136,17,5),{px:47,py:42,pp:-72,qx:2},'q'),
   key(.184,body(4,41,-18,54),lift,{px:35,py:38,pp:-48},'o')
  ],{limb:'FR',mv:stepIn(.087,281),want:56});
  cut(k.c[1],'挂',.48,.074,.18,.232,16,[83,-104],0,[
   key(.062,body(-4,36,4,67),lift,{py:6,qy:7}),
   key(.119,body(11,33,24,8,25,24),hands(24,1,13,-8,-9),{py:0,qy:0},'l'),
   key(.199,body(8,29,29,-16),hands(14,-15,-57,-11,8),{cR:11},'o')
  ],{mv:stepIn(.087,399)});
  cut(k.c[2],'退',.59,.113,.213,.32,23,[264,-170],1,[
   key(.087,body(-4,25,33,69),hands(2,-19,-31,16,8),kneel),
   key(.151,body(12,39,6,9),hands(25,-3,5,-7,4),{py:0},'q'),
   key(.223,body(1,45,-17,-9),hands(16,13,72,-12,-1),{py:8,qy:12},'l'),
   key(.314,body(-7,38,-5,52),lift,{py:0,qy:4},'o')
  ],{mv:[[0,0],[.1,220],[.17,0],[.22,-390],[.31,0]],pierce:1});
  cut(k.UP,'托',.45,.074,.167,.23,15,[50,-650],1,[
   key(.058,body(-3,27,31,64),hook,kneel),
   key(.119,body(11,40,4,8),hands(25,4,26,10,-2),{py:0},'l'),
   key(.183,body(7,48,-17,3),hands(12,21,74,-12,4),{py:5,qy:4},'o')
  ],{launch:1,mv:stepIn(.08,410)});
  cut(k.DN,'扫',.46,.072,.163,.242,15,[96,-185],0,[
   key(.052,body(-3,27,26,56),lift,{px:4,py:11}),
   key(.116,body(8,19,31,73),hands(-12,1,157,18,9),{px:46,py:4,pp:-31,qx:0},'l'),
   key(.189,body(5,22,38,39),hands(7,6,115,19,4),{px:36,py:4,pp:-12},'o')
  ],{limb:'FR',low:1,trip:1,mv:stepIn(.08,360)});
  cut(k.RL,'拨',.47,.066,.186,.257,17,[175,-69],1,[
   key(.052,body(1,26,31,58),hook,kneel),
   key(.122,body(13,31,32,5,23,27),hands(24,1,3,-16,3),{py:0},'l'),
   key(.196,body(7,37,7,-9),lift,{},'o')
  ],{mv:stepIn(.076,540)});
  cut(k.A1,'踏',.36,.06,.143,.19,12,[66,-140],0,[
   key(.043,body(-4,49,-18,51),lift,air),
   key(.099,body(5,51,-29,70),hands(-11,-4,137,18,4),{px:45,py:49,pp:-61,qy:14},'q'),
   key(.163,body(4,49,-21,61),lift,{px:27,py:34},'o')
  ],{air:1,limb:'FR',mv:stepIn(.07,400)});
  cut(k.A2,'扣',.41,.063,.164,.212,14,[74,-156],1,[
   key(.05,body(1,47,15,52),hook,air),
   key(.114,body(8,49,6,12),hands(24,2,31,8,-6),{qy:15},'l'),
   key(.184,body(4,52,-13,-9),lift,{py:25},'o')
  ],{air:1});
  cut(k.A3,'折',.54,.092,.216,.315,21,[113,720],2,[
   key(.081,body(-4,52,-21,61),hands(-7,14,149,15,4),{...air,rot:-16}),
   key(.148,body(11,49,21,13),hook,{rot:21,py:29},'q'),
   key(.229,body(6,47,27,-14),hands(9,-15,-58,-9,6),{rot:30},'o')
  ],{air:1,spike:1});
  charge([key(.129,body(-3,34,8,52),hands(21,0,90,6,3,0,0,7,4),{px:-21,qx:19}),
   key(.65,body(-5,39,-1,75,22,21),draw,{cR:-5,nP:-3},'s')],(p,t)=>{p[PX.ay]+=sin(t*26)*.39*cl(t);p[PX.cP]+=sin(t*8)*.55});
  cut(k.CR,'射',.46,.087,.146,.275,20,[89,-55],1,[
   key(.079,body(-4,38,-2,68,22,20),draw,{cR:-6}),
   key(.126,body(-9,39,-8,73),loose,{cR:-11},'l'),
   key(.225,body(-6,36,0,51),hands(21,1,59,-14,5),{},'o')
  ],{ranged:1,dry:1,fn:looseArrow});
  plunge('刺',lift,hands(11,-16,-82,-5,13),hands(19,-13,-60,-4,11),hook,28,27);
  cut(k.in,'崩',.46,.061,.165,.236,16,[219,-136],1,[
   key(.05,body(-4,32,6,66),hands(-5,0,154,16,7)),
   key(.111,body(11,31,26,19,25,24),hands(25,0,13,15,-1),{},'l'),
   key(.184,body(4,39,-6,11),lift,{},'o')
  ],{mv:stepIn(.082,490)});
  cut(k.sp,'日',.81,.226,.314,.52,18,[220,-136],2,[
   key(.124,body(-6,35,-11,56),hands(17,14,125,3,6,0,0,7,4),{cR:-14}),
   key(.217,body(-7,42,-3,84,23,20),draw,{cR:-4},'q'),
   key(.281,body(-13,37,-16,76),loose,{cR:-15},'l'),
   key(.45,body(-7,35,0,51),hands(18,0,50,-16,8),{},'o')
  ],{fn:looseArrow,ranged:1,dry:1,arm:1})
 }

 /* 砚锤. The head lags the arm, drawing a banked orbit. Speed is integrated
    during winding, carried between strokes and lost to drag or to the ground. */
 {
  const {k,cut,charge,plunge}=school('yanchui',3);
  function pool(x,y,r,second){
   let g=ground(x,y);
   if(g===null||thru_(P.x,y-30,x,g-30)){x=P.x;g=ground(x,y)}
   if(g===null)return;
   zone('ink',x,g,r,2.85);FX.ink(x,g-5,-PI/2,18,540,{sp:2.34,k:1.2});
   for(const f of [-1,1])FX.add({s:'jet1',x:x+f*24,y:g-6,r:f>0?-.14:PI+.14,k0:.16,k1:r/118,ky:.42,ky1:.09,l:.3,c:C_INK,z:1});
   SND.play('splat',.85,.78,pan(x));
   if(second)launch({k:'yStone',x,y:g,r,t:0,l:.79,f:P.f,vx:0,vy:0,d:22})
  }
  OWN.yStone=s=>{
   if(s.t<.55||s.done)return;
   s.done=1;slamFx(s.x,s.y,1.07);shove(0,1,2);SND.play('quake',.8,1.14,pan(s.x));
   around(s.x,s.y-40,s.r,(e,p)=>{if(!thru_(s.x,s.y-41,p[0],p[1]))strike(s,e,p,{dmg:s.d,heavy:2,kb:[105,-240]},{dir:sgn(e.x-s.x),after:1})})
  };
  OPT.yStone=s=>{
   const a=ss(.18,.39,s.t)*(1-ss(.55,.79,s.t)),y=s.y-19-132*(1-ss(.36,.55,s.t));
   GL.putr(FXS.jet2,s.x,y-52,PI/2,.67,.84,a,C_INK);
   GL.putr(FXS.spl0,s.x,y,s.t,.42,.38,a,C_INK);
   if(s.source?.q===4)GL.putr(flying().stone,s.x,y,s.t*1.6-.7,1,1,a*flyAlpha(s.x,y,27));
   else GL.putr(FXS.ringS,s.x,y,-s.t*3,.21,.21,a,C_GOLD)
  };
  function addForce(v){P.yForce=cl((P.yForce||0)+v);P.yLast=T}
  function torque(a){addForce(.21);a.mass=P.yForce}
  W3.yanchui={
   drag(h){if(T-(P.yLast??-5)>.63)P.yForce=max(0,(P.yForce||0)-h*1.65)},
   sure(e,A,o,a){return !o.pj&&a?.mass>.35?1+a.mass*.39:0},
   step(h){
    const a=P.act,F=P.F;
    this.drag(h);
    if(a&&(a.sl||a.n==='PE')&&!a.pool){
     a.pool=1;
     pool(a.n==='PE'?P.x+P.f*26:cl(F.J.tip[0],P.x-134,P.x+134),P.y,a.sp?179:68+47*(P.yForce||0),shen('yanchui'));
     P.yForce=0;F.kick({y:-82,cP:105})
    }
    const target=a?.g==='CH'?P.yForce||0:a?.A.a!==undefined?1:0;
    F.ySpin=lp(F.ySpin||0,target,min(1,h*(target?18:6)))
   },
   hold(h){
    const a=P.act,s=a.rotor||(a.rotor={phase:PI,v:4.8+6*(P.yForce||0),hit:new Set()});
    s.v+=h*(18.5-s.v)*2.9;addForce(h*s.v/16);
    s.phase+=s.v*h;
    if(s.phase>=TAU){s.phase-=TAU;s.hit.clear();SND.play('wh',.46,.7+P.yForce*.41,pan(P.x))}
    if(a.t>.16){
     const j=P.F.J.tip,x=j[0],y=j[1]+j[2]*.24;
     for(const e of foes){
      if(!alive(e)||s.hit.has(e)||!inReach(e,x,e.r+220))continue;
      const p=e.parts().find(q=>Math.hypot(q[0]-x,q[1]-y)<q[2]+21);
      if(!p)continue;
      s.hit.add(e);land_(e,{dmg:5+P.yForce*5,kb:[63,-44],heavy:0},x,y,0,p[3]??1,{pj:1,pc:.23,dir:sgn(x-P.x)})
     }
     if(Math.random()<h*36)FX.add({s:'drop',x,y,vx:-sin(s.phase)*250*P.f,vy:-45,g:720,k0:.17,k1:.04,l:.26,vel:1,c:C_INK,z:1})
    }
    return cl(P.chg/.94)
   },
   echo(x,y,f){later(.69,()=>pool(x+f*82,y,118,0))}
  };
  const tail=hands(-16,-8,184,17,4,0,23),lift=hands(-11,16,132,17,-6),reach_=hands(26,2,7,-15,3),down=hands(19,-4,-18,-12,9);
  cut(k.c[0],'抡',.59,.129,.252,.32,19,[101,-51],1,[
   key(.107,body(-9,28,25,79,24,15),tail,{cR:12,qy:9}),
   key(.158,body(1,34,12,47),hands(12,1,104,8,6,0,68),{qy:0,cR:3},'q'),
   key(.214,body(12,33,28,1,28,25),reach_,{cR:-8},'l'),
   key(.299,body(9,29,31,-29),hands(16,-5,-103,-8,12,0,71),{cR:-15},'o')
  ],{fn:torque,want:95,mv:stepIn(.166,310),ttl:.23});
  cut(k.c[1],'转',.65,.102,.383,.414,22,[105,-84],1,[
   key(.078,body(0,32,8,-28),hands(12,-3,-126,-9,9,0,76),{spin:-34}),
   key(.21,body(-4,32,-9,12),hands(20,2,-37,-16,3,0,71),{spin:-197,px:-9,pp:46,qx:11},'l'),
   key(.337,body(10,33,20,1),reach_,{spin:-357,px:-24,pp:22,qx:24},'l'),
   key(.41,body(6,41,-7,-7),hands(14,15,46,-17,2),{spin:-381},'o')
  ],{fn:torque,big:1,want:87,ttl:.29,mv:stepIn(.227,285)});
  cut(k.c[2],'砸',.82,.176,.284,.481,29,[225,-128],2,[
   key(.119,body(-6,46,-17,73),lift,{qy:10,qp:-18}),
   key(.186,body(3,42,6,36),hands(14,19,83,5,2),{qx:24},'q'),
   key(.244,body(14,25,42,8,28,28),down,{qy:0,qp:0,cR:11},'l'),
   key(.307,body(14,23,46,3,28,28),hands(17,-5,-16,-9,9),{cR:15},'o'),
   key(.451,body(10,25,39,10),down)
  ],{fn:torque,slam:1,arm:1,mv:stepIn(.19,365),want:81,ttl:.28});
  cut(k.UP,'提',.58,.113,.238,.293,18,[37,-636],1,[
   key(.098,body(-5,25,36,76),hands(5,-11,-16,14,4),kneel),
   key(.168,body(10,41,0,12),hands(24,5,24,-11,-5),{py:0},'l'),
   key(.248,body(5,52,-22,-8),hands(6,24,112,-14,-3),{py:5,qy:4,pp:64},'o')
  ],{launch:1,fn:torque,mv:stepIn(.12,320)});
  cut(k.DN,'镇',.64,.145,.254,.37,17,[134,-165],2,[
   key(.119,body(-5,37,-4,66),hands(5,16,71,11,4),{pp:14}),
   key(.204,body(10,25,33,11),down,kneel,'q'),
   key(.294,body(9,22,41,8),hands(18,-7,-13,-13,4),kneel,'o')
  ],{low:1,trip:1,slam:1,fn:torque,mv:stepIn(.164,282)});
  cut(k.RL,'摆',.59,.084,.271,.335,19,[187,-108],1,[
   key(.065,body(-3,26,36,74),tail,kneel),
   key(.157,body(10,27,28,15),hands(22,-4,22,-8,7,0,76),{py:0,pp:32},'l'),
   key(.276,body(5,35,12,-26),hands(6,-5,-152,-14,8,0,75),{},'l')
  ],{big:1,low:1,fn:torque,mv:stepIn(.11,480)});
  cut(k.A1,'摆',.47,.093,.205,.24,16,[85,-123],1,[
   key(.074,body(-3,46,19,62),tail,air),
   key(.143,body(6,48,8,14),hands(25,-2,34,-7,3,0,58),{qy:14},'q'),
   key(.223,body(7,46,12,-19),down,{py:23},'o')
  ],{air:1,fn:torque});
  cut(k.A2,'旋',.52,.082,.281,.301,17,[68,-154],1,[
   key(.066,body(2,47,17,8),down,{...air,spin:-42}),
   key(.2,body(-3,48,-8,20),hands(21,4,-9,-13,2),{spin:-253,qy:15},'l'),
   key(.288,body(4,51,-11,11),reach_,{spin:-369,py:25},'l')
  ],{air:1,big:1,fn:torque});
  cut(k.A3,'沉',.63,.116,.24,.39,24,[110,790],2,[
   key(.093,body(-4,51,-22,51),lift,{...air,rot:-26}),
   key(.167,body(7,48,24,11),hands(21,-3,-23,-12,7),{rot:14},'q'),
   key(.255,body(5,45,37,3),hands(7,-14,-65,-14,8),{rot:19,qy:29},'o')
  ],{air:1,spike:1,fn:torque});
  charge([key(.132,body(-5,32,14,62),hands(-2,9,180,14,-4,0,72),{px:-22,qx:21})],(p,t)=>{
   const a=P.act?.rotor?.phase??PI,u=ss(.01,.17,t),c=cos(a),s=sin(a);
   p[PX.wr]+=wr180(a/DG-180)*u;p[PX.ax]+=c*13*u;p[PX.az]+=s*8*u;
   p[PX.cY]+=23*s*u;p[PX.cR]+=c*8*u;p[PX.x]-=4*c*u;p[PX.y]+=2*s*u
  });
  cut(k.CR,'池',.8,.143,.267,.46,32,[270,-160],2,[
   key(.083,body(-9,43,-18,73),lift,{cR:-9,qy:6}),
   key(.151,body(4,41,12,41),hands(13,15,71,8,4),{qx:24},'l'),
   key(.207,body(14,26,42,6,28,28),down,{qy:0,cR:16},'q'),
   key(.289,body(14,22,49,1,29,29),hands(16,-3,-15,-12,9),{},'o'),
   key(.401,body(10,24,41,6),down)
  ],{slam:2,arm:1,fn:torque,mv:stepIn(.141,380),want:88,ttl:.32});
  plunge('震',lift,hands(12,-13,-86,-12,10),hands(16,-5,-68,-11,8),down,26,31);
  cut(k.in,'撞',.53,.083,.203,.268,18,[138,-96],1,[
   key(.063,body(-3,33,19,74),tail,{pp:29}),
   key(.139,body(12,36,18,16),hands(24,3,22,-9,5,0,74),{qx:26},'q'),
   key(.231,body(7,34,11,-8),reach_,{},'o')
  ],{fn:torque,mv:stepIn(.093,443)});
  cut(k.sp,'海',1.16,.116,.516,.86,19,[32,-34],1,[
   key(.097,body(-6,28,23,56),hands(18,-4,-9,-16,7),{spin:-51}),
   key(.282,body(-2,33,-8,21),hands(24,3,-7,-13,3),{spin:-351,px:-11,pp:39},'l'),
   key(.47,body(3,39,-11,13),reach_,{spin:-703,qy:8},'l'),
   key(.595,body(-4,47,-22,43),lift,{spin:-721,qy:13},'o'),
   key(.694,body(16,24,45,5,31,29),down,{spin:-720,qy:0,cR:15},'q'),
   key(.739,body(14,22,47,5,30,29),hands(16,-2,-16,-12,11),{},'o'),
   key(.86,body(13,25,37,6),down)
  ],{a2:.654,b2:.735,dmg2:43,heavy2:3,kb2:[260,-340],multi:[.116,.35],arm:1,big:1,slam:2,ttl:.26,fn:torque})
 }
}
