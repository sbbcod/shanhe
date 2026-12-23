'use strict';
/* ---- money: copper picked up, spent, traded, lent, gambled ---- */
const GOODS={cha:{n:'茶砖',c:'#4a6a2a',b:20},si:{n:'蜀丝',c:'#a3406a',b:34},ciq:{n:'青瓷',c:'#2f7486',b:52}},GK=Object.keys(GOODS),BAG=4,ACTX=[1,1.25,1.55];
const COINS={wolf:2,crow:2,spear:3,blade:3,tong:3,bow:3,shield:4,ci:5,wu:5,chui:9,ox:9};
/* a long run of blows makes the same body worth more */
const cmul=()=>combo>=42?2:combo>=26?1.6:combo>=14?1.3:1;
function coins(x,y,v){if(rl('jiang'))v=Math.round(v*1.4);while(v>0){const c=v>=12?5:v>=5?2:1;v-=c;orbs.push({x,y,vx:rnd(-260,260),vy:rnd(-460,-160),t:-rnd(0,.12),c})}}
/* prices wander from stall to stall; where they go next is whispered, and the whisper is mostly true */
const MKT={
 make(){const m={};for(const k of GK){let p=GOODS[k].b*rnd(.8,1.25);const h=[];for(let i=0;i<7;i++){h.push(Math.round(p));p=cl(p*Math.exp((Math.random()+Math.random()-1)*.55+(Math.log(GOODS[k].b)-Math.log(p))*.35),GOODS[k].b*.35,GOODS[k].b*2.6)}m[k]={p:h[6],h,nx:0}}MKT.next(m);return m},
 next(m){for(const k of GK){const g=GOODS[k].b,q=m[k],z=(Math.random()+Math.random()+Math.random()-1.5)*.95;q.nx=Math.round(cl(q.p*Math.exp(z+(Math.log(g)-Math.log(q.p))*.35),g*.3,g*2.8))}const k=GK.slice().sort((a,b)=>abs(Math.log(m[b].nx/m[b].p))-abs(Math.log(m[a].nx/m[a].p)))[0],up=m[k].nx>m[k].p;m.say={k,up:Math.random()<.78?up:!up}},
 step(m){for(const k of GK){const q=m[k];q.p=q.nx;q.h.push(q.p);if(q.h.length>12)q.h.shift()}MKT.next(m)},
 bag:()=>GK.reduce((a,k)=>a+(run.goods[k]||0),0),sell:p=>max(1,Math.round(p*.94)),
 rumour(){const s=run.mk.say,w=run.lvl<2?BIOME[run.lvl+(st==='hub'||L&&L.shop&&L.shop.met>1?1:0)]:null;return`货郎压低声音：下一站${GOODS[s.k].n}${s.up?'缺货，怕是要涨':'压了仓，怕是要跌'}。他的话十回里准八回。`}};
/* little chart of where a price has been */
function spark(h,c){const n=h.length,a=min(...h)*.92,b=max(...h)*1.06,X=i=>4+i*(192/(n-1)),Y=v=>38-(v-a)/(b-a||1)*34;let d='';h.forEach((v,i)=>d+=(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1));return`<svg viewBox="0 0 200 42" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="${c}" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/><circle cx="${X(n-1)}" cy="${Y(h[n-1])}" r="4" fill="${c}"/></svg>`}
/* what is laid out on the stall */
function wares(x,y){const a=ACTX[L.b],p=rollPen(run.ws.map(w=>w.w),.16),it=[{g:'pen',...p,cost:[24,46,84,150][p.q]*a},{g:'scroll',cost:62*a},{g:'peach',cost:16*a},{g:'gourd',cost:30*a}];it.forEach((q,i)=>L.items.push({x:x+(i-1.5)*92,y,k:'ware',...q,cost:Math.round(q.cost*(run.inf[q.g]||1))}))}
const WN={scroll:'展卷',peach:'蟠桃',gourd:'添酒'};
const penWorth=o=>Math.round([9,20,42,80][o.q||0]*ACTX[L.b]);
function pay(n,why){if(run.coin<n){SND.play('wood',.6,.7);tip(`铜钱不够，还差 ${n-run.coin} 文`,1.8);return false}run.coin-=n;run.spent=(run.spent||0)+n;SND.play('coin',.9,.85);SND.play('coin',.6,1.1);return true}
/* a weapon he has no use for */
function pawn(o){if(!o||o.k!=='pen'||o.got||o.grp)return;const v=penWorth(o);o.got=1;coins(o.x,o.y-40,v);SND.play('coin',.8);FX.say(o.x,o.y-70,`当 ${v} 文`,4,.9);puffAt(o.x,o.y-40)}
/* 抽签 */
const LOTS=[[.12,'上上签','白得一卷',()=>{L.items.push({x:P.x+70,y:colY(P.x+70)??P.y,k:'scroll',rare:1})}],[.40,'上签','赚了',()=>coins(P.x,P.y-80,Math.round(30*ACTX[L.b]))],[.70,'中签','神清气爽',()=>{run.hp=min(maxHp(),run.hp+maxHp()*.15)}],[.90,'下签','钱打了水漂',()=>{}],[1.01,'下下签','扎了手',()=>{run.hp=max(1,run.hp-12);PST.hurt=.6}]];
const lotCost=()=>Math.round(10*Math.pow(1.5,run.lots||0));
/* ---- 悬赏: a slip of paper with a price on it. when one is paid the next is pinned up, three to an act ---- */
const BTY={pr:[n=>`弹反 ${n} 次`,()=>run.pr||0,[2,3,4],34],pd:[n=>`最后一刻闪开 ${n} 次`,()=>run.pd||0,[2,3,4],30],ex:[n=>`处决 ${n} 个`,()=>run.nex||0,[2,3,4],30],cb:[n=>`打出 ${n} 连击`,()=>L.cbm||0,[18,28,40],28],sw:[n=>`连招里换兵器 ${n} 次`,()=>run.nsw||0,[3,5,7],24,()=>run.ws.length>1],el:[n=>`斩精英 ${n} 只`,()=>run.kel||0,[1,1,2],38],air:[n=>`趁腾空时斩 ${n} 个`,()=>run.kair||0,[2,3,4],28],rx:[n=>`引出相克 ${n} 次`,()=>run.nrx||0,[3,5,8],26,()=>new Set(Object.keys(run.b).filter(k=>run.b[k]&&BN[k]).map(k=>BN[k].s).filter(s=>'FIZM'.includes(s))).size>1],hd:[n=>`踏敌头顶 ${n} 次`,()=>run.nst||0,[2,2,3],26]};
function btyDeal(){const ks=Object.keys(BTY).filter(k=>k!==run.btk&&(!BTY[k][4]||BTY[k][4]())),k=any(ks),b=BTY[k];if(k==='cb')L.cbm=0;run.btk=k;run.bty={k,n:b[2][L.b],c:Math.round(b[3]*ACTX[L.b]),o:b[1](),v:0};SND.play('paper',.8)}
function btyStep(h){if(st!=='play'||run.demo||run.dojo||P.dead||bossDead)return;const b=run.bty;if(!b){if((L.btn||0)<3&&!boss&&(run.btw=(run.btw??9)-h)<0)btyDeal();return}b.v=max(0,min(b.n,BTY[b.k][1]()-b.o));if(b.v<b.n)return;run.bty=null;run.btw=6;L.btn=(L.btn||0)+1;run.nbt=(run.nbt||0)+1;coins(P.x,P.y-120,b.c);FX.say(P.x,P.y-150,'悬赏',1,1.2);SND.play('stamp',.9,1.1);SND.play('coin',.9);FX.ring(P.x,P.y-50,150,14,.4)}
/* ---- grinding ---- */
const FORGE=[60,125,230],upCost=q=>Math.round(FORGE[q.q]*ACTX[min(2,run.lvl)]),reCost=()=>Math.round(18*Math.pow(1.45,run.rr||0));
function upPen(q){if(q.q>2||!pay(upCost(q)))return;q.q++;const k=Object.keys(AFF).filter(a=>!q.af.includes(a));q.af=[...q.af,any(k)];SND.play('clash',.7,.8);SND.play('chime',.8)}
function rePen(q){if(!q.af.length||!pay(reCost()))return;run.rr=(run.rr||0)+1;const k=Object.keys(AFF),a=[];while(a.length<q.af.length){const c=any(k);if(!a.includes(c)&&!(a.length===0&&q.af.length===1&&c===q.af[0]))a.push(c)}q.af=a;SND.play('clash',.6,1.1)}
/* ---- the bank: what lies there grows between acts, and half of it outlives him ---- */
const RATE=.30;
/* first weapons one may set out with */
const OWN_COST={lang:0,quan:8,pan:8,fei:12,zhu:14,shan:14,dou:16,bian:18,yin:20,juan:22};
save.own=save.own||{lang:1};save.s0=save.s0||'lang';
