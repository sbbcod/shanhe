'use strict';
/* ---- six schools of hand. each lesson changes one habit; two schools together make a third thing ---- */
const SCH={F:{n:'丹砂',c:'#c8371c',z:'丹',d:'火'},I:{n:'寒江',c:'#2f7fb5',z:'寒',d:'霜'},Z:{n:'惊雷',c:'#8a5bc4',z:'雷',d:'雷'},M:{n:'泼墨',c:'#1f6f66',z:'墨',d:'墨'},K:{n:'狂草',c:'#b07a1c',z:'狂',d:'快'},J:{n:'金石',c:'#6b5a4a',z:'金',d:'重'},W:{n:'文房',c:'#4a4452',z:'文',d:'补给'},X:{n:'合璧',c:'#a3241c',z:'璧',d:''}};
const SLOT={g:'连招',s:'收尾',r:'翻滚',p:'格挡',t:'特技',h:'画招',w:'换笔',k:'狂草',b:'常驻'};
/* the same, for somebody who has never opened a scroll: what each school is after, and when each kind of lesson counts */
const SCHD={F:'点着了就一直掉血，碰上墨当场炸开',I:'三层霜冻住，重击碎冰。神兽只会变慢',Z:'雷会跳到下一个身上，碰上墨跳得更远',M:'浸了墨行动慢，碰火会炸，挨雷更疼',K:'出手快，连击多，狂意涨得快',J:'挡得稳，打得崩，处决更狠',W:'补给，收下马上见效',X:'两家的路数合成一招，都学过才遇得到'},
 SLOTD={g:'平常连斩，每一下都算',s:'整套连招打到最后一下才算',r:'翻滚的时候',p:'格挡、弹反的时候',t:'放特技的时候',h:'画「斩山日雷」的时候',w:'换兵器的那一下',k:'狂草的时候',b:'不用按，一直有'},
 /* the button it lives on: on the glass, on the keyboard, on a pad */
 SLOTB={g:['斩','J','[X]'],s:['斩','J','[X]'],r:['闪','Shift','[B]'],p:['格','I','[LB]'],t:['技','U','[Y]'],h:['画','1','右摇杆'],w:['换','O','[RB]'],k:['狂','R','']},SLOTC={g:'b1',s:'b1',r:'b3',p:'b6',t:'b7',h:'b11',w:'b8',k:'b9'};
const ownOf=k=>Object.keys(run.b).filter(i=>BN[i]&&BN[i].s===k&&run.b[i]).length;
/* what is said about the one he is looking at */
function boonWords(o){const b=o.b,a=[`${SCH[b.s].n}：${SCHD[b.s]}。`];if(b.s==='X')return[...a,`${SCH[b.a].n}和${SCH[b.b].n}，你两家都有了。`];
 const n=ownOf(b.s),d=Object.values(BN).find(q=>q.s==='X'&&!run.b[q.id]&&(q.a===b.s&&ownOf(q.b)||q.b===b.s&&ownOf(q.a)));
 return[...a,d?`跟你的${SCH[d.a===b.s?d.b:d.a].n}凑够三卷，能遇上合璧「${d.n}」。`:`${SLOT[b.k]}：${SLOTD[b.k]}。${n>1?`这一家你有 ${n} 卷了。`:''}`]}
/* id: [school, slot, name, [first, per level], words]. off: no longer dealt, kept so that an old run still knows it */
const BN={};{const add=(id,s,k,n,v,d,o)=>BN[id]={id,s,k,n,v,d,...o};
add('f1','F','g','笔走龙火',[26,12],v=>`兵器命中 ${v}% 几率点燃，有些远招几率低`);
add('f2','F','s','焚收',[34,15],v=>`收尾打中燃烧的敌人会引爆，范围伤害 ${v}`);
add('f3','F','r','火步',[7,3.5],v=>`翻滚留下一道火痕，每跳伤害 ${v}，踩到就点燃`);
add('f4','F','p','反炙',[30,14],v=>`弹反时喷出一圈火，伤害 ${v} 并点燃`);
add('f5','F','h','朱批',[30,15],v=>`画出的招式必定点燃，伤害 +${v}%`);
add('f6','F','b','燎原',[26,12],v=>`燃烧的敌人死去时爆开，伤害 ${v}，火会传开`);
add('f7','F','b','余烬',[60,30],v=>`灼烧伤害 +${v}%，多烧 1 秒`,{off:1});
add('i1','I','g','霜毫',[.6,.2],v=>`兵器命中叠 ${v} 层霜，有些远招叠得少`);
add('i2','I','s','碎玉',[80,40],v=>`碎冰伤害 +${v}%，冰碴溅伤周围并挂霜`);
add('i3','I','r','凝步',[1.4,.4],v=>`翻滚起点开出冰花，半秒后炸开，叠 ${v} 层霜`);
add('i4','I','p','冰心',[1.4,.35],v=>`弹反冻住对手 ${v} 秒，神兽只会变慢`);
add('i5','I','t','寒潮',[1.6,.5],v=>`特技命中叠 ${v} 层霜，有些远招叠得少`);
add('i6','I','b','薄冰',[22,10],v=>`挂霜或冻住的敌人多受 ${v}% 伤害`);
add('i8','I','h','霜墨',[1,.4],v=>`引爆「正」字时溅出冰墨，周围的敌人叠 ${v} 层霜`);
add('i7','I','b','冬藏',[34,-5],v=>`生命低于三成时放出冰环冻住周围，${v} 秒一次`);
add('z1','Z','g','引雷笔',[18,9],v=>`打中五下落雷，伤害 ${v}，有些远招少算`);
add('z2','Z','s','雷落收锋',[20,9],v=>`收尾召来三道雷，每道伤害 ${v}`);
add('z3','Z','r','雷遁',[36,16],v=>`识破时雷击周围的敌人，伤害 ${v}`);
add('z4','Z','p','雷盾',[16,8],v=>`格挡和弹反放出连锁闪电，伤害 ${v}`);
add('z5','Z','w','电光',[22,10],v=>`换笔时放出连锁闪电，伤害 ${v}`);
add('z6','Z','b','导体',[2,1],v=>`闪电多传 ${v} 个目标，伤害 +30%`);
add('z7','Z','k','天罚',[24,10],v=>`狂草时每 0.6 秒自己落一道雷，伤害 ${v}`);
add('z8','Z','h','笔落惊雷',[18,8],v=>`每引爆一个「正」字，再落一道雷，伤害 ${v}`);
add('m1','M','g','饱墨',[12,6],v=>`连招使敌人浸墨，浸墨的敌人多受 ${v}% 伤害`);
add('m2','M','s','墨潭',[9,4.5],v=>`收尾在地上留一滩墨，踩到的变慢，每跳伤害 ${v}`);
add('m3','M','r','墨影',[45,20],v=>`翻滚留下墨影，跟着你出下一招，${v}% 伤害`);
add('m4','M','t','双影',[50,20],v=>`特技放完，墨影在原地再放一次余势，${v}% 伤害`);
add('m5','M','h','余墨',[30,12],v=>`画招有 ${v}% 几率不耗墨`);
add('m6','M','b','墨灵',[16,8],v=>`打中十二下放墨鹤追击，伤害 ${v}，有些远招少算`);
add('m7','M','b','宿墨',[40,20],v=>`墨上限 +${v}，回墨快一半`);
add('m8','M','b','墨透',[35,15],v=>`「正」字写得快 ${v}%`);
add('k1','K','g','连笔',[10,6],v=>`出手速度 +${v}%`);
add('k2','K','s','一气呵成',[28,12],v=>`打完整套连招，5 秒内伤害 +${v}%`);
add('k3','K','r','行云',[25,10],v=>`翻滚冷却短 ${v}%，可以连翻两次`);
add('k4','K','w','左右开弓',[35,15],v=>`换笔后 3 秒内伤害 +${v}%`);
add('k5','K','b','不绝',[5,2],v=>`每十连增伤${v}% 限8层，连击多留1秒`);
add('k6','K','k','颠张',[3,1.5],v=>`狂草多 ${v} 秒，狂意涨得更快`);
add('k7','K','b','飞鸿',[40,15],v=>`在空中伤害 +${v}%，空中可以多冲一次`);
add('k8','K','h','笔断意连',[10,5],v=>`引爆满字多退 ${v} 点墨，一招只算一次`);
add('j1','J','g','千钧',[45,20],v=>`破势速度 +${v}%`);
add('j2','J','s','震碑',[26,12],v=>`收尾震地，范围伤害 ${v}`);
add('j3','J','p','磐石',[60,25],v=>`格挡不再掉血，架势多 ${v}%，弹反时机更宽`);
add('j4','J','b','铁画',[12,6],v=>`受到的伤害 −${v}%`);
add('j5','J','b','断狱',[10,5],v=>`处决多回 ${v} 生命，处决伤害 +50%`);
add('j6','J','t','印鉴',[90,40],v=>`特技破势 +${v}%`);
add('j7','J','b','饮血',[2,1.5],v=>`每斩一妖回 ${v} 生命`);
add('j8','J','h','力透纸背',[30,15],v=>`引爆的伤害 +${v}%，更容易打崩架势`);
add('w1','W','b','浓茶',[20,15],v=>`生命上限 +${v}，并回复同样的量`);
add('w2','W','b','大葫芦',[1,1],v=>`葫芦容量+${v}口，新增的现在就补上`);
add('w3','W','b','好墨',[30,30],v=>`墨上限 +${v}，现在就补满`,{off:1});
add('w4','W','b','熟手',[18,8],v=>`特技冷却短 ${v}%`,{off:1});
add('w5','W','b','砚田',[35,20],v=>`墨魄多得 ${v}%`,{off:1});
const duo=(id,a,b,n,d)=>add(id,'X','b',n,null,()=>d,{a,b});
duo('xfm','F','M','墨火同源','爆燃炸得更远，还能留住浸墨');
duo('xfi','F','I','冰火','蒸腾的伤害变成三倍，并打断对手');
duo('xzm','Z','M','墨池惊雷','浸墨的敌人每秒自己引来一道雷');
duo('xij','I','J','玉碎','冻住的人形敌人可以直接处决');
duo('xkz','K','Z','疾电','出手时三成几率多电一下近敌');
duo('xkm','K','M','群影','墨影同时能留三个，每个跟你出两招');
duo('xfj','F','J','熔印','重击在地上烧出熔岩，持续 3 秒');
duo('xik','I','K','飞雪','收尾甩出一道霜气，穿过所有敌人');
duo('xzj','Z','J','天刑','处决时天雷劈中周围所有敌人');
duo('xfk','F','K','燃笔','狂草时兵器命中就点燃');
}
const fmtv=(b,l)=>{const v=b.v?b.v[0]+b.v[1]*(l-1):1;return Math.round(v*100)/100};
/* deal three. what you already follow comes up more often; pairs only when both hands know their part */
function dealBoons(n=3){const own=k=>Object.keys(run.b).filter(i=>BN[i]&&BN[i].s===k&&run.b[i]).length,used=new Set(),out=[],R=Math.random,lk=pm('luck')*.03+(L?L.b:0)*.07+(run.df||0)*.02;
 const duos=Object.values(BN).filter(b=>b.s==='X'&&!run.b[b.id]&&own(b.a)&&own(b.b)&&own(b.a)+own(b.b)>=3);
 for(let i=0;i<n;i++){let b=null;if(duos.length&&!out.some(o=>o.b.s==='X')&&R()<.34){b=any(duos)}else if(R()<.13){const q=Object.values(BN).filter(b=>b.s==='W'&&!b.off&&!used.has(b.id)&&(run.b[b.id]||0)<3);b=q.length?any(q):null}
  for(let t=0;t<30&&!b;t++){const ks=['F','I','Z','M','K','J'],w=ks.map(k=>1+min(3,own(k))*.85);let x=R()*w.reduce((a,c)=>a+c,0),j=0;while((x-=w[j])>0)j++;const c=Object.values(BN).filter(q=>q.s===ks[j]&&!q.off&&!used.has(q.id)&&(run.b[q.id]||0)<5);if(!c.length)continue;const q=any(c),same=Object.keys(run.b).some(o=>o!==q.id&&BN[o]&&BN[o].k===q.k&&q.k!=='b'&&run.b[o]);if(same&&R()<.35)continue;b=q}
  if(!b||used.has(b.id)){const rest=Object.values(BN).filter(q=>!q.off&&!used.has(q.id)&&(q.s==='X'?duos.includes(q)&&!out.some(o=>o.b.s==='X'):(run.b[q.id]||0)<(q.s==='W'?3:5)));if(!rest.length)break;b=any(rest)}used.add(b.id);const x=R()-lk,have=run.b[b.id]||0;out.push({b,lv:b.s==='X'?1:have?min(5,have+1):x<.07?3:x<.36?2:1,have})}return out}
function takeBoon(o){const b=o.b;run.b[b.id]=o.lv;run.path.push(b.id);if(b.id==='w1')run.hp=min(maxHp(),run.hp+fmtv(b,o.lv));if(b.id==='w2')run.flask+=max(1,o.lv-(o.have||0));if(b.id==='w3')run.ink=maxInk()}

