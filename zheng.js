'use strict';
/* ---- 正: a tally kept over the head of whatever he strikes. five strokes make the word, and one drawn stroke cashes it ----
   every blow writes, a parry writes the word whole, a death splashes ink on whoever stands near.
   斩 bursts it, 山 turns the body to stone, 日 draws together all who carry it, 雷 drops one bolt for each stroke of it */
/* what the word is worth at one stroke, two … five: half a word is nearly nothing, a whole one is a blow to remember */
const ZG=5,ZKEEP=7,ZD=[0,3,9,20,38,88],zn=e=>e.zn|0;
const zk=()=>auK()*epow()*(1+.01*bv('f5')+.01*bv('j8'))*(P.rg>0?1.2:1),zbig=e=>e.B.big||e.B.boss||e.B.mini||e.el;
function tally(e,n){if(!(n>0)||!alive(e)||e.ill||e.B.own)return;const a=zn(e);e.zn=min(ZG,(e.zn||0)+n*(e.soak>0?1.4:1)*(1+.01*bv('m8')));e.zt=ZKEEP;const b=zn(e);if(b===a)return;e.zp=T;if(b===ZG){PIH.full(e);run.nzf=(run.nzf||0)+1;SND.play('stamp',.42,1.5,pan(e.x));FX.ring(e.x,e.y-e.cy,96,8,.26)}}
/* how much one blow of a weapon writes: by its weight, so that quick hands and heavy ones fill the word in the same time */
const zHit=(A,o,F2,m)=>cl((o.dmg??(F2&&A.dmg2?A.dmg2:A.dmg))*WPN[run.w].dm*(o.k||1)*m/17,.2,2.5);
const zStep=(e,h)=>{if(e.zn>0&&(e.zt-=h)<0)e.zn=0};
/* he falls, and what was written on him runs onto the others */
function zSplash(e){if(!zn(e)||e.B.boss)return;const[x,y]=cxy(e);e.zn=0;around(x,y,150,q=>{if(q===e)return;tally(q,2);const[X,Y]=cxy(q);for(let i=0;i<4;i++)FX.add({s:'drop',x:x+rnd(-10,10),y:y+rnd(-14,14),vx:(X-x)*rnd(2.4,3.4),vy:(Y-y)*2.6-rnd(120,240),g:900,l:rnd(.26,.36),k0:rnd(.26,.46),k1:.08,vel:1,ink:1,z:1})})}
/* one cast of the brush: what it takes back in ink, and the opening it leaves him, are counted once however many go up */
const zCast=()=>({pay:0,first:1});
function zPay(c,n){const g=min(15-c.pay,n>=ZG?12:n);if(g>0){c.pay+=g;run.ink=min(maxInk(),run.ink+g)}if(n>=ZG&&!c.full){c.full=1;run.nzb=(run.nzb||0)+1;P.cr=max(P.cr,1.5);P.F.flash=max(P.F.flash,.6);FX.ring(P.x,P.y-50,120,12,.3);later(.22,()=>FX.say(P.x,P.y-124,'趁势',4,.95));if(bl('k8'))run.ink=min(maxInk(),run.ink+bv('k8'))}}
/* the word goes up, and any body near that carries ink goes up with it */
function zBlow(e,n,c,el='m',g=0){if(!n)return;const[x,y]=cxy(e),full=n>=ZG,k=.42+.13*n;zPay(c,n);boomFx(x,y,k,el);if(full)FX.say(x+(x<P.x?-1:1)*66,y-38,'爆',1,1.6);SND.play('boom',full?.95:.6,full?.86:1.15,pan(x),.3);SND.play('splat',.8,.9,pan(x));if(full)FX.add({s:'spl'+(rnd(0,4)|0),x,y,r:rnd(0,6),k0:.4,k1:1.25,l:.24,c:HX('#b8261c'),hold:.3,z:1});
 if(c.first){c.first=0;if(full){slowmo(.16,.2);SND.duck(.9);if(!calm){PST.zx=x;PST.zy=y;PST.zoom=max(PST.zoom,.8)}}shove(sgn(x-P.x)*.6,-.3,full?2:1)}
 around(x,y,64+16*n,(q,p)=>{const own=q===e,m=own?0:zn(q);if(m)q.zn=0;eb(q,ZD[n]*(own?1:.45)*zk(),{lv:full?2:1,kx:210,ky:-210,x:p[0],y:p[1],dir:own?sgn(x-P.x)||1:sgn(q.x-x)||1,stag:(own?n*1.3:1.2)*(bl('j8')?1.4:1),nc:el==='f'?5:1,mute:!own,fire:el==='f'});if(el==='f'&&alive(q))q.burn=max(q.burn,2);if(bl('i8'))chill(q,bv('i8'));if(m&&g<8)later(.09,()=>zBlow(q,m,c,el,g+1))});
 if(bl('z8'))later(.12,()=>thunder(x,e.y,bv('z8')*epow()))}
/* 山: ink sets hard. the great only slow under the weight of it */
function zStone(e,n,c){if(!n||!alive(e))return;zPay(c,n);if(bl('z8'))later(.12,()=>thunder(e.x,e.B.fly?e.y-e.cy+44:e.y,bv('z8')*epow()));const[x,y]=cxy(e);SND.play('stamp',.8,.75,pan(x));rockFx(x,y,e.r/22);if(zbig(e)){e.chl=max(e.chl,1+.5*n);eb(e,ZD[n]*.55*zk(),{lv:n>=ZG?2:1,x,y,stag:n*2.2*(bl('j8')?1.4:1)});FX.say(x,y-e.cy-18,'镇',0,1.3);return}
 freeze(e,.6+.36*n,1);if(bl('i8'))around(x,y,120,q=>{if(q!==e)chill(q,bv('i8'))})}
function rockFx(x,y,k=1,big){FX.add({s:'spl'+(rnd(0,4)|0),x,y,r:rnd(0,6),k0:.3*k,k1:.8*k,l:.22,c:C_INK,hold:.35,z:0});for(let i=0;i<(big?20:8);i++){const a=rnd(0,TAU),v=rnd(120,big?600:260);FX.add({s:i%3?'shard':'dot',x:x+cos(a)*10,y:y+sin(a)*16,vx:cos(a)*v,vy:sin(a)*v-90,g:1100,dr:1.1,l:rnd(.35,.8),k0:i%3?rnd(.16,.44)*k:rnd(.1,.24),k1:.05,r:a,vr:rnd(-9,9),c:HX(any(['#17141a','#4a4650','#8a8790'])),hold:.6,z:1})}FX.dust(x,y+30*k,1,3,1);FX.dust(x,y+30*k,-1,3,1)}
/* 日: every small body that carries ink is drawn to the middle first. says how long that takes */
function zGather(cx,cy){let w=0;for(const e of foes){if(!alive(e)||!zn(e)||zbig(e)||e.k==='cao'||e.exq||e.frz>0||e.pull)continue;const[x,y]=cxy(e),d=Math.hypot(x-cx,y-cy);if(d>560||d<54)continue;let X=cx+rnd(-34,34);if(lock)X=cl(X,lock[0]+30,lock[1]-30);const g=colY(X);if(g===null||g<-9e4)continue;e.act=null;e.tr&&e.tr.end&&e.tr.end();e.pull={x0:e.x,y0:e.y,x1:X,y1:min(g,cy+e.cy),t:0};arcs.push({x0:cx,y0:cy,x1:x,y1:y,t:0,l:.24,s:Math.random()*999|0,rope:1});w=.2}return w}
/* 雷: one more bolt for each stroke of the word */
function zBolts(e,n,c){if(!n)return;zPay(c,n);if(bl('i8'))around(e.x,e.y-e.cy,120,q=>{if(q!==e)chill(q,bv('i8'))});if(bl('z8'))later(.12+n*.09,()=>thunder(e.x,e.B.fly?e.y-e.cy+44:e.y,bv('z8')*epow()));for(let i=0;i<n;i++)later(.12+i*.09,()=>{if(alive(e))thunder(e.x+rnd(-12,12),e.B.fly?e.y-e.cy+44:e.y,ZD[n]/n*.9*zk(),{lv:i===n-1?1:0})})}
/* ---- how it is written: 横 竖 横 竖 横, black while it grows, red when it is whole ---- */
const ZS=[[-.74,-.80,.78,-.90,1],[.04,-.86,.02,.74,1.1],[.04,-.04,.70,-.12,.9],[-.50,-.22,-.47,.76,.95],[-1,.82,1.04,.74,1.2]];
function zDraw(Q){let any_=0;for(const[e,X,Y,k]of Q){const n=zn(e);if(n>=ZG)continue;any_=1;const a=min(1,e.zt*1.4),S=13*k,pop=cl((T-e.zp)/.13);for(const[wd,col]of[[4.3,HX('#f6ecd2',.95*a)],[2.3,HX('#17141a',a)]])for(let i=0;i<n;i++){const[x0,y0,x1,y1,w]=ZS[i],u=i===n-1?pop:1,q=i===n-1?1+(1-pop)*.8:1,dx=x1-x0,dy=y1-y0,m=Math.hypot(dx,dy);GL.strip(6,j=>{const v=j/5*u,r=wd*k*w*q*(j===0?1.05:j===5?.42:.70+.30*abs(v-.5)*2),x=X+(x0+dx*v)*S,y=Y+(y0+dy*v)*S;return[x-dy/m*r,y+dx/m*r,x+dy/m*r,y-dx/m*r,.12,.10,.3]},col,0)}}
 if(any_)GL.trails();for(const[e,X,Y,k]of Q)if(zn(e)>=ZG){const g=T-e.zp,a=min(1,e.zt*1.4),q=g<.16?2.2-g*7.5:1+.07*sin(T*9);GL.putr(FXS.glow,X,Y,0,.62*k,.62*k,.55*a,HX('#ff7a4a'),0x60000000);const b=k>1.6?84:34;GL.putr(text('正',b,1),X,Y,0,q*k*34/b,undefined,a)}}
