'use strict';
// One entry per rig. A row selects the original builder, pose, strip policy,
// landmarks, playback and texture lifetime. Node tools read this same registry.
const HuCast=(()=>{
  const size=1024,pad=4,limit=1500000,version=2;
  const den=(l,k)=>l.boss?.k===k;
  const encounter=(l,k)=>den(l,k)||l.foes?.some(f=>f.k===k);
  const catalogue={
    hu:   {rig:()=>TG,  pose:huForm,   parts:huParts,   joints:huPoints,   shots:'hu',   resident:den, legacy:true},
    fox:  {rig:()=>FX9, pose:foxForm,  parts:foxParts,  joints:foxPoints,  shots:'fox',  resident:den,       mode:foxMode,heat:foxHeat},
    taow: {rig:()=>TW,  pose:taowForm, parts:taowParts, joints:taowPoints, shots:'taow', resident:den,       face:e=>twF(e),mode:e=>!!e.tl,heat:e=>{heat[9]=e.gl_||0}},
    tao:  {rig:()=>TT,  pose:taoForm,  parts:taoParts,  joints:taoPoints,  shots:'tao',  resident:encounter, mode:taoMode,closed:['jaw'],inside:[['7.0','palate',1],['8.0','jaw-floor',-1]]},
    bi:   {pose:biForm,    parts:biParts,    joints:biPoints,    shots:'bi',    resident:encounter, status:true},
    kui:  {pose:kuiForm,   parts:kuiParts,   joints:kuiPoints,   shots:'kui',   resident:encounter, status:true,key:kuiKey,mode:e=>e.maw>.2},
    jiang:{pose:jiangForm, parts:jiangParts, joints:jiangPoints, shots:'jiang', resident:den, status:true,key:jiangKey,twoSided:true},
    qiu:  {pose:qiuForm,   parts:qiuParts,   joints:qiuPoints,   shots:'qiu',   resident:encounter, status:true,key:qiuKey,mode:qiuMode,twoSided:true,closed:Array.from({length:11},(_,i)=>'plate-'+(i+1))},
    sheng:{pose:shengForm, parts:shengParts, joints:shengPoints, shots:'sheng', resident:encounter, figure:true,raw:shengRaw,sub:1,face:e=>e.F.f,key:shengKey,mode:shengMode,closed:shengLow(),twoSided:true,resample:shengBulb,prefix:e=>!shengPen(e.F)},
    xing: {pose:xingForm,  parts:xingParts,  joints:xingPoints,  shots:'xing',  resident:den,       figure:true,raw:xingRaw,sub:1,face:e=>e.F?.f??e.f,mode:xingMode,closed:xingFront(),twoSided:true,ju:true},
    general:{pose:generalForm,parts:generalParts,joints:generalPoints,shots:'general',resident:den,figure:true,raw:generalRaw,sub:1,face:e=>e.F?.f??e.f,mode:generalMode,closed:generalFront(),twoSided:true,ju:true},
    kua:  {pose:kuaForm,   parts:kuaParts,   joints:kuaPoints,   shots:'kua',   resident:den,       figure:true,raw:kuaRaw,sub:1,face:e=>e.F?.f??e.f,key:kuaKey,mode:kuaMode,closed:kuaFrontLayers(),twoSided:true,source:()=>kuaSkin()},
    fei:  {pose:feiForm,   parts:feiParts,   joints:feiPoints,   shots:'fei',   resident:den, status:true,source:()=>feiSkin(),face:()=>1,probe:feiProbe,mode:feiMode,alternate:true,closed:['eye-rim','eye','iris','pupil'],twoSided:true,inside:feiAngles(),sections:{snake:15}},
    chibao:{pose:baoForm,  parts:baoParts,   joints:baoPoints,   shots:'chibao',resident:den, status:true,source:()=>cbSkin(),face:()=>1,key:baoKey,mode:baoMode,twoSided:true,inside:baoAngles(),alternate:true,probe:baoProbe},
    yingzhao:{pose:yzForm,parts:yzParts,joints:yzPoints,shots:'yingzhao',resident:den,status:true,raw:yzRaw,mode:yzMode,twoSided:true,source:()=>yzSkin(),cutout:true},
    dragon:{pose:dragonForm,parts:dragonPartsForPaint,joints:dragonPoints,shots:'dragon',resident:den,status:true,raw:dragonRaw,source:()=>zhuSkin(),face:()=>1,merge:dragonArcs,twoSided:true,inside:dragonTurns()},
    liu:  {pose:xlForm,parts:xlPaint,joints:xlPoints,shots:'liu',resident:den,status:true,source:()=>xlSkin(),face:()=>1,raw:xlRaw,mode:xlMode,resample:xlLow,heat:xlDim,depth:true,twoSided:true,alternate:true,closed:['faces','jaws','mouths','hoods'],inside:Array.from({length:9},(_,i)=>[(80+8*i)+'.0','profile-'+(i+1),0]).concat([['3.0','coil-3-1-turn',1],['3.1','coil-3-2-turn',1]])},
    kun: {pose:kunForm,parts:kunCastParts,joints:kunPoints,shots:'kun',resident:den,status:true,source:()=>kunSkin(),key:kunKey,mode:e=>e.frm?'peng':(e.maw||0)*.62+.02>.10,twoSided:true,alternate:true,inside:[['f1.0','fish-back',1],['f2.0','jaw-turn',1],['p1.0','bird-back',-1],['p2.0','nape',-1]]},
    bingyi:{pose:iceForm,parts:iceParts,joints:icePoints,shots:'bingyi',resident:den,figure:true,raw:iceRaw,sub:1,source:()=>bySheet(),width:2048,face:()=>1,probe:iceProbe,mode:iceMode,merge:iceMerge,facets:true,clip:iceClip,heat:iceLight,twoSided:true,inside:iceAngles()},
  };
  const dragonBody=typeof BUILD==='undefined'?null:BUILD.dragon;
  function dragonForm(k){
    // Straight, closely spaced trail marks leave room for the face at 2048 px.
    // The live trail and its distance sampling stay in long.js.
    return {k,x:0,y:0,a:0,f:1,v:0,t:0,st:'broken',mw:.76,ld:0,eye:0,
      tr:Array.from({length:DN*DS+8},(_,i)=>[-3.1*i,0])};
  }
  function dragonRaw(e,depth,probe,after){
    if(depth===undefined)return dragonBody(e);
    const prev=zhuOn();
    try{
      dragonBody(e);
      // The real renderer smooths the jaw, eyes and roll once per draw.
      // The scanner receives that result on its copy, even on unselected ticks.
      after?.(e);
    }finally{juOff(prev)}
  }
  function dragonArcs(parts){
    // Each repeat emits both end rings. Preserve all offsets and vertices,
    // giving the two copies at each join exactly the same painted address.
    for(const line of [1,2]){
      const start=parts.findIndex(p=>p.line===line);
      if(start<0)continue;
      const a=parts[start],repeat=a.rows-1;
      let n=1;
      while(parts[start+n]?.line===line){
        const b=parts[start+n++];
        a.xyz.push(...b.xyz);a.texcoords.push(...b.texcoords);a.rows+=b.rows;
      }
      parts.splice(start+1,n-1);
      a.rings=Array.from({length:a.rows},(_,i)=>(i-Math.floor(i/(repeat+1)))/(DN-1));
      a.sourceRow=v=>v*(DN-1)+Math.min(n-1,Math.floor(v*(DN-1)/repeat));
    }
  }
  function dragonTurns(){
    return [['1.0','spine',1],['2.0','under-belly',-1],['50.0','palate',1],['51.0','jaw-inside',-1],
      ...['far-fore','near-fore','far-hind','near-hind'].map((name,i)=>[(i+8)+'.0',name+'-turn',1])];
  }
  function dragonPoints(r){
    const center=k=>mid(r(k),r(k,-1)),pts={head:r(50,4),nose:r(50,-1),jaw:r(51),chin:r(51,-1),
      farEye:center(61),nearEye:center(60),farHorn:r(67),nearHorn:r(66),farTip:r(67,-1),nearTip:r(66,-1),
      farWhisker:r(73),nearWhisker:r(72),farEnd:r(73,-1),nearEnd:r(72,-1),tongue:r(53,-1),tail:r('32.4')};
    for(const [i,k] of ['farFore','nearFore','farHind','nearHind'].entries()){
      pts[k]=r(8+i);pts[k+'Bend']=r(8+i,3);pts[k+'Foot']=r(8+i,-1);
    }
    return pts;
  }
  function dragonPartsForPaint({line:m,j}){
    const side=m%2?'far-':'near-';
    if(m===1)return tile('scales',146,960);
    if(m===2)return tile('belly',64,960);
    if(m>=8&&m<=11)return tile(m%2?'near-legs':'far-legs',80,124);
    if(m>=28&&m<=31)return j===3?tile(m%2?'near-paws':'far-paws',44,40):null;
    if(m>=32&&m<=35){
      if(m===32&&j>=4)return tile('tail-'+((j-4)%3+1),26,98);
      return tile((m%2?'near':'far')+'-claws-'+(j+1),22,34);
    }
    if(m===50)return tile('head',218,238);
    if(m===51)return tile('jaw',110,168);
    if(m===52)return tile('throat',86,126);
    if(m===53)return tile('tongue',42,128);
    if(m>=54&&m<=57)return tile(side+'teeth',20,32);
    if(m===58)return tile(['near-features','far-features','nose-tip'][j],40,36);
    if(m===60||m===61)return tile(side+'features',68,52);
    if(m===64||m===65)return tile(side+'brow-'+(j+1),32,94);
    if(m===66||m===67)return j?tile(side+'tines',32,62):tile(side+'horn',56,174);
    if(m===68||m===69)return tile(side+'features',44,70);
    if(m===70||m===71)return tile(side+'mane-'+(j%3+1),38,88);
    if(m===72||m===73)return tile(side+'whisker',24,246);
    if(m===74)return tile('crest-'+(j+1),36,110);
    if(m===75)return tile('beard-'+(j%2+1),28,54);
    // Eyelids, nostrils, ridge and elbow flames, candle and sparks remain live.
    return null;
  }
  // All nine take the foreground resolution at the sitting. The same
  // identity keeps its paint as it enters the front five, falls and fades.
  const xlBody=typeof BUILD==='undefined'?null:BUILD.liu;
  function xlForm(k,side){
    const hs_=Array.from({length:9},(_,i)=>({
      i,s:i,slot:i%5,st:'idle',x:-600+(i%3)*180,y:-700+Math.floor(i/3)*200,
      a:PI,maw:.76,ey:0,fl:0,hd_:1,tn_:((side?.12:1)-.18*.6)/.82
    }));
    return {k,f:1,b0:[0,0],hs_,sitting:true};
  }
  function xlRaw(e,z,probe,after){
    if(z===undefined)return xlBody(e);
    // The real builder updates depth, gaze and hood opening. Work on copies
    // only. A rear hood briefly changes topology as it unfolds.
    const hs_=e.hs_?.map(q=>{
      const h={...q};
      if(!after&&q.slot<0&&q.hd_!==undefined)h.hd_=(q.hd_-.14*.55)/.86;
      return h;
    });
    const prev=xlOn();
    try{xlBody({...e,hs_});after?.({hs_})}finally{juOff(prev)}
  }
  function xlMode(e){
    return e.hs_?.map(q=>{
      if(q.st==='gone')return 0;
      const back=q.slot<0;
      const eye=q.ey===undefined?/tell|bite|sweep|rear|dash/.test(q.st)||e.enr&&!back:q.ey;
      return 1+(back?1:0)+(q.st==='cut'?2:0)+(eye?4:0)+(q.maw>.1?8:0)+(back&&q.hd_>.5?16:0);
    }).join('.');
  }
  function xlLow(p,b){
    // Only the stock rear grids have fewer rows or columns. Both grids
    // sample normalized coordinates along the same topological axes.
    const i=p.line>=80?(p.line-80)%8:-1;
    if(i===-1)return p.cols===10&&p.rows===20&&b.cols===14&&b.rows===39;
    const expected=[[15,10,23,15],[9,5,13,7],[7,3,11,3],[11,3,17,3]][i];
    return !!expected&&expected.every((n,j)=>n===[p.cols,p.rows,b.cols,b.rows][j]);
  }
  function xlDim(){
    // The rear four retain the existing 60% tint. Slot 5 is the same
    // palette as slot 1 on outlines 56 and 106 (see paletteSlot).
    const m=GL.M;
    for(const i of [1,5])scale.set([.6*m.tr,.6*m.tg,.6*m.tb],3*i);
  }
  function xlPaint({line:m,j},e){
    if(m>=1&&m<=3)return tile('coil-'+m+'-'+(j+1),108,190);
    const neck=m<80,i=neck?(m>>3)-1:(m-80)>>3,line=m%8;
    const cut=(layer,w,h)=>tile(layer,w,h,{fx:e.hs_[i].slot<0?6:0});
    if(neck)return line?cut('fin-'+(i+1),28,192):cut('neck-'+(i+1),92,308);
    if(line===0)return cut('faces',176,98);
    if(line===1)return cut('jaws',88,40);
    if(line===2&&!j)return cut('mouths',76,32);
    if(line===3)return cut('hoods',120,54);
    if(line===6&&j%4<2)return cut((j<4?'far':'near')+(j%4?'-tines':'-horns'),24,j%4?34:56);
    return null; // dark locks, the living eyes, tongue, teeth and gold
  }
  function xlPoints(r,side,strips){
    const out={};
    for(let i=0;i<9;i++){
      const n=i+1,m=80+i*8,neck=8+i*8,p=strips.find(q=>q.line===m);
      const tip=(s,t)=>p.xyz.slice(3*(s+t*p.cols),3*(s+t*p.cols+1));
      out['root'+n]=r(neck);
      out['neck'+n]=r(neck,19);
      out['crown'+n]=r(m);
      out['brow'+n]=tip(11,6);
      out['nose'+n]=tip(11,10);
      out['jaw'+n]=r(m+1,-1);
    }
    return out;
  }
  // Fish and bird emit unrelated strips, including several with identical IDs.
  // Both sit in a single atlas, each photographed at its own natural extension.
  function kunKey(m,j,e){return (e.frm?'p':'f')+m+'.'+j}
  function kunForm(k,fish){
    return {...stance(k,true),vx:0,vy:0,frm:fish?0:1,x:fish?0:20,y:fish?0:100,
      maw:.8,hd:0,wv:0,wp:.2,pf:0,pc:0,lg:1,wa:.8,wo:1,fb:0,nk:.25,bs:1.7};
  }
  function kunPoints(r,fish){
    const at=(m,i=0,j=0)=>r((fish?'f':'p')+m+'.'+j,i);
    const eye=mid(at(14),at(14,-1));
    if(fish){
      const p={eye,jaw:at(2),chin:at(2,-1),sail:at(26),chest:at(28),belly:at(30),
        tail:at(33,0,7),lower:at(33,-1),upper:at(33,-1,14),whisker:at(24),barbel:at(24,0,1)};
      for(let i=0;i<KQ.length;i++)p['spine'+i]=at(1,2*i);
      return p;
    }
    const p={eye,tail:at(30,0,1),vent:at(1),neck:at(2),nape:at(2,-1),crown:at(20),
      hook:at(4,-1),beak:at(5,-1),hip:at(44),knee:at(46),foot:at(46,-1)};
    for(const m of [50,80])for(const [i,s] of ['Shoulder','Elbow','Wrist','Hand'].entries())
      p[(m===50?'near':'far')+s]=at(m,(i+1)*2);
    return p;
  }
  function kunCastParts({line:m,j},e,count){
    const fixed=(layer,w,h)=>tile(layer,w,h,{fixed:true});
    const side=m%2?'far-':'near-';
    if(!e.frm){
      // KQ is one articulated loft. Preserve the original longitudinal UV
      // through all thirteen intervals from the nose to the tail.
      if(m===1)return fixed('fish',322,640);
      if(m===2)return fixed('jaw',106,128);
      if(m===3||m===4)return fixed(m===3?'gum':'palate',62,92);
      if(m===19||m===20)return j?null:tile(side+'fish-brow',18,72);
      if(m===23||m===24)return tile(side+(j?'barbel':'whisker'),12,j?94:126);
      if(m===26)return fixed('median-'+(j%3+1),22,84);
      if(m===27||m===28)return fixed(side+'fin-'+(j%4+1),24,110);
      if(m===29||m===30)return fixed(side+'fin-'+(j%4+1),18,46);
      if(m===31)return fixed('median-'+(j%3+1),16,48);
      if(m===33)return fixed('fan-'+(j%4+1),24,Math.abs(j-7)>4?176:126);
      return null; // teeth, lip, lit eyes and gill strokes
    }
    if(m===1)return fixed('bird',146,188);
    if(m===2)return fixed('neck',78,136);
    if(m===3)return fixed('head',98,84);
    if(m===4||m===5)return tile(m===4?'hook':'beak',42,68,{shift:true});
    if(m===17||m===18)return tile(side+'face',16,54);
    if(m>=20&&m<=24)return fixed('crown-'+(m-19),18,92);
    if(m>=30&&m<=35)return fixed('train-'+(m-29+6*j),30,214);
    if(m===43||m===44)return tile(side+'thigh',42,64);
    if(m===45||m===46)return j?null:tile(side+'shin',20,56);
    if(m<50)return null;
    const base=m<80?50:80,wing=m<80?'near-':'far-';
    if(m===base){count[m]=0;return tile(wing+'arm',44,190,{shift:true})}
    if(m>base+13)return null; // wrist ornaments
    // IDs repeat within each rank. Interleave the vanes to expose their roots.
    const i=count[base]++;
    if(i<11)return tile(wing+'flight-'+(i%4+1),28,184);
    if(i<22)return tile(wing+'flight-'+(i%4+1),24,120);
    if(i<32)return tile(wing+'covert-'+((i-22)%2+1),18,68);
    if(i<42)return tile(wing+'band-'+((i-32)%2+1),16,42);
    return tile(wing+'edge-'+((i-42)%2+1),14,28);
  }
  // Only the above-ice pair. The rider, the silhouette under the floor and
  // the shattered dragons in phase two all retain their original materials.
  function iceForm(){
    const D=[byNew(0,0,0,1),byNew(1,0,-230,1)];
    for(const d of D)d.m=.74;
    return {D,f:1};
  }
  function iceProbe(e){
    return {D:e.D.map(d=>({...d,B:Array.from({length:BYN},()=>({}))}))};
  }
  function iceRaw(e){
    const q=byOn(),leg=UVS.byLeg;
    try{for(const d of [e.D[1],e.D[0]])if(!d.gone)byWyrm(e,d)}
    finally{juOff(q);if(leg)UVS.byLeg=leg;else delete UVS.byLeg}
  }
  function iceMode(e){
    // Only the number of omitted (unpainted) spines changes the next offset.
    return e.D.map(d=>{
      if(d.gone)return '-';
      let skip=0;
      for(let i=1;i<BYN-2;i++)if((Math.abs(i-(d.k0??BYK)-.4)-1.7)/1.4<.05)skip++;
      return [skip,d.m>.08,5.2*.80*(d.k||1)*(1-(d.bk||0))>2].join(',');
    }).join('/');
  }
  function iceClip(e){
    // Mirror the upper byDip pass, including the lip of each opening.
    if(!e.D.some(d=>!d.gone&&d.B.some((b,i)=>b.y+b.r+(i>BYN-4?78:0)>e.gy)))return;
    const a=e.act,holes=a&&(a.k==='qian'&&a.go||a.k==='come'||a.k==='turn'&&a.up);
    return (x,y)=>{
      const u=e.gy-y;
      if(!holes||u>=54)return u+3;
      let d=-1000;
      for(const q of e.ho)d=Math.max(d,126-Math.abs(x-q.x));
      return Math.min(u+3,d);
    };
  }
  function iceLight(e){
    heat[0]=e.D[0].gl;heat[1]=e.D[1].gl;
  }
  function iceParts({line,j}){
    const m=line%90;
    // Each dragon owns separate tiles. Both are laid out straight, pink
    // above jade, on the same working sheets.
    if(m===1)return tile('scales',120,910,{flow:true});
    if(m===5)return tile('belly',48,738);
    if(m>=10&&m<=13&&j<28)return tile('leg-'+(m%2?'far':'near'),40,78);
    if(m===20)return tile('head',104,146);
    if(m===21)return tile('jaw',54,120);
    if(m===32||m===33)return tile('antler-'+(m===32?'near':'far'),j<24?18:12,j<24?116:46);
    if(m===36)return tile('whisker-'+(j?'far':'near'),8,114);
    return null;
  }
  // byF emits four independent vertices per flat facet, including duplicate
  // edges. Gather these *indices*, never weld positions/normals. Adjacent
  // plates share paint coordinates even where their geometric rims overlap.
  function iceMerge(parts){
    const groups=new Map(),rest=[];
    for(const p of parts){
      if(!p.paint||!p.flat){rest.push(p);continue}
      const m=p.line%90,start=m===32||m===33?p.j>=34?34:p.j>=24?24:0:0;
      const key=p.line+'.'+start;
      if(!groups.has(key))groups.set(key,[]);
      groups.get(key).push(p);
    }
    // A taper has far fewer source pixels at the tip. Narrow its UV band
    // to that diameter, keeping both ends of each facet at the same scale.
    const width=(m,i,n)=>{
      if(m===1||m===5)return Math.min(1,byR(i+1)/27);
      if(m===20)return [1,1,1,1,.85,.8,.8,.55,.13][i];
      if(m===21)return [1,1,.9,.72,.24][i];
      if(m>=32)return i===n-1?.32:1-i/n*.6;
      return 1;
    };
    const axis=(i,n)=>Math.ceil(i/2)/n;
    const source=n=>v=>{const t=v*n;return t+Math.min(n-1,Math.floor(t))};
    for(const [key,faces] of groups){
      const first=faces[0],m=first.line%90,C=m===1?10:m===5?3:m===20?8:m>=32?first.j?5:6:7,R=faces.length/C;
      if(!Number.isInteger(R))throw Error('Ice facet count '+key);
      const p={...first,key,cols:2*C,rows:2*R,xyz:[],texcoords:[],indices:[],
        rings:Array.from({length:2*R},(_,j)=>axis(j,R)),sourceRow:source(R)};
      const widths=Array.from({length:R},(_,j)=>width(m,j,R)),fromU=source(C);
      p.column=(i,j)=>.5+(axis(i,C)-.5)*widths[j>>1];
      p.sourceCol=(u,v)=>fromU(Math.min(1,Math.max(0,.5+(u-.5)/widths[Math.min(R-1,Math.floor(v*R))])));
      if(first.paint.flow)p.tint=BYQ[first.line===1?0:1][1]; // remove the moving pulse from the guide
      for(let j=0;j<2*R;j++)for(let i=0;i<2*C;i++){
        const f=faces[(j>>1)*C+(i>>1)],b=(j&1)*2+(i&1);
        p.indices.push(f.offset+((j&1)?b^1:b));
        p.xyz.push(...f.xyz.slice(3*b,3*b+3));
        p.texcoords.push(...f.texcoords.slice(2*b,2*b+2));
      }
      rest.push(p);
    }
    parts.splice(0,parts.length,...rest);
  }
  function icePoints(){
    const points={};
    for(const d of iceForm().D){
      const k=d.i?'rose':'jade',p=byAt(d).p;
      points[k+'Eye']=p(42,19,-24.5);
      points[k+'Jaw']=p(6,-12,0);
      points[k+'Antler']=p(-2,32,-14);
      points[k+'Whisker']=p(116,3,-15);
      for(const [name,i] of [['Neck',0],['Saddle',BYK],['Fore',BYK+5],['Hind',BYK+17],['Tail',BYN-1]])
        points[k+name]=Array.from(d.p.slice(3*i,3*i+3));
    }
    return points;
  }
  function iceAngles(){
    return ['jade','rose'].flatMap((n,i)=>[[1,'ridge',1],[20,'brow',-1],[5,'keel',-1],[21,'chin',1],
      [32,'near-horn',1],[33,'far-horn',1]].map(
      ([m,name,sign])=>[(i*90+m)+'.0',n+'-'+name,sign]));
  }
  function stance(k,open){
    return {k,x:0,y:0,hx:0,sc:SCx(k),f:1,gr:true,vx:64,vy:0,gp:.09,
      sq:{x:0,y:1},maw:open?.84:.03,hd:.08,st:'idle'};
  }
  function huForm(k,open){
    const e={k,x:0,y:0,hx:0,sc:SCx(k),f:1,gr:true,vx:64,vy:0,gp:.09,
      sq:{x:0,y:1},maw:open?.84:.03,wa:95,wo:1,hd:.08,st:'idle'};
    e.tail=[[-45,47],[-53,48],[-61,51],[-67,56],[-71,63]].map(([x,y])=>wolfAt(e,x,y,0));
    return e;
  }
  function foxForm(k,open){return {...stance(k,open),tu:.65,fn:.85}}
  function taowForm(k,open){
    const e=stance(k,open);
    e.tl=twAim(e);
    return e;
  }
  function taoForm(k,open){
    const e=stance(k,open);
    e.hd=.42;
    if(open)Object.assign(e,{maw:1.94,ck_:.90,tg_:1});
    e.tail=[[-44,49],[-52,52],[-59,56],[-65,62],[-70,70]].map(([x,y])=>wolfAt(e,x,y,0));
    return e;
  }
  function biForm(k,open){return {...stance(k,open),hd:-.04,wa:115,wo:1}}
  function kuiForm(k,open){return {...stance(k,open),hd:.22,vx:0}}
  function jiangForm(k,open){return {...stance(k,open),vx:0,we:.54,wo:1}}
  // Photograph each plate in the wheel. Its four columns run nose to tail
  // and nine rows cross the flanks, transposed relative to a loft's UV.
  function qiuForm(k,open){return {...stance(k,open),cu:open?0:1,hd:.12,vx:84}}
  function qiuPoints(r,open,strips){
    if(!open){
      const points={wheel:qAt(qiuForm('qiu',false),0,26,0)};
      for(const p of strips)if(p.paint?.transpose){
        // Midpoint of the two central vertices on the outer ridge.
        const i=3*((p.rows>>1)*p.cols+(p.cols>>1));
        points[p.paint.layer]=mid(p.xyz.slice(i-3,i),p.xyz.slice(i,i+3));
      }
      return points;
    }
    return {tail:r(10),hip:r(4),hindPaw:r(4,-1),shoulder:r(5),forePaw:r(5,-1),neck:r(12),
      head:r(12,-1),beak:r(14),jaw:r(15),eye:mid(r(45),r(45,-1)),ear:r(48),farEar:r(49)};
  }
  function qiuMode(e){
    const c=e.cu||0,head=ease3(cl(c))<.72,legs=1-cl(c*1.5)>.05;
    return (e.cn>0||e.pl>.3?1:0)|(legs?e.bel>.35?4:2:0)|(head?8:e.shut&&!e.act?16:0);
  }
  function qiuKey(m,j,e){return m+'.'+(m>=2&&m<=5&&j>=2?clawIndex(j,e):j)}
  function qiuParts({line:m,j},e){
    if(m===1)return tile('body',330,240,{fixed:true});
    if(m>=20&&m<=25)return tile('plate-'+(m-19+6*j),328,92,{fixed:true,transpose:true});
    // Keep ink ridges, hot seams, cloud curls, tail bars and the live
    // owl pupils (including the peeking eye) on their own dynamic strips.
    if(m>=30&&m<=33||[9,11,36,40,43,44,45,46].includes(m))return null;
    if(m>=2&&m<=5){
      const side=m<=3?'far':'near';
      if(!j)return tile(side+'-legs',114,100);
      if(j===1)return tile(side+'-paws',70,72);
      return tile(side+'-claws-'+(clawIndex(j,e)-1),20,38);
    }
    if(m===10)return tile('tail',134,276);
    if(m===12)return tile('neck',150,104,{fixed:true});
    if(m===13)return tile('head',232,184,{fixed:true});
    if(m===14||m===15)return tile(m===14?'beak':'jaw',78,m===14?152:122);
    if(m===41||m===42)return tile(m===41?'near-eye':'far-eye',128,64);
    if(m===47)return tile(j?'near-brow':'far-brow',28,94);
    if(m>=48&&m<=51)return tile((m%2?'far':'near')+(m<50?'-ear':'-inner'),m<50?92:44,m<50?236:174,{shift:m<50});
    throw Error('Unknown qiu strip '+m+'.'+j);
  }
  // The writing fist and its open counterpart have different meshes. Shoot
  // them separately, and keep the player-dependent weapons after the body.
  function shengForm(k,open){
    const F=new Figure(k,open?'brush':'none','lang',0);
    F.lw=0;F.wl=9;F.mo=open?.80:.06;
    F.snap(G2(open?{...APU,nY:58,cY:34,aa:48,ar:0,wr:0,wt:0,ax:31,ay:1,az:14}
      :{...APQ,nY:40,ax:18,lx:-10,px:-22,qx:-14,qz:-20}));
    F.solve();F.tl=F.wd.slice();
    return {k,x:0,y:0,f:1,maw:F.mo,F};
  }
  function shengLow(){
    return ['tail','tail-tip','far-leg','near-leg','far-shag-1','far-shag-2',
      'near-shag-1','near-shag-2','near-shag-3','far-foot','near-foot','toes-1','toes-2','toes-3','toes-4',
      'far-arm','far-fringe-1','far-fringe-2','far-fringe-3','far-fringe-4',
      'far-hand','far-fingers-1','far-fingers-2','far-fingers-3','far-fingers-4'];
  }
  // Raising the gourd swaps the 11- and 12-sided bulbs. Match by size.
  // Each polygon still spans a full turn in its own tile.
  function shengBulb(p,meta){
    return p.line===50&&p.rows===meta.rows&&(p.cols===12&&meta.cols===13||p.cols===13&&meta.cols===12);
  }
  function shengPoints(r,open){
    const center=key=>mid(r(key),r(key,-1));
    return {hip:mid(r(2),r(5)),nearKnee:r(5,6),farKnee:r(2,6),nearAnkle:r(5,-1),farAnkle:r(2,-1),
      tail:r(10),nearShoulder:r(13),nearElbow:r(13,8),nearWrist:r(13,-1),farShoulder:r(12),farElbow:r(12,8),farWrist:r(12,-1),
      head:center(30),nearEye:center('38.4'),farEye:center(38),jaw:center(35),nearEar:r('32.10'),farEar:r(32),
      gourd:center('50.1'),knot:r(53),...(open?{brushEnd:r('40.7'),tip:r(42,-1)}:{})};
  }
  function shengPen(F){return F.wp==='brush'&&F.pen==='lang'&&!F.hideW&&!F.pin}
  function shengRaw(e,z=0,probe=false){
    // The draw pass advances the swinging gourd. Never advance it twice
    // on a cache miss. Leave copied weapons outside the painted range.
    const F=probe?Object.assign(Object.create(e.F),{gw_:e.F.gw_?.slice()}):e.F;
    if(probe&&!shengPen(F))F.hideW=true;
    F.build(z);
  }
  function shengMode({F}){
    return (F.wp==='brush'?1:0)|(shengPen(F)?2:0)|(F.mo>.18?4:0)|(F.bk>=.7?8:0)|
      (F.drk>.05||F.puf?16:0)|(F.dk?32:0);
  }
  function shengKey(m,j,{F}){
    // In apeBody the cross product swaps finger, toe and ear tuft order.
    if(F.f<0){
      if(j>0&&j<=4&&(m===3||m===4||m===16||m===17&&F.wp!=='brush'))j=5-j;
      if(m===32&&j%10)j=j<10?10-j:30-j;
    }
    if(m===17&&F.wp!=='brush')return 'hand.'+j;
    if(m===36&&!(F.mo>.18))return 'lips';
    if(m===37&&!(F.mo>.18))j+=7; // nostrils follow seven optional teeth
    if(m===38&&F.bk>=.7&&j>=2)j+=2;
    if(m===50&&F.dk)j=1-j; // the large bulb is emitted first when drinking
    return m+'.'+j;
  }
  function shengParts({line:m,j,key},{F}){
    const fixed={fixed:true};
    if(m===10)return tile('tail',96,310);
    if(m===11)return tile('tail-tip',64,126);
    if(m===5&&j===5)return tile('body',248,192,fixed);
    if(m===2||m===5){
      const side=m===2?'far':'near';
      return j?tile(side+'-shag-'+(1+(j-1)%(m===2?2:3)),28,46):tile(side+'-leg',140,158);
    }
    if(m===3||m===4)return j?tile('toes-'+j,24,42):tile(m===3?'near-foot':'far-foot',70,82);
    if(m===6)return tile('chest',162,148,fixed);
    if(m===7)return tile(j?'near-hip':'far-hip',48,44,fixed);
    // At this camera angle the four rows overlap by 4, 4, 5 and 5 tufts.
    if(m>=20&&m<=23)return tile('mantle-'+(m-19)+'-'+(1+j%(m<22?4:5)),36,90);
    if(m===12||m===13)return tile(m===12?'far-arm':'near-arm',138,174);
    if(m===28||m===29)return tile(m===28?'far-fringe-'+(1+j):'near-fringe',36,62);
    if(m===17&&F.wp==='brush')return j?tile('grip-'+(1+(j-1)%2),40,36):tile('writing-hand',106,78);
    if(m===16||m===17){
      const side=m===16?'far':'near';
      return j?tile(side+'-fingers-'+(1+(j-1)%(m===16?4:2)),26,50):tile(side+'-hand',76,56);
    }
    if(m===30)return tile('head',196,132,fixed);
    if(m===31)return tile('ruff-'+(1+j%3),32,54);
    if(m===32){
      if(!(j%10))return tile(j?'near-ear':'far-ear',122,82);
      // Interleaved tufts on the foreshortened rim need four exposures.
      const layer=[0,1,2,1,2,1,3,4,3,3,0,1,1,2,1,2,1,2,1,2][j];
      return tile('ear-hair-'+layer,22,30);
    }
    if(m===33){
      if(j<2)return tile('ear-pink',82,56);
      if(j===2)return tile('mask',166,108,fixed);
      return j<5?tile('sockets',80,60,fixed):null; // animated blush, puff
    }
    if(m===34)return j===6?tile('muzzle',108,66,fixed):tile('ear-down-'+(1+j%2),20,32);
    if(m===35)return tile('jaw',96,62,fixed);
    if(m===36)return key==='lips'?tile('lips',20,64):tile('mouth',76,54,fixed);
    if(m===37){
      const i=F.mo>.18?j:j+7;
      if(i>=7)return tile('nose',30,28,fixed);
      return i<4?tile(i%2?'lower-fangs':'upper-fangs',18,36):tile('teeth',18,16,fixed);
    }
    if(m===38){
      const i=F.bk>=.7?j%2:j%4;
      return i<2?tile(i?'irises':'eyes',i?44:54,i?34:42):null; // pupil and catchlight
    }
    if(m===39)return tile('brows',34,60);
    if(m===40&&j<7)return tile('crest-'+(j+1),32,68);
    if(m===50)return key==='50.1'?tile('gourd',140,102):tile('gourd-top',92,66);
    if(m===51)return tile('stopper',32,32);
    if(m===52)return tile('knot',32,106,fixed);
    if(m===53)return tile('ribbon',34,76);
    if(m===54)return tile('strap',38,288,fixed);
    if(m===40)return tile('brush',44,354);
    if(m===41)return tile('ferrule',54,46);
    if(m===42)return tile('bristles',86,154);
    if(m===43)return tile('finial',44,40);
    throw Error('Unknown sheng strip '+m+'.'+j);
  }
  // Pose the same Figure and IK used by xingBody. Keep just the inputs in
  // parts.json. In the second exposure both the hips and chest face +Z.
  function xingForm(k,side){
    const yaw=side?0:90,maw=side?.12:.96;
    // A slight hip angle exposes the flat upper facets of the nine-sided boots.
    const angles={x:0,y:40,hY:side?8:90,hP:0,cY:yaw,cP:0,nY:yaw,aa:-90,ar:18,wr:176,wt:0,
      ax:side?-20:-32,ay:0,az:side?9:0,gw:0,lx:side?22:32,ly:-16,lz:side?-9:0,la:0,lt:0,
      px:-14,pz:side?6:5,qx:16,qz:side?-6:5};
    return {k,f:1,maw,angles};
  }
  function xingRaw(e,z=1200){
    let F;
    if(e.F){
      // Cloth.mesh writes normals. The diagnostic pass needs the silhouette
      // but must not change any live cloth data, including its scratch space.
      F=Object.create(e.F);
      F.cl=e.F.cl.map(c=>Object.assign(Object.create(c),{nm:new Float32Array(c.nm.length)}));
    }else{
      F=new Figure(e.k,'ganqi','lang',0);
      Object.assign(F,{wl:74,wg:13,mo:e.maw,hideW:1});
      F.snap(pose(e.angles));
      F.update(1/120,0,0,e.f,F.T,{wind:0});
    }
    const prev=juOn();
    try{xingBody(F,z)}finally{juOff(prev)}
  }
  function xingMode(e){
    const F=e.F;
    return F?[F.mo>.25,!!F.noaxe,!!F.nodun,!!F.hideW,F.crk||0].join(','):e.maw>.25;
  }
  function xingFront(){
    return ['breast','eyes','upper-lids','lower-lids','brow-1','brow-2','brow-3',
      'nose','nostrils','mouth','tongue','upper-teeth','lower-teeth','lips','tusks',
      'whiskers-1','whiskers-2','beard-1','beard-2','beard-3'];
  }
  function xingPoints(r){
    return {hip:r(5,18),chest:r(5,8),neck:r(5),bone:mid(r(7),r(7,-1)),
      leftEye:mid(r('51.2'),r('51.2',-1)),rightEye:mid(r(49),r(49,-1)),
      nose:mid(r('5.3'),r('5.3',-1)),mouth:r(60),lip:r('61.1'),
      axeShoulder:r(11),axeElbow:r(11,8),axeFist:r(11,-1),
      shieldShoulder:r(10),shieldElbow:r(10,8),shieldFist:r(10,-1),
      nearHip:r(1),nearKnee:r(1,6),nearAnkle:r(1,-1),farHip:r(2),farKnee:r(2,6),farAnkle:r(2,-1)};
  }
  function xingParts({line:m,j}){
    const fixed=(name,w,h,fx)=>tile(name,w,h,{fixed:true,fx});
    // The first 61..64 are the greaves and knees. The same line IDs
    // reappear on the lips, teeth, tusks and whiskers later in the pass.
    if(m===1||m===2)return tile(m===1?'near-leg':'far-leg',164,234);
    if(m===3||m===4)return tile(m===3?'near-boot':'far-boot',88,116);
    if(!j&&(m===61||m===62))return tile(m===61?'near-greave':'far-greave',116,56);
    if(!j&&(m===63||m===64))return fixed(m===63?'near-knee':'far-knee',76,68);
    if(m===5)return !j?fixed('body',424,268):j<3?fixed('breast',132,108):fixed('nose',68,56);
    if(m===6||m===7)return fixed(m===6?'neck':'bone',m===6?98:44,m===6?52:36);
    // The eye on the right is followed by two lids on 51, then the
    // other eye. Later 49/51 are the shield rim and procedural cracks.
    if(m===49&&!j||m===51&&j===2)return fixed('eyes',148,106,5);
    if(m===51&&j<2||m===53)return tile(j?'lower-lids':'upper-lids',106,54);
    if(m===54)return tile('brow-'+(j%3+1),46,110);
    if(m===55)return fixed('nostrils',24,18);
    if(m===60)return j?fixed('tongue',98,56):fixed('mouth',214,76);
    if(m===61)return tile('lips',36,282);
    if(m===62)return tile(j%2?'upper-teeth':'lower-teeth',30,42);
    if(m===63)return tile('tusks',42,80);
    if(m===64)return tile('whiskers-'+((j-1)%2+1),34,132);
    if(m===65)return tile('beard-'+(j%3+1),32,90);
    if(m===66)return fixed('belt',298,42);
    if(m===10||m===11){
      const side=m===11?'axe':'shield';
      return j?fixed(side+'-shoulder',110,92):tile(side+'-arm',154,194);
    }
    if(m===67||m===68)return tile(m===68?'axe-cuff':'shield-cuff',126,74);
    if(m===69||m===70)return tile(m===70?'axe-band':'shield-band',124,34);
    if(m===14||m===15)return j?tile(j===5?'thumbs':'fingers',34,30):tile('fists',94,76);
    // Neck flames, weapons, cracks and two-sided cloth keep the giant atlas.
    if(m===56||m===22||m===23||m>=40&&m<=49||m===51)return null;
    throw Error('Unknown xing strip '+m+'.'+j);
  }
  // The rear four hands obey the same sixAt solver as the active weapons.
  // Only the dressing room has empty grips, to keep the scale of the face.
  function generalForm(k,side){
    const yaw=side?0:90;
    const angles={x:0,y:40,hY:side?12:90,hP:0,cY:yaw,cP:0,nY:yaw,nP:0,
      aa:-90,ar:18,wr:176,wt:0,ax:side?-20:-32,ay:0,az:side?9:0,gw:0,
      lx:side?22:32,ly:-16,lz:side?-9:0,la:0,lt:0,
      px:-14,pz:side?6:5,qx:16,qz:side?-6:5};
    return {k,f:1,maw:.86,angles};
  }
  function generalRaw(e,z=1200){
    let F;
    if(e.F){
      F=Object.create(e.F);
      F.cl=e.F.cl.map(c=>Object.assign(Object.create(c),{nm:new Float32Array(c.nm.length)}));
    }else{
      F=new Figure(e.k,'glaive','lang',0);
      Object.assign(F,{wl:106,wg:9,mo:e.maw,hideW:1});
      F.snap(pose(e.angles));
      F.update(1/120,0,0,e.f,F.T,{wind:0});
      for(const o of sixOf(F))o.off=1;
    }
    const prev=juOn();
    try{chiBody(F,z)}finally{juOff(prev)}
  }
  function generalMode({F}){
    // Parried weapons move from between the arms to a list after the arms.
    return F?[F.mo>.1,!!F.hideW,F.six?.map(o=>+!!o.off).join(''),F.fell?.map(d=>d.i).join('')].join('/'):null;
  }
  function generalFront(){
    return ['body','near-leg','far-leg','forehead','jaw','emblem','emblem-eyes','emblem-nose','buckle','horns','bands','ears','gem',
      'nostrils','ring','tusks','mane-1','mane-2','mane-3','mane-4','mane-5','mane-6'];
  }
  function generalPoints(r){
    const center=k=>mid(r(k),r(k,-1)),pts={
      hip:r(5,14),chest:r(5,4),head:r(6,6),muzzle:r(6,-1),jaw:r(8),chin:r(8,-1),
      rightHorn:r(42),leftHorn:r('42.1'),rightTip:r(42,-1),leftTip:r('42.1',-1),
      crest:r(44),gem:center('45.4'),ring:mid(r(37),r(37,7)),buckle:center(67),
      nearHip:r(1),nearKnee:r(1,6),nearAnkle:r(1,-1),farHip:r(2),farKnee:r(2,6),farAnkle:r(2,-1)};
    for(let i=0;i<4;i++)pts['eye'+(i+1)]=center('39.'+(2*i));
    for(const [i,m] of [11,10,52,53,54,55].entries()){
      pts['shoulder'+(i+1)]=r(m);pts['elbow'+(i+1)]=r(m,8);pts['fist'+(i+1)]=r(m,-1);
    }
    return pts;
  }
  function generalParts({line:m,j}){
    const fixed=(name,w,h,fx,shift=false)=>tile(name,w,h,{fixed:true,fx,shift});
    const across=(name,w,h,fx)=>fixed(name,w,h,fx,true);
    if(m===1||m===2)return tile(m===1?'near-leg':'far-leg',136,176,{shift:true});
    if(m===3||m===4)return fixed('hooves-1',86,44);
    if(!j&&(m===73||m===74))return fixed('hooves-2',86,44);
    if(!j&&(m===61||m===62))return tile('greaves',64,36);
    if(!j&&(m===63||m===64))return across('knees',48,38);
    if(m===5)return fixed('body',336,204);
    if(m===66)return across('belt',168,28);
    if(m===67&&!j)return across('buckle',42,30);
    // Stare on the breastplate, then mane, crest gem and main glaive.
    if(m===45&&j<4)return tile('emblem',32,44);
    if(m===46&&j<3)return j===2?tile('emblem-nose',32,44):across('emblem-eyes',36,26);
    if(m===6)return across('forehead',198,146);
    if(m===8)return across('jaw',96,64);
    if(m===60&&j===6)return fixed('throat',64,52);
    if(m===62)return tile((j-1)%3?'teeth-'+(j<4?1:2):'tusks',18,32);
    if(m===64)return tile('beard-'+((j-1)%3+1),20,48);
    if(m===9)return across('nostrils',18,14);
    if(m===37)return tile('ring',18,76,{shift:true});
    if(m===38)return across('socket-'+(j+1),36,26);
    if(m===39)return j%2?across('pupil-'+((j+1)/2),18,16):across('eye-'+(j/2+1),44,36,5);
    // 40..44 recur on the glaive. Only the first occurrences belong to the head.
    if(m===40&&j<4)return tile('brow-'+(j+1),32,56,{shift:true});
    if(m===41&&j<2)return tile('ears',42,50,{shift:true});
    if(m===42&&j<2)return tile('horns',60,126);
    if(m===43&&j<4)return tile('bands',62,22);
    if(m===44&&!j)return tile('crest',36,56);
    if(m===45&&j===4)return across('gem',24,20);
    if(m===46)return tile('mane-'+((j-3)%6+1),26,62,{shift:true});
    // Six arms and hands. On 61 the first strip is a greave.
    if(m===10||m===11)return tile('arm-'+(12-m),114,140);
    if(m>=52&&m<=55)return tile('arm-'+(m-49),80,98,{shift:m!==54});
    if(m===14||m===15||m>=58&&m<=61){
      const finger=m===61?j-1:j;
      return finger?tile(finger===5?'thumbs':'fingers-'+(finger%2+1),14,12,{shift:true}):tile('fists',44,32,{shift:true});
    }
    if(m===67||m===68)return tile('cuffs',74,34,{shift:true});
    // Two pairs of shoulder caps share strip IDs, and follow the split hooves.
    if(m>=71&&m<=74){
      const i=j-(m>=73?1:0);
      if(i%2)return null; // narrow gold rims
      const right=m===74||i===2,level=m-(right?72:71)+1;
      return tile((right?'near-':'far-')+'plate-'+level,138,76,{shift:true});
    }
    if(m===77||m===78){
      if(j<7)return null; // hoof fringe
      if(j===7)return tile('bracers',82,38);
    }
    if(m===76&&!j||m===79)return tile('bracers',82,38);
    if(m===76||m===77)return tile('spikes-'+(m===76?1:2),34,48);
    // Banners, cloth, the glowing breast studs and all five weapons.
    if(m>=20&&m<=36||m>=40&&m<=49||m>=80&&m<=88)return null;
    throw Error('Unknown general strip '+m+'.'+j);
  }
  // Profile with the branch in hand, frontal supplement for the sun-crow,
  // face and the open palms used during 入日. Leave the actual sun to kuaFront.
  function kuaForm(k,side){
    const yaw=side?0:90,angles={...KB,x:0,hY:side?8:90,hP:0,cY:yaw,cP:0,nY:yaw,nP:0,
      aa:-90,ar:18,wr:180,wt:0,ax:side?-20:-32,ay:0,az:side?9:0,
      lx:side?30:32,ly:side?-7:-16,lz:side?-21:0,la:0,lt:0,px:-14,pz:side?6:5,qx:16,qz:side?-6:5};
    return {k,f:1,wp:side?'zhang':'none',angles};
  }
  function kuaRaw(e,z=1200){
    let F;
    if(e.F){
      F=Object.create(e.F);
      F.cl=e.F.cl.map(c=>Object.assign(Object.create(c),{nm:new Float32Array(c.nm.length)}));
    }else{
      F=new Figure(e.k,e.wp,'lang',0);
      Object.assign(F,{wl:66,mo:.78,to:1,puf:e.wp==='none'?1:0});
      F.snap(pose(e.angles));
      F.update(1/120,0,0,e.f,F.T,{wind:0});
    }
    if(!USK)kuaSkin();
    const prev=kuOn();
    try{kuaBody(F,z)}finally{juOff(prev)}
  }
  function kuaMode(e){
    const F=e.F;
    return F?[F.wp,!!F.bkst,F.P[PX.gw]>.5,!!F.hideW,F.bk>=.8,F.mo>.16,F.to>.1,F.puf>.05].join(','):e.wp;
  }
  function kuaKey(m,j,e){
    if(m!==14&&m!==15)return;
    const F=e.F,staff=(F?F.wp:e.wp)==='zhang';
    // During the handover the right fist can still precede the open palm.
    if(!staff||m===14&&F?.bkst&&F.P[PX.gw]<=.5||j>=6)return m+'.p'+(j%6);
  }
  function kuaFrontLayers(){return ['body','face','nose','nostrils','cheeks','puffed','brow-1','brow-2','mouth','teeth','tongue',
    'beard-1','beard-2','beard-3','moustache-1','moustache-2','bead','palms','open-fingers-1','open-fingers-2','fangs',
    ...[1,2,3].flatMap(i=>[1,2,3,4].map(j=>'hair-'+i+'-'+j))]}
  function kuaPoints(r,side){
    const both={hip:r(5,16),chest:r(5,6),neck:r(5),head:r(40,8),nose:r(41,-1),mouth:mid(r(44),r(44,-1)),
      nearShoulder:r(11),nearElbow:r(11,8),nearWrist:r(11,-1),farShoulder:r(10),farElbow:r(10,8),farWrist:r(10,-1),
      nearHip:r(1),nearKnee:r(1,6),nearAnkle:r(1,-1),farHip:r(2),farKnee:r(2,6),farAnkle:r(2,-1),
      leftEye:mid(r('42.3'),r('42.3',-1)),rightEye:mid(r(42),r(42,-1))};
    return side?{...both,staff:r(62),tip:r(62,-1),armSnake:r(30),earSnake:r('52.1')}:both;
  }
  function kuaParts({key,line:m,j}){
    const skin=(name,w,h,fixed=false)=>tile(name,w,h,{fixed,fx:5,shift:fixed});
    if(m===1||m===2)return tile(m===1?'near-leg':'far-leg',128,192,{fx:m===1?6:5,shift:m===2});
    if(m===3||m===4)return j?tile('toes-'+j,20,22):tile(m===3?'near-foot':'far-foot',74,96,{shift:true});
    if(m===5)return skin('body',350,224,true);
    if(m===10||m===11){
      const arm=m===11?'staff':'snake';
      return j?skin(arm+'-shoulder',108,92,true):skin(arm+'-arm',148,184);
    }
    if(m===14||m===15){
      if(key.includes('.p'))return j%6?skin('open-fingers-'+(j%2+1),20,38):skin('palms',70,66);
      return j?skin(j===5?'thumbs':'fingers',26,26):skin('fists',76,70);
    }
    if(m===20||m===21)return tile('leaves-'+(m-20)+'-'+(1+j%3+(j<(m===21?7:6)?0:3)),26,56,{fx:6,shift:true});
    if(m===23&&!j)return tile('hide',246,96,{fixed:true});
    if(m===25||m===28)return tile(m===25?'lower-cord':'upper-cord',20,176,{fixed:true,shift:true});
    if(m===27)return tile('fangs',22,44);
    if(m===30)return tile('arm-snake',42,194,{shift:true});
    if(m===31&&!j)return tile('arm-head',42,48,{fixed:true});
    if(m===40)return skin('face',256,172,true);
    if(m===41)return !j?skin('nose',58,60):skin(j<=2?'nostrils':'cheeks',52,44,true);
    if(m===43)return tile('brow-'+(j%2+1),38,78);
    if(m===44)return j?tile('teeth',24,20,{fixed:true}):tile('mouth',94,64,{fixed:true});
    if(m===45)return tile('tongue',42,48);
    if(m===46)return skin('puffed',76,62,true);
    if(m===47)return tile('beard-'+(j%3+1),42,82,{shift:true});
    if(m===48)return tile('moustache-'+(j%2+1),32,66);
    if(m===50)return skin(j?'near-ear':'far-ear',86,48);
    if(m===51)return tile(j?'near-ear-inner':'far-ear-inner',42,44);
    if(m===52)return tile(j?'near-snake':'far-snake',38,128);
    if(m===53&&j%3===0)return tile(j?'near-head':'far-head',48,48);
    if(m>=56&&m<=58)return tile('hair-'+(m-55)+'-'+(j%4+1),42,94);
    if(m===60)return j?tile('bead',40,32,{fixed:true}):tile('band',20,166,{fixed:true,shift:true});
    if(m===61)return tile(j?'near-tie':'far-tie',26,88);
    if(m===62)return tile('staff',48,404,{shift:true});
    if(m===63)return tile('twigs',40,114,{shift:true});
    if(m===67||m===68)return tile(m===68?'staff-cuff':'snake-cuff',108,42);
    if([22,23,31,32,42,53,54,64,65].includes(m))return null;
    throw Error('Unknown kua strip '+key);
  }
  // Supplementary exposures share the source strip's tile. Use the muzzle
  // pose itself (angle 0) for the eye and a quarter turn on the other axes.
  function feiAngles(){
    return [['3.0','far-fore-turn',1],['4.0','near-fore-turn',1],['5.0','far-hind-turn',1],['6.0','near-hind-turn',1],
      ['57.0','horn-turn',1],['60.0','snake-turn',1],['61.0','snake-head-turn',1],['40.0','head-turn',1],
      ['47.0','eye-rim-side',0],['49.0','eye-side',0],['50.0','iris-side',0],['51.0','pupil-side',0]];
  }
  // The eye lies on top of the muzzle. Pitch it down to see the whole iris.
  // The articulated tail is one loft. A raised arc exposes all
  // fifteen intervals without adding a seam to the live strip.
  function feiForm(k,side){
    const e={...stance(k,true),vx:0,yw:0,sd:[.30,-Math.sqrt(.91),0],sy:0,pu:.7,
      z:{...feZ(),hy:side?0:1,hp:side?-.32:-PI/2,nd:5,ey:1,maw:.6,sm:.55,gl:0}};
    e.fo=FE_H.map(([x,z],i)=>({x:(x+[8,-6,-6,7][i])*e.sc,z:z*e.sc,h:0}));
    const [x,y]=feAt(e,-58,70,0);
    e.tl=Array.from({length:FE_N},(_,j)=>[x-72*e.sc*Math.sin(j*.126),y-72*e.sc*(1-Math.cos(j*.126)),0]);
    for(let i=0;i<16;i++)feMoss(e,1/60);
    return e;
  }
  function feiProbe(e){
    // feHead writes its frame and Cloth.mesh writes normals.
    return {...e,hf:null,mc:e.mc.map(c=>Object.assign(Object.create(c),{nm:new Float32Array(c.nm.length)}))};
  }
  function feiMode(e){
    const {maw,ey,sm}=e.z;
    return [maw>.06,maw>.08,ey>.05,sm>.12,sm>.2||Math.max(0,sin(T*3.1+e.hx))*sin(T*23)>.125,e.mc.length].join('.');
  }
  function feiPoints(r){
    const p={shoulder:r(4),hip:r(6),neck:r('1.2'),head:r(40,4),nose:r(40,-1),jaw:r(41),chin:r(41,-1),
      eye:r(49,6),pupil:r(51,6),broken:r(56,-1),horn:r(57,-1),snout:r(61,-1),snakeJaw:r(62,-1)};
    for(let i=0;i<4;i++){p['knee'+i]=r(3+i,6);p['hoof'+i]=r(30+i,2)}
    for(let i=0;i<FE_N;i++)p['tail'+i]=r(60,2*i);
    return p;
  }
  function feiParts({line:m,j}){
    if(m===1)return j===0?tile('body',356,300):j===2?tile('neck',182,134):null;
    if(m>=3&&m<=6)return tile(['far-fore','near-fore','far-hind','near-hind'][m-3],78,182);
    if(m>=30&&m<=33)return tile((m%2?'near':'far')+'-hooves',88,58);
    if(m===8)return tile('stems',32,60);
    if(m===16||(m===17&&j<3))return tile('caps-'+(m-15),52,36);
    if(m===40)return tile('head',218,184);
    if(m===41)return tile('jaw',112,132);
    if(m===42)return tile('throat',96,112);
    if(m>=43&&m<=46)return tile(['far-upper','near-upper','far-lower','near-lower'][m-43]+'-teeth',46,134);
    if(m===47)return tile('eye-rim',140,114);
    if(m===49)return tile('eye',140,128);
    if(m===50)return tile('iris',102,92);
    if(m===51)return tile('pupil',50,68);
    if(m===54||m===55)return tile(m===54?'far-ear':'near-ear',66,92);
    if(m===56||m===57)return tile(m===56?'broken-horn':'horn',78,m===56?136:206);
    if(m===60)return tile('snake',80,386);
    if(m===61)return tile('snake-head',86,104);
    if(m===62)return tile('snake-jaw',68,78);
    if(m===63)return tile('snake-mouth',54,60);
    if(m===64)return tile(j?'near-fang':'far-fang',32,54);
    // The vein overlay, ragged alpha cards, moss cloth, lashes and
    // blinking highlights retain their original cutouts and emission.
    return null;
  }
  function baoAngles(){
    return ['far-hind','far-fore','near-hind','near-fore'].flatMap((name,i)=>
      [[(i+2)+'.0',name+'-turn',1],[(i+2)+'.1','ash-'+name+'-turn',1]]);
  }
  function baoForm(k,red){
    const e={...stance(k,true),vx:0,yw:0,lid:true,as:red?0:1,ht:0,q:cbP({hy:4,jw:.76,ft:.58,ta:14,tc:.22,tw:0}),
      R:{t0:[],t1:[]},hn:[],mz:[],tl:Array.from({length:5},()=>Array.from({length:CTN},()=>[])),
      tk:Array.from({length:5},()=>({w:0})),ta_:[0,0,0,0,0],lt:[0,0,0,0,0],
      ft:Array.from({length:4},()=>({ld:1})),fw:[0,0,0,0]};
    cbSet(e);
    e.ft.forEach((f,i)=>f.x+=[-6,7,5,-6][i]*e.sc);
    return e;
  }
  // cbRig publishes the tips and advances the shoulder load on each build.
  function baoProbe(e){
    return {...e,R:{t0:[],t1:[]},hn:[],mz:[],tl:e.tl.map(t=>t.map(()=>[])),ft:e.ft.map(f=>({...f}))};
  }
  function ashStage(x){return x>=1?2:x>0?1:0}
  function baoMode(e){
    const a=e.as,eye=cl(1-(e.eye||0));
    return [ashStage(a),a>.6,a<.6,a>.75||eye<=.15,e.ht>.05,e.q[7]>.1,e.q[7]>.2,
      ...e.ta_.map(t=>ashStage(Math.max(a,t)))].join('.');
  }
  function baoKey(m,j,e){
    // At full ash the first (red) loft is omitted. Each tail can be at
    // a different point of its own transition, even with a cold coat.
    const tail=m>=25&&m<=29,coat=m>=1&&m<=5||m===7||m===8;
    if((tail||coat)&&(e.as>=1||tail&&e.ta_[m-25]>=1))j++;
    if(coat&&e.as<=0&&j>0)j++; // leave key .1 for the ash-only exposure
    if((m===21||m===22)&&e.as>.6)j++;
    if(m===10&&e.q[7]<=.2&&j>=2)j+=6;
    return m+'.'+j;
  }
  function baoPoints(center,red){
    const r=(m,i)=>center(!red&&(m<=8||m>=25)?m+'.1':m,i);
    const p={hip:r(4,4),shoulder:r(5,4),head:r(7),nose:r(7,-1),jaw:r(8),chin:r(8,-1),
      eye:mid(r(14),r(14,-1)),horn:r(24),tip:r(24,-1)};
    for(let i=0;i<4;i++){p['knee'+i]=r(2+i,8);p['paw'+i]=r(2+i,-1)}
    for(let i=0;i<5;i++){p['root'+i]=r(25+i);p['tail'+i]=r(25+i,-1)}
    return p;
  }
  function baoParts({line:m,key},e){
    const j=Number(key.split('.')[1]),ash=j===1,b=ash?'ash-':'';
    if(m>=1&&m<=5||m===7||m===8||m>=25&&m<=29){
      const level=m>=25?Math.max(e.as,e.ta_[m-25]):e.as;
      if(j>1||ash&&level<=0)return null; // cracks, pads and hot spots
      if(m===1)return tile(b+'body',ash?226:298,ash?192:246);
      if(m<=5)return tile(b+['far-hind','far-fore','near-hind','near-fore'][m-2],ash?88:96,ash?144:176);
      if(m===7)return tile(b+'head',ash?182:250,ash?158:216);
      if(m===8)return tile(b+'jaw',ash?112:146,ash?96:128);
      return tile(b+'tail-'+(m-24),ash?64:90,ash?210:300);
    }
    if(m===10&&j%8<2)return tile((j<8?'far':'near')+(j%2?'-lower':'-upper')+'-fang',34,50);
    if(m===21||m===22)return tile(b+(m===21?'far-ear':'near-ear'),78,56);
    if(m===24)return tile('horn',116,190);
    // Lava, eyes, facial markings, pads, whiskers and claws change colour
    // independently with heat, ash and the active strike.
    return null;
  }
  // Yingzhao yaws in world space. Its local R axis and both feather fans
  // move with the horse, so none of these strips reverses when e.f changes.
  const yzBody=typeof BUILD==='undefined'?null:BUILD.yingzhao;
  function yzForm(k){
    return {...stance(k,false),sq:{x:0,y:1,v:0,vx:0},wing:[1,1.35,0,0],tailLift:.35};
  }
  function yzMode(e){
    const z=e.yz;
    return z?[!!z.tail?.on,!!z.rb?.[0]?.on,!!z.rb?.[1]?.on].join():'pose';
  }
  function yzRaw(e,depth){
    // The real pass has already bound YZS and uses native M.part.
    if(depth===undefined)return yzBody(e);
    if(e.yz)e.yz={...e.yz,nk:null,J:null};
    else{
      const z=e.yz=yzNew(e);
      z.yw=0; z.ws=.87;
      yzStand(z.Q,0);
      yzLg(z.Q,0,-13,0,0); yzLg(z.Q,1,6,0,0);
      yzLg(z.Q,2,16,0,0); yzLg(z.Q,3,-3,0,0);
      z.Q.set(e.wing,26);
      z.Q[30]=e.tailLift;
      yzAfter(e,z,0);
    }
    // yzGrid normally bypasses M.q. Expose the identical head grids to
    // the depth probe and the layer filter (including unpainted occluders).
    const M=GL.M,part=M.part,prev=yzOn();
    M.part=function({P,N,T,I,n},o,A,B,C,nk,q){
      const b=this.n;
      for(let i=0;i<n;i++){
        const j=i*3,dot=(a,k)=>A[k]*a[j]+B[k]*a[j+1]+C[k]*a[j+2];
        this.v(o[0]+dot(P,0),o[1]+dot(P,1),o[2]+dot(P,2),dot(N,0)*nk/127,dot(N,1)*nk/127,dot(N,2)*nk/127,
          lp(q[0],q[2],T[i*2]),lp(q[1],q[3],T[i*2+1]));
      }
      for(let i=0;i<I.length;i+=6)this.q(b+I[i],b+I[i+1],b+I[i+2],b+I[i+5]);
    };
    try{yzBody(e)}finally{M.part=part;juOff(prev)}
  }
  function yzPoints(r){
    return {hip:r(1,6),shoulder:r(1,14),neck:r('1.1'),head:r('1.1',-1),collar:r(60,2),bell:mid(r(61),r(61,-1)),
      nearFore:r(5),nearElbow:r(5,4),nearKnee:r(5,10),nearAnkle:r(5,-1),
      farFore:r(2),farElbow:r(2,4),farKnee:r(2,10),farAnkle:r(2,-1),
      nearHind:r(4),nearStifle:r(4,4),nearHock:r(4,8),nearHeel:r(4,-1),
      farHind:r(3),farStifle:r(3,4),farHock:r(3,8),farHeel:r(3,-1),
      nearWing:r(160,2),nearBend:r(160,4),nearWrist:r(160,6),nearHand:r(160,8),
      farWing:r(180,2),farBend:r(180,4),farWrist:r(180,6),farHand:r(180,8),
      tail:r(104),tailTip:r(104,-1)};
  }
  function yzParts({line:m,j},e,count){
    const cut=(layer,w,h,shift=false)=>tile(layer,w,h,{fixed:true,shift});
    if(m===1)return j?cut('neck',184,156):cut('body',394,256);
    const foot=['far-fore','far-hind','near-hind','near-fore'];
    if(m>=2&&m<=5)return j?cut('pasterns',34,38):cut(foot[m-2],108,200);
    if(m>=42&&m<=45)return cut('hooves',50,38);
    if(m>=82&&m<=85)return cut('fetlocks',22,42);
    if(m>=30&&m<=39||m===64||m===66)return null; // three expressions, crown, ears and silk
    if(m===60)return cut('collar',132,30);
    if(m===61||m===62)return cut(m===61?'bell':'knot',46,34);
    if(m>=88&&m<=91){
      const side=m<90?'far':'near',i=count[side]||0;count[side]=i+1;
      return cut(side+'-mane-'+(i%5+1),28,80);
    }
    if(m>=96&&m<=98)return null; // moving side locks and beard
    if(m===104||m===105)return cut('tail-'+(2*j+m-103),38,120);
    if(m>=150&&m<=184){
      const base=m<170?150:170,side=base===150?'near-':'far-',id=m-base;
      if(id===10)return cut(side+'arm',48,176,true);
      // xuWing reuses outline IDs. Its draw order is nine primaries, nine
      // secondaries, two rows of ten coverts and two rows of eleven scales.
      const i=count[base]||0;count[base]=i+1;
      if(i<9)return cut(side+'flight-'+(i%3+1),44,164);
      if(i<18)return cut(side+'second-'+((i-9)%2+1),44,122);
      if(i<28)return cut(side+'cover-'+((i-18)%2+1),36,74);
      if(i<38)return cut(side+'gold-'+((i-28)%2+1),30,48);
      return cut(side+'scale-'+((i-38)%4+1),24,36);
    }
    throw Error('Unknown yingzhao strip '+m+'.'+j);
  }
  // These rigs do not use quadBuild. Read their actual joints from the emitted
  // rings (excluding the duplicate seam vertex), including IK and wing angles.
  function centers(strips){
    const map=new Map(strips.map(p=>[p.key,p]));
    return (key,row=0)=>{
      const {xyz,rows,cols}=map.get(typeof key==='number'?key+'.0':key);
      const n=cols-1,start=3*cols*(row<0?rows+row:row);
      const point=[0,0,0];
      for(let i=0;i<n;i++)for(let c=0;c<3;c++)point[c]+=xyz[start+3*i+c]/n;
      return point;
    };
  }
  const mid=(a,b)=>a.map((v,i)=>(v+b[i])/2);
  function biPoints(r){
    return {neck:r(2),bend:r(2,4),head:r(2,-1),eye:mid(r(14),r(14,-1)),beak:r(4),jaw:r(5),
      hip:r(6),knee:r(6,4),ankle:r(6,-1),tail:r(40),
      wing:r(24),farElbow:r(16,2),farWrist:r(16,4),nearElbow:r(24,2),nearWrist:r(24,4)};
  }
  function kuiPoints(r){
    return {hip:r(2),knee:r(2,4),ankle:r(2,-1),drum:r(21),head:r(10),jaw:r(11),
      eye:mid(r(15),r(15,-1)),pupil:mid(r('15.1'),r('15.1',-1)),nose:mid(r(13),r(13,-1)),tail:r(24)};
  }
  function jiangPoints(r){
    const points={sack:r(1,8),mouth:r(1,-1),cord:mid(r(7),r(7,16)),tie1:r(8),tie2:r('8.1'),
      spiralNear:r(3),spiralFar:r(2),spiralTip:r(3,-1)};
    for(let i=0;i<6;i++){
      points['hip'+(i+1)]=r(10+i,2);points['foot'+(i+1)]=r(10+i,-1);
    }
    for(const id of [20,26,40,46]){
      const name=wingName(id);
      points[name]=r(id,2);points[name+'-elbow']=r(id,4);points[name+'-wrist']=r(id,6);
    }
    return points;
  }
  // Optional strips can appear between two painted parts. Cache by their
  // actual predicates, including exactly which of the nine fires are alight.
  function foxMode(e){
    let bits=e.ill?512:0;
    if(e.enr||e.act)for(let i=0;i<9;i++)if(!e.nt||e.nt[i]>.03)bits|=1<<i;
    return bits;
  }
  function foxHeat(e){
    if(e.ill)return;
    for(let i=0;i<9;i++){
      const n=e.nt?e.nt[i]:1;
      heat[i]=n<1?Math.floor((.62+.38*n)*255)/255:1;
    }
  }
  function taoMode(e){
    const m=e.maw||0,k=Math.min(1,Math.max(0,(m-1.58)*3.4)),tongue=Math.max(k,e.tg_||0)>.04;
    return (m<.6?1:0)|(m>1?2:0)|(tongue?4:0)|(tongue&&k>.03?8:0)|(e.ck_>.04?16:0);
  }
  // Coordinates are evaluated through quadBuild's actual joint transforms.
  function huPoints({at}){return {wing:at(13,58,0),tail:at(-37,47,0)}}
  function foxPoints({at,hp}){return {tail:at(-36,45,0),collar:at(27.6,52,0),nose:hp(25,-1.6,0)}}
  function taowPoints({at,hp,jw,e}){return {tail:at(-37,50,0),blade:e.tl[TWN-1],eye:hp(11.7,3.3,0),mask:hp(1.6,4,0),tusk:jw(8.6,-8,0)}}
  function taoPoints({at,hp,jw,e}){
    const a=hp(5,-3,0),b=jw(5,-9,0);
    return {tail:at(-36,48,0),eye:at(17,38,0),horn:hp(5,5,0),cheek:jw(7,-1+2*e.ck_,0),
      throat:a.map((v,i)=>(v+b[i])/2),tongue:jw(23,-5,0)};
  }
  // A line id may be shared by many strips. The ordinal within the line,
  // independent of any other line, makes the pair stable across actions.
  const tile=(layer,w,h,flags={})=>({layer,w,h,...flags});
  function basePart({line:m,j}){
    if(m===1)return tile('body',320,272);
    if(m>=2&&m<=5){
      const side=m<4?'far':'near';
      if(!j)return tile(side+'-legs',124,184);
      if(j===1)return tile(side+'-feet',68,62,{shift:true});
      return tile(['claws-inner','claws-middle','claws-outer'][j-2],18,24,{shift:true});
    }
    if(m===6)return tile('neck',176,120);
    if(m===7)return tile('head',236,196);
    if(m===8)return tile('jaw',152,124);
    if(m===9)return tile('mouth',80,56);
    if(m===10)return tile(j<4?'upper-teeth':'lower-teeth',18,36,{shift:true});
    if(m===13||m===14)return tile((m===13?'far':'near')+(j?'-pupil':'-eye'),j?26:48,j?24:40,{eye:!j});
    if(m===15)return tile('nose',48,48);
    throw Error('Missing layer '+m+'.'+j);
  }
  function huLayer(p){
    const {line:m,j}=p;
    if(m===1)return 'body';
    if(m>=2&&m<=5){
      // At ob=0 all three talons lie exactly behind one another.
      if(j===2)return 'claws-inner';
      if(j===3)return 'claws-middle';
      return m<=3?'far-legs':'near-legs';
    }
    if(m===6)return 'neck';
    if(m===7||m===15||m===23)return 'head';
    if(m===8||m===9||m===22)return 'jaw';
    if(m===10)return 'teeth';
    if(m===58||m===59)return m===58?'closed-far':'closed-near';
    if(m===52||m===50&&j>0||m===13&&j===1||m>=70&&j===0)return 'far-accents';
    if(m===17)return 'mane';
    if(m===18)return 'tail';
    if(m>=24&&m<=44){
      const far=m>=36,k=m-(far?36:24);
      return (far?'far-':'near-')+(k===0?'spar':k<=4?(p.feather<8?'primaries':'secondaries'):p.cover<9?'coverts':'shoulder');
    }
    if(m===21||m>=60)return (m===21?j<3:j===0)?'far-ruff':'near-ruff';
    return (m<15?m%2===1:m%2===0)?'far-face':'near-face';
  }
  function huSize(p){
    const {line:m,j}=p;
    if(m===1)return [320,288];
    if(m<=5)return j===0?[124,188]:j===1?[68,56]:[18,22];
    if(m===6)return [192,112];
    if(m===7)return [224,188];
    if(m===8)return [128,108];
    if(m===9)return [56,56];
    if(m===18)return [72,160];
    if(m===24||m===36)return [48,136];
    if(m>=25&&m<=44)return (m<36?m-24:m-36)<=4?[52,124]:[40,68];
    if(m===17)return [40,54];
    if(m===21||m===23||m===10)return [12,28];
    if((m===50||m===51)&&j>0)return [10,10];
    if(m>=60)return [34,52];
    if(m===13||m===14)return j===0?[48,40]:[24,20];
    return [36,40];
  }
  function huParts(p,e,count){
    const m=p.line;
    if(m===24||m===36)count.feather=count.cover=0;
    if(m>=25&&m<=44&&m!==36){
      if((m<36?m-24:m-36)<=4)p.feather=count.feather++;else p.cover=count.cover++;
    }
    return tile(huLayer(p),...huSize(p),{
      shift:m>=2&&m<=5&&p.j>0||[10,18,24,36].includes(m),
      eye:m===13||m===14
    });
  }
  function foxParts(p,e){
    const {line:m,j}=p;
    if(m===58||m===59)return null; // fire
    if(m>=40&&m<=48){
      if(e.ill)return null; // two-part, blue illusion
      const tail='tail-'+(m-39);
      return !j?tile(tail,112,228,{shift:true,fx:2}):tile(tail+'-fur',24,44,{fx:2});
    }
    if(m===11||m===12)return tile(m===11?'far-ear':'near-ear',60,92);
    if(m===16)return tile(j<4?'far-ruff':'near-ruff',36,54);
    if(m===17)return tile(j<10?(j%2?'near-bib':'far-bib'):j<16?'chest':'collar-fur-'+((j-16)%3+1),28,52);
    if(m===18||m===19)return tile(m===19?'near-tufts':j<8?'belly':'far-tufts',28,48);
    if(m===20)return tile('torque',32,156);
    if(m===21||m===26||m===27){
      const side=(m===27?j<2:j===0)?'far':'near';
      return tile(side+(m===21?'-rouge':m===26?'-gold':'-whiskers'),16,40);
    }
    if(m===22&&j<2)return tile(j?'near-rouge':'far-rouge',22,52);
    if(m===22&&j>=6)return tile(j===6?'far-gold':'near-gold',18,44);
    if(m===22||m===23){
      const i=m===22?(j-2)*2:j*2+1;
      return tile('bells-'+(i<3?'near':i===3?'middle':'far'),36,34,{fixed:false,shift:true});
    }
    if(m===24)return tile('cord',20,56);
    if(m===25)return tile('brow-'+(j+1),16,32);
    if(m===30||m===31)return tile(m===30?'far-marks':'near-marks',20,j%2?44:84);
    return basePart(p);
  }
  function taowParts(p){
    const {line:m,j}=p;
    if(m===7)return j?tile('mask',224,172):tile('face',182,148);
    if(m===8&&j)return tile('mask-jaw',140,108);
    if(m===16)return tile(j?'near-nostril':'far-nostril',34,32,{fixed:true});
    if(m===17)return tile(j%2?'mane-b':'mane-a',38,64);
    if(m===19)return tile(j<8?'far-belly':'near-belly',36,52);
    if(m===33)return tile('tail',100,532,{shift:true});
    if(m===34)return j===7?tile('blade',68,128,{fx:3}):tile(j%2?'blade-fur-b':'blade-fur-a',32,52);
    if(m===35)return tile('tail-fur',36,62);
    if(m>=41&&m<=52){
      const side=m%2?'far-':'near-';
      if(m<45)return tile(side+(m<43?'upper-fangs':'lower-fangs'),26,44);
      if(m<51)return tile(side+(m<47?'socket':m<49?'iris':'slit'),m<49?56:28,48,{fixed:true,hot:m===47||m===48});
      return tile(side+'beard',42,72,{fixed:false});
    }
    if(m===53)return tile('forehead',32,74);
    if(m===54||m===55)return tile((m===54?'far':'near')+(j?'-brow-tips':'-brow'),42,80);
    if(m===56||m===57)return tile(m===56?'far-scroll':'near-scroll',30,90);
    if(m===58||m===59)return tile(m===58?'far-tusk':'near-tusk',74,158);
    if(m===60||m===61)return tile(m===60?'far-band':'near-band',50,30);
    if(m>=62&&m<=65)return tile((j<(m===62?4:3)?'far':'near')+(m%2?'-ruff-b':'-ruff-a'),40,76);
    return basePart(p);
  }
  function taoParts(p){
    const {line:m,j}=p;
    if(m===7)return tile('head',300,238);
    if(m===8)return tile('jaw',232,160);
    if(m===13||m===14){
      if(j<2)return null; // vestigial head eyes (radius .01), stay procedural
      return tile((m===13?'far':'near')+['-eye','-iris','-pupil'][j-2],72-j*6,68-j*6);
    }
    if(m===16||m===17)return tile(m===16?'far-horn':'near-horn',116,260,{shift:true});
    if(m===18)return tile(j<2?'far-lids':'near-lids',38,98);
    if(m===19)return tile(j<3?'far-brow':'near-brow',40,88);
    if(m===21)return tile(j<4?'far-beard':'near-beard',40,90);
    if(m===22)return tile(j?'closed-near':'closed-far',54,100,{shift:true});
    if(m===23)return null; // hot orb in the throat
    if(m===25)return tile('ridge',48,68);
    if(m===26)return tile('tail',88,180,{shift:true});
    if(m===27||m===28)return tile(m===27?'far-cheek':'near-cheek',112,98,{fixed:true});
    if(m===29||m===30)return tile(m===29?'throat':'gullet',104,94,{fixed:true});
    if(m===31)return tile('tongue',96,224,{shift:true});
    return basePart(p);
  }
  // Feathers share outline IDs. Count the quills in builder order before
  // excluding hot ones. Alternate overlapping feathers on separate plates.
  function biParts({line:m,j},e,count){
    if(m===1)return tile('body',384,264,{fixed:true});
    if(m===2)return tile('neck',148,360,{shift:true});
    if(m===3)return tile('head',206,172,{fixed:true});
    if(m===4||m===5)return tile(m===4?'beak':'jaw',66,204,{shift:true});
    if(m===6)return j?tile('toe-'+j,40,84):tile('leg',106,252);
    if(m===13||m===14)return tile((m===13?'far':'near')+(j?'-pupil':'-eye'),j?32:66,j?30:56,{fixed:true,hot:!j});
    if(m===31||m===32)return tile(m===31?'body-bars':'neck-bars',m===31?52:32,m===31?124:64);
    if(m===33)return tile('crest-'+(j%2+1),42,168);
    if(m>=40&&m<=45)return j?null:tile('tail-'+(m-39),72,234);
    if(m>=16&&m<=20||m>=24&&m<=28){
      const base=m>=24?24:16,side=base===16?'far':'near';
      if(m===base){count[base]=0;return tile(side+'-arm',114,296,{shift:true})}
      const index=count[base]++,primary=index<9,i=primary?index:index-8;
      if(i%3===0)return null; // incandescent flight feathers
      return tile(side+(primary?'-long-':'-short-')+(i%2+1),52,primary?254:160);
    }
    throw Error('Unknown bi strip '+m+'.'+j);
  }
  // The sun and moon follow the animal's facing, not camera depth.
  function kuiKey(m,j,e){return ((m===14||m===15)&&e.f<0?29-m:m)+'.'+j}
  function kuiParts({line:m,j,key}){
    if(m===1)return tile('body',356,294,{fixed:true});
    if(m===2)return tile('leg',202,186);
    if(m===3)return tile('hoof',124,68);
    if(m===4)return tile(j<4?'near-fringe':'far-fringe',34,70,{fixed:true});
    if(m===10)return tile('head',256,224,{fixed:true});
    if(m===11)return tile('jaw',136,168,{fixed:true});
    if(m===12)return j?tile(j%2?'far-teeth':'near-teeth',28,38,{shift:true}):tile('mouth',68,112,{fixed:true});
    if(m===13)return tile('nose',58,48,{fixed:true});
    if(m===14||m===15)return tile((key.startsWith('15.')?'sun':'moon')+(j?'-pupil':'-eye'),j?36:76,j?30:64,{fixed:true});
    if(m===16||m===17)return tile(m===16?'far-ear':'near-ear',72,88);
    if(m===18)return tile((j<3?'far':'near')+'-tuft-'+(j%3+1),30,76);
    if(m===19)return tile('mane-'+(j%4+1),68,110,{fx:5});
    if(m===20)return tile('rim',476,62,{fixed:true});
    if(m===21)return tile('drum',528,150,{fixed:true});
    if(m===22)return j<3?tile('thunder-'+(j+1),36,240,{fixed:true,fx:6}):tile('studs',22,20,{fixed:true});
    if(m===23)return tile('beard-'+(j%2+1),36,90,{fx:5});
    if(m===24)return tile('tail',74,174,{shift:true});
    if(m===25)return tile('nose-ring',36,142);
    if(m>=26&&m<=29)return tile((m%2?'near':'far')+(m<28?'-brow':'-lid'),38,86);
    throw Error('Unknown kui strip '+m+'.'+j);
  }
  function wingName(base){return (base<40?'far':'near')+(base%10?'-lower':'-upper')}
  // paw3 emits the outer claws in opposite depth order after a flip.
  function clawIndex(j,e){return e.f<0?6-j:j}
  function jiangKey(m,j,e){return m+'.'+(m>=10&&m<=15&&j>=2?clawIndex(j,e):j)}
  function jiangParts({line:m,j},e,count){
    if(m===1)return j?tile('fold-'+((j-1)%4+1),26,86,{fx:6}):tile('sack',514,292,{fixed:true,fx:5});
    // Both coils are moving strips. No mark is stamped onto the sack.
    if(m===2||m===3)return tile(m===2?'far-spiral':'near-spiral',52,488,{fx:6});
    if(m===4||m===5)return tile((m===4?'far':'near')+'-marks-'+(j%2+1),32,78,{fx:6});
    if(m===6||m===56||m===106){
      const i=j*3+(m-6)/50;
      return tile('ruffle-'+(i+1),48,80,{fx:5+i%2});
    }
    if(m===7)return tile('cord',44,276);
    if(m===8||m===9)return tile((m===8?'tie-':'tassel-')+(j+1),36,72);
    if(m>=10&&m<=15){
      const side=m<13?'near':'far';
      if(!j)return tile('leg-'+(m-9),94,116,{fx:5,shift:m===11||m===14});
      if(j===1)return tile(side+'-paws',58,62,{fx:6});
      return tile(side+'-claws-'+(clawIndex(j,e)-1),16,26);
    }
    const base=[20,26,40,46].find(b=>m>=b&&m<=b+4);
    if(base){
      const prefix=wingName(base);
      if(m===base){count[base]=0;return tile(prefix+'-arm',62,162,{shift:true})}
      const n=count[base]++,row=n<7?0:n<13?1:n<20?2:3;
      return tile(prefix+['-long-','-short-','-cover-','-root-'][row]+(n%2+1),row<2?34:28,[144,88,54,42][row]);
    }
    throw Error('Unknown jiang strip '+m+'.'+j);
  }
  // Paired live palettes use fx 5/6 and the original outline ID. Keep
  // in sync with CHV. Feet and bright ruffles clip at different RGB values.
  function paletteSlot(line,fx){
    const alternate=fx-5;
    if(line===1)return 2+alternate; // sack (CHF recovers the seven gilded marks) / pleats
    if(line===6||line===56||line===106)return 4+alternate; // dark / light lip
    if(line>=10&&line<=15&&alternate)return 6; // paws
    return alternate; // legs / coils, or mane + beard / thunder
  }
  function hash(parts){
    let h=2166136261;
    for(const c of JSON.stringify(parts.map(p=>[p.key,...p.rect])))h=Math.imul(h^c.charCodeAt(0),16777619);
    return (h>>>0).toString(16).padStart(8,'0');
  }
  // Common CPU triangle rasterizer for export and the diagnostic view. z is
  // positive toward the camera. ob=0 in the strict side view, .24 in play.
  function project(parts,span,border,ob){
    let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
    for(const {xyz:v} of parts)for(let i=0;i<v.length;i+=3){
      const x=v[i],y=v[i+1]+ob*v[i+2];
      x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1);
    }
    const k=(span-2*border)/Math.max(x1-x0,y1-y0);
    return {width:Math.min(span,Math.ceil((x1-x0)*k)+2*border),height:Math.min(span,Math.ceil((y1-y0)*k)+2*border),
      k,ox:border-x0*k,oy:border-y0*k,ob,bounds:[x0,y0,x1,y1]};
  }
  function actor(id,config,raw){
    const source=config.ju?()=>juSkin():config.source;
    const sheet=source&&!config.ju;
    const form=(open=true)=>config.pose(id,open);
    function mesh(e,probe,after){
      const original=GL.M,parts=[],seen={},count={},flip=(config.face?config.face(e):e.f)<0;
      let cur=null;
      GL.M={n:0,sub:config.sub||2,id:0,r:1,g:1,b:1,tr:1,tg:1,tb:1,
        v(x,y,z,nx,ny,nz,u,v){
          if(!cur||cur.cols){
            const m=this.id,j=seen[m]||0;seen[m]=j+1;
            cur={key:config.key?.(m,j,e)??m+'.'+j,line:m,j,offset:this.n,xyz:[],uv:[u,v,u,v],
              tint:[this.r*this.tr,this.g*this.tg,this.b*this.tb].map(x=>Math.min(255,Math.floor(x*255))/255)};
            if(config.depth)cur.depth=this.z;
            cur.paint=config.parts(cur,e,count);
            // Radial patches and the new sheets contain non-rectangular source UVs.
            if(config.ju||sheet&&cur.paint)cur.texcoords=[];
            // frames() uses a cross product; hand-built rings already reflect X.
            const fixed=cur.paint?.fixed??(!!config.rig&&[1,6,7,8,9,13,14,15,50,51].includes(m));
            cur.reverse=flip&&!fixed;
            parts.push(cur);
          }
          cur.texcoords?.push(u,v);cur.xyz.push(x,y,z);cur.uv[2]=u;cur.uv[3]=v;
          return this.n++;
        },
        q(a,b,c,d){
          if(config.facets&&cur.xyz.length===12&&b===a+1&&c===a+2&&d===a+3){
            // Convert clockwise ABCD into two rows AB/DC for CPU sampling.
            cur.cols=cur.rows=2;cur.flat=true;
            cur.xyz.push(...cur.xyz.splice(6,3));
            if(cur.texcoords)cur.texcoords.push(...cur.texcoords.splice(4,2));
            return;
          }
          if(!cur.cols){
            // Cards can run along either edge of a quad, including ribbons
            // just two vertices across. Neither option reorders the mesh.
            cur.cols=sheet?Math.max(d-a,b-a):d-a;cur.rows=cur.xyz.length/(3*cur.cols);
            if(!Number.isInteger(cur.rows)||cur.rows<2||cur.cols<(sheet?2:3))throw Error('Unexpected '+id+' loft '+cur.key);
          }
        }};
      if(sheet){GL.M.ds=0;GL.M.ob=0;GL.M.z=0}
      try{
        // The original builders publish tip positions and store t0_. Never let a
        // diagnostic or cache miss overwrite the actor's live state.
        const copy=config.probe?config.probe(e):{...e,tips:[]};
        if(probe)quadBuild(copy,{...config.rig(),extra:probe});else raw(copy,0,true,after);
        config.merge?.(parts);
        return parts;
      }finally{GL.M=original}
    }
    function joints(view,open=true){
      let points;
      const K=config.rig?.();
      if(!K){
        const strips=mesh(form(open));
        points=config.joints(centers(strips),open,strips);
      }
      else mesh(form(),q=>{
        const {at,hp}=q;
        points={shoulder:at(20,K.sy,0),hip:at(-28,K.sy+1,0),neck:at(K.neck[0][0],K.neck[0][1],0),
          head:hp(0,0,0),jaw:hp(1,-2,0),eye:hp(K.eye[0],K.eye[1],0),...config.joints(q)};
      });
      return Object.fromEntries(Object.entries(points).map(([k,[x,y]])=>[k,[Math.round(x*view.k+view.ox),Math.round(y*view.k+view.oy)]]));
    }
    function plates(){
      const open=mesh(form()),closed=mesh(form(false)),keys=new Set(open.map(p=>p.key));
      // In the widest gape the jaw projects edge-on. Photograph that strip
      // in its relaxed pose while leaving throat, tongue and teeth open.
      const selected=open.map(p=>config.closed?.includes(p.paint?.layer)?closed.find(q=>q.key===p.key):p);
      const all=selected.concat(closed.filter(p=>!keys.has(p.key))).filter(p=>p.paint);
      return {open,closed,all};
    }
    let spec;
    const scales=new Map();
    function layout(){
      if(spec)return spec;
      const clock=T;
      try{
        T=0;
        if(source)source();
        const all=plates().all;
        // Record one cold RGB sample per animated palette. Take the live
        // numerator from raw() below, so heat and the beat stay in the rig.
        for(const p of all)if(p.paint.fx>=5){
          const slot=paletteSlot(p.line,p.paint.fx);
          if(!scales.has(slot))scales.set(slot,{key:p.key,base:p.tint.map(v=>Math.round(v*255))});
        }
        const parts=all.map((p,i)=>({
          id:i+1,key:p.key,line:p.line,layer:p.paint.layer,cols:p.cols,rows:p.rows,
          mirror:true,shift:!!p.paint.shift,rect:[0,0,p.paint.w,p.paint.h]
        }));
        const heights=new Uint16Array(size);
        for(const p of [...parts].sort((a,b)=>b.rect[3]-a.rect[3]||b.rect[2]-a.rect[2])){
          const w=p.rect[2]+2*pad,h=p.rect[3]+2*pad;
          // Even edges keep the complete LOD 2 footprint inside the gutter.
          if(w%2||h%2)throw Error(id+' odd tile size '+p.key);
          let x=0,y=Infinity;
          for(let i=0;i+w<=size;i+=2){
            let v=0;for(let k=i;k<i+w&&v<y;k++)v=Math.max(v,heights[k]);
            if(v<y){x=i;y=v}
          }
          if(y+h>size)throw Error(id+' atlas overflow '+p.key+' '+(y+h));
          heights.fill(y+h,x,x+w);p.rect[0]=x+pad;p.rect[1]=y+pad;
        }
        return spec={parts,layout:hash(parts),byKey:Object.fromEntries(parts.map(p=>[p.key,p]))};
      }finally{T=clock}
    }
    function matches(p,meta){
      return !!meta&&(p.rows===meta.rows&&p.cols===meta.cols||config.resample?.(p,meta));
    }
    function raster(parts,view,write){
      const {width:W,height:H,k,ox,oy,ob}=view,depth=new Float32Array(W*H).fill(-Infinity);
      const byKey=layout().byKey;
      for(const p of parts){
        const meta=p.paint?byKey[p.key]:null,v=p.xyz,C=p.cols,R=p.rows;
        if(p.paint&&!matches(p,meta))throw Error(id+' strip mismatch '+p.key);
        const a=[];
        for(let i=0;i<v.length;i+=3){
          const col=i/3%C,row=Math.floor(i/3/C),u=p.column?p.column(col,row):col/(C-1);
          const s=p.reverse?1-u:u,t=p.rings?.[row]??row/(R-1);
          const point=[v[i]*k+ox,(v[i+1]+v[i+2]*ob)*k+oy,v[i+2]+(p.depth||0),p.paint?.transpose?t:s,p.paint?.transpose?s:t];
          if(view.clip)point.push(view.clip(v[i],v[i+1]));
          a.push(point);
        }
        function tri(A,B,C){
          const ax=A[0]-C[0],ay=A[1]-C[1],bx=B[0]-C[0],by=B[1]-C[1],d=ax*by-ay*bx;
          if(Math.abs(d)<1e-9)return;
          const l=Math.max(0,Math.ceil(Math.min(A[0],B[0],C[0])-.5)),r=Math.min(W-1,Math.floor(Math.max(A[0],B[0],C[0])-.5));
          const top=Math.max(0,Math.ceil(Math.min(A[1],B[1],C[1])-.5)),bot=Math.min(H-1,Math.floor(Math.max(A[1],B[1],C[1])-.5));
          for(let y=top;y<=bot;y++)for(let x=l;x<=r;x++){
            const dx=x+.5-C[0],dy=y+.5-C[1],s=(dx*by-dy*bx)/d,t=(dy*ax-dx*ay)/d,q=1-s-t;
            if(s< -1e-7||t< -1e-7||q< -1e-7)continue;
            const z=s*A[2]+t*B[2]+q*C[2],i=y*W+x;
            if(z<depth[i])continue;
            // byDip masks the upper pass below the ice. Its blue silhouette
            // has no painted material and cannot contribute to coverage.
            if(view.clip&&s*A[5]+t*B[5]+q*C[5]<0)continue;
            depth[i]=z;
            write(i,meta,s*A[3]+t*B[3]+q*C[3],s*A[4]+t*B[4]+q*C[4],p);
          }
        }
        for(let j=0;j<R-1;j++)for(let i=j*C;i<j*C+C-1;i++){
          if(p.indices&&(j%2||i%2))continue; // no geometry between duplicated edges
          tri(a[i],a[i+1],a[i+C+1]);tri(a[i],a[i+C+1],a[i+C]);
        }
      }
    }
    function measure(e,coverage,after){
      if(coverage.length!==size*size)throw Error('Expected a 1024x1024 coverage mask');
      const parts=mesh(e,null,after),view=project(parts,240,2,GL.M.ob),v=new Uint8Array(view.width*view.height);
      if(config.clip)view.clip=config.clip(e);
      raster(parts,view,(i,p,u,t,strip)=>{
        // Fire and hot irises can occlude the paint, but have no atlas texels.
        if(!p||strip.paint.hot&&(e.act||e.enr)){v[i]=0;return}
        const [x,y,w,h]=p.rect;
        v[i]=coverage[(y+Math.round(t*(h-1)))*size+x+Math.round(u*(w-1))]||1;
      });
      let total=0,nearest=0,mirrored=0,fallback=0;
      for(const z of v)if(z){total++;if(z===64)nearest++;if(z===128)mirrored++;if(z===1)fallback++}
      return {total,nearest,mirrored,fallback,ratio:total?(nearest+fallback)/total:0,bounds:view.bounds};
    }

    // Each mode has a stable vertex order. A zero material code in the table
    // means "leave this range entirely to the original builder".
    const cache=new Map();
    function mapping(e){
      const mode=[(config.face?config.face(e):e.f)<0,e.maw>.08,!!e.tail,config.mode?.(e)].join('/');
      if(cache.has(mode))return cache.get(mode);
      const strips=mesh(e),bytes=new Uint8Array(strips.reduce((n,p)=>n+p.xyz.length/3,0)*4);
      const byKey=layout().byKey;
      for(const p of strips){
        if(!p.paint)continue;
        const meta=byKey[p.key];
        if(!matches(p,meta))return null;
        const [x,y,w,h]=meta.rect;
        // 14 bits per axis at 1/16 texel, plus four bits of material state.
        for(let j=0;j<p.rows;j++)for(let i=0;i<p.cols;i++){
          const u=p.column?p.column(i,j):p.reverse?1-i/(p.cols-1):i/(p.cols-1);
          const t=p.rings?.[j]??j/(p.rows-1);
          const X=Math.round((x+.5+(p.paint.transpose?t:u)*(w-1))*16),Y=Math.round((y+.5+(p.paint.transpose?u:t)*(h-1))*16);
          const k=(p.indices?.[j*p.cols+i]??(p.offset+j*p.cols+i))*4;
          const fx=p.paint.eye?1:p.paint.hot||p.paint.flow?4:p.paint.fx||0;
          bytes[k]=4+(X>>12)+4*(Y>>12)+16*fx;
          bytes[k+1]=X&255;bytes[k+2]=Y&255;bytes[k+3]=((X>>8)&15)|((Y>>4)&240);
        }
      }
      // Offsets can move when the mouth opens. Cache with this topology.
      const samples=[];
      for(const [slot,{key,base}] of scales){
        const p=strips.find(strip=>strip.key===key);
        if(!p)return null;
        samples.push({slot,base,offset:p.offset});
      }
      if(cache.size>=24)cache.delete(cache.keys().next().value);
      const result={bytes,samples};
      cache.set(mode,result);return result;
    }
    function build(e){
      const start=GL.M.n;
      raw(e);
      apply(e,start);
    }
    function apply(e,start){
      const M=GL.M;
      if(active!==id||!api.enabled||e.k!==id||e.B!==FT[id]&&!(config.facets&&Object.getPrototypeOf(e.B)===FT[id]))return;
      const mapped=mapping(e);
      if(!mapped)return;
      const length=4*(M.n-start);
      // A variable player weapon may follow a fixed painted body.
      if(mapped.bytes.length!==length&&!(mapped.bytes.length<length&&config.prefix?.(e)))return;
      const values=mapped.bytes;
      config.heat?.(e);
      // Soak/frost affects the whole animal. Animated slots below already
      // contain the status tint in the live numerator, so apply it only once.
      if(config.facets)tint.fill(1);
      else if(config.figure)tint.set(e.F.tn_||[1,1,1]);
      else if(config.status){tint[0]=M.tr;tint[1]=M.tg;tint[2]=M.tb}
      const buf=new Uint8Array(M.F.buffer);
      for(const {slot,base,offset} of mapped.samples){
        const b=(start+offset)*32+20;
        for(let i=0;i<3;i++)scale[3*slot+i]=buf[b+i]/base[i];
      }
      for(let i=0,b=start*32;i<values.length;i+=4,b+=32){
        let mat=values[i];
        if(!mat)continue;
        if(mat>=68&&mat<84&&!config.facets){
          if(e.act||e.enr)continue; // original hot iris
          mat-=64;
        }else if(mat>=20&&mat<36&&buf[b+27]!==255)mat-=16;
        buf[b+15]=mat;
        buf[b+20]=values[i+1];buf[b+21]=values[i+2];buf[b+22]=values[i+3];
      }
    }
    return {id,apply,source,sections:config.sections,cutout:config.cutout,
      skinWidth:config.width||(sheet?1024:2048),skinHeight:source?1024:4096,ju:config.ju,sub:config.sub||2,
      alternate:config.alternate??(!!config.closed&&!config.inside),legacy:config.legacy,shots:config.shots,
      inside:config.inside||[],twoSided:config.twoSided,form,mesh,plates,joints,layout,project,raster,measure,
      raw,build,ready:()=>active===id,clear:()=>cache.clear()};
  }

  const ids=Object.keys(catalogue),actors=new Map(),heat=new Float32Array(10),scale=new Float32Array(21).fill(1),tint=new Float32Array(3).fill(1);
  // A warm request owns compressed bytes only until the fetch completes.
  // The HTTP cache owns the result. Only a live entry ticket can touch GL.
  const retry=new Set();
  let warm=null,pending=null,page=null,active=null;
  function lock(){
    if(!pending)return;
    clearTimeout(pending.timer);
    pending=null;
  }
  function drop(){
    if(pending){pending.file.ctrl.abort();lock()}
    if(page)GL.drop(page);
    if(active)actors.get(active).clear();
    active=null;page=null;heat.fill(0);scale.fill(1);tint.fill(1);
  }
  const hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('');
  // Plain HTTP LAN previews do not always expose SubtleCrypto. The CRC
  // is only an accidental file corruption check for this local art pipeline.
  function crc32(data){
    let c=-1;
    for(const b of new Uint8Array(data)){
      c^=b;
      for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0);
    }
    return (~c)>>>0;
  }
  function entryFor(id){
    if(typeof fetch!=='function'||!globalThis.AbortController)return null;
    const e=actors.has(id)&&typeof CASTMAP==='object'&&CASTMAP?.[id];
    if(!e||e.version!==version||!Number.isInteger(e.bytes)||e.bytes<=0||e.bytes>limit||
      !/^[0-9a-f]{64}$/.test(e.sha256)||e.src!=='art/cast-'+id+'-'+e.sha256.slice(0,12)+'.webp')return null;
    return e;
  }
  // Both clocks start at entry, never at the earlier speculative request.
  // Check time at async boundaries too, in case a throttled timer fires late.
  function current(q){
    if(q!==pending)return false;
    const now=performance.now();
    if(navigator.onLine===false||now-q.start>=PIX_TOTAL_MS||now-q.last>=PIX_IDLE_MS){lock();return false}
    return true;
  }
  function waiting(){return !!pending&&current(pending)}
  function alarm(q){
    if(!current(q))return;
    const left=Math.min(q.start+PIX_TOTAL_MS,q.last+PIX_IDLE_MS)-performance.now();
    q.timer=setTimeout(()=>alarm(q),Math.max(1,Math.ceil(left)));
  }
  async function read(file,entry,low){
    const res=await fetch(entry.src,{signal:file.ctrl.signal,priority:low?'low':'auto',
      cache:retry.has(entry.src)?'reload':'force-cache'});
    if(!res.ok)throw Error('HTTP '+res.status);
    const reader=res.body?.getReader?.();
    if(!reader)return res.arrayBuffer();
    const bytes=new Uint8Array(entry.bytes);
    let n=0;
    while(true){
      const {value,done}=await reader.read();
      if(done)break;
      if(!value.byteLength)continue;
      if(n+value.byteLength>bytes.length){file.ctrl.abort();throw Error('file too long')}
      bytes.set(value,n);n+=value.byteLength;
      if(pending?.file===file&&current(pending))pending.last=performance.now();
    }
    if(n!==bytes.length)throw Error('file cut short');
    return bytes.buffer;
  }
  function request(entry,low){
    const file={src:entry.src,ctrl:new globalThis.AbortController()};
    // A late file may still populate the HTTP cache for the next fight.
    // Bound the underlying transfer independently of the short loading screen.
    const stop=setTimeout(()=>file.ctrl.abort(),30000);
    file.job=read(file,entry,low).finally(()=>{
      clearTimeout(stop);
      if(warm===file)warm=null;
    });
    return file;
  }
  function ahead(id){
    if(navigator.onLine===false)return;
    const e=entryFor(id);
    if(!e||warm?.src===e.src||pending?.file.src===e.src)return;
    if(warm)warm.ctrl.abort();
    warm=request(e,true);
    warm.job.catch(()=>{}); // retry normally on entry
  }
  // WebP subsamples chroma. Restore the four edge pixels of each strip
  // before generating mip levels 1 and 2, including all four corners.
  function padded(image,parts){
    const canvas=document.createElement('canvas');canvas.width=canvas.height=size;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(image,0,0);
    const pixels=ctx.getImageData(0,0,size,size),a=new Uint32Array(pixels.data.buffer);
    canvas.width=canvas.height=0;
    for(const {rect:[x,y,w,h]} of parts){
      const top=y*size+x-pad,bottom=top+(h-1)*size,len=w+2*pad;
      for(let i=top;i<=bottom;i+=size){
        a.fill(a[i+pad],i,i+pad);
        a.fill(a[i+pad+w-1],i+pad+w,i+len);
      }
      for(let d=1;d<=pad;d++){
        a.copyWithin(top-d*size,top,top+len);
        a.copyWithin(bottom+d*size,bottom,bottom+len);
      }
    }
    return pixels;
  }
  function enter(level){
    drop();
    if(!level||navigator.onLine===false)return;
    const id=ids.find(k=>catalogue[k].resident(level,k)),entry=entryFor(id);
    if(!entry)return;
    const start=performance.now();
    let spec;
    try{
      spec=actors.get(id).layout();
      if(entry.layout!==spec.layout||entry.count!==spec.parts.length)throw Error('layout or tile count does not match');
    }catch(err){console.warn(id+' keeps the original paint',err.message);return}
    const file=warm?.src===entry.src?warm:request(entry,false);
    if(warm===file)warm=null;
    const q=pending={file,start,last:start};
    alarm(q);
    (async()=>{
      let image;
      try{
        const data=await file.job;
        if(!current(q))return;
        if(data.byteLength!==entry.bytes)throw Error('file length does not match');
        const valid=globalThis.crypto?.subtle
          ?hex(await crypto.subtle.digest('SHA-256',data))===entry.sha256
          :crc32(data)===entry.crc32;
        if(!valid)throw Error('checksum failed');
        if(!current(q))return;
        image=await createImageBitmap(new Blob([data],{type:'image/webp'}),{colorSpaceConversion:'none'});
        if(image.width!==size||image.height!==size)throw Error('wrong picture size');
        if(!current(q))return;
        const pixels=padded(image,spec.parts);
        if(!current(q))return;
        const texture=GL.tex(pixels,{lod:2});
        if(!texture?.t||GL.lost||!current(q)){
          if(texture?.t)GL.drop(texture);
          return;
        }
        retry.delete(entry.src);
        page=texture;active=id;
      }catch(err){
        if(pending===q){retry.add(entry.src);console.warn(id+' keeps the original paint',err.message)}
      }finally{
        image?.close();
        if(pending===q)lock();
      }
    })();
  }
  const inside=Object.fromEntries(ids.map(k=>[k,catalogue[k].inside||[]]));
  const twoSided=ids.filter(k=>catalogue[k].twoSided);
  const sections=Object.fromEntries(ids.filter(k=>catalogue[k].sections).map(k=>[k,catalogue[k].sections]));
  const api={ids,version,limit,inside,twoSided,sections,heat,scale,tint,ahead,enter,lock,drop,enabled:true,ready:()=>!!page,waiting,texture:()=>page?.t,
    // Figures have already emitted their own mesh, with the correct atlas
    // active. Limit the material rewrite to this one foe before dismemberment.
    figure(e,start){if(active===e.k&&catalogue[e.k]?.figure)actors.get(e.k).apply(e,start)},
    for(k){if(!actors.has(k))throw Error('Unknown cast '+k);return actors.get(k)}};
  if(typeof BUILD!=='undefined')for(const k of ids){
    const instance=actor(k,catalogue[k],catalogue[k].raw||BUILD[k]);
    actors.set(k,instance);
    if(!catalogue[k].figure)BUILD[k]=instance.build;
  }
  return api;
})();
// CommonJS top-level this is exports. Node reads the registry without loading a game.
if(typeof BUILD==='undefined')Object.assign(this,{ids:HuCast.ids,version:HuCast.version,limit:HuCast.limit,inside:HuCast.inside,twoSided:HuCast.twoSided,sections:HuCast.sections});
