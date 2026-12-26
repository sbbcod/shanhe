'use strict';
/* ---- 野渡的水、雨、没人的渡船、浮桥、竹排和白鹭。水和别处的水一样，掉进去疼一下，只是样子不同；船是给人用的，不用也过得去。 ---- */
/* ================= the river =================
   the colour of the paper with a little green let into it. what one sees in it is the far bank upside down, and the wind going over it.
   it is under the ground's own colour: grey while the land is grey */
const duWater=c=>{seed(23);c.fillStyle=lin(c,0,0,0,112,[0,'#e4ece0'],[.07,'#cfe0d4'],[.20,'#a9c9bc'],[.55,'#7fab9e'],[1,'#4f7f76']);c.fillRect(-4,-2,520,118);const P=(x,r,f)=>{for(const X of[-512,0,512])if(x+X>-r&&x+X<512+r)f(x+X)};
 for(let i=0;i<5;i++){const x=(i+rr(.2,.8))*512/5,w=rr(90,150),h=rr(38,70);P(x,w,X=>{const s0=S;seed(i*7+3);for(let k=0;k<9;k++)for(let q=-w*.5;q<w*.5;q+=rr(9,15)){const u=q/(w*.5),v=k/9,y=9+k*h/9*Math.pow(1-u*u*.8,.8);if(R()<.25+.3*v)continue;duDot(c,X+q+rr(-3,3)+4*sin(y*.22+i),y,rr(15,26),any_(['#2c5a50','#3f7466','#5f9382']),(1-v*.75)*rr(.30,.55))}S=s0})}
 for(let i=0;i<34;i++){const x=rr(0,512),v=Math.pow(R(),1.5),y=lp(6,92,v),l=rr(34,120);P(x,l,X=>{const s0=S;seed(i+50);stroke(c,line(X-l/2,y,X+l/2,y+rr(-1,1),7,1),rr(1,2.6),i%3?'#ffffff':'#3f7466',(i%3?.60:.30)*(1-v*.6),{pr:k=>Math.pow(sin(PI*k),.7)});S=s0})}};
/* the near side of it: a broken white line, clear water under that, and further down one sees less and less, until there is no floor either */
const DUD=100,duLip=(c,gy)=>{const K=(r,g,b,a)=>{const v=.3*r+.59*g+.11*b,k=gy?.14:1;return`rgba(${lp(v,r,k)|0},${lp(v,g,k)|0},${lp(v,b,k)|0},${a})`},D_=gy?'#5c6360':'#3f6d63';seed(31);const P=(x,r,f)=>{for(const X of[-512,0,512])if(x+X>-r&&x+X<512+r)f(x+X)};c.fillStyle=lin(c,0,4,0,DUD,[0,K(226,236,228,.80)],[.08,K(194,214,204,.54)],[.24,K(150,184,173,.26)],[.50,K(118,160,151,.50)],[.74,K(100,146,137,.88)],[.88,K(96,142,132,.96)],[1,K(120,160,146,0)]);c.fillRect(-4,4,520,DUD-4);
 for(let x=0;x<512;){const l=rr(24,84);P(x+l/2,l,X=>{const s0=S;seed(x+9);stroke(c,line(X-l/2,4+rr(-.8,.8),X+l/2,4+rr(-.8,.8),6,.7),rr(2,3.6),'#ffffff',rr(.80,1),{pr:k=>.4+.7*Math.pow(sin(PI*k),.6)});stroke(c,line(X-l*.4,7.6,X+l*.5,8.2,6,.7),1.7,D_,.55,{pr:k=>Math.pow(sin(PI*k),.6)});S=s0});x+=l+rr(-6,9)}
 for(let i=0;i<30;i++){const v=Math.pow(R(),1.3),x=rr(0,512),y=lp(13,74,v),l=rr(18,60)*(1+v*.8);P(x,l,X=>stroke(c,[[X-l/2,y],[X+l/2,y]],rr(1,2)*(1+v*.5),i%3?'#ffffff':D_,(i%3?.50:.30)*(1-v*.55),{pr:k=>Math.pow(sin(PI*k),.7),seed:i}))}
 // a few of the hill's own dots, gone under
 for(let i=0;i<40;i++){const x=rr(0,512),y=rr(58,86),w=rr(16,30);P(x,w,X=>duDot(c,X,y,w,any_(gy?['#565c59','#757b78','#484e4b']:['#3d6f63','#5c8f82','#2f5f55']),rr(.12,.34)))}};
/* how much of its colour the land has back here */
const duCo=(x,y)=>{let m=0;for(const b of L.blooms){const u=min(1,b.t/b.l),r=b.r*(1-(1-u)**3)+1,d=r-Math.hypot(x-b.x,y-b.y);if(d>0){const v=min(1,d/(r*.22+20));if(v>m){m=v;if(m>=1)break}}}return m};
const duWave=(x,g)=>g.y+1.7*sin(T*1.25+x*.021)+1.1*sin(T*2.1-x*.049);
const duA=k=>k>=1?GL.WHITE:((k*255|0)<<24|0xffffff)>>>0;
/* n steps of 32: the body behind whoever is in it (z 0), the near side in front of him (z 1), and that one reaches down to the bed and no further */
const duBed=(g,x)=>{const n=Math.ceil((g.x1-g.x0)/32),i=cl(Math.round((x-g.x0)/32),0,n);if(!g.fl)g.fl=Array.from({length:n+1},(_,k)=>sit(L,cl(g.x0+k*32,g.x0+9,g.x1-9),g.y+20)+7);return g.fl[i]};
function duRiver(g,z,x0,x1){const a=max(g.x0-(z?0:10),x0-40),b=min(g.x1+(z?0:10),x1+40),S_=A.s.g,t=(z?S_.duLp:S_.duWt).t.t,W_=32,A0=Math.floor((a-g.x0)/W_)*W_+g.x0;for(let X=max(a,A0);X<b;){let Q=min(b,(Math.floor((X-g.x0)/W_+1e-3)+1)*W_+g.x0),f=1;/* the near side thins out where it meets the bank */if(z){const l=X-g.x0,r=g.x1-X;if(l<16){Q=min(Q,X+4);f=(l+2)/16}else if(r>16)Q=min(Q,g.x1-16);else{Q=min(Q,X+4);f=max(0,(r-2)/16)}}const u=(X-g.x0)/512+T*(z?.021:.009)+(g.x0*.37%1),v=u+(Q-X)/512,p=duWave(X,g),q=duWave(Q,g);
  if(z){const k=duCo(X+16,g.y+30),a=duBed(g,X),b_=duBed(g,Q);if(k<1)GL.quad(S_.duLg.t.t,X,p,Q,q,Q,b_,X,a,u,0,v,1,duA((1-k)*f),0);if(k>0)GL.quad(t,X,p,Q,q,Q,b_,X,a,u,0,v,1,duA(k*f),0)}
  else GL.quad(t,X,p-7,Q,q-7,Q,g.y+98,X,g.y+98,u,0,v,1,GL.WHITE,0);X=max(Q,X+1)}}
/* rings where it rains on the water, and what has fallen from the trees going slowly by */
function duRings(g,x0,x1){const w=g.x1-g.x0,n=calm?w/90:w/30,C=HX('#ffffff');for(let i=0;i<n;i++){const p=.9+h1(i,3)*.9,t=T/p+h1(i,5),k=Math.floor(t),u=t-k,x=g.x0+10+h1(i*7+k%997,11)*(w-20);if(x<x0-30||x>x1+30)continue;const y=duWave(x,g)-2+6*h1(i+k%997,13),r=.05+.26*u;GL.putr(FXS.durg,x,y,0,r,r,.85*(1-u)*(1-u*.3),C);if(u<.16)GL.putr(FXS.drop,x,y-4-10*sin(u/.16*PI),0,.10,.15,.8,C)}
 const m=w/150|0;for(let i=0;i<m;i++){const x=g.x0+((h1(i,21)*w-T*(7+4*h1(i,22)))%w+w)%w,e=min(1,(x-g.x0)/26,(g.x1-x)/26);if(x<x0-30||x>x1+30||e<=0)continue;GL.putr(FXS.petal,x,duWave(x,g)-1.5+3*h1(i,23),.3*sin(T*.7+i),.26,.10,.95*e,HX(DUC.pe[i%3]))}}
/* ================= rain: light, on a slant, and only where there is sky over it ================= */
const DUR={w:920,h:780};
function duRain(x0,x1,y0,y1,n,o,v,l,a,w=.36){const W_=DUR.w,H_=DUR.h,L1=HX('#fbfdf8'),L2=HX('#58786f');for(let i=0;i<n;i++){const s=.8+.45*h1(i,o+3),d=T*v*s,y_=(h1(i,o+2)*H_+d)%H_,x_=(((h1(i,o+1)*W_-d*.29)%W_)+W_)%W_,k=l*(.7+.6*h1(i,o+4)),A_=a*(.6+.6*h1(i,o+5)),c=i%4===3?L2:L1;for(let Y=y_+Math.floor((y0-40-y_)/H_+1)*H_;Y<y1+40;Y+=H_)for(let X=x_+Math.floor((x0-40-x_)/W_+1)*W_;X<x1+40;X+=W_)if(isOpen(L,X,Y))GL.putr(FXS.line,X,Y,1.853,k,w,c===L2?A_*.7:A_,c)}}
/* and what it does when it gets there */
function duSpat(x0,x1,y0,y1){const C=HX('#f4faf4'),W_=calm?150:62;for(let i=Math.floor(x0/W_);i<=x1/W_;i++){const p=.55+.5*h1(i,41),t=T/p+h1(i,42),k=Math.floor(t)%997,u=t-Math.floor(t);if(u>.62)continue;const x=(i+h1(i*3+k,43))*W_,y=sit(L,x,cam.y+20);if(y<y0||y>y1+10||!isOpen(L,x,y-30)||duWet(x,y))continue;const v=u/.62;GL.putr(FXS.durg,x,y-1,0,.03+.12*v,.03+.12*v,.75*(1-v),C);for(const d of[-1,1])GL.putr(FXS.dot,x+d*(3+9*v),y-2-26*v*(1-v),0,.045,.045,.85*(1-v),C)}}
const duWet=(x,y)=>{for(const g of L.gm)if(g.k==='haz'&&x>g.x0-4&&x<g.x1+4&&y>g.y-40&&y<g.y+140)return true;return false};
/* the river is water like any other as far as it concerns him. only the word for it is another, and the splash */
{const f=GIM.haz;GIM.haz=(g,h)=>{if(g.v!=='he')return f(g,h);g.v='sea';const b=run.by;run.by='';f(g,h);g.v='he';if(run.by==='haz_sea'){run.by='haz_he';for(let i=0;i<3;i++)FX.add({s:'durg',x:P.x,y:g.y,k0:.15,k1:1.1+.6*i,l:.8+.3*i,a:.85,c:C_WHITE,z:1})}else if(!run.by)run.by=b}}
WHO3.haz_he='河水';
/* ================= the ferry =================
   野渡无人舟自横: it lies across the river with nobody in it. come near the water and it comes to him; the moment he stands in it the rope is off its post
   and it goes over by itself, knocks against the other bank and waits there until he has got out. nobody ever needs it, there is a pile in the middle to hop on */
const DUB=190,DUL=272;
/* where one gets in. x 0 is the edge of the bank, the water is to the right */
function duLand(c,v,sd){if(v==='mu'){duPole(c,-60,64,-60,8,10,{cap:0,moss:0,sd:3});duPole(c,-3,106,-2,8,13,{cap:0,sd:5});duPole(c,-84,34,-6,40,7,{cap:0,moss:0,sd:6});duWound(c,-3,33,13,3,4);duPole(c,-34,4,-31,-62,16,{sd:7});duWound(c,-31,-48,16,4,5);c.save();c.translate(-54,0);duDeck(c,122,sd);c.restore();const s0=S;seed(sd);for(let i=0;i<16;i++)duDot(c,rr(-9,7),rr(20,100),rr(10,18),any_(['#1b443b','#24524a','#3f7258']),rr(.5,.95));S=s0}
 else{const s0=S;seed(sd+3);const A_=[['#c9d0c1','#a9b4a8'],['#b4beb0','#8c998f'],['#a3aea2','#74837b']];let y=-5;for(const[r,h]of[[0,18],[1,27],[2,28],[3,34]]){let x=r%2?-112+rr(0,10):-104+rr(0,8);while(x<0){let w=r?rr(34,56):rr(52,74);if(x+w>-16)w=4-x;const g=A_[min(2,r)],p=[[x+1.5,y+rr(-.8,.8)],[x+w-1,y+rr(-.8,.8)],[x+w-1.5,y+h-1],[x+1,y+h-1]];c.save();c.globalAlpha=x<-70?.86:1;poly(c,p,lin(c,0,y,0,y+h,[0,g[0]],[1,g[1]]),2.2,DUC.ink);c.restore();if(!r)stroke(c,[[x+5,y+3],[x+w-6,y+3]],2,'#f1f5ea',.8,{pr:()=>1});for(let i=0;i<4;i++)duDot(c,x+rr(0,w),y+(R()<.6?h-2:rr(2,h)),rr(9,17),any_(['#1f4a3c','#3f7258',DUC.moss,'#5f8a6c']),rr(.4,.85));x+=w}y+=h}
  c.fillStyle=lin(c,0,20,0,34,[0,'rgba(40,70,62,0)'],[1,'rgba(40,70,62,.34)']);c.fillRect(-100,20,104,80);duPole(c,-32,4,-31,-50,19,{w:['#a3ada2','#d6dccf','#5d6b66'],wob:.5,sd:3});duWound(c,-31,-38,19,4,5);c.lineWidth=5;c.strokeStyle=DUC.ink;c.beginPath();c.arc(-12,40,9,0,7);c.stroke();c.lineWidth=2.4;c.strokeStyle='#8a8f88';c.stroke();S=s0}}
/* what is left of the bridge that stood here before there was a boat. d: how deep it stands */
function duPier(c,w,sd,d){const s0=S;seed(sd);const D={w:['#7a6d58','#9a8b70','#413829']};for(const[a,b,k]of[[-26,-33,14],[4,3,17],[30,36,13]])duPole(c,b,d,a,rr(-9,-3),k,{sd:a+sd,wob:2});duPole(c,-58,24,60,17,12,{cap:0,moss:0,sd:4,...D});duPole(c,-46,62,46,56,9,{cap:0,moss:0,sd:8,...D});for(const x of[-27,4,31])duWound(c,x,14,15,3,4);poly(c,[[60,11],[66,9],[63,16],[70,18],[60,23]],'#c9b58c',1.4,DUC.ink);S=s0;duDeck(c,w,sd);for(let i=0;i<8;i++){seed(i+sd);duDot(c,rr(-40,40),rr(52,d-10),rr(12,20),any_(['#1b443b','#24524a','#3f7258']),rr(.6,.95))}S=s0}
{const f=duLedge;duLedge=l=>{if(l.k!=='q'&&l.k!=='z')return f(l);const s=A.s,k=l.dk||(l.dk='d'+l.k+(l.v||'')+(l.f||0)+(l.s||0)+(l.lg?l.lg.join():'')),o=s.led[k];if(o)return o;const Z_=min(1.5,A.k),d=l.lg&&l.lg[0]?l.lg[0][2]:168;
 return s.led[k]=l.k==='z'?spr(-76,-20,80,d+8,Z_,c=>duPier(c,Math.round(l.x1-l.x0),(l.s||0)+3,d)):spr(-130,-76,130,112,Z_,c=>{if(l.f<0)c.scale(-1,1);duLand(c,l.v,l.s||0)})}}
/* everything the boat is made of, each piece by itself. (0,0): the middle of its floor */
const duHull=(c,part)=>duBoat(c,0,5,DUL,{part,ax:-.15,aw:.33,ah:.25,warm:1,sd:9,moss:6});
const duFerryArt=(g,Z_)=>{g.duBb=spr(-160,-96,160,44,Z_,c=>{/* a cane to hang the lamp on */duPole(c,92,-10,74,-92,6,{cap:0,moss:0,w:['#a08a4e','#d3c080','#4f4322'],pr:k=>1.1-k*.5});stroke(c,qpts([75,-88],[70,-100],[58,-98],8),4,DUC.ink,1,{pr:()=>1});stroke(c,qpts([75,-88],[70,-100],[58,-98],8),2.2,'#c0aa66',1,{pr:()=>1});duHull(c,'back');for(const x of[46,58])duRope(c,qpts([x-10,-2],[x,-8],[x+10,-2],8),4)});
 g.duBf=spr(-160,-60,160,44,Z_,c=>duHull(c,'front'));
 g.duBr=spr(-160,0,160,66,1,c=>{c.save();c.scale(1,-.62);c.translate(0,-22);duHull(c);c.restore();c.save();c.globalCompositeOperation='destination-out';for(let i=0;i<9;i++){c.fillStyle='rgba(0,0,0,.5)';c.fillRect(-160,6+i*7,320,1.6+i*.28)}c.restore()},{fd:[0,0,0,46]});
 g.duOa=spr(-26,-66,26,86,Z_,c=>duOar(c,2,80,-4,-62,15));
 g.duLm=spr(-46,-4,46,74,Z_,c=>lantern(c,0,29,12.5,{str:13,col:DUC.red,hot:'#ffeab0',gl:'#ffb867',ga:.55,g:3.2}));
};
/* the water itself, and a ring on it. the ring stays with whatever else is thrown about */
const duWetArt=g=>{g.duWt=spr(0,0,512,112,1,duWater,{wrap:1});g.duLp=spr(0,0,512,DUD,1,c=>duLip(c,0),{wrap:1});g.duLg=spr(0,0,512,DUD,1,c=>duLip(c,1),{wrap:1});GL.drop(g.haz.t);g.haz=spr(0,0,8,8,1,()=>{});if(!FXS.durg)FXS.durg=spr(-66,-18,66,18,1,c=>{c.strokeStyle='#fff';for(const[r,w,a]of[[58,3.6,1],[38,2,.55]]){c.globalAlpha=a;c.lineWidth=w;c.beginPath();c.ellipse(0,0,r,r*.23,0,0,7);c.stroke()}c.globalAlpha=1})};
/* the bridge: its boats, its posts, and one run of boards for every bridge on this map */
const duBridgeArt=(L,g)=>{if(!g.duFb){const Z_=min(1.5,A.k);g.duFb=[0,1,2,3,4].map(i=>spr(-64,-14,64,52,Z_,c=>duBow(c,108,46,i)));g.duFp=spr(-10,-56,10,8,Z_,duPost)}for(const q of L.gm)if(q.k==='fuqiao'){const w=Math.round(q.x1-q.x0),k='duFd'+w;if(!g[k])g[k]=spr(-w/2-16,-12,w/2+16,26,min(1.5,A.k),c=>duDeck(c,w+22,5,{t:7}))}};
/* a rope between two places, as slack as it likes */
const duCord=(x0,y0,x1,y1,sg)=>{for(const[w,c]of[[2.6,HX('#2b2a24')],[1.5,HX('#c9b382')]]){let px=x0,py=y0;for(let i=1;i<=9;i++){const u=i/9,x=lp(x0,x1,u),y=lp(y0,y1,u)+4*sg*u*(1-u),l=Math.hypot(x-px,y-py)||1,a=-(y-py)/l*w,b=(x-px)/l*w;GL.quad(GL.white.t,px+a,py+b,x+a,y+b,x-a,y-b,px-a,py-b,0,0,1,1,c,0);px=x;py=y}}};
ROOM_.duferry={w:[1080,1400],f(r){const g=cl(r.w-380,620,780),a=(r.w-g)/2,b=a+g,L=r.L,m=r.rnd()<.5;r.pit(a,b);for(const[u,s]of[[a,1],[b,-1]]){const x=r.at(u);L.led.push({x0:x-60,x1:x+60,y:r.y,k:'q',v:(s>0)===m?'mu':'shi',f:s*r.f,s:r.rnd()*4|0,off:1,gift:1})}
  const z=r.led(a+g/2-44,88,66,'z',{gift:1}),q=r.led(a+g/2-DUB/2+(r.rnd()-.5)*60,DUB,0,'p',{v:'chuan',gift:1,a:0}),[p,e]=r.xx(a,b);room__(L,p,e,r.y);r.gim('chuan',{l:q,z,y:r.y,a:p+5,b:e-5-DUB,sd:r.f>0?0:1});
  r.foe(a-120,0);r.foe(b+90,0);r.foe(b+190,0);if(r.rnd()<.5)r.item(a+g/2,66,'soul',{n:3})}};
const duAt=g=>g.l.x0<g.a+1?0:g.l.x0>g.b-1?1:-1;
/* it has something to say when it is touched: wood, and a little water */
function duKnock(g,k){const c=(g.l.x0+g.l.x1)/2;SND.play('wood',.44*k,.78,pan(c),.15);SND.play('splat',.16*k,.62,pan(c));g.dv+=30*k;for(let i=0;i<2;i++)FX.add({s:'durg',x:c+rnd(-40,40),y:g.w+2,k0:.6,k1:2.1+i*.7,l:1+i*.35,a:.7*k,c:C_WHITE,z:1});for(let i=0;i<7*k;i++){const s=i%2?1:-1;FX.add({s:'drop',x:c+s*rnd(60,120),y:g.w+2,vx:s*rnd(20,150),vy:-rnd(70,210),g:760,l:.6,k0:rnd(.10,.22),k1:.05,vel:1,c:i%3?C_WHITE:HX('#a9c9bc'),z:1})}}
GIM.chuan=(g,h)=>{const l=g.l,c=l.x0+DUB/2;if(g.d===undefined){g.d=g.dv=g.an=g.av=g.la=g.lv=g.v=g.h=g.lean=g.ck=g.fx=0;g.ph=1;g.bo=.6;g.rp=1;g.rs=-1;g.call=-9;g.tx=l.x0;g.cy=l.y;g.fr=g.sd;g.dr=g.sd?-1:1;g.tu=g.sd?1:0;g.kx=g.dr}if(abs(P.x-c)>2400||abs(P.y-g.y)>1400)return;
 // there is no letting oneself down through the floor of a boat
 if(P.drop>0&&g.on&&P.x>l.x0-8&&P.x<l.x1+8&&P.y<l.y+34&&P.y>l.y-2){P.drop=0;P.y=l.y;P.vy=0;P.gr=true;P.on=l;P.jumped=0}
 const on=!P.dead&&P.on===l&&(P.gr||P.coy>.05),W_=g.b+DUB,mid=(g.a+W_)/2,over=P.x>g.a-4&&P.x<W_+4,by=abs(P.y-g.y)<260&&P.x>g.a-400&&P.x<W_+400,at=duAt(g),pv=g.v,x0_=l.x0;
 if(on){if(!g.on){/* in he steps: away from the bank he came from */g.dv+=26+min(90,abs(g.py||0)*.10);g.av+=cl((P.x-c)/DUB*2,-1,1)*.5;g.tx=at===0?g.b:at===1?g.a:g.fr?g.a:g.b;if(at>=0){g.h=.20;SND.play('cloth',.26,.8,pan(c));SND.play('wood',.36,.95,pan(c),.12)}}
  else if(at>=0&&!g.v&&g.h<=0&&g.tx===(at?g.b:g.a)){/* still in it on the other side: lean over the end that has water before it and it takes him back */const o=at?-1:1;g.lean=mvx()===o&&(P.x-c)*o>DUB/2-30?g.lean+h:0;if(g.lean>.10){g.lean=0;g.tx=at?g.a:g.b;g.h=.12}}
  // it stops at the end of the boat as long as there is water beyond it. whoever wants to go in all the same can jump
  if(P.gr&&(mvx()<0?x0_>g.a+16:mvx()>0&&x0_<g.b-16))P.edg=max(P.edg||0,h*2.5)}
 else if(by){if(!over){if(P.gr)g.fr=P.x<mid?0:1;if(T>g.call)g.tx=P.x<mid?g.a:g.b}else if(P.on===g.z&&P.gr)g.tx=cl(P.x-DUB/2,g.a,g.b)}
 g.on=on;g.py=P.gr?0:P.vy;
 // it is slow to start and slow to stop
 let x=l.x0;const d=g.tx-x,vm=on?264:T<g.call?470:340,ac=on?360:520;if(g.h>0)g.h-=h;else{const v=sgn(d)*min(vm,Math.sqrt(1.5*ac*abs(d))+7);g.v+=cl(v-g.v,-ac*1.6*h,ac*h)}let dx=g.v*h*(1+.12*sin(g.ph*2));if(abs(d)<.01){dx=0;x=g.tx;g.v=0}else if(abs(d)<.4||g.v*d>0&&abs(dx)>=abs(d)){dx=0;x=g.tx;if(abs(g.v)>4){duKnock(g,min(1,.35+abs(g.v)/90));if(on){SND.play('step',.3,.8,pan(c));shove(sgn(g.v)*.5,0,0)}g.rs=x<g.a+1?0:1;g.rp=1}g.v=0}x+=dx;
 // nose first, and while it waits the nose is to the water: with nobody in it, it swings round by itself as it comes in
 {const D=g.tx-x,w=abs(D)>170?sgn(D):on?0:g.tx===g.a?1:g.tx===g.b?-1:0;if(w)g.dr=w;const u=g.tu,v=g.dr>0?0:1;if(u!==v){g.tu=u<v?min(v,u+h/.62):max(v,u-h/.62);if((u-.5)*(g.tu-.5)<=0&&abs(P.x-x)<900){SND.play('splat',.10,.5,pan(x+DUB/2));FX.add({s:'durg',x:x+DUB/2,y:g.w+3,k0:.5,k1:1.9,l:1.1,a:.6,c:C_WHITE,z:1})}}const k=cos(PI*ss(0,1,g.tu));g.kx=abs(k)<.24?.24*(g.tu<.5?1:-1):k}
 const go=abs(g.v)>9,near=abs(P.x-c)<900;g.ph+=h*(go?on?4.3:5.4:.8);g.bo+=((go?1:at>=0?.28:.62)-g.bo)*min(1,h*2.5);g.rp=cl(g.rp+(at>=0&&!go&&g.h<=0?-h*3.4:h*5));
 if(go&&near){if(sin(g.ph)*g.ck<0){SND.play('wood',on?.10:.07,.48,pan(c));g.dv+=7}g.ck=sin(g.ph);if((g.fx-=h)<0){g.fx=.12;const s=sgn(g.v),q=c+s*126;FX.add({s:'durg',x:c-s*96,y:g.w+3,vx:-s*16,k0:.35,k1:1.25,l:1.25,a:.55,c:C_WHITE,z:1});for(let i=0;i<2;i++)FX.add({s:'drop',x:q,y:g.w+1,vx:s*rnd(10,90)+g.v*.5,vy:-rnd(30,abs(g.v)*.55),g:620,l:.45,k0:rnd(.08,.18),k1:.04,vel:1,c:C_WHITE,z:1})}}else g.ck=sin(g.ph);
 // how it lies in the water: lower with somebody in it, lower where he stands, its nose up when it starts
 let ld=on?4.4:0;for(const e of foes)if(!e.dead&&e.on===l)ld+=1.6;g.dv+=((ld-g.d)*130-g.dv*8.5)*h;g.d+=g.dv*h;const acc=cl((g.v-pv)/h,-600,600);g.av+=(((on?cl((P.x-c)/(DUB/2),-1,1)*.036:0)-acc*.00008+.010*g.bo*sin(T*1.45)-g.an)*85-g.av*6.5)*h;g.an+=g.av*h;g.lv+=((-acc*.0009-g.an*1.2-g.la)*46-g.lv*1.9)*h;g.la+=g.lv*h;
 const yb=lp(g.ya??g.y,g.yb??g.y,cl((x-g.a)/(g.b-g.a)))+g.d+g.bo*(1.7*sin(T*1.9+1)+.8*sin(T*3.1));g.cy=yb;const y=yb+(on?Math.tan(g.an)*cl(P.x-x-DUB/2,-DUB/2,DUB/2):0),dy=y-l.y;dx=x-l.x0;l.x0=x;l.x1=x+DUB;l.y=y;parkRide(l,dx,dy)};
GIMD.chuan=(g,z,vis)=>{const l=g.l,S_=A.s.g;if(!S_.duBb||!vis(l.x0-90,l.x1+90,l.y-110,l.y+50))return;const c=(l.x0+l.x1)/2,y=g.cy??l.y,a=g.an||0,k=g.kx||1,f=k<0?-1:1,cs=cos(a),sn=sin(a),X=(u,v)=>c+u*k*cs-v*sn,Y=(u,v)=>y+u*k*sn+v*cs;
 if(!z){const p=g.rs===0?g.a-5-31:g.rs===1?g.b+DUB+5+31:0;if(p){const s=g.rs?-1:1,e=-s*f*122,py=(g.rs?g.yb:g.ya)??g.y,u=g.rp*g.rp*(3-2*g.rp);duCord(p+s*7,py-42,lp(X(e,-25),p+s*26,u),lp(Y(e,-25),py+30,u),lp(13,2,u))}
  GL.putr(S_.duOa,X(-112,-27),Y(-112,-27),a+f*(.52+(abs(g.v)>9?.24:.05)*sin(g.ph||0)),f,1);GL.putr(S_.duBb,c,y,a,k,1);GL.putr(S_.duLm,X(58,-97),Y(58,-97),a+(g.la||0)+.03*sin(T*1.3))}
 else{const q=.9+.1*sin(T*7)*sin(T*2.3);GL.putr(S_.duBf,c,y,a,k,1);{/* what one sees of it in the water, as far as there is water */const R_=S_.duBr,w=160*abs(k),a=max(c-w,g.a),b=min(c+w,g.b+DUB),u=x=>k<0?(c+w-x)/(2*w):(x-c+w)/(2*w),y0=g.w+3+R_.y,y1=y0+R_.h;for(let p=a;p<b;){const l=p-a,r=b-p;let e=b-18,q=1;if(l<18&&a>c-w){e=p+6;q=(l+3)/18}else if(r<=18){e=p+6;if(b<c+w)q=max(0,(r-3)/18)}e=min(e,b);GL.quad(R_.t.t,p,y0,e,y0,e,y1,p,y1,u(p),0,u(e),1,duA(.34*q),0);p=max(e,p+1)}}GL.putr(FXS.glow,X(58,-60),Y(58,-60),0,1.5,1.5,.34*q,HX('#ffb45a'),0xb0000000);GL.putr(FXS.glow,X(58,0),g.w+26,0,.30,.95,.55*q,HX('#ffb45a'),0x80000000)}};
/* ================= the bridge of boats =================
   造舟为梁: boats lashed side by side from bank to bank and boards laid over them. from the bridge one sees them head on, and they see him.
   each of them goes down a little under a foot and takes its neighbours along */
function duBow(c,w,h,i){const s0=S;seed(i*31+7);const B=[['#a98a62','#7f6547','#4b3a29'],['#94805f','#6f5d47','#443829'],['#b39768','#87693f','#50402b'],['#8d8068','#695d4b','#413a30'],['#9f845c','#77603f','#483a28']][i%5],q=[[-w*.47,3],[w*.47,3],...qpts([w*.47,3],[w*.44,h*.62],[w*.20,h],12).slice(1),...qpts([-w*.20,h],[-w*.44,h*.62],[-w*.47,3],12)],in_=()=>{c.beginPath();q.forEach((a,j)=>j?c.lineTo(...a):c.moveTo(...a));c.closePath()};
 in_();c.fillStyle=lin(c,0,2,0,h,[0,B[0]],[.46,B[1]],[1,B[2]]);c.fill();c.save();in_();c.clip();
 c.fillStyle=lin(c,-w*.5,0,w*.5,0,[0,'rgba(30,24,16,.46)'],[.26,'rgba(30,24,16,.04)'],[.6,'rgba(30,24,16,0)'],[1,'rgba(30,24,16,.40)']);c.fillRect(-w,0,w*2,h);
 // the red it was painted once, down the middle
 if(i%5!==3){c.fillStyle=rgba(DUC.red,.50);c.beginPath();c.moveTo(-w*.075,4);c.lineTo(w*.075,4);c.lineTo(w*.045,h*.84);c.lineTo(-w*.045,h*.84);c.closePath();c.fill();for(let j=0;j<18;j++){c.fillStyle=rgba(B[1],rr(.4,.9));c.fillRect(rr(-.09,.06)*w,rr(.1,.8)*h,rr(2,9),rr(1,2.4))}}
 // and an eye on either side of that, or what the rain has left of it: they look up the river
 for(const d of[-1,1]){const r=w*.050;c.save();c.translate(d*w*.255,h*.43);c.rotate(d*.16);c.globalAlpha=.80;c.fillStyle='#ddd3b8';c.beginPath();c.ellipse(0,0,r*1.5,r*.98,0,0,7);c.fill();c.globalAlpha=.92;c.fillStyle='#1f2a28';c.beginPath();c.arc(-d*r*.12,r*.05,r*.60,0,7);c.fill();c.globalAlpha=.85;c.lineWidth=1.7;c.strokeStyle=DUC.ink;c.beginPath();c.ellipse(0,0,r*1.5,r*.98,0,0,7);c.stroke();c.globalAlpha=1;stroke(c,qpts([-r*2,-r*.2],[0,-r*2.1],[r*2,-r*.2],10),2,'#8f2e1e',.8,{pr:k=>.4+.9*sin(PI*k)});c.restore()}
 // boards, bent the way the boat is
 for(const v of[.24,.47,.70]){const p=qpts([-w*.5,h*v-3],[0,h*v+5],[w*.5,h*v-3],12);stroke(c,p,1.8,DUC.ink,.62,{pr:()=>1});stroke(c,p.map(a=>[a[0],a[1]+1.8]),1.1,B[0],.55,{pr:()=>1})}for(let j=0;j<12;j++){const x=rr(-.4,.4)*w,y=rr(.08,.8)*h;stroke(c,[[x,y],[x+rr(9,24),y+rr(-1,1)]],1,j%3?DUC.ink:B[0],.45,{pr:k=>1-k})}
 for(let j=0;j<15;j++)duDot(c,rr(-.40,.40)*w,h*rr(.80,1.0),rr(9,16),any_(['#1f4a3c','#3f7258','#2f5148',DUC.moss]),rr(.45,.9));c.restore();stroke(c,q.slice(1),2.6,DUC.ink,.95,{pr:()=>1});
 // the beam across its head, and what it is tied with
 duPole(c,-w*.53,3,w*.53,2,11,{moss:0,cap:0,sd:i*3+1});for(const d of[-1,1])duWound(c,d*w*.40,2,12,3,4);S=s0}
/* the posts that carry the rope, one to every boat */
const duPost=c=>{duPole(c,0,4,-1,-46,8,{sd:3,moss:3});duWound(c,-1,-38,9,3,4)};
/* n boats: how deep each of them is pressed down, and how fast. the banks do not give */
ROOM_.dufu={w:[760,1060],f(r){const g=cl(r.w-230,500,740),a=(r.w-g)/2,n=Math.round(g/106),L=r.L,[p,e]=r.xx(a,a+g),w=(e-p)/n,l=[];r.pit(a,a+g);room__(L,p,e,r.y);for(let i=0;i<n;i++){const q={x0:p+i*w,x1:p+(i+1)*w,y:r.y,k:'p',v:'fu',s:i,gift:1,a:0};L.led.push(q);l.push(q)}r.gim('fuqiao',{x0:p,x1:e,y:r.y,n,l});
  L.items.push({x:(p+e)/2,y:r.y,k:'soul',n:3});r.foe(a-100,0);r.foe(a+g+80,0);r.foe(a+g+170,0)}};
const duSag=(g,x)=>{const n=g.n,w=(g.x1-g.x0)/n,u=(x-g.x0)/w-.5,i=Math.floor(u),f=u-i,k=f*f*(3-2*f),d=j=>j<0||j>=n?0:g.d[j];return i<0&&u<=-.5||u>=n-.5?0:i<0?d(0)*ss(-.5,0,u):i>=n-1?d(n-1)*(1-ss(n-1,n-.5,u)):d(i)*(1-k)+d(i+1)*k},duTop=(g,x)=>lp(g.ya??g.y,g.yb??g.y,cl((x-g.x0)/(g.x1-g.x0)))+duSag(g,x);
GIM.fuqiao=(g,h)=>{const n=g.n,W_=(g.x1-g.x0)/n;if(!g.d){g.d=Array(n).fill(0);g.v=Array(n).fill(0);g.q=Array(n).fill(0);g.r=Array(n).fill(0);g.at=-1}if(P.x<g.x0-1500||P.x>g.x1+1500||abs(P.y-g.y)>1200)return;const q=g.q,D=g.d,V=g.v;
 // no letting oneself down between the boards
 if(P.drop>0&&g.at>=0&&P.x>g.x0-6&&P.x<g.x1+6&&P.y>g.y-6&&P.y<g.y+40){P.drop=0;P.y=duTop(g,P.x);P.vy=0;P.gr=true;P.on=g.l[g.at];P.jumped=0}
 for(let i=0;i<n;i++)q[i]=1.5*sin(T*1.5+i*1.9)+.9*sin(T*2.3-i*1.1);const put=(b,m)=>{const u=(b.x-g.x0)/W_-.5;for(let i=0;i<n;i++){const k=1-abs(u-i)*.72;if(k>0)q[i]+=m*k}};
 const i=P.gr&&P.on?g.l.indexOf(P.on):-1;if(i>=0){put(P,8.5);if(g.at<0){const f=min(210,34+max(0,g.py||0)*.24);V[i]+=f;if(i)V[i-1]+=f*.4;if(i<n-1)V[i+1]+=f*.4;if(f>90){SND.play('wood',.30,.72,pan(P.x),.1);SND.play('splat',.16,.7,pan(P.x))}}else if(i!==g.at){V[i]+=46;SND.play('wood',.09,rnd(.8,1),pan(P.x))}}g.at=i;g.py=P.gr?0:P.vy;for(const e of foes)if(!e.dead&&e.gr&&e.on&&e.on.v==='fu'&&e.x>g.x0&&e.x<g.x1)put(e,5);
 for(let i=0;i<n;i++)V[i]+=((q[i]-D[i])*96+((D[i-1]||0)+(D[i+1]||0)-2*D[i])*30-V[i]*6.2)*h;const near=near_((g.x0+g.x1)/2,g.y,1000);
 for(let i=0;i<n;i++){D[i]=cl(D[i]+V[i]*h,-9,17);g.r[i]-=h;if(near&&abs(V[i])>34&&g.r[i]<=0){g.r[i]=.34;const x=g.x0+(i+.5)*W_;FX.add({s:'durg',x,y:g.w+3,k0:.7,k1:1.5,l:.95,a:min(.7,abs(V[i])/140),c:C_WHITE,z:1})}
  const l=g.l[i],c=(l.x0+l.x1)/2,y=duTop(g,abs(P.x-c)<W_?cl(P.x,l.x0,l.x1):c),dy=y-l.y;l.y=y;if(dy)parkRide(l,0,dy)}};
GIMD.fuqiao=(g,z,vis)=>{const S_=A.s.g;if(!g.d||!S_.duFb||!vis(g.x0,g.x1,g.y-60,g.y+60))return;const n=g.n,W_=(g.x1-g.x0)/n;
 if(!z){let px=0,py=0;for(let i=0;i<=n;i++){const x=g.x0+i*W_,y=duTop(g,x)-5;GL.put(S_.duFp,x,y,1);if(i)duCord(px,py-38,x,y-38,9);px=x;py=y}
  const d=S_['duFd'+Math.round(g.x1-g.x0)];if(d){const a=d.x,b=d.x+d.w,c=(g.x0+g.x1)/2,m=n*4,s=(b-a)/m;for(let i=0;i<m;i++){const X=c+a+i*s,Q=X+s,p=duTop(g,cl(X,g.x0,g.x1))+d.y,q=duTop(g,cl(Q,g.x0,g.x1))+d.y;GL.quad(d.t.t,X,p,Q,q,Q,q+d.h,X,p+d.h,i/m,0,(i+1)/m,1,GL.WHITE,0)}}}
 else for(let i=0;i<n;i++){const x=g.x0+(i+.5)*W_,y=duTop(g,x),s=S_.duFb[(i*3+(g.x0|0))%5],k=W_/108;GL.putr(s,x,y+9,(duTop(g,x+30)-duTop(g,x-30))/60,k,1)}};
/* ================= rafts =================
   canes lashed together, both ends bent up over a fire, somebody's pole and creel still on them. they lie on the water, drift from bank to bank, and go down a little where he stands */
const DUPC=[['#aaa25e','#e0d99c','#4a4826'],['#939e5c','#cad092','#3e4420'],['#bba96a','#e9dca0','#574a28']];
function duPai(c,w,s){const s0=S;seed(s*13+w);const e=25,B=w/2+e,way=(o,y,k)=>[...qpts([-B+o,y-17*k],[-B+o+e*.6,y+1],[-B+o+e*1.7,y],10),...line(-B+o+e*1.7+6,y,B-o-e*1.7-6,y,12,.4,s+o),...qpts([B-o-e*1.7,y],[B-o-e*.6,y+1],[B-o,y-17*k],10)];
 duPole(c,-w*.5+11,-2,-w*.5-5,-92,5,{cap:0,moss:0,w:['#a08a4e','#d3c080','#4f4322'],sd:s+4});duCreel(c,-w*.5+30,-4,21,20,s+3,{lid:0});
 [[9,-6,7.5,1],[0,3,12,1],[15,13,9,.55]].forEach(([o,y,h,k],i)=>{const C=DUPC[(s+i)%3],p=way(o,y,k);stroke(c,p,h+3,DUC.ink,1,{pr:()=>1});stroke(c,p,h,C[0],1,{pr:()=>1});stroke(c,p.map(q=>[q[0],q[1]-h*.22]),h*.38,C[1],.95,{pr:()=>1});stroke(c,p.map(q=>[q[0],q[1]+h*.36]),h*.24,C[2],.55,{pr:()=>1});
  for(let x=-w/2+rr(4,16);x<w/2-4;x+=rr(23,33)){stroke(c,qpts([x,y-h*.52],[x+2.4,y],[x,y+h*.52],6),2,DUC.ink,.85,{pr:()=>1});stroke(c,qpts([x+3,y-h*.42],[x+5,y-h*.1],[x+3.6,y+h*.2],6),1.4,'#f3ecc0',.7,{pr:()=>1})}
  if(i<2)for(const d of[-1,1]){const q=p[d<0?0:p.length-1];c.fillStyle='#e7dcae';c.beginPath();c.ellipse(q[0],q[1],h*.30,h*.46,d*.7,0,7);c.fill();c.lineWidth=1.5;c.strokeStyle=DUC.ink;c.stroke();c.fillStyle='#4c4a26';c.beginPath();c.ellipse(q[0],q[1],h*.12,h*.20,d*.7,0,7);c.fill()}});
 for(const u of[-.37,.02,.38])for(const d of[-2.6,2.6])duRope(c,qpts([w*u+d-1,-10],[w*u+d+2.4,3],[w*u+d+.5,18],8),3);
 for(let i=0;i<13;i++)duDot(c,rr(-.52,.52)*w,rr(13,20),rr(9,17),any_(['#1f4a3c','#3f7258',DUC.moss]),rr(.55,.95));S=s0}
{const f=duLedge;duLedge=l=>{if(l.v!=='pai')return f(l);const s=A.s,w=Math.round(l.x1-l.x0),k='pai'+w+'_'+(l.s||0),o=s.led[k];return o||(s.led[k]=spr(-w/2-40,-104,w/2+40,30,min(1.5,A.k),c=>duPai(c,w,l.s||0)))}}
/* what the map deals out as a thing in the air over a gap is put down on the river. it reaches both banks, and two of them on one river meet in the middle */
function duFloat(L){const W=new Map();for(const l of L.led){if(l.k!=='p'||!l.mv||l.mv.ay||l.v&&l.v!=='raft')continue;const m=l.mv,w=l.x1-l.x0,a=min(m.x,m.x+m.ax),b=max(m.x,m.x+m.ax)+w,g=L.gm.find(h=>h.k==='haz'&&h.v==='he'&&h.x0<=a+6&&h.x1>=b-6&&h.y>l.y&&h.y-l.y<112);if(g)(W.get(g)||W.set(g,[]).get(g)).push({l,w,a,b,f:m.ax<0?-1:1})}
 for(const[g,R_]of W){R_.sort((p,q)=>p.a-q.a);R_.forEach((q,i)=>{const n=R_[i+1],p=R_[i-1];if(!p)q.a=g.x0+3;if(!n)q.b=g.x1-3;else{const m=(q.b+n.a)/2;q.b=m-13;n.a=m+13}});for(const q of R_){const{l,w,a,b,f}=q,m=l.mv;m.x=f>0?a:b-w;m.ax=f*(b-w-a);m.y=l.y=g.y-10;l.v='pai';l.a=0;l.x0=m.x;l.x1=m.x+w;L.gm.push({k:'pai',l,x0:a,x1:b,y:g.y-10,w:g.y,nb:R_.length>1,d:0,v:0,r:0,rv:0,s:Math.round(a)%9})}}}
GIM.pai=(g,h)=>{const l=g.l;if(P.x<g.x0-1500||P.x>g.x1+1500||abs(P.y-g.y)>1200)return;const w=(l.x1-l.x0)/2,c=l.x0+w,mx_=l.x0-(g.px??l.x0);g.px=l.x0;
 if(P.drop>0&&g.on&&P.x>l.x0-8&&P.x<l.x1+8&&P.y>l.y-2&&P.y<l.y+34){P.drop=0;P.y=l.y;P.vy=0;P.gr=true;P.on=l;P.jumped=0}
 const on=!P.dead&&P.on===l&&(P.gr||P.coy>.05),u=cl((P.x-c)/w,-1,1);let q=1.3*sin(T*1.6+g.s)+.7*sin(T*2.7+g.s*2),r=.012*sin(T*1.2+g.s);
 if(on){q+=5.5;r+=u*.050;if(!g.on){const f=min(150,34+max(0,g.py||0)*.17);g.v+=f;g.rv+=u*f*.006;SND.play('wood',.30,1.25,pan(P.x),.1);if(f>80)SND.play('splat',.18,.8,pan(P.x));duRip2(g,P.x,f/130)}}else if(g.on){g.v-=30;g.rv-=u*.12}
 g.on=on;g.py=P.gr?0:P.vy;for(const e of foes)if(!e.dead&&e.gr&&e.on===l){q+=3.5;r+=cl((e.x-c)/w,-1,1)*.03}
 g.v+=((q-g.d)*95-g.v*6.4)*h;g.d=cl(g.d+g.v*h,-7,14);g.rv+=((r-g.r)*80-g.rv*5.4)*h;g.r+=g.rv*h;l.mv.y=g.y+g.d;
 // two of them touch, or one touches the bank
 const s=sgn(mx_);if(s&&g.sg&&s!==g.sg&&near_(c,g.y,620)){SND.play('wood',.13,1.35,pan(c));g.v+=9;g.rv-=s*.10;duRip2(g,s<0?l.x1:l.x0,.5)}if(s)g.sg=s;
 if((g.fx=(g.fx||0)-h)<0){g.fx=.42;if(abs(mx_)>.35&&near_(c,g.y,800))duRip2(g,c-s*(w+12),.05)}};
/* a ring runs out as far as there is water and no further */
const duRip2=(g,x,k)=>{x=cl(x,g.x0+26,g.x1-26);const m=(min(x-g.x0,g.x1-x)+6)/58;for(let i=0;i<2;i++)FX.add({s:'durg',x,y:g.w+3,k0:min(m,.3)*.8,k1:min(m,(1+i*.7)*min(1.4,.6+k)),l:.8+i*.3,a:min(.8,.35+k*.4),c:C_WHITE,z:1})};
GIMD.pai=(g,z,vis)=>{const l=g.l;if(!vis(l.x0-40,l.x1+40,l.y-100,l.y+40))return;const c=(l.x0+l.x1)/2;if(!z)GL.putr(duLedge(l),c,l.y,g.r||0);else{const w=(l.x1-l.x0)/2+14,y=g.w+1;for(const d of[-1,1])GL.putr(FXS.durg,c+d*w*.62,y+2+1.2*sin(T*2+d),0,w/104,.42,.42,C_WHITE)}};
/* ================= egrets =================
   one is asleep on the roof of the boat, which says how long nobody has used it. a few more stand by the water. they look up when he comes and are gone when he is there */
const DUEW=['#fdfdf5','#dfe8df','#b4c6bd'];
function duEgret(c,k){const s0=S;seed(k*7+5);const I=DUC.ink,W=DUEW,fil=(p,f,lw=1.25,a=.85)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fillStyle=f;c.fill();if(lw)stroke(c,[...p,p[0]],lw,I,a,{pr:()=>1})},bill=(x,y,a,l=13)=>{const q=[x+cos(a)*l,y+sin(a)*l];stroke(c,[[x-1,y],[lp(x,q[0],.5),lp(y,q[1],.5)-.5],q],3,'#1d2422',1,{pr:u=>1.1-u*.85});stroke(c,[[x-1,y+.2],[x+3.2*cos(a),y+3.2*sin(a)]],2.4,'#e2b23c',1,{pr:()=>1})},head=(x,y,a)=>{c.beginPath();c.ellipse(x,y,4.6,3.3,a,0,7);c.fillStyle=W[0];c.fill();c.lineWidth=1.1;c.strokeStyle=rgba(I,.85);c.stroke();bill(x+cos(a)*4,y+sin(a)*4,a);c.fillStyle='#1d2422';c.beginPath();c.arc(x+1.4*cos(a)+.7*sin(a),y-1+1.4*sin(a),.95,0,7);c.fill()},neck=(p,w)=>{stroke(c,p,w+2.2,I,.9,{pr:()=>1});stroke(c,p,w,W[0],1,{pr:()=>1});stroke(c,p.map(q=>[q[0]+w*.18,q[1]+w*.2]),w*.34,W[1],.9,{pr:()=>1})};
 /* one wing, seen a little from above. A, B: how high its two halves are raised; d -1: the far one */
 const wing=(d,A_,B_,fold,o)=>{const y1=-19*sin(A_)+d*.36*19*cos(A_),y2=(-31*sin(B_)+d*.36*31*cos(B_))*fold,R_=[7,-3],E=[9.5,-3+y1],T_=[-7+o,-3+y1+y2],m=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)],r2=[-13,-1],e2=[-10,-1+y1*.96],p=[R_,...qpts(R_,[11,-3+y1*.5],E,6).slice(1),...qpts(E,m(E,T_,.5).map((v,i)=>i?v:v+2.5),T_,8).slice(1)],n=4,t=[],F_=[];
  // four long feathers at the end of it, then an even edge
  for(let i=0;i<n;i++){const u=i/n,g=(1-u),q=m(T_,e2,u*.94+.02),z=m(T_,e2,(i+.62)/n*.94+.02),w=m(T_,e2,(i+1)/n*.94+.02);F_.push([q[0]-5*g-1,q[1]]);t.push(...qpts(i?m(T_,e2,u*.94):T_,[q[0]-6.5*g-1.4,q[1]-(y2>0?1:-1)*1.4],[z[0]-3.4*g-.6,z[1]],4),[w[0]+1.6*g,w[1]])}
  fil([...p,...t,...qpts(e2,m(e2,r2,.5).map((v,i)=>i?v:v-1.5),r2,6)],d>0?W[0]:W[1],1.3);for(let i=0;i<n;i++)stroke(c,[m(E,T_,.95-i*.24),m(m(E,T_,.95-i*.24),F_[i],.55),F_[i]],.95,'#7f938a',.55,{pr:k=>1-k*.4});stroke(c,[m(R_,E,.2),m(m(R_,E,.5),m(r2,e2,.5),.3),m(E,e2,.25)],1,'#7f938a',.45,{pr:()=>1})};
 if(k<3){// on its feet: asleep on one leg, wide awake, about to jump
  const y=k===2?8:0,leg=(a,b,d)=>{stroke(c,[a,b,d],2.1,'#2a302e',1,{pr:()=>1});stroke(c,[[d[0]-2,d[1]],[d[0]+5.5,d[1]+.4]],1.9,'#c9a13a',1,{pr:u=>1.1-u*.5})};
  if(k===0){stroke(c,[[-1,-22],[4,-15],[-1,-13]],1.9,'#2a302e',.9,{pr:()=>1});leg([1,-22],[.4,-11],[1,0])}else if(k===1){leg([-3,-22],[-4,-11],[-3,0]);leg([3,-22],[3,-11],[4.5,0])}else{leg([-3,-14],[-10,-7],[-3,0]);leg([4,-14],[-3,-7],[4.5,0])}
  const B=qpts([13,-41+y],[-2,-46+y],[-20,-24+y],10),U=qpts([-20,-24+y],[4,-14+y],[13,-41+y],12);
  if(k)neck(k===1?[...qpts([9,-36],[19,-44],[11,-53],8),...qpts([11,-53],[7,-61],[11.5,-67],6).slice(1)]:[...qpts([10,-28],[21,-33],[17,-41],8),...qpts([17,-41],[15,-47],[20,-50],6).slice(1)],5);
  fil([...B,...U],lin(c,0,-44+y,0,-16+y,[0,W[0]],[.55,W[0]],[1,W[2]]));
  // the wing laid over it, and the plumes it wears in spring
  stroke(c,qpts([9,-37+y],[-4,-39+y],[-19,-24+y],10),1.2,'#7f938a',.8,{pr:u=>1-u*.4});for(let i=0;i<4;i++)stroke(c,qpts([6-i*3,-33+y+i*2.6],[-8-i*2,-30+y+i*2],[-22-i*.8,-20+y+i*2.4],8),1.05,'#7f938a',.62,{pr:u=>1-u*.7});for(let i=0;i<3;i++)stroke(c,qpts([-13,-27+y],[-21,-24+y+i],[-27-i,-16+y+i*2.4],6),1.1,'#8fa298',.75,{pr:u=>1-u*.8});
  if(!k){neck([...qpts([10,-35],[19,-35],[15,-43],8)],5.5);head(14,-46,.34);for(let i=0;i<3;i++)stroke(c,qpts([13,-31],[15+i,-26],[14+i*1.4,-20],5),1,'#8fa298',.7,{pr:u=>1-u*.8})}else if(k===1){head(13,-69.5,-.06);stroke(c,qpts([10,-70],[2,-70],[-3,-65],6),1,I,.8,{pr:u=>1-u*.7})}else{head(22,-52.5,-.12);c.save();c.translate(-4,-29);c.rotate(-.42);wing(-1,1.15,1.05,1,-2);wing(1,1.05,.80,1,-2);c.restore()}}
 else{// eight pictures of one beat. on the way down the tips trail above, on the way up they hang
  const f=(k-3)/8*TAU,A_=1.02*cos(f)+.16;c.save();c.translate(0,1.6*sin(f+.5));for(const q of[-1,1])stroke(c,[[-14,1.5],[-26,2.6+q*.7],[-39,3.4+q*1.6]],1.8,'#2a302e',.95,{pr:()=>1});stroke(c,[[-38,4],[-45,4.6]],2,'#c9a13a',.95,{pr:u=>1-u*.4});wing(-1,A_,A_+.62*sin(f),sin(f)<0?.80:1,3*sin(f));
  neck(qpts([12,-1],[21,3.5],[22,-5],8),4.6);fil([...qpts([16,-2.5],[4,-9],[-13,-3],10),[-22,.5],[-20,3.6],...qpts([-13,4],[5,7.5],[16,-2.5],10)],lin(c,0,-7,0,6,[0,W[0]],[.5,W[0]],[1,W[2]]));head(23.5,-6.4,.10);wing(1,A_,A_+.62*sin(f),sin(f)<0?.80:1,3*sin(f));c.restore()}S=s0}
const duEgretArt=g=>{const Z_=min(2.2,A.k*1.5);g.duLu=[];for(let i=0;i<11;i++){const b=i<2?[-34,-78,34,6]:i<3?[-64,-104,42,6]:[-52,-60,44,56];g.duLu.push(spr(...b,Z_,c=>duEgret(c,i)))}};
/* where one is just now: on its own two feet, or on the roof of the boat */
const duLuAt=q=>{if(!q.g)return[q.x,q.y];const g=q.g,k=g.kx||1,a=g.an||0;return[(g.l.x0+g.l.x1)/2+q.u*k*cos(a)-q.v*sin(a),(g.cy??g.l.y)+q.u*k*sin(a)+q.v*cos(a)]};
GIM.lu=(g,h)=>{let n=0;for(const q of g.b){if(q.s===3){n++;/* and when he has been gone for a good while they are back */q.t+=h;if(q.t>24&&abs(P.x-(q.g?q.g.l.x0:q.x))+abs(P.y-(q.g?q.g.y:q.y))>1500){q.s=0;q.t=3;q.a=0;q.w=undefined;g.go=0}continue}
  if(q.s<2){const[x,y]=duLuAt(q),dx=P.x-x,d=abs(dx),dy=abs(P.y-(q.g?q.g.y:y)),hot=P.act||abs(P.vx)>120||!P.gr,go=!P.dead&&(q.g?q.g.on:d<(hot?215:120)&&dy<170)||g.go;
   q.t-=h;if(q.s===0){if(d<430&&dy<260||q.t<0){q.s=1;q.t=rnd(.7,1.6);if(d<430)q.f=dx>0?1:-1}}else if(q.t<0&&!(d<430&&dy<260)){q.s=0;q.t=rnd(3,9)}
   if(go){g.go=1;q.w=(q.w??q.i*.11+rnd(0,.05))-h;if(q.w<0){q.s=2;q.t=.10;q.X=x;q.Y=y;const D=q.g?(q.g.tx>=q.g.l.x0?1:-1):dx>0?-1:1;/* ahead of the boat, or away from him */q.f=D;q.vx=0;q.vy=0;q.ph=0}}continue}
  // up and away: hard at first, then long and even
  if(q.t>0){q.t-=h;if(q.t<=0){q.vx=q.f*rnd(120,160);q.vy=-rnd(180,215);SND.play('flap',.30,rnd(1.15,1.4),pan(q.X),.1);for(let i=0;i<4;i++)FX.add({s:q.g?'drop':'dust',x:q.X+rnd(-10,10),y:q.Y-4,vx:rnd(-50,50),vy:-rnd(10,60),g:300,l:.45,k0:.12,k1:.05,a:.8,c:C_WHITE,z:1})}continue}
  q.a=(q.a||0)+h;q.ph+=h*(q.a<.8?3.7:q.a<2?3:2.3);q.vx+=(q.f*(236+q.i*26)-q.vx)*min(1,h*1.1);q.vy+=((q.a<.5?-120:-38-q.i*11)-q.vy)*min(1,h*1.7);q.X+=q.vx*h;q.Y+=(q.vy-34*sin(q.ph*TAU))*h;if(q.a>7||abs(q.X-P.x)>1500){q.s=3;q.t=0}}
 g.off=n===g.b.length};
GIMD.lu=(g,z,vis)=>{if(!z||g.off)return;const S_=A.s.g.duLu;if(!S_)return;for(const q of g.b){if(q.s===3)continue;if(q.s<2){const[x,y]=duLuAt(q);if(!vis(x-40,x+40,y-80,y+10))continue;GL.putr(S_[q.s],x,y+(q.g?0:1),q.g?(q.g.an||0)*.6:0,q.f,1);continue}
  if(!vis(q.X-60,q.X+60,q.Y-60,q.Y+60))continue;if(q.t>0){GL.putr(S_[2],q.X,q.Y,0,q.f,1);continue}const k=1-.26*min(1,q.a/5),y=q.Y-24*min(1,q.a*6)-6;GL.putr(S_[3+((q.ph%1+1)%1*8|0)],q.X,y,q.f*cl(q.vy/520,-.5,.2),q.f*k,k,q.a>5.5?max(0,1-(q.a-5.5)/1.5):1)}};
/* one on the boat, and a few wherever there is a bank to stand on */
function duBirds(L,rnd){let n=0;for(const g of L.gm.filter(g=>g.k==='chuan'))L.gm.push({k:'lu',b:[{g,u:-36,v:-69,s:0,t:2,f:-1,i:0}]});
 const W=L.gm.filter(g=>g.k==='haz'&&g.v==='he');for(const g of W){if(n>1)break;if(n&&rnd()<.4)continue;for(const s of rnd()<.5?[-1,1]:[1,-1]){const X=(s<0?g.x0:g.x1)+s*(70+rnd()*60),y=sit(L,X,g.y-30),m=1+(rnd()*2.6|0),b=[];if(abs(y-(g.y-24))>40||[...L.items,...L.wp,...(L.folk||[])].some(o=>abs(o.x-X)<120&&abs(o.y-y)<120)||L.gm.some(q=>q.k==='lu'&&q.b.some(o=>o.x&&abs(o.x-X)<500&&abs(o.y-y)<300)))continue;for(let i=0;i<m;i++){const x=X+s*i*(46+rnd()*22);if(i&&W.some(h=>x>h.x0-24&&x<h.x1+24&&abs(h.y-24-y)<90))break;b.push({x,y:sit(L,x,y-30),s:0,t:rnd()*7,f:rnd()<.5?-1:1,i})}L.gm.push({k:'lu',b});n++;break}}}
/* ================= what stands where =================
   the map deals its scenery out by dice. a landing wants air between things: nothing twice in sight, trees only behind a deck or where there is fighting, birds and boats by the water */
const DUHW=[176,142,176,196,152,168,122,150];
function duDeal(L,rnd){const wet=L.gm.filter(g=>g.k==='haz'),O=[],I_=[],H=[],far=(A,x,y,w)=>A.every(d=>abs(d.y-y)>330||abs(d.x-x)>w+d.w_),tree=d=>L.ar.some(a=>abs(a.y-d.y)<80&&d.x>a.x0-60&&d.x<a.x1+60)||L.led.some(l=>(l.k==='d'||l.k==='b')&&!l.hole&&l.x1>d.x-110&&l.x0<d.x+110&&l.y<d.y+20&&l.y>d.y-430),nigh=d=>wet.some(g=>abs(g.y-24-d.y)<60&&(abs(g.x0-d.x)<360||abs(g.x1-d.x)<360));
 const pick_=(W,A,d)=>{let S=0;const w=W.map(([i,v])=>{const n=A.filter(q=>q.i===i&&abs(q.y-d.y)<330).reduce((m,q)=>min(m,abs(q.x-d.x)),1e9);v*=n<1150?.02:n<1900?.4:1;S+=v;return v});let t=rnd()*S;for(let j=0;j<w.length;j++)if((t-=w[j])<=0)return W[j][0];return W[0][0]};
 // what the ferry has put there itself stays
 for(const d of L.dec)if(d.du){d.w_=DUHW[d.i]*d.s*.8;O.push(d)}
 for(const d of L.dec){if(d.du)continue;if(!d.k){const T_=tree(d);d.i=pick_(T_?[[0,2],[4,1.4],[7,.5]]:nigh(d)?[[7,2.6],[5,1.6],[3,1.5],[0,1.6],[6,.6]]:[[0,2.6],[1,1.2],[2,1.8],[3,1.2],[4,2],[5,.9],[6,.7],[7,.8]],O,d);d.s=cl(d.s*.82+.22,.8,1.16);d.w_=DUHW[d.i]*d.s*.8;if(far(O,d.x,d.y,d.w_*(T_?.7:1)+rnd()*150))O.push(d)}
  else if(d.k==='in'){d.i=pick_([[0,1],[1,1.2],[2,1.2],[3,1],[4,.6]],I_,d);d.w_=150*d.s;if(far(I_,d.x,d.y,d.w_+rnd()*180))I_.push(d)}
  else{d.i=pick_([[0,1],[1,.8],[2,1.6]],H,d);d.w_=120*d.s;if(far(H,d.x,d.y,d.w_+60+rnd()*160))H.push(d)}}
 L.dec=[...O,...I_,...H];for(const d of L.dec)delete d.w_}
/* a bell on each bank, to call the boat with. the stalls and the gates of a ring come after the map is made and clear the ground they want,
   so this is done once for the scenery to keep its distance, and again when he comes in (start), on what is left */
function duBells(L,g){const T_=L.qn?L.qn.map(q=>[q.x,q.y,PLC[q.k].w]):L.ar.flatMap(r=>[[r.x0,r.y,120],[r.x1,r.y,120]]);L.dec=L.dec.filter(d=>!(d.du&&d.i===6&&abs(d.y-g.y)<90&&d.x>g.a-520&&d.x<g.b+DUB+520));g.be=[];
 for(const[X,s]of[[g.a-5,-1],[g.b+5+DUB,1]]){const x=[168,200,236,268,300,336,372,406,440].map(d=>X+s*d).find(x=>abs(sit(L,x,g.y)-g.y)<40&&![...L.wp,...(L.folk||[]),...L.items].some(o=>abs(o.y-g.y)<160&&o.x>x-150&&o.x<x+196)&&!T_.some(([q,y,w])=>abs(y-g.y)<160&&q+w>x-130&&q-w<x+142));if(!x)continue;
  const y=sit(L,x,g.y);L.dec=L.dec.filter(d=>d.k==='hang'||abs(d.y-y)>200||abs(d.x-x)>230);L.dec.push({x,y:y+4,i:6,s:.92,f:-s,du:1});g.be.push(x,y-178)}}
/* the last thing done to a map: whose legs stand where, which water is the river, which bank the boat lies at, and a view over it even where there is rock overhead */
function duMade(L,rnd){for(const l of L.led)if(l.k==='c'||l.k==='t'||l.k==='b'){l.lg=duStand(L,l);if(l.k!=='b'){l.k='d';l.lv=rnd()*5|0}}
 for(const g of L.gm)if(g.k==='haz'&&g.v==='sea')g.v='he';
 for(const g of L.gm)if(g.k==='fuqiao'){const w=L.gm.find(h=>h.k==='haz'&&h.x0<g.x0+40&&h.x1>g.x1-40&&abs(h.y-24-g.y)<40);if(w){w.y+=16;w.d=(w.d||80)-16}g.w=w?w.y:g.y+40;g.ya=sit(L,g.x0-10,g.y);g.yb=sit(L,g.x1+10,g.y);for(const l of g.l)l.y=lp(g.ya,g.yb,((l.x0+l.x1)/2-g.x0)/(g.x1-g.x0))}
 for(const g of L.gm)if(g.k==='chuan'){const c=(g.a+g.b+DUB)/2,p=g.a-5,e=g.b+5+DUB,w=L.gm.find(h=>h.k==='haz'&&h.x0<c&&h.x1>c&&abs(h.y-24-g.y)<40);g.w=w?w.y:g.y+24;g.ya=sit(L,p-10,g.y);g.yb=sit(L,e+10,g.y);
  for(const l of L.led)if(l.k==='q'&&abs(l.y-g.y)<40&&(abs((l.x0+l.x1)/2-p)<20||abs((l.x0+l.x1)/2-e)<20))l.y=(l.x0+l.x1)/2<c?g.ya:g.yb;
  // it lies at the bank he will come to first
  if(L.nav){const{N,E,st}=L.nav,D=roads(L.nav,st.n).D,j=E.find(q=>!q.v&&abs(N[q.a].Y-g.y)<60&&N[q.a].X<=c&&N[q.b].X>=c);if(j)g.sd=D[j.a]<=D[j.b]?0:1;else{let n=null;for(const q of N)if(abs(q.Y-g.y)<60&&(!n||abs(q.X-c)<abs(n.X-c)))n=q;if(n)g.sd=n.X<c?0:1}}
  g.l.x0=g.sd?g.b:g.a;g.l.x1=g.l.x0+DUB;g.l.y=g.sd?g.yb:g.ya;
  duBells(L,g);
  // out of the rock one looks over the river. the wall behind ends like a rock, not like a curtain: slabs, one hanging out further than the other
  const x0=p-46,x1=e+46,B=[],slab=(b,X,s)=>{const n=8,h=(b.y1-b.y0)/n;for(let i=0;i<n;i++){const u=i/(n-1),o=96*(1-u)**2.2-22*sin(PI*u)+rnd()*22,y0=b.y0+i*h-(i?95:0),y1=b.y0+(i+1)*h+(i<n-1?95:0);B.push(s>0?{...b,y0,y1,x1:X+45+o}:{...b,y0,y1,x0:X-45-o})}};for(const b of L.back){if(b.x1<=x0||b.x0>=x1||b.y1<g.y-200||b.y0>g.y+40){B.push(b);continue}if(b.x0<x0-90)slab(b,x0,1);if(b.x1>x1+90)slab(b,x1,-1)}L.back=B;L.dec=L.dec.filter(d=>d.k!=='in'||abs(d.y-g.y)>200||d.x<x0-120||d.x>x1+120);if(L.win)L.win=L.win.filter(o=>abs(o.y-g.y)>420||o.x<x0-200||o.x>x1+200)}
 duFloat(L);duDeal(L,rnd);duBirds(L,rnd)}
/* ================= frame by frame ================= */
function duUnder(x0,x1,y0,y1){duRain(x0,x1,y0,y1,calm?26:64,0,900,.86,.62);for(const g of L.gm)if(g.k==='haz'&&g.v==='he'&&g.x1>x0-20&&g.x0<x1+20&&g.y>y0-20&&g.y<y1+140)duRiver(g,0,x0,x1);duSpat(x0,x1,y0,y1)}
function duOver(z,x0,x1,y0,y1){if(z===1){for(const g of L.gm)if(g.k==='haz'&&g.v==='he'&&g.x1>x0-20&&g.x0<x1+20&&g.y>y0-20&&g.y<y1+140){duRiver(g,1,x0,x1);duRings(g,x0,x1)}}else if(z===2&&!calm)duRain(x0,x1,y0,y1,13,40,1350,1.15,.26,.30)}
/* struck, the bell carries over the water, and the boat makes haste */
function duHit(x0,y0,x1,y1){for(const g of L.gm)if(g.k==='chuan'&&g.be)for(let i=0;i<g.be.length;i+=2){const X=g.be[i],Y=g.be[i+1];/* the same air the bell itself answers to */if(max(x0,x1)<X-44||min(x0,x1)>X+44||max(y0,y1)<Y-2||min(y0,y1)>Y+176)continue;g.call=T+4;if(!g.on)g.tx=X<(g.a+g.b+DUB)/2?g.a:g.b;if(duAt(g)>=0&&!g.v&&g.tx===g.l.x0)g.dv+=16}}
