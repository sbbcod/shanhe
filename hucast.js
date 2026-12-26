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
    xing: {pose:xingForm,  parts:xingParts,  joints:xingPoints,  shots:'xing',  resident:den,       figure:true,raw:xingRaw,sub:1,face:e=>e.F?.f??e.f,mode:xingMode,closed:xingFront(),twoSided:true,ju:true}
  };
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
    return p.line===50&&(p.cols===12&&meta.cols===13||p.cols===13&&meta.cols===12);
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
    const form=(open=true)=>config.pose(id,open);
    function mesh(e,probe){
      const original=GL.M,parts=[],seen={},count={},flip=(config.face?config.face(e):e.f)<0;
      let cur=null;
      GL.M={n:0,sub:config.sub||2,id:0,r:1,g:1,b:1,tr:1,tg:1,tb:1,
        v(x,y,z,nx,ny,nz,u,v){
          if(!cur||cur.cols){
            const m=this.id,j=seen[m]||0;seen[m]=j+1;
            cur={key:config.key?.(m,j,e)??m+'.'+j,line:m,j,offset:this.n,xyz:[],uv:[u,v,u,v],
              tint:[this.r*this.tr,this.g*this.tg,this.b*this.tb].map(x=>Math.min(255,Math.floor(x*255))/255)};
            cur.paint=config.parts(cur,e,count);
            // A radial patch (the belly mouth) has no rectangular source UV.
            if(config.ju)cur.texcoords=[];
            // frames() uses a cross product; hand-built rings already reflect X.
            const fixed=cur.paint?.fixed??(!!config.rig&&[1,6,7,8,9,13,14,15,50,51].includes(m));
            cur.reverse=flip&&!fixed;
            parts.push(cur);
          }
          cur.texcoords?.push(u,v);cur.xyz.push(x,y,z);cur.uv[2]=u;cur.uv[3]=v;
          return this.n++;
        },
        q(a,b,c,d){
          if(!cur.cols){
            cur.cols=d-a;cur.rows=cur.xyz.length/(3*cur.cols);
            if(!Number.isInteger(cur.rows)||cur.rows<2||cur.cols<3)throw Error('Unexpected '+id+' loft '+cur.key);
          }
        }};
      try{
        // The original builders publish tip positions and store t0_. Never let a
        // diagnostic or cache miss overwrite the actor's live state.
        const copy={...e,tips:[]};
        if(probe)quadBuild(copy,{...config.rig(),extra:probe});else raw(copy,0,true);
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
        if(config.ju)juSkin();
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
      return !!meta&&p.rows===meta.rows&&(p.cols===meta.cols||config.resample?.(p,meta));
    }
    function raster(parts,view,write){
      const {width:W,height:H,k,ox,oy,ob}=view,depth=new Float32Array(W*H).fill(-Infinity);
      const byKey=layout().byKey;
      for(const p of parts){
        const meta=p.paint?byKey[p.key]:null,v=p.xyz,C=p.cols,R=p.rows;
        if(p.paint&&!matches(p,meta))throw Error(id+' strip mismatch '+p.key);
        const a=[];
        for(let i=0;i<v.length;i+=3){
          const u=(i/3%C)/(C-1);
          const s=p.reverse?1-u:u,t=Math.floor(i/3/C)/(R-1);
          a.push([v[i]*k+ox,(v[i+1]+v[i+2]*ob)*k+oy,v[i+2],p.paint?.transpose?t:s,p.paint?.transpose?s:t]);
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
            depth[i]=z;
            write(i,meta,s*A[3]+t*B[3]+q*C[3],s*A[4]+t*B[4]+q*C[4],p);
          }
        }
        for(let j=0;j<R-1;j++)for(let i=j*C;i<j*C+C-1;i++){
          tri(a[i],a[i+1],a[i+C+1]);tri(a[i],a[i+C+1],a[i+C]);
        }
      }
    }
    function measure(e,coverage){
      if(coverage.length!==size*size)throw Error('Expected a 1024x1024 coverage mask');
      const parts=mesh(e),view=project(parts,240,2,GL.M.ob),v=new Uint8Array(view.width*view.height);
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
          const u=p.reverse?1-i/(p.cols-1):i/(p.cols-1);
          const t=j/(p.rows-1);
          const X=Math.round((x+.5+(p.paint.transpose?t:u)*(w-1))*16),Y=Math.round((y+.5+(p.paint.transpose?u:t)*(h-1))*16);
          const k=(p.offset+j*p.cols+i)*4;
          const fx=p.paint.eye?1:p.paint.hot?4:p.paint.fx||0;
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
      if(active!==id||!api.enabled||e.k!==id||e.B!==FT[id])return;
      const mapped=mapping(e);
      if(!mapped)return;
      const length=4*(M.n-start);
      // A variable player weapon may follow a fixed painted body.
      if(mapped.bytes.length!==length&&!(mapped.bytes.length<length&&config.prefix?.(e)))return;
      const values=mapped.bytes;
      config.heat?.(e);
      // Soak/frost affects the whole animal. Animated slots below already
      // contain the status tint in the live numerator, so apply it only once.
      if(config.figure)tint.set(e.F.tn_||[1,1,1]);
      else if(config.status){tint[0]=M.tr;tint[1]=M.tg;tint[2]=M.tb}
      const buf=new Uint8Array(M.F.buffer);
      for(const {slot,base,offset} of mapped.samples){
        const b=(start+offset)*32+20;
        for(let i=0;i<3;i++)scale[3*slot+i]=buf[b+i]/base[i];
      }
      for(let i=0,b=start*32;i<values.length;i+=4,b+=32){
        let mat=values[i];
        if(!mat)continue;
        if(mat>=68&&mat<84){
          if(e.act||e.enr)continue; // original hot iris
          mat-=64;
        }else if(mat>=20&&mat<36&&buf[b+27]!==255)mat-=16;
        buf[b+15]=mat;
        buf[b+20]=values[i+1];buf[b+21]=values[i+2];buf[b+22]=values[i+3];
      }
    }
    return {id,apply,ju:config.ju,sub:config.sub||2,alternate:!!config.closed&&!config.inside,legacy:config.legacy,shots:config.shots,inside:config.inside||[],twoSided:config.twoSided,form,mesh,plates,joints,layout,project,raster,measure,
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
  const api={ids,version,limit,inside,twoSided,heat,scale,tint,ahead,enter,lock,drop,enabled:true,ready:()=>!!page,waiting,texture:()=>page?.t,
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
if(typeof BUILD==='undefined')Object.assign(this,{ids:HuCast.ids,version:HuCast.version,limit:HuCast.limit,inside:HuCast.inside,twoSided:HuCast.twoSided});
