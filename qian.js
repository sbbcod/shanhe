'use strict';
/* ---- what the copper is for ----
   at the inn there is one long counter: buy, pawn, send home. each of them is a place to walk to and one key to press, there is no page to it.
   a price is said before it is paid; when the purse is short it says by how much ---- */
const SELLP=pose({y:41,hY:40,cY:52,cP:4,nY:30,aa:-28,ar:15,wr:0,ax:4,ay:-3,az:7,lx:15,ly:-9,lz:-2,px:-8,qx:9},GUARD);
const GLYQ='货通宝寄当家文得墨魄赎回掉只剩一把不收押路赢了拿买不用打藏珍好卷张上香下回多山神自取钱镜石酒清讫放行输锁它半血时满替你挡头秒更狠开场就能狂草弹反最后刻闪处决个出连击招里换兵器次半空斩落引相克踏敌顶挨秒清场〇一二两三四五六七八九十镖劫裂碎了送到得接冲着来的付道金墨尽也能画收拿出退-';
/* ================= hooks: game.js calls these and knows nothing else ================= */
/* a place is about to be stepped into */
function qianOpen(){{const y=run.bty;run.bty=null;if(y&&y.s&&!y.on){run.coin+=y.s;if(run.spent>=y.s&&run.sp?.['押注']>=y.s){run.spent-=y.s;run.sp['押注']-=y.s}const r=save.run?.r;if(r&&r.bty&&!run.demo&&!run.dojo){Object.assign(r,{coin:run.coin,spent:run.spent,sp:{...run.sp},bty:null});keep()}later(2.4,()=>note(`那一场没去打，押的 ${y.s} 文退回来了`,6))}}run.db=null;dangGone();if(run.om){const n=run.om;delete run.om;later(3,()=>note(`钱庄关了，货也不收了：折成 ${n} 文，都在身上`,7))}AU.s=-1;AU.c=0;AU.t=-9;$('hud').classList.remove('au');if(run.au)run.au.n=0;if(L.shop&&!run.demo)stallOpen()}
/* at every step of the world, once the rings have had theirs */
function qianStep(h){if(run.dojo||run.demo)return;boxStep();betStep();denStep();goldStep(h);for(const q of L.qn||[]){if(!q.sn&&abs(P.x-q.x)<460&&abs(P.y-q.y)<260)q.sn=1;if(PLC[q.k].step)PLC[q.k].step(q,h)}}
/* who stands before what. a thing lying nearer to his feet goes first */
function qianNear(){if(!L.qs||P.dead||lock||!P.gr)return;let b=null,s='',m=near?near.x===undefined?run.box&&near.k==='exit'?1e9:0:abs(near.x-P.x):1e9;for(const q of L.qs){const d=abs(P.x-q.x);if(d>=q.w||d>=m||abs(P.y-q.y)>60)continue;const l=q.lab();if(l){m=d;b=q;s=l}}
 if(!b)return;near={k:'st',s:b,v:val(b.v),x:b.x,y:b.y-b.h,lab:s}}
/* how each of these goes is told him like every other lesson: when he stands before it, three times at most, and never again once he has done it. HQ: the name it is paid under */
const HQ={bet:'押注',toll:'买路',vault:'金锁门',xiang:'香火',biao:'押镖'},paidFor=w=>!!(run.sp&&run.sp[w]);
PLACE.qian={glyphs:GLYQ,teach:[['q_jin',()=>near&&near.k==='ware'&&near.g==='jin'&&!run.au,()=>JINS,5],...Object.keys(HQ).map(k=>['q_'+k,()=>!L.st&&near&&near.k==='st'&&near.s.id===k&&!!near.s.say(),()=>near.s.say(),5])],know:{q_jin:()=>paidFor('买金墨'),ware:()=>Object.values(WHY).some(paidFor),...Object.fromEntries(Object.keys(HQ).map(k=>['q_'+k,()=>paidFor(HQ[k])]))}};
/* they are upon him, and it is about just that: so it is said at once. not to one who has brought a box home before */
const tellJie=()=>{const S=save.seen,n=S.n_jie||0;if(S.t_jie||n>2)return;S.n_jie=n+1;tip('冲着你背上的镖来的：别让人打着',3)};
/* what a blow lands on: bars */
function qianHit(x0,y0,x1,y1){let n=0;for(const q of L.qn||[])if(q.k==='vault')n|=barsHit(q,min(x0,x1),min(y0,y1),max(x0,x1),max(y0,y1));return n}
/* the last word before a blow costs him blood. true: it did not */
function qHurt(src,dir){const d=run.db;if(!d||!d.jing){boxHit(dir);return false}d.jing=0;P.inv=.95;P.ih=.7;P.hs=.08;shove(dir||1,.2,2);const x=P.x+P.f*12,y=P.y-60;SND.play('parry',.9,1.25);SND.play('crack',1,1.4);clashFx(x,y,P.f>0?-.3:PI+.3);for(let i=0;i<16;i++)FX.add({s:'shard',x,y,vx:rnd(-340,340),vy:-rnd(20,420),g:1200,l:rnd(.5,1),k0:rnd(.16,.4),k1:.05,vr:rnd(-14,14),bounce:.3,c:HX(any(['#f4d892','#c99a3a','#fff6dc'])),z:1});FX.say(P.x,P.y-124,'镜碎了',4,1.2);return true}
/* flat pictures, behind everybody */
function qianDraw(vis){stallDraw(vis);boxDraw(vis);for(const q of L.qn||[])if(vis(q.x,240))PLC[q.k].draw(q)}
/* solid things, in their own slice of depth */
function qianLay(vis,lay){stallLay(vis,lay);for(const q of L.qn||[])if(PLC[q.k].lay&&vis(q.x,140))PLC[q.k].lay(q,lay)}
/* on the big map: what he has seen and may want to come back to with a fuller purse */
const QMK={vault:['锁','#9a6a1c','金锁门'],shrine:['香','#8a3a2a','山神庙，上炷香下回多一卷']},qOpen=q=>q.sn&&QMK[q.k]&&!q.st&&!q.lit;
const qianSeals=f=>{for(const q of L.qn||[])if(qOpen(q))f(q.x,q.y,QMK[q.k][0],QMK[q.k][1],.8)},qianLegend=li=>Object.keys(QMK).filter(k=>(L.qn||[]).some(q=>q.k===k&&qOpen(q))).map(k=>li(...QMK[k]));
/* whatever costs something says so on a strip of paper: the key, the price, what it buys. green under it if the purse will do, red if not */
function tagLab(o,tch){const s=o.k==='ware'&&WSAY[o.g]?wareLab(o):o.k==='st'&&o.s.pay?o.lab:null;if(!s)return false;const a=tch?null:cap(by('E','','[Y]')),t=text(s,24,0),w=t.w+(a?a.w+4:0)-2,x=o.x,y=o.y-(o.k==='ware'?150:140),c=o.k==='ware'?o.cost:o.s.pay(),h=36;
 GL.rect(x-w/2,y-h/2,w,h,HX('#f3e7ca',.97));for(const d of[-1,1])GL.rect(x+d*(w/2+2)-3,y-h/2,6,h,HX('#263a4a'));GL.rect(x-w/2,y+h/2-3,w,3,HX(run.coin>=c?'#2f7a55':'#b8261c'));if(a)GL.putr(a,x-w/2+a.w/2+3,y-1,0);GL.putr(t,x+w/2-t.w/2+1,y-1,0);return true}
/* the button under the thumb says what it will do */
const verbOf=o=>!o?'拾':o.k==='exit'?'入':o.k==='ware'?o.g==='jin'&&run.au?run.au.on?'收':'拿':'买':o.v||'拾';
/* what goes down with him, in his own words */
const lostNow=()=>[run.coin?`身上的 ${run.coin} 文散了`:'',run.box?'替人背的镖丢了':'',run.dg?`当在柜上的${WPN[run.dg.w].n}没人赎了`:''];
/* ================= the pedlar and his stall ================= */
function stallOpen(){const s=L.shop;wares(s.x,s.y);const F=s.F=new Figure('seller','none');F.f=-1;F.snap(SELLP);F.x=s.x+(s.d||236);F.y=s.y;
 // what lay on the floor of the inn when the page was closed lies there again
 if(L.st&&run.rs&&run.rs.gr)for(const o of run.rs.gr)L.items.push({...o,y:colY(o.x,o.y-60)??o.y,k:'pen'})}
const layNow=()=>{if(L.st&&run.rs)run.rs.gr=L.items.filter(o=>o.k==='pen'&&!o.got&&!o.grp).map(({x,y,w,q,af})=>({x:x|0,y:y|0,w,q,af:af||[]}))};
function stallStep(h){const F=L.shop&&L.shop.F;if(!F||abs(P.x-F.x)>1100)return;const t=F.T;idlePose(t,T,{p:SELLP});if(abs(P.x-F.x)>16&&sgn(P.x-F.x)!==F.f)F.turn();F.update(h,F.x,F.y,F.f,t,{wind:8})}
function stallDraw(vis){const s=L.shop;if(!s||s.inn||!vis(s.x,320))return;for(const d of[-222,222])GL.putr(FXS.glow,s.x+d,s.y-(A.stall.pix?143:146),0,1.5+.1*sin(T*3+d),1.5,.6,HX('#ffb060'));GL.put(A.stall,s.x,s.y+3)}
function stallLay(vis,lay){const F=L.shop&&L.shop.F;if(F&&vis(F.x))lay(.9,z=>F.build(z));const d=run.dg,q=d&&L.st&&L.st.find(q=>q.k==='dang');if(q&&vis(q.x))lay(.6,z=>armItem(d.w,q.x,q.y-104,z,T*.7,.62,{q:d.q}))}
/* ================= what a map has to sell =================
   L.qn: places of his own along the road, {k,x,y}. none of them stands across it: behind the golden lock there is no road, only a thing.
   L.qs: what can be pressed there. {x,y,w: how near, h: how high its words hang, v: the word on the button, pay: the price, lab, say, f} */
/* level floor for something w to each side of x, with nothing on it, over it or beside it. its height, or null */
function flat_(L,x,y,w,own,roofs){const g=sit(L,x,y),col=L.co[Math.floor(x/COL)],c=roofs?.get(col)||col;if(abs(g-y)>70||!c||!c.length||g-c[gap_(c,g-20)]<290)return null;for(let u=-w;u<=w;u+=COL*2)if(abs(sit(L,x+u,g-30)-g)>8)return null;
 const at=(a,b,p,q,d=0)=>b>x-w-d&&a<x+w+d&&q>g-250&&p<g+70,on=(q,d)=>!!q&&at(q.x,q.x,q.y,q.y,d);
 if(L.led.some(l=>!l.hid&&at(l.x0,l.x1,l.y,l.y,4))||L.bk.some(b=>at(b.x0,b.x1,b.y0,b.y1,20))||L.items.some(i=>on(i,30))||L.wp.some(q=>on(q,54))||L.qn.some(q=>on(q,own?90:240))||!own&&L.ar.some(r=>at(r.x0,r.x1,r.y,r.y,190)))return null;
 if(L.gm.some(q=>{const b=q.b||q,X=q.x??0;return at(b.x0??X-50,b.x1??X+50,q.k==='pend'?q.y:b.y0??q.y??g,q.k==='pend'?q.y+q.l:b.y1??q.y??g,36)}))return null;
 if(own!==2&&on(L.shop,330)||on(L.exit,230)||on(L.gate0,220)||on(L.start,80)||on(L.altar,390)||on(L.cage,130)||L.nav.E.some(e=>(e.st||[]).some(s=>abs(s.x-x)<SHW/2+w+20&&g>s.y0-60&&g<s.y1+60)))return null;return g}
const jie_=()=>!!run.box&&!run.box.r;
/* the same number, the same places: rnd is the one the mountain was made with */
function qianMade(L,rnd,roofs){L.qn=[];L.qs=[];if(!run||run.demo)return;const V=L.nav,{N,E}=V,D=roads(V,V.st.n).D,far=D[V.ex.n]||1,b=cl(L.b|0,0,2),SL=[];
 const put=(k,p,o)=>{const q={k,x:p[0],y:p[1],...o};L.qn.push(q);const w=PLC[k].w;L.bare.push([q.x-w,q.x+w,q.y]);L.dec=L.dec.filter(d=>d.k==='hang'||abs(d.x-q.x)>w+30||abs(d.y-q.y)>50);PLC[k].made(q,L);return q};
 if(L.shop){const s=L.shop;L.bare.push([s.x-240,s.x+290,s.y]);for(const d of[336,352,320,-296,-316,-340]){const g=flat_(L,s.x+d,s.y,44,2,roofs);if(g===null)continue;L.bare.push([s.x+d-64,s.x+d+50,g]);L.dec=L.dec.filter(q=>q.k==='hang'||abs(q.x-s.x-d)>70||abs(q.y-g)>50);L.qs.push(boxSpot(s.x+d,g,L.b));break}}
 for(const e of L.exit?L.exit.to==='fork'?L.roads:[L.exit]:[])L.qs.push({id:'jiao',x:e.x,y:e.y,w:88,h:60,v:'交',pay:()=>robbed()?1e9:0,lab:()=>!run.box?null:robbed()?'先打退劫镖的':`交镖，得 ${bxPay(run.box)} 文`,f:boxGive});
 // a plain road is for walking: nothing to bet on, nothing behind bars
 if(SCN[L.sc]&&SCN[L.sc].base)return;
 // beside each way into a ring, a gate with two boards. an end that is shut by rock needs none
 L.ar.forEach((r,i)=>{r.n=r.w.reduce((c,w)=>c+w.length,0);r.bk=Object.keys(BET).map(k=>[rnd(),k]).sort((a,c)=>a[0]-c[0]).map(q=>q[1]);for(const s of[-1,1]){const e=s<0?r.x0:r.x1,X=e+s*150,c=L.co[Math.floor(X/COL)];if(!c||!c.length||inRock_(L,X,r.y-60))continue;for(const d of[4,24,44,64,-20,-44]){const x=e-s*d,g=flat_(L,x,r.y,88,1,roofs);if(g===null)continue;r[s<0?'m0':'m1']=max(150,d+126);put('ring',[x,g],{s,i,r});break}}});
 E.forEach((e,i)=>{if(e.v||e.hid)return;const a=N[e.a],c=N[e.b];for(let x=a.X+300;x<c.X-300;x+=40)SL.push([x,a.Y,min(D[e.a]+x-a.X,D[e.b]+c.X-x)/far,V.main.includes(i)])});
 const find=(w,want,on)=>{let o=null,m=-1e9;for(const[x,y,d,mn]of SL){const v=(mn===on?.8:0)-abs(d-want)*1.5+rnd()*.3;if(v<=m)continue;const g=flat_(L,x,y,w,0,roofs);if(g!==null){m=v;o=[x,g]}}return o},kinds=rnd()<.5?['pen','scroll']:['scroll','pen'];
 {let p=find(84,b?.42:.58,true);if(p)put('vault',p,{g:lockUp(L,kinds[0])});if(p=find(80,.28,true))put('shrine',p,{});if(b&&(p=find(84,.75,false)))put('vault',p,{g:lockUp(L,kinds[1])})}}
const inRock_=(L,x,y)=>{const c=L.co[Math.floor(x/COL)];if(!c||!c.length)return true;const j=gap_(c,y);return y>c[j+1]||y<c[j]};
/* what is behind the bars: a scroll of the better sort, or a weapon. the weapon is written down, so that opening the page again does not bring another */
function lockUp(L,k){if(k==='scroll')return{k,rare:1};const v=run.vt&&run.vt.sd===L.sd?run.vt:run.vt={sd:L.sd,p:rollPen(run.ws.map(w=>w.w),1,[2,2,3][cl(L.b|0,0,2)])};if(save.run&&save.run.r){save.run.r.vt=v;keep()}return{k,w:v.p.w,q:v.p.q,af:v.p.af}}
/* a strip of paper pinned to wood */
function pinned(s,x,y,z=20,c=0){const t=text(s,z,c),w=t.w-2,h=z*1.5;GL.rect(x-w/2+2,y-h/2+3,w,h,HX('#141016',.35));GL.rect(x-w/2,y-h/2,w,h,HX('#f3e7ca'));for(const d of[-1,1])GL.rect(x+d*(w/2-3)-1.5,y-h/2+3,3,3,HX('#8a1f16'));GL.putr(t,x,y,0);return w}
const PLC={
 /* ---- the gate of a ring: on one board he bets on how he will fight, at the other he pays and nobody comes. whoever runs past both fights as ever ---- */
 ring:{w:100,made(q,L){const r=q.r,on=()=>!r.done&&r.i<0,c=()=>bill(15),m=()=>betOf(r).k==='nh'?3:2;
   L.qs.push({id:'bet',x:q.x+q.s*42,y:q.y,w:40,h:84,v:'押',pay:c,lab:()=>on()&&!run.bty?`押 ${c()} 文，赢了拿 ${c()*m()}`:null,say:()=>`${betSay(betOf(r))}：做到了拿回${m()>2?'三':'两'}倍，卷也换好的`,f(){if(!pay(c(),'押注'))return;const b=betOf(r);run.bty={k:b.k,n:b.n,c:c()*m(),v:0,q:q.i,s:c()};r.bs=T;SND.play('stamp',1,.9);shove(0,.4,1);FX.say(q.x,q.y-210,'押',1,1.3)}},
    {id:'toll',x:q.x-q.s*42,y:q.y,w:40,h:84,v:'买',pay:()=>jie_()?1e9:bill(10),lab:()=>!on()||run.bty?null:jie_()?'冲着镖来的，不收钱':`买路 ${bill(10)} 文，不用打`,say:()=>jie_()?'':'不打就过，里头那一卷也没你的份',f(){if(jie_()){SND.play('wood',.6,.7);return}if(!pay(bill(10),'买路'))return;r.done=1;r.toll=1;L.total-=r.n;run.total-=r.n;SND.play('gong',.6,1.3);SND.play('wood',.8,.8);FX.say(q.x,q.y-210,'放行',4,1.2);FX.ring(q.x,q.y-60,240,16,.5)}})},
  draw(q){const r=q.r,S=A.q,on=!r.done&&r.i<0,dim=on||L.cur===r?GL.WHITE:HX('#a39c92'),b=betOf(r),mine=run.bty&&run.bty.q===q.i;GL.put(S.ring,q.x,q.y+4,1,1,1,dim);GL.putr(S.ya,q.x+q.s*42,q.y-162,.045*sin(T*1.7+q.x),1,1,1,dim);GL.putr(S.lu,q.x-q.s*42,q.y-162,.045*sin(T*1.5+q.x+2),1,1,1,dim);
   if(on||mine&&!r.done){const w=pinned(betSay(b),q.x,q.y-168);if(mine){const k=1+.8*max(0,1-(T-r.bs)*6);GL.putr(text('押',30,1),q.x+w/2+2,q.y-166,-.2,k)}}else if(r.done)GL.putr(text(r.toll?'放行':r.won?'赢了':r.won===0?'输了':'清',30,r.won?1:0),q.x,q.y-168,-.06,1,1,.9)}},
 /* ---- 金锁门: he sees what it is before he pays. or he breaks it open, and pays the other way ---- */
 vault:{w:84,made(q,L){const c=()=>bill(20),g=q.g;q.st=0;q.o=0;q.hp=4;L.qs.push({id:'vault',x:q.x,y:q.y,w:60,h:84,v:'开',pay:c,lab:()=>q.st?null:`${c()} 文，${g.k==='pen'?QN[g.q]+'品'+WPN[g.w].n:'好卷一张'}`,say:()=>q.hp<4?'':'不付也能砸开，可要遭咒：再斩十二个之前，挨一下就死',f(){if(!pay(c(),'金锁门'))return;q.st=1;q.ot=T;SND.play('clash',.6,1.5);SND.play('chime',.8);lockOff(q);later(.5,()=>outOf(q))}})},
  step(q,h){if(q.st)q.o=min(1,q.o+h*2.2);q.fl=(q.fl||0)*Math.exp(-10*h)},
  draw(q){const g=q.g;if(!q.out)GL.putr(FXS.glow,q.x,q.y-64,0,1.9,2.1,.5+.1*sin(T*2),HX(g.k==='pen'?QG[g.q]:'#ffd98a'));GL.put(A.q.vault,q.x,q.y+4);if(!q.out){GL.putr(FXS.glow,q.x,q.y-68,0,1.5,1.6,.85+.12*sin(T*2),HX(g.k==='pen'?QG[g.q]:'#ffd98a'));if(g.k==='scroll')GL.put(A.scroll,q.x,q.y-(A.q.vault.pix?29:34)+sin(T*1.8)*3,.74)}},
  lay(q,lay){const g=q.g;if(!q.out&&g.k==='pen')lay(.6,z=>armItem(g.w,q.x,q.y-70+sin(T*1.8)*2,z,g.w==='quan'||g.w==='juan'?T*.7:.5,.98,g.w==='quan'||g.w==='juan'||g.w==='bian'?{q:g.q}:{q:g.q,spin:-.78+.05*sin(T*1.3)}));lay(.5,z=>barsBuild(q,z))}},
 /* ---- a shrine at the wayside. a stick of incense, and whoever deals the next lesson lays out one more ---- */
 shrine:{w:70,made(q,L){const c=()=>bill(10+5*(run.xf||0));L.qs.push({id:'xiang',x:q.x,y:q.y,w:52,h:50,v:'上',pay:c,lab:()=>run.xi||q.lit?null:`上香 ${c()} 文，下回多一卷`,say:()=>'上一炷香，下回展卷有四张可挑',f(){if(!pay(c(),'香火'))return;q.lit=T;run.xi=1;run.xf=(run.xf||0)+1;SND.play('fire',.4,1.5);SND.play('bell',.7);FX.say(q.x,q.y-170,'香火',4,1.2);FX.ring(q.x,q.y-60,150,12,.5);bloom(q.x,q.y-60,420,1.4)}})},
  step(q,h){if(q.lit&&abs(P.x-q.x)<900&&(q.sm=(q.sm||0)-h)<0){q.sm=.17;const p=A?.q?.shrine?.pix;FX.add({s:'puff'+(rnd(0,3)|0),x:q.x+(p?Math.round(rnd(-7,7)/6)*6:rnd(-7,7)),y:q.y-(p?53:58),vx:rnd(-6,10),vy:-rnd(26,44),dr:.3,l:rnd(1.6,2.6),k0:.05,k1:rnd(.3,.5),a:.34,c:HX('#e8e0d0'),z:0})}},
  draw(q){GL.putr(FXS.glow,q.x,q.y-66,0,1.6,1.7,q.lit?.8:.4,HX('#ffb860'));GL.put(A.q.shrine,q.x,q.y+4);if(q.lit)for(const d of[-6,0,6]){const p=A.q.shrine.pix,y=q.y-(p?52:56-abs(d)*.4);GL.putr(FXS.glow,q.x+d,y,0,.16,.16,1,HX('#ff7a3a'));if(p)GL.putr(FXS.dot,q.x+d,y,0,.085,.085,1,HX('#fff0a8'))}}},
 /* ---- the last thing on the road before a great one: a board on trestles, a jar for the money, and nobody there ---- */
 mat:{w:200,made(){},draw(q){GL.put(A.q.mat,q.x,q.y+4)}}};
/* ================= bets ================= */
/* k: what it says, where it is counted, how many of it in each act, and whether it can be asked of him at all.
   a ring is short: ten seconds in the first act, twenty in the others, as measured over forty of them. the numbers are for that */
const CN_=n=>'〇一两三四五六七八九十'[n]||` ${n} `,BET={pr:[n=>`弹反${CN_(n)}次`,()=>run.pr||0,[2,2,3]],pd:[n=>`最后一刻闪开${CN_(n)}次`,()=>run.pd||0,[1,2,2]],ex:[n=>`处决${CN_(n)}个`,()=>run.nex||0,[1,2,2]],cb:[n=>`打出 ${n} 连击`,()=>L.cbm||0,[18,35,45]],sw:[n=>`连招里换兵器${CN_(n)}次`,()=>run.nsw||0,[3,5,6],()=>run.ws.length>1],air:[n=>`半空斩落${CN_(n)}个`,()=>run.kair||0,[2,4,5],r=>r.w.flat().filter(k=>!FT[k].fly&&!FT[k].big).length>[2,4,5][cl(L.b|0,0,2)]],rx:[n=>`引出相克${CN_(n)}次`,()=>run.nrx||0,[2,3,5],()=>new Set(Object.keys(run.b).filter(k=>run.b[k]&&BN[k]).map(k=>BN[k].s).filter(s=>'FIZM'.includes(s))).size>1],hd:[n=>`踏敌头顶${CN_(n)}次`,()=>run.nst||0,[2,2,3]],nh:[()=>'一下不挨'],tm:[n=>`${n} 秒内清场`,0,[15,25,30]]};
/* what stands on the paper is settled when he first sees it, and it is never what stood on the last one */
function betOf(r){if(!r.bt){const k=r.bk.find(k=>k!==run.btk&&(!BET[k][3]||BET[k][3](r)));run.btk=k;r.bt={k,n:BET[k][2]?BET[k][2][cl(L.b|0,0,2)]:0}}return r.bt}
const betSay=b=>BET[b.k][0](b.n);
function betStep(){const b=run.bty;if(!b||P.dead)return;const r=L.ar&&L.ar[b.q];if(!r)return;if(r.i<0&&!r.done)return;
 if(!b.on){b.on=1;b.t=T;b.h=run.took||0;if(b.k==='cb')L.cbm=0;b.o=BET[b.k][1]?BET[b.k][1]():0}
 if(b.k==='nh')b.x=(run.took||0)>b.h;else if(b.k==='tm'){b.v=T-b.t;b.x=b.v>b.n}else b.v=max(b.v,min(b.n,BET[b.k][1]()-b.o));
 if(b.x||r.done&&b.v<b.n&&b.k!=='tm'){run.bty=null;r.won=0;FX.say(P.x,P.y-150,'押输了',3,1.1);SND.play('wood',.8,.6);SND.play('paper',.6,.7);return}
 if(!r.done)return;run.bty=null;r.won=1;run.nbt=(run.nbt||0)+1;for(let i=L.items.length;i--;)if(L.items[i].k==='scroll'&&!L.items[i].got){L.items[i].rare=1;break}
 coins(P.x,P.y-120,b.c,1);FX.say(P.x,P.y-150,'赢了',1,1.5);SND.play('stamp',.9,1.1);SND.play('coin',1);later(.12,()=>SND.play('coin',.9,1.2));FX.ring(P.x,P.y-50,190,16,.45);note(`押赢了：拿回 ${b.c} 文，那一卷换成了好卷`,5)}
/* the one line under the purse */
const byNow=()=>{const b=run.bty,x=run.box;return !b&&x?{k:'bx'+x.c,t:'押镖',a:x.c?`裂 ${x.c}/${BXN[x.l]}`:'完好',v:'',c:`送到得 ${bxPay(x)} 文`}:b?{k:b.k+b.q,t:'押注',a:betSay(b),v:b.k==='nh'?'':b.k==='tm'?b.on?`剩 ${max(0,Math.ceil(b.n-b.v))} 秒`:'':`${b.v}/${b.n}`,c:b.c+' 文'}:null};
/* ================= the golden lock ================= */
/* two leaves of bars hung on the sides; o: how far they stand open. broken, only the stumps are left */
function barsBuild(q,z){const M=GL.M,U=UVS,up=[0,-1,0],j=(q.fl||0)*3*sin(T*90);
 /* The opening is 108 by 122. The crossbar goes through the lock. */
 const p=A.q.vault.pix,w=p?54:50,h=p?61:54,b=p?27:24;M.z=z;M.fl=(q.fl||0)*.6;M.ds=M.gw=0;M.r=M.g=M.b=1;M.mat=0;M.sp=.8;
 for(const s of[-1,1]){const a=q.st===1?back_q(q.o)*1.9:0,X=[-s*cos(a),0,sin(a)],Z=[sin(a),0,s*cos(a)],hx=q.x+s*w+j,y=q.y-(p?63:60);tone_([.42,.38,.40]);
  for(let i=0;i<3;i++){const u=5+i*(p?20:18.6);M.id=60+(s>0?5:0)+i;if(q.st===2){const lo=5+i*3%7,hi=4+i*5%8;for(const[c,l]of[[y+h-(p?lo:8),lo],[y-h+(p?hi:6),hi]])box_([hx+X[0]*u,c,X[2]*u],X,up,Z,2,l,2,U.steel)}else box_([hx+X[0]*u,y,X[2]*u],X,up,Z,2,h,2,U.steel)}
  M.id=70+(s>0?1:0);if(q.st!==2)for(const v of[-h+8,p?20:30,h-7])box_([hx+X[0]*b,y+v,X[2]*b],X,up,Z,b,2.2,2.6,U.steel)}
 tone_();if(q.st)return;const x=q.x+j,y=q.y-(p?31:27);M.id=74;M.sp=1;M.gw=.12+.06*sin(T*3);tone_([.55,.42,.20]);for(const s of[-1,1])box_([x+s*6,y-11,5],[1,0,0],up,[0,0,1],1.7,7,1.7,U.gold);box_([x,y-18,5],[1,0,0],up,[0,0,1],7.6,1.8,1.8,U.gold);M.id=75;tone_();box_([x,y,6],[1,0,0],up,[0,0,1],11.5,8.5,4.6,U.gold);M.id=76;tone_([.12,.08,.08]);box_([x,y,10.8],[1,0,0],up,[0,0,1],1.5,3.6,.6,U.steel);tone_();M.gw=0}
const back_q=u=>{const v=min(1,u)-1;return v*v*(2.7*v+1.7)+1};
const lockOff=q=>{for(let i=0;i<14;i++)FX.add({s:'shard',x:q.x+rnd(-10,10),y:q.y-(A?.q?.vault?.pix?32:28)+rnd(-8,8),vx:rnd(-240,240),vy:-rnd(20,340),g:1200,l:rnd(.4,.9),k0:rnd(.16,.4),k1:.05,vr:rnd(-14,14),bounce:.35,c:HX(any(['#f4d892','#c99a3a'])),z:1});FX.ring(q.x,q.y-60,140,12,.4);FX.add({s:'glow',x:q.x,y:q.y-60,k0:1,k1:3,l:.4,a:.8,c:HX('#ffd98a'),ad:0xff000000,z:1})};
/* what was behind it comes out to his feet */
function outOf(q){if(q.out||L.qn.indexOf(q)<0)return;q.out=1;const g=q.g;L.items.push({...g,x:q.x,y:q.y-20,fall:1,vy:-300,vx:P.x<q.x?-90:90,...(g.k==='pen'?{paid:1}:{})})}
/* four good blows inside four seconds, and never in the middle of a fight: nobody is cursed by a sweep that went wide */
function barsHit(q,x0,y0,x1,y1){if(q.st||x1<q.x-56||x0>q.x+56||y1<q.y-126||y0>q.y+4||P.act&&P.act.hit&&P.act.hit.has(q)||T-(q.ht??-9)<.1)return 0;if(lock||boss||foes.some(e=>!e.dead&&e.aw&&abs(e.x-P.x)<560&&abs(e.y-P.y)<320))return 0;
 if(P.act&&P.act.hit)P.act.hit.add(q);if(T-(q.ht??-9)>4)q.hp=4;q.ht=T;q.hp--;q.fl=1;const x=cl(P.x+P.f*40,q.x-46,q.x+46),y=cl((y0+y1)/2,q.y-110,q.y-20);SND.play('clash',.8,.9+.1*(4-q.hp),pan(x));SND.play('hm',.5,1.2,pan(x));shove(P.f,0,1);P.hs=max(P.hs,.05);FX.add({s:'star',x,y,k0:.4,k1:1.2,l:.13,c:C_WHITE,z:2});for(let i=0;i<8;i++)FX.add({s:'line',x,y,vx:-P.f*rnd(60,420),vy:rnd(-320,120),g:900,dr:2,k0:rnd(.12,.26),k1:.04,ky:2,l:rnd(.15,.3),c:HX('#ffcf7a'),vel:1,ad:0x80000000,z:2});
 if(q.hp===3)tip('再砸三下就开。里头的东西归你，咒也归你：再斩十二个之前，挨一下就死',4);if(q.hp>0)return 1;
 q.st=2;q.o=1;run.cur=12;run.ncu=(run.ncu||0)+1;SND.play('boom',.7,1.2);SND.play('crack',1,.7);SND.play('roar',.5,.7);SND.play('stamp',1,.6);shove(P.f,.3,3);PST.flash=.3;slowmo(.4,.14);say('咒',1.6);tip('锁砸开了：再斩十二个之前，挨一下就死',5);for(let i=0;i<30;i++)FX.add({s:'shard',x:q.x+rnd(-50,50),y:q.y-rnd(10,114),vx:rnd(-280,280)+P.f*140,vy:-rnd(60,480),g:1300,l:rnd(.7,1.4),k0:rnd(.3,.8),k1:.1,vr:rnd(-12,12),bounce:.35,c:HX(any(['#3a3438','#6a6468','#1d1a1e','#c99a3a'])),z:1});for(let i=0;i<18;i++){const a=i/18*TAU;FX.add({s:'puff'+(i%3),x:q.x+cos(a)*20,y:q.y-60+sin(a)*20,vx:cos(a)*rnd(120,300),vy:sin(a)*rnd(120,300),dr:2.4,l:rnd(.6,1.2),k0:.3,k1:.8,a:.7,c:HX(i%2?'#4a2a5a':'#1a1420'),z:1})}outOf(q);return 1}
/* ================= 押镖: a sealed box, from here to the gate at the end of this land =================
   run.box: {d: what he left for it, c: cracks, l: the act it is carried through, r: whether they have come for it yet}.
   every blow that lands on him cracks it, what he parries or slips does not. it rides on his back, and what it will still bring is written at the gate.
   BXN: the crack that is the last one. there are more blows about in the later acts, so there it stands more of them */
const BXN=[5,7,8],bxPay=(b,c=b.c)=>Math.round(b.d*(2.5-1.6*min(c,BXN[b.l]-1)/(BXN[b.l]-1)));
/* where one is taken: beside the pedlar on the road, or at the counter for the land after this inn */
const boxSpot=(x,y,l,o={})=>{const d=()=>bill(20,l),n=BXN[cl(l,0,2)];return{id:'biao',x,y,w:42,h:60,v:'押',pay:d,lab:()=>run.box||L.bx?null:`押 ${d()} 文，送到得 ${bxPay({d:d(),c:0,l:cl(l,0,2)})}`,say:()=>`背到${L.st?'下一处':'这儿'}的山门。挨一下裂一道，第${CN_(n)}道就碎`,f(){const c=d();if(!pay(c,'押镖'))return;run.box={d:c,c:0,l:cl(l,0,2),r:0};L.bx=1;SND.play('wood',.9,.8);SND.play('cloth',.7);SND.play('stamp',.8,1.1);P.F.kick({cY:5});FX.say(P.x,P.y-130,'接镖',1,1.2);puffAt(P.x-P.f*14,P.y-56);if(L.st)stash()},...o}};
/* a blow landed. true if the box is still whole enough to carry */
function boxHit(dir){const b=run.box;if(!b)return;b.c++;b.sh=T;const n=BXN[b.l],x=P.x-P.f*15,y=P.y-60,out=b.c>=n;for(let i=0;i<(out?26:7);i++)FX.add({s:'shard',x,y:y+rnd(-10,10),vx:rnd(-220,220)+(dir||0)*120,vy:-rnd(40,out?460:260),g:1200,l:rnd(.5,1.1),k0:rnd(.18,out?.6:.36),k1:.05,vr:rnd(-14,14),bounce:.3,c:HX(any(['#8a5a34','#5a3420','#c9a06a'])),z:1});
 if(out){run.box=null;SND.play('crack',1,.7);SND.play('wood',1,.6);SND.play('splat',.6,.7);FX.say(P.x,P.y-136,'镖碎了',3,1.4);note(`镖碎了：押下的 ${b.d} 文没了`,5);return}
 SND.play('crack',.7,1.35);SND.play('wood',.6,1.5);FX.say(P.x,P.y-136,`裂 ${b.c}/${n}`,3,1);if(b.c===1)note(`镖裂了一道，送到只得 ${bxPay(b)} 文了`,4)}
/* one ring on the way is for the box: they are one more, and the strongest is among them. who meets no ring meets them at the gate */
function boxStep(){const b=run.box;if(!b||P.dead||run.at!=='map')return;const q=L.cur;
 if(!b.r&&q&&q.i===0&&q.t>0){b.r=1;q.jie=1;const w=q.w[q.w.length-1];q.w=[...q.w.slice(0,-1),[...w,any(w)]];q.n=q.w.reduce((n,w)=>n+w.length,0);L.total++;run.total++;say('劫镖',1.7);tellJie()}
 if(b.r||lock||!P.gr||!L.exit||abs(P.x-L.exit.x)>400||abs(P.y-L.exit.y)>90)return;b.r=1;L.rob=[];const K=(L.ar.length?L.ar.flatMap(r=>r.w.flat()):L.foes.map(f=>f.k)).filter(k=>FT[k]&&!FT[k].fly&&!FT[k].boss);
 for(let i=0;i<3+b.l&&K.length;i++){let X=0,g=null;for(let t=0;t<30;t++){X=L.exit.x+rnd(-460,300);g=colY(X,L.exit.y-50);if(g!==null&&abs(g-L.exit.y)<60&&abs(X-P.x)>90&&!L.rob.some(e=>abs(e.x-X)<54)&&onRoad(L.exit.x,X,L.exit.y))break;g=null}if(g===null)continue;const e=new Foe(any(K),X,g,i?0:1);e.st='spawn';e.t=-i*.12;e.dis=1;e.aw=true;e.cd=rnd(.7,1.3)+i*.3;foes.push(e);L.rob.push(e);puffAt(X,g-50);L.total++;run.total++}
 if(L.rob.length){say('劫镖',1.7);SND.play('gong',.9,.75,0,.4);tellJie()}}
// can one of them walk or leap from here to there: the same road all the way, no step too high, no gap too wide, and not the mountain's outer side
const onRoad=(x0,x1,y)=>{const s=sgn(x1-x0)*24;let g=y,n=0;for(let x=x0;(x1-x)*s>0;x+=s){if(L.out&&L.out[Math.floor(x/COL)])return false;const q=colY_(x,g-50);if(q===null){if((n+=24)>170)return false;continue}if(q<-9e4||abs(q-g)>74)return false;n=0;g=q}return !(L.out&&L.out[Math.floor(x1/COL)])};
// only those who can get at him: one that went over the edge, or stands on another floor, does not hold the pay back, nor shut the gate for good
const robbed=()=>!!L.rob&&L.rob.some(e=>!e.dead&&foes.includes(e)&&abs(e.x-P.x)<700&&abs(e.y-P.y)<230&&onRoad(P.x,e.x,P.y));
/* handed over: counted out on the spot */
function boxGive(){const b=run.box,c=bxPay(b);if(robbed()){SND.play('wood',.6,.7);return}run.box=null;L.bg=T;run.nbx=(run.nbx||0)+1;save.seen.t_jie=1;delete save.seen.n_jie;coins(P.x,P.y-120,c,1);say('镖到',1.4);SND.play('gong',.6,1.3);SND.play('coin',1);later(.14,()=>SND.play('coin',.9,1.2));FX.ring(P.x,P.y-50,200,16,.45);note(b.c?`镖送到了：裂了${CN_(b.c)}道，付 ${c} 文`:`镖送到了，一道没裂：付 ${c} 文`,5)}
/* on the ground: the pole with its flag, the box beside it as long as nobody has taken it. at the gate the flag alone, and a slip with what it is worth now */
/* Put the parcel on the counter after the counter is drawn. */
function guiBox(x,y){if(!run.box&&!L.bx)GL.put(A.q.xiang,x+264,y-(A.q.xiang.pix?73:75))}
function boxDraw(vis){const S=A.q,flag=(x,y)=>{GL.put(S.gan,x,y+4);GL.putr(S.qi,x,y-168,.02+.03*sin(T*2.3+x),1+.03*sin(T*3.1+x),1,1)};for(const q of L.qs||[])if(q.id==='biao'&&vis(q.x,160)){flag(q.x-40,q.y);GL.put(S.tai,q.x+8,q.y+4);if(!run.box&&!L.bx)GL.put(S.xiang,q.x+8,q.y-(S.xiang.pix?28:30))}
 const s=L.st&&L.st.find(q=>q.k==='biao');if(s&&!A.s.g.gui?.pic&&vis(s.x,120)&&!run.box&&!L.bx)GL.put(S.xiang,s.x+4,s.y-78);
 const e=L.exit;if(e&&L.nav&&(run.box||L.bg)&&vis(e.x,300)){const x=e.x+(L.nav.ex.s>0?-280:196),y=sit(L,x,e.y-40);flag(x,y);const t=run.box?`付 ${bxPay(run.box)} 文`:'镖到';pinned(t,x+38,y-100,20,run.box&&run.box.c?1:0)}}
/* what he carries: a crate with a lid, bound in iron, red paper across the seam, a pennon on a stick. he mostly shows his chest, so square on his back it would never be seen:
   it is slung on the shoulder away from where he looks, broad side to the eye, and hangs lower and more askew with every crack */
function boxBuild(F){const M=GL.M,U=UVS,S=F.sc,C=F.C,f=F.f,b=run.box,n=BXN[b.l]-1,k=b.c/n,j=max(0,1-(T-(b.sh??-9))*3.4)*sin(T*62)*.16,a=Math.atan2(C.U[0],-C.U[1])-f*(.05+.24*k)+j,Y=[sin(a),-cos(a),0],X0=[cos(a)*f,sin(a)*f,0],g=.36,X=[X0[0]*cos(g),X0[1]*cos(g),-sin(g)],R=[X0[0]*sin(g),X0[1]*sin(g),cos(g)],lg=F.sl_?F.sl_.p:[0,0,0],o=mad3(mad3(F.J.chest,X0,-(19+2.5*k)*S,Y,-(5+4*k)*S,[0,0,1],-3*S),lg,.8),at=(x,y,z)=>mad3(o,X,x*S,Y,y*S,R,z*S),bx=(x,y,z,hx,hy,hz,uv)=>box_(at(x,y,z),X,Y,R,hx*S,hy*S,hz*S,uv);
 M.mat=0;M.sp=.22;M.gw=F.glow+.04;M.id=80;tone_([1.3,.95,.64]);bx(0,0,0,9.4,11.6,6,U.mWood);M.id=81;tone_([.74,.46,.30]);for(const y of[-8.6,6.2])bx(0,y,0,9.8,1.4,6.4,U.mWood);
 // the lid, a little open once it has had enough
 {const l=k>.45?.14+.2*k:0,cx=cos(l),sx=sin(l),X2=nrm([0,1,2].map(i=>X[i]*cx-Y[i]*sx)),Y2=nrm([0,1,2].map(i=>Y[i]*cx+X[i]*sx));M.id=82;tone_([.66,.41,.28]);box_(at(0,13+(l?1.6:0),0),X2,Y2,R,10.6*S,1.8*S,7*S,U.mWood)}
 // iron at the corners
 M.id=83;M.sp=.8;tone_([.52,.47,.44]);for(const s of[-1,1])bx(8.6*s,0,5.6,1.1,11.8,.9,U.steel);
 // the paper that says nobody has looked inside
 M.id=84;M.sp=.05;tone_([.86,.16,.11]);{const q=.7071,D=nrm([0,1,2].map(i=>X[i]*q+Y[i]*q)),E=nrm([0,1,2].map(i=>Y[i]*q-X[i]*q));box_(at(0,-1,6.2),D,E,R,4.6*S,4.6*S,.25*S,U.flat);M.id=85;tone_([.96,.84,.60]);box_(at(0,-1,6.5),D,E,R,1.9*S,1.9*S,.2*S,U.flat)}
 // cracks: three breaks each, black, across the broad side
 M.id=86;M.sp=0;tone_([.04,.02,.03]);for(let i=0;i<b.c;i++){const q=BXC[i%BXC.length];for(let m=0;m<q.length-1;m++){const[x0,y0]=q[m],[x1,y1]=q[m+1],l=Math.hypot(x1-x0,y1-y0),D=nrm([0,1,2].map(c=>X[c]*(x1-x0)+Y[c]*(y1-y0))),E=nrm(crs(R,D));box_(at((x0+x1)/2,(y0+y1)/2,6.9),D,E,R,(l/2+.3)*S,(.56+.42*(1-m/q.length))*S,.25*S,U.flat)}}
 // a board gone: dark inside, and the straw it was packed in
 if(k>.6){M.id=87;bx(-5,-6.4,6.7,3.8,3.8,.35,U.flat);M.id=88;tone_([.95,.80,.42]);for(let i=0;i<5;i++){const D=nrm([0,1,2].map(c=>X[c]*(-1.2+i*.42)+Y[c]*(-1.1+i*.1)+R[c]*.5));box_(at(-6+i*1.1,-7-i*.4,7.2),D,nrm(crs(R,D)),R,3.6*S,.5*S,.3*S,U.flat)}}
 // one strap, from the box over the far shoulder and back across the chest
 M.sp=.2;tone_([.36,.21,.16]);M.id=89;[at(7,11,3),mad3(F.J.chest,X0,-3*S,C.U,9.4*S,C.F,2*S),mad3(F.J.chest,X0,5.5*S,C.U,7*S,C.F,5.4*S),mad3(F.J.chest,X0,4*S,C.U,-1*S,C.F,8.8*S),mad3(F.J.chest,X0,-6*S,C.U,-9*S,C.F,8*S),at(6,-9,6)].forEach((p,i)=>{pt(i,p);RA[i]=1.5*S;RB[i]=.7*S});frames(6,0,0,1);loft(6,5,U.flat);
 // the stick and its pennon, streaming the way he does not run
 const p0=at(-7,10,-2),up=nrm([0,1,2].map(c=>Y[c]*.97-X0[c]*.22)),tp=mad3(p0,up,38*S),w=cl(-(F.wx||0)*.004,-1.4,1.4),B=nrm([-f*.9+w*.6,.10+.12*abs(w),.16]);M.id=91;tone_([.55,.36,.22]);box_(mad3(p0,up,19*S),nrm(crs(up,[0,0,1])),up,[0,0,1],.8*S,19*S,.8*S,U.flat);M.id=92;M.sp=.1;const b0=M.n;for(let i=0;i<5;i++){const u=i/4,wv=sin(T*9-u*4.2+P.x*.02)*2.6*u,h=lp(8.4,.5,u)*S;for(const s of[1,-1]){const c=mad3(mad3(tp,B,u*25*S,up,-(8.2+wv*.35)*S+s*h),[0,0,1],wv*S);tone_(s>0?[.84,.13,.09]:[.98,.68,.20]);M.v(c[0],c[1],c[2],0,0,1,U.flat[0],U.flat[1])}}for(let i=0;i<4;i++)M.q(b0+i*2,b0+i*2+1,b0+i*2+3,b0+i*2+2);
 tone_();M.sp=.1}
/* the cracks, in the order they come: on the outer half, for his arm hangs before the other */
const BXC=[[[-9.2,7.6],[-5.6,3],[-2.6,4.8],[1.8,-1]],[[-9.2,-4.6],[-5,-7.4],[-2.2,-3.2],[1.2,-6.8]],[[-4.4,11.4],[-5.8,6.6],[-2.8,2],[-5,-3]],[[-9.2,1.2],[-6.4,-1.6],[-3.6,.4],[-.4,-9.4]],[[-1.2,11.4],[-.4,6],[2.6,3],[.8,-2]],[[-7.4,-11],[-6,-5.6],[-8.4,-1.2],[-5.4,4.4]],[[-9.2,10],[-4,8.4],[-1.2,9],[3.2,5.4]]];
DRESS.hero.more=F=>{if(run&&run.box&&P&&F===P.F&&UVS.flat)boxBuild(F)};
/* what is still in the air when he goes out by the gate is his */
const airCoin=()=>{for(const o of orbs)if(!o.got){if(o.c){run.coin+=o.c;run.earn=(run.earn||0)+o.c}else run.soul++}orbs.length=0};
/* ================= before a great one ================= */
/* each lasts that one fight. three of the four lie there, and no two dens lay out the same three for long */
const DBG={mo:['备墨','它半血时墨回满'],jing:['护心镜','替你挡头一下'],shi:['磨石','头 20 秒更狠'],jiu:['烈酒','开场就能狂草']};for(const k in DBG)WSAY[k]=DBG[k][1];
function denMade(L){L.qn=[];L.qs=[];if(!run||run.demo)return;const x=826,y=sit(L,x,0),ks=Object.keys(DBG);ks.splice(Math.random()*4|0,1);L.qn.push({k:'mat',x,y});L.bare=[...(L.bare||[]),[x-210,x+200,y]];L.dec=L.dec.filter(d=>abs(d.x-x)>230);ks.forEach((g,i)=>L.items.push({x:x+(i-1)*92,y,k:'ware',g,cost:Math.round(bill(10)*(run.inf[g]||1))}))}
function denStep(){const d=run.db;if(!d||!boss||boss.dead||cine||P.dead)return;
 if(!d.on){d.on=1;if(d.jiu){run.rage=100;SND.play('gulp',.8,.8);FX.say(P.x,P.y-124,'酒劲上来了',4,1.1);FX.ring(P.x,P.y-50,170,14,.4)}if(d.shi){d.shT=T+20;SND.play('clash',.6,1.5);if(!d.jiu)FX.say(P.x,P.y-124,'开锋',4,1.2)}}
 if(d.mo&&boss.hp<=boss.mx*.5){d.mo=0;run.ink=maxInk();SND.play('gulp',.8,1.3);SND.play('splat',.7);FX.say(P.x,P.y-124,'墨满',4,1.2);FX.ink(P.x,P.y-56,-PI/2,12,360,{sp:1.4,k:.8})}
 if(d.shT&&T>d.shT){d.shT=0;FX.say(P.x,P.y-124,'钝了',0,.9)}}
const honed=()=>run.db&&run.db.shT>T?1.25:1;
/* Keep the four prices in place. Only the height of the wares follows the counter. */
const wareTop=(o,s)=>{if(L.st?A.s.g.gui?.pic:A.stall.pix)return o.y-(L.st?73:59);return s?.pix?o.y-(L.st?70:50):null};
const wareDraw=(o,b)=>{const s=o.g==='jin'?A.q[run.au&&run.au.on?'jinz':'jin']:A[o.g],top=wareTop(o,s),y=o.y-66+b*.3;
 if(o.g==='gourd')GL.put(s,o.x,top===null?y:top-(s.pix?0:5),1.05);
 else if(o.g==='scroll'){/* leave room for the mark on the curtain */const edge=L.st&&A.s.g.gui?.pic;GL.put(s,o.x-(edge?17:0),top===null?y+6:top+(s.pix?0:3),edge?.46:.52)}
 else if(o.g==='jin'){if(!run.au||!run.au.on)GL.putr(FXS.glow,o.x,(top??o.y-46)-32,0,.9,1.1,.6,HX('#ffd98a'));GL.put(s,o.x,top===null?o.y-(L.st?61:46):top-(s.pix?0:7))}
 else if(DBG[o.g]){GL.putr(FXS.glow,o.x,o.y-74,0,.9,.9,.5,HX('#ffd98a'));GL.put(A.q[o.g],o.x,A.q.mat.pix?o.y-57:o.y-50+b*.2)}
 else GL.putr(FXS.glow,o.x,y-20,0,1.2,1.2,.7,HX(QG[o.q||0]))};
/* ================= 泥金: copper for ink =================
   run.au: {on, n: strokes of it in this fight}. a stick of it is bought once on a journey, and is out until he puts it away again.
   when there is not ink enough for what he draws, the stroke comes all the same, in gold: three hundredths of what the act pays, and one more for each further one in the same fight.
   it lands a third harder. a stroke weighs in copper what it weighs in ink: at one price for all four he would press the lightning until the ring is empty, and be paid for it.
   whoever dies of it gives back the price of the lightest. AU: the last one: until when it counts, what of it can still come back, how many he had killed by then */
const skC=k=>SK[k].c*(L.mod==='yu'?.8:1),JINS='墨不够就花铜钱画：重三成，杀一个退一截',AU={t:-9,c:0,k:0,q:0,s:-1,b:0},auOn=()=>!!(run.au&&run.au.on)&&!run.dojo&&!run.demo,auCost=k=>bill(SK[k].c*.12+(run.au&&run.au.n||0)),goldOk=k=>auOn()&&run.coin>=auCost(k),auK=()=>T<AU.t?1.3:1;
function goldBuy(o){if(run.au){run.au.on=run.au.on?0:1;SND.play('wood',.6,run.au.on?1.3:.9);if(L.st)stash();return}if(!pay(o.cost,'买金墨'))return;run.au={on:1,n:0};o.cost=0;SND.play('chime',.8,1.2);FX.say(o.x,o.y-90,'金墨',4,1.2);bloom(o.x,o.y-70,420,1.4);if(L.st)stash()}
/* what this stroke will cost him, now that it has been paid; nothing if it is an ordinary one; less than nothing if his purse is as empty as his brush */
function goldFor(k){if(!auOn()||run.ink>=skC(k)||!foes.some(e=>!e.dead&&e.st!=='spawn'&&abs(e.x-P.x)<760&&abs(e.y-P.y)<440))return 0;const c=auCost(k);if(run.coin<c){if(run.ink>=skC('zhan'))return 0;SND.play('wood',.6,.7);tip(`墨不够，铜钱还差 ${c-run.coin} 文`,1.8);return-1}pay(c,'泥金');run.au.n++;AU.t=T+1.5;AU.c=c;AU.k=run.kills;AU.q=AU.b=0;return c}
/* the line he drew stays in the air as leaf */
function goldInk(p){const c=AU.c,q=p.map(a=>toW(a[0],a[1])),m=max(1,q.length/20|0),L_=q.filter((_,i)=>i%m===0||i===q.length-1).map(a=>[a.x,a.y]);later(.01,()=>inks.push({p:L_,w:30,t:0,l:1,s:Math.random(),au:1}));for(let i=0;i<34;i++){const a=any(L_);FX.add({s:i%3?'shard':'star',x:a[0]+rnd(-16,16),y:a[1]+rnd(-14,14),vx:rnd(-130,130),vy:rnd(-150,60),g:260,dr:1.4,l:rnd(.5,1.1),k0:rnd(.08,.2),k1:.02,vr:rnd(-9,9),c:HX(any(['#ffe39a','#e8b23c','#c98a1e'])),ad:i%3?0:0x80000000,z:2})}FX.say(P.x+P.f*30,P.y-150,`-${c} 文`,4,1);SND.play('coin',.8,1.35);SND.play('chime',.45,1.6)}
function goldStep(h){if(L.st&&near&&near.g==='jin'&&!run.au&&hintT<.2&&st==='play')tip(JINS,.7);if(AU.c&&run.kills>AU.k){const c=min(AU.c,(run.kills-AU.k)*bill(3));AU.k=run.kills;AU.c-=c;run.coin+=c;run.spent-=c;run.sp['泥金']-=c;FX.say(P.x+P.f*30,P.y-150-28*(1+AU.b++%4),`退 ${c} 文`,4,1.1);SND.play('coin',.9,1.2)}if(T>AU.t)AU.c=0;
 if(run.au&&run.au.n){AU.q=lock||foes.some(e=>!e.dead&&e.aw&&abs(e.x-P.x)<900)?0:AU.q+h;if(AU.q>2.5)run.au.n=0}
 // where the ink bar is empty it is gold as long as there is copper for the lightest. each of the four signs asks for itself
 const s=goldOk('zhan');if(s!==AU.s){AU.s=s;$('hud').classList.toggle('au',s)}}
/* ================= how they look ================= */
const QPIC={
 // a stick of gold ink on its rest, and the rest when he has it with him
 jin:[-24,-66,24,8,c=>{seed(57);poly(c,[[-19,6],[-16,-4],[16,-4],[19,6]],lin(c,0,-4,0,6,[0,'#7a4e32'],[1,'#3a2418']),2.4);poly(c,[[-9,-4],[-9,-54],[-6,-59],[6,-59],[9,-54],[9,-4]],lin(c,-9,0,9,0,[0,'#fff0b8'],[.35,'#eebc46'],[1,'#a56e16']),2.6);edge(c,[[-5.4,-51],[-5.4,-10]],1.3,'#fff6d6',.9);c.strokeStyle='#8a5a14';c.lineWidth=1.4;c.strokeRect(-4.4,-48,9.4,26);word_(c,'金',.4,-34.5,11,'#7a3a10');edge(c,line(-7,-15,7,-15,1,.4),1.5,'#8a5a14',.9)}],
 jinz:[-24,-24,24,8,c=>{seed(57);poly(c,[[-19,6],[-16,-4],[16,-4],[19,6]],lin(c,0,-4,0,6,[0,'#7a4e32'],[1,'#3a2418']),2.4);poly(c,[[-10,-4],[-9,-9],[9,-9],[10,-4]],'#2a1812',1.8);for(let i=0;i<7;i++){c.fillStyle=['#ffe39a','#e8b23c','#c98a1e'][i%3];c.fillRect(rr(-14,12),rr(-3,3),2.2,1.6)}}],
 ring:[-116,-232,116,14,c=>{seed(43);for(const s of[-1,1]){const x=s*92;stroke(c,[[x+s*4,8],[x+rr(-2,2),-90],[x-s*2,-196]],15,'#3a2418',1,{pr:()=>1});stroke(c,[[x-2+s*4,6],[x-3,-90],[x-3-s*2,-192]],5,'#94603c',.8,{pr:()=>1});poly(c,[[x-10-s*2,-194],[x-s*2,-216],[x+8-s*2,-194]],'#7a4e32',2.4);edge(c,[[x+s*4-7,8],[x-7,-90],[x-s*2-7,-194]],2.2);edge(c,[[x+s*4+7,8],[x+7,-90],[x-s*2+7,-194]],2.8);for(let i=0;i<4;i++){const u=rr(-10,14);c.fillStyle=['#7d7870','#8f8b80','#5d5a56'][i%3];c.beginPath();c.ellipse(x+u,5,rr(6,12),rr(4,8),0,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke()}}
  plank_(c,-112,112,-180,16);for(const s of[-1,1])for(let i=0;i<5;i++)edge(c,line(s*92-11,-184+i*5,s*92+11,-179+i*5,4,.8),2.4,'#c9a86a',.95)}],
 ya:[-32,-10,32,66,c=>qBoard(c,'押',0,37,46,'#7a1f16')],lu:[-32,-10,32,66,c=>qBoard(c,'路',0,37,46,'#24404e')],
 vault:[-112,-226,112,14,c=>{seed(53);c.fillStyle='#0f0b11';c.fillRect(-54,-128,108,134);c.fillStyle=rad(c,0,-60,78,[0,'rgba(150,104,40,.55)'],[1,'rgba(0,0,0,0)']);c.fillRect(-54,-128,108,134);for(let i=0;i<5;i++)edge(c,line(-54,-104+i*24,54,-104+i*24+rr(-3,3),8,1),1.5,'#4a3a34',.5);crate_(c,-24,-16,24,6,'#5a4638','#2c1f1a',2);
  for(const s of[-1,1]){let y=6;for(let j=0;j<5;j++){const h=[29,26,27,25,27][j],w=30-(j%2)*4;poly(c,[[s*54,y],[s*(54+w),y],[s*(54+w-rr(0,2)),y-h],[s*54,y-h]],lin(c,-84,0,84,0,[0,'#c3bda9'],[.5,'#a39d92'],[1,'#5d5a58']),2.4);y-=h}}
  poly(c,[[-92,-128],[92,-128],[88,-164],[-88,-164]],lin(c,0,-164,0,-128,[0,'#b5af9f'],[1,'#716c66']),2.8);for(let i=0;i<7;i++)edge(c,line(rr(-80,80),rr(-160,-134),rr(-80,80),rr(-160,-134),4,1),1.3,INK,.25);sign_(c,'藏珍',0,-146,88,31,27,'#1f2b33');roof(c,0,-164,214,38,{col:'#5a2a1c',lit:'#b0702c',rd:.36});poly(c,[[-96,6],[96,6],[100,14],[-100,14]],'#5d5a58',2.4)}],
 shrine:[-90,-186,90,14,c=>{seed(47);poly(c,[[-58,6],[-54,-26],[54,-26],[58,6]],lin(c,-58,0,58,0,[0,'#c3bda9'],[.4,'#9a968a'],[1,'#55534f']),2.8);for(let i=0;i<5;i++)edge(c,line(rr(-50,40),rr(-22,2),rr(-40,50),rr(-22,2),4,1),1.3,INK,.3);
  c.fillStyle=lin(c,0,-116,0,-26,[0,'#a03a26'],[1,'#5a1c12']);c.fillRect(-46,-112,92,86);for(const s of[-1,1])leg_(c,s*44,-114,-24,9,'#43190f','#a8432c');c.fillStyle='#160d12';c.beginPath();c.moveTo(-28,-26);c.lineTo(-28,-78);c.quadraticCurveTo(0,-106,28,-78);c.lineTo(28,-26);c.closePath();c.fill();c.strokeStyle=GOLD;c.lineWidth=2.4;c.stroke();glow_(c,0,-58,44,'#ffb050',.62);
  // an old man of clay, gilded once, with a long white beard
  c.fillStyle=lin(c,-18,0,18,0,[0,'#e6b84e'],[.5,'#c08a2c'],[1,'#7a4e1a']);c.beginPath();c.moveTo(-20,-27);c.quadraticCurveTo(-21,-50,-9,-60);c.lineTo(9,-60);c.quadraticCurveTo(21,-50,20,-27);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();c.fillStyle='#e9c79a';c.beginPath();c.arc(0,-67,8.5,0,7);c.fill();c.stroke();c.fillStyle='#2a1a20';c.beginPath();c.moveTo(-10,-70);c.quadraticCurveTo(0,-84,10,-70);c.closePath();c.fill();c.fillStyle='#f3ead4';c.beginPath();c.moveTo(-6,-64);c.quadraticCurveTo(-7,-48,0,-40);c.quadraticCurveTo(7,-48,6,-64);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=1.4;c.stroke();for(const s of[-1,1]){c.fillStyle=INK;c.beginPath();c.arc(s*3.2,-68,1.1,0,7);c.fill()}
  roof(c,0,-112,150,44,{col:'#3c4a55',lit:'#6f8189',rd:.28});sign_(c,'山神',0,-110,50,22,19,'#7a1f16');
  // the burner, three legs and two ears, and three sticks nobody has lit
  c.fillStyle=lin(c,-20,0,20,0,[0,'#b08a4a'],[.4,'#7a5a2c'],[1,'#3a2a18']);for(const x of[-12,0,12]){c.beginPath();c.moveTo(x-3,-8);c.lineTo(x+3,-8);c.lineTo(x+2,9);c.lineTo(x-2,9);c.fill()}c.beginPath();c.ellipse(0,-14,20,11,0,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=2.4;c.stroke();c.beginPath();c.ellipse(0,-20,16,5,0,0,7);c.fillStyle='#cfc6b4';c.fill();c.stroke();for(const x of[-6,0,6])edge(c,[[x*.7,-20],[x,-52+abs(x)*.6]],1.9,'#8e2a1c',1)}],
 mat:[-206,-186,214,14,c=>{seed(59);for(const x of[-122,-40,40,122]){leg_(c,x-9,-46,6,6);leg_(c,x+9,-46,6,6)}poly(c,[[-148,-48],[148,-48],[151,-9],[-151,-7]],lin(c,0,-48,0,-8,[0,'#8e2a1c'],[1,'#5a170f']),2.6);for(let i=0;i<8;i++){const x=-140+i*37;poly(c,[[x,-46],[x+37,-46],[x+18,-26]],i%2?'#f0e2bf':'#d8c08a',1.6)}plank_(c,-154,154,-56,12);
  edge(c,line(-176,8,-172,-170,8,1.4),7,'#4a2c1c',1);edge(c,line(-174,6,-170,-168,8,1.2),2.2,'#94603c',.9);edge(c,line(-180,-160,-130,-163,6,1),5,'#4a2c1c',1);qBoard(c,'自',-150,-122,34,'#24404e');qBoard(c,'取',-150,-86,34,'#24404e');
  jar_(c,184,5,48,54,'#6a4a34',{m:.32,ch:'钱'});c.fillStyle='#120c10';c.beginPath();c.ellipse(184,-50,14,4,0,0,7);c.fill();for(const[x,y,r]of[[170,-52,.3],[196,-55,-.5]]){c.save();c.translate(x,y);c.rotate(r);c.fillStyle='#d9a43a';c.beginPath();c.ellipse(0,0,7,5.4,0,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=1.7;c.stroke();c.fillStyle='#2a1c14';c.fillRect(-1.8,-1.6,3.6,3.2);c.restore()}
  lantern(c,-134,-34,0.1,{g:1})}],
 gan:[-14,-206,14,12,c=>{seed(61);edge(c,line(0,8,1,-190,8,1),7,'#2a1810',1);edge(c,line(-1,8,0,-188,8,1),4,'#7a4e32',1);poly(c,[[-5,-188],[1,-206],[6,-188]],'#c99a3a',2);for(const x of[-7,1,8]){c.fillStyle=['#7d7870','#8f8b80','#5d5a56'][(x+9)%3];c.beginPath();c.ellipse(x,7,6,4.4,0,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=1.8;c.stroke()}}],
 qi:[-4,-18,84,56,c=>{seed(67);const e=[[2,-12],[26,-9],[48,-14],[74,-10]],f=[[74,-10],[68,-1],[78,6],[67,14],[77,22],[65,30],[74,40]],g=[[74,40],[48,36],[26,42],[2,38]];poly(c,[...e,...f.slice(1),...g.slice(1)],'#d9a43a',2.6);const n=(p,x,y)=>p.map(q=>[lp(q[0],36,x),lp(q[1],14,y)]);poly(c,[...n(e,.13,.2),...n(f,.13,.2).slice(1),...n(g,.13,.2).slice(1)],lin(c,0,-12,0,40,[0,'#c42c1c'],[1,'#7a1610']),1.4);c.fillStyle='#f3e7ca';c.beginPath();c.arc(35,14,20,0,7);c.fill();word_(c,'镖',35,16,31,'#1d1a1e');for(const y of[-8,14,34])edge(c,[[-3,y],[4,y]],3,'#2a1810',1)}],
 tai:[-34,-34,34,10,c=>{seed(71);for(const x of[-22,22])leg_(c,x,-26,6,7);plank_(c,-31,31,-32,8);edge(c,line(-22,-8,22,-8,4,.6),3,'#4a2c1c',1)}],
 xiang:[-28,-62,28,6,c=>{seed(73);crate_(c,-21,-44,21,2,'#9a6a40','#5a3622',4);for(const y of[-34,-9])plank_(c,-23,23,y-3,6);plank_(c,-25,25,-50,8);for(const x of[-19,19])edge(c,[[x,-42],[x,1]],3.4,'#5d5a58',1);c.save();c.translate(0,-24);c.rotate(PI/4);c.fillStyle='#b8261c';c.fillRect(-12,-12,24,24);c.strokeStyle='#e9cf8e';c.lineWidth=1.6;c.strokeRect(-10,-10,20,20);c.restore();word_(c,'镖',0,-23,20,'#f3e7ca')}],
 mo:[-30,-56,30,8,c=>{seed(3);jar_(c,0,4,40,42,'#3a3440',{m:.34,lid:'#14101a',ch:'墨'});edge(c,[[13,-34],[20,-54]],3.4,'#8a5a34',1);poly(c,[[8,-30],[17,-32],[11,-20]],'#1d1a1e',1.4)}],
 jing:[-30,-56,30,8,c=>{seed(4);edge(c,[[0,-20],[-14,4]],4,'#5a3420',1);edge(c,[[0,-20],[14,4]],4,'#5a3420',1);c.fillStyle=rad(c,-6,-34,26,[0,'#fff3c8'],[.5,'#d9a94a'],[1,'#7a5620']);c.beginPath();c.arc(0,-28,20,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=2.8;c.stroke();c.strokeStyle='#8a6426';c.lineWidth=2;c.beginPath();c.arc(0,-28,14,0,7);c.stroke();for(let i=0;i<8;i++){const a=i/8*TAU;c.fillStyle='#8a6426';c.beginPath();c.arc(cos(a)*17,-28+sin(a)*17,1.5,0,7);c.fill()}c.fillStyle='#8a6426';c.beginPath();c.arc(0,-28,4,0,7);c.fill();edge(c,[[0,-8],[1,6]],3,'#b8261c',1)}],
 shi:[-34,-44,34,8,c=>{seed(6);poly(c,[[-28,4],[-24,-8],[24,-8],[28,4]],lin(c,0,-8,0,4,[0,'#94603c'],[1,'#4a2c1c']),2.4);poly(c,[[-24,-8],[-20,-27],[22,-25],[23,-8]],lin(c,0,-27,0,-8,[0,'#a9b3b8'],[.5,'#76838a'],[1,'#454f58']),2.8);c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2.4;c.beginPath();c.moveTo(-14,-23);c.quadraticCurveTo(0,-21,14,-22);c.stroke();for(const[x,y]of[[-22,-30],[18,-31],[2,-33]]){c.fillStyle='#8ec6d0';c.beginPath();c.ellipse(x,y,2.4,3.6,0,0,7);c.fill()}}],
 jiu:[-30,-58,30,8,c=>{seed(8);jar_(c,0,4,42,42,'#7a4a30',{m:.30,ch:'酒'});poly(c,[[-17,-35],[-12,-47],[12,-47],[17,-35],[9,-32],[0,-35],[-9,-32]],'#b8261c',2.2);edge(c,line(-13,-38,13,-38,5,.6),2.2,'#e9cf8e',1)}]};
function qianPaint(){const k=min(1.6,A.k);A.q={};for(const n in QPIC){const[a,b,c,d,f]=QPIC[n];A.q[n]=spr(a,b,c,d,k,f)}}
/* ================= the counter at the inn ================= */
/* a board on two strings with one character on it */
const qBoard=(c,s,x,y,w,bg='#1f2b33',col)=>{for(const d of[-1,1])edge(c,[[x+d*w*.30,y-w*.5-22],[x+d*w*.30,y-w*.5]],2);sign_(c,s,x,y,w,w,w*.78,bg);if(col)word_(c,s,x,y+w*.02,w*.78,col)};
HOUSE.gui=[-396,-300,396,14,c=>{seed(51);c.fillStyle=lin(c,0,-206,0,-60,[0,'#241c26'],[1,'#3a2a2c']);c.fillRect(-342,-206,684,146);
 // a wall of drawers, each with its brass
 for(let j=0;j<4;j++)for(let i=0;i<7;i++){const x=-336+i*25,y=-188+j*28;c.fillStyle=lin(c,0,y,0,y+24,[0,'#7a4630'],[1,'#4a281a']);c.fillRect(x,y,22,24);c.strokeStyle=INK;c.lineWidth=1.5;c.strokeRect(x,y,22,24);c.fillStyle=GOLD;c.beginPath();c.arc(x+11,y+13,2.3,0,7);c.fill()}
 // the cloth behind what is for sale
 c.fillStyle='#263a4a';c.fillRect(-151,-206,356,146);c.fillStyle='rgba(205,164,74,.5)';for(let i=0;i<9;i++)c.fillRect(-138+i*41,-206,2,146);c.fillStyle='#f0e2bf';c.beginPath();c.arc(27,-136,42,0,7);c.fill();c.strokeStyle='#b8261c';c.lineWidth=4;c.stroke();word_(c,'货',27,-133,57,'#b8261c');
 // parcels, tied with string
 for(const y of[-104]){plank_(c,219,342,y,7);let x=226;while(x<316){const w=rr(20,34),h=rr(18,32);poly(c,[[x,y],[x,y-h],[x+w,y-h],[x+w,y]],['#c9b487','#a98a5a','#7d8f7a','#b08a6a'][R()*4|0],2);edge(c,[[x+w/2,y],[x+w/2,y-h]],1.4,'#7a2a1c',.9);edge(c,[[x,y-h*.5],[x+w,y-h*.5]],1.4,'#7a2a1c',.9);x+=w+rr(3,9)}}
 for(const x of[-348,-157,211,348])leg_(c,x,-212,6,14,'#43190f','#8f3422');
 crate_(c,-360,-62,360,6,'#8f3422','#43190f',26);for(let i=0;i<8;i++){const x=-159+i*46.5;poly(c,[[x,-61],[x+46.5,-61],[x+23,-37]],i%2?'#f0e2bf':'#d8c08a',1.6)}plank_(c,-368,368,-74,13);
 // the box with a slot in its lid: what goes in there is home before he is
 poly(c,[[-326,-74],[-326,-112],[-264,-112],[-264,-74]],lin(c,0,-112,0,-74,[0,'#8a2f20'],[1,'#4a1710']),2.6);poly(c,[[-331,-111],[-324,-122],[-266,-122],[-259,-111]],'#a83a28',2.4);c.fillStyle='#120c10';c.fillRect(-308,-119,26,4.5);c.save();c.translate(-295,-92);c.rotate(.05);c.fillStyle='#f0e2bf';c.fillRect(-11,-15,22,30);c.strokeStyle=INK;c.lineWidth=1.6;c.strokeRect(-11,-15,22,30);word_(c,'家',0,1,19,'#b8261c');c.restore();
 // copper on strings, and the counting frame
 for(let i=0;i<4;i++){c.fillStyle='#c99a3a';c.beginPath();c.ellipse(-243+i*2,-78-i*5,12,4.6,0,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=1.8;c.stroke()}
 c.fillStyle='#4a2c1c';c.fillRect(-182,-96,26,22);c.strokeStyle=INK;c.lineWidth=2;c.strokeRect(-182,-96,26,22);for(let i=0;i<3;i++){edge(c,[[-176+i*7,-95],[-176+i*7,-75]],1.3,'#c99a5a',1);for(const y of[-91,-82,-78]){c.fillStyle='#1a1418';c.beginPath();c.ellipse(-176+i*7,y+(i%2)*2,3,1.9,0,0,7);c.fill()}}
 roof(c,0,-206,790,62,{col:'#4a2a24',lit:'#8a5040',rd:.41});sign_(c,'通宝',27,-238,124,42,35);qBoard(c,'镖',280,-170,34,'#7a1f16');qBoard(c,'寄',-295,-168,34);qBoard(c,'当',-205,-168,34,'#7a1f16');
 // a coin as big as a wheel
 c.save();c.translate(-378,-150);c.fillStyle=rad(c,-6,-8,26,[0,'#f4d892'],[.6,'#c99a3a'],[1,'#7a5a1c']);c.beginPath();c.arc(0,0,15,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=2.4;c.stroke();c.fillStyle='#2a1c14';c.fillRect(-4.4,-4.4,8.8,8.8);c.strokeRect(-4.4,-4.4,8.8,8.8);c.restore();edge(c,[[-378,-196],[-378,-166]],2);lantern(c,376,-150,13,{str:32,g:2.6})}];
/* at the whetstone: the lines of a weapon, each a tag to be held down. the one that is held stays when the others are cut anew */
const afTags=q=>{const d=E_r('div','cis'),can=q.af.length>1&&q.q<5;for(const a of ciLines(q)){const on=kept(q)===a,b=E_r('button','ci'+(on?' on':''));b.append(E_r('b','brush',AFF[a][0]),ciText(a,q.q));b.disabled=!can;b.setAttribute('aria-pressed',on);b.onclick=()=>{q.kp=on?'':a;SND.play('tap',.6,1.2);stash();const i=[...$('perm').querySelectorAll('button')].indexOf(b);UI.shop();const c=$('perm').querySelectorAll('button')[i];c&&c.focus({preventScroll:true})};d.append(b)}return d};
/* on the button that deals again: what is left for nothing, then the price, and what he has, for the purse is not to be seen from there */
const dealSay=n=>n?[`重选 ${n}`]:[`重发 ${reDeal()} 文`,E_r('small',run.coin<reDeal()?'no':'',`有 ${run.coin}`)];
/* the whetstone's own page: what he carries, what the next grade would make of it, and the two prices */
function smithPage(box){$('hs').textContent=`铜钱 ${run.coin} 文。`+(run.ws.some(q=>q.af.length>1&&q.q<5)?'换词前点住一条，它就留下，价钱翻倍。':'提一品，伤害更高，多一条词。');
 box.replaceChildren(...run.ws.map(q=>{const d=E_r('div','arm'),t=E_r('div'),h=E_r('div','arh'),b=E_r('div','bt brush'),n=run.coin,go=f=>()=>{f(q);stash();UI.shop()},u=E_r('button','',q.q>2?`已是${QN[q.q]}品`:`提品 ${upCost(q)} 文`),e=E_r('button','',`换词 ${reCost(q)} 文`);d.style.setProperty('--q',QC[q.q]);
  h.append(E_r('h3','brush',`${QN[q.q]}品 ${WPN[q.w].n}`),E_r('p','',`伤害 ×${QM[q.q].toFixed(2)}`+(q.q<3?`，提品后 ×${QM[q.q+1].toFixed(2)}，多一条词`:'')));t.append(h,...(q.q===4?[E_r('p','shr',SHEN[q.w])]:[]),q.q&&q.af.length?afTags(q):E_r('p','','还没有词条'));
  u.disabled=q.q>2||n<upCost(q);e.disabled=!q.q||!q.af.length||q.q>4||n<reCost(q);u.onclick=go(upPen);e.onclick=go(rePen);b.append(u,e);d.append(E_r('div','big brush',WPN[q.w].z),t,b);return d}))}
/* what a weapon fetches there is nine tenths of half its price, and to have it back costs thirteen. it lies on the counter until he has left the next inn */
const dangV=q=>coinGain(Math.round(PENP[q.q||0]*.45)),shuV=q=>Math.round(PENP[q.q||0]*.65),SEND=50;
function counter(L,st_,X){const y=sit(L,X,0);st_('gui',X,{w:0});L.shop={x:X+27,y,inn:1,d:314};
 st_('ji',X-295,{w:44,v:'寄',pay:()=>sendN()||10,lab:()=>`寄 ${sendN()||10} 文，得 ${(sendN()||10)/10} 墨魄`,say:()=>'寄回草堂，十文换一滴墨魄：人倒了也不丢',f:sendHome});
 st_('dang',X-205,{w:44,v:()=>run.dg?'赎':'当',pay:()=>run.dg?shuV(run.dg):run.ws.length>1?0:1e9,lab:()=>run.dg?`赎回${WPN[run.dg.w].n}，${shuV(run.dg)} 文`:run.ws.length>1?`当掉${WPN[run.w].n}，${dangV(cw())} 文`:'只剩一把，不收',say:()=>run.dg?run.lvl>0?'这回不赎，就归柜上了':'下一处歇脚也能赎，过了就归柜上':run.ws.length<2?'':run.lvl>0?'最后一处歇脚，出门就不能赎了':`九出十三归：拿走 ${dangV(cw())} 文，下一处歇脚拿 ${shuV(cw())} 文来赎`,f:pawnHand});
 st_('biao',X+272,boxSpot(X+272,y,run.lvl+1,{k:'biao',h:0}));folk(L,'zhang',X-384,y,1)}
const sendN=()=>min(SEND,Math.floor(run.coin/10)*10);
function sendHome(){const n=sendN();if(!pay(n||10,'寄回家'))return;const s=n/10;save.soul+=s;run.sent=(run.sent||0)+s;stash();SND.play('paper',.7);SND.play('chime',.6,1.2);FX.say(P.x,P.y-120,`墨魄 +${s}`,0,1);for(let i=0;i<s;i++)FX.add({s:'drop',x:P.x+rnd(-20,20),y:P.y-60,vy:-rnd(120,300),vx:rnd(-40,40),r:-PI/2,k0:rnd(.2,.4),k1:.05,l:rnd(.4,.8),c:HX('#58c0aa'),z:1})}
function pawnHand(){const d=run.dg;if(d){if(!pay(shuV(d),'赎兵器'))return;run.dg=null;SND.play('chime',.7);if(run.ws.length<2){run.ws.push({w:d.w,q:d.q,af:d.af,cd:0});FX.say(P.x,P.y-120,WPN[d.w].n,1,1)}else L.items.push({x:P.x,y:P.y,k:'pen',w:d.w,q:d.q,af:d.af,fall:1,vy:-300,vx:P.f*60});stash();return}
 if(run.ws.length<2){SND.play('wood',.6,.7);return}const o=cw(),v=dangV(o);run.dg={w:o.w,q:o.q,af:o.af,l:run.lvl};run.ws.splice(run.si,1);run.si=0;run.w=cw().w;P.act=null;P.ci=0;P.tr.end();P.tr2.end();setPen();begin('pick',{bk:30,keep:1});coins(P.x,P.y-60,v,1);SND.play('wood',.8,.9);SND.play('coin',.8);FX.say(P.x,P.y-120,`当 ${v} 文`,4,1);stash()}
/* what was not fetched at the inn after is gone */
const dangGone=()=>{const d=run.dg;if(d&&run.at==='map'&&run.lvl>d.l+1){run.dg=null;later(2.6,()=>note(`${WPN[d.w].n}没赎，归柜上了`,5))}};
/* a journey begun under the old rules: whatever was in the bag or in the bank is copper in the hand, once */
const OLDG={cha:20,si:34,ciq:52};
function oldMoney(r){const amount=v=>Number.isSafeInteger(v)&&v>0?v:0;r.coin=amount(r.coin);let n=0;const add=v=>{if(Number.isSafeInteger(r.coin+n+v))n+=v};add(amount(r.bank));for(const k in OLDG)add(OLDG[k]*amount(r.goods?.[k]));
 const y=r.bty;if(!(y&&!r.mk&&r.at==='den'&&!y.on&&Number.isInteger(r.lvl)&&y.s===bill(15,r.lvl)&&Number.isInteger(y.q)&&y.q>=0&&typeof y.k==='string'&&Object.hasOwn(BET,y.k)&&r.spent>=y.s&&r.sp?.['押注']>=y.s&&Number.isSafeInteger(r.coin+n+y.s)))delete r.bty;
 for(const k of['mk','goods','bank','itr','lots','cost_','trade','btk','btw'])delete r[k];r.inf=r.inf||{};r.coin+=n;if(n)r.om=n}
