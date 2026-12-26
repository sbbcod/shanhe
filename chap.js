'use strict';
/* ---- 一句一段: the old book gives each beast two or three sentences, and each sentence is a way of fighting.
   FT.name.ph = [[1,'first sentence'],[share of blood left,'the next'],…]. e.cn is the sentence it is on ---- */
/* blood never runs past the line. the blow that would cross it only opens the next sentence */
function chHold(e,d){const q=e.B.ph,n=(e.cn||0)+1;if(!q||n>=q.length||e.hs_||e.ill)return;const lim=e.mx*lineAt(e.B,n);if(e.hp<=lim){e.hp=lim;e.due=n}}
const turning=e=>!!(e.act&&e.act.k==='turn');
/* called at the top of a brain. true while the page is being turned: it roars, he is pushed off, nothing can hurt it.
   on(n) runs once, at the roar */
function chTurn(e,h,on,o={}){let a=e.act;if(e.due&&!e.exq&&!(a&&a.k==='turn')&&(e.gr||e.B.fly||o.air)){e.broken=0;e.po=0;e.exd=0;e.st='idle';e.frz=0;e.kx=0;a=e.act={k:'turn',t:0,tell:o.tell||.62,go:0,red:0,n:e.due,l:o.l||1.25};e.due=0;for(const s of shots)if(s.src===e)s.t=99;SND.play('charge',.5,.8,pan(e.x));if(e.F&&e.tr&&e.tr.end)e.tr.end();if(e.F)e.F.gl=0}
 if(!a||a.k!=='turn')return false;a.t+=h;if(!a.go&&a.t>a.tell){a.go=1;e.cn=a.n;e.enr=e.cn>0?1:0;const x=e.x,y=e.y-e.cy;pageSay(e.B.ph[a.n][1]);SND.play('roar',1,o.p||1.1,pan(x),.6);SND.play('gong',.7,.7,0,.4);FX.ring(x,y,440,32,.65);FX.ring(x,y,280,22,.45);PST.zx=x;PST.zy=y;PST.zoom=calm?0:.8;shove(0,-.5,2);slowmo(.35,.28);bloom(x,y,620,1.2);if(!P.dead&&P.act?.n!=='EX'){const d=sgn(P.x-x)||1,w=cl(1-(abs(P.x-x)-120)/420);if(w>0){P.kx=0;P.vx=d*620*w;P.inv=max(P.inv,.5);if(P.gr){P.vy=-190*w;P.gr=false;P.jumped=1}}}if(on)on(a.n)}
 if(a.t>a.tell+a.l){e.act=null;e.cd=max(e.cd,.35);return false}return true}
/* ---- the sentence itself, written across the sky behind everyone, one stroke of the hand per word ---- */
let skyW=null;const pageSay=s=>{skyW={s,t:0,l:3.6}};
function pageStep(h){if(skyW&&(skyW.t+=h)>skyW.l)skyW=null}
function pageDraw(w,h,k,ox,oy){if(!skyW)return;GL.setView(1,0,0);const q=skyW,n=q.s.length,z=min(h*.20,w*.80/n),gap=z*1.06,x0=w/2-(n-1)*gap/2,y=h*(W>H?.27:.24),out=min(1,(q.l-q.t)*1.6);for(let i=0;i<n;i++){const u=q.t-i*.085;if(u<=0)continue;const s=q.s[i],b=u<.10?lp(1.7,1,u/.10):1,a=min(1,u*9)*out,k_=z/96*b;GL.putr(FXS['spl'+((i*3+n)&3)],x0+i*gap,y+z*.02,i*2.1,z/150,z/170,a*.20,C_INK);GL.putr(text(s,96,i===0?1:0),x0+i*gap,y+(i%2?1:-1)*z*.04,(i%3-1)*.035,k_,k_,a*.92)}GL.setView(k,ox,oy)}
/* where the lines are cut on its bar of blood */
const cutsOf=k=>FT[k].ph&&k!=='liu'?FT[k].ph.slice(1).map((q,i)=>lineAt(FT[k],i+1)):k==='kun'?[.75,.5,.25]:[.5];
/* ---- three wait at each altar, one is met. whoever has not been seen comes first. the number of the map settles it, and it is written down, so the same map keeps the same one ---- */
const ALT=[[],[],[]],altOf=k=>ALT.findIndex(a=>a.includes(k));
const altPick=b=>{if(run&&run.demo)return ALT[b][0];if(run&&run.ap&&ALT[b].includes(run.ap))return run.ap;if(!run)return ALT[b][0];if(run.al&&run.al[0]===run.sd&&ALT[b].includes(run.al[1]))return run.al[1];const u=ALT[b].filter(k=>!save.seen['b_'+k]),q=u.length?u:ALT[b],k=q[Math.floor(h1(run.sd%9973,b)*q.length)%q.length];run.al=[run.sd,k];return k};
/* ---- 怒: below the line every great one is a worse one. one table, and all of them read it.
   B.nu={k:the move it has only now, on:what else happens at the roar, t:how the page turns, pose:how it stands meanwhile}. a beast without nu turns its own pages ---- */
/* a fight with one of the fourteen is long: it has the blood for one or two minutes, and each of its blows takes less by itself. lo: what a blow is worth in the first half, hi: in the second, one and a half times that */
const NU={lo:[.72,.72,.74],hi:[1.08,1.06,1.05],dmg:[1.25,1.20,1.15],tp:1.10,cd:.60,end:.80,chain:.60,po:1.25,take:1.10};
const great=e=>!!(e&&e.B&&(e.B.boss||e.B.mini)),
 /* where the page turns: at half. the blacker the ink, the sooner */
 nuLine=()=>[.5,.5,.6,.6,.7][run&&run.df||0],lineAt=(B,n)=>B.nu&&n===1?nuLine():B.ph[n][0],
 nuOn=e=>!!(e&&(e.nuS||e.enr&&great(e)&&!e.ill&&e.hp<=e.mx*(e.B.nu?nuLine():.5)+1&&(e.nuS=1)));
/* what one of its blows is worth now. no single blow may take more than a third of him, a red one two fifths; and never the whole of him at once */
const nuHit=(d,src,red)=>{const e=src||(lock&&boss)||null;if(!great(e))return d*df().dmg;const on=nuOn(e);return e.B.boss?min(min(d*(on?NU.hi:NU.lo)[L.b],(red?34:28)*(on?1:.85))*df().dmg,maxHp()*.8):min(min(d*(on?NU.dmg[L.b]:1),red?40:33)*df().dmg,maxHp()*.9)};
/* how fast it gets its breath back. at the very end it is failing */
const nuCd=e=>!nuOn(e)?1:1/(e.hp<e.mx*.15?NU.end:NU.cd);
/* the page turns by itself for all who have nu. the body goes on living meanwhile, but it may neither step nor choose */
function nuTurn(e,h){const B=e.B,N=B.nu;if(!N||e.ill)return false;const was=turning(e);if(!chTurn(e,h,n=>{e.nuF=e.nuN=1;e.nuK=0;nuBar(e,n);if(N.on)N.on(e,n)},N.t||{})){if(was)e.cd=.15;return false}
 const a=e.act,t=a.t,g=a.go,x=e.x,y=e.y;e.vx=0;if(N.pose){N.pose(e,h,a);return true}
 if(B.hum){const F=e.F,TT=F.T,k=a.go?ss(0,.16,t-a.tell)*(1-ss(a.l-.35,a.l,t-a.tell)):-ss(0,a.tell*.8,t)*.8;walk(e,h,28,{edge:1});TT.set(e.home);TT[PX.y]+=k>0?3*k:9*k;TT[PX.cP]+=k>0?-30*k:-22*k;TT[PX.nP]+=k>0?-34*k:-20*k;TT[PX.hP]+=k>0?-6*k:-10*k;TT[PX.lx]-=10*max(0,k);TT[PX.ly]+=16*max(0,k);if(k>0)TT[PX.x]+=sin(T*64)*.8*k;F.gl=max(0,k);if(e.k==='xing'||e.k==='general')giant(e,h);F.update(h,e.x,e.y,e.f,TT);return true}
 e.cd=9;const st_=e.st;if(B.free)e.t=.1;BEAST[e.k](e,h);e.act=a;a.t=t;a.go=g;e.st=st_;if(!B.free){e.x=x;e.vx=0;if(B.fly){e.y=y;e.vy=0}if(e.maw!==undefined)e.maw=lp(e.maw,a.go?1.25:.3,min(1,h*14));if(e.hd!==undefined)e.hd=lp(e.hd,a.go?1:-.5,min(1,h*14))}return true}
/* the bar says it too */
function nuBar(e,n){if(e!==boss)return;const q=e.B.ph&&e.B.ph[n];if(q)$('bq').textContent=q[1];$('bb').classList.add('nu');SND.rush(1.06)}
const NREST=/^(dizzy|halt|knees|beach|gag|up|sulk|fall|daze|stuck)$/,nuMouth=e=>e.F?[e.F.J.head[0]+e.f*12*e.sc,e.F.J.head[1]+4]:e.k==='dragon'?[e.x+cos(e.a)*90,e.y+sin(e.a)*90]:[e.x+e.f*(e.B.r||40)*1.15,e.y-e.cy*.95];
/* called after its brain has run: a0 is what it was doing before */
function nuStep(e,a0,h){const a=e.act,on=nuOn(e);
 // a new wind-up: never shorter than an eye can follow, and the first time a new thing is shown it is shown slowly
 if(a&&a!==a0&&!a.go&&a.tell>0&&a.k!=='turn'&&!a.nf){const tp=on?NU.tp:1,ch=a0&&a0.k!=='turn';if(e.nuF&&(!e.B.nu||!e.B.nu.k||a.k===e.B.nu.k||a.n===e.B.nu.k)){e.nuF=0;a.tell*=1.35}a.tell=max(a.tell,(ch?.30:a.red||a.c&&a.c.red?.58:.40)*tp)}
 if(!on)return;
 if(a0&&!a&&a0.k!=='turn'&&e.B.nu&&!(e.broken>0)&&!/hurt|stun/.test(e.st)){
  // four or five in a row, one on the heels of the other; then it has to breathe, and that is his turn
  e.nuK=(e.nuK||0)+1;if(NREST.test(a0.k||''))e.nuK=0;else if(e.nuK>=(e.nuL||(e.nuL=4+(Math.random()*2|0)+((run.df||0)>1?1:0)))){e.nuK=0;e.nuL=0;const l=rnd(1.15,1.45)*max(.8,1-.05*(run.df||0));e.cd=max(e.cd,l*nuCd(e));e.pant=l;const p=nuMouth(e);FX.say(p[0],p[1]-54,'喘',0,1.1)}else if(Math.random()<(e.hp<e.mx*.15?.35:NU.chain))e.cd=min(e.cd,.16*nuCd(e))}
 if(e.act)e.pant=0;if(e.pant>0){e.pant-=h;if((e.pt_=(e.pt_||0)-h)<0){e.pt_=.30;const p=nuMouth(e);SND.play('growl',.22,.55,pan(e.x));for(let i=0;i<3;i++)FX.add({s:'puff'+(rnd(0,3)|0),x:p[0],y:p[1],vx:e.f*rnd(50,130),vy:-rnd(10,50),dr:2.4,k0:.10,k1:rnd(.34,.56),l:rnd(.5,.8),a:.55,c:HX('#f2ecdc'),z:2})}}
 // ink comes off it like smoke
 if(!e.hid&&!(e.dis>.4)&&Math.random()<h*(calm?6:15)){const q=e.parts?e.parts():null;if(q&&q.length){const p=any(q),r=p[2]||30;FX.add({s:'puff'+(rnd(0,3)|0),x:p[0]+rnd(-r,r)*.8,y:p[1]-r*.5,vx:rnd(-24,24)-(e.vx||0)*.05,vy:-rnd(50,130),dr:.8,k0:.12,k1:rnd(.36,.8),l:rnd(.5,.95),a:.42,c:C_INK,z:0});if(Math.random()<.4)FX.add({s:'dot',x:p[0]+rnd(-r,r),y:p[1]-r*.4,vx:rnd(-30,30),vy:-rnd(70,190),k0:rnd(.10,.20),k1:.02,l:rnd(.4,.8),c:HX('#ff5a2a'),ad:0x90000000,z:1})}}}
/* which move next: the new one first after the line, then about one time in three, never twice running */
const nuPick=(e,k)=>{const N=e.B.nu,w=N&&N.k;if(!w||!e.enr||e.ill)return k;if(e.nuN){e.nuN=0;e.nuC=0;return w}e.nuC=(e.nuC||0)+1;if(e.last!==w&&e.nuC>2&&Math.random()<.45){e.nuC=0;return w}return k};
/* the two sentences of each, the move that belongs to the second (it stands in the beast's own file), and what else happens at the roar */
/* what undoes the one new move of its second half: said in the bestiary, and to whoever it has laid low twice */
const LATE={
 hu:'它俯冲三下：头两下都能弹，弹中它就摔下来。第三下是红的，躲开它，爪子就陷在地里。',
 bi:'三堆火里有一堆是画的，踩进去没事。第三下落地它站不稳，碰一下就倒，火也全灭。',
 kui:'雷劈你上一拍站的地方，别停。它抬脚时打它的腿，下一道雷就劈它自己。第四下跳起来。',
 tao:'吸气时往外跑，回头把地上的骷髅打进它嘴里，它就噎住。',
 qiu:'橙圈是它落地的地方，站住弹它，它会撞散自己留下的蝗虫。',
 sheng:'它头顶写的是你刚用过的招，再用会被接住。换一样没用过的，它就愣住。',
 fox:'九条尾巴依次点火，地上也照这个次序烧。烧过的那格最安全，打她两下余火就灭。',
 general:'弹回哪件兵器，他就丢掉哪件。斧头贴着地来，跳得过。红锤只能躲，砸进土里他拔不动。',
 xing:'他弯腰捡盾时先砍两刀。盾上弹出三道裂就碎。最后那一斧劈进地里，他拔不出来。',
 dragon:'寒浪贴地来，跳过去，记住哪里结了冰。呼火以前站到冰上，烧完它的头就垂下来。',
 liu:'眼睛亮一颗，你就挪一步，它咬的是你刚才站的地方。最后一颗头会陷在泥里。',
 jiang:'敲四声，踩三脚，空一拍，再落下来那脚是红的，躲开。前三脚连弹两脚，它就乱了。',
 taow:'刨地喷气就是要冲，同一下来三遍，一遍比一遍快。最后一遍弹住，它自己翻过去。',
 kun:'翼一盖住天，就跑进光里；光一红马上出来，它自己扎下来，趴在水上喘的时候打。',
 kua:'红的太阳砍不动，要跳；落地站在两个脚印中间。他踩完三步自己跌倒，趁他趴着打。'};
const PAGES={
 hu:['状如虎，有翼','食人从首始','',{t:{p:1},on(e){for(const d of[-1,1]){const X=cl(e.x+d*260,lock?lock[0]+60:e.x-260,lock?lock[1]-60:e.x+260),w=new Foe('wolf',X,colY(X)??e.y);w.st='spawn';w.dis=1;w.aw=1;w.sum=1;foes.push(w);L.total++;run.total++}}}],
 fox:['状如狐而九尾','其音如婴儿，能食人','',{t:{p:1.7},on(e){e.ch=1}}],
 jiang:['浑敦无面目','是识歌舞','',{t:{p:1.15}}],
 bi:['赤文青质，一足','见则其邑有讹火','',{t:{p:1.6}}],
 general:['铜头铁额','四目六手','',{t:{p:.7}}],
 xing:['帝断其首','操干戚以舞','',{t:{p:.8}}],
 taow:['一名傲狠','一名难训','',{t:{p:.85}}],
 kui:['一足，出入水','其声如雷','',{t:{p:.8}}],
 dragon:['视为昼，瞑为夜','吹为冬，呼为夏','',{free:1,t:{p:.9,air:1},on(e){e.gs=e.sn=e.two=e.n=0;e.eye=1}}],
 liu:['九首，食于九山','所抵厥为泽溪','',{t:{p:.75,air:1},pose:(e,h)=>BEAST.liu(e,h),on(){shove(0,-1,3)}}],
 tao:['有首无身','食人未咽，害及其身','',{t:{p:1}}]};
function pagesBind(){for(const k in PAGES){const[a,b,mv_,o]=PAGES[k],B=FT[k];B.ph=[[1,a],[.5,b]];B.nu={k:mv_||B.nw||'',...o};if(o.free)B.free=1}}
