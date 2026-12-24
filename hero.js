'use strict';
/* ---- the painter: input, strokes, cancels, guard, two weapons, rage ---- */
const vel=(A,t)=>{const M=A.mv;if(!M||t>M[M.length-1][0])return 0;let i=0;while(i<M.length-1&&M[i+1][0]<=t)i++;const a=M[i],b=M[Math.min(M.length-1,i+1)];return b===a?a[1]:lp(a[1],b[1],cl((t-a[0])/(b[0]-a[0])))};
const reach=A=>A.S??(A.S=(()=>{let s=0;for(let t=0;t<min(A.d,1.2);t+=.004)s+=vel(A,t)*.004;return s})());
const HS=[.052,.080,.120,.170],stn=()=>STN[run.w];
function newHero(x,y){const F=new Figure('hero','brush',run.w);F.snap(stn()?stn().idle:GUARD);return{x,y,vx:0,vy:0,f:1,gr:true,on:null,F,tr:new Trail(),tr2:new Trail(),act:null,os:null,ph:0,inv:0,hs:0,q:null,ci:0,ct:0,air:0,ac:0,coy:0,hurt:0,rollC:0,rally:0,rallyT:0,focus:0,safe:[x,y],drop:0,wall:0,dead:0,deadT:0,idle:0,strokes:[],w0:0,step:0,hang:0,chg:0,rank:null,sp:0,loc:'',pg:0,pgT:0,cr:0,gsp:0,adc:0,r2:0,rg:0,rgm:1,rgz:0,sww:0,swc:0,flow:0,ramp:0,rampE:null,wim:0,limT:0,i7:0,wsl:0}}
const mvx=()=>(I.r?1:0)-(I.l?1:0);
/* another weapon in hand: whatever trailed from the last one is let go */
/* the brink. only his own feet take him over it: running or rolling with the stick held that way, or a jump.
   a lunge, a slide after letting go, a blow taken or blocked all stop at the edge */
const footAt=(x,y)=>{const g=colY(x,y);if(g!==null&&g<y+44)return true;for(const q of L.led)if(!q.off&&x>q.x0-3&&x<q.x1+3&&abs(q.y-y)<14)return true;return false};
function brink(h,mv,cs){P.edg=max(0,(P.edg||0)-h);P.slp=max(0,(P.slp||0)-h);const hit=P.hurt>0&&P.hy!=null;if(!P.gr&&!hit)return;const c=P.act,v=P.vx,s=sgn(v);if(!v||P.gr&&mv===s&&!cs&&P.edg<=0&&(!c||c.n==='roll'))return;const y=P.gr?P.y:P.hy;
 if(footAt(P.x+v*h+s*3,y)||!footAt(P.x-s*2,y))return;if(abs(v)>200&&!P.edg){FX.dust(P.x+s*8,y,s,2,.6);SND.play('step',.35,.9,pan(P.x));P.F.kick({cP:-90})}P.vx=0;if(cs||hit)P.edg=.2}
/* a lip within reach, and this leap will not clear it. at the end of a ledge: steer toward it. from underneath: only when the feet nearly made it, or with up held. down means no */
function lipNear(mv){if(I.d||P.drop>0||P.vy<-340||P.vy>760)return null;const up_=P.vy<0?P.vy*P.vy/3600:0;const fl=colY(P.x)??1e9,hd_=ceil_(P.x,P.y);let u=null;
 // went over without meaning to: the hand goes back for the edge by itself
 if(P.slp>0&&P.sl&&mv!==P.sl.s){const l=P.sl,d=P.y-l.y,o=(P.x-l.e)*l.s;if(d>=8&&d<=104&&o>-12&&o<46&&(d<=58||fl-l.y>=76))return{q:l.q,s:-l.s,e:l.e,d,y:l.y}}
 for(const q of L.led){const d=P.y-q.y;if(q.off||q.mv||q===P.noq||d-up_<8||d>104||d>58&&fl-q.y<76||hd_>q.y-TALL)continue;
  for(const s of[1,-1]){const e=s>0?q.x0:q.x1,o=(e-P.x)*s;if(o>-10&&o<30&&(mv===s||I.u&&!mv&&P.f===s)&&!((colY(e+s*16,q.y)??1e9)<q.y-13))return{q,s,e,d,y:q.y}}
  if(P.x>q.x0+8&&P.x<q.x1-8&&P.ac===0&&P.vy>-90&&P.vy<260&&(d<=44||I.u))u={q,s:P.f,e:null,d,y:q.y}}
 return u}
function catchLip(o){const deep=o.d>58,F=P.F,s=o.s;if(P.f!==s)face(s);const fl=(colY(P.x)??1e9)-o.y-4;
 P.act={n:'climb',A:MO.hang,t:deep?0:.20,q:o.q,lip:1,s,x0:P.x,y0:P.y,hx:o.e===null?P.x:o.e-s*13,x1:o.e===null?cl(P.x+s*4,o.q.x0+10,o.q.x1-10):o.e+s*17,y1:o.y,dh:deep?min(95,fl):o.d,d0:o.d,gx:o.e===null?P.x+s*11:o.e+s*4,hit:new Set(),k:1,w:0};
 P.os=null;P.loc='';P.air=0;P.ac=0;P.adc=0;P.hang=0;P.vx=0;P.vy=0;P.gr=false;P.on=null;F.play(MO.hang,deep?46:34);F.at=P.act.t;const g=P.act.gx;SND.play('cloth',.45,1,pan(g));SND.play('wood',deep?.32:.18,1.25,pan(g));FX.dust(g,o.y,-s,deep?3:2,.7);if(deep)F.kick({y:-90,sq:-1.2})}
function lipStep(c,h){const t=c.t,F=P.F;P.vx=P.vy=0;P.coy=.1;if(P.q)P.q.t=max(P.q.t,.06);
 if(I.d&&t<.24){P.act=null;P.loc='';P.noq=c.q;P.drop=.12;P.coy=0;F.blend(24);return}
 const over=ss(.34,.44,t),dip=c.dh+4*sin(cl((t-.05)/.10)*PI);P.y=c.y1+(t<.07?lp(c.d0,c.dh,1-(1-t/.07)**2):t<.15?dip:c.d0>58?lp(c.dh,15,ss(.15,.34,t))*(1-over):lp(c.d0,min(c.d0,12),ss(.20,.34,t))*(1-over));
 P.x=lp(lp(c.x0,c.hx,c.d0>58?ss(0,.07,t):1-(1-cl((t-.2)/.1))**2),c.x1,ss(.25,.44,t));
 if(t>.17&&!c.up){c.up=1;SND.play('cloth',.35,1.2,pan(P.x))}
 if(t>=.44){P.y=c.y1;P.gr=true;P.on=c.q;P.act=null;P.loc='';P.vx=mvx()*230;if(!c.q)P.safe=[P.x,P.y];F.blend(22);SND.play('step',.5,1,pan(P.x));FX.dust(P.x,P.y,-c.s,2,.6)}}
function setPen(){const F=P.F;F.pen=run.w;F.tf=0;F.wh=[];F.wpts=null;F.wsl_=undefined;F.wex=undefined;F.fopen=0;F.fo=0;P.loc='';P.os=null;F.blend(38)}
/* how far a stroke is meant to carry, and how near he wants to stand for it */
const rngOf=A=>(A.limb?106:run.w==='bian'?238:run.w==='juan'?84:A.thrust?148:run.w==='pan'?112:run.w==='dou'||run.w==='yin'?144:130)*(1+.18*af('chang')),want=A=>A.limb?46:run.w==='bian'?122:A.thrust?84:62;
const inArc=(p,x,y,f,A,R_)=>{const dx=(p[0]-x)*f,dy=p[1]-(y-50);return dx>(A.big||A.low?-R_:-28)&&dx<R_+p[2]*.4&&dy>-(A.snap?76:104)-(A.launch||A.slam?40:0)&&dy<(A.air?96:66)};
function endAct(move){const a=P.act;P.act=null;P.tr.end();P.tr2.end();if(!a)return;const F=P.F;if(stn()){P.os=null;F.blend(move?20:13);P.loc='';return}const w=wr180(F.P[PX.aa]+F.P[PX.wr]);if(P.gr||!move){P.os={A:w>-118&&w<70?MO.backF:MO.backB,t:0,arms:move};F.play(P.os.A);if(move)F.blend(24)}else F.blend(24);P.loc=''}
function strokeName(s){if(!s)return;P.strokes.push({s,t:0});if(P.strokes.length>7)P.strokes.shift()}
function begin(n,o={}){const A=o.A||MO[n],F=P.F,mv=mvx();if(mv&&!o.keep)P.f!==mv&&face(mv);P.os=null;P.tr.end();P.tr2.end();const a=P.act={n,A,t:0,hit:new Set(),w:0,sub:-1,k:1,...o};
 // step in: close the last gap so the stroke lands where it should
 let bst=null,bd=300;for(const e of foes){if(e.dead||e.hid)continue;const d=(e.x-P.x)*P.f;if(d>-24&&d<bd&&abs(e.y-e.cy-(P.y-50))<e.r+88){bd=d;bst=e}}if(A.a!==undefined&&!A.pierce&&!A.through&&!A.plunge){const S=reach(A);if(bst&&S>12){const g=bd-bst.r*.6-want(A);a.k=cl(g/S,.06,1.75)}else if(!mv&&!bst)a.k=.62}if(bst)a.foe=bst;
 if(A.a!==undefined){strokeName(A.stroke);P.q=null;P.idle=0;if(P.gr||A.air)P.vx*=.3;for(const s of shades)shadeFollow(s,A)}if(A.air){P.vy=min(P.vy,60)*.25;P.hang=.24}F.play(A,o.bk||34);a.wh=0;return a}
const face=f=>{P.f=f;P.F.turn()};
/* which stroke comes next */
function attack(){const up=I.u||I.ut<.13,G=P.gr;if(!G&&I.d){P.vx*=.2;P.vy=-120;begin('PL');P.ac=3;return}
 if(!G&&!(I.ut<.13&&P.vy<-250&&P.air===0)){if(P.ac>=3)return;P.ac++;begin(kitOf('A'+min(3,P.ac)));return}
 if(up){begin(kitOf('UP'),{g:'UP'});P.ci=0;if(!G)P.vy=-420;P.up=1;return}
 if(I.d){begin(kitOf('DN'),{g:'DN'});P.ci=0;return}const C=CHAIN[run.w];begin(C[P.ci%C.length]);P.ci++;P.ct=1}
/* may something new begin now? */
const ready=()=>{const a=P.act;if(P.hurt>0)return false;if(!a)return true;const A=a.A,n=a.n;if(n==='land'||n==='pick'||n==='GD')return true;if(n==='roll')return a.t>.16;if(n==='AD')return a.t>.09;if(n==='climb'||n==='GK'||n==='hurt'||A.plunge||a.g==='CH')return false;return A.link!==undefined&&a.t>=A.link};
/* ---- being struck, or not ---- */
const prw=()=>(P.gsp>0?.10:.17)+(bl('j3')?.06:0);
/* a dodge taken at the last instant */
function perfect(src){const a=P.act;a.pd=1;if(src&&src.hurt)tally(src,3);P.focus=1.5;P.inv=max(P.inv,.5);slowmo(.22,.42);run.ink=min(maxInk(),run.ink+18);rage(8);FX.say(P.x,P.y-120,'识破',4,1.25);SND.play('slow',.8);SND.play('chime',.7,1.5);SND.duck(.9);FX.ring(P.x,P.y-50,220,20,.5);PST.tn=.5;P.wim=.3;run.pd=(run.pd||0)+1;if(src)src.cd=max(src.cd||0,.8);if(bl('z3')){let n=0;around(P.x,P.y-50,230,e=>{if(n++<4)thunder(e.x,e.y,bv('z3')*epow())})}}
/* the guard raised at the very moment the blow lands */
function parry(d,dir,src,o){rumble('parry');run.pr=(run.pr||0)+1;if(src&&src.hurt)tally(src,ZG);if(dir&&P.f===dir)face(-dir);P.inv=.36;P.cr=1.5;P.gsp=0;P.pg=max(0,P.pg-30);run.ink=min(maxInk(),run.ink+12);rage(9);const x=P.x+P.f*36,y=P.y-58;clashFx(x,y,P.f>0?-.3:PI+.3);FX.add({s:'ring',x,y,k0:.2,k1:1.05,l:.22,c:C_GOLD,hold:.2,z:2});FX.ring(x,y,210,24,.36);FX.say(P.x,P.y-126,'弹',4,1.35);SND.play('parry',1,1,pan(x),.35);SND.play('clash',.5,1.3,pan(x));SND.duck(.8);slowmo(.14,.13);if(!calm){PST.zx=x;PST.zy=y;PST.zoom=.8}shove(P.f*.5,-.2,1);addCombo();
 P.act={n:'GP',A:MO.GP,t:0,hit:new Set(),k:1,w:0};P.os=null;P.F.play(MO.GP,60);P.hs=.07;if(o.pro)deflect(o.pro);else if(src&&src.parried)src.parried(P.f);
 if(bl('f4')){boomFx(x,y,1.1,'f');SND.play('fire',.7);around(x,y,130,(e,p)=>{eb(e,bv('f4')*epow(),{lv:1,kx:160,ky:-120,x:p[0],y:p[1],nc:5,fire:1});ignite(e)})}if(bl('i4')&&src&&alive(src))freeze(src,bv('i4'));if(bl('z4')&&src)zap(src,bv('z4')*epow(),3,x,y);return false}
function guarded(d,dir,src,o){rumble('guard');const a=P.act;if(dir&&P.f===dir)face(-dir);P.pg+=d*(o.pro?1.1:1.7)/df().dmg**.35;P.pgT=1;P.vx=(dir||-P.f)*(110+d*7);P.hs=.05;P.inv=.10;const x=P.x+P.f*32,y=P.y-54;FX.add({s:'star',x,y,k0:.25,k1:.55,l:.09,c:HX('#ffe2a8'),z:2});for(let i=0;i<7;i++)FX.add({s:'line',x,y,vx:-dir*rnd(100,420)+rnd(-120,120),vy:rnd(-320,120),g:900,dr:2,k0:rnd(.12,.26),k1:.04,ky:2,l:rnd(.15,.3),c:HX('#ffcf7a'),vel:1,ad:0x80000000,z:2});SND.play('clash',.55,.85,pan(x));shove(dir,0,0);P.F.kick({x:-160,cP:-200,ax:-260});
 if(!bl('j3')&&!rl('general'))run.hp=max(1,run.hp-d*.2*df().dmg);if(src&&src.hs!==undefined)src.hs=.05;if(o.pro)o.pro.t=9;if(bl('z4')&&src&&alive(src))zap(src,bv('z4')*epow()*.6,2,x,y);
 if(P.pg>=maxPg()){P.pg=0;P.act={n:'GK',A:MO.GK,t:0,hit:new Set(),k:1,w:0};P.F.play(MO.GK,70);P.hurt=.5;FX.say(P.x,P.y-120,'架势崩了',1,1);rumble('crack');SND.play('hh',.8,.8);slowmo(.3,.2);shove(dir,0,2)}return false}
function hurtHero(d,dir,src,o={}){if(P.dead||st!=='play'||cine||bossDead&&T-bossDead<5)return false;const a=P.act;if(a&&a.n==='EX')return false;
 if(o.zone){if(P.inv>0)return false;d*=df().dmg*(1-.01*bv('j4'));run.hp-=d;PST.hurt=max(PST.hurt,.5);P.F.flash=.6;SND.play('fire',.4,1.4);if(run.hp<=0)fall_(0);return true}
 if(P.inv>0){if(a&&(a.n==='roll'||a.n==='AD')&&a.t<.27&&!a.pd&&!o.soft)perfect(src);return false}
 if(a&&a.n==='GD'&&!o.red){if(a.t<prw()&&!o.quake)return parry(d,dir,src,o);return guarded(d,dir,src,o)}
 d*=df().dmg*(1-.01*bv('j4'))*(rl('taow')?.85:1)*(rl('qiu')&&dir&&P.f===dir?relBack():1);const arm=a&&(a.A.arm||(P.rg>0||rl('taow')&&((a.A.heavy||0)>0||a.g==='CH'))&&a.A.a!==undefined)&&a.t>.08&&!o.red;if(arm)d*=.65;if(P.rg>0)d*=.8;
 run.hp-=run.cur>0?9999:d;run.nh=0;run.took=(run.took||0)+d;if(src&&src.k)run.by=src.k;P.rally=min(maxHp()-max(0,run.hp),P.rally*.4+d*.5);P.rallyT=1.2;P.inv=.62;P.ih=.62;combo=0;P.rank=null;pen=null;slowT=0;P.ramp=0;
 const y=o.y??P.y-52;strikeFx(P.x,y,dir>0?.2:PI-.2,1,{c:HX('#b8261c'),hot:HX('#fff0dc'),out:dir>0?-.3:PI+.3,glow:HX('#ff5a3a')});SND.play('hm',1);SND.play('cloth',.5);SND.duck(.6);shove(dir,.2,2);PST.hurt=1;P.hs=.09;rumble('hurt');if(run.hp<=0)return fall_(dir);
 if(bl('i7')&&run.hp<maxHp()*.3&&P.i7<=0){P.i7=bv('i7');FX.say(P.x,P.y-124,'冬藏',6,1.1);iceFx(P.x,P.y-50,2.6,1);SND.play('ice',1,.7);FX.ring(P.x,P.y-50,260,24,.5);around(P.x,P.y-50,230,e=>{chill(e,3)});P.inv=1.1}
 if(arm){P.F.kick({cP:-300});return true}P.act={n:'hurt',A:MO.hurt,t:0,hit:new Set(),k:1,w:0};P.os=null;P.tr.end();P.tr2.end();P.vx=dir*330;P.vy=P.gr?-150:-220;P.hy=P.gr?P.y:null;P.gr=false;P.jumped=1;if(dir&&P.f===dir)face(-dir);P.F.play(MO.hurt,80);for(let i=0;i<4;i++){P.F.pose(.004);P.F.update(.012,P.hy!=null&&!footAt(P.x+dir*6,P.hy)?P.x:P.x+=dir*2.4,P.y,P.f,P.F.T)}P.hurt=.26;return true}
function fall_(dir){if(relTail())return true;rumble('fall');run.hp=0;P.dead=1;P.deadT=0;P.act=null;P.os=null;P.rg=0;P.vx=dir*180;P.vy=-160;P.F.play(MO.dead);slowmo(.22,1.1);SND.play('hh',1,.8,0,.6);return true}
/* ---- one body struck once ---- */
const penC={zhu:['#a51d14','#ffd98a','#ff7a2a'],quan:['#1c2a26','#eafff4','#8fe0c0'],yin:['#3a1210','#ffe0c0','#ff8a5a'],shan:['#23323a','#ffffff','#bfe6ee'],juan:['#2a1418','#fff0da','#ffb07a']};
function land_(e,A,cx,cy,ang,m,o={}){const a=P.act,F2=!o.pj&&a&&a.w===1,w=run.w,ch=CHAIN[w],fin=!o.pj&&!o.sk&&A.id!==undefined&&A.id===ch[ch.length-1],back=!e.B.big&&!e.B.fly&&sgn(P.x-e.x)!==e.f,ex=!!o.sp||!o.pj&&!!(a&&a.sp);
 let lv=o.lv??(F2&&A.heavy2!==undefined?A.heavy2:A.heavy||0),crit=!!o.crit,dmg=(o.dmg??(F2&&A.dmg2?A.dmg2:A.dmg))*m*power()*rnd(.93,1.08)*(o.k||1)*vuln(e);
 if(o.crit)dmg*=1.8;if(fin&&af('shou'))dmg*=1.45;if(af('xian')&&e.hp>=e.mx*.995)dmg*=1.5;if(back&&af('bei'))dmg*=1.45;if(o.sk)dmg*=1+.01*bv('f5');
 if(w==='pan'&&back&&!A.iai&&!o.pj&&!o.sk){dmg*=3;crit=1}if(o.tip){dmg*=1.5;lv=max(lv,1)}if(!o.pj&&a&&a.swp)dmg*=1.35;
 if(w==='quan'&&!o.pj){if(P.rampE===e)P.ramp=min(10,P.ramp+1);else{P.rampE=e;P.ramp=0}}
 if(P.focus>0&&!o.pj){dmg*=2;crit=1;lv=max(lv,2)}else if(P.cr>0&&!o.pj&&!o.sk){dmg*=1.7;crit=1;lv=max(lv,2)}
 if(e.broken>0){dmg*=1.5;crit=1}const ice=e.frz>0&&lv>=1;if(ice){dmg*=2.2*(1+.01*bv('i2'));crit=1}if(crit)lv=max(lv,1);
 const dir=e.x===P.x?P.f:A.through||A.iai||o.pj&&o.dir?(o.dir||P.f):sgn(e.x-P.x+P.f*18),kb=F2&&A.kb2||A.kb||[120,0],r=e.hurt({dmg:Math.round(dmg),dir,kx:kb[0]*dir,ky:kb[1],lv,x:cx,y:cy,ang,launch:A.launch,spike:A.spike,trip:A.trip,crit,fire:A.fire,stag:WPN[w].st*(1+.01*bv('j1')+.4*af('po'))*(ex?1+.01*bv('j6'):1)*(w==='quan'&&!o.pj?1+.05*P.ramp:1)*(o.pj?.55:1)*[1,1.7,2.8,4][lv],cut:!A.thrust&&!A.slam&&!WPN[w].blunt,thrust:A.thrust||A.limb&&A.limb!=='FL'});if(!r)return false;
 if(r.block){clashFx(cx,cy,dir>0?PI-.3:.3);SND.play('clash',.8,1,pan(cx),.3);if(!o.pj){P.hs=.07;P.vx=-dir*120}e.hs=.05;shove(-dir,0,0);run.ink=min(maxInk(),run.ink+1);return true}
 const kill=r.kill,hs=HS[min(3,lv+(kill&&lv<2?1:0))];if(!o.pj&&!o.sk)P.hs=max(P.hs,hs*(P.rg>0?.7:1));if(!o.pj||lv>1)rumble(kill&&lv<3?'kill':'hit'+min(3,lv));e.hs=max(e.hs||0,hs*(o.pj?.6:1.2));addCombo();run.dmg+=r.dmg;run.ink=min(maxInk(),run.ink+(o.sk?0:o.pj?1.4:3.6)*(bl('m7')?1.5:1));
 if(P.rally>0&&!o.sk){const q=min(P.rally,r.dmg*.30);P.rally-=q;run.hp=min(maxHp(),run.hp+q)}if(af('xue'))run.hp=min(maxHp(),run.hp+r.dmg*.03);rage((o.pj||o.sk?.55:1.35)+lv*.35+(crit?.4:0)+(kill?5:0));
 const C=A.fire?penC.zhu:penC[w],col=C?HX(C[0]):C_INK;strikeFx(cx,cy,ang,min(3,lv),{dir,c:col,hot:ice?HX('#dff6ff'):C?HX(C[1]):C_WHITE,glow:ice?HX('#8fd4f0'):C?HX(C[2]):HX('#ffd9a0'),out:A.launch?-PI/2+dir*.25:A.spike?PI/2-dir*.4:undefined});FX.num(cx,cy-e.r*.6,r.dmg,dir,crit);SND.play(['hl','hm','hh','hh'][lv],[.85,.95,1,1][lv]*(o.pj?.7:1),lv>2?.86:w==='quan'?.92:1,pan(cx),lv>1?.45:.08);if(kill||crit)SND.play('cut',.6,1,pan(cx),.3);SND.play('splat',.35+.12*lv,1,pan(cx));if(lv>1){SND.duck(.7);PST.zx=cx;PST.zy=cy;PST.zoom=max(PST.zoom,lv>2?1:.55)}
 shove(cos(ang)*.7+dir*.5,sin(ang)*.6,min(3,o.pj?lv-1:lv)<0?0:min(3,o.pj?max(0,lv-1):lv));if(!calm&&(lv>2||kill&&lv>1)&&RT_-(P.imp||-9)>.8){PST.impact=lv>2?.075:.05;P.imp=RT_}if(P.focus>0&&!o.multi&&!o.pj)P.focus=min(P.focus,.12);if(P.cr>0&&!o.pj)P.cr=min(P.cr,o.multi?.2:.05);
 if(ice)shatter(e,dmg,{dir});if(A.stamp||o.mark)mark(e,o.mark||1);if(A.deton)burstMarks(e);if(!o.sk&&!kill)tally(e,zHit(A,o,F2,m)+(!o.pj&&a&&a.swp?2:0));procs(e,r.dmg,A,{o:{...o,sp:ex},x:cx,y:cy,lv,fin,crit,a:a||{}});if(kill)onKill(e);return true}
/* red seals pressed into a body; the closing blow sets them all off */
function mark(e,n){if(!alive(e))return;e.mk=min(3,(e.mk||0)+n);e.mkT=7;SND.play('stamp',.5,1,pan(e.x));FX.add({s:'sealD',x:e.x,y:e.y-e.cy,k0:1.1,k1:.52,l:.24,c:HX('#c2261d'),hold:.5,z:2})}
function burstMarks(e){const n=e.mk||0;if(!n)return;e.mk=0;const d=n*17*power();for(let i=0;i<n;i++)later(.07+i*.07,()=>{const x=e.x+rnd(-16,16),y=e.y-e.cy+rnd(-18,18);FX.add({s:'sealD',x,y,k0:.4,k1:1.5,l:.22,r:rnd(-.3,.3),c:HX('#d8301f'),hold:.3,z:2});boomFx(x,y,.6,'f');SND.play('stamp',.8,1.2+i*.1,pan(x));eb(e,d/n,{lv:i===n-1?1:0,kx:120,ky:-90,x,y,stag:1.5})})}
function onKill(e){if(bl('j7'))run.hp=min(maxHp(),run.hp+bv('j7'))}
/* ---- what the stroke does while it lives ---- */
const penInk=()=>({zhu:{col:HX('#a8200f',.96),hot:HX('#ffd070')},fei:{col:HX('#3a3742',.90),hot:HX('#ffffff'),inn:.52},dou:{col:HX('#0f0d12',.98),hot:HX('#fff3d8'),inn:.34,out:1.04},quan:{col:HX('#20302c',.80),hot:HX('#d8fff0'),inn:.2},yin:{col:HX('#2a100e',.96),hot:HX('#ff9a6a'),inn:.42},shan:{col:HX('#23323a',.88),hot:HX('#ffffff'),inn:.5}})[run.w]||{col:HX('#16131a',.96),hot:HX('#fff3d8')};
const ext_=(a,b,k)=>[b[0]+(b[0]-a[0])*k,b[1]+(b[1]-a[1])*k,b[2]+(b[2]-a[2])*k],limbAt=(J,l)=>l==='L'?[J.elL,J.haL]:l==='FR'?[J.knR,J.baR]:l==='FL'?[J.knL,J.baL]:l==='K'?[J.hiR,J.knR]:[J.elR,J.haR];
function thrustFx(A,sm){const F=P.F,J=F.J,L_=A.left?[J.haL,F.ld]:[J.haR,F.wd],l=(PENS[F.pen].b+PENS[F.pen].L)*1,x=L_[0][0]+L_[1][0]*l*.9,y=L_[0][1]+L_[1][1]*l*.9+L_[0][2]*.24,r=Math.atan2(L_[1][1],L_[1][0]),k=sm?.6:A.heavy?1.25:.85,c=penInk();FX.add({s:'jet'+(rnd(0,3)|0),x:x-cos(r)*120*k,y:y-sin(r)*120*k,r,k0:.55*k,k1:.95*k,ky:.8,ky1:.2,l:.15,c:c.col,hold:.3,z:1});FX.add({s:'lens',x:x-cos(r)*30,y:y-sin(r)*30,r,k0:.7*k,k1:1.2*k,ky:1.1,ky1:.15,l:.1,c:c.hot,hold:.5,z:1});for(let i=0;i<(sm?2:6);i++)FX.add({s:'line',x:x-cos(r)*rnd(20,150)+rnd(-6,6),y:y+rnd(-24,24),vx:cos(r)*rnd(260,700),vy:sin(r)*200,r,k0:rnd(.4,1),k1:.2,ky:1.4,dr:6,l:rnd(.1,.2),c:C_INK,a:.8,z:1})}
function limbFx(A,l,k){const[a,b]=limbAt(P.F.J,l),r=Math.atan2(b[1]-a[1],b[0]-a[0]),x=b[0],y=b[1]+b[2]*.24;FX.add({s:'lens',x:x-cos(r)*18,y:y-sin(r)*18,r,k0:.4*k,k1:.85*k,ky:1.5,ky1:.2,l:.10,c:HX('#eafff4'),hold:.5,z:1});FX.add({s:'jet'+(rnd(0,3)|0),x:x-cos(r)*70*k,y:y-sin(r)*70*k,r,k0:.3*k,k1:.55*k,ky:.8,ky1:.25,l:.13,c:HX('#20302c'),hold:.3,z:1})}
function strikeStep(h){const a=P.act,A=a.A,F=P.F,t=a.t,w=run.w,on1=t>=A.a&&t<=A.b,on2=A.a2!==undefined&&t>=A.a2&&t<=A.b2,on=on1||on2;
 // the stroke cuts the air a little before it bites
 if(!a.wh&&t>=A.a-.035){a.wh=1;if(A.cast)SND.play('paper',.5,1.1,pan(P.x));else SND.play(A.heavy>1?'wh':A.thrust?'th':'wl',A.heavy>1?.8:.55,w==='pan'?1.25:w==='dou'||w==='yin'?.82:w==='quan'?1.2:w==='shan'?1.12:1,pan(P.x));if(w==='shan'&&!A.cast)SND.play('paper',.35,1.3,pan(P.x))}if(A.a2&&a.wh===1&&t>=A.a2-.035){a.wh=2;SND.play('wh',.85,.92,pan(P.x))}
 const tw=t>=A.a-.012&&t<=A.b+.018||A.a2!==undefined&&t>=A.a2-.012&&t<=A.b2+.018,rib=!A.cast&&w!=='bian';
 if(tw&&!a.tr){a.tr=1;if(rib){const o={ttl:A.ttl||.19,...penInk()};P.tr.begin(o);if(A.both)P.tr2.begin(o)}}else if(!tw&&a.tr){a.tr=0;P.tr.end();P.tr2.end()}
 const J=F.J,lb=A.limb&&(A.limb==='B'?(a.sub%2===0||a.w?'R':'L'):A.limb),[l0,l1]=A.limb?limbAt(J,lb):[null,null],tip=A.limb?l1:w==='bian'&&F.wpts?F.wpts[18]:J.tip,px=a.px??tip[0],py=a.py??tip[1]+tip[2]*.24,tx=tip[0],ty=tip[1]+tip[2]*.24;a.px=tx;a.py=ty;
 if(a.tr&&rib&&!A.thrust){if(A.limb){if(A.limb!=='B')P.tr.add(l0,ext_(l0,l1,.55),T)}else{P.tr.add(J.haR,tip,T);if(A.both){const l=(PENS[F.pen].b+PENS[F.pen].L);P.tr2.add(J.haL,[J.haL[0]+F.ld[0]*l,J.haL[1]+F.ld[1]*l,J.haL[2]+F.ld[2]*l],T)}}}
 if(A.thrust&&on&&!A.multi&&!a.fx){a.fx=1;thrustFx(A)}
 if(on2&&a.w!==1){a.w=1;a.hit.clear();a.fx=0;if(A.limb)limbFx(A,'R',1.5)}
 if(on1&&!a.e1){a.e1=1;opening(a,A)}
 if(A.multi&&on1){let n=0;for(const m of A.multi)if(t>=m)n++;if(n-1>a.sub){a.sub=n-1;a.hit.clear();if(A.thrust)thrustFx(A,1);if(A.limb)limbFx(A,a.sub%2===0?'R':'L',.7);if(A.waves)wave_(P.f,14+a.sub*4,38+a.sub*9,{sp:1,r0:a.sub%2?.3:-.25,vx:640+a.sub*40});if(n>1)SND.play('wl',.4,1.15,pan(P.x))}}
 if(A.wave&&on&&!a[`v${a.w}`]&&t>=(on2?A.a2:A.a)+.03){a[`v${a.w}`]=1;wave_(P.f,on2?18:10,on2?54:40,{vx:on2?760:690,hv:on2?1:0,r0:on2?.35:A.id==='F2'?-.3:.25})}
 if(A.ring&&a.sub>=0&&!a[`g${a.sub}`]){a[`g${a.sub}`]=1;for(let i=0;i<5;i++){const q=(i/5-.5)*2.2+(P.f<0?PI:0);shots.push({k:'wave',own:1,x:P.x+cos(q)*40,y:P.y-54+sin(q)*30,vx:cos(q)*560,vy:sin(q)*560,r:26,t:0,l:.42,d:7,hit:new Set(),f:1,ro:q})}}
 if(A.shock&&!a.sh&&t>=(A.a2??A.a)+.02){a.sh=1;const s=A.shock>1;shots.push({k:'palm',own:1,x:P.x+P.f*62,y:P.y-52,vx:P.f*(s?1250:950),vy:0,r:s?58:46,t:0,l:s?.26:.18,d:s?26:15,hv:s?2:1,hit:new Set(),f:P.f,sp:a.sp});SND.play('boom',s?.7:.45,1.3,pan(P.x));FX.ring(P.x+P.f*70,P.y-50,s?230:140,s?26:16,.3)}
 if(A.snap&&!a.sn&&t>=A.snap){a.sn=1;SND.play('crack',A.crack?1:.7,A.crack?.85:1,pan(tx),.2);FX.add({s:'star',x:tx,y:ty,k0:.3,k1:A.crack?1:.6,l:.1,c:C_WHITE,r:rnd(0,3),hold:.4,z:2});FX.ring(tx,ty,A.crack?130:70,A.crack?16:8,.2);if(A.crack)around(tx,ty,72,(e,p)=>{if(!a.hit.has(e)){a.hit.add(e);land_(e,A,p[0],p[1],P.f>0?0:PI,(p[3]??1)*.7,{tip:1})}})}
 if(A.fire&&tw&&Math.random()<h*150){const k=rnd(.7,1.05);FX.add({s:'flame'+(rnd(0,2)|0),x:lp(J.haR[0],tx,k),y:lp(J.haR[1],ty,k),vx:rnd(-30,30),vy:-rnd(40,170),k0:rnd(.28,.55),k1:.06,l:rnd(.22,.5),c:HX(any(['#ff6a2a','#ffb03a','#e02a1a'])),ad:0x90000000,r:rnd(-.4,.4),z:Math.random()<.5?0:1})}
 if(on){const S=weaponSegs(A),rad=A.limb?22:w==='dou'||w==='yin'?30:w==='bian'?15:20,R_=rngOf(A),st_=!A.cast&&S.some(([s,q])=>parkHit(s[0],s[1],q[0]+P.f*20,q[1],A.heavy>1?2:1)),back=A.big||A.low,mid=(on2?(A.a2+A.b2)/2:A.multi?(A.multi[max(0,a.sub)]||A.a)+.02:A.snap?min(A.snap,A.b):(A.a+A.b)/2)-.01;
  for(const e of foes.slice()){if(e.dead||e.hid||a.hit.has(e))continue;let bx=null;for(const p of e.parts()){for(const[s,q]of S){const x0=lp(s[0],q[0],.12),y0=lp(s[1]+s[2]*.24,q[1]+q[2]*.24,.12),x1=q[0]+(q[0]-s[0])*.10,y1=q[1]+q[2]*.24+(q[1]-s[1])*.10,dx=x1-x0,dy=y1-y0,k=cl(((p[0]-x0)*dx+(p[1]-y0)*dy)/(dx*dx+dy*dy||1)),X=x0+dx*k,Y=y0+dy*k;if(Math.hypot(p[0]-X,p[1]-Y)<p[2]+rad){bx=[lp(X,p[0],.55),lp(Y,p[1],.55),p[3]??1];break}}if(bx)break;
    // the middle of the swing is generous: what stands in the arc is in the stroke
    if(t>=mid&&!A.cast&&inArc(p,P.x,P.y,P.f,A,R_)){bx=[P.x+P.f*min(abs(p[0]-P.x),R_)*sgn((p[0]-P.x)*P.f||1),p[1],p[3]??1];break}}
   if(bx){a.hit.add(e);let g=Math.atan2(ty-py,tx-px);if(Math.hypot(tx-px,ty-py)<3||A.thrust||w==='bian')g=A.thrust||w==='bian'?(P.f>0?0:PI)+rnd(-.15,.15):P.f>0?.5:PI-.5;land_(e,A,bx[0],bx[1],g,bx[2],{multi:!!A.multi,tip:w==='bian'&&abs(bx[0]-P.x)>126});if(A.air&&!A.rise){P.vy=-120;P.hang=.22}if(A.plunge)break}}
  for(const s of shots)if(!s.own&&(s.cut_||DEFL.test(s.k))&&Math.hypot(s.x-P.x-P.f*50,s.y-P.y+50)<(w==='bian'?170:128))(s.cut_||deflect)(s);mow(P.x+(back?0:P.f*60),P.y,back?120:92)}
 if(A.slam&&!a.sl&&t>=(A.a2!==undefined?A.b2:A.b)-.012&&P.gr){a.sl=1;const big=w==='dou'||w==='yin',s=A.slam>1||big?1.25:.85,x=cl(tx,P.x-160,P.x+160),y=colY(x)??P.y,Y=P.on?P.on.y:abs(y-P.y)<70?y:P.y;slam(x,Y,s,big?(A.dmg2||A.dmg)*(w==='yin'?.7:1):14);if(A.stamp)zone('seal',x,Y,A.stamp>1?66:44,A.stamp>1?3:1.8);if(A.rift)shots.push({k:'rift',own:1,x:x+P.f*20,y:Y,vx:P.f*700,vy:0,r:40,t:0,l:.62,d:26,hit:new Set(),f:P.f})}
 if(A.fire===2&&!a.pl&&t>=A.a+.05){a.pl=1;for(let i=0;i<3;i++)shots.push({k:'pillar',own:1,x:P.x+P.f*(110+i*74),y:P.y,vx:0,vy:0,r:36,t:-.07*i,l:.5,d:13,hit:new Set()})}}
/* a blow comes back */
const DEFL=/^(orb|arrow|hex|ff|quill|glob|brn|hao|lei)$/;
function deflect(s){s.own=1;const t=s.src&&!s.src.dead?s.src:boss||foes.filter(e=>!e.dead).sort((a,b)=>abs(a.x-s.x)-abs(b.x-s.x))[0],an=t?Math.atan2(t.y-t.cy-s.y,t.x-s.x):P.f>0?0:PI,v=s.k==='arrow'?1150:860;s.vx=cos(an)*v;s.vy=sin(an)*v;s.d=30;s.hit=new Set();s.t=0;s.l=max(s.l,1.4);s.g=0;s.hm=0;P.hs=.06;clashFx(s.x,s.y,an);SND.play('clash',.75,1.15,pan(s.x),.3);SND.play('chime',.3,1.7);shove(cos(an),sin(an),1);FX.say(s.x,s.y-24,'回锋',1,.8);addCombo();rage(4)}
/* the ground takes the blow */
function slam(x,y,s,d,o={}){if(!o.foe)parkHit(x-70*s,y-30,x+70*s,y+12,2);for(const e of foes)if(e.hid&&e.B.dig&&!e.dead)e.B.dig(e,x,y,s);slamFx(x,y,s,{c:run.w==='zhu'&&!o.foe?HX('#8e1a10'):C_INK});shove(0,1,s>1.1?3:2);SND.play('quake',.55+.3*s,s>1.1?.9:1.12,pan(x),.5);SND.duck(.6);mow(x,y,150*s);if(o.foe)return;for(const e of foes.slice()){if(e.dead||e.hid||P.act&&P.act.hit.has(e))continue;for(const p of e.parts())if(abs(p[0]-x)<128*s+p[2]&&abs(p[1]-y+36)<104+p[2]){if(P.act)P.act.hit.add(e);land_(e,{heavy:1,kb:[240,-420],dmg:d,stamp:P.act&&P.act.A.stamp?1:0},p[0],p[1],-PI/2,(p[3]??1)*.7,{dmg:d});break}}}
/* tufts bow to the wind of a stroke, and those under the edge are mown */
function mow(x,y,r){for(const t of L.tf){const dx=t.x-x;if(abs(dx)<r&&abs(t.y-y)<40){t.v+=sgn(dx)*rnd(5,11);if(!t.cut&&abs(dx)<r*.85&&Math.random()<.45){t.cut=1;if(Math.random()<.5)FX.leaf(t.x,t.y-14,L.b,1)}}}}
/* ---- leaving, guarding, changing hands ---- */
function dodge(mv){const F=P.F;P.tr.end();P.tr2.end();if(mv&&mv!==P.f)face(mv);P.ci=0;P.chg=0;P.wim=.22;if(!P.gr){P.adc++;begin('AD',{bk:46});P.vy=0;P.inv=max(P.inv,.22);P.hang=0;SND.play('roll',.6,1.25,pan(P.x));SND.play('wl',.5,1.3,pan(P.x));FX.add({s:'ring',x:P.x,y:P.y-46,k0:.14,k1:.6,ky:1,l:.2,a:.7,z:0});for(let i=0;i<7;i++)FX.add({s:'line',x:P.x-P.f*rnd(0,40),y:P.y-rnd(16,84),vx:-P.f*rnd(80,360),k0:rnd(.5,1.2),k1:.2,ky:rnd(1,2),l:.2,c:C_INK,a:.7,z:0})}
 else{begin('roll',{bk:40});P.rollC=.58*(1-.01*bv('k3'));P.inv=.33;SND.play('roll',.7,1,pan(P.x));FX.dust(P.x,P.y,-P.f,5,1);P.vy=0}
 SND.play('cloth',.4);relRoll();if(bl('i3'))zone('frost',P.x,null,40,1,16*epow(),{fuse:.5,fr:bv('i3')});if(bl('m3'))shade(P.x,P.y,P.f,bl('xkm')?2:1,.01*bv('m3'),4)}
function startGuard(fresh){const F=P.F,A=MO['GD_'+run.w]||MO.GD;P.tr.end();P.tr2.end();P.os=null;P.act={n:'GD',A,t:fresh?0:.5,hit:new Set(),k:1,w:0};F.play(A,46);if(fresh){SND.play('cloth',.35,1.2);SND.play('wood',.18,1.4)}P.q=null;P.sp=0}
/* the other weapon, and with it a stroke nobody expects */
function doSwap(){const a=P.act,mid=a&&a.A.a!==undefined;run.si=1-run.si;run.w=cw().w;P.act=null;P.tr.end();P.tr2.end();setPen();P.swc=.34;P.sww=3;P.ci=0;const t=nearest(P.x+P.f*70,P.y-50,270);SND.play('cut',.45,1.25);SND.play('cloth',.4,1.2);FX.add({s:'ring',x:P.x,y:P.y-50,k0:.2,k1:.75,l:.2,a:.8,z:0});FX.say(P.x,P.y-124,WPN[run.w].n,0,.85);save.seen.sw=1;if(mid)run.nsw=(run.nsw||0)+1;if(bl('z5')&&t)zap(t,bv('z5')*epow(),3);
 if(P.gr&&(t||mid)){if(t&&sgn(t.x-P.x)!==P.f&&!mvx())face(sgn(t.x-P.x));begin(KIT[run.w].in,{swp:1,bk:44});P.inv=max(P.inv,.18);P.wim=.18}else if(!P.gr)P.ac=min(P.ac,1);else begin('pick',{bk:34,keep:1})}
/* ---- one tick of the painter ---- */
/* while a ring is shut its shafts are shut too: nobody climbs out of a fight */
function lid(){const q=L.cur;if(!q||!q.up)return;const Y=q.y-HEAD+96;if(P.y<Y&&P.y>q.y-HEAD-SHW&&q.up.some(x=>abs(P.x-x)<SHW/2+24)){P.y=Y;if(P.vy<0)P.vy=0;return 1}}
function heroStep(h){P.ih=max(0,(P.ih||0)-h);const F=P.F,w=I;w.ut+=h;P.inv-=h;P.rollC-=h;P.drop-=h;P.focus-=h;P.hurt-=h;P.ct-=h;P.cr-=h;P.gsp-=h;P.sww-=h;P.wine>0&&relTipsy(h);P.swc-=h;P.flow-=h;P.i7-=h;P.wim-=h;if(P.ct<=0&&!P.act)P.ci=0;P.rallyT-=h;if(P.rallyT<0&&P.rally>0)P.rally=max(0,P.rally-h*30);if((P.pgT-=h)<0&&P.pg>0)P.pg=max(0,P.pg-h*42);if(comboT>0&&(comboT-=h)<=0)combo=0;for(const s of P.strokes)s.t+=h;P.strokes=P.strokes.filter(s=>s.t<2.2);if(P.rank&&(P.rank.t+=h)>1.6)P.rank=null;run.ink=min(maxInk(),run.ink+2*(bl('m7')?1.5:1)*h);
 for(const q of run.ws)if(q.cd>0&&(q.cd-=h)<=0){q.cd=0;if(q===cw()){SND.play('chime',.35,1.8);F.flash=max(F.flash,.35)}}
 if(P.rg>0){P.rg-=h;run.rage=max(0,100*P.rg/P.rgm);P.wim=max(P.wim,.1);if(bl('z7')&&(P.rgz-=h)<0){P.rgz=.6;const t=foes.filter(e=>alive(e)&&abs(e.x-P.x)<460&&abs(e.y-P.y)<260);if(t.length){const e=any(t);thunder(e.x,e.y,bv('z7')*epow())}}if(P.rg<=0){P.rg=0;run.rage=0;SND.play('slow',.5,.8)}}
 if(P.dead){P.deadT+=h;walk(P,h,12);if(P.gr)P.vx*=Math.exp(-7*h);F.pose(h);F.fopen=0;F.update(h,P.x,P.y,P.f,F.T,{wind:14});return}
 if(P.act&&P.act.n==='EX')return execStep(h);
 if(P.act&&P.act.n==='VINE')return vineTick(h);
 // buttons remember themselves for a moment
 w.jmp-=h;w.roll-=h;w.act-=h;w.gp-=h;w.sp-=h;w.sw-=h;w.rg-=h;if(P.q)P.q.t-=h;if(w.atk){w.atk=0;P.q={t:.26}}if(P.q&&P.q.t<=0)P.q=null;
 const a=P.act,mv=mvx(),A=a&&a.A,n=a&&a.n,strk=A&&A.a!==undefined,as=strk?aspd():1;if(a)a.t+=h*as;
 const biting=strk&&a.t>=A.a-.015&&a.t<=(A.b2??A.b)&&A.b<8,held=P.hurt>0||n==='climb'||n==='PL'||n==='GK'||n==='ZIP'||n==='RG'&&a.t<.34;
 /* leave: roll, or dash in the air, out of nearly anything */
 if(w.roll>0&&!held&&(P.gr?(P.rollC<=0&&n!=='roll'||P.r2>0&&(n!=='roll'||a.t>.22)):P.adc<1+(bl('k7')?1:0)+(rl('hu')?1:0)&&n!=='AD')){w.roll=0;if(P.gr){P.r2=P.rollC<=0&&bl('k3')?1:0}dodge(mv)}
 /* guard; pressed at the last instant it throws the blow back */
 else if((w.gp>0||w.grd&&(!a||n==='land'))&&!held&&!biting&&n!=='GD'&&!(n==='roll'&&a.t<.24)&&n!=='AD'&&!(n==='GP'&&a.t<.1)){const fresh=w.gp>0;w.gp=0;const t=nearest(P.x,P.y-50,240,e=>e.act);if(mv&&mv!==P.f)face(mv);else if(!mv&&t&&sgn(t.x-P.x)!==P.f)face(sgn(t.x-P.x));startGuard(fresh);if(fresh){if(P.gsp>0)P.gsp=.45;else P.gsp=.40}}
 else if(w.jmp>0&&P.hurt<=0&&(!a||n==='climb'&&a.lip&&a.t>.05||n==='roll'&&a.t>.26||n==='GD'||n==='AD'&&a.t>.12||strk&&!A.plunge&&(a.hit.size&&a.t>A.a+.05||a.t>=(A.link||A.free||9))||a.g==='CH'||n==='land'||n==='pick'||n==='GP'||n==='CA'&&a.t>.3)){
  const head=!P.gr&&P.vy>-60?foes.find(e=>alive(e)&&abs(e.x-P.x)<e.r+32&&P.y>e.y-e.cy*2-48&&P.y<e.y-e.cy*.9):null;
  if(w.d&&P.on&&P.gr&&!(lock&&P.on.hole)){P.drop=.24;P.y+=8;P.gr=false;P.jumped=1;w.jmp=0;P.act=null}
  else if(head){run.nst=(run.nst||0)+1;w.jmp=0;P.act=null;P.tr.end();P.tr2.end();P.vy=-640;P.air=0;P.ac=0;P.adc=0;P.jumped=1;P.os={A:MO.flip,t:0};F.play(MO.flip,40);P.loc='air';eb(head,9*epow(),{lv:0,stag:2.4});if(head.F)head.F.kick({y:-420,cP:300,nP:500});else if(head.sq)head.sq.v-=5;head.hs=.09;P.hs=.05;FX.ring(P.x,P.y,110,14,.26);FX.dust(P.x,P.y,1,3,.9);FX.dust(P.x,P.y,-1,3,.9);SND.play('hm',.7,1.2,pan(P.x));SND.play('jump',.6,1.3);FX.say(P.x,P.y-60,'踏',4,.9);addCombo();rage(3)}
  else if(P.gr||P.coy>0||P.wsl>0||P.air<1+(rl('kun')?1:0)){const wj=!P.gr&&P.coy<=0&&P.wsl>0,dj=!wj&&!(P.gr||P.coy>0);if(a){P.act=null;P.tr.end();P.tr2.end()}if(wj){face(-P.wd_);P.vx=P.f*400;P.vy=-650;P.wjt=.14;P.adc=0;FX.dust(P.x-P.f*14,P.y-30,P.f,4,.9)}else{P.vy=dj?-630:-705;if(dj){P.air++;P.ac=min(P.ac,1);FX.add({s:'ring',x:P.x,y:P.y-2,k0:.12,k1:.52,ky:.34,l:.26,a:.8,z:0});FX.dust(P.x,P.y,1,2,.7);FX.dust(P.x,P.y,-1,2,.7)}else{FX.dust(P.x,P.y,1,3,.9);FX.dust(P.x,P.y,-1,3,.9)}}P.gr=false;P.jumped=1;P.coy=0;P.on=null;w.jmp=0;P.os=dj?{A:MO.flip,t:0}:null;if(dj)F.play(MO.flip,34);else{F.blend(30);F.kick({y:180,cP:-160,sq:1.6})}P.loc='air';P.w0=0;SND.play('jump',.5,dj?1.2:1,pan(P.x))}}
 else if(w.rg>0&&!held&&(P.rg>0?P.rgm-P.rg>.5&&(ready()||!biting):run.rage>=100&&!biting)){w.rg=0;P.rg>0?closing():wild()}
 else if(w.sw>0&&run.ws.length>1&&P.swc<=0&&!held&&(!a||ready()||strk&&!A.plunge&&(a.hit.size&&a.t>A.a+.04||a.t>(A.b2??A.b))||n==='GP')){w.sw=0;doSwap()}
 else if(w.sp>0&&!held&&(ready()||strk&&!A.plunge&&a.hit.size&&a.t>(A.b2??A.b)||n==='GP')){if(cw().cd>0){w.sp=0;SND.play('wood',.3,.7);P.nocd=.4}else if(P.gr||AIRART.has(run.w)){w.sp=0;special()}}
 else if(w.drk>0){const no=run.flask<1?'葫芦空了':run.hp>=maxHp()?'血是满的，这一口先留着':'';if(no){w.drk=0;tip(no,1.4);SND.play('wood',.3,.7)}else if(P.gr&&(!a||ready()||a.g==='CH')){w.drk=0;run.flask--;begin('drink',{bk:24});SND.play('gulp',.8)}else w.drk=max(0,w.drk-h*1.25)}
 const b=P.act,B=b&&b.A,bn=b&&b.n;
 /* strokes */
 if(P.q&&P.hurt<=0&&bn!=='climb'&&bn!=='GK'&&bn!=='ZIP'){const X=P.gr&&(!b||ready()||bn==='GP'||bn==='roll'&&b.t>.1)?execT():null;if(X){startExec(X);return execStep(h)}
  if(!b||bn==='land'||bn==='pick')attack();else if(bn==='roll'){if(b.t>.10){P.q=null;P.inv=max(P.inv,.10);const c=P.focus>0;begin(kitOf(c?'CR':'RL'),{keep:0,g:'RL'});if(c)FX.say(P.x,P.y-124,'反击',1,1.1)}}else if(bn==='AD'){if(b.t>.09){P.ac=min(P.ac,2);attack()}}else if(bn==='GD'){if(b.t>.05)attack()}else if(!B.plunge&&b.g!=='CH'&&ready())attack()}
 /* hold to draw breath, let go to cut */
 if(w.hold&&P.gr&&P.hurt<=0){P.sp+=h;const c=P.act;if(P.sp>.30&&(!c||c.A.link!==undefined&&c.t>=c.A.link&&c.g!=='CR')&&!mv){begin(kitOf('CH'),{g:'CH'});P.chg=0;SND.play('charge',.5)}}else if(!w.hold)P.sp=0;
 if(P.act&&P.act.g==='CH'){P.chg+=h*as*(P.rg>0?1.4:1);const c=cl(P.chg/.55);if(Math.random()<h*70*c){const q=rnd(0,TAU),r=rnd(50,120);FX.add({s:'drop',x:P.x+cos(q)*r,y:P.y-48+sin(q)*r,vx:-cos(q)*r*3.4,vy:-sin(q)*r*3.4,k0:rnd(.14,.3),k1:.04,l:.26,vel:1,c:Math.random()<.3?C_GOLD:C_INK,z:1})}if(c>=1&&!P.act.full){P.act.full=1;F.flash=.8;SND.play('chime',.6,1.35);FX.ring(P.x,P.y-50,100,10,.25);FX.add({s:'star',x:F.J.tip[0],y:F.J.tip[1],k0:.4,k1:.9,l:.16,c:C_WHITE,z:2})}if(mv&&mv!==P.f)face(mv);if(!w.hold||!P.gr){P.sp=0;if(c>.4){const n=kitOf('CR'),M_=MO[n];begin(n,{keep:1,chg:c,g:'CR',A:c>=1?{...M_,dmg:M_.dmg*1.6,heavy:3}:M_});P.inv=.22;SND.play('wh',.9,1.1,pan(P.x))}else{P.act=null;P.ci=0;attack()}P.chg=0}}
 const c=P.act,C=c&&c.A;
 /* speed */
 let g=1900,cs=c&&C.a!==undefined;const run_=P.rg>0?1.12:1;if(c){if(c.n==='roll'){const v=c.t<.30?640:lp(640,300,ss(.30,.46,c.t));P.vx=P.f*v*(bl('k3')?1.08:1);if(Math.random()<h*46)FX.add({s:'puff'+(rnd(0,3)|0),x:P.x-P.f*12,y:P.y-rnd(8,46),k0:.14,k1:.38,l:.26,a:.55,c:C_SOFT,z:0});if(bl('f3')&&(P.ftr=(P.ftr||0)-h)<0){P.ftr=.07;zone('fire',P.x,P.y,26,2.4,bv('f3'))}if(c.t>=C.d||c.t>.36&&(mv||w.jmp>0||w.grd)){P.act=null;P.loc='';F.blend(24)}}
   else if(c.n==='AD'){const v=c.t<.17?760:lp(760,320,ss(.17,.28,c.t));P.vx=P.f*v;P.vy=c.t<.17?0:P.vy;if(c.t<.17)g=0;if(c.t>=C.d||P.gr){P.act=null;P.loc='';F.blend(22)}}
   else if(c.n==='GD'){P.vx*=Math.exp(-9*h);if(!w.grd&&c.t>.20||c.t>=.5&&!w.grd){P.act=null;P.loc='';F.blend(24)}}
   else if(c.n==='ZIP'){zipStep(c,h);g=0}
   else if(cs){const v=vel(C,c.t)*c.k*P.f*as;if(C.air){P.vx=lp(P.vx,v+mv*60,min(1,h*16))}else if(C.plunge){P.vx*=Math.exp(-6*h);if(c.t<.13)P.vy=-60;else{P.vy=max(P.vy,980);P.inv=max(P.inv,.05)}}else if(P.gr)P.vx=v;else P.vx=lp(P.vx,v,min(1,h*10));if(C.iai&&c.t<.15&&Math.random()<h*240)FX.add({s:'line',x:P.x-P.f*rnd(0,60),y:P.y-rnd(16,84),vx:-P.f*rnd(60,300),k0:rnd(.8,1.7),k1:.3,ky:rnd(1,2.4),l:.2,c:C_INK,a:.8,z:0})}
   else if(c.n==='hurt'){if(P.gr)P.vx*=Math.exp(-6*h);if(P.hurt<=0){P.act=null;P.loc='';F.blend(20)}}
   else if(c.lip)lipStep(c,h);
   else if(c.n==='climb'){const u=cl(c.t/.20),e=u*u*(3-2*u);P.x=lp(c.x0,c.x1,ss(.35,1,u));P.y=lp(c.y0,c.y1,ss(0,.75,u));P.vx=P.vy=0;P.gr=u>=1;if(u>=1){P.act=null;P.loc='';P.safe=[P.x,P.y];F.blend(20)}}
   else{P.vx*=Math.exp(-9*h);if(c.n==='drink'){if(c.t>.40&&!c.dn){c.dn=1;run.hp=min(maxHp(),run.hp+maxHp()*.32);if(rl('sheng'))relWine();P.rally=0;SND.play('magic',.5,1.3);for(let i=0;i<16;i++)FX.add({s:'dot',x:P.x+rnd(-24,24),y:P.y-rnd(0,70),vy:-rnd(40,130),k0:rnd(.1,.26),k1:.02,l:rnd(.4,.9),c:HX('#3f9c86'),z:1})}}else if(c.n==='CA'&&c.t>.17&&!c.dn){c.dn=1;artCast(c)}else if(c.n==='RG'&&c.t>.21&&!c.dn){c.dn=1;wildBurst()}if(c.t>=C.d&&c.g!=='CH'){P.act=null;P.loc='';F.blend(20)}else if(C.free&&c.t>=C.free&&(mv||w.jmp>0)&&c.g!=='CH')endAct(1)}}
 else if(P.wjt>0)P.wjt-=h;else{const top=345*run_,ac=P.gr?(mv?(sgn(P.vx)!==mv?30:22):17):10;P.vx+=(mv*top-P.vx)*min(1,h*ac);if(!mv&&abs(P.vx)<9)P.vx=0;if(mv&&mv!==P.f){const fast=abs(P.vx)>210&&P.gr;face(mv);if(fast){FX.dust(P.x,P.y,-mv,4,.8);SND.play('step',.5)}}}
 if(P.hang>0){P.hang-=h;g=P.vy>-40?260:900}else if(!P.gr&&abs(P.vy)<90&&w.jh)g=min(g,1150);
 const glide=run.w==='shan'&&w.jh&&!P.gr&&!P.act&&P.vy>120;if(glide){P.vy=min(P.vy,135);if(Math.random()<h*14)FX.add({s:'line',x:P.x+rnd(-24,24),y:P.y-rnd(20,90),vy:-120,r:PI/2,k0:.4,k1:.2,l:.3,a:.5,c:C_SOFT,z:0})}
 /* footing */
 P.wsl-=h;if(!(c&&c.n==='climb')){P.coy=P.gr?.10:P.coy-h;brink(h,mv,cs);const g0=P.gr&&!P.jumped,o0=P.on,y0=P.y,x0=P.x;walk(P,h,13,{g});if(g0&&!P.gr){const s=sgn(P.vx)||P.f;let e=x0;for(let i=0;i<10&&footAt(e+s*2,y0);i++)e+=s*2;P.sl={q:o0,s,e,y:y0};P.slp=c?.5:.14}if(P.gr){if(P.land>0){P.air=0;P.ac=0;P.adc=0;const hard=P.land>760;relLand(P.land);if(c&&C.plunge){P.act=null;P.tr.end();slam(P.x+P.f*22,P.y,1.05,28);begin('PE',{bk:60,keep:1});P.inv=.18}else if(P.land>150){FX.dust(P.x,P.y,1,hard?4:2,hard?1.2:.8);FX.dust(P.x,P.y,-1,hard?4:2,hard?1.2:.8);SND.play('land',hard?.7:.35,hard?.9:1.15,pan(P.x));if(c&&C.air)endAct(mv);else if(!P.act){if(mv){F.blend(30);F.kick({y:-P.land*.30,cP:P.land*.16,sq:-P.land*.0022});P.os=null;P.loc=''}else{P.os={A:hard?MO.hard:MO.land,t:0};F.play(P.os.A,60)}}}}if(!P.on&&!lockEdge()&&!(L.out&&L.out[Math.floor(P.x/COL)]&&P.y<L.co[Math.floor(P.x/COL)][1]+8))P.safe=[P.x,P.y];P.noq=null}
  else if(!P.act&&P.hurt<=0){const o=lipNear(mv);if(o)catchLip(o)}
  // a wall in the way: catch the lip, or slide
  if(P.wall&&!P.gr&&mv===P.wall&&!cs&&!(P.act&&/roll|AD|ZIP|GD/.test(P.act.n))){const t0_=colY(P.x+P.wall*26),t=t0_!==null&&ceil_(P.x+P.wall*26,t0_)<t0_-TALL&&ceil_(P.x,P.y)<t0_-TALL+8?t0_:t0_===null?null:-1e5;if(t!==null&&t>-9e4&&!P.act&&!I.d&&P.y-t>62&&P.y-t<104&&P.vy>-120&&P.vy<760)catchLip({q:null,s:P.wall,e:P.x+P.wall*14,d:P.y-t,y:t});else if(t!==null&&t>-9e4&&!(P.act&&P.act.n==='climb')&&P.y-t<=62&&P.y-t>14&&P.vy>-420){P.act={n:'climb',A:MO.climb,t:0,x0:P.x,y0:P.y,x1:P.x+P.wall*28,y1:t,hit:new Set(),k:1,w:0};P.os=null;F.play(MO.climb,40);SND.play('cloth',.4)}else if(t0_!==null&&t0_>-9e4&&P.y-t0_>=104&&P.vy>-60){P.wsl=.12;P.wd_=P.wall;if(P.vy>140)P.vy=140;if(Math.random()<h*26)FX.dust(P.x+P.wall*13,P.y-rnd(10,60),-P.wall,1,.6)}}}
 if(P.y>pitY(P.x,P.y)||P.y>L.y1+260){run.hp-=12*df().dmg**.5;PST.hurt=1;run.by='pit';combo=0;P.act=null;P.os=null;if(run.hp<=0){run.hp=0;P.dead=1;P.deadT=0;slowmo(.25,.8)}const d=footAt(P.safe[0]-40,P.safe[1])?-40:40,q=footAt(P.safe[0]+d,P.safe[1])?d:0;P.x=P.safe[0]+q*.6;P.y=P.safe[1]-4;P.act=null;P.vx=P.vy=0;P.gr=true;P.inv=1;FX.ink(P.x,P.y-40,-PI/2,18,420,{sp:2});SND.play('splat',.8);for(const k of F.cl)k.reset();F.wh=[];F.x=P.x;F.y=P.y;if(P.dead)F.play(MO.dead)}
 if(lock&&!(P.act&&P.act.n==='EX'))P.x=cl(P.x,lock[0]+14,lock[1]-14);lid();
 /* body language */
 const S=P.act,TT=F.T;armOpen(F,S&&S.A,S?S.t:0);if(glide||S&&S.n==='GD'&&run.w==='shan'||S&&S.n==='CA')F.fopen=1;
 if(S){if(S.A.k)F.pose(h*(S.A.a!==undefined?as:1));if(S.n==='GD'&&!P.gr){airPose(OS_,P.vy);for(const i of LEGI)TT[i]=OS_[i]}if(S.A.a!==undefined){strikeStep(h);if(P.act===S){const go=S.A.free!==undefined&&S.t>=S.A.free&&(mvx()||I.jmp>0||I.grd)&&!S.A.plunge;if(go)endAct(1);else if(S.t>=S.A.d)endAct(0)}}else if(S.n==='PE'&&S.t>=S.A.d)endAct(0)}
 else locomote(h,mv);
 {const c=P.act;F.grip=c&&c.lip?{x:c.gx,y:c.y1-1.5,z:-5,k:(c.d0>58?ss(0,.05,c.t):ss(.20,.24,c.t))*(1-ss(.36,.43,c.t))}:null}F.ong=P.gr?1:0;F.lift=P.gr&&!(P.act&&(P.act.A.a!==undefined||/roll|CA|RG/.test(P.act.n)))?1:0;F.tn_=P.rg>0?[1.12,.80+.1*sin(RT_*14),.78]:null;F.update(h,P.x,P.y,P.f,TT,{wind:16+L.b*6});if(F.flash>0&&!P.dead)F.flash=max(0,F.flash-h*7);P.tr.update(T);P.tr2.update(T);
 /* tufts part as he runs through */
 if(P.gr&&abs(P.vx)>60)for(const t of L.tf)if(abs(t.x-P.x)<22&&abs(t.y-P.y)<14)t.v+=P.vx*.05*h*60*.16}
const lockEdge=()=>{const a=colY(P.x-34),b=colY(P.x+34);return a===null||b===null||a>P.y+60||b>P.y+60||parkHot(P.x,P.y)};
function locomote(h,mv){const F=P.F,TT=F.T,v=abs(P.vx),S=stn();let k='';if(!P.gr)k=P.wsl>0?'wall':'air';else if(v>38&&(mv||v>120))k='run';else k='idle';
 if(k!==P.loc){const o=P.loc;P.loc=k;if(k==='run'){P.w0=0;if(o==='idle')P.ph=.92}F.blend(k==='run'?22:k==='air'?20:17);if(k==='idle'&&o==='run'&&P.lv_>250){P.os={A:MO.stop,t:0};F.play(MO.stop,30);FX.dust(P.x+P.f*18,P.y,P.f,3,.7);SND.play('step',.5)}else if(k==='run'&&P.os&&P.os.A!==MO.backF&&P.os.A!==MO.backB)P.os=null}
 {const q=k==='air'&&F.fopen?1:0;if(q!==(P.gln||0)){P.gln=q;F.blend(14)}}
 P.lv_=v;P.w0=min(1,P.w0+h*7);if(k==='run'){const p0=P.ph;P.ph=(P.ph+v*h/STRIDE)%1;const w=cl(v/300);runPose(TT,P.ph,w);if(S){const q=P.ph*TAU;setP(TT,S.run(TT,sin(q),cos(q),lp(.45,1,w)))}if((p0<.04&&P.ph>=.04)||(p0<.54&&P.ph>=.54)||p0>P.ph&&P.ph>.04){SND.play('step',.26,1,pan(P.x));if(v>250)FX.dust(P.x-P.f*4,P.y,-P.f,1,.62)}}else if(k==='air'){airPose(TT,P.vy);if(S)setP(TT,S.air);if(F.fopen)setP(TT,{aa:96,ar:27,wr:4,wt:-8,ax:0,ay:6,az:6,lx:-12,ly:14,lz:-18})}else if(k==='wall'){TT.set(MO.wall.k[0].p)}else{P.idle+=h;idlePose(TT,T,S?{p:S.idle}:undefined)}
 if(k==='air'&&P.os&&P.os.A===MO.flip){P.os.t+=h;F.at=P.os.t;sample(MO.flip,P.os.t,TT,F.st);if(P.os.t>=MO.flip.d){P.os=null;F.blend(20);P.loc=''}}
 else if(P.os){P.os.t+=h;const O=P.os;if(O.arms||k==='run'){const Q=OS_;sample(O.A,O.t,Q,F.st);for(const i of ARMS)TT[i]=Q[i]}else{sample(O.A,O.t,TT,F.st);if(S)for(const q of ARMK)TT[PX[q]]=S.idle[PX[q]]}if(O.t>=O.A.d||!P.gr&&O.A!==MO.backF&&O.A!==MO.backB){P.os=null;F.blend(18)}}}
const OS_=new Float32Array(NP),ARMS=['aa','ar','wr','wt','ax','ay','az','g','gw'].map(k=>PX[k]),LEGI=['px','py','pz','pp','qx','qy','qz','qp'].map(k=>PX[k]);
