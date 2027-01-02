'use strict';
/* ---- shared state, footing, camera, and the clock that bends when a blow lands ---- */
const $=i=>document.getElementById(i);let calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W=1,H=1,D=1,Z=1,Z0=1,zm=1,st='menu',L=null,P=null,run=null,T=0,RT_=0,foes=[],shots=[],orbs=[],debris=[],lock=null,boss=null,near=null,slow=1,slowT=0,slowV=1,bossDead=0,cine=null,combo=0,comboT=0,comboK=0,best=0,pen=null,word=null,hintT=0;
let touch=matchMedia('(pointer:coarse)').matches;
const I={l:0,r:0,d:0,u:0,jmp:0,atk:0,hold:0,roll:0,act:0,drk:0,dh:0,ut:9,grd:0,gp:0,sp:0,sw:0,rg:0,jh:0};
const PST={impact:0,flash:0,zoom:0,zx:0,zy:0,hurt:0,ink:0};
/* time: the slowest request wins and lets go by itself */
const slowmo=(v,s)=>{if(s>slowT||v<slowV){slowV=v;slowT=max(slowT,s)}};
/* ---- ground ---- */
FX.ground=(x,y0,y1)=>{const f=colY(x,y0);if(f!==null&&f>-9e4&&y1>=f&&y0<=f+16)return f;for(const l of L.led)if(!l.off&&x>l.x0&&x<l.x1&&y0<=l.y+4&&y1>=l.y)return l.y;return null};
/* how much room a body needs over its feet */
const tall=b=>b===P||!b.B?TALL:(b.B.hum?84:b.B.boss?10:min(84,b.r*2.4))*(b.sc||1);
/* a bridge laid level with the ground he walks on */
const bridge_=(b,x)=>L.led.some(q=>!q.off&&!q.cr&&!q.mv&&q.v!=='blink'&&x>q.x0-8&&x<q.x1+8&&abs(q.y-b.y)<18);
/* footwork shared by everything that walks: steps, walls, ceilings, edges, ledges, falls */
function walk(b,dt,hw,o={}){let nx=b.x+(b.vx+(b.kx||0))*dt;b.wall=0;b.bump=0;const v=b.vx+(b.kx||0),s=sgn(v),H_=tall(b),gx=colY(nx+s*hw,b.y);if(gx!==null&&gx<b.y-13){if(b.gr&&b.y-gx<=40&&gx>-9e4&&ceil_(nx+s*hw,gx)<gx-H_){b.y=gx}else{b.hitw=abs(v);nx=b.x;b.wall=s;b.kx=0}}else if(v&&ceil_(nx+s*hw,b.y)>b.y-H_&&ceil_(b.x,b.y)<=b.y-H_+2){b.hitw=abs(v);nx=b.x;b.wall=s;b.kx=0;b.low=1}const dn=o.edge&&b.aw&&P&&P.y>b.y+26&&P.y<b.y+300;if(o.edge&&b.gr&&!b.on){const e=colY(nx+s*(hw+6),b.y);if((e===null||e>b.y+(dn?280:60))?!bridge_(b,nx+s*(hw+6)):footHot(nx+s*(hw+6),e)){nx=b.x;b.wall=s;b.cliff=1}else b.cliff=0}if(b.on&&o.edge&&!dn){if(nx+s*hw>b.on.x1||nx+s*hw<b.on.x0){const g=colY(nx+s*hw,b.y);if(g===null||g>b.y+40||g<b.y-13){nx=b.x;b.wall=s}}}
 b.x=nx;b.vy=min(o.vm||1150,b.vy+(o.g??1900)*dt);let ny=b.y+b.vy*dt;if(b.vy<0){const t=ceil_(b.x,b.y);if(ny-H_<t){ny=min(b.y,t+H_);b.bump=-b.vy;b.vy=0}}const f=lock&&b.B?colY_(b.x,b.y):colY(b.x,b.y);let land=null,on=null;if(b.vy>=0){if(f!==null&&ny>=f-1&&b.y<=f+34)land=f;if(!(b.drop>0||b.B&&b.B.boss))for(const q of L.led)if(!q.off&&b.x>q.x0-6&&b.x<q.x1+6&&b.y<=q.y+(b.gr?14:5)&&ny>=q.y-.5&&!(q.hole&&b.on&&b.on.up&&b.on.y>=q.y-.01)&&(land===null||q.y<land)){land=q.y;on=q}}
 const was=b.gr;if(land!==null){b.land=!was?b.vy:0;b.y=land;b.vy=0;b.gr=true;b.on=on}else{b.y=ny;b.gr=false;b.on=null;b.land=0;if(was&&f!==null&&f-b.y<16&&f>=b.y&&!b.jumped){b.y=f;b.gr=true;b.vy=0}}b.jumped=0;if(b.kx)b.kx*=Math.exp(-(b.gr?(o.fr||7):1.4)*dt);if(abs(b.kx||0)<8)b.kx=0}
/* a step too high to walk up is jumped */
function hopUp(e,sp=190){if(!e.wall||!e.gr||e.cliff||e.act)return false;const t=colY(e.x+e.wall*30,e.y);if(t===null||t<-9e4)return false;const d=e.y-t;if(d<13||d>210||ceil_(e.x+e.wall*30,t)>t-tall(e)||ceil_(e.x,e.y)>t-tall(e)-24)return false;e.vy=-Math.sqrt(3800*(d+30));e.gr=false;e.jumped=1;e.on=null;e.hop=.62;e.hv=e.wall*sp;FX.dust(e.x,e.y,-e.wall,3,.8);return true}
/* ---- camera: a heavy lens on springs. blows shove it, they do not just rattle it ---- */
const cam={x:0,y:0,vx:0,vy:0,kx:0,ky:0,ux:0,uy:0,tr:0,zp:0,zv:0,ly:0,sx:0,sy:0};
function shove(dx,dy,lv){if(calm)return;const m=[70,170,360,620][lv];cam.ux+=dx*m;cam.uy+=dy*m;cam.tr=min(1,cam.tr+[.10,.22,.44,.72][lv]);cam.zv+=[0,.10,.34,.7][lv]}
const smooth=(c,t,k,v,dt,s)=>{const w=2/s,x=w*dt,e=1/(1+x+.48*x*x+.235*x*x*x),d=c-t,q=(cam[v]+w*d)*dt;cam[v]=(cam[v]-w*q)*e;return t+(d+q)*e};
function view(dt){const zt=(st==='menu'&&run&&run.show?.74:boss&&lock?({dragon:.76,liu:.80,kun:.74,kua:.78}[boss.k]||boss.B.zm||.86):lock?.93:1)*(cine&&!calm?{dragon:1.02,liu:1,kun:1.04}[cine.k]||1.2:1);zm+=(zt-zm)*min(1,dt*(cine?2.6:1.8));cam.zv+=(-cam.zp*320-cam.zv*22)*dt;cam.zp+=cam.zv*dt;cam.ex=lp(cam.ex||0,P&&P.act&&P.act.A.exec&&!calm?.17:0,min(1,dt*7));Z=Z0*zm*(1+cl(cam.zp,-.03,.09)+cam.ex);const vw=W/Z,vh=H/Z,wide=W>H;
 if(P){const lead=st==='menu'?(W>H*1.4?vw*.29:0):P.f*74+cl(P.vx*.17,-80,80);let tx=P.x+lead;const onv=P.act&&P.act.n==='VINE';
  // thrown up a whole floor, or carried up by a wind: the lens goes with him instead of finding him again at the top
  {P.up_=max(0,(P.up_||0)-dt);const u=P.gr||cine||boss&&lock?0:P.up_>0&&P.vy<-250?1:cl((-P.vy-800)/400,0,1),c=cam.up||0;cam.up=u>c?lp(c,u,min(1,dt*18)):max(u,c-dt*1.8);const v=P.gr||cine||boss&&lock?0:cl((P.vy-760)/340,0,1);cam.dn=v>(cam.dn||0)?v:max(v,(cam.dn||0)-dt*2.4)}const up=cam.up,dn=cam.dn;
  if(P.gr||onv||P.y>cam.ly+10||P.y<cam.ly-150*(1-up)){const pit=!P.gr&&st==='play'&&colY(P.x)===null,y=pit?min(P.y,max(cam.ly,pitY(P.x,P.y)-330)):P.y;cam.ly+=((P.gr||onv?y:y>cam.ly?y:pit&&P.y>cam.ly?cam.ly:y+150*(1-up))-cam.ly)*min(1,dt*(P.gr?9:P.vy>500?13+14*dn:7+15*up))}
  // a long fall shows what is under it; standing still with the stick held down or up looks that way
  {const pk=P.act||cine||lock||st!=='play'?0:!P.gr&&P.vy>420?min(150+80*dn,(P.vy-420)*.30):P.gr&&!I.l&&!I.r&&abs(P.vx)<20?(I.d?1:I.u?-1:0):0;cam.pt=abs(pk)===1?(cam.pt||0)+dt:0;const w=abs(pk)===1?(cam.pt>.42?pk*170:0):pk;cam.pk=(cam.pk||0)+(w-(cam.pk||0))*min(1,dt*(w?5:3.4))}let ty=cam.ly-(wide?vh*(L.st?.26:.17):vh*.02)-16-60*up;if(boss&&lock&&!boss.dead){tx=lp(tx,cine&&boss.k==='dragon'?(lock[0]+lock[1])/2+90:cl(boss.x,lock[0],lock[1]),cine?.94:.26);if(cine)ty=boss.B.fly?ty-60:lp(ty+vh*.03,min(ty+40,boss.y-150),.45);else if(boss.k==='dragon')ty-=46;else if(boss.k==='kun')ty-=boss.frm?64:6}else{let n=0,s=0;for(const e of foes)if(!e.dead&&e.aw&&abs(e.x-P.x)<430&&abs(e.y-P.y)<260){s+=e.x;n++}if(n)tx=lp(tx,s/n,.16)}
  if(lock){const h=vw/2;tx=lock[1]-lock[0]>vw?cl(tx,lock[0]+h-70,lock[1]-h+70):(lock[0]+lock[1])/2}else tx=cl(tx,vw/2,max(vw/2,L.len-vw/2));if(!(boss&&lock))ty=cl(ty+(cam.pk||0),L.y0+vh/2,max(L.y0+vh/2,L.y1-vh/2));cam.x=smooth(cam.x,tx,0,'vx',dt,cine||cam.sl>0?.34:.17);cam.y=smooth(cam.y,ty,0,'vy',dt,cine?.24:.20-.11*max(up,dn));if(cam.sl>0)cam.sl-=dt}
 cam.ux+=(-cam.kx*620-cam.ux*30)*dt;cam.uy+=(-cam.ky*620-cam.uy*30)*dt;cam.kx+=cam.ux*dt;cam.ky+=cam.uy*dt;cam.tr=max(0,cam.tr-dt*2.3);const a=calm?0:cam.tr*cam.tr*13*max(.7,Z),t=RT_*37;cam.sx=-cam.kx*Z+a*(sin(t)+sin(t*1.7+1)*.6);cam.sy=-cam.ky*Z+a*(sin(t*1.3+2)+sin(t*2.1)*.6);if(sht)sheetView(dt)}
const toW=(x,y)=>({x:(x-W/2)/Z+cam.x,y:(y-H/2)/Z+cam.y}),pan=x=>cl((x-cam.x)/(W/Z*.6),-1,1);
/* ---- what may be held. dm evens them out, st is how fast they break a stance, cd is the wait on their signature ---- */
const WPN={
 lang:{n:'狼毫',z:'毫',d:'横、撇、旋、捺，四笔连成一字',dm:1.37,st:1,sp:'游龙',sd:'连踏三步，一路斩穿',cd:7},
 dou:{n:'斗笔',z:'斗',d:'笔笔千斤，出手时不会被打断',dm:.85,st:1.4,sp:'泼墨',sd:'兜头泼出一片浓墨，沾上的敌人变慢',cd:8},
 fei:{n:'飞白',z:'飞',d:'连斩笔笔带剑气，第三笔散开',dm:.5,st:.8,sp:'千层浪',sd:'连挥五道，一道比一道宽',cd:8},
 zhu:{n:'朱砂笔',z:'朱',d:'笔走带火，命中后继续灼烧',dm:.95,st:1,sp:'火龙',sd:'放出一条火龙，蜿蜒穿过敌阵',cd:9},
 pan:{n:'判官笔',z:'判',d:'双笔快刺，背击三倍。蓄力斩、大个子和飞敌不算',dm:1.12,st:.7,sp:'勾魂',sd:'朝身前找近敌，化墨绕背叉杀',cd:6},
 quan:{n:'镇纸',z:'镇',d:'绑在拳上的铜玉镇纸。拳、肘、膝、腿，近身最狠，最容易打崩架势',dm:1.16,st:1.25,blunt:1,sp:'百裂',sd:'连拳接一记崩拳，出手时不会被打断',cd:8},
 yin:{n:'大印',z:'印',d:'每一击在敌人身上盖一个印，收尾时一起炸开',dm:.73,st:1.45,blunt:1,sp:'天降',sd:'从天上砸下一方巨印，震晕周围',cd:10},
 shan:{n:'折扇',z:'扇',d:'收尾把扇子掷出去再飞回来。按住跳可以滑翔',dm:1.12,st:.85,sp:'御风',sd:'扇出一道旋风，把敌人卷到一处',cd:9},
 bian:{n:'游丝',z:'丝',d:'两丈长的软鞭，鞭梢抽中最疼',dm:1.38,st:.9,sp:'钩锁',sd:'把小的拽过来；拽不动的，就把自己拽过去',cd:5},
 juan:{n:'无字书',z:'书',d:'隔空写字伤人，近身很弱',dm:.53,st:.7,sp:'字阵',sd:'八个字绕身飞转，挡箭也伤敌',cd:11},
 /* three that ask something of him first and pay for it afterwards. everything about them is in bing2.js */
 mo:{n:'墨锭',z:'锭',d:'按住攻击研墨，磨满一次，六下必暴击',dm:1,st:1.35,blunt:1,sp:'墨潮',sd:'一砖砸下，墨浪往两边推开，过处全是湿的',cd:9},
 san:{n:'油纸伞',z:'伞',d:'挡下飞来的东西，八秒内近击必暴击',dm:1,st:.95,sp:'墨雨',sd:'伞飞到敌人头上，落一阵墨针，再回到手里',cd:9},
 suan:{n:'算盘',z:'算',d:'捡钱后三秒，近击和散珠必暴，清盘只算起手',dm:1,st:1.05,blunt:1,sp:'清盘',sd:'满盘算珠飞出一圈再飞回来，去一趟回一趟都打',cd:9},
 // Registered before the rack and the saved journey read WK. Motions and rules live in bing3.js.
 cai:{n:'裁刀',z:'裁',d:'贴身连裁，第二刀绕背，第三刀裁开敌人身上的墨',dm:1,st:.72,sp:'剪山',sd:'双刀交剪三次，最后一刀裁开墨',cd:7},
 dou2:{n:'墨斗',z:'线',d:'出线钉人或墙，再打收线。按前拉自己，站定拽小敌，过线弹墨',dm:1,st:1,blunt:1,sp:'天网',sd:'三道墨线交错封路，碰线就弹起',cd:9},
 chi:{n:'戒尺',z:'尺',d:'命中起拍，尺亮时再打，量加一格。满三格再踩准，重击破势',dm:.90,st:1.08,blunt:1,sp:'量天',sd:'一尺量到天上，量越多，落下的尺影越多',cd:8},
 gong:{n:'笔弓',z:'弓',d:'按住拉弓，松手射。轻点近踢远射。二十支箭，过一会儿自己飞回来',dm:1,st:.95,sp:'落日',sd:'一箭穿阵，收回射出的笔箭',cd:9},
 yanchui:{n:'砚锤',z:'砚',d:'连打或按住抡砚，越转越重。松手砸地，泼墨成池',dm:1,st:1.24,blunt:1,sp:'翻海',sd:'砚台扫过两圈，砸出一片墨海',cd:10}};
const WK=Object.keys(WPN),QN=['凡','良','珍','绝','神','逸'],QC=['#6a626e','#2f7a55','#2a6aa6','#a8741a','#17131c','#6a2f78'],QM=[1,1.14,1.30,1.50,1.50,1.30];
const SK={zhan:{n:'斩',c:25},shan:{n:'山',c:35},ri:{n:'日',c:50},lei:{n:'雷',c:80}};
/* A number on a slip always comes from the same row as its hit.
   [name, ordinary, 良..神, also at 绝, also at 神]. 逸 has its own bargain. */
const AFF={
 cui:['淬火','#% 点燃',[20,25,30,35],'暴击必燃','重击也必燃'],
 han:['寒锋','命中加 # 层霜',[.3,.45,.6,.75],'收尾多1层','旁人也沾霜'],
 bao:['淋墨','浸墨 # 秒',[1.8,2.6,3.4,4.5],'收尾溅墨','重击也溅'],
 xue:['嗜血','伤害的 #% 回血',[1.8,2.2,2.6,3],'击杀回3墨','再回2狂意'],
 po:['破甲','破势 +#%',[28,36,44,52],'破势回3墨','再写1笔'],
 chang:['长锋','攻击范围 +#%',[10,14,18,22],'105外写1笔','再浸墨1秒'],
 shou:['重收','收尾伤害 +#%',[32,39,46,53],'回3墨','再回3狂意'],
 leng:['凝神','特技冷却短 #%',[12,18,24,30],'弹反短0.5秒','击杀也算'],
 bei:['阴刃','背击伤害 +#%，大个子和飞的不算',[37,45,53,61],'多写1笔','再加半层霜'],
 lin:['临危','血少于40%时伤害 +#%',[25,32,39,46],'击中回1狂意','少受15%伤'],
 xian:['先手','打满血伤害 +#%',[40,47,54,61],'多写1笔','再变慢1秒'],
 zhen:['余震','近身重击震地伤 #',[10,14,18,22],'挑起','再震半伤'],
 wei:['余笔','收尾多写 # 笔',[.5,1,1.5,2],'旁人也写1笔','再传1人'],
 chuan:['穿行','滚过写 # 笔',[1,1.5,2,2.5],'变慢1秒','回2墨'],
 ding:['定身','写满定 # 秒，大敌变慢',[.55,.8,1.05,1.3],'回2墨','再回2狂意'],
 jq:['剑气','满血出剑气伤 #',[7,9,11,13],'变慢半秒','背后也出'],
 yue:['借力','空中近击再跳 # 次',[1,2,3,4],'首次能再闪','再起连招'],
 chu:['一气','处决退剩下冷却 #%',[60,75,90,100],'另件退一半','两件全好'],
 zhong:['沉稳','弹反后 # 秒不怕打断',[1.5,2,2.5,3],'架势清空','回2血'],
 fan:['反书','挨打反写 # 笔',[1,2,3,4],'变慢1秒','回4墨'],
 gou:['勾连','第三击拉近，多伤 #',[4,6,8,10],'浸墨2秒','再拉1人'],
 lao:['咬住','连打同敌 +#%，至10层',[2.5,3,3.5,4],'满层加1笔','回1狂意'],
 ji:['疾书','连打每击攻速+#%，5层共+@%',[2,3,4,5],'满层回1墨','回1狂意'],
 yan:['流火','命中烧 # 秒',[1,1.4,1.8,2.2],'传1人','火墙4次各伤3'],
 ci:['墨刺','挨打反刺范围#，伤@',[90,115,145,175],'钉小敌0.7秒','写1笔'],
 lei:['雷链','雷连2人，每人伤 #',[4,5,6,7],'再连1人','首人浸墨2秒'],
 bing:['裂冰','结半层霜，再击碎冰伤 #',[8,11,14,17],'周围半伤','带半层霜'],
 ying:['追影','每3击影刀伤 #',[10,14,18,22],'浸墨2秒','再追半伤'],
 die:['花翼','墨翅追击伤 #',[5,7,9,11],'分飞另1人','每只回2墨'],
 hua:['落英','击杀开花炸伤 #',[16,22,28,34],'浸墨2秒','回2血'],
 xi:['引潮','范围#，吸1个小敌',[140,170,200,230],'再吸1人','浸墨2秒'],
 hu:['护身','每 # 击挡下次直击一半',[5,4,3,2],'破时回5墨','震伤12'],
 yu:['飞羽','收尾射羽伤 #',[10,13,16,19],'多射1人','点燃1秒'],
 yueyin:['回月','滚过回斩伤 #',[9,12,15,18],'浸墨2秒','写1笔'],
 qiong:['两袖清风','不到20文，伤害 +40%'],hui:['挥金','收尾花2文，伤害翻倍'],she:['舍命','伤害 +80%，挨打也翻倍'],duan:['断酒','喝不了葫芦，伤害 +60%']
},AFY=['qiong','hui','she','duan'],AFK=Object.keys(AFF).filter(k=>!AFY.includes(k)),
 ciVal=(k,q)=>q===5?+AFY.includes(k):AFF[k]?.[2]?.[q-1]||0,
 ciSpikes=q=>8+4*q,ciGap={yan:1.65,die:.86,lei:.9,xi:1.3,yu:.28,wei:.18},
 ciText=(k,q)=>{const a=AFF[k],v=ciVal(k,q);if(!v)return'';
  const base=a[1].replace('#',v).replace('@',k==='ji'?v*5:ciSpikes(q));
  return base+(q===3||q===4&&k!=='chu'?'，'+a[3]:'')+(q===4?'，'+a[4]:'')+(ciGap[k]&&ciGap[k]>.3?'，隔'+ciGap[k]+'秒':'')},
 ciLines=w=>(w.af||[]).filter(k=>ciVal(k,w.q)),
 /* what a 神 of each kind does that no other of its kind can */
 SHEN={lang:'第四笔，影子替你再写一遍',dou:'泼墨，泼两回',fei:'头两笔和收尾各多一道剑气',zhu:'灼烧叠两层',pan:'勾魂杀了人，马上能再用',quan:'百裂第一下，多打掉一半架势',yin:'天降，一次落两方印',shan:'收尾掷出两把扇',bian:'整条鞭子都算鞭梢',juan:'一次写两个字',mo:'不用磨，永远是满的',san:'挡下的，全部打回去',suan:'钱越多，暴击越疼',
 cai:'裁开的墨溅给近处的敌人，各写两笔',dou2:'墨线能把飞来的箭弹回去',chi:'踩准一拍，多写两笔',gong:'箭拔出来时，再伤周围的敌人',yanchui:'砸出的墨池里，半秒后再落一砚'},shen=w=>{const c=cw();return c&&c.q===4&&(!w||c.w===w)};
const PERM=[['hp','生命上限 +12',14],['atk','笔伤 +5%',16],['flask','葫芦多装一口',40],['ink','起手多 20 点墨',18],['luck','运气更好',20],['pick','每次多一次重选',36],['coin','开局多带 20 文',15],['rage','开局带三成狂意',22]],PMAX={hp:6,atk:6,flask:2,ink:3,luck:4,pick:2,coin:3,rage:1};
/* five grades of ink: each beaten opens the next */
const DIFF=[{n:'淡墨',d:'初次提笔',hp:1.2,dmg:1.52,cd:.82,lim:0,el:0,fl:0},{n:'浓墨',d:'敌人更凶，精英多一条词缀',hp:1.45,dmg:1.85,cd:.76,lim:1,el:1,fl:0},{n:'焦墨',d:'敌人更密，葫芦少一口',hp:1.8,dmg:2.4,cd:.67,lim:1,el:1,fl:1},{n:'宿墨',d:'精英遍地，出手更快',hp:2.15,dmg:2.8,cd:.59,lim:2,el:2,fl:1},{n:'枯笔',d:'一笔都不能错',hp:2.45,dmg:3.4,cd:.52,lim:3,el:2,fl:2}];
let save={soul:0,p:{},best:0,win:0,tier:0,df:0,seen:{}};try{save={...save,...JSON.parse(localStorage.getItem('ybsh')||'{}')}}catch(e){}let toy_=0;const toy=v=>{toy_=v},keep=()=>{if(toy_)return;/* a trial from the workbench: tai.js */try{localStorage.setItem('ybsh',JSON.stringify(save))}catch(e){}},pm=k=>save.p[k]||0;
/* Keep intact sections of a damaged book. */
for(const k of ['seen','own','ye','ren','zi','kf','bk','die','tm'])if(save[k]!=null&&(typeof save[k]!=='object'||Array.isArray(save[k])))delete save[k];
save.seen=save.seen||{};if(!Array.isArray(save.lz))delete save.lz;
if(Array.isArray(save.log))save.log=save.log.filter(q=>q&&typeof q==='object'&&!Array.isArray(q));
if(!Number.isInteger(save.hr)||save.hr<0||save.hr>=2147483647)delete save.hr;if(![0,1,2].includes(save.btn))delete save.btn;
/* an older book is brought up to date: what no longer fits is paid back in ink */
{const N=v=>Number.isFinite(+v)?Math.max(0,+v|0):0,o=save.p&&typeof save.p==='object'?save.p:{},p={};save.soul=N(save.soul);for(const[k,,c]of PERM){const v=N(o[k]);p[k]=min(v,PMAX[k]);for(let i=PMAX[k];i<v;i++)save.soul+=c+i*Math.round(c*.7)}save.p=p;save.win=N(save.win);save.best=min(100,N(save.best));save.tier=min(4,N(save.tier));save.df=min(save.tier,N(save.df));if(!save.v){if(save.win&&!save.tier)save.tier=1;save.v=3}}
if(typeof save.calm==='boolean')calm=save.calm;
/* what the hand feels through a pad: [low motor, high motor, how long]. A light touch never cuts a heavy one short, and a pad lying on the table stays still */
const RMB={hit0:[.08,.42,50],hit1:[.35,.55,80],hit2:[.75,.65,130],hit3:[1,.9,210],kill:[.6,1,150],hurt:[.85,.45,220],guard:[.30,.25,70],parry:[.20,1,110],crack:[1,.7,300],fall:[1,.6,520]},RM={use:-1e9,end:0,w:0};
function rumble(k){const q=RMB[k],t=performance.now();if(!q||save.rmb===false||t-RM.use>8000||run&&run.demo&&run.at!=='qi')return;const w=q[0]+q[1];if(t<RM.end&&w<RM.w)return;try{for(const g of navigator.getGamepads?.()||[])if(g&&g.connected&&(padI<0||g.index===padI)&&g.vibrationActuator&&g.vibrationActuator.playEffect){RM.end=t+q[2];RM.w=w;const r=g.vibrationActuator.playEffect('dual-rumble',{startDelay:0,duration:q[2],strongMagnitude:q[0],weakMagnitude:q[1]});if(r&&r.catch)r.catch(()=>{});return}}catch(e){}}
const df=()=>DIFF[run&&run.df||0],cw=()=>run.ws[run.si],af=(k,w=cw())=>w&&w.q&&w.af.includes(k)&&!CIZ.muted?ciVal(k,w.q):0;
const bl=k=>run.b[k]||0,bv=k=>{const l=run.b[k];if(!l)return 0;const v=BN[k].v;return v?v[0]+v[1]*(l-1):1};
const maxHp=()=>100+12*pm('hp')+bv('w1'),maxInk=()=>100+bv('m7')+30*bl('w3'),maxPg=()=>100*(1+.01*bv('j3')+(rl('general')?.5:0));
/* everything that makes a blow heavier, in one place */
const power=(base=0)=>(run.dojo?run.dojo.k:1)*honed()*(base||WPN[run.w].dm*QM[cw().q])*(1+.05*pm('atk'))*(1+min(.2,combo*.006)+.01*bv('k5')*min(8,combo/10|0)+(P.flow>0?.01*bv('k2'):0)+(P.sww>0?.01*bv('k4'):0)+(P.gr?0:.01*bv('k7')+(rl('hu')?.35:0))+(rl('xing')&&run.hp<maxHp()*.5?.35:0)+(P.wine>0?.3:0)+(P.rg>0?.18:0)+(base?0:(run.hp<maxHp()*.4?.01*af('lin'):0)+(af('qiong')&&run.coin<20?.4:0)+(af('she')?.8:0)+(af('duan')?.6:0)));
const aspd=()=>1+.01*bv('k1')+(P.rg>0?.25:0)+.01*af('ji')*(P.ciz?.fast||0);
const say=(s,d,big)=>word={s,d,t:0,big},tip=(s,d=3)=>{const e=$('tip');if(e.dataset.s!==s){e.dataset.s=s;e.replaceChildren(...clauses(s,/[^，。：]+[，。：]?/g))}e.classList.add('on');hintT=d},
 // small news goes under the hero's own things on the left, one line each, and never over the fight
 note=(s,d=3)=>{const h=$('nt'),p=document.createElement('p');for(const q of h.children)if(q.textContent===s)return;p.textContent=s;h.append(p);while(h.children.length>3)h.firstChild.remove();setTimeout(()=>p.classList.add('off'),d*1e3);setTimeout(()=>p.remove(),d*1e3+450)};
const bloom=(x,y,r,l=1.1)=>L.blooms.push({x,y,r,t:0,l});
/* a run of blows has its own names */
const RANK=[[6,'起势'],[14,'行云'],[26,'流水'],[42,'入神'],[66,'画圣']];
function addCombo(n=1){const a=RANK.filter(r=>combo>=r[0]).length;combo+=n;L.cbm=max(L.cbm||0,combo);comboT=2.6+(bl('k5')?1:0);comboK=1;best=max(best,combo);const b=RANK.filter(r=>combo>=r[0]).length;if(b>a){P.rank={s:RANK[b-1][1],t:0};SND.play('chime',.5,1+b*.12)}}
