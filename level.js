'use strict';
/* ---- what a level is made of, and the plain ones: the den of a great one, and the practice ground.
   the long ones, cut in the shape of a character, are in map.js; the places to rest are in camp.js ---- */
const ACTN=['第一幕','第二幕','第三幕'],MUL=[1,2.1,3.6];
/* the way on is chosen, not given */
const MODS={xian:{n:'险路',d:'围杀最后一波有精英，每场多一波。展卷更容易遇上好卷',c:'险'},you:{n:'幽径',d:'敌人通常更少，路上有时能多捡桃。围杀少了，展卷也会少',c:'幽'},bao:{n:'宝山',d:'有时能多开宝箱，箱里的兵器更好。敌人的血厚两成',c:'宝'},yu:{n:'夜雨',d:'敌人一开始就浸着墨，火和雷格外凶。他们出手也更勤',c:'雨'}};
// Keep a pre-move map's enemy scaling at the act where it was saved.
const levelBio=(sc,b)=>{const q=sceneOf(sc);return oldSecondAct(sc,b)?{...q,b,mul:MUL[b]}:q};
const blankLevel=(kind,b,sc,len)=>({kind,b,sc,bio:levelBio(sc,b),mod:run&&run.mod||'',co:Array.from({length:Math.ceil(len/COL)},()=>[]),bk:[],back:[],led:[],foes:[],items:[],dec:[],blooms:[],ar:[],tf:[],gm:[],wp:[],win:[],bare:null,y0:-900,y1:560,len,start:{x:200,y:0},exit:null,total:1,done:0});
/* everything that stands on the ground stands on it exactly */
const sit=(L,x,y)=>{const c=L.co[Math.floor(x/COL)];if(!c||!c.length)return y;const f=c[gap_(c,y)+1];return f>=VOID?y:f};
/* trees and whatever else grows, where the ground is level enough for it */
function plant(L,x0,x1,y,rnd,o={}){for(let u=x0+34;u<x1-34;u+=(o.st||64)+rnd()*(o.gap||150)){const v=sit(L,u,y),a=sit(L,u-40,y),b=sit(L,u+40,y);if(abs(a-v)>16||abs(b-v)>16||abs(v-y)>300)continue;const c=L.co[Math.floor(u/COL)],h=c?v-c[gap_(c,v)]:9e9;L.dec.push({x:u,y:v+4,i:rnd()*6|0,s:.72+rnd()*.5,f:rnd()<.5?-1:1,h})}}
/* how each great one likes its floor */
const DEN={liu:[1500,[[200,230,160,'c'],[560,220,290,'c'],[860,200,150,'c']]],dragon:[1900,[[230,230,170,'c'],[1440,230,170,'c'],[580,230,310,'c'],[1090,230,310,'c'],[835,230,160,'c']]],kun:[1840,[[270,240,176,'c'],[1330,240,176,'c']]]},
 denOf=k=>DEN[k]||(['hu','fox','jiang'].includes(k)?[1560,[[230,220,170,'c'],[1110,220,170,'c']]]:[1500,[[250,220,160,'c'],[1030,220,160,'c'],[640,220,290,'c']]]);
/* a short walk with nothing on it, the closed ground, and the way out beyond */
function buildDen(b,k,o={}){const sc=o.sc||SCOF[k]||SCS[b][0],[w,l]=denOf(k),pre=o.dojo?520:900,post=o.dojo?200:760,L=blankLevel('den',b,sc,pre+w+post),rnd=Math.random,X=pre;L.den=k;L.y0=-1000;L.y1=560;
 dig(L.co,0,L.len,SKY,und);if(!o.dojo){// shoulders of rock on both sides, so nobody walks off the paper
  fill(L.co,0,64,SKY,u=>und(64));fill(L.co,L.len-64,L.len,SKY,u=>und(64))}
 for(const[x,W_,h,kk]of l)L.led.push({x0:X+x,x1:X+x+W_,y:-h,k:kk,s:rnd()*4|0});L.boss={k,x0:X+60,x1:X+w-60,y:0};L.start={x:o.dojo?300:190,y:sit(L,190,0)};plant(L,0,L.len,0,rnd);
 if(!o.dojo){if(b<2)L.exit={x:L.len-240,y:sit(L,L.len-240,0),to:'rest'};L.items.push({x:440,y:sit(L,440,0),k:'peach'});L.stele={x:640,y:sit(L,640,0),k}}
 if(!o.dojo)denMade(L);L.total=6;plMade(L,rnd);return L}
function buildDojo(){const k=run.dojo.foe,b=run.lvl;if(BOSSES.some(q=>q.includes(k))){const L=buildDen(b,k,{dojo:1});L.kind='dojo';if(run.dojo.rush)L.items.push({x:430,y:sit(L,430,0),k:'scroll',rare:run.dojo.i%3===0?1:0});L.total=1;return L}
 const sc=altOf(k)>=0?wildOf(b)[altOf(k)%3]:'zhu',L=blankLevel('dojo',b,sc,520+1560+200);dig(L.co,0,L.len,SKY,und);L.start={x:300,y:sit(L,300,0)};for(const[x,w,h]of[[230,220,150],[1110,220,150],[660,240,280]])L.led.push({x0:520+x,x1:520+x+w,y:-h,k:'c',s:Math.random()*4|0});L.yard=[560,2040];plant(L,0,L.len,0,Math.random);if(altOf(k)>=0)L.foes.push({x:1420,y:sit(L,1420,0),k,el:0});return L}
/* who walks about there: with another great one at home, his own people */
const foesOf=sc=>{const q=SCN[sc];return q.with&&run&&q.with[run.ld]||q.foes};
/* two pictures of the country behind: whoever has not been met yet comes first, and each road is of another kind. on the very first journey a road is just a road */
const twoWays=b=>{
 const pool=wildOf(b),fresh=pool.filter(sc=>!run?.way?.some(w=>w[0]===sc));
 const S=fresh.length>=2?fresh:pool,un=S.filter(s=>lords(s).some(k=>!save.seen['b_'+k])),a=any(un.length?un:S),c=any(S.filter(s=>s!==a)),m=Object.keys(MODS).sort(()=>Math.random()-.5),k=b||save.seen.base||save.win,w=[{sc:a,mod:k?m[0]:''},{sc:c,mod:k?m[1]:''}];return Math.random()<.5?w.reverse():w};
/* which of the nine it is: a plain road, the country behind it, and what lives at the end */
const stageNo=()=>run.at==='map'||run.at==='den'?run.lvl*3+(run.at==='den'?3:SCN[run.sc]&&SCN[run.sc].base?1:2):0;
/* some countries have two of them, turn about. whoever he has not met yet is at home first, and once it is settled it holds for the whole run */
const lords=sc=>Object.keys(SCOF).filter(k=>SCOF[k]===sc),
 lordOf=sc=>{const q=lords(sc);if(q.length<2||!run||run.demo)return SCN[sc].boss;if(run.bp&&q.includes(run.bp))return run.bp;if(!q.includes(run.ld)){const u=q.filter(k=>!save.seen['b_'+k]);run.ld=any(u.length?u:q)}return run.ld};
/* what stands at the end of each act: whoever he has not met yet comes first */
const bossFor=(b,rnd=Math.random)=>{const q=BOSSES[b].filter(k=>!save.seen['b_'+k]),a=q.length&&!(run&&run.demo)?q:BOSSES[b];return a[rnd()*a.length|0]};
/* one door for all of them. at: map, den, rest, home, dojo */
function buildLevel(b,at='map'){if(run&&run.dojo)return buildDojo();const sc=run&&run.sc||SCS[b][0];if(at==='den')return buildDen(b,lordOf(sc));if(at==='rest')return buildRest(b);if(at==='home')return buildHome();if(at==='qi')return buildQi();return buildMap(b,sc)}
