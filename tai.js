'use strict';
/* ---- the workbench: any road, any beast, any two weapons, at once ----
   what is done here happens to a copy of the book. the real one is laid aside while a trial lasts, nothing is written down, and it is put back on the way out */
const TAI=(()=>{
 const host=location.hostname,on=/[?&]debug\b/.test(location.search)||host==='localhost'||/\.local$/.test(host)||/^(10|192\.168|172\.(1[6-9]|2\d|3[01]))\./.test(host),KEY='ybsh.tai';
 const HERE={map:'从头走',altar:'祭坛前',gate:'走到头',den:'神兽门前'},ELSE={home:'草堂',ting0:'第一幕歇脚处',ting1:'第二幕歇脚处',yi:'起笔'},TABS={go:'关卡',ws:'兵器',b:'强化',how:'打法'},HRS=['清晨','黄昏','月夜','大雪'];
 let cfg={},tab='go',from='menu',word_='',last=null,real=null;
 try{cfg=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
 const base=sc=>!!SCN[sc]&&!!SCN[sc].base,land=sc=>!ELSE[sc],cap=b=>b.s==='X'?1:b.s==='W'?3:5,lines=q=>q===5?AFY:AFK;
 const el_=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!==undefined)e.textContent=s;return e};
 /* whatever was chosen before may no longer be in the game */
 function fix(){
  const c=cfg,one=(k,a,d)=>{if(!a.includes(c[k]))c[k]=d};
  one('sc',[...SCS.flat(),...Object.keys(ELSE)],'zhu');
  const q=SCN[c.sc],b=land(c.sc)?q.b:0;
  one('at',!land(c.sc)?['map']:base(c.sc)?['map','gate']:Object.keys(HERE),'map');
  one('ld',land(c.sc)?lords(c.sc):[],'');one('ap',ALT[b],'');one('zn',(base(c.sc)?ZIS:ZIA)[b],'');one('mod',base(c.sc)?[]:Object.keys(MODS),'');
  one('hr',[0,1,2,3],0);one('df',DIFF.map((_,i)=>i),0);one('rl',Object.keys(REL),'');one('hp',[1,.5,.2],1);one('coin',[0,200,2000],0);
  for(const k of['god','ink','one','few'])c[k]=c[k]?1:0;
  c.ws=(Array.isArray(c.ws)?c.ws:[]).filter((w,i,a)=>w&&WPN[w.w]&&a.findIndex(o=>o&&o.w===w.w)===i).slice(0,2);if(!c.ws.length)c.ws=[{w:'lang',q:0,af:[]}];
  for(const w of c.ws){w.q=QN[w.q]?w.q:0;w.af=(Array.isArray(w.af)?w.af:[]).filter((a,i,l)=>lines(w.q).includes(a)&&afOk(w.w,a)&&l.indexOf(a)===i).slice(0,AFN[w.q])}
  c.b=c.b&&typeof c.b==='object'?c.b:{};for(const k in c.b)if(!BN[k]||BN[k].off||!(c.b[k]>0))delete c.b[k];else c.b[k]=min(c.b[k]|0,cap(BN[k]));
  try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}
 }
 /* ---- the book laid aside ---- */
 function aside(){real=save;save=JSON.parse(JSON.stringify(save));toy(1);delete save.run;save.seen.base=save.seen.qi=1;save.tier=4;save.soul=max(save.soul,9999)}
 function off(){if(!real)return;const t=save;save=real;real=null;toy(0);let n=0;for(const k of['calm','btn','rmb'])if(t[k]!==save[k]){save[k]=t[k];n=1}if(n)keep()}
 /* ---- what he has on him ---- */
 function dress(r){r.ws=cfg.ws.map(w=>({w:w.w,q:w.q,af:[...w.af],cd:0}));r.si=0;r.w=r.ws[0].w;r.b={...cfg.b};r.path=Object.keys(cfg.b);r.rl=cfg.rl;r.df=cfg.df;r.tai={god:cfg.god,ink:cfg.ink,one:cfg.one,few:cfg.few,hp:cfg.hp,put:''}}
 function go(o={}){
  fix();const c={...cfg,...o},again=o.again&&last;UI.loose();aside();run=UI.blank(cfg.ws[0].w,cfg.df);dress(run);best=0;
  Object.assign(run,{zi:[],inf:{},hr:c.hr,coin:c.coin,rage:0});if(run.rl)relOn(run.rl);run.hp=maxHp();run.ink=maxInk();run.flask=flasks_();
  if(c.sc==='home'){run.base=1;return UI.enter(0,{at:'home'})}
  if(c.sc==='yi'){Object.assign(run,{demo:1,sc:'yi',goods:{},qi:{first:0,back:'home'}});return UI.enter(0,{at:'qi'})}
  if(!land(c.sc)){const b=+c.sc[4];run.lvl=b;run.sc=SCS[b][1];return UI.hub()}
  const b=SCN[c.sc].b;Object.assign(run,{sc:c.sc,mod:c.mod,ld:c.ld||null,ap:c.ap||null,zn:c.zn||null});
  // once more is the same ground, not another drawing of it
  if(again)Object.assign(run,{sd:last.sd,zn:last.zn,ld:last.ld});
  if(c.at==='altar'||c.at==='gate')run.tai.put=c.at;
  UI.enter(b,{at:c.at==='den'?'den':'map'});last={sd:run.sd,zn:run.zn,ld:run.ld}
 }
 /* the land is made and nobody stands on it yet */
 function ready(){
  const t=run.tai,big=f=>BNAME[f.k];if(t.few&&run.at==='map'){L.foes=L.foes.filter(big);L.ar=[]}
  const to=t.put==='gate'?L.exit:t.put==='altar'?L.foes.find(big):null;t.put='';if(!to)return;
  for(const d of[300,-300,380,-380,220,-220,140,-140,80,-80]){const x=to.x+d,y=colY(x,to.y-40);if(y===null||abs(y-to.y)>90||inRock(x,y-50)||parkHot(x,y))continue;L.start={...L.start,x,y,f:d>0?-1:1};return}
 }
 function step(){
  const t=run.tai;if(t.god&&!P.dead)run.hp=maxHp();
  if(t.ink){run.ink=maxInk();run.flask=max(run.flask,flasks_());if(!(P.rg>0))run.rage=100;for(const q of run.ws)if(q.cd>.2)q.cd=.2}
  if(boss&&!boss.tai_){boss.tai_=1;if(t.hp<1)boss.hp=boss.mx*t.hp}
 }
 /* a blow that would have been the last */
 const spare=()=>{if(!run||!run.tai||!run.tai.god)return false;run.hp=maxHp();return true};
 function end(w){
  if(st==='over')return;st='over';for(const k of['ow','oh','ox','pic','sv'])$(k).hidden=true;
  const e=boss&&!boss.dead&&boss;$('ot').textContent=w?'胜':'笔断了';$('od').textContent=e?`${BNAME[e.k][0]}还剩 ${max(1,Math.round(e.hp/e.mx*100))}% 的血。`:'试的这一局不记进存档。';
  $('os').replaceChildren(...[DIFF[run.df].n,`最高连击 ${best}`,`斩妖 ${run.kills}`,`弹反 ${run.pr||0}`,`识破 ${run.pd||0}`,`挨了 ${Math.round(run.took||0)} 点`,`用时 ${mmss(run.t)}`].map(t=>el_('span','',t)));
  $('ag').textContent='再来一次';$('y2').textContent='换一套';SND.tune('flute');$('hud').hidden=$('bb').hidden=true;UI.show('over');$('ag').focus()
 }
 /* ---- the page ---- */
 const chip=(id,on,f,name,c='#4a4452',more='')=>{const b=el_('button','tl sc');b.dataset.d=id;b.setAttribute('aria-pressed',!!on);b.style.setProperty('--c',c);const s=el_('span','brush',name);if(more)s.append(el_('small','',more));b.append(s);b.onclick=()=>{SND.wake();f();SND.play('paper',.5);page()};return b};
 const row=(name,...x)=>{const d=el_('div','taR'),q=el_('div','tls');q.append(...x);d.append(el_('b','brush',name),q);return d};
 const pickOf=(id,k,all,c)=>Object.entries(all).map(([v,n])=>{const x=typeof cfg[k]==='number'?+v:v;return chip(id+v,cfg[k]===x,()=>{cfg[k]=x},n,c)});
 const PAGE={
  go(){
   const tile=k=>{const q=SCN[k],b=el_('button','tl plc'),i=el_('i');b.dataset.d='p'+k;b.setAttribute('aria-pressed',cfg.sc===k);i.style.background=`linear-gradient(${q.sky.join(',')} 62%,${q.pal[0][0]} 64%,${q.pal[0][1]})`;b.append(i,el_('span','brush',q.n),el_('small','',lords(k).map(b=>BNAME[b][0]).join('、')||'没有神兽'));b.onclick=()=>{SND.wake();cfg.sc=k;SND.play('paper',.5);page()};return b};
   const o=[row('从哪进',...pickOf('a','at',!land(cfg.sc)?{map:HERE.map}:base(cfg.sc)?{map:HERE.map,gate:HERE.gate}:HERE,'#a3241c')),...SCS.map((a,b)=>row(ACTN[b],...a.slice().sort((x,y)=>base(y)-base(x)).map(tile)))];
   o.push(row('别处',...pickOf('p','sc',ELSE)));if(!land(cfg.sc))return o;
   const b=SCN[cfg.sc].b,ld=lords(cfg.sc),nm=a=>Object.fromEntries([['','随它'],...a.map(k=>[k,BNAME[k][0]])]);
   if(ld.length>1)o.push(row('神兽',...pickOf('l','ld',nm(ld))));
   if(cfg.at==='den')return o;
   if(!base(cfg.sc)&&ALT[b].length>1)o.push(row('祭坛',...pickOf('t','ap',nm(ALT[b]))));
   if(!base(cfg.sc))o.push(row('路',...pickOf('m','mod',Object.fromEntries([['','平路'],...Object.entries(MODS).map(([k,m])=>[k,m.n])]))));
   if(HOUR[cfg.sc])o.push(row('时辰',...pickOf('h','hr',HRS)));
   o.push(row('字',...pickOf('z','zn',Object.fromEntries([['','随它'],...(base(cfg.sc)?ZIS:ZIA)[b].map(z=>[z,z])]))));return o},
  ws(){
   const t=el_('div','tls');t.id='taA';t.append(...WK.map(w=>{const i=cfg.ws.findIndex(q=>q.w===w),b=el_('button','tl');b.dataset.d='w'+w;b.setAttribute('aria-pressed',i>=0);b.append(el_('b','brush',WPN[w].z),el_('span','',WPN[w].n));b.onclick=()=>{SND.wake();if(i>=0){if(cfg.ws.length>1)cfg.ws.splice(i,1)}else{if(cfg.ws.length>1)cfg.ws.shift();cfg.ws.push({w,q:0,af:[]})}SND.play('paper',.5);page()};return b}));
   return[t,...cfg.ws.flatMap((w,i)=>{const n=AFN[w.q],o=[row(WPN[w.w].n,...QN.map((s,q)=>chip(`q${i}${q}`,w.q===q,()=>{const l=lines(q);w.q=q;w.af=w.af.filter(a=>l.includes(a)).slice(0,AFN[q]);if(w.af.length<AFN[q])w.af=q===5?[any(AFY)]:rollAf(w.w,AFN[q]-w.af.length,w.af)},s+'品',QC[q])))];
    if(n)o.push(row(`词条 ${w.af.length}/${n}`,...lines(w.q).filter(a=>afOk(w.w,a)).map(a=>{const h=w.af.includes(a);return chip(`c${i}${a}`,h,()=>{word_=`${AFF[a][0]}：${ciText(a,w.q)}`;if(h)w.af.splice(w.af.indexOf(a),1);else{if(w.af.length>=n)w.af.shift();w.af.push(a)}},AFF[a][0],QC[w.q])})));return o})]},
  b(){
   const all=Object.values(BN).filter(b=>!b.off);return[...Object.keys(SCH).map(s=>row(SCH[s].n,...all.filter(b=>b.s===s).map(b=>{const v=cfg.b[b.id]||0,m=cap(b);return chip('b'+b.id,v,()=>{const n=(v+1)%(m+1);if(n)cfg.b[b.id]=n;else delete cfg.b[b.id];word_=`${b.n}${n&&m>1?` ${n} 重`:n?'':'（拿掉了）'}：${b.d(fmtv(b,n||1))}`},b.n,SCH[s].c,v&&m>1?v+'':'')}))),
    row('信物',...['',...Object.keys(REL)].map(k=>chip('r'+k,cfg.rl===k,()=>{cfg.rl=k;word_=k?`${REL[k][0]}：${REL[k][2]}`:''},k?REL[k][0]:'不带','#a8761c'))),
    row('全部',chip('x0',0,()=>{cfg.b={};cfg.rl='';word_='强化和信物都拿掉了'},'清空'))]},
  how(){
   const sw=(k,n,d)=>chip('s'+k,cfg[k],()=>{cfg[k]=cfg[k]?0:1;word_=`${n}：${cfg[k]?d:'关了'}`},n,'#a3241c');
   return[row('我',sw('god','不掉血','挨打照样有反应，血不会少'),sw('ink','用不完','墨、狂意、葫芦都是满的，特技不用等'),sw('one','一刀倒','打中什么，什么就倒，被盾挡住的不算')),
    row('他们',sw('few','没有小妖','地图里只剩祭坛和神兽'),...pickOf('n','hp',{1:'神兽满血',.5:'神兽半血',.2:'神兽残血'})),
    row('墨色',...pickOf('d','df',DIFF.map(d=>d.n))),row('铜钱',...pickOf('o','coin',{0:'没有',200:'二百',2000:'两千'}))]}
 };
 const line=()=>{const c=cfg,p=land(c.sc)?`${SCN[c.sc].n}，${HERE[c.at]}`:ELSE[c.sc],n=Object.keys(c.b).length;return[p,c.ws.map(w=>QN[w.q]+'品'+WPN[w.w].n).join('、'),n?`强化 ${n} 样`:'',c.rl?REL[c.rl][0]:'',DIFF[c.df].n].filter(Boolean).join('　')};
 function page(){
  fix();const was=document.activeElement&&document.activeElement.dataset.d;
  $('taT').replaceChildren(...Object.entries(TABS).map(([k,n])=>{const b=el_('button','',n);b.dataset.d='='+k;b.setAttribute('aria-pressed',k===tab);b.onclick=()=>{tab=k;word_='';SND.play('paper',.5);$('tai').scrollTop=0;page()};return b}));
  $('taB').replaceChildren(...PAGE[tab]());$('taD').textContent=word_||line();$('taW').hidden=!(from==='pause'&&run&&run.tai);
  if(cfg.at==='den'&&land(cfg.sc))HuCast.ahead(cfg.ld||lords(cfg.sc)[0]);
  if(was){const e=$('tai').querySelector(`[data-d="${was}"]`);if(e)e.focus({preventScroll:true})}
 }
 function open(){if(!on||!['menu','pause','over'].includes(st))return;SND.wake();from=st;st='tai';pen=null;word_='';$('hud').hidden=from!=='pause';$('bb').hidden=true;page();UI.show('tai');$('tai').scrollTop=0;$('taG').focus({preventScroll:true})}
 function shut(){SND.play('paper',.6);if(from==='menu'){st='menu';UI.show('menu');TiHome.options()}else if(from==='pause'){st='play';UI.pause(true)}else UI.home()}
 /* up and down go row by row, and the buttons at the foot come after the last of them, wherever the page is scrolled to */
 function walk(dy){
  const s=$('tai'),foot=$('taG').parentNode,a=[...s.querySelectorAll('button')].filter(b=>b.offsetParent&&!b.disabled),r=b=>b.getBoundingClientRect(),top=b=>foot.contains(b)?1e6:Math.round(r(b).top+s.scrollTop),c=document.activeElement;document.body.classList.add('pn');if(!a.includes(c)){$('taG').focus();return}
  const y=top(c),x=r(c).left+r(c).width/2,rows=a.map(top).filter(t=>(t-y)*dy>4);if(!rows.length)return;const to=dy>0?Math.min(...rows):Math.max(...rows);let b=null,m=1e9;for(const e of a)if(abs(top(e)-to)<5){const d=abs(r(e).left+r(e).width/2-x);if(d<m){m=d;b=e}}
  b.focus({preventScroll:true});if(!foot.contains(b))b.scrollIntoView({block:'nearest'})
 }
 /* other clothes, same place */
 function wear(){fix();dress(run);run.hp=min(run.hp,maxHp());run.ink=min(run.ink,maxInk());run.coin=cfg.coin;P.act=null;P.tr.end();P.tr2.end();setPen();st='play';UI.show('');UI.back()}
 $('taG').onclick=()=>{SND.wake();go()};$('taW').onclick=()=>{SND.wake();wear()};$('taX').onclick=shut;$('taZ').onclick=open;
 if(on){
  const b=el_('button');b.id='taO';b.innerHTML='<svg aria-hidden="true" viewBox="0 0 32 32"><path fill-rule="evenodd" d="M2 5h13V2h6v3h9v4h-9v3h-6V9H2Zm0 9h4v-3h6v3h18v4H12v3H6v-3H2Zm0 9h17v-3h6v3h5v4h-5v3h-6v-3H2Z"/></svg><span>调试台</span>';b.onclick=open;$('opt').append(b);
  addEventListener('keydown',e=>{if(e.code!=='Backquote'||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;if(st==='tai')return shut();if(st==='play')UI.pause(true);open()});
 }
 return{on,go,off,ready,step,spare,end,open,page,walk,road:()=>go({sc:'zhu',at:'map',zn:'',mod:''}),get cfg(){return cfg},set cfg(v){cfg=v;fix()},get aside(){return!!real}};
})();
