'use strict';
/* ---- 葫芦: a mouthful from the gourd ----
   the gourd hops off his belt into the left hand, the cork goes, he tips it up. one whole second before the first of it is down: until then nothing is spent and
   nothing is healed. three swallows, each with its third of the good; a wipe of the mouth, and it hangs at his hip again. a roll or a guard breaks it off at any time.
   the button is held: let go before the first of it is down and it goes back unspent; let go later and the mouthful he has is the last */
const GOU={d:2.24,sip:1,gulp:[1,1.28,1.56],each:.24,heal:.32,free:1.86,off:[.10,2.02],lip:[.50,.76,1.76,1.92]};
/* one motion for every weapon: the weapon arm stays as this weapon is carried, everything else is the same */
const GOUA={};
function gouAct(){const w=P.F.away?'quan':run.w;if(GOUA[w])return GOUA[w];const I_=STN[w].idle,all={};PF.forEach((k,i)=>all[k]=I_[i]);
 return GOUA[w]=anim(GOU.d,[[0,{}],
  // a dip of the hip, and it jumps
  [.13,{y:all.y-2.6,hP:7,cP:13,nP:12,nY:26,cY:34,gw:0,lx:14,ly:-17,lz:7,la:-90,lt:10},'o'],
  [.30,{y:41,hP:2,cP:5,nP:5,lx:18,ly:-7,lz:5,la:-66},'io'],
  // thumb on the cork
  [.40,{ly:-5.5,lx:17,la:-52,nP:7},'io'],[.46,{ly:-8,la:-60},'o'],
  // up, and over
  [.76,{y:42.5,hP:-2,cP:-4,nP:-13,nY:30,lx:14,ly:12,lz:3,la:-16,lt:14},'io'],
  [1.0,{y:43.5,hP:-5,cP:-10,nP:-30,la:34},'io'],[1.62,{hP:-7,cP:-14,nP:-37,la:60},'io'],
  // down again; the back of the hand across the mouth
  [1.86,{y:41,hP:1,cP:3,nP:-1,la:-58,lx:13,ly:7,lz:7},'io'],[1.98,{nP:5,nR:3,lx:8,ly:6.5,lz:9,la:-70},'io'],
  [GOU.d,all,'io']],{from:all,free:GOU.free,link:GOU.free})}
const gouDrink=()=>begin('drink',{A:gouAct(),bk:24});
/* every tick, drinking or not: whatever breaks it off, the gourd still finds its way home */
function gouHand(h){const F=P.F,c=P.act,t=c&&c.n==='drink'&&!P.dead?c.t:-1,on=t>=GOU.off[0]&&t<GOU.off[1],L_=GOU.lip;F.gk=cl((F.gk||0)+(on?h/.17:-h/.16));const s=t<0?0:ss(L_[0],L_[1],t)*(1-ss(L_[2],L_[3],t));F.sip=t<0?max(0,(F.sip||0)-h/.10):s}
const gouTap=()=>tip(by('按住 Q 不放，才喝得到','按住「饮」不放，才喝得到','按住 [LT] 不放，才喝得到'),1.6);
function gouHeal(c,u){
 const cap=maxHp(),hp=run.hp+cap*GOU.heal*(u-(c.hl||0));c.hl=u;
 // Adding a mouthful frame by frame can leave a rounding error at full health.
 run.hp=hp>=cap-1e-9?cap:hp
}
function gouStep(c,h){const F=P.F,t=c.t;
 if(!I.dh)c.let=1;if(c.let&&(c.dn||0)<GOU.gulp.length&&(!c.dn||t>=GOU.gulp[c.dn-1]+GOU.each)){
  if(!c.dn)gouTap();
  else gouHeal(c,c.dn/GOU.gulp.length);
  P.act=null;P.loc='';F.blend(16);return
 }
 if(t>.12&&!c.k0){c.k0=1;SND.play('cloth',.4,1.25,pan(P.x))}if(t>.42&&!c.k1){c.k1=1;SND.play('tap',.55,1.7,pan(P.x));const p=gouLip(F);FX.add({s:'dot',x:p[0],y:p[1],vx:P.f*70,vy:-190,g:900,k0:.12,k1:.10,l:.34,c:HX('#6a3f22'),z:1})}
 GOU.gulp.forEach((g,i)=>{if(t<g||(c.dn||0)>i)return;c.dn=i+1;if(!i){run.flask--;P.rally=0}
  SND.play('gulp',.85,1+i*.09,pan(P.x));F.kick({nP:-150,cP:-60,y:46});const p=gouLip(F);for(let k=0;k<3;k++)FX.add({s:'drop',x:p[0],y:p[1]+4,vx:P.f*rnd(10,60),vy:-rnd(0,50),g:760,k0:rnd(.07,.13),k1:.03,l:rnd(.3,.5),c:HX('#c98a3a'),z:1});
  for(let k=0;k<7;k++)FX.add({s:'dot',x:P.x+rnd(-22,22),y:P.y-rnd(0,64),vy:-rnd(40,130),k0:rnd(.1,.24),k1:.02,l:rnd(.4,.9),c:HX('#3f9c86'),z:1})});
 if(c.dn){let u=0;for(const g of GOU.gulp)u+=ss(g,g+GOU.each,t)/GOU.gulp.length;gouHeal(c,u);if(u>=1&&!c.ok){c.ok=1;SND.play('magic',.5,1.3);FX.ring(P.x,P.y-50,86,8,.3);if(rl('sheng'))relWine()}}}
/* where the lip of it is */
const gouLip=F=>mad3(F.J.haL,F.ld,-9.4*F.sc);
/* what the left hand was holding goes through the belt meanwhile */
const gouOff=F=>{const q=ss(0,.6,F.gk||0),J=F.J,H=F.H,S=F.sc;if(!q)return J.haL;const p=mad3(J.hip,H.F,7.5*S,H.R,-5*S,H.U,2*S);return[0,1,2].map(c=>lp(J.haL[c],p[c],q))};
/* the gourd in the air or in the hand. e: how far from the belt. at the belt rig.js draws it as it always has */
function gouDraw(F,g,wx){const M=GL.M,J=F.J,C=F.C,S=F.sc,U=UVS,e=ss(0,1,F.gk),G=lp(1,1.5,e),up=sin(e*PI)*13*S,hp=[g[0]+wx*.8,g[1]+10.2*S,g[2]+1.8],o=[0,1,2].map(c=>lp(hp[c],J.haL[c],e)-(c===1?up:c===2?3.4*S*e:0)),D=nrm([0,1,2].map(c=>lp([0,1,0][c],F.ld[c],e))),X=nrm(crs(D,Math.abs(D[2])>.9?[0,1,0]:[0,0,1])),Y=crs(D,X);
 M.id=18;M.sp=.8;M.r=1;M.g=.72;M.b=.42;ball(mad3(o,D,-3.2*G*S),X,Y,D,2.9*G*S,U.gold,9);ball(mad3(o,D,(2.8*G+1.2*e)*S),X,Y,D,4.4*G*S,U.gold,10,1.04);
 for(const[i,k,r]of[[0,-4.6,1.9],[1,-6,1.25],[2,-7.4,1.15],[3,-7.9,1.6]]){pt(i,mad3(o,D,k*lp(.85,1.2,e)*S));RA[i]=RB[i]=r*S}frames(4,X[0],X[1],X[2]);loft(4,7,U.gold);
 M.r=.80;M.g=.16;M.b=.12;M.sp=.3;band_(o,D,-.9,.9,2.5*G,U.flat,S,19,9);const lag=cl(-F.wx*.02,-6,6);pt(0,mad3(o,Y,2.4*S));pt(1,[o[0]+lag*.4*S+1.6*S,o[1]+6*S,o[2]+3]);pt(2,[o[0]+(lag+sin(F.t*5)*1.4)*S,o[1]+13*S,o[2]+3]);RA[0]=RB[0]=.7*S;RA[1]=RB[1]=.6*S;RA[2]=RB[2]=1.5*S;frames(3,0,0,1);loft(3,5,U.flat);M.r=M.g=M.b=1}
