'use strict';
/* ---- 信物: what each of the twelve leaves behind. one may be carried at a time, and it changes how he fights ---- */
const REL={bi:['火羽','羽','翻滚和空冲在身后留一道火'],hu:['飞翼','翼','空中的伤害多三成半，空冲能连用两次'],fox:['狐尾','尾','每一局有一次，该倒下时还剩一口气'],jiang:['黄囊','囊','铜钱多拿四成，出门多带四十文'],
 kui:['雷鼓','鼓','每打中十二下，落一道雷'],general:['铜额','额','格挡不掉血，架势条长一半'],xing:['干戚','戚','血不到一半时，伤害多三成半'],taow:['傲骨','骨','出重手时打不断，挨打少掉一成半的血'],
 tao:['吞口','口','处决多回十二点血，出门多带一口葫芦'],dragon:['烛照','烛','狂意涨得快六成'],liu:['九首','首','特技冷却短三成'],kun:['扶摇','摇','能跳三次，从高处落地震开周围']};
const rl=k=>!!run&&run.rl===k,owned=k=>!!((save.bk||{})[k]>0),worn=()=>save.rl&&REL[save.rl]&&owned(save.rl)?save.rl:'';
/* what it gives the moment it is put on */
const relOn=k=>{if(k==='jiang')run.coin+=40;if(k==='tao')run.flask++};
/* the first time one of them falls */
function relWon(k){const r=REL[k];if(!r||(save.bk||{})[k]>1)return;const free=!run.rl;if(!worn())save.rl=k;if(free){run.rl=k;relOn(k)}keep();later(3.1,()=>{if(st!=='play'||P.dead)return;say('得 '+r[0],2.2);SND.play('chime',1,.8);SND.play('gong',.5,1.4);FX.ring(P.x,P.y-50,240,18,.6);tip(`得了信物「${r[0]}」：${r[2]}。${free?'已经佩上了':'在首页的山海录里可以换'}`,7)})}
/* the tail gives back one life */
function relTail(){if(!rl('fox')||run.fxu)return false;run.fxu=1;run.hp=Math.max(1,Math.round(maxHp()*.22));P.inv=2.4;P.ih=1.2;P.hurt=0;say('狐尾',1.6);SND.play('magic',1,.8);SND.play('chime',.9,1.4);slowmo(.2,.7);FX.ring(P.x,P.y-50,360,30,.7);for(let i=0;i<9;i++){const g=-PI/2+(i-4)*.26;FX.add({s:'lens',x:P.x+cos(g)*60,y:P.y-46+sin(g)*70,r:g,k0:.3,k1:1.1,ky:1.8,ky1:.5,l:.55,c:HX(i%2?'#f6efe2':'#d8401e'),hold:.4,z:2})}around(P.x,P.y-50,240,e=>{eb(e,26*epow(),{lv:2,kx:420,ky:-240,x:e.x,y:e.y-e.cy});e.cd=max(e.cd||0,.9)});return true}
/* every hit is counted for the drum */
function relHit(e,pc){if(!rl('kui'))return;run.kn=(run.kn||0)+pc;if(run.kn>=12){run.kn-=12;thunder(e.x,e.y,30*epow());SND.play('gong',.35,.7,pan(e.x))}}
/* a roll with a feather in the belt */
function relRoll(){if(!rl('bi'))return;const x=P.x,f=P.f,y=P.y;for(let i=0;i<4;i++)later(.03+i*.06,()=>{const X=x+f*i*46,g=colY(X);if(g!==null&&g>-9e4&&abs(g-y)<120)zone('fire',X,P.on?P.on.y:null,26,1.9,7);FX.add({s:'feather',x:X,y:y-40,vx:rnd(-40,40),vy:-rnd(20,90),vr:rnd(-5,5),k0:.7,k1:.3,l:.6,c:HX('#ff7a2a'),ad:0x60000000,z:1})})}
/* wind under the feet, and out from under them */
function relLand(v){if(!rl('kun')||v<430)return;const s=v>760?1.15:.8;splash(P.x,.7*s,0);FX.ring(P.x,P.y-8,170*s,18,.36);SND.play('flap',.6,.9);SND.play('quake',.35,1.3);for(const d of[-1,1])for(let i=0;i<5;i++)FX.add({s:'line',x:P.x+d*30,y:P.y-rnd(4,60),vx:d*rnd(500,1000),r:0,k0:rnd(.5,1.2),k1:.2,ky:1.4,dr:5,l:.24,c:HX(any(['#f6f4e8','#2f5a6c'])),a:.8,z:1});around(P.x,P.y-26,150*s,e=>eb(e,(v>760?26:15)*epow(),{lv:1,kx:300,ky:-260,x:e.x,y:e.y-e.cy,stag:1.4}))}
/* on the page of each beast: its keepsake, and a button to wear it */
function relRow(k,met){const r=REL[k],d=E_r('div','rel');if(!met)return d;const has=owned(k);d.append(E_r('b','brush',has?r[1]:'？'));if(!has){d.append(E_r('span','','赢它一次，得它的信物'));d.classList.add('no');return d}d.append(E_r('span','',`信物「${r[0]}」：${r[2]}`));const b=E_r('button','brush'),set=()=>{const on=worn()===k;b.textContent=on?'摘下':'佩上';b.setAttribute('aria-pressed',on)};b.dataset.r=k;b.onclick=()=>{save.rl=worn()===k?'':k;keep();SND.wake();SND.play('chime',.8,save.rl?1:.7);document.querySelectorAll('.rel button').forEach(q=>q.set())};b.set=set;set();d.append(b);return d}
const E_r=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
