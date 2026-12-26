'use strict';
/* ---- money: copper picked up, and what things cost. where it can be spent is in qian.js ---- */
/* what one act pays, as measured over many runs, and how much more the next two do: there are more of them, and what falls is worth more. nothing that falls is raised by the act on top of that.
   every price in the game is a share of it, in hundredths, so that a thing costs the same thought in each act */
const EARN=230,ACTX=[1,1.5,2],bill=(p,b=run.lvl)=>{const v=EARN*ACTX[cl(b|0,0,2)]*p/100;return v<20?Math.round(v):Math.round(v/5)*5};
const COINS={wolf:2,crow:2,spear:3,blade:3,tong:3,bow:3,shield:4,ci:5,wu:5,chui:9,ox:9};
/* a long run of blows makes the same body worth more */
const cmul=()=>combo>=42?2:combo>=26?1.6:combo>=14?1.3:1;
const coinGain=v=>rl('jiang')?Math.round(v*1.4):v;
function coins(x,y,v,raw){if(!raw)v=coinGain(v);while(v>0){const c=v>=12?5:v>=5?2:1;v-=c;orbs.push({x,y,vx:rnd(-260,260),vy:rnd(-460,-160),t:-rnd(0,.12),c})}}
/* what is laid out for sale: one weapon, one scroll, one mouthful. what heals is never the cheapest thing: whoever buys his blood back goes without something.
   at the inn it is the same counter however often the page is closed over it, and what was bought there is gone from it */
const PENP=[24,46,84,150,260,90],WSAY={scroll:'学一手',gourd:'葫芦多一口',jin:'墨尽也能画'},WHY={pen:'买兵器',scroll:'买展卷',gourd:'买葫芦',jin:'买金墨'},wareLab=o=>o.g==='jin'&&run.au?run.au.on?'收起金墨':'拿出金墨':`${o.cost} 文，${WSAY[o.g]}`;
function wares(x,y){const R=L.st&&run.rs,p=R&&R.pen||rollPen(run.ws.map(w=>w.w),1);if(R)R.pen=p;const it=[{g:'pen',...p,cost:PENP[p.q]*ACTX[L.b]},{g:'scroll',cost:bill(27)},{g:'gourd',cost:bill(15)},{g:'jin',cost:run.au?0:bill(10)}];it.forEach((q,i)=>{if(!(R&&R.bo&&R.bo[q.g]))L.items.push({x:x+(i-(it.length-1)/2)*92,y,k:'ware',...q,cost:Math.round(q.cost*(run.inf[q.g]||1))})})}
function buy(o){if(o.g==='jin')return goldBuy(o);if(o.g==='gourd'&&run.flask>=9){SND.play('wood',.6,.7);tip('葫芦已经满了',1.6);return}if(!pay(o.cost,WHY[o.g]||'战前小摊'))return;o.got=1;run.inf[o.g]=(run.inf[o.g]||1)*1.35;for(const q of L.items)if(q.k==='ware'&&!q.got&&q.g===o.g)q.cost=Math.round(q.cost*1.35);
 if(o.g==='gourd'){run.flask++;SND.play('gulp',.8);FX.say(o.x,o.y-80,'酒',1)}else if(o.g==='pen')L.items.push({x:o.x,y:o.y,k:'pen',w:o.w,q:o.q,af:o.af,fall:1,vy:-300,vx:0,paid:1});else if(DBG[o.g]){(run.db=run.db||{})[o.g]=1;SND.play('wood',.6,1.2);FX.say(o.x,o.y-90,DBG[o.g][0],4,1.1)}if(L.st){(run.rs.bo=run.rs.bo||{})[o.g]=1;if(o.g!=='scroll')stash()}if(o.g==='scroll'){bloom(o.x,o.y-60,620);UI.pick()}}
/* a weapon left lying is worth its copper and its wood, no more. whoever wants a fair price has to carry it to a counter */
const penWorth=o=>coinGain([4,8,14,24,40,16][o.q||0]);
function pay(n,why,quiet){if(run.coin<n){SND.play('wood',.6,.7);tip(`铜钱不够，还差 ${n-run.coin} 文`,1.8);return false}run.coin-=n;run.spent=(run.spent||0)+n;if(why){const q=run.sp=run.sp||{};q[why]=(q[why]||0)+n}if(!quiet){SND.play('coin',.9,.85);SND.play('coin',.6,1.1)}return true}
/* a weapon he has no use for */
function pawn(o){if(!o||o.k!=='pen'||o.got||o.grp)return;const v=penWorth(o);o.got=1;coins(o.x,o.y-40,v,1);SND.play('coin',.8);FX.say(o.x,o.y-70,`当 ${v} 文`,4,.9);puffAt(o.x,o.y-40)}
/* ---- grinding ---- */
/* to have the lines cut anew costs half as much again each time, counted for that weapon as long as this journey lasts. one line may be told to stay: then it is twice that, and only the others go */
const again=(p,n)=>{const v=bill(p)*Math.pow(1.5,n||0);return v<20?Math.round(v):Math.round(v/5)*5},upCost=q=>bill([25,50,90][q.q]),kept=q=>q.kp&&q.af.length>1&&q.af.includes(q.kp)?q.kp:'',reCost=q=>again(8,(run.rw||{})[q.w])*(kept(q)?2:1);
function upPen(q){if(q.q>2||!pay(upCost(q),'提品'))return;q.q++;q.af=rollAf(q.w,1,[...q.af]);SND.play('clash',.7,.8);SND.play('chime',.8)}
function rePen(q){if(!q.af.length||q.q>4||!pay(reCost(q),'换词'))return;const R=run.rw=run.rw||{},w=q.af,n=w.length,s=kept(q);R[q.w]=(R[q.w]||0)+1;/* what was there does not come straight back, as long as there is something else */for(let i=0;i<12;i++){q.af=rollAf(q.w,s?n-1:n,s?[s]:[]);if(!q.af.some(a=>a!==s&&w.includes(a))||i>7&&q.af.join()!==w.join())break}SND.play('clash',.6,1.1)}
/* the pedlar of lessons deals again: first for nothing, then for copper, dearer each time until the next inn */
const reDeal=()=>again(8,run.rd),payDeal=()=>{const n=reDeal();if(run.coin<n||!pay(n,'重发展卷'))return false;run.rd=(run.rd||0)+1;return true};
/* first weapons one may set out with */
const OWN_COST={lang:0,quan:8,pan:8,fei:12,zhu:14,shan:14,dou:16,bian:18,yin:20,juan:22,mo:16,san:18,suan:20};
save.own=save.own||{lang:1};if(!WPN[save.s0])save.s0='lang';
