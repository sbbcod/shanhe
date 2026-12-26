'use strict';
/* Opening leaf. This script is beside the menu, before the engine scripts.
   The paper can take an input while the font and the first land are still arriving. */
const TiHome=(()=>{
 const el=id=>document.getElementById(id),menu=el('menu'),main=el('tiMain');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let api,ready=false,queued='',sheet='',choice=0,paint=null,skip=false;
 let left=false,center=.24,foot=.42,frozen=false,limit=0,origin=0;
 const tools=()=>document.body.classList.toggle('tiOn',!menu.hidden);
 tools();
 const isLog=()=>el('lgs')&&!el('lgs').hidden;
 function endWrite(){
   menu.classList.remove('tiWrite');
   if(paint)paint.t=paint.l;
   if(!ready)skip=true;
 }
 function queue(id){
   queued=id;
   el('tiLoad').textContent=id?'研墨中':'';
 }
 function back(){
   if(isLog()){el('lgs').querySelectorAll('button')[1].click();return true}
   if(queued){queue('');if(!sheet)return true}
   if(!sheet)return false;
   const button=sheet==='how'?'tiGuide':'tiRestart';
   el(sheet).hidden=true;sheet='';main.hidden=false;
   if(ready)layout();
   el(button).focus({preventScroll:true});
   return true;
 }
 function open(id){
   endWrite();queue('');
   sheet=id;main.hidden=true;el(id).hidden=false;
   if(id==='how')el('tiText').scrollTop=0;
   el(id==='how'?'tiClose':'tiCancel').focus({preventScroll:true});
 }
 function focusables(edges=true){
   const from=isLog()?el('lgs'):menu;
   return Array.from(from.querySelectorAll('button')).filter(b=>b.offsetParent&&!b.disabled&&(edges||!b.classList.contains('tiEdge')));
 }
 function scroll(dy){
   const box=isLog()?el('lgs'):sheet==='how'?el('tiText'):null;
   if(box)box.scrollTop+=dy;
 }
 function move(dx,dy){
   endWrite();
   const a=focusables(false),c=document.activeElement;
   if(!a.length)return;
   document.body.classList.add('pn');
   if(dx&&api&&c&&c.closest?.('#tiDiff')){change(dx);return}
   const i=a.indexOf(c?.closest?.('#tiDiff')?el('df'):c);
   a[i<0?0:(i+(dx||dy)+a.length)%a.length].focus({preventScroll:true});
 }
 function start(){
   if(isLog()||sheet){back();return}
   el('go').click();
 }
 // Do not start a level generator inside the generator loading the title.
 menu.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;
   endWrite();
   if(ready)return;
   if(b.id==='lgb')queue('');
   if(['tiGuide','tiClose','tiCancel','tiTry','lgb'].includes(b.id))return;
   if(api&&['df','tiLess','tiMore','tiSound','tiRestart'].includes(b.id))return;
   if(api)SND.wake();
   e.preventDefault();e.stopImmediatePropagation();queue(b.id);
 },true);
 addEventListener('pointerdown',()=>{if(!menu.hidden)endWrite()},true);
 addEventListener('keydown',e=>{
   if(menu.hidden||e.ctrlKey||e.metaKey||e.altKey)return;
   if(e.key==='Escape'){if(!back())endWrite();e.preventDefault();return}
   if((sheet==='how'||isLog())&&(e.key==='PageDown'||e.key==='PageUp')){
     e.preventDefault();scroll(e.key==='PageDown'?96:-96);return;
   }
   if(e.key==='Tab'&&(sheet||isLog())){
     e.preventDefault();move(0,e.shiftKey?-1:1);return;
   }
   if(e.key.startsWith('Arrow')||e.key==='Enter'||e.key===' ')endWrite();
   if(!ready&&e.key.startsWith('Arrow')){
     e.preventDefault();move(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0,e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0);
   }
   if((!ready||e.key===' ')&&(e.key==='Enter'||e.key===' ')&&!e.repeat&&!focusables().includes(document.activeElement)){
     e.preventDefault();start();
   }
 },true);
 el('tiGuide').onclick=()=>open('how');
 el('tiClose').onclick=el('tiCancel').onclick=back;
 el('tiTry').onclick=()=>{
   back();
   if(!api){queue('tiTry');return}
   el(api.virgin()?'go':'rm').click();
 };
 function checkpoint(q){
   const r=q.r,rest=r.at==='rest',den=r.at==='den';
   let sc=r.sc||SCOF[r.bp]||(!den&&plainOf(q.b));
   if(den&&SCN[sc]?.base)sc=sc==='zhu'?'tian':SCOF[r.bp];
   const n=q.b*3+(rest||den?3:SCN[sc]?.base?1:2);
   const place=rest?'歇脚处':SCN[sc]?.n||ACTN[q.b];
   return '第'+'一二三四五六七八九'[n-1]+'关'+(rest?'后':'')+'　'+place+'　'+DIFF[Math.min(4,r.df||0)].n;
 }
 function lastFall(){
   if(!Array.isArray(save.log))return '';
   for(let i=save.log.length-1;i>=0;--i){
     const entry=save.log[i];if(entry?.end!==2)continue;
     const k=entry.by;
     if(typeof k!=='string')continue;
     if(k==='haz_icl')return '上回被冰锥砸中';
     if(k==='haz_heis')return '上回掉进冰水';
     if(k==='zhangbao')return '上回被瘴气炸倒';
     if(Object.hasOwn(api.causes,k))return '上回'+api.causes[k];
     const name=Object.hasOwn(BNAME,k)?BNAME[k][0]:Object.hasOwn(WHO3,k)?WHO3[k]:'';
     return name?'上回败给'+name:'';
   }
   return '';
 }
 function record(q,first){
   const r=q?.r,stock=WK.includes(save.s0)&&save.own[save.s0]?save.s0:'lang';
   const w=r?r.ws[Math.min(r.si||0,r.ws.length-1)].w:stock;
   const here=el('tiPlace'),story=el('tiStory');
   if(first){
     here.textContent='';story.textContent='斩一只墨妖，还一片青绿。';return;
   }
   here.textContent=(q?checkpoint(q)+'　':'')+'手持'+WPN[w].n;
   const loss=lastFall();
   story.textContent='通关 '+save.win+' 次　最好 '+save.best+'%'+(loss?'　'+loss:'');
 }
 function grade(){
   const d=DIFF[choice],locked=choice>save.tier;
   const desc=d.d+(locked?'　通关'+DIFF[choice-1].n+'解开':'');
   el('tiDiff').classList.toggle('locked',locked);
   el('tiGrade').textContent=d.n;
   el('tiDesc').textContent=desc;
   el('df').title=desc;
   el('df').setAttribute('aria-label',el('tiInk').textContent+d.n+'，左右换墨色');
   Array.from(el('tiGradations').children).forEach((mark,i)=>{
     mark.classList.toggle('here',i===choice);
     mark.classList.toggle('sealed',i>save.tier);
   });
 }
 function change(by){
   SND.wake();SND.play('paper',.7);
   choice=(choice+by+DIFF.length)%DIFF.length;
   if(choice<=save.tier){save.df=choice;keep()}
   grade();
 }
 function voice(){
   el('tiSound').setAttribute('aria-pressed',SND.on?'true':'false');
   el('tiVoice').textContent=SND.on?'开':'关';
 }
 function options(){
   const q=api.saved(),first=api.virgin();
   el('go').textContent=q?'续笔':'提笔';
   el('gn').hidden=!q&&!first;el('gn').textContent=first?'直接上路':'回草堂';
   el('rm').hidden=first;el('tiRestart').hidden=!q;
   el('tiInk').textContent=q?'新局墨色':'墨色';
   choice=save.df=Math.min(save.df||0,save.tier||0,4);
   grade();record(q,first);voice();
 }
 function bind(o){
   api=o;options();
   el('tiSound').onclick=()=>{el('snd').click();voice()};
   el('df').onclick=el('tiMore').onclick=()=>change(1);
   el('tiLess').onclick=()=>change(-1);
   // A locked preview never changes the next game's difficulty.
   const settle=()=>{if(choice!==save.df){choice=save.df;grade()}};
   for(const k of ['focusin','pointerdown'])menu.addEventListener(k,e=>{
     if(!e.target.closest('#tiDiff'))settle();
   });
   el('tiRestart').onclick=()=>{
     const q=api.saved();if(!q)return;
     el('tiLoss').textContent=checkpoint(q)+'　重开用'+DIFF[save.df].n;
     open('tiConfirm');
   };
   el('tiDiscard').onclick=()=>{
     if(sheet!=='tiConfirm')return;
     SND.wake();back();api.restart();
   };
 }
 function show(on){
   if(on){tools();if(ready)layout();return}
   document.body.classList.remove('tiOn');
   if(ready){
     endWrite();skip=false;
     if(sheet){el(sheet).hidden=true;sheet='';main.hidden=false}
   }
 }
 // In these paintings the sun, the moon or the mouth of the volcano is on the right.
 // The turning hint of the phone wrapper always needs the far left of its frame.
 function prepare(sc,turned){
   ready=false;frozen=false;paint=null;
   left=!turned&&['tian','ze','yan','zhang','xuan'].includes(sc);
   menu.classList.toggle('tiLeft',left);
   menu.classList.add('tiCold');
 }
 function layout(){
   if(menu.hidden)return;
   const box=el('tiDock').getBoundingClientRect();
   const edge=left?box.right:box.left;
   const span=left?innerWidth-edge:edge;
   center=span>0?Math.min(.4,Math.max(.13,span/innerWidth*(run?.show ? .46 : .43))):.24;
   if(left)center=1-center;
   const top=el('rec').getBoundingClientRect().top;
   if(top>80){
     menu.style.setProperty('--bank',top+'px');
     foot=Math.max(.27,Math.min(.6,top/innerHeight-.065));
   }
   if(ready&&st==='menu'&&!run.show)place(false);
   frozen=false;
 }
 // Both ends of a den have a wall. Leave those columns outside the camera,
 // even if the player turns a short phone or stretches an ultrawide window.
 function position(){return W<=H ? .485 : center}
 function place(reset){
   const x=Math.max(origin,Math.min(L.len*.6,104+W/Z0*position())),y=sit(L,x,0);
   L.start.x=x;L.start.y=y;
   if(!reset&&P.x>=x-1)return;
   P.F.x=P.x=x;P.F.y=P.y=cam.ly=y;cam.y=y-120;
   for(const c of P.F.cl)c.reset();
 }
 function compose(){
   Z=Math.max(Z,W/(L.len-200));
   const vw=W/Z,edge=80+vw/2;
   cam.x=Math.max(edge,Math.min(L.len-edge,P.x+vw*(.5-position())));
   if(W<=H)cam.y=cam.ly+H/Z*(.5-foot);
   limit=Math.min(L.len-520,L.len-100-vw*(1-position()));
   if(paint){
     paint.x=P.x;paint.y=cam.ly-56;paint.r=1.12*Math.hypot(W,H)/Z;
   }
 }
 function begin(){
   layout();
   if(!run.show){origin=L.start.x;place(true)}
   paint={x:P.x,y:P.y,r:0,t:0,l:1.28};L.blooms.push(paint);
   if(skip||reduced.matches)paint.t=paint.l;
   menu.classList.remove('tiCold');
   menu.classList.toggle('tiWrite',!paint.t);
   ready=true;compose();
   if(queued){
     const id=queued==='tiTry'?(api.virgin()?'go':'rm'):queued;queue('');
     if(!isLog()&&!el(id).closest('[hidden]'))el(id).click();
   }
 }
 // Reduced motion keeps the pose still. Input and pending art continue to be polled.
 function still(redraw){
   if(!reduced.matches)return false;
   if(pixFades.size){pixAdvance(true);if(frozen)redraw()}
   const held=frozen;frozen=true;return held;
 }
 // Replace the tiny pre-script click catcher once our event handlers exist.
 menu.onclick=null;
 if(menu.dataset.first){const b=el(menu.dataset.first);delete menu.dataset.first;b.click()}
 reduced.addEventListener?.('change',()=>{frozen=false;if(reduced.matches)endWrite()});
 return {bind,options,move,show,prepare,begin,layout,compose,still,back,start,scroll,focusables,get limit(){return limit}};
})();
