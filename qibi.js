'use strict';
/* ---- 起笔: what a new hand is shown before the first journey ----
   one long road, the character 一, and he writes the beginning of it himself. every lesson is a thing in the way: at first there is only the thing;
   two seconds later a few words beside it; at six it is shown how; and at twelve or so it gives way by itself, and is told again on the road.
   nothing here is saved, nothing here kills. what he is not using yet is not on the glass */
const QGAP=[400,824],QMEN=[2010,2560,5080],QWALL=[2130,2680,3960,4640],QLOG=3060,QKEYS=['stk','b1','b2','b3','b4','b5','b6','b11'];
let QI=null;
const qiOn=()=>!!QI&&!!run&&run.at==='qi';
/* nobody dies of a lesson */
const qiKeep=()=>{if(qiOn()&&run.hp<maxHp()*.3)run.hp=maxHp()*.3};
/* blue and green on silk, the oldest way there is of painting mountains */
SCN.yi={k:'yi',mul:1,n:'起笔',sub:'天地未开，先落一笔',b:0,foes:[],late:[],pal:[['#1f6f9c','#4fa08c','#d8b070'],['#2a8a7a','#7fb88c','#e0bc7c'],['#2a6f9a','#5aa59a','#cfa868'],['#2f8f78','#9abf86','#e2c088']],cap:['#2f7a5a',5],kn:[.95,.55,.92,.95],bk:['#a8bfae',.9],sky:['#bcd8d8','#ece3c8','#f8d8bc'],cun:'hemp',leaf:{s:['petal'],c:['#f6b8c0','#e88a98','#fff0ea'],vx:64,vy:26,n:20},grass:['#2a7a5a','#4f9f6a',INK,'#8abf74'],rk:['#2a8a8a','#5fa894','#a8c8a0','#e4dfbc'],haz:'stake',plat:'raft',up:'spring',sw:'log',wood:['#7a4a2c','#8f5a35','#5a3420']};
GATE.yi=['入画','#a83a30','#5a1814','#2f7a6a','#8abfa0'];ECZ.yi=ECZ.home;
CEL.yi=(X,Y,s)=>{const x=X+210*s,y=Y-118*s;GL.putr(FXS.glow,x,y,0,6*s,6*s,.62,HX('#ffd6b0'));GL.putr(FXS.disc,x,y,0,.98*s,.98*s,.95,HX('#e2563c'))};
LAY.yi={far:(c,j)=>paleM(c,j,['#2f7fa8','#5aa89c','#d8b482'],.66),
 mid(c){for(let i=0;i<5;i++){seed(i+900);const x=-740+i*352,y=rr(-190,-90),w=rr(360,520),h=rr(320,420);wr(x,w,X=>mound(c,X,y,w,h,i+94,1,{pale:.36,pg:['#1f7a9c','#5fae96','#d8b070']}))}
  for(let i=0;i<9;i++){seed(i+920);const x=-800+i*196,h=rr(170,270);wr(x,220,X=>i%3===1?pine(c,X,130,h,i+390):tree(c,X,130,h,i+390,{leaf:['#f6b8c0','#e88a98','#fff0ea'],n:22,lr:[3,7],sp:34}))}for(let i=0;i<7;i++)wr(-740+i*251,340,X=>mist(c,X,170,330,120,.95))},mb:300,
 near:nearOf(c=>tree(c,0,20,620,81,{leaf:['#222'],n:30,lr:[5,11],sp:52}),-420,-760,420,40,'rgba(20,26,24,.80)',[-430,-290]),out:LAY.home.out,ins:LAY.home.ins,hang:LAY.home.hang};
/* ================= the ground ================= */
function buildQi(){const L=blankLevel('qi',0,'yi',5760),G=x=>sit(L,x,0),R_=Math.random,N=[{x:0,y:0,X:110,Y:0,e:[0]},{x:1,y:0,X:5400,Y:0,e:[0]}];dig(L.co,0,L.len,SKY,und);
 // a rock standing by itself on empty paper, and nothing between it and the rest of the world
 dig(L.co,0,96,SKY,VOID);dig(L.co,...QGAP,SKY,VOID);dig(L.co,96,QGAP[0],x=>210+90*sin((x-96)/(QGAP[0]-96)*PI)+16*sin(x/23),VOID);
 fill(L.co,1250,1400,()=>-64,()=>60);fill(L.co,1400,1640,()=>-150,()=>60);fill(L.co,L.len-64,L.len,SKY,()=>0);
 L.y0=-760;L.start={x:250,y:G(250)};L.exit={x:5400,y:G(5400),to:'qi'};L.zi='一';L.nav={N,E:[{v:0,a:0,b:1}],PT:[]};navInit(L);
 for(const[a,b]of[[880,1240],[1660,1930],[2190,2480],[2740,2960],[3180,3560],[4010,4260],[4470,4600],[4700,4790],[4880,5030],[5170,5330]])plant(L,a,b,0,R_,{st:120,gap:210});
 for(const x of QMEN)L.foes.push({k:'cao',x,y:G(x)});for(const x of QWALL)L.bk.push({x0:x-24,x1:x+24,y0:-1400,y1:60,qi:1});
 L.gm.push({k:'pend',x:QLOG,y:-560,l:520,a:.5,T:2.7,p:0});L.items.push({x:4820,y:G(4820),k:'scroll'});return L}
/* ================= a man of straw =================
   he is hit and swings back, and what is written on him is one stroke for one cut, so that it can be counted. only the word, set off whole, is the end of him */
FT.cao={hp:9999,d:0,s:0,r:25,cy:58,wt:99,top:142,zk:2.3,own:1,init(e){e.sw=e.sv=0;e.n=e.fz=0;e.f=-1},parts:e=>[[e.x,e.y-30,22],[e.x,e.y-62,25],[e.x,e.y-96,19]],
 guard(e,o){const c=o.dir||1;e.sv+=c*(o.el?5.2:[2.4,3.1,4.2,5][o.lv]||2.4);e.fl=.75;e.hitT=T;chaff_(e.x,o.y??e.y-60,c,o.el?12:5);SND.play('wood',.35,rnd(1.1,1.4),pan(e.x));
  if(o.el){if(e.fz>=ZG)caoBurst(e,c);e.fz=0}else if(e.n&&!e.zn){e.fz=e.n;e.n=0}/* a drawn stroke has just taken the word off him */else if(P.act!==e.la||T-e.lt>.4){e.la=P.act;e.lt=T;if(e.n<ZG){e.n++;e.zp=T;SND.play('paper',.35,1+.09*e.n,pan(e.x));if(e.n===ZG){SND.play('stamp',.8,1.3,pan(e.x));FX.ring(e.x,e.y-174,130,10,.3)}}}
  return{dmg:max(1,Math.round(o.dmg))}}};
BEAST.cao=(e,h)=>{const m=min(h,.02);e.sv+=(-e.sw*240-e.sv*5.5)*m;e.sw+=e.sv*m;e.vx=0;e.kx=0;e.zn=e.n;e.zt=ZKEEP};
const chaff_=(x,y,d,n)=>{for(let i=0;i<n;i++)FX.add({s:'line',x:x+rnd(-14,14),y:y+rnd(-16,16),vx:d*rnd(40,380)+rnd(-90,90),vy:-rnd(60,380),g:900,dr:1.4,l:rnd(.45,1),k0:rnd(.10,.22),k1:.08,ky:rnd(2.4,4),r:rnd(0,6),vr:rnd(-14,14),c:HX(any(['#e0c182','#b98f4c','#8a6830'])),hold:.7,z:1})};
function caoBurst(e,d){if(e.dead)return;e.dead=1;chaff_(e.x,e.y-70,d,34);chaff_(e.x,e.y-70,-d,16);for(let i=0;i<5;i++)FX.add({s:'shard',x:e.x+rnd(-10,10),y:e.y-rnd(30,110),vx:rnd(-260,260)+d*160,vy:-rnd(160,460),g:1200,l:rnd(.6,1.1),k0:rnd(.22,.4),k1:.12,r:rnd(0,6),vr:rnd(-14,14),c:HX('#7a4a2c'),hold:.7,z:1});debris.push({...newDebris('hat',e.x,e.y-118,d,1,25),uv:UVS.xhat});SND.play('hh',.7,.9,pan(e.x));SND.play('wood',.9,.8,pan(e.x));bloom(e.x,e.y-60,900,1.5);
 if(!QI)return;const g=QI.g.find(g=>g.m===e);if(g)qiLight(g,e.x,e.y-70)}
BUILD.cao=e=>{const M=GL.M,U=UVS,a=e.sw,at=(x,y,z)=>{const g=a*(.25+.75*cl(y/120)),c=cos(g),s=sin(g);return[e.x+x*c+y*s,e.y-y*c+x*s,z]},up=(L_,n,uv,w=1)=>{L_.forEach(([y,r,d],i)=>{pt(i,at(0,y,0));RA[i]=r*w;RB[i]=(d||r*.86)*w});frames(L_.length,0,0,1);loft(L_.length,n,uv)},lie=(x0,x1,y,rs,n,uv)=>{const m=rs.length;rs.forEach((r,i)=>{pt(i,at(lp(x0,x1,i/(m-1)),y-abs(lp(x0,x1,i/(m-1)))*.06,0));RA[i]=RB[i]=r});frames(m,0,0,1);loft(m,n,uv)},s0=M.sub;
 M.sub=1;M.sp=.05;tone_([.50,.34,.20]);M.id=2;up([[-4,4.6],[30,4.4],[112,3.6]],8,U.flat);M.id=3;lie(-49,49,84,[3.2,3.4,3.2],7,U.flat);
 // two bundles tied at the waist, sleeves of straw, a cloth head
 tone_();M.id=4;up([[14,20],[20,19.4],[34,16.4],[47,12.6],[50,12]],16,U.xsuo);M.id=5;up([[46,21],[52,20.4],[66,19.6],[82,17],[92,11],[96,7]],16,U.xsuo);for(const g of[-1,1]){M.id=6+g;lie(g*44,g*9,84,[10.5,9.6,8,7],12,U.xsuo)}
 tone_([.74,.16,.11]);M.id=8;up([[46.6,14.4],[50.6,14.8],[53.4,14]],14,U.flat);tone_([.93,.85,.70]);M.id=9;up([[94,6],[97,11],[104,13.6],[112,13],[119,8.6],[122,2]],14,U.flat);tone_([.74,.16,.11]);M.id=10;up([[93,8],[96,9.4],[98.6,8.6]],12,U.flat);
 tone_([.94,.84,.68]);M.sp=.2;M.id=11;XHAT.forEach(([h,r],i)=>{pt(i,at(0,113+h*1.02,0));RA[i]=RB[i]=(r===.3?.3:r*25)});frames(8,0,0,1);loft(8,26,U.xhat);tone_();M.sub=s0;M.sp=.1};
/* ================= the lessons ================= */
/* a place on the glass, said in the measure of the world */
const qiOver=id=>{const r=$(id).getBoundingClientRect();return[(r.left+r.width*.75-W/2)/Z+cam.x,(r.top-12-H/2)/Z+cam.y]};
const qiW=(k,g,p)=>by(k,g,p),qiMan=i=>QI.men[i],qiFull=e=>!!e&&!e.dead&&e.n>=ZG,qiGone=e=>!e||e.dead;
const QB=[
 {k:'pen',near:()=>true,done:()=>QI.road>=1,at:()=>[612,-104],say:()=>[['划一横，开路'],...(touch&&!padUI?[]:[qiW(['按住左键拖过去，或按 ','#1'],0,['右摇杆往右拨'])])],solve:14,fix:()=>qiRoad(null)},
 {k:'go',btn:['stk'],cue:'stk',near:()=>true,done:()=>P.x>1010,at:()=>touch&&!padUI?qiOver('stk'):[P.x+150,-196],say:()=>P.x<860?[qiW(['#D','　往右走'],['推着它，往右走'],['左摇杆，往右走'])]:null},
 {k:'jump',btn:['b2'],cue:'b2',near:()=>P.x>1010,done:()=>P.x>1430&&P.y<-120||P.x>1660,at:()=>[1310,-262],say:()=>[qiW(['#空格','　跳上去'],['跳上去'],['[A]','　跳上去'])],solve:15,fix:()=>qiRamp()},
 {k:'hit',btn:['b1'],cue:'b1',near:()=>P.x>1720,done:()=>qiFull(qiMan(0))||qiGone(qiMan(0)),at:()=>[QMEN[0]-36,-268],say:()=>[qiW(['#J','　砍它五下'],['砍它五下'],['[X]','　砍它五下'])],busy:()=>T-(qiMan(0).hitT||-9)<1.6,solve:15,fix:()=>qiWrite(qiMan(0))},
 {k:'blast',btn:['b11'],cue:'b11',soon:.7,near:()=>true,done:()=>qiGone(qiMan(0)),at:()=>[QMEN[0]-36,-268],say:()=>[qiW(['#1','　引爆它'],['按住「画」，往右划'],['右摇杆往右拨，引爆它'])],pale:1,solve:14,fix:()=>UI.quick('zhan')},
 {k:'again',near:()=>P.x>2250,done:()=>qiGone(qiMan(1)),cue:()=>qiFull(qiMan(1))?'b11':'b1',wait:6,at:()=>[QMEN[1],-268],say:()=>QB[qiFull(qiMan(1))?4:3].say(),busy:()=>T-(qiMan(1).hitT||-9)<2.5,solve:18,fix:()=>qiFull(qiMan(1))?UI.quick('zhan'):qiWrite(qiMan(1))},
 {k:'roll',btn:['b3','b4'],cue:()=>QI.thirst>0?'b4':'b3',near:()=>P.x>2700,done:()=>P.x>3180,at:()=>QI.thirst>0?[P.x,P.y-190]:[QLOG-150,-214],say:()=>[QI.thirst>0?qiW(['#Q','　按住，喝一口'],['按住，喝一口'],['[LT]','　按住，喝一口']):qiW(['#Shift','　闪过去'],['闪过去'],['[B]','　闪过去'])],solve:15,fix:()=>qiDrop()},
 {k:'guard',btn:['b6'],cue:()=>QI.fz?'b6':QI.sw&&QI.sw.broken>0?'b1':null,soon:0,near:()=>P.x>3390,done:()=>QI.sw===undefined?false:qiGone(QI.sw),at:()=>[QI.sw?QI.sw.x-20:3620,QI.sw&&QI.sw.broken>0?-262:-196],
  say:()=>{const e=QI.sw;return!e||e.dead?null:QI.fz?QI.hug?[['先松开，刀亮了再按一下']]:[qiW(['刀亮了，按 ','#I'],['刀亮了，按「格」'],['刀亮了，按 ','[LB]'])]:e.broken>0?[qiW(['#J','　一击处决'],['贴上去，斩'],['[X]','　一击处决'])]:null}},
 {k:'fight',near:()=>P.x>4030,done:()=>!!QI.duo&&QI.duo.every(qiGone),cue:()=>QI.full>4?'b11':null},
 {k:'scroll',btn:['b5'],near:()=>P.x>4700,done:()=>Object.keys(run.b).length>0,cue:()=>near&&near.k==='scroll'?'b5':null},
 {k:'own',near:()=>P.x>4860,done:()=>qiGone(qiMan(2))||QI.t>9&&P.x>5200||QI.saw>1.5,cue:()=>{const k=qiCard();return k&&SLOTC[BN[k].k]},soon:1.2,at:()=>[QMEN[2],-268],say:()=>({i1:[['砍它，看霜']],f3:[['朝它闪过去，看火']],z8:[['写满五笔再引爆，看雷']]}[qiCard()]||null)},
 {k:'out',near:()=>P.x>5120,done:()=>false,cue:()=>near&&near.k==='exit'?'b5':null}];
const qiCard=()=>['i1','f3','z8'].find(k=>run.b[k]),qiHand=()=>['i1','f3','z8'].map(k=>({b:BN[k],lv:1,have:0}));
/* ---- the first stroke. his own hand goes up and down in it, a little, and that is the road he walks on ---- */
function qiRoad(p){const q=QI,n=54,[a,b]=QGAP;if(q.road)return;q.w=Array(n+1).fill(0);if(p&&p.length>4){const s=p.slice().sort((u,v)=>u.x-v.x),x0=s[0].x,x1=s[s.length-1].x,y=[];for(let i=0,j=0;i<=n;i++){const X=lp(x0,x1,i/n);while(j<s.length-2&&s[j+1].x<X)j++;const u=s[j],v=s[j+1];y.push(lp(u.y,v.y,cl((X-u.x)/max(1,v.x-u.x))))}const d=y.map((v,i)=>v-lp(y[0],y[n],i/n)),m=max(...d.map(abs),1),k=min(1,13/m);for(let i=0;i<=n;i++)q.w[i]=d[i]*k*sin(PI*i/n)**.4}
 else for(let i=0;i<=n;i++)q.w[i]=5*sin(i/n*TAU)*sin(PI*i/n);
 q.road=1e-3;fill(L.co,a-4,b+4,x=>qiTop(cl((x-a)/(b-a))),x=>qiTop(cl((x-a)/(b-a)))+52);begin('SK',{keep:1});SND.play('wh',.9,.8);SND.play('slow',.7,1.2);PST.zx=610;PST.zy=0}
const qiTop=u=>{const w=QI.w,n=w.length-1,i=min(n-1,u*n|0);return lp(und(QGAP[0]),und(QGAP[1]),u)+lp(w[i],w[i+1],u*n-i)};
/* it has reached the other side: the paper has a world on it */
function qiOpen(){const q=QI;q.op=1;SND.play('stamp',1,.7);SND.play('gong',.7,1.15,0,.5);SND.play('splat',.7,.8);shove(.3,1,2);slowmo(.35,.25);bloom(612,-40,1000,2);FX.ring(812,0,360,30,.6);for(let i=0;i<16;i++){FX.dust(QGAP[1]+rnd(-20,30),0,rnd(-1,1),1,1.2);FX.add({s:'drop',x:QGAP[1]+rnd(-20,20),y:rnd(-10,20),vx:rnd(-240,320),vy:-rnd(120,460),g:1000,l:rnd(.5,.9),k0:rnd(.3,.7),k1:.1,vel:1,ink:1,c:C_INK,z:1})}for(let i=0;i<4;i++)cranes.push({x:900+i*70,y:-60-i*24,vx:rnd(110,190),vy:-rnd(80,130),s:rnd(.5,.8),t:-i*.12})}
/* rock steps too high for him: a stroke comes down and leans on them */
function qiRamp(){const q=QI;if(q.ramp)return;q.ramp=1e-3;fill(L.co,1090,1400,x=>lp(und(1090),-150,cl((x-1090)/310)),()=>60);{const y=colY(P.x,P.y-170);/* whoever stands where it comes down stands on it */if(y!==null&&y>-9e4&&P.y>y-2){P.y=P.F.y=y-2;P.vy=0;P.safe=[P.x,P.y]}}SND.play('wh',.8,.8);later(.35,()=>{SND.play('stamp',.8,.8);shove(0,1,1)})}
/* the word writes itself */
function qiWrite(e){if(qiGone(e)||e.n>=ZG)return;for(let i=e.n;i<ZG;i++)later((i-e.n)*.32,()=>{if(e.dead||e.n>=ZG)return;e.n++;e.zp=T;e.sv+=2;SND.play('paper',.4,1+.09*e.n,pan(e.x));if(e.n===ZG)SND.play('stamp',.8,1.3,pan(e.x))})}
/* the rope of the log gives */
function qiDrop(){const g=L.gm.find(g=>g.k==='pend');if(!g)return;L.gm.splice(L.gm.indexOf(g),1);QI.log={x:g.bx,y:g.by,vy:0,vx:sgn(QLOG+260-g.bx)*60,r:-(g.an||0)*2};SND.play('crack',.9);SND.play('cut',.5)}
/* ---- walls of ink with a seal on them. what holds the seal is tied to it, and when that is gone the fire runs along the string ---- */
function qiLight(g,x,y){if(g.f)return;g.f=1e-3;g.x0=x;g.y0=y;SND.play('fire',.5,1.4,pan(x))}
const qiSeal=g=>[g.x-6,g.y-88],qiRope=(g,x,y,u)=>{const[X,Y]=qiSeal(g);return[lp(x,X,u),lp(y,Y,u)+sin(PI*u)*min(26,abs(X-x)*.12)]};
function qiCord(g,x,y,u0,w,c){const n=12;for(const[k,q]of[[w+1.5,HX('#17131a',.9)],[w,HX(c)]])GL.strip(n,i=>{const v=lp(u0,1,i/(n-1)),a=qiRope(g,x,y,v),b=qiRope(g,x,y,v+.01),dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1;return[a[0]-dy/m*k,a[1]+dx/m*k,a[0]+dy/m*k,a[1]-dx/m*k,.12,.08,.4]},q,0)}
/* ================= at every step ================= */
function qiStep(h){const q=QI;if(!q)return;run.ink=maxInk();run.rage=0;run.flask=max(run.flask,1);if(P.act&&P.act.n==='drink'&&P.act.dn)q.ok.drink=1;const[a,b]=QGAP;
 // he stays on the paper
 if(P.x<118&&P.vx<=0||P.x<104){P.x=P.F.x=max(P.x,104);P.vx=max(0,P.vx)}
 if(q.i===0){I.atk=I.hold=0;const X=q.road?lp(a,b,q.road)-26:a-28;if(P.x>X){P.x=P.F.x=X;P.vx=min(0,P.vx)}}
 if(q.road&&q.road<1){const u=q.road=min(1,q.road+h/.42),x=lp(a,b,u);for(let i=0;i<2;i++)FX.add({s:'drop',x:x+rnd(-8,14),y:qiTop(u)+rnd(-4,30),vx:rnd(60,420),vy:-rnd(20,300),g:900,l:rnd(.3,.6),k0:rnd(.2,.55),k1:.06,vel:1,ink:1,c:C_INK,z:1});if(u>=1)qiOpen()}
 if(q.ramp&&q.ramp<1)q.ramp=min(1,q.ramp+h/.35);q.no=max(0,q.no-h);if(q.op)q.v+=(0-q.v)*min(1,h*2.6);if(q.v<.004)q.v=0;
 const B=QB[q.i];q.pal+=((B.pale&&q.t>.15?1:0)-q.pal)*min(1,h*5);
 // walls and strings
 for(const g of q.g){if(g.who&&!g.f&&g.who.every(qiGone)&&g.who.length)qiLight(g,g.lx??g.x-200,g.ly??g.y-60);else if(g.who)for(const e of g.who)if(!qiGone(e)){g.lx=e.x;g.ly=e.y-60}
  if(g.f>0&&g.f<1){g.f=min(1,g.f+h/.34);const p=qiRope(g,g.x0,g.y0,g.f);for(let i=0;i<2;i++)FX.add({s:'flame'+(i%2),x:p[0]+rnd(-4,4),y:p[1]+rnd(-4,4),vy:-rnd(20,130),k0:rnd(.16,.34),k1:.03,l:rnd(.2,.4),c:HX(any(['#ff6a2a','#ffb03a','#ffe08a'])),ad:0x80000000,z:1})}
  else if(g.f>=1&&g.o<1){if(!g.o){SND.play('crack',.9,.9,pan(g.x));SND.play('boom',.5,1.2,pan(g.x));SND.play('chime',.7,1.1);shove(.5,-.2,1);bloom(g.x+120,-70,1100,1.8);for(let i=0;i<30;i++)FX.add({s:i%3?'drop':'shard',x:g.x+rnd(-30,30),y:g.y-rnd(0,380),vx:rnd(-90,330),vy:-rnd(-60,240),g:900,l:rnd(.4,1),k0:rnd(.2,.7),k1:.08,vel:i%3?1:0,ink:i%3?1:0,r:rnd(0,6),vr:rnd(-9,9),c:C_INK,z:1});for(let i=0;i<6;i++)FX.dust(g.x+rnd(-30,30),g.y,i%2?1:-1,1,1.1)}g.o=min(1,g.o+h/.62);if(g.o>.12)g.b.off=1}}
 // the log goes slowly while he stands before it and thinks, and all but waits while he drinks beside it
 {const g=L.gm.find(g=>g.k==='pend');if(g&&abs(P.x-QLOG)<330)g.p-=h*(P.act&&P.act.n==='drink'&&abs((g.bx??g.x)-P.x)>90?.94:q.t>6?.55:.32);const l=q.log;if(l&&l.y<900){l.vy+=1500*h;l.y+=l.vy*h;l.x+=l.vx*h;l.r+=l.vx*h*.03;const f=(colY(l.x,l.y-20)??0)-19;if(l.y>f&&l.vy>0){if(l.vy>160){SND.play('wood',.8,.8,pan(l.x));FX.dust(l.x,f+18,1,3);FX.dust(l.x,f+18,-1,3);shove(0,1,0)}l.y=f;l.vy*=-.26;l.vx*=.7;if(abs(l.vy)<50)l.vy=0}}}
 if(q.i===6){if(P.act&&(P.act.n==='roll'||P.act.n==='AD'))q.rolled=1;if(run.hp<q.hp-1)q.thirst=6;q.thirst=run.hp>=maxHp()-1?0:max(0,q.thirst-h);q.hp=run.hp}
 if(q.i>=7)qiSword(h);if(q.i>=8&&!q.duo&&P.x>4030){q.duo=[4290,4430].map((x,i)=>{const e=new Foe('spear',x,colY(x,-30)??0);e.st='spawn';e.t=-i*.25;e.dis=1;e.aw=true;e.hp=e.mx*=.72;e.d*=.6;e.cd=.9+i*.8;foes.push(e);puffAt(x,e.y-50);return e});q.g[3].who=q.duo;SND.play('growl',.5,.9)}
 q.full=foes.some(e=>alive(e)&&zn(e)>=ZG)?q.full+h:0;if(q.i===10){const e=qiMan(2);if(e&&(e.frost>0||e.frz>0||e.burn>0)||run.b.z8&&run.nzb>q.nz)q.saw+=h}
 // which lesson it is, and how long he has stood before it
 if(B.done()){qiNext();return}
 if(!B.near()||P.dead)return;q.t+=h;if(B.busy&&B.busy())q.t=min(q.t,3);if(B.solve&&q.t>B.solve){q.t=-4;q.helped[B.k]=1;B.fix()}}
function qiNext(){const q=QI,k=QB[q.i].k;if(!q.helped[k]&&(k!=='roll'||q.rolled))q.ok[k]=1;if(q.i<QB.length-1)q.i++;q.t=0;q.say=null;q.sayT=0;q.hp=run.hp;q.nz=run.nzb||0;if(/^(jump|roll)$/.test(k))SND.play('chime',.5,1.2);q.log&&(q.log.y>880)&&(q.log=null)}
/* one swordsman and one slow cut. at the glint he stands still until the guard is up, and then it falls right into it */
function qiSword(h){const q=QI;let e=q.sw;if(!e){if(q.i!==7||P.x<3390)return;e=q.sw=new Foe('blade',3720,colY(3720,-30)??0);e.st='spawn';e.t=0;e.dis=1;e.aw=true;e.mx=e.hp=64;e.d=14;e.pm=20;foes.push(e);puffAt(e.x,e.y-50);SND.play('growl',.5,.9);q.g[2].who=[e];q.miss=0;e.B=Object.create(e.B);e.B.atk=[{n:'L1',tell:1.05,min:0,max:138,d:1}];/* until his sword has been turned aside nothing gets past it */e.B.guard=(s,o)=>{if(s.broken>0||q.parry)return null;if(o.el||o.exec)return null;s.F.kick({x:-90*o.dir*s.f*-1,cP:-120});return{block:1}};return}
 if(e.dead)return;e.dg=false;e.css=0;if(q.parry){if(e.broken<=0&&e.st==='idle')e.cd=max(e.cd,.9);return}if(e.broken>0){q.parry=1;q.fz=0;if(run.pr>q.pr0)q.ok.parry=1;return}
 const a=e.act;if(!a){q.fz=0;if(q.on){q.on=0;q.miss++;e.cd=max(e.cd,1);if(q.miss>=4){SND.play('crack',.9,1.1,pan(e.x));q.helped.guard=1;e.breakGuard({dir:-e.f})}}return}
 if(!q.on){q.on=1;q.held=0;q.pr0=run.pr||0}
 if(a.gl&&!q.held){q.held=1;q.at_=a.t;q.fz=[12,4,4][q.miss]||3;q.sayT=0}if(q.fz>0){q.fz-=h;e.hs=.06;/* pinned: with long frames the hold alone lets the blade creep on and fall */a.t=min(a.t,q.at_);a.u=a.A.a*min(1,a.t/a.tell);if((q.gl_=(q.gl_||0)-h)<0){q.gl_=.42;const p=e.F.J.tip;FX.add({s:'star',x:p[0],y:p[1]+p[2]*.24,k0:.14,k1:.66,l:.34,vr:5,c:HX('#ffe9c0'),hold:.3,z:2});FX.add({s:'glow',x:p[0],y:p[1],k0:.4,k1:1.3,l:.36,a:.8,c:HX('#ff9a5a'),ad:0xff000000,z:2})}/* he steps in after whoever has backed out of his reach; and a guard that was up all along is not a parry: let go, and once more */const dx=P.x-e.x,far=abs(dx)-104,gd=P.act&&P.act.n==='GD';if(far>0){const s=sgn(dx)*min(far,560*h);e.x+=s;e.F.x+=s;if(rnd(0,1)<h*24)puffAt(e.x-s*4,e.y-6)}e.f=e.F.f=sgn(dx)||e.f;q.hug=gd&&P.act.t>.36&&far<=6;if(gd&&P.act.t<=.36&&far<=6){q.fz=0;e.hs=0;P.gsp=0;a.t=max(a.t,a.tell-.09);a.u=a.A.a*min(1,a.t/a.tell)}else if(q.fz<=0){q.fz=0;q.hug=0;e.hs=0}}}
/* ---- a drawn line, before the game reads it. true: it was meant for the page itself ---- */
function qiCast(p,force){const q=QI,k=QB[q.i].k;if(k==='pen'){if(q.road)return true;if(force){qiRoad(null);return true}const xs=p.map(a=>a[0]),ys=p.map(a=>a[1]),w=max(...xs)-min(...xs),h=max(...ys)-min(...ys);if(w>=44&&w>h*1.15)qiRoad(p.map(a=>toW(a[0],a[1])));else{q.no=.5;q.bad=(q.bad||0)+1;q.t=max(q.t,2);SND.play('paper',.6,.8)}return true}
 // the stroke that should set him off never goes wide of him, whatever it looks like
 const e=k==='blast'?qiMan(0):k==='again'&&qiFull(qiMan(1))?qiMan(1):null;if(!e||e.dead)return false;const c=[e.x,e.y-62],hit=force||p.some(a=>{const b=toW(a[0],a[1]);return Math.hypot(b.x-c[0],b.y-c[1])<120});if(hit){later(.45,()=>{if(!e.dead&&e.fz>=ZG)caoBurst(e,P.f)});return false}UI.quick('zhan');return true}
/* ================= how it looks ================= */
const QP=HX('#eadcbd'),qpA=a=>HX('#eadcbd',a);
/* under the land, over the hills: paper that nobody has written on yet */
function qiVeil(x0,y0,x1,y1){if(QI&&QI.v>0)GL.rect(x0,y0,x1-x0,y1-y0,qpA(.985*QI.v))}
function qiBar(u0,u1,wd,col,l0,l1,o={}){const[a,b]=QGAP,n=60,A=a-(o.ex??34),Z_=b+(o.ex??34);GL.strip(n,i=>{const v=.5-.5*cos(PI*i/(n-1)),u=lp(u0,u1,v),x=lp(A,Z_,u),t=cl((x-a)/(b-a)),y=(QI.w?qiTop(t):lp(und(a),und(b),t))+(o.dy||0),q=wd*(.88+.30*Math.exp(-u*14)+.24*Math.exp(-(1-u)*16)+.10*sin(x*.031)+.06*sin(x*.083+1))*min(1,Math.sqrt(cl(v*22+.02)),Math.sqrt(cl((1-v)*26+.02))),c=y+wd*.86;return[x,c-q,x,c+q,lp(l0,l1,v),o.l??.10,.31]},col,0)}
function qiDraw(z,x0,x1,y0,y1){const q=QI;if(!q)return;const B=QB[q.i];
 if(!z){const b=QGAP[1];if(q.v>0){GL.fade(b-70,y0,330,y1-y0,qpA(0),qpA(.94*q.v),1);GL.rect(b+260,y0,max(0,x1-b-260),y1-y0,qpA(.94*q.v))}
  if(!q.road){const j=q.no>0?sin(q.no*60)*7*q.no*2:0,u=(RT_*.42)%1.35;qiBar(0,1,21,HX('#8f8475',.34+.05*sin(RT_*2.4)),.3,.62,{dy:j});if(q.t>1.1)qiBar(max(0,u-.34),min(1,u),17,HX('#2a2428',.50*min(1,(1.35-u)*3)),.75,.1,{dy:j+3})}
  else qiBar(0,q.road,22,HX('#141017',.98),.06,.50);
  if(q.ramp)GL.strip(24,i=>{const v=i/23*q.ramp,x=lp(1064,1424,v),t=cl((x-1090)/310),y=lp(und(1090),-150,t)+15,w=17*(v<.02?.6:1);return[x-w*.44,y-w,x+w*.44,y+w,lp(.08,.5,v),.1,.7]},HX('#141017',.98),0);GL.trails();
  if(q.log)GL.putr(A.s.g.log,q.log.x,q.log.y,q.log.r,1,1);
  for(const g of q.g){if(g.x<x0-300||g.x>x1+300)continue;if(g.o<1){GL.strip(40,i=>{const v=sin(PI/2*i/39),y=lp(g.y-720,g.y+13,v),w=33*(1+.12*sin(y*.021+g.x)+.07*sin(y*.067+g.x*2)+.30*Math.exp((y-g.y)/26))*Math.sqrt(cl((g.y+14-y)/16))*(1-g.o*.3),x=g.x+5*sin(y*.011+g.x);return[x-w,y,x+w,y,.05+.30*v,.09+g.o*.9,g.x%7*.13]},HX('#131016',.98),0);GL.trails()}
   if(!g.o){const[X,Y]=qiSeal(g),m=g.m,u0=g.f||0;if(m&&!m.dead||u0){const s=m&&!m.dead?[m.x+18+sin(m.sw)*70,m.y-66]:[g.x0,g.y0];qiCord(g,s[0],s[1],u0,1.7,'#b08a4c')}else if(g.who)for(const e of g.who)if(!qiGone(e))qiCord(g,e.x,e.y-60*e.sc,0,1.1,'#c2281c');GL.trails();GL.put(A.seal,X+6,Y+66,1.12)}}
  if(q.pal>.01)GL.rect(x0,y0,x1-x0,y1-y0,qpA(.66*q.pal));return}
 if(z===2&&st==='play')qiSay(B,x0,x1,y0,y1)}
/* a few words, written where the thing is. behind them a swash of wet paper, so that they can be read on any ground */
function qiSay(B,x0,x1,y0,y1){const q=QI,on=B.say&&q.t>=(B.wait??B.soon??2)&&!(pen&&pen.on)&&!sht,S=on&&B.at?B.say():null;if(!S){q.sayT=0;return}q.sayT=min(1,q.sayT+.05);const z=cl(Math.round(26/Z),25,46),k=z/25,e=1-(1-q.sayT)**3,rows=S.map((r,i)=>{const zz=i?Math.round(z*.68):z,ps=r.map(s=>s[0]==='#'||s[0]==='['?{t:cap(s[0]==='#'?s.slice(1):s),c:1,k:zz/25}:{t:text(s,zz,0),k:1,z:zz});for(const p of ps)p.w=p.c?p.t.w*p.k-4*p.k:p.t.w-zz*.5;return{ps,z:zz,w:ps.reduce((a,p)=>a+p.w,0)}}),W_=max(...rows.map(r=>r.w)),H_=rows.reduce((a,r)=>a+r.z*1.42,0);
 let[X,Y]=B.at();const gl=touch&&!padUI,m=22/Z;X=cl(X,x0+W_/2+m,x1-W_/2-m);Y=cl(Y,y0+H_+(W<H?150:H<300?12:58)/Z,y1-(gl?B.k==='go'?0:H*.44:90)/Z);const j=q.no>0?sin(q.no*60)*8*q.no*2:0;X+=j;
 for(const[f,g,a]of[[1.05,1.25,.80],[.86,.95,.75]])GL.putr(FXS.shadow,X,Y-H_/2,0,(W_*f+150*k)/160*(.7+.3*e),(H_*g+64*k)/40,a*q.sayT,HX('#fbf4e0'));
 let y=Y-H_+rows[0].z*.70;const pu=q.t>6?1+.09*max(0,sin(RT_*7)):1;rows.forEach((r,i)=>{let x=X-r.w/2;for(const p of r.ps){GL.putr(p.t,x+p.w/2,y,0,p.k*(p.c?pu:1),undefined,cl(q.sayT*2.2-.5-i*.3));x+=p.w}y+=(r.z+(rows[i+1]||r).z)*.71})}
/* ================= the glass, and the hand that shows how ================= */
let qiBt='';
function qiUi(on){const B=document.body.classList;B.toggle('qi',!!on);if(!on){B.remove('qh','qk');qiBt='';for(const k of QKEYS)$(k).classList.remove('qo','cue','qn');UI.finger&&UI.finger()}}
function qiHud(){const q=QI,b=QB[q.i],B=document.body.classList,on=new Set(QB.slice(0,q.i+1).flatMap(b=>b.btn||[]));for(const k of QKEYS){const c=$(k).classList;if(on.has(k)&&!c.contains('qo')){c.add('qn');setTimeout(()=>c.remove('qn'),950)}c.toggle('qo',on.has(k))}B.toggle('qk',q.i>=4);B.toggle('qh',q.i>=6);
 const c=typeof b.cue==='function'?b.cue():b.cue,w=q.t>=(b.wait??b.soon??2)*.8,cu=w&&c&&!(c==='stk'&&I.r)?c:'';if(cu!==qiBt){qiBt=cu;for(const k of QKEYS)$(k).classList.toggle('cue',k===cu)}
 // the finger one can see through: at once for the first stroke, after a while for the rest
 if(!touch||padUI||pen&&pen.on)return UI.finger();const s=(x,y)=>[(x-cam.x)*Z+W/2,(y-cam.y)*Z+H/2];
 if(q.i===0&&!q.road&&q.t>1.1){const a=s(QGAP[0]+10,6),z=s(QGAP[1]-20,6);return UI.finger([max(24,a[0]),a[1]],min(W-40,z[0])-max(24,a[0]),0)}
 if(cu==='b11'&&w){const r=$('b11').getBoundingClientRect();return UI.finger([r.left+r.width*.3,r.top+r.height/2],r.width*1.3,0)}
 if(cu==='stk'&&q.t>4){const r=$('stk').getBoundingClientRect();return UI.finger([r.left+r.width/2,r.top+r.height/2],r.width*.42,0)}
 if(cu&&q.t>6)return UI.finger($(cu),.55,.55);UI.finger()}
/* ================= in, and out again ================= */
/* first: he has never played, and what he learns he takes along. back: where to when it is over */
function qiGo(first,back){UI.loose();run=UI.blank('lang',0);Object.assign(run,{demo:1,sc:'yi',at:'qi',coin:0,goods:{},inf:{},hp:100,qi:{first:first?1:0,back:back||'home'}});run.hp=maxHp();run.ink=maxInk();run.flask=flasks_();UI.enter(0,{at:'qi'})}
/* what he has done himself is not told him again on the road; what had to be done for him is */
function qiOut(done){const o=run.qi||{},q=QI,S=save.seen,b={...run.b};S.qi=1;if(q&&done){if(q.ok.jump&&q.ok.hit&&q.ok.roll)S.t_go=1;if(q.ok.blast)S.t_zh=1;if(q.ok.parry)S.t_gd=1;if(run.nex>0)S.t_ex=1;if(q.ok.drink)S.t_q=1}keep();qiUi(0);if(o.first)UI.newRun(Object.keys(b).length?b:null);else if(o.back==='base')base();else UI.home()}
PLACE.yi={glyphs:'起笔划一横开路按住左键拖过去或右摇杆往拨推着它走跳上去砍它五下引爆画闪过喝口刀亮了格击处决贴斩朝看霜火雷写满五笔再封禁空格，「」入画',
 start(L){const r=run.qi||{},m=foes.filter(e=>e.k==='cao').sort((a,b)=>a.x-b.x);QI={first:r.first,i:0,t:0,road:0,v:1,pal:0,no:0,say:null,sayT:0,ok:{},helped:{},men:m,thirst:0,hp:run.hp,full:0,saw:0,nz:0,g:L.bk.filter(b=>b.qi).map((b,i)=>({x:(b.x0+b.x1)/2,y:sit(L,(b.x0+b.x1)/2,0),b,f:0,o:0,m:i<2?m[i]:null,who:i<2?null:[]}))};qiUi(1);qiHud()},
 step:qiStep,clear(){QI=null;qiUi(0)},draw:qiDraw};
