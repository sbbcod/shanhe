'use strict';
/* ---- ink, fire, frost, thunder: what each leaves on a body, and what happens when two of them meet ---- */
let zones=[],arcs=[],shades=[],ims=[];
const epow=()=>QM[cw().q]*(1+.05*pm('atk'))*(1+.32*(L?L.b:0)),cxy=e=>[e.x,e.y-e.cy];
const alive=e=>e&&!e.dead&&!e.hid&&e.st!=='spawn';
/* harm that does not come off an edge: it begins nothing further */
function eb(e,d,o={}){if(!alive(e))return null;const dir=o.dir??(sgn(e.x-P.x)||1),x=o.x??e.x,y=o.y??e.y-e.cy,r=e.hurt({dmg:max(1,Math.round(d*vuln(e))),dir,kx:(o.kx||0)*dir,ky:o.ky||0,lv:o.lv||0,x,y,ang:o.ang??0,launch:o.launch,stag:o.stag??.4,el:1,soft:!o.lv,fire:o.fire});if(!r||r.block)return null;run.dmg+=r.dmg;run.edmg=(run.edmg||0)+r.dmg;if(!o.mute)FX.num(x,y-e.r*.6,r.dmg,dir,0,o.nc);return r}
const vuln=e=>1+(e.B&&!e.B.boss&&!e.B.mini&&knows()?.12:0)+(e.soak>0&&bl('m1')?.01*bv('m1'):0)+((e.frost>0||e.frz>0||e.chl>0)&&bl('i6')?.01*bv('i6'):0);
/* everyone whose body lies within r of a point */
const around=(x,y,r,fn)=>{for(const e of foes.slice()){if(!alive(e))continue;for(const p of e.parts())if(Math.hypot(p[0]-x,p[1]-y)<r+p[2]){fn(e,p);break}}};
/* solid rock between two places: no reaching through a floor to the next one */
const thru_=(x0,y0,x1,y1)=>{const n=Math.ceil(Math.hypot(x1-x0,y1-y0)/20);for(let i=1;i<n;i++)if(inRock(lp(x0,x1,i/n),lp(y0,y1,i/n)))return true;return false};
const nearest=(x,y,r,ok)=>{let b=null,m=r;for(const e of foes){if(!alive(e)||ok&&!ok(e))continue;const d=Math.hypot(e.x-x,(e.y-e.cy-y)*1.2)-(e.B.big?e.r*.5:0);if(d<m){m=d;b=e}}return b};
/* ---- four marks ---- */
function soak(e,t=4.5){if(!alive(e))return;if(e.burn>0){e.soak=t;return blaze(e)}e.soak=max(e.soak,t)}
function ignite(e,t=2.6){if(!alive(e))return;if(e.soak>0)return blaze(e);if(e.frz>0||e.frost>=1)return steam(e);e.burn=max(e.burn,t+(bl('f7')?1:0))}
function chill(e,n){if(!(n>0)||!alive(e))return;if(e.burn>0){steam(e);return}if(e.frz>0)return;e.frost=(e.frost||0)+n;e.fct=3.4;if(e.frost>=3)freeze(e);else SND.play('ice',.18,1.5,pan(e.x))}
function freeze(e,t=1.7,rock=0){e.frost=0;e.rock=rock;const[x,y]=cxy(e);if(!rock){SND.play('ice',.8,1,pan(e.x),.15);iceFx(x,y,e.r/22)}if(e.B.boss||e.B.mini||e.k==='ox'){e.chl=2.8;e.po+=e.pm*.07;FX.say(x,y-e.cy-20,'滞',6,1);return}e.frz=t*(e.el?.65:1);if(e.act){e.act=null;e.tr&&e.tr.end&&e.tr.end()}if(e.F){e.F.draw=0;e.F.gl=0}if(e.st==='hurt')e.st='idle';FX.say(x,y-e.cy-14,rock?'定':'冻',rock?0:6,rock?1.2:.9)}
/* ---- six meetings ---- */
const met_=()=>run.nrx=(run.nrx||0)+1;
const once=e=>{if((e.rcd||0)>T)return false;e.rcd=T+.55;return true};
/* ink burns */
function blaze(e,n=0){if(!once(e))return;met_();const[x,y]=cxy(e),w=bl('xfm'),R_=w?200:116;if(!w)e.soak=0;e.burn=max(e.burn,2.2);FX.say(x,y-e.cy-16,'爆燃',5,1);boomFx(x,y,R_/110,'f');SND.play('boom',.8,1,pan(x),.35);shove(sgn(x-P.x)*.4,-.4,1);around(x,y,R_,(q,p)=>{const s=q.soak>0&&q!==e;eb(q,25*epow(),{lv:q===e?0:1,kx:170,ky:-170,x:p[0],y:p[1],dir:sgn(q.x-x)||1,nc:5,fire:1,stag:1.4});if(!alive(q))return;q.burn=max(q.burn,2.2);if(s&&n<4)later(.13,()=>blaze(q,n+1))})}
/* frost meets fire */
function steam(e){if(!once(e))return;met_();const[x,y]=cxy(e),k=bl('xfi')?3:1;e.frz=0;e.frost=0;e.chl=0;e.burn=0;FX.say(x,y-e.cy-16,'蒸腾',6,1);SND.play('fire',.7,1.6,pan(x));for(let i=0;i<16;i++)FX.add({s:'puff'+(i%3),x:x+rnd(-20,20),y:y+rnd(-20,20),vx:rnd(-190,190),vy:-rnd(20,220),dr:2.4,l:rnd(.5,1),k0:.25,k1:rnd(.7,1.3),a:.8,c:C_PAPER,r:rnd(0,6),vr:rnd(-1,1),z:1});around(x,y,96,(q,p)=>{eb(q,20*k*epow(),{lv:k>1?1:0,kx:120,ky:-140,x:p[0],y:p[1],nc:6,stag:k>1?3:1})})}
/* a frozen body struck hard */
function shatter(e,d,o){met_();const[x,y]=cxy(e);const rk=e.rock;e.frz=0;e.frost=0;e.rock=0;FX.say(x,y-e.cy-16,rk?'碎石':'碎冰',rk?0:6,1.1);(rk?rockFx:iceFx)(x,y,e.r/16,1);SND.play(rk?'boom':'ice',rk?.6:1,rk?1.3:.72,pan(x),.35);SND.play('cut',.5,1.3,pan(x));shove(o.dir*.6,0,2);if(bl('i2'))around(x,y,130,(q,p)=>{if(q===e)return;eb(q,d*.42,{x:p[0],y:p[1],nc:6});chill(q,1)})}
/* thunder walks from body to body, further where it is wet */
function zap(e,d,n=2,x0,y0){if(!alive(e))return;const hit=new Set();let px=x0??P.x+P.f*34,py=y0??P.y-60,q=e,g=0;d*=bl('z6')?1.3:1;n+=bv('z6');SND.play('zap',.9,1,pan(e.x));while(q&&n-->0&&g++<12){hit.add(q);const[cx,cy]=cxy(q);arcs.push({x0:px,y0:py,x1:cx,y1:cy,t:-.03*(g-1),l:.22,s:Math.random()*999|0});FX.add({s:'star',x:cx,y:cy,k0:.2,k1:.55,l:.12,c:HX('#e6d4ff'),r:rnd(0,3),z:2});const w=q.soak>0,b=q.burn>0,k=q;eb(q,d*(w?1.7:1),{nc:7,stag:w?1.4:.6});if(w){n++;met_();FX.say(cx,cy-k.cy-14,'导雷',7,.8);if(alive(k)&&!k.B.boss&&!k.el&&k.gr&&k.st!=='air'&&k.frz<=0){k.act=null;k.set('hurt',.5);k.rc=0;k.rk=.8}}if(b&&alive(k))overload(k);px=cx;py=cy;q=nearest(cx,cy,240+(w?80:0),a=>!hit.has(a))}}
function overload(e){if(!once(e))return;met_();const[x,y]=cxy(e);e.burn=0;FX.say(x,y-e.cy-16,'过载',5,1);boomFx(x,y,.8,'z');SND.play('boom',.6,1.25,pan(x),.2);around(x,y,96,(q,p)=>eb(q,19*epow(),{lv:1,kx:120,ky:-420,launch:1,x:p[0],y:p[1],dir:sgn(q.x-x)||1,nc:7,stag:1.8}))}
/* a bolt out of the sky */
function thunder(x,y,d,o={}){strikeBolt(x,y,o.big?1:0,.55);around(x,y-40,o.r||54,(q,p)=>{const w=q.soak>0;eb(q,d*(w?1.7:1),{lv:o.lv||0,kx:60,ky:-160,x:p[0],y:p[1],nc:7,stag:1.2});if(w)FX.say(q.x,q.y-q.cy*2-10,'导雷',7,.8);if(alive(q)&&q.burn>0)overload(q)})}
/* ---- how they look ---- */
function boomFx(x,y,k,el){const c=el==='f'?['#ff6a2a','#ffb03a','#e02a1a']:el==='z'?['#c9a4ff','#8a5bc4','#fff0ff']:['#16131a','#3a3540','#5a5460'];if(el!=='m')FX.lit(x,y,260*k,1.7,.30,HX(c[0]));FX.add({s:'glow',x,y,k0:1.4*k,k1:3.6*k,l:.18,a:.9,c:HX(c[1]),ad:0xff000000,z:2});FX.add({s:'spl'+(rnd(0,4)|0),x,y,r:rnd(0,6),k0:.3*k,k1:1*k,l:.26,c:C_INK,hold:.35,z:0});FX.add({s:'ring',x,y,r:rnd(0,6),k0:.3*k,k1:1.35*k,l:.24,c:HX(c[1]),hold:.2,z:2});FX.ring(x,y,150*k,18*k,.34);for(let i=0;i<16*k;i++){const a=rnd(0,TAU),v=rnd(160,620)*k;FX.add({s:el==='z'?'line':'flame'+(i&1),x:x+cos(a)*14,y:y+sin(a)*14,vx:cos(a)*v,vy:sin(a)*v-60,dr:3.4,k0:rnd(.35,.85)*k,k1:.05,ky:el==='z'?1.6:1,l:rnd(.22,.5),r:a+(el==='z'?0:PI/2),c:HX(any(c)),ad:0x70000000,z:1})}FX.ink(x,y,-PI/2,10*k,520,{sp:2.4,up:60})}
function iceFx(x,y,k=1,big){FX.lit(x,y,170*k,1.2,.24,HX('#9fe0ff'));FX.add({s:'glow',x,y,k0:.8*k,k1:2*k,l:.2,a:.7,c:HX('#9fe0ff'),ad:0xff000000,z:2});FX.add({s:'star',x,y,k0:.4*k,k1:1*k,l:.14,c:C_WHITE,r:rnd(0,3),z:2});for(let i=0;i<(big?22:9);i++){const a=rnd(0,TAU),v=rnd(120,big?640:300);FX.add({s:i%3?'shard':'lens',x:x+cos(a)*10,y:y+sin(a)*16,vx:cos(a)*v,vy:sin(a)*v-80,g:900,dr:1.2,l:rnd(.35,.8),k0:i%3?rnd(.16,.42)*k:rnd(.1,.22),k1:.05,r:a,vr:rnd(-9,9),c:HX(any(['#eafaff','#a6def5','#5fb0d8'])),hold:.6,z:1})}}
/* ---- patches on the ground ---- */
const ZN={fire:{tk:.34,c:'#e0481c'},lava:{tk:.30,c:'#ff6a1a'},ink:{tk:.40,c:'#16131a'},seal:{tk:.40,c:'#b8261c'},frost:{tk:.5,c:'#7fc4e6'},efire:{tk:.2,c:'#b02a4a'}};
function zone(k,x,y,w,l,d=0,o={}){if(y===undefined||y===null)y=k==='efire'||k==='ven'?colY(x):floorY(x);/* his own lie where he stands, a beast's on the rock below */if(y===null||y<-9e4)return null;if(zones.length>34)zones.shift();const z={k,x,y,w,l,d,t:0,n:0,s:Math.random()*99|0,...o};zones.push(z);return z}
function zoneStep(h){for(const z of zones){z.t+=h;if(z.t<0)continue;const Z_=ZN[z.k];
  if(z.k==='fire'||z.k==='lava'||z.k==='efire'){if(Math.random()<h*z.w*(z.k==='lava'?.55:.42)&&z.t<z.l-.2)FX.add({s:'flame'+(rnd(0,2)|0),x:z.x+rnd(-z.w,z.w),y:z.y,vy:-rnd(50,z.k==='lava'?190:130),k0:rnd(.24,.52),k1:.06,l:rnd(.25,.5),c:HX(any(z.hot?['#ff4a1a','#ff8a3a','#ff2a4a']:z.k==='efire'?['#c23a6a','#7a2a8a','#e0506a']:['#ff6a2a','#ffb03a','#e02a1a'])),ad:0x90000000,z:Math.random()<.5?0:1})}
  if(z.k==='ven'&&Math.random()<h*z.w*.25&&z.t<z.l-.2)FX.add({s:'dot',x:z.x+rnd(-z.w,z.w)*.9,y:z.y-2,vy:-rnd(20,70),k0:rnd(.10,.26),k1:.05,l:rnd(.3,.7),a:.85,c:HX(any(['#5ad06a','#2f7a3a','#a8e07a'])),z:1});
  if(z.k==='frost'){if(!z.b&&z.t>z.fuse){z.b=1;iceFx(z.x,z.y-26,1.5,1);SND.play('ice',.7,.9,pan(z.x));around(z.x,z.y-36,86,(q,p)=>{eb(q,z.d,{x:p[0],y:p[1],nc:6});chill(q,z.fr)});z.l=z.t+.35}continue}
  if((z.n-=h)>0)continue;z.n=Z_.tk;if(z.k==='efire'||z.k==='ven'){if(z.src?.dead)continue;if(abs(P.x-z.x)<z.w+8&&abs(P.y-z.y)<16&&P.inv<=0&&!P.dead&&(z.hc||0)<=0){hurtHero(z.d,0,null,{zone:1,by:z.k==='ven'?'zven':'haz_fire'});z.hc=2}else z.hc=(z.hc||0)-1;continue}
  for(const e of foes.slice()){if(!alive(e)||e.B.fly||!e.gr||abs(e.x-z.x)>z.w+e.r*.6||abs(e.y-z.y)>28)continue;if(z.k==='ink'){soak(e,1.6);if(z.d)eb(e,z.d*epow())}else if(z.k==='seal'){e.chl=max(e.chl,.6)}else{if(z.d)eb(e,z.d*epow(),{nc:5});ignite(e,1.6)}}}
 zones=zones.filter(z=>z.t<z.l)}
function zoneDraw(){for(const z of zones){if(z.t<0)continue;const a=min(1,z.t*7)*min(1,(z.l-z.t)*2.4),k=z.w/62;if(z.k==='ink'){GL.putr(FXS['spl'+(z.s&3)],z.x,z.y+2,0,1.05*k*(z.s&1?-1:1),.30,a*.94,C_INK);GL.putr(FXS['spl'+(z.s+1&3)],z.x+z.w*.3,z.y+1,0,.6*k,.17,a*.9,C_INK);GL.putr(FXS.lens,z.x-z.w*.2,z.y-1,0,.42*k,.24,a*.5,HX('#6a7a86'))}
  else if(z.k==='seal'){GL.putr(FXS.sealD,z.x,z.y+3,0,z.w/46,z.w/46*.30,a*.95,HX('#b8261c'))}
  else if(z.k==='frost'){const g=min(1,z.t/(z.fuse||.5));if(!z.b)for(let i=0;i<7;i++){const q=i/7*TAU;GL.putr(FXS.shard,z.x+cos(q)*34*g,z.y-6+sin(q)*7,-PI/2+cos(q)*.5,.34*g,.30*g,a,HX(i&1?'#a6def5':'#dff6ff'))}}
  else{GL.putr(FXS.glow,z.x,z.y-3,0,k*1.7,.36,a*(.55+.15*sin(T*17+z.s)),HX(z.hot?'#ff4a1a':ZN[z.k].c),0x80000000);GL.putr(FXS['spl'+(z.s&3)],z.x,z.y+2,0,.92*k,.20,a*.75,HX(z.k==='lava'?'#7a1a0a':z.hot?'#6a140c':z.k==='efire'?'#4a1230':z.k==='ven'?'#1f5a2c':'#5a1a10'))}}}
/* jagged light between two points */
function arcDraw(){for(const b of arcs){if(b.t<0)continue;const u=b.t/b.l,dx=b.x1-b.x0,dy=b.y1-b.y0,L_=Math.hypot(dx,dy)||1,n=max(3,L_/26|0);for(const[wd,c]of b.rope===1?[[2.6,C_INK]]:b.rope?[[2.4,HX('#1f6f66')],[1,HX('#bff0e2')]]:[[3.6,HX('#3a1f5c')],[1.7,HX('#efe2ff')]]){seed(b.s+(u*3|0));let X=b.x0,Y=b.y0;for(let i=1;i<=n;i++){const k=i/n,o=i===n?0:rr(-15,15)*(b.rope?.25:1),x=b.x0+dx*k-dy/L_*o,y=b.y0+dy*k+dx/L_*o;GL.putr(FXS.line,(X+x)/2,(Y+y)/2,Math.atan2(y-Y,x-X),Math.hypot(x-X,y-Y)/96,wd*(1-u*.8),1-u*.7,c);X=x;Y=y}}}}
/* what clings to a body, drawn over it */
function clingDraw(e){const[x,y]=cxy(e),k=e.r/22;if(e.frz>0){const a=min(1,e.frz*5)*.62;for(let i=0;i<6;i++){const q=i/6*TAU+e.hx;GL.putr(FXS.shard,x+cos(q)*e.r*.62,y+e.cy*.55-i%3*e.cy*.52,-PI/2+cos(q)*.42,.62*k,.80*k,a,HX(e.rock?i%2?'#5a5660':'#26222a':i%2?'#bfeaff':'#8fd0ee'))}if(!e.rock)GL.putr(FXS.glow,x,y,0,1.2*k,1.7*k,.35,HX('#9fe0ff'),0x60000000)}
 if(e.mk>0)for(let i=0;i<e.mk;i++)GL.putr(FXS.sealD,x+(i-(e.mk-1)/2)*23,y-e.cy-(e.B.hum?22:14)*e.sc-10,sin(e.hx+i)*.14,.20,.20,1,HX('#b8261c'))}
/* once a step for every body: what clings, fades; returns how fast time runs for it */
function clingStep(e,h){let r=1;zStep(e,h);if(e.soak>0){e.soak-=h;r*=.74;if(Math.random()<h*9*(e.r/22))FX.add({s:'drop',x:e.x+rnd(-e.r,e.r)*.8,y:e.y-rnd(4,e.cy*1.7),vy:rnd(10,50),g:700,l:rnd(.3,.5),k0:rnd(.12,.26),vel:1,ink:1,z:1});if(bl('xzm')){e.xz=(e.xz??.5)-h;if(e.xz<0){e.xz=1;thunder(e.x,e.y,15*epow());if(e.dead)return 0}}}
 if(e.frost>0){r*=1-.10*e.frost;if((e.fct-=h)<0)e.frost=0}if(e.chl>0){e.chl-=h;r*=.68}
 if(e.burn>0){e.burn-=h;e.bt=(e.bt||0)-h;if(Math.random()<h*26)FX.add({s:'flame'+(rnd(0,2)|0),x:e.x+rnd(-14,14)*e.r/22,y:e.y-rnd(10,e.cy*1.6),vy:-rnd(40,120),k0:rnd(.24,.44),k1:.05,l:rnd(.25,.45),c:HX(any(['#ff6a2a','#ffb03a'])),ad:0x90000000,z:1});if(e.bt<=0){e.bt=.4;eb(e,4.4*epow()*(shen('zhu')?2:1)*(1+.01*bv('f7')),{nc:5,fire:1,stag:0});if(e.dead)return 0}}
 return r}
/* how a body is coloured by it */
const tintOf=e=>e.frz>0?e.rock?[.40,.39,.44]:[.52,.86,1.0]:e.soak>0?[.55,.60,.68]:e.frost>0||e.chl>0?[1-.13*(e.frost||2),1-.03*(e.frost||2),1]:null;
/* ---- what a blow sets off ---- */
function procs(e,d,A,q){const{o,x,y,lv,fin,crit}=q,pc=o.pc??1,R=()=>Math.random(),ok=alive(e);
 run.hn=(run.hn||0)+pc;
 if(ok){if(o.sk){if(A.fire||bl('f5'))ignite(e,2.8)}else if(A.fire)ignite(e,2.4);if(run.w==='zhu'&&!o.sk&&!A.fire&&R()<.5*pc)ignite(e,2);
  if(!o.sk){if(bl('f1')&&R()*100<bv('f1')*pc)ignite(e);if(af('cui')&&R()<.25*pc)ignite(e);if(P.rg>0&&bl('xfk'))ignite(e,2);
   if(bl('i1'))chill(e,bv('i1')*pc);if(af('han'))chill(e,.5*pc);if((bl('m1')||af('bao'))&&R()<pc)soak(e);if(o.soak)soak(e);if(o.chill)chill(e,o.chill);if(o.sp&&bl('i5'))chill(e,bv('i5')*min(1,pc*1.4))}}
 if(o.sk||o.el)return;
 if(bl('z1')){run.hz=(run.hz||0)+pc;if(run.hz>=5){run.hz-=5;thunder(e.x,e.y,bv('z1')*epow())}}
 relHit(e,pc);
 if(bl('m6')){run.hm=(run.hm||0)+pc;if(run.hm>=12){run.hm-=12;crn()}}
 if(o.pj&&!o.fi)return;
 if(!o.fi&&af('zhen')&&lv>=2&&!q.a.zh){q.a.zh=1;later(.02,()=>slamHit(x,P.y,1,15*epow(),{lv:1}))}
 if(!o.fi&&lv>=2&&bl('xfj')&&!q.a.lv_&&P.gr){q.a.lv_=1;zone('lava',cl(x,P.x-150,P.x+150),null,52,3,8)}
 const fr=o.fi||q.a;if(!fin||fr.fn)return;fr.fn=1;
 // struck by hand it happens before his feet; thrown, where it struck
 const nx_=r=>o.fi?x:cl(x,P.x-r,P.x+r),fy=o.fi?e.on?e.on.y:floorY(e.x,e.y)??e.y:P.y;
 if(bl('f2')){let n=0;around(x,y,150,(b,p)=>{if(b.burn>0&&n<5){n++;b.burn=0;boomFx(b.x,b.y-b.cy,.9,'f');SND.play('boom',.6,1.1,pan(b.x));around(b.x,b.y-b.cy,100,(c,r)=>eb(c,bv('f2')*epow(),{lv:1,kx:140,ky:-120,x:r[0],y:r[1],nc:5,fire:1,stag:1.5}))}})}
 if(bl('z2'))for(let i=0;i<3;i++)later(.05+i*.09,()=>{const t=nearest(x+P.f*i*70,y,210);const X=t?t.x:x+P.f*i*70;thunder(X,t&&o.fi?t.B.fly?t.y-t.cy+44:t.y:floorY(X,fy)??fy,bv('z2')*epow())});
 if(bl('m2'))zone('ink',nx_(160),floorY(nx_(160),fy),74,3.4,bv('m2'));
 if(bl('j2'))later(.03,()=>slamHit(nx_(150),fy,1.15,bv('j2')*epow(),{lv:1}));
 if(bl('k2')){P.flow=5;FX.say(P.x,P.y-124,'一气呵成',4,.8)}
 if(bl('xik'))shots.push({k:'frw',own:1,x:P.x+P.f*50,y:P.y-52,vx:P.f*820,vy:0,r:52,t:0,l:.6,hit:new Set(),f:P.f})}
/* the ground passes a blow on to all who stand near */
function slamHit(x,y,s,d,o={}){slamFx(x,y,s*.8);SND.play('quake',.5,1.1,pan(x),.3);shove(0,1,1);around(x,y-34,118*s,(q,p)=>eb(q,d,{lv:o.lv||1,kx:130,ky:-330,launch:o.up,x:p[0],y:p[1],dir:sgn(q.x-x)||1,stag:2}))}
/* ---- rage ---- */
function rage(n){if(P.rg>0||P.dead)return;const r=run.rage;run.rage=min(100,r+n*(1+(bl('k6')?.25:0)+(rl('dragon')?.6:0)));if(r<100&&run.rage>=100){SND.play('gong',.7);FX.ring(P.x,P.y-50,160,16,.4);P.F.flash=.7;FX.say(P.x,P.y-128,'狂',1,1.3);if(!save.seen.rg)tip(by('狂意满了：按 R 进入狂草','狂意满了：点「狂」','狂意满了：按下左摇杆，进入狂草'),4)}}
