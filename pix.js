'use strict';
/* The boxes live in pixmap.js. The drawing underneath still works if the picture never comes. */
const PIX={},PIXF={},PIXQ=[],PIXPAIR={chest:'lid',lid:'chest',jin:'jinz',jinz:'jin'};
const PIXON=typeof PIXD!=='undefined'&&typeof PIXS!=='undefined'&&typeof PIXA!=='undefined';
const PIXV=(()=>{const s=typeof document!=='undefined'&&document.currentScript;return s&&/\?.*/.exec(s.src)?.[0]||''})();
const pixSrc=f=>'art/'+f+'.webp'+PIXV,pixOk=k=>PIX[k]?.ok===1;
const pixPlace=s=>s==='home'||s==='ting'||s==='yi'?'yuan':s;
const pixRock=s=>s==='bing'?'nx00_ice':s==='xuan'?'nx00_cloud':s==='guan'?'nx00_brick':'nx00_stone';
const pixGrass=[...Array(7)].map((_,i)=>'nx01_zhu_tuft'+i).concat('nx01_zhu_stub');
const pixAt=(s,k)=>{s=pixPlace(s);const n=s+'_'+k,q=PIXON&&PIXS[s]?.[k];if(!q||!pixOk(n))return null;
 // A stand without its moving drum is no use. Keep the old set together.
 if(q[2]?.mv?.some(m=>m[4]==='gu')&&!(pixOk('gu')&&pixOk('gutas')))return null;
 return {k:n,...q[2]}};
const pixSkySlot=k=>k==='nx10_crescent'?'moon':k==='nx10_sun'?'skySun':'skyMoon';
function pixSky(s){
 if(s==='ting')return ['nx10_crescent'];
 if(s==='zhu')return ['nx10_sun','nx10_moon'];
 if(['home','chang','tian','feng','huang','ze','ming'].includes(s))return ['nx10_sun'];
 return s==='qing'?['nx10_moon']:[]
}
function pixSet(s){
 const place=pixPlace(s),ks=Object.keys(PIXS[place]||{}).map(k=>place+'_'+k);
 const rock=pixRock(s);ks.push(rock+'_rim',rock+'_roof');
 if(s==='zhu')ks.push(...pixGrass);
 if(s==='xuan')ks.push(...xuCloudKeys);
 ks.push(...parkKeys(SCN[s]),...pixSky(s));
 if(ks.some(k=>PIXD[k]?.[2]?.mv?.some(m=>m[4]==='gu')))ks.push('gu','gutas');
 if(HSET[s])ks.push(...HSET[s]);
 if(s==='home')ks.push('maple');
 else if(s!=='ting'&&s!=='yi'){ks.push('stele0','stele1','stelesun');if(SCN[s]?.base)ks.push('post')}
 return ks.filter(k=>PIXD[k])
}
/* Share an Image, including on the fast path. Let the browser defer decoding the next road. */
function pixGo(k,ahead=false){
 const f=PIXD[k][0],q=PIX[k]=PIXF[f]||(PIXF[f]={ok:0});
 if(q.im){if(!ahead&&!q.ok)q.im.fetchPriority='auto';return q}
 const im=q.im=new Image();im.decoding='async';if(ahead)im.fetchPriority='low';
 q.job=new Promise(r=>q.finish=r);
 const end=ok=>{
  if(PIXF[f]!==q||q.ok)return;
  q.ok=ok;pixSerial++;im.onload=im.onerror=null;q.finish(ok);q.finish=null;
  if(ok===1&&pixItem(k))PIXQ.push(k)
 };
 im.onload=()=>{
  const done=()=>end(im.naturalWidth?1:-1);
  if(!im.decode||im.fetchPriority==='low')done();else im.decode().then(done,()=>end(-1))
 };
 im.onerror=()=>end(-1);im.src=pixSrc(f);
 return q
}
let pixTurn=0,pixSerial=0;
function pixKeep(ks){
 pixTurn++;
 const keep=new Set(ks.map(k=>PIXD[k][0]));
 for(const k in PIX)if(!keep.has(PIXD[k][0])||PIX[k].ok<0)delete PIX[k];
 for(const f in PIXF)if(!keep.has(f)||PIXF[f].ok<0){
  const q=PIXF[f],im=q.im;delete PIXF[f];im.onload=im.onerror=null;
  if(q.finish)q.finish(-1);
  im.removeAttribute('src')
 }
}
function pixBoot(){
 if(!PIXON)return;
 for(const k of ['hut','maple'])if(PIXD[k])pixGo(k);
 for(const k of HSET.home)if(PIXD[k])pixGo(k,true)
}
const pixGoods=['nx09_seal','nx09_mo','nx09_jing','nx09_shi','nx09_jiu'];
function pixItem(k){
 if(PIXA[k])return [k,PIXA[k][2]==='q'?A?.q:A];
 if(pixGoods.includes(k))return [k.slice(5),k==='nx09_seal'?A:A?.q]
}
const pixSmall=()=>Object.keys(PIXA).concat(pixGoods).filter(k=>{const[n,o]=pixItem(k);return PIXD[k]&&!o?.[n]?.pix});
const pixRoads=()=>(L.roads||[]).flatMap(r=>roadKeys(r.sc));
// A late piece can need an on-time companion. Keep only the sources still in use.
function pixTrim(){
 if(!PIXON||pixWait.now)return;
 const s=A.s,next=pixNext();
 pixKeep([...ledgeKeys(L),...pixRoads(),...pixSmall(),...next,...s.jobs.flatMap(j=>j.keys)]);
 pixFetch(next)
}
function pixBegin(key,same){
 if(!PIXON)return [];
 if(pixWait.now){pixTurn++;return []}
 const now=same?A.s.jobs.flatMap(j=>j.keys):pixSet(key);
 const ks=[...new Set([...now,...ledgeKeys(L),...pixRoads(),...pixSmall()])],next=pixNext();
 pixKeep([...ks,...next]);
 for(const k of ks)pixGo(k);
 pixFetch(next);
 return ks
}
// The scenery and the resident skin load in parallel under the same limits.
const PIX_TOTAL_MS=6000,PIX_IDLE_MS=1800;
// Count successful arrivals, not errors or the images already waiting in the cache.
function* pixWait(ks){
 const start=performance.now(),pending=new Set(ks.filter(k=>PIX[k]?.ok===0));
 let last=start;
 while(!pixWait.now&&pending.size){
  const now=performance.now();
  for(const k of pending)if(PIX[k]?.ok!==0){
   if(pixOk(k)||!PIX[k]&&pixItem(k))last=now;
   pending.delete(k)
  }
  if(!pending.size||now-start>=PIX_TOTAL_MS||now-last>=PIX_IDLE_MS||navigator.onLine===false)break;
  pixWait.bar=.01+.23*(1-pending.size/ks.length)+.14*(now-start)/PIX_TOTAL_MS;
  yield null
 }
}
function pixNext(){
 if(!run||!L||run.dojo)return [];
 const next=b=>SCS[b]?plainOf(b):'home',roads=(L.roads||[]).map(r=>r.sc);
 let places=[];
 if(run.at==='qi')places=[run.qi?.first?next(0):'home'];
 else if(run.base||run.at==='home')places=[next(0)];
 else if(run.demo)places=['home',save.run?.r?.at==='rest'?'ting':save.run?.r?.sc,next(0)];
 else if(roads.length)places=roads;
 else if(run.at==='rest')places=[next(run.lvl+1)];
 else if(run.at==='den'||run.at==='map'){
  const after=next(run.lvl+1);
  places=after==='home'?['home']:['ting',after]
 }
 const lists=places.filter(s=>s&&SCN[s]).map(s=>{
  const ks=pixSet(s),rock=pixRock(s)+'_ledge';
  if(pixPlace(s)!=='yuan'){
   const parts=[rock,ledgeFace({k:'p'},SCN[s]),'nx03_bridge','nx03_post','nx03_shelf','nx03_strut'];
   if(s==='tian'||s==='ming')parts.push('nx03_bridge_snow','nx03_shelf_snow');
   ks.push(...parts.filter(k=>PIXD[k]))
  }
  return ks
 });
 // Alternate the two routes. No single stuck request can hold up the rest of the queue.
 const out=new Set();
 for(let i=0;lists.some(a=>a.length>i);i++)for(const a of lists)if(a[i])out.add(a[i]);
 return [...out]
}
function pixFetch(keys){
 const id=pixTurn;
 const take=()=>{
  if(id!==pixTurn)return;
  while(keys.length&&PIX[keys[0]])keys.shift();
  if(!keys.length)return;
  const q=pixGo(keys.shift(),true);
  let timer=setTimeout(()=>{timer=0;take()},700);
  q.job.then(()=>{if(timer){clearTimeout(timer);take()}})
 };
 for(let i=0;i<4;i++)take()
}
function pixAhead(){
 // Entry has already fixed the occupant (some scenery has two). The
 // gauntlet order is also fixed. Never draw another random choice here.
 if(!pixWait.now&&run&&!run.demo){
  const d=run.dojo;
  if(d?.rush)HuCast.ahead(d.rush[d.i+1]);
  else if(!d&&run.at==='map'&&L.exit?.to==='den')HuCast.ahead(lordOf(L.sc))
 }
 if(!PIXON)return;
 const s=A.s,keys=pixWait.now?[]:pixNext();
 s.checked=-1;
 pixQueueSteps(s);
 for(const r of L.roads||[])for(const k of roadKeys(r.sc))if(!r.pic.used.includes(k)){
  pixJob(s,[k],()=>{
   if(!r.pic.used.includes(k))pixSwap(r,'pic',roadPic(r))
  })
 }
 if(pixWait.now){s.keep=new Set(Object.keys(PIX));return}
 s.keep=new Set([...keys,...pixRoads(),...pixSmall()]);
 pixKeep([...s.keep,...s.jobs.flatMap(j=>j.keys)]);
 pixFetch(keys)
}
function pix(c,k,b){if(!pixOk(k))return false;const[x0,y0,x1,y1]=b||PIXD[k][1];c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(PIX[k].im,x0,y0,x1-x0,y1-y0);return true}
function pixPart(n,k){
 if(!pixOk(n))return null;
 const s=spr(...PIXD[n][1],min(k,A.k),c=>pix(c,n));s.pic=1;return s
}
function pixRound(c,X){const[x0,,x1]=PIXD[X.k][1],w=x1-x0;for(const d of[-w,0,w]){c.save();c.translate(d,0);pix(c,X.k);c.restore()}}
function pixStrip(X,k){
 const [l,t,r,b]=PIXD[X.k][1];
 // A pixel from the other end on each side, with an integral period.
 const w=r-l,n=Math.ceil(w*min(k,A.k)),z=n/w;
 const s=spr(l-1/z,t,r+1/z,b,z,c=>pixRound(c,X));
 s.x=l;s.w=w;s.u0=1/s.t.w;s.u1=(n+1)/s.t.w;s.pic=1;return s
}
function pixTexture(cv,o){
 const t=GL.tex(cv,o);cv.width=cv.height=0;return t
}
// Keep the luminance used by the ink pass. Change only chroma, fading it at both ends.
function rockTone(q){
 if(q.snow||q.k==='tian'||q.k==='ming'||q.k==='bing')return null;
 const mid=F3(q.rk[1]),v=F3(q.rk[0]).map((c,i)=>.3*c+.7*mid[i]);
 const y=.30*v[0]+.59*v[1]+.11*v[2],d=v.map(c=>c-y),z=min(1,.21/max(.001,...d.map(Math.abs)));
 return d.map(c=>c*z)
}
function rockInk(a,tone){
 for(let i=0;i<a.length;i+=4)if(a[i+3]){
  // Spare the ochre roots. Solve green last, after red and blue have rounded.
  const y=.30*a[i]+.59*a[i+1]+.11*a[i+2],keep=cl(.16+.012*(a[i]-a[i+2]),.16,.85),f=4*y*(1-y/255)*(1-keep);
  a[i]=y+keep*(a[i]-y)+f*tone[0];
  a[i+2]=y+keep*(a[i+2]-y)+f*tone[2];
  a[i+1]=(y-.30*a[i]-.11*a[i+2])/.59
 }
}
function pixTile(k,w,h,tone){
 const im=PIX[k].im,z=k.endsWith('_ledge')?1:min(1,A.k/1.7,im.width/w,im.height/h),cv=mk(w*z,h*z);
 const c=cv.getContext('2d',{willReadFrequently:!!tone});c.imageSmoothingQuality='high';c.drawImage(im,0,0,cv.width,cv.height);
 if(tone){const img=c.getImageData(0,0,cv.width,cv.height);rockInk(img.data,tone);c.putImageData(img,0,0)}
 return cv
}
// A transition owns its old texture until the last frame, or the next level.
const pixFades=new Set();
const pixPivot=(p,offset)=>({...p,...offset(p),prev:p.prev&&pixPivot(p.prev,offset)});
function pixFade(p,old,release){
 p.prev=old;p.blend=0;
 pixFades.add({p,release,start:performance.now()})
}
function pixSwap(o,key,p){
 const old=o[key];o[key]=p;
 if(!old)return;
 pixFade(p,old,()=>{
  GL.drop(old.t);
  if(old.mv)for(const m of ecParts(old))GL.drop(m.t)
 })
}
function pixAdvance(finish=false){
 if(!pixFades.size)return;
 const now=performance.now();
 for(const f of pixFades){
  const t=finish?1:cl((now-f.start)/300);
  f.p.blend=t*t*(3-2*t);
  if(t===1){f.p.prev=null;f.release();pixFades.delete(f)}
 }
}
// Shared objects arrive independently. Stage each half of a pair on a separate frame.
function pixObject(){
 if(!PIXQ.length||!A?.q)return false;
 const k=PIXQ.shift(),pair=PIXPAIR[k];
 if(!pixOk(k)||pair&&!pixOk(pair))return false;
 const q=PIX[k];
 if(!q.part){
  q.part=spr(...PIXD[k][1],min(1.7,A.k),c=>pix(c,k),{dry:1});q.part.pix=1
 }
 if(pair&&!PIX[pair].part){if(!PIXQ.includes(pair))PIXQ.push(pair);return true}
 for(const key of pair?[k,pair]:[k]){
  const [name,slot]=pixItem(key);
  pixSwap(slot,name,PIX[key].part);
  delete PIXF[PIXD[key][0]];delete PIX[key]
 }
 return true
}
function pixJob(s,keys,paint){
 if(keys.every(k=>PIXD[k]))s.jobs.push({keys,paint})
}
function pixSceneJobs(s){
 if(!PIXON)return;
 const key=s.k,g=s.g,place=pixPlace(key),rock=pixRock(key);
 for(const name of Object.keys(PIXS[place]||{})){
  const k=place+'_'+name,m=/^([oih])(\d+)$/.exec(name);
  if(m){
   const a=m[1],i=+m[2],bank={o:s.out,i:s.ins,h:s.hang}[a],old=bank[i];
   if(!old||old.pm)continue;
   const drum=PIXD[k][2]?.mv?.some(v=>v[4]==='gu');
   pixJob(s,drum?[k,'gu','gutas']:[k],()=>{
    if(!ecPrep(s,a,i))return false;
    const p=landProp(s,a,i);
    ecPaintOne(s,a,i,p);pixSwap(bank,i,p)
   })
  }else if(name==='mid'||name.startsWith('far')){
   const mid=name==='mid',i=mid?'mid':+name[3],o=mid?s:s.far;
   if(!o[i].pic)pixJob(s,[k],()=>pixSwap(o,i,pixStrip({k},mid?1.1:[.55,.68,.8][i])))
  }else if(name==='gate'){
   if(!g.gate.pic)pixJob(s,[k],()=>pixSwap(g,'gate',pixPart(k,1.7)))
  }else if(name==='cun'||name==='inn'){
   const slot=name==='cun'?'C':'I';
   if(!s[slot].pic)pixJob(s,[k],()=>{
    const old=s[slot],p=s[slot]=pixTexture(pixTile(k,slot==='C'?1024:2048,1024),{wrap:1,mip:1});
    p.pic=1;pixFade(p,old,()=>GL.drop(old))
   })
  }
 }
 for(const part of ['rim','roof']){
  const k=rock+'_'+part;
  if(!s[part])pixJob(s,[k],()=>{
   const p=s[part]=s.o[part]=pixTexture(pixTile(k,512,part==='rim'?96:160,s.tone),{wrapX:1});
   pixFade(p,null,()=>{})
  })
 }
 if(key==='zhu'&&!s.stub.pic)for(const [i,k] of pixGrass.entries())
  pixJob(s,[k],()=>pixSwap(i===7?s:s.tuft,i===7?'stub':i,pixPart(k,1.5)));
 if(key==='xuan')xuClouds(s);
 for(const [k,n] of Object.entries(s.park))if(!g[n]?.pic&&!g['wait_'+n])pixJob(s,[k],()=>{parkLate(s,k)});
 if(place!=='yuan'&&!g.st0){
  const set=['stele0','stele1','stelesun'];
  for(const k of set)pixJob(s,set,()=>{parkLate(s,k)})
 }
 for(const k of pixSky(key))if(!g[pixSkySlot(k)]?.pic)
  pixJob(s,[k],()=>{
   const slot=pixSkySlot(k),p=spr(...PIXD[k][1],min(k==='nx10_crescent'?1.7:2,A.k),c=>pix(c,k),{dry:1});
   p.pic=1;
   if(g[slot])pixSwap(g,slot,p);else{g[slot]=p;pixFade(p,FXS.disc,()=>{})}
  });
 const house=HSET[key]|| (s.q.base?['post']:[]);
 for(const k of house)if(!g[k]?.pic&&k!=='moon'){
  const pair=k==='niche'||k==='slab';
  pixJob(s,pair?['niche','slab']:[k],()=>pixSwap(g,k,pixPart(k,1.7)))
 }
 if(key==='home'&&!g.maple)pixJob(s,['maple'],()=>pixFade(g.maple=pixPart('maple',1.6),null,()=>{}));
 for(const job of s.jobs)job.scene=true
}
// Retain the old drawing for each installed width until that width has its own new texture.
function pixQueueSteps(s){
 for(const [l,old] of s.waiting){
  const keys=ledgeKeys({led:[l],gm:[],bio:s.q,sc:s.k});
  if(!keys.length)continue;
  pixJob(s,keys,()=>{
   const p=ledgeMake(l);
   if(!p.pic)return;
   const mixed={...p};
   s.waiting.set(l,mixed);
   pixFade(mixed,old,()=>{
    s.waiting.delete(l);
    for(const x of s.waiting.values())if(x===old||x.prev===old)return;
    for(const k in s.led)if(s.led[k]===old){delete s.led[k];GL.drop(old.t);break}
   })
  })
 }
}
// One upload per playing frame. No asynchronous drawing into a newer scene.
function pixStep(){
 pixAdvance();
 if(!PIXON||pixObject()||pixWait.now||st==='load')return;
 const s=A?.s;
 if(!s?.ready||!s.jobs.length||s.checked===pixSerial)return;
 pixBake(s)
}
function pixBake(s){
 const i=s.jobs.findIndex(j=>j.keys.every(pixOk));
 if(i<0){s.checked=pixSerial;return}
 const job=s.jobs[i],wash=WASH,seed0=S;
 WASH=s.q.tint||s.q.snow?s.q:null;
 try{if(job.paint()===false)return true}finally{WASH=wash;S=seed0}
 s.jobs.splice(i,1);
 if(!s.keep)return true;
 const rest=new Set(s.jobs.flatMap(j=>j.keys));
 for(const k of job.keys)if(!s.keep.has(k)&&!rest.has(k)){
  const q=PIX[k];delete PIX[k];
  if(!Object.values(PIX).includes(q)){delete PIXF[PIXD[k][0]];q.im.removeAttribute('src')}
 }
 if(s.rockImage&&!rest.has(pixRock(s.k)+'_ledge'))freeRock(s);
 return true
}
