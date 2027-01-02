'use strict';
/* ---- every map is one character. a stroke across is a road, a stroke down is a shaft; where they cross one may turn;
   and at every loose end there is something: the way in, the way on, or a reason to have come.
   nobody is told where the way on is. what he has walked is inked on the little map, and that is how the character comes out ---- */
const HEAD=430,ROWH=640,SHW=300,NCELL=232;
/* h: [row, from, to]   v: [column, from row, to row] */
const ZI={
 十:{h:[[1,0,2]],v:[[1,0,2]]},
 丁:{h:[[0,0,2]],v:[[1,0,2]]},
 二:{h:[[0,.25,1.75],[1,0,2]],v:[[1,0,1]],x:{v:[[1,0,1]]}},
 三:{h:[[0,.15,1.85],[1,.3,1.7],[2,0,2]],v:[[1,0,2]],x:{v:[[1,0,2]]}},
 干:{h:[[0,.25,1.75],[1,0,2]],v:[[1,0,2]]},
 口:{h:[[0,0,1.7],[1,0,1.7]],v:[[0,0,1],[1.7,0,1]]},
 山:{h:[[2,0,2]],v:[[0,1,2],[1,0,2],[2,1,2]]},
 土:{h:[[1,.3,1.7],[2,0,2]],v:[[1,0,2]]},
 工:{h:[[0,.15,1.85],[2,0,2]],v:[[1,0,2]]},
 上:{h:[[1,1,1.9],[2,0,2]],v:[[1,0,2]]},
 下:{h:[[0,0,2],[1,1,1.85]],v:[[1,0,2]]},
 止:{h:[[1,1.1,1.95],[2,0,2.1]],v:[[1.1,0,2],[.35,1,2]]},
 王:{h:[[0,.1,1.9],[1,.25,1.75],[2,0,2]],v:[[1,0,2]]},
 己:{h:[[0,0,1.6],[1,0,1.6],[2,0,1.9]],v:[[1.6,0,1],[0,1,2]]},
 士:{h:[[1,0,2],[2,.35,1.65]],v:[[1,0,2]]},
 正:{h:[[0,0,2],[1,1,1.8],[2,0,2]],v:[[1,0,2],[.3,1,2]]},
 弓:{h:[[0,0,1.6],[1,0,1.6],[2,0,1.7],[3,.8,1.7]],v:[[1.6,0,1],[0,1,2],[1.7,2,3]]},
 巨:{h:[[0,0,1.8],[1,0,1.5],[2,0,1.5],[3,0,1.9]],v:[[0,0,3],[1.5,1,2]]},
 日:{h:[[0,0,1.5],[1,0,1.5],[2,0,1.5]],v:[[0,0,2],[1.5,0,2]]},
 中:{h:[[1,0,2],[2,0,2]],v:[[0,1,2],[2,1,2],[1,0,3]]},
 出:{h:[[1,0,2],[3,0,2]],v:[[0,0,1],[2,0,1],[1,0,3],[0,2,3],[2,2,3]]},
 古:{h:[[1,0,2],[2,.3,1.7],[3,.3,1.7]],v:[[1,0,2],[.3,2,3],[1.7,2,3]]},
 占:{h:[[1,1,1.9],[2,.15,1.85],[3,.15,1.85]],v:[[1,0,2],[.15,2,3],[1.85,2,3]]},
 井:{h:[[1,0,3],[2,0,3]],v:[[1,0,3],[2,0,3]]},
 目:{h:[[0,0,1.5],[1,0,1.5],[2,0,1.5],[3,0,1.5]],v:[[0,0,3],[1.5,0,3]]},
 田:{h:[[0,0,2],[1,0,2],[2,0,2]],v:[[0,0,2],[1,0,2],[2,0,2]]},
 由:{h:[[1,0,2],[2,0,2],[3,0,2]],v:[[0,1,3],[1,0,3],[2,1,3]]},
 甲:{h:[[0,0,2],[1,0,2],[2,0,2]],v:[[0,0,2],[1,0,3],[2,0,2]]},
 亚:{h:[[0,0,3],[2,0,3]],v:[[1,0,2],[2,0,2],[.3,1,2],[2.7,1,2]]},
 圭:{h:[[1,.3,1.7],[2,0,2],[3,.3,1.7],[4,0,2]],v:[[1,0,4]]},
 丰:{h:[[1,.2,1.8],[2,.35,1.65],[3,0,2]],v:[[1,0,4]]},
 且:{h:[[0,.4,1.6],[1,.4,1.6],[2,.4,1.6],[3,0,2]],v:[[.4,0,3],[1.6,0,3]]},
 /* the harder ones. x: a piece that only joins two parts which the brush leaves apart. it is a road like any other, but no stroke: the little map draws it as a hair */
 凸:{h:[[0,.9,2.1],[1,0,.9],[1,2.1,3],[2,0,3]],v:[[.9,0,1],[2.1,0,1],[0,1,2],[3,1,2]]},
 凹:{h:[[0,0,.9],[0,2.1,3],[1,.9,2.1],[2,0,3]],v:[[0,0,2],[3,0,2],[.9,0,1],[2.1,0,1]]},
 旦:{h:[[0,.2,1.8],[1,.2,1.8],[2,.2,1.8],[3,0,2]],v:[[.2,0,2],[1.8,0,2],[1,2,3]],x:{v:[[1,2,3]]}},
 吕:{h:[[0,.3,1.5],[1,.3,1.5],[2,0,1.8],[3,0,1.8]],v:[[.3,0,1],[1.5,0,1],[0,2,3],[1.8,2,3],[.9,1,2]],x:{v:[[.9,1,2]]}},
 申:{h:[[1,0,2],[2,0,2],[3,0,2]],v:[[0,1,3],[2,1,3],[1,0,4]]},
 曲:{h:[[1,0,2.4],[2,0,2.4],[3,0,2.4]],v:[[0,1,3],[.8,0,3],[1.6,0,3],[2.4,1,3]]},
 冊:{h:[[0,.5,2.9],[1,0,3.4]],v:[[.5,0,2],[1.3,0,2],[2.1,0,2],[2.9,0,2]]},
 皿:{h:[[0,.5,2.9],[2,0,3.4]],v:[[.5,0,2],[1.3,0,2],[2.1,0,2],[2.9,0,2]]},
 耳:{h:[[0,0,2.2],[1,.5,1.7],[2,.5,1.7],[3,0,2.2]],v:[[.5,0,3],[1.7,0,4]]},
 韭:{h:[[0,0,.9],[1,0,.9],[2,0,.9],[0,1.7,2.6],[1,1.7,2.6],[2,1.7,2.6],[3,0,2.6]],v:[[.9,0,3],[1.7,0,3]]},
 回:{h:[[0,0,3],[3,0,3],[1,1,2],[2,1,2]],v:[[0,0,3],[3,0,3],[1,1,2],[2,1,2],[1.5,0,1]],x:{v:[[1.5,0,1]]}},
 匡:{h:[[0,0,2.6],[4,0,2.6],[1,.8,2.4],[2,.9,2.3],[3,.8,2.4]],v:[[0,0,4],[1.6,0,3]],x:{v:[[1.6,0,1]]}},
 亞:{h:[[0,.2,2.2],[1,0,.8],[1,1.6,2.4],[2,0,.8],[2,1.6,2.4],[3,0,2.4]],v:[[.8,0,1],[1.6,0,1],[0,1,2],[2.4,1,2],[.8,2,3],[1.6,2,3]]},
 里:{h:[[0,.2,1.8],[1,.2,1.8],[2,.2,1.8],[3,.4,1.6],[4,0,2]],v:[[.2,0,2],[1.8,0,2],[1,0,4]]},
 車:{h:[[0,0,2.2],[1,.3,1.9],[2,.3,1.9],[3,.3,1.9],[4,0,2.2]],v:[[.3,1,3],[1.9,1,3],[1.1,0,5]]},
 直:{h:[[1,0,2],[2,.4,1.6],[3,.4,1.6],[4,.4,1.6],[5,0,2]],v:[[1,0,2],[.4,2,5],[1.6,2,5]]},
 品:{h:[[0,1,2.8],[1,1,2.8],[2,0,1.5],[3,0,1.5],[2,2.3,3.8],[3,2.3,3.8]],v:[[1,0,1],[2.8,0,1],[0,2,3],[1.5,2,3],[2.3,2,3],[3.8,2,3],[1,1,2],[2.8,1,2]],x:{v:[[1,1,2],[2.8,1,2]]}},
 門:{h:[[0,0,1],[1,0,3],[2,0,1],[0,2,3],[2,2,3]],v:[[0,0,4],[1,0,2],[2,0,2],[3,0,4]],x:{h:[[1,1,2]]}},
 囯:{h:[[0,0,3],[4,0,3],[1,.7,2.3],[2,.8,2.2],[3,.7,2.3]],v:[[0,0,4],[3,0,4],[1.5,0,3]],x:{v:[[1.5,0,1]]}},
 昌:{h:[[0,.2,1.6],[1,.2,1.6],[2,.2,1.6],[3,0,1.8],[4,0,1.8],[5,0,1.8]],v:[[.2,0,2],[1.6,0,2],[0,3,5],[1.8,3,5],[.9,2,3]],x:{v:[[.9,2,3]]}},
 亘:{h:[[0,0,2.2],[1,.3,1.9],[2,.3,1.9],[3,.3,1.9],[4,0,2.2]],v:[[.3,1,3],[1.9,1,3],[1.1,0,1],[1.1,3,4]],x:{v:[[1.1,0,1],[1.1,3,4]]}}
};
/* what each act may be written with: a few strokes for the plain road it begins with, many for the country behind it.
   the first mountain anyone climbs is 山; the eight he has walked last are left alone for a while */
const ZIS=[['山','十','丁','上','下'],['土','干','二','工','士'],['三','口','土','工','士']],ZIA=[['王','己','止','正','弓','巨','日','中','出','古','占','井','凸','凹','旦','吕'],['目','田','由','甲','申','亚','圭','丰','且','曲','冊','皿','耳','韭','回'],['亞','里','車','直','品','門','囯','昌','亘','匡']],ZIR=['','一','二','三'],
/* the copybook: those one may still meet, and those he met before the lists were made harder */
 ziAll=()=>[...new Set([...ZIS.flat(),...ZIA.flat(),...Object.keys(save.zi||{}).filter(z=>ZI[z])])];
/* the same number, the same mountain: a run that is put down and taken up again finds the road where it was */
const rng_=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* ================= the strokes as a graph ================= */
function graph(z){const N=[],E=[],at=(x,y)=>{let i=N.findIndex(n=>abs(n.x-x)<.01&&n.y===y);if(i<0){i=N.length;N.push({x,y,e:[]})}return i},cut=(a,b,q)=>[a,...q.filter(v=>v>a+.01&&v<b-.01),b].sort((p,q)=>p-q);
 for(const[y,a,b]of z.h){const q=z.v.filter(v=>v[0]>=a-.01&&v[0]<=b+.01&&v[1]<=y&&v[2]>=y).map(v=>v[0]),c=[...new Set(cut(a,b,q))];for(let i=1;i<c.length;i++)E.push({v:0,a:at(c[i-1],y),b:at(c[i],y),s:z.h.findIndex(h=>h[0]===y&&h[1]===a)})}
 for(const[x,a,b]of z.v){const q=z.h.filter(h=>h[1]<=x+.01&&h[2]>=x-.01&&h[0]>a&&h[0]<b).map(h=>h[0]),c=cut(a,b,q);for(let i=1;i<c.length;i++)E.push({v:1,a:at(x,c[i-1]),b:at(x,c[i])})}
 const X=z.x||{};E.forEach((e,i)=>{N[e.a].e.push(i);N[e.b].e.push(i);const a=N[e.a],b=N[e.b];if(((e.v?X.v:X.h)||[]).some(q=>e.v?q[0]===a.x&&q[1]<=a.y&&q[2]>=b.y:q[0]===a.y&&q[1]<=a.x+.01&&q[2]>=b.x-.01))e.hid=1});return{N,E}}
/* steps between two places, by the length of the road */
function roads(G,from){const D=G.N.map(()=>1e9),V=G.N.map(()=>-1),q=new Set(G.N.keys());D[from]=0;while(q.size){let u=-1;for(const i of q)if(u<0||D[i]<D[u])u=i;q.delete(u);if(D[u]>=1e9)break;for(const j of G.N[u].e){const e=G.E[j],w=e.a===u?e.b:e.a,d=D[u]+e.len;if(d<D[w]){D[w]=d;V[w]=j}}}return{D,V,path(to){const p=[];while(to!==from&&V[to]>=0){const e=G.E[V[to]];p.unshift(V[to]);to=e.a===to?e.b:e.a}return p}}}
/* ================= the rooms =================
   u runs along the room, h is height above the road. a room may be turned round */
const isOpen=(L,x,y)=>{const c=L.co[Math.floor(x/COL)];return!!c&&c.length>0&&c[gap_(c,y)]<=SKY/2};
/* whoever stands on a ledge has a head: the roof over it gives way */
function room__(L,a,b,y){for(let i=max(0,Math.floor(a/COL));i<=min(L.co.length-1,Math.floor(b/COL));i++){const c=L.co[i];if(!c.length)continue;const j=gap_(c,y+66);if(c[j]>SKY/2&&c[j+1]>y-10&&c[j]>y-128&&c[j]<y+60&&(!j||c[j-1]<y-142))c[j]=y-128-14*fb(i*.21,6)}}
function roomAt(L,X,w,y,f,rnd,q,o={}){const at=u=>f>0?X+u:X+w-u,xx=(a,b)=>{const p=at(a),r=at(b);return p<r?[p,r]:[r,p]},pool=o.pool;return{L,w,y,f,rnd,q,o,at,xx,R(a,b){return a+(b-a)*rnd()},
 led(u,wd,h,k='c',x={}){const[a,b]=xx(u,u+wd),l={x0:a,x1:b,y:y-h,k,s:rnd()*4|0,...x};room__(L,a-26,b+26,y-h);L.led.push(l);return l},
 mv(u,wd,h,ax,ay,T_,p=rnd(),v=q.plat){const[a,b]=xx(u,u+wd),l={x0:a,x1:b,y:y-h,k:'p',v,s:rnd()*4|0,mv:{x:a,y:y-h,ax:ax*f,ay:-ay,T:T_,p:p*T_}};L.led.push(l);return l},
 cr(u,wd,h,v){return this.led(u,wd,h,'p',{v:v||(q.plat==='cloud'?'cloud':'slab'),cr:{t:0,back:2.8}})},
 up(a,b,h){const[p,r]=xx(a,b);dig(L.co,p-10,r+10,x=>y-h-214-30*fb(x*.03,5),y-h-70);for(const[a,b]of[[p-104,p-2],[r+2,r+104]])dig(L.co,a,b,x=>y-h-190-34*fb(x*.03,5),y-190);fill(L.co,p,r,x=>y-h+und(x),y+150)},dn(a,b,d){const[p,r]=xx(a,b);dig(L.co,p,r,y-70,x=>y+d+und(x))},
 block(a,b,h0,h1){const[p,r]=xx(a,b);fill(L.co,p,r,x=>y-h1-12*fb(x*.02,3),x=>y-h0+10*sin(x/29))},
 // a trench with something in it
 pit(a,b,d=68){const[p,r]=xx(a,b),v=q.haz,l=isLiq(v);this.dn(a,b,l?104:d);if(v==='fire'){this.vents(a,b,1);return}if(v==='sand'){L.led.push({x0:p,x1:r,y:y-1,k:'p',v:'sand',s:0,sk:{d:0,v:58,m:86}});L.gm.push({k:'haz',v,x0:p+4,x1:r-4,y:y+d+4,d:20});return}L.gm.push({k:'haz',v,x0:p+(l?0:4),x1:r-(l?0:4),y:l?y+24:y+d+4,d:l?80:20})},
 vents(a,b,low){const[p,r]=xx(a,b),n=max(1,Math.round((r-p)/150));for(let i=0;i<n;i++){const c=p+(i+.5)*(r-p)/n;L.gm.push({k:'haz',v:'fire',x0:c-44,x1:c+44,y:low?y+72:y+2,d:24,p:i*.72+rnd()*.2})}},
 foe(u,h,k,el){k=k||pool[rnd()*pool.length|0];const x=at(cl(u,30,w-30)),l=h>30&&L.led.find(l=>x>l.x0&&x<l.x1&&abs(l.y-(y-h))<30);let Y;if(FT[k]?.fly){const c=L.co[Math.floor(x/COL)];Y=max((c[gap_(c,y)]??SKY)+TALL,l?l.y-TALL:y-h-170-60*rnd())}else Y=l?l.y:sit(L,x,y-h-6);L.foes.push({x,y:Y,k,el:el?1:0})},
 item(u,h,k,x={}){const X_=at(u),l=L.led.find(l=>X_>l.x0&&X_<l.x1&&abs(l.y-(y-h))<30);L.items.push({x:X_,y:l?l.y:sit(L,X_,y-h-6),k,...x})},
 gim(k,x){const g={k,...x};L.gm.push(g);return g},open(u){return isOpen(L,at(u),y)}}}
/* w: how long it may be. n: roughly how many wait in it. sky / roof: only out of doors, only under stone. safe: nobody needs to jump */
const ROOM_={
 ledges:{w:[720,1060],f(r){const a=r.w*.16,b=r.w*.52;r.led(a,210,150);r.led(b,230,250);r.foe(r.w*.34,0);r.foe(r.w*.58,0);r.foe(r.w*.78,0);r.foe(b+110,250);if(r.rnd()<.35)r.item(b+60,250,'soul',{n:3})}},
 steps:{w:[860,1160],f(r){const w=r.w;r.up(w*.20,w*.80,86);r.up(w*.40,w*.70,172);r.led(w*.30,170,284);r.foe(w*.30,86);r.foe(w*.52,172);r.foe(w*.62,172);r.foe(w*.88,0)}},
 trench:{w:[660,900],f(r){const g=r.R(300,350),a=(r.w-g)/2;r.pit(a,a+g);if(r.q.plat==='raft'||r.q.plat==='chain'||r.q.plat==='floe')r.mv(a+14,128,46,g-156,0,r.R(3.4,4.4));else if(r.q.plat==='blink'){r.led(a+g/2-70,140,64,'p',{v:'blink',bl:r.rnd()*2|0})}else r.cr(a+g/2-66,132,56);r.foe(a-90,0);r.foe(a+g+90,0);r.foe(a+g+190,0)}},
 wide:{w:[960,1260],f(r){const g=r.R(560,660),a=(r.w-g)/2,p=r.q.plat;r.pit(a,a+g);if(p==='raft'||p==='chain'){r.mv(a+20,130,50,g*.5-110,0,4.6,.0);r.mv(a+g*.5+10,130,66,g*.5-150,0,4.6,.5)}else if(p==='floe'){for(let i=0;i<3;i++)r.led(a+36+i*(g-90)/3,132,34+i%2*26,'p',{v:'floe',sk:{d:0,v:26,m:64,b:4}})}else if(p==='lily'){for(let i=0;i<4;i++)r.led(a+24+i*(g-40)/4,112,20+i%2*24,'p',{v:'lily',sk:{d:0,v:40,m:60,b:3}})}else if(p==='blink'){for(let i=0;i<4;i++)r.led(a+20+i*(g-20)/4,118,58+i%2*46,'p',{v:'blink',bl:i%2})}else if(p==='rib'){for(let i=0;i<3;i++)r.led(a+44+i*(g-80)/3,128,60+(i===1?50:0),'p',{v:'rib'})}else for(let i=0;i<4;i++)r.cr(a+16+i*(g-10)/4,120,52+(i%2)*40);
   if(r.rnd()<.6){r.led(a+g/2-90,180,236);r.item(a+g/2,236,r.rnd()<.5?'peach':'soul',{n:5})}r.foe(a-110,0);r.foe(a+g+90,0);r.foe(a+g/2,240,'crow')}},
 vale:{w:[860,1200],f(r){const w=r.w,a=w*.22,b=w*.78;r.dn(a,b,104);r.led(a-10,b-a+20,0,'b');r.led(w*.36,190,142);r.foe(w*.40,-104);r.foe(w*.58,-104);r.foe(w*.30,0);r.foe(w*.66,0);if(r.rnd()<.6)r.item(w*.5,-104,'soul',{n:4})}},
 shelf:{w:[860,1100],f(r){const w=r.w;r.led(w*.10,250,146,'t');r.led(w*.44,290,262,'t');r.foe(w*.30,0);r.foe(w*.56,0);r.foe(w*.80,0);r.foe(w*.20,146);r.item(w*.44+200,262,r.o.gift?r.o.gift():'peach')}},
 low:{w:[760,1060],roof:1,f(r){const w=r.w,a=w*.24,b=w*.76;r.block(a,b,172,HEAD+60);r.foe(w*.42,0,r.o.big&&r.rnd()<.5?r.o.big:null);r.foe(w*.60,0);r.foe(w*.90,0);if(r.rnd()<.5)r.item(w*.5,0,'soul',{n:3})}},
 press:{w:[900,1260],roof:1,f(r){const n=r.w>1080?3:2,T_=3.3;for(let i=0;i<n;i++){const u=r.w*(.24+.52*i/(n-1)),x=r.at(u),b={x0:x-74,x1:x+74,y0:r.y-HEAD-80,y1:r.y-290};L_bk(r.L,b);r.gim('press',{b,T:T_,p:i*T_*.36,top:r.y-286,bot:r.y+2})}for(let i=0;i<n-1;i++)r.foe(r.w*(.24+.52*(i+.5)/(n-1)),0);r.foe(r.w*.92,0);r.foe(r.w*.06,0)}},
 swing:{w:[800,1160],roof:1,f(r){const w=r.w,n=w>980?3:2;for(let i=0;i<n;i++)r.gim('pend',{x:r.at(w*(.22+.56*i/(n-1))),y:r.y-392,l:312,a:1.02,T:2.7,p:i*.68});if(r.rnd()<.6)r.pit(w*.5-120,w*.5+120,60);r.foe(w*.08,0);r.foe(w*.92,0);if(n>2)r.foe(w*.36,0)}},
 wall:{w:[760,1060],f(r){const w=r.w,a=w*.32,b=w*.70;r.up(a,b,192);r.led(a-150,130,100,'c');r.led(b+20,130,100,'c');r.foe(w*.46,192);r.foe(w*.60,192);r.foe(w*.14,0);r.foe(w*.88,0)}},
 pillars:{w:[920,1280],f(r){const g=r.R(600,680),a=(r.w-g)/2,n=4;r.pit(a,a+g);for(let i=0;i<n;i++){const u=a+g*(i+.5)/n;r.up(u-42,u+42,[22,86,38,104][(i+(r.s_||0))%4])}r.foe(a-110,0);r.foe(a+g+110,0);r.foe(a+g/2,250,'crow');if(r.rnd()<.5)r.item(a+g*2.5/n,38,'soul',{n:4})}},
 spring:{w:[760,1000],sky:1,f(r){const w=r.w;r.gim('spring',{x:r.at(w*.5),y:r.y+und(r.at(w*.5)),h:470,v:r.q.k==='ze'?'shroom':r.q.k==='tian'||r.q.k==='feng'?'drum':'bow'});r.led(w*.12,240,330);r.led(w*.62,240,430);r.foe(w*.22,0);r.foe(w*.80,0);r.foe(w*.24,330);r.item(w*.76,430,r.o.gift?r.o.gift():'peach');r.foe(w*.5,330,'crow')}},
 vents:{w:[760,1120],f(r){const w=r.w;r.vents(w*.18,w*.82);r.led(w*.30,170,150);r.led(w*.58,170,150);r.foe(w*.40,150);r.foe(w*.10,0);r.foe(w*.90,0);r.foe(w*.66,150)}},
 gust:{w:[900,1240],f(r){const w=r.w,g=300,a=w*.5-g/2,[p,q_]=r.xx(40,w-40);r.gim('gust',{x0:p,x1:q_,y0:r.y-HEAD,y1:r.y+130,d:r.rnd()<.5?1:-1,T:5.4,p:r.rnd()*5});r.pit(a,a+g);r.cr(a+g/2-64,128,60,'rib');r.foe(w*.14,0);r.foe(w*.24,0);r.foe(w*.84,0)}},
 zip:{w:[980,1500],f(r){const w=r.w;r.up(0,w*.13,128);r.led(w*.12,150,230,'t');const p=r.f>0;r.gim('zip',{x0:r.at(w*.13+70),y0:r.y-230-96,x1:r.at(w*.90),y1:r.y-96-54});r.foe(w*.34,0);r.foe(w*.46,0);r.foe(w*.60,0);r.foe(w*.74,0);r.foe(w*.18,230,'bow')}},
 nest:{w:[760,1060],f(r){const w=r.w;r.led(w*.10,190,156);r.led(w*.70,190,156);r.foe(w*.5,0,r.o.big||null);r.foe(w*.34,0);r.foe(w*.68,0)}},
 cloudup:{w:[720,960],sky:1,f(r){const w=r.w;for(let i=0;i<5;i++)r.mv(w*(.14+.10*i),126,110+i*112,(i%2?-1:1)*110,0,4.2+i*.3,i*.2,'cloud');r.led(w*.62,210,640);r.item(w*.62+100,640,r.o.gift?r.o.gift():'peach');r.foe(w*.24,0);r.foe(w*.72,0);r.foe(w*.4,420,'crow')}},
 draftup:{w:[720,980],sky:1,f(r){const w=r.w,x=r.at(w*.5);r.gim('draft',{x0:x-56,x1:x+56,y0:r.y-560,y1:r.y+4,v:r.q.up==='spout'?'spout':'air',T:r.q.up==='spout'?4.4:0,p:0});r.led(w*.14,210,330);r.led(w*.64,220,480);r.foe(w*.2,0);r.foe(w*.8,0);r.foe(w*.2,330);r.item(w*.74,480,r.o.gift?r.o.gift():'peach')}}
};
const L_bk=(L,b)=>{L.bk.push(b);return b};
/* which of them each country likes, and how much */
const KITS={zhu:{ledges:4,steps:3,vale:3,shelf:3,spring:4,trench:2,swing:1},qing:{ledges:3,wide:5,shelf:3,steps:3,trench:3,wall:2,spring:2,low:2},tian:{steps:3,wide:4,cloudup:5,draftup:3,trench:3,wall:3,ledges:2,pillars:3},feng:{wall:4,zip:6,wide:3,vale:3,swing:4,steps:2,trench:2,ledges:2},chang:{press:7,pillars:3,low:3,wall:3,wide:3,steps:2,trench:2,nest:2},huang:{gust:6,trench:3,wide:4,steps:3,shelf:3,nest:3,wall:2},zhong:{vents:6,wide:5,ledges:2,low:3,wall:3,draftup:3,steps:2,trench:2},ze:{wide:5,pillars:4,shelf:3,trench:3,ledges:2,spring:4,low:2,vale:2},ming:{wide:5,trench:3,draftup:4,steps:3,pillars:4,ledges:2,vale:2,wall:2}};
/* what each country has that no other has: the first of these that fits goes in before anything does, on the way he has to go if it can be, and the next one as soon as the rings have their place. [room, how narrow it may be] */
const SIGN={zhu:[['spring',640],['vale',860]],qing:[['wide',860],['spring',640],['trench',640]],tian:[['cloudup',640],['draftup',620],['wide',860]],feng:[['zip',820],['swing',700],['wall',720]],chang:[['press',700],['pillars',880],['low',700]],huang:[['gust',760],['wide',860],['trench',640]],zhong:[['vents',620],['draftup',620],['wide',860]],ze:[['spring',640],['wide',860],['pillars',880],['trench',640]],ming:[['draftup',620],['wide',860],['pillars',880],['trench',640]]};
/* and for a stretch too short to be a room: one thing to do with the feet. w: from how long on; roof: only under stone */
const BIT_={
 hop:{w:330,f(r){const g=min(250,r.w-150),a=(r.w-g)/2;r.pit(a,a+g);if(g>205&&r.rnd()<.6){if(r.q.plat==='blink')r.led(a+g/2-52,104,54,'p',{v:'blink',bl:r.rnd()*2|0});else r.cr(a+g/2-52,104,50)}}},
 perch:{w:300,f(r){const c=r.w/2;r.led(c-80,160,r.w>420?236:150);if(r.w>420)r.led(c-190,120,122);r.item(c,r.w>420?236:150,r.rnd()<.3?'ink':'soul',{n:3})}},
 bump:{w:320,f(r){const c=r.w/2;r.up(c-80,c+80,118);if(r.rnd()<.5)r.item(c,118,'soul',{n:2})}},
 log:{w:420,roof:1,f(r){r.gim('pend',{x:r.at(r.w/2),y:r.y-392,l:312,a:.92,T:2.7,p:r.rnd()*2.7})}},
 jet:{w:320,f(r){r.vents(r.w/2-130,r.w/2+130)}}
},BITS={zhu:'hop perch bump',qing:'hop perch bump',tian:'hop perch bump',feng:'hop log bump perch',chang:'hop bump perch log',huang:'hop bump perch',zhong:'jet perch bump hop',ze:'hop perch bump',ming:'hop perch bump'};
/* a signature creature that has not been painted yet sends someone else */
const STAND={chang:'spear',huapi:'ci',ghost:'crow',wuyong:'blade',qi:'blade',wutou:'blade',haozhi:'wolf',zhunu:'wu',shegu:'wolf',wenyao:'crow'},whoOf=k=>FT[k]?k:STAND[k]||'spear';
/* ================= the mountain itself ================= */
/* how far it is from the door in to the door out, the least and the most: on a plain road, and in the wild lands of each act. later characters have more ends to look into, so the way itself is shorter */
const ROAD_=[[3500,4500],[4300,5500],[4100,5300],[3800,4900]],roadOf=(pln,b)=>ROAD_[pln?0:1+b];
function buildMap(b,sc,o={}){const sd=o.sd??(run.sd=run.sd||Math.random()*2**31|0),rnd=rng_(sd),q=SCN[sc],pln=!!q.base,folk_=foesOf(sc),Zb=(pln?ZIS:ZIA)[b],pick=a=>a[rnd()*a.length|0],mod=run&&run.mod||'',Df=run?run.df||0:0,few=mod==='you'?.70:1;
 // Always draw the first journey's easy character, even on resume. A resize already has its own choice.
 const done=save.zi||{},past=[...(run&&run.zi||[]),...(save.lz||[])],all=Zb.filter(z=>!past.includes(z)),fresh=all.filter(z=>!done[z]),nm_=pick(fresh.length?fresh:all.length?all:/* all of them lately: the two that are longest ago */Zb.slice().sort((a,c)=>past.indexOf(c)-past.indexOf(a)).slice(0,2)),intro=!b&&!save.seen.base&&!(run&&run.demo),easy=intro&&!pln&&!o.zi&&pick(['王','止','正','己']),name=o.zi||run&&run.zn||(intro?pln?'山':easy:nm_),z=ZI[name];if(run){if(!run.zn&&!o.zi&&!run.demo)save.lz=[name,...(save.lz||[]).filter(z=>z!==name)].slice(0,8);run.zn=name}const G=graph(z),{N,E}=G;
 const Hn=E.reduce((a,e)=>a+(e.v?0:N[e.b].x-N[e.a].x),0),Vn=E.reduce((a,e)=>a+(e.v?N[e.b].y-N[e.a].y:0),0),LONG=pln?6100+250*b:9600+600*b,GX=o.gx||cl((LONG-Vn*ROWH*.7)/Hn,1140,3200);for(const e of E)e.len=e.v?(N[e.b].y-N[e.a].y)*ROWH:(N[e.b].x-N[e.a].x)*GX;
 /* loose ends: both ends of every stroke across, and any stroke down that stops in the air */
 const PT=[];z.h.forEach(([y,a,c],i)=>{for(const s of[-1,1]){const n=N.findIndex(n=>abs(n.x-(s<0?a:c))<.01&&n.y===y);PT.push({n,s,v:0,st:i,cor:N[n].e.some(j=>E[j].v)})}});for(const[x,a,c]of z.v)for(const y of[a,c]){const n=N.findIndex(n=>abs(n.x-x)<.01&&n.y===y);if(!N[n].e.some(j=>!E[j].v))PT.push({n,s:0,v:y===a?-1:1})}
 // two rows of the same height must leave each other room
 const OC=[...N.map(n=>[n.x,n.y]),...z.v.flatMap(([x,a,c])=>{const o=[];for(let y=a+1;y<c;y++)o.push([x,y]);return o})],roomOn=(n,s)=>{let m=1e9;for(const[x,y]of OC)if(y===n.y&&(x-n.x)*s>.01)m=min(m,abs(x-n.x)*GX);return m};for(const p of PT){const n=N[p.n];if(p.v){const l=roomOn(n,-1),r=roomOn(n,1);p.s=l===r?(rnd()<.5?-1:1):l>r?-1:1;p.cor=true}p.room=roomOn(n,p.s)}
 // two ends that look at each other share what is between them; one that looks at the foot of a shaft leaves that its landing
 for(const p of PT){const n=N[p.n];let d=1e9,o=null;for(const q of PT){const m=N[q.n],l=(m.x-n.x)*p.s*GX;if(q.n!==p.n&&m.y===n.y&&l>1&&l<d){d=l;o=q}}if(!o||d>p.room+1)continue;const back=o.s===-p.s,h=d/2-100,r=o.v&&!p.v?min(back?h:1e9,d-500):back?h:o.v?d-440:1e9;if(r<1e8)p.room=min(p.room,r+(p.cor?368:320))}
 const RD=PT.map(p=>roads(G,p.n));let best=[];{let mx=0;const c=[];for(let i=0;i<PT.length;i++)for(let j=0;j<PT.length;j++)if(PT[i].n!==PT[j].n){const d=RD[i].D[PT[j].n];mx=max(mx,d);c.push([i,j,d])}best=c.filter(q=>q[2]>=mx*(pln?.8:.58));/* drawn to size already: then no way that is much longer than it should be, if there is another */if(o.gx||GX<1141){const lim=roadOf(pln,b)[1],q=c.filter(q=>q[2]<=lim*1.12&&q[2]>=lim*.62);if(q.length)best=q;else{const n=c.filter(q=>q[2]>lim*.62).sort((a,b)=>a[2]-b[2]);if(n.length)best=n.filter(q=>q[2]<n[0][2]*1.1)}}}
 // from the far left to the far right is the one thing it should seldom be
 const side=p=>N[p.n].x*2/Math.max(...N.map(n=>n.x))-1,tight=(p,w)=>p.room-(p.cor?600:320)<w?.06:1,wt=([i,j])=>tight(PT[i],700)*(pln?tight(PT[j],860)**2:tight(PT[j],520))*(side(PT[i])<-.5&&side(PT[j])>.5?.25:1)*(PT[j].v>0?1.5:1)*(PT[i].v<0?1.3:1)*(PT[i].v>0?.2:1);let S=0;for(const c of best)S+=wt(c);let t=rnd()*S,ck=best[0];for(const c of best)if((t-=wt(c))<=0){ck=c;break}const[si,xi]=ck;PT[si].g='start';PT[xi].g='exit';
 const main=new Set(RD[si].path(PT[xi].n));
 /* some characters are walked from end to end, some only across a corner. the way from door to door is to take about as long in all of them: once it is known, the whole character is drawn larger or smaller, from the same number */
 if(!o.gx){const M=[...main].map(j=>E[j]),v=M.reduce((a,e)=>a+(e.v?e.len:0),0),w=M.reduce((a,e)=>a+(e.v?0:e.len),0),[lo,hi]=roadOf(pln,b),g=w?cl(GX*(cl(v+w,lo,hi)-v)/w,1140,min(3200,GX*1.2)):GX;if(abs(g-GX)>40)return buildMap(b,sc,{...o,sd,zi:name,gx:g})}
 const off=p=>{const path=RD[si].path(p.n);return path.filter(e=>!main.has(e)).reduce((a,e)=>a+E[e].len,0)};
 // what waits at the rest of them. the worst thing at the end of the longest way round
 const free=PT.filter(p=>!p.g).map(p=>[off(p)+rnd()*500,p]).sort((a,b)=>b[0]-a[0]).map(q=>q[1]),want=pln?['chest','page','soul','secret']:['altar','trial','page','chest','secret','chest','soul'];let onway=['shop'];if(pln)onway=[];else{const c=rnd(),d=rnd(),e=rnd();if(b&&d<.45)want.splice(2,0,'curse');if(c<.42)want.splice(1,0,'ren');if(b>1||b&&e<.5){want.splice(4,0,'shop');onway=[]}}if(mod==='bao')want.splice(4,0,'chest','chest');const inl=onway,gw=g=>pln&&g==='exit'?900:GW[g];for(const g of want){const need=gw(g)||400,i=free.findIndex(p=>p.room>need+(p.cor?600:320));if(i<0){if(/altar|shop|chest|page/.test(g)&&!inl.includes(g))inl.push(g);continue}free[i].g=g;free.splice(i,1)}for(const p of free)p.g='nook';
 for(const p of PT)p.w=min(gw(p.g)||240,p.room>=1e9?1e9:max(40,p.room-(p.cor?600:320)));
 /* onto the ground */
 let lo=1e9,hi=-1e9;const XO=[],Yr=r=>r*ROWH;for(const p of PT){const x=N[p.n].x*GX,e=x+p.s*((p.cor?NCELL:0)+p.w);p.e=e;lo=min(lo,e,p.v?x-340:1e9);hi=max(hi,e,p.v?x+340:-1e9)}const MX=260-lo,len=Math.ceil((hi+MX+260)/COL)*COL,X_=n=>MX+n.x*GX;for(const n of N){n.X=X_(n);n.Y=Yr(n.y)}
 const L=blankLevel('map',b,sc,len),mr=Math.max(...N.map(n=>n.y)),mn=Math.min(...N.map(n=>n.y));L.zi=name;L.y0=Yr(mn)-960;L.y1=Yr(mr)+350;L.sd=sd;L.mod=mod;const co=L.co,ceil=(x,y)=>y-HEAD-34*(fb(x*.006,y*.01+3)*2-1)-14*(fb(x*.03,y)*2-1);
 z.h.forEach(([y,a,c],i)=>{const[p,r]=PT.filter(p=>!p.v&&p.st===i),X0=p.e+MX,X1=r.e+MX,Y=Yr(y);p.X=X0;r.X=X1;XO[i]=[X0,X1,Y];dig(co,X0,X1,x=>ceil(x,Y),x=>Y+und(x))});
 for(const p of PT)if(p.v){const n=N[p.n];p.X=p.e+MX;p.X0=min(p.X,n.X-340);p.X1=max(p.X,n.X+340);dig(co,p.X0,p.X1,x=>ceil(x,n.Y),x=>n.Y+und(x))}
 /* shafts. a long one has a landing halfway */
 const SH=[];for(const e of E)if(e.v){const n=N[e.a],m=N[e.b],rows=m.y-n.y;e.st=[];for(let r=0;r<rows;r++){const Y0=n.Y+r*ROWH,Y1=Y0+ROWH;if(r){const w=560;dig(co,n.X-w/2,n.X+w/2,x=>ceil(x,Y0)+70,x=>Y0+und(x))}SH.push({e,x:n.X,y0:Y0,y1:Y1,mid:r>0})}}
 for(const s of SH)dig(co,s.x-SHW/2,s.x+SHW/2,s.y0-20,s.y1-HEAD+210);
 /* above whatever has nothing above it, the sky */
 const n_=co.length,top=co.map(c=>c.length?c[0]:1e8),opn=new Uint8Array(n_);for(let i=0;i<n_;i++){if(!co[i].length)continue;let ok=1;for(let j=max(0,i-20);j<=min(n_-1,i+20)&&ok;j++)if(top[j]<top[i]-150)ok=0;opn[i]=ok}
 for(let i=0,s=-1;i<=n_;i++){const o=i<n_&&opn[i]&&(s<0||abs(top[i]-top[i-1])<90);if(o&&s<0)s=i;else if(!o&&s>=0){if((i-s)*COL<440||(i-s)*COL<1500&&rnd()<.16)for(let j=s;j<i;j++)opn[j]=0;s=-1;if(i<n_&&opn[i])i--}}
 L.out=new Uint8Array(n_);const lipD=i=>{let d=99;for(let k=1;k<13;k++)if(opn[i-k]||opn[i+k]){d=k;break}return d};for(let i=0;i<n_;i++){const c=co[i];if(!c.length)continue;const x=(i+.5)*COL;if(opn[i]){c[0]=SKY;continue}const d=lipD(i),f=c[1];if(d<13&&f-c[0]>300&&!SH.some(s=>abs(s.x-x)<SHW/2+30&&s.y1>f-60))c[0]=max(c[0],min(f-236,c[0]+(150-d*9)*(.7+.5*fb(x*.05,8))));const th=250+130*fb(x*.004,5)+40*fb(x*.02,9);if(x>300&&x<len-300){co[i]=[SKY,c[0]-th,...c];L.out[i]=1}}
 /* walls behind, wherever there is a roof; and holes in them to look out of */
 {const add=(x0,x1,y0,y1)=>L.back.push({x0,x1,y0,y1,a:1});for(const[A,B,Y]of[...XO,...PT.filter(p=>p.v).map(p=>[p.X0,p.X1,N[p.n].Y]),...SH.filter(s=>s.mid).map(s=>[s.x-280,s.x+280,s.y0])]){let s=-1;const i0=Math.floor(A/COL),i1=Math.floor((B-1)/COL);for(let i=i0;i<=i1+1;i++){const c=i<=i1?co[i]:null,r=c&&!(c[gap_(c,Y-20)]<=SKY/2);if(r&&s<0)s=i;else if(!r&&s>=0){const x0=s*COL,x1=i*COL;add(x0-70,x1+70,Y-HEAD-110,Y+90);const w=x1-x0;if(w>620){const n=Math.floor(w/680);for(let k=0;k<n;k++){const x=x0+w*(k+.5)/n+(rnd()-.5)*110;if(SH.some(s=>abs(s.x-x)<330&&(abs(s.y0-Y)<10||abs(s.y1-Y)<10)))continue;L.win.push({x,y:Y-236-rnd()*24,r:128+rnd()*34,k:rnd()*3|0})}}s=-1}}}for(const s of SH)add(s.x-SHW/2-90,s.x+SHW/2+90,s.y0-30,s.y1-HEAD+130)}
 /* a floor of planks over every shaft, and a way up it */
 for(const s of SH){const e=s.e;L.led.push({x0:s.x-SHW/2-14,x1:s.x+SHW/2+14,y:s.y0+und(s.x-SHW/2)*.5,k:'b',s:0,hole:1});e.st.push(shaft(L,s,q,rnd,b))}
 /* two closed rooms on the way through, if there is any way at all to fit them */
 const RS=XO.map(()=>[]),busy=(i,a,c)=>RS[i].some(r=>a<r.b&&c>r.a);for(const p of PT)if(!p.v){const x=N[p.n].X+(p.cor?p.s*NCELL:0);RS[p.st].push({a:min(p.X,x),b:max(p.X,x),p})}for(const n of N)if(n.e.some(j=>E[j].v))XO.forEach(([A,B,Y],i)=>{if(Y===n.Y&&n.X>A&&n.X<B)RS[i].push({a:n.X-NCELL,b:n.X+NCELL,n})});for(const s of SH)XO.forEach(([A,B,Y],i)=>{if(Y===s.y1&&s.x>A&&s.x<B&&!RS[i].some(r=>r.n&&abs(r.n.X-s.x)<4))RS[i].push({a:s.x-NCELL,b:s.x+NCELL,n:{X:s.x}})});
 const place=(w,ok,mn=0)=>{let bst=null;for(let t=0;t<160;t++){const i=rnd()*XO.length|0,[A,B]=XO[i],x=A+rnd()*(B-A-w),c=x+w/2;if(B-A<w||x<A)continue;let bad=0;for(const r of RS[i]){if(r.n){if(abs(r.n.X-x)<NCELL+16||abs(r.n.X-x-w)<NCELL+16)bad=1}else if(x<r.b&&x+w>r.a)bad=1}if(bad)continue;const j=E.findIndex(e=>!e.v&&N[e.a].Y===XO[i][2]&&N[e.a].X<=c&&N[e.b].X>=c),v=(ok?ok(i,x,j):0)+rnd()*.4;if(!bst||v>bst.v)bst={i,x,j,v}}return bst&&bst.v>=mn?bst:null};
 /* the stretches of a road with nothing on them yet, and no turning either. slot: the best of them for something w long, pushed up against one end so that what is left stays in one piece */
 const free_=i=>{const r=RS[i].map(q=>q.n?[q.n.X-NCELL-16,q.n.X+NCELL+16]:[q.a,q.b]).sort((a,b)=>a[0]-b[0]),o=[];let x=XO[i][0];for(const[a,b]of r){if(a>x)o.push([x,a]);x=max(x,b)}if(XO[i][1]>x)o.push([x,XO[i][1]]);return o},
 slot=(w,ok)=>{let b=null;XO.forEach((o,i)=>{for(const[p,q]of free_(i))if(q-p>=w)for(const x of[p,q-w]){const c=x+w/2,j=E.findIndex(e=>!e.v&&N[e.a].Y===o[2]&&N[e.a].X<=c&&N[e.b].X>=c),v=ok(i,x,j,q-p)+rnd()*.5;if(v>-5&&(!b||v>b.v))b={i,x,j,v}}});return b},
 roomy=(k,i,x,w)=>{const Y=XO[i][2],a=isOpen(L,x+80,Y),c=isOpen(L,x+w-80,Y),R=ROOM_[k]||BIT_[k];return!(R.sky&&!(a&&c)||R.roof&&(a||c))},
 sign=([k,m])=>{const[lo,hi]=ROOM_[k].w;for(const w of[min(hi,lo+140),lo,m]){const p=slot(w+40,(i,x,j)=>roomy(k,i,x+20,w)?(main.has(j)?1.6:0)+(x===free_(i)[0]?.1:0):-9);if(p){RS[p.i].push({a:p.x,b:p.x+w+40,k});return 1}}return 0};
 const from=(j,x)=>{if(j<0)return 0;const e=E[j],D=RD[si].D;return min(D[e.a]+abs(x-N[e.a].X),D[e.b]+abs(x-N[e.b].X))},far=RD[si].D[PT[xi].n]||1,AR=[];
 const SG=[...(SIGN[sc]||[])],own=()=>{for(let i=0;i<SG.length;i++)if(sign(SG[i])){SG.splice(0,i+1);return}};if(!pln)own();
 const nA=pln||mod==='you'?1:2;for(let k=0;k<nA;k++){const want_=nA<2?.55:k?.80:.34,w=1180,p=place(w,(i,x,j)=>(main.has(j)?2:0)+1-abs(from(j,x+w/2)/far-want_)*1.6-(AR.some(a=>a.i===i&&abs(a.x-x)<w+260)?9:0));if(!p||p.v<-3)continue;/* up against whatever is nearest: two halves of a road are no use to anyone */{let lo=XO[p.i][0],hi=XO[p.i][1];for(const r of RS[p.i]){const[a,b]=r.n?[r.n.X-NCELL-16,r.n.X+NCELL+16]:[r.a,r.b];if(r.n&&r.n.X>p.x&&r.n.X<p.x+w){lo=max(lo,r.n.X+NCELL+16-w);hi=min(hi,r.n.X-NCELL-16+w);continue}if(b<=p.x+1)lo=max(lo,b);if(a>=p.x+w-1)hi=min(hi,a)}if(hi-lo>=w)p.x=p.x-lo<hi-w-p.x?lo:hi-w}AR.push({...p,w,late:k});RS[p.i].push({a:p.x,b:p.x+w,ar:1,late:k})}
 /* a plain road has its one ring, whatever the character */if(pln&&!AR.length&&(o.k||0)<4)return buildMap(b,sc,{...o,sd,zi:name,gx:min(3400,GX*1.1),k:(o.k||0)+1});if(pln)own();
 for(const g of inl){const w=GW[g]+20,p=place(w,(i,x,j)=>(main.has(j)?.5:1)-(RS[i].some(r=>r.n&&r.n.X>x&&r.n.X<x+w)?9:0),-2);if(p){RS[p.i].push({a:p.x,b:p.x+w,g})}}
 own();
 /* fill what is left with rooms */
 const pool=(late)=>[...folk_,...folk_,...(late?q.late:[])].map(whoOf),big=b>0&&!pln?(b>1&&rnd()<.5?'chui':'ox'):null;let gifts=mod==='bao'?3:pln?0:1,pc=pln?1:mod==='you'?4:b>1?3:2,nr=0,last='';const gift=()=>gifts-->0?'chest':pc-->0?'peach':'soul';
 const used={},mk=(k,x,w,Y)=>{const f0=L.foes.length,big_=ROOM_[k],j=E.findIndex(e=>!e.v&&N[e.a].Y===Y&&N[e.a].X<=x+w/2&&N[e.b].X>=x+w/2),lt=from(j,x)/far>.55,R=roomAt(L,x,w,Y,rnd()<.5?1:-1,rnd,q,{pool:pool(lt),gift,big});(big_||BIT_[k]).f(R);used[k]=(used[k]||0)+1;last=k;(L.rm=L.rm||[]).push({k,x,w,y:Y});if(!big_){if(rnd()<.5*few)R.foe(rnd()<.5?w*.08:w*.92,0);return}nr++;if(few<1)L.foes=L.foes.filter((f,i)=>i<f0||rnd()<few);if((mod==='xian'&&nr%3===1||Df>2&&nr%4===2)&&L.foes.length>f0)L.foes[L.foes.length-1].el=1};
 XO.forEach(([A,B,Y],i)=>{for(const r of RS[i])if(r.k)mk(r.k,r.a+20,r.b-r.a-40,Y)});
 XO.forEach(([A,B,Y],i)=>{const r=RS[i].slice().sort((a,b)=>a.a-b.a),gs=[];let x=A;for(const s of r){if(s.a>x+40)gs.push([x,s.a]);x=max(x,s.b)}if(B>x+40)gs.push([x,B]);
  for(const[a,c]of gs){let x=a+30,rem=c-a-60;while(rem>640){const K=Object.entries(KITS[q.k]||KITS.zhu).filter(([k])=>k!==last&&ROOM_[k].w[0]<=rem&&(!ROOM_[k].sky||isOpen(L,x+80,Y)&&isOpen(L,x+ROOM_[k].w[0]-80,Y))&&(!ROOM_[k].roof||!isOpen(L,x+80,Y)&&!isOpen(L,x+ROOM_[k].w[0]-80,Y)));if(!K.length)break;let S=0;for(const[k,v]of K)S+=v/(1+2*(used[k]||0));let t=rnd()*S,k=K[0][0];for(const[n,v]of K)if((t-=v/(1+2*(used[n]||0)))<=0){k=n;break}
    const[mn_,mx_]=ROOM_[k].w;let w=min(rem,mn_+rnd()*(mx_-mn_));if(rem-w<300)w=min(rem,mx_);mk(k,x,w,Y);const s=min(rem-w,rnd()*60);x+=w+s;rem-=w+s}
   while(rem>300){const K=BITS[sc].split(' ').filter(k=>k!==last&&BIT_[k].w<=rem&&roomy(k,i,x,min(rem,BIT_[k].w)));if(!K.length)break;const k=pick(K),l=rem-BIT_[k].w<300?rem:BIT_[k].w+rnd()*(rem-BIT_[k].w-300),w=min(l,560);mk(k,x+(rem-w<300?(rem-w)/2:0),w,Y);if(rem-w<300)break;x+=w;rem-=w}
   if(rem>200&&rem<=300&&rnd()<.8*few)guard(x+rem/2,Y)}});
 function guard(x,y){const k=pick(pool(0)),f=sit(L,x,y),c=L.co[Math.floor(x/COL)];L.foes.push({x,y:FT[k]?.fly?max(f-TALL,(c[gap_(c,y)]??SKY)+TALL):f,k,el:0})}
 for(const s of SH)if(s.mid){for(const d of[-1,1])if(rnd()<.6*few)guard(s.x+d*215,s.y0)}
 const nf=L.foes.length;
 /* the loose ends */
 for(const p of PT){const n=N[p.n],x0=min(p.X,n.X+(p.cor?p.s*NCELL:0)),w=abs(p.X-n.X)-(p.cor?NCELL:0);GO[p.g](L,roomAt(L,x0,w,n.Y,p.s,rnd,q,{pool:pool(1),gift,big,p,b,n}))}
 XO.forEach(([A,B,Y],i)=>{for(const r of RS[i])if(r.g)GO[r.g](L,roomAt(L,r.a,r.b-r.a,Y,1,rnd,q,{pool:pool(1),gift,big,b,inl:1}))});
 /* there is more for the feet to do than for the brush: no more wait on the roads than did before, only further apart */
 for(let o=L.foes.length-Math.round((pln?b?9:8:[15,17,15][b])*cl(Hn*GX/(LONG-Vn*ROWH*.7),1,1.3)*few),n=nf;o>0&&n>6;n--){const i=rnd()*n|0;if(!L.foes[i].el){L.foes.splice(i,1);o--}}
 /* up on the ledges, for whoever goes and looks: something to eat, and a little ink */
 {const C=L.led.filter(l=>!l.mv&&!l.hole&&!l.hid&&!l.bl&&l.v!=='blink'&&l.x1-l.x0>84).map(l=>[rnd(),l]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]),put=(k,o)=>{const l=C.find(l=>{const x=(l.x0+l.x1)/2;return!l.gift&&sit(L,x,l.y+60)-l.y>124&&!L.items.some(i=>Math.hypot(i.x-x,i.y-l.y)<300)&&!AR.some(a=>abs(XO[a.i][2]-l.y)<500&&x>a.x&&x<a.x+a.w)&&!SH.some(s=>abs(s.x-x)<SHW/2+30)});if(!l)return;l.gift=1;L.items.push({x:(l.x0+l.x1)/2,y:l.y,k,...o})};for(let i=0;i<pc;i++)put('peach');for(let i=0;i<(pln?2:3);i++)put('soul',{n:3+i});for(const l of L.led)delete l.gift}
 /* waves. a handful with a shape to it, not a heap */
 const wave=(n,late)=>{const f=folk_.map(whoOf),w=[];for(let i=0;i<n;i++)w.push(late&&i===0?whoOf(pick(q.late)):rnd()<.14?'crow':pick(f));return w};for(const a of AR){const n=2+(b&&!pln&&a.late?1:0)+(mod==='xian'?1:0),w=[];for(let i=0;i<n;i++)w.push(wave(3+(i>0?1:0)+(b>1&&i===n-1?1:0)+(Df>1?1:0),a.late&&i===n-1));const Y=XO[a.i][2],mid=RS[a.i].some(r=>r.n&&r.n.X>a.x&&r.n.X<a.x+a.w),r=roomAt(L,a.x,a.w,Y,1,rnd,q,{});const v=rnd()*3|0;if(mid||v===0){r.led(150,210,150);r.led(a.w-360,210,150)}else if(v===1){r.up(380,a.w-380,70);r.led(130,190,165);r.led(a.w-320,190,165)}else{r.led(190,a.w-380,176,'b')}L.ar.push({x0:a.x+20,x1:a.x+a.w-20,y:Y,w,i:-1,t:0})}
 /* stones to come back by */
 {const s=[];const wp=(x,y)=>{if(s.every(q=>Math.hypot(q.x-x,(q.y-y)*1.4)>900))s.push({x,y:sit(L,x,y),on:0})};const st=PT[si];for(const p of[PT[si],PT[xi]]){const n=N[p.n];wp(n.X+p.s*(p.cor?200:-70),n.Y)}for(const n of N.slice().sort((a,b)=>b.e.length-a.e.length))if(n.e.length>2)wp(n.X+(rnd()<.5?-1:1)*196,n.Y);for(const n of N)if(n.e.length===2&&n.e.some(j=>E[j].v)&&n.e.some(j=>!E[j].v)){const e=E[n.e.find(j=>!E[j].v)],d=N[e.a]===n?1:-1;wp(n.X+d*196,n.Y)}L.wp=s.slice(0,7)}
 /* what grows, what stands about, what hangs */
 L.bare=[...L.gm.filter(g=>g.k==='haz').map(g=>[g.x0-10,g.x1+10,g.y]),...L.wp.map(w=>[w.x-40,w.x+40,w.y])];const clear__=(x,y)=>!L.bare.some(r=>x>r[0]-60&&x<r[1]+60&&abs(y-r[2])<150);
 for(const[A,B,Y]of[...XO,...PT.filter(p=>p.v).map(p=>[p.X0,p.X1,N[p.n].Y]),...SH.filter(s=>s.mid).map(s=>[s.x-280,s.x+280,s.y0])]){for(let x=A+40;x<B-40;x+=74+rnd()*150){const v=sit(L,x,Y);if(abs(v-Y)>240||abs(sit(L,x-40,Y)-v)>14||abs(sit(L,x+40,Y)-v)>14||SH.some(s=>abs(s.x-x)<SHW/2+34&&(abs(s.y0-Y)<9))||!clear__(x,v))continue;const c=co[Math.floor(x/COL)],h=v-c[gap_(c,v)];if(h>2000){L.dec.push({x,y:v+4,i:rnd()*6|0,s:.70+rnd()*.5,f:rnd()<.5?-1:1})}else{const s=min(1,(h-20)/330)*(.74+rnd()*.26);L.dec.push({k:'in',x,y:v+4,i:rnd()*9|0,s,f:rnd()<.5?-1:1});x+=60+rnd()*90}}
  for(let x=A+60;x<B-60;x+=90+rnd()*190){const c=co[Math.floor(x/COL)];if(!c)continue;const t=c[gap_(c,Y-20)],s=.55+rnd()*.45,off=[-58*s,-26,26,58*s].some(d=>{const q=co[Math.floor((x+d)/COL)];return!q||abs(q[gap_(q,Y-20)]-t)>(abs(d)>26?34:20)});if(t<=SKY/2||off||L.win.some(w=>abs(w.x-x)<120&&abs(w.y-Y)<400)||L.gm.some(g=>g.k==='pend'&&abs(g.x-x)<90||g.k==='press'&&abs((g.b.x0+g.b.x1)/2-x)<110))continue;L.dec.push({k:'hang',x,y:t+4,i:rnd()*3|0,s,f:rnd()<.5?-1:1})}}
 if(run&&run.gt)for(const i of L.items)if(i.k==='page'&&run.gt.includes(sd+'page'+Math.round(i.x)))i.got=1;
 // Trim low overhangs outside the middle shelf after placing the rooms and decorations.
 // Keep the same random draws and move anything hanging from the trimmed rock with it.
 // Only the stalls use the old headroom. Terrain, props and mechanisms use the trimmed rock.
 const oldRoofs=new Map();
 for(const s of SH)if(s.rim){const y=(s.y0+s.y1)/2;
  for(let d=0;d<=224;d+=COL){const i=Math.floor((s.x+s.rim*(SHW/2+d))/COL),c=co[i];if(!c?.length)continue;
   const j=gap_(c,y+120),t=c[j],top=y-82-5*fb(d*.02,6);
   if(t<=top||t>=y+110||c[j+1]<=y+120||j&&c[j-1]>=y-TALL)continue;
   if(!pln&&!oldRoofs.has(c))oldRoofs.set(c,c.slice());
   c[j]=top;for(const o of L.dec)if(o.k==='hang'&&Math.floor(o.x/COL)===i&&o.y===t+4)o.y=top+4}}
 L.nav={N,E,PT,st:PT[si],ex:PT[xi],main:[...main]};navInit(L);plMade(L,rnd);qianMade(L,rnd,oldRoofs);L.total=L.foes.length+L.ar.reduce((a,q)=>a+q.w.reduce((c,w)=>c+w.length,0),0)+4;return L}
/* ================= the ways up ================= */
function shaft(L,s,q,rnd,b){const{x,y0,y1}=s,n=4,dy=(y1-y0)/n,d=rnd()<.5?1:-1,own={spring:'spring',shroom:'spring',draft:'draft',spout:'draft',lift:'lift'}[q.up],k=(()=>{const t=rnd();return own?t<.42?own:t<.72?'vine':'shelf':t<.5?'vine':'shelf'})(),way=[];const shelf_=(i,sd)=>{const y=y1-i*dy,in_=y>y1-HEAD+50,w=132,X=x+sd*(SHW/2-w/2);if(i===2)s.rim=sd;L.led.push({x0:X-w/2,x1:X+w/2,y,k:in_?'c':'s',f:in_?0:sd,s:rnd()*4|0});way.push([X,y])};
 if(k==='shelf'){for(let i=1;i<n;i++)shelf_(i,i%2?d:-d)}
 else if(k==='vine'){const X=x+d*96;L.gm.push({k:'vine',x:X,y0:y0+8,y1:y1-56,top:y0});way.push([X,y1,'vine']);if(rnd()<.6){shelf_(2,-d);way.pop()}}
 else if(k==='spring'){L.gm.push({k:'spring',x,y:y1+und(x),h:y1-y0+70,v:q.up==='shroom'?'shroom':q.k==='qing'?'drum':'bow'});way.push([x,y1,'spring'])}
 else if(k==='draft'){L.gm.push({k:'draft',x0:x-74,x1:x+74,y0:y0-90,y1:y1+4,v:q.up==='spout'?'spout':'air',T:0,p:0,auto:0});way.push([x,y1,'draft'])}
 else if(k==='lift'){const w=150,X=x-w/2+d*70;const l={x0:X,x1:X+w,y:y1-6,k:'p',v:'lift',s:0,up:{y0:y1-6,y1:L.led[L.led.length-1].y-2,to:0,v:0,s:0}};L.led.push(l);way.push([X+w/2,y1,'lift']);for(let i=1;i<n;i++)if(i%2===0||rnd()<.4){shelf_(i,-d);way.pop()}}
 return{k,x,y0,y1,way}}
/* the end of a plain road: two pictures side by side, and he goes into whichever he stands in front of */
function fork_(L,r){const W_=run&&run.fk&&run.fk[0]&&savedPlace(run.fk[0].sc,r.o.b)?run.fk:twoWays(r.o.b),d=cl(r.w-330,190,330),a=r.w-170;
 // The last stroke can run either way. Keep each modifier attached to its painting.
 const xs=W_.map((_,i)=>r.at(a-(W_.length-1-i)*d)).sort((a,b)=>a-b);
 L.roads=W_.slice().sort((a,b)=>LAND_RISK[a.sc]-LAND_RISK[b.sc]).map((q,i)=>({...q,x:xs[i],y:sit(L,xs[i],r.y)}));
 const x=(L.roads[0].x+L.roads[L.roads.length-1].x)/2;L.exit={x,y:sit(L,x,r.y),to:'fork'};if(r.w>820)r.foe(r.w*.12,0)}
/* ================= the loose ends ================= */
const GW={start:860,exit:640,altar:920,shop:780,chest:460,trial:1240,page:420,secret:560,soul:380,nook:260,ren:640,curse:440};
const GO={
 start(L,r){const p=r.o.p,d=min(r.w,250),x=r.at(r.w-d),b=r.o.b;L.start={x,y:sit(L,x,r.y),f:-p.s};L.gate0={x:r.at(r.w-186*d/250),y:r.y};if(b===0&&run&&run.ws&&run.ws.length<2){const a=rollPen(['lang']),c=rollPen(['lang',a.w]);a.q=c.q=0;a.af=[];c.af=[];r.item(r.w-420,0,'pen',{...a,grp:1});r.item(r.w-530,0,'pen',{...c,grp:1});r.item(r.w-660,0,'scroll')}},
 exit(L,r){if(L.bio.base)return fork_(L,r);const x=r.at(r.w-190);L.exit={x,y:sit(L,x,r.y),to:'den'};if(r.w>560)r.foe(r.w*.2,0,null,r.rnd()<.4)},
 altar(L,r){const w=r.w,b=r.o.b;r.up(w*.34,w*.70,66);r.led(w*.05,180,190);r.led(w*.78,170,190);const x=r.at(w*.62);L.foes.push({x,y:sit(L,x,r.y-80),k:altPick(b),el:0});r.item(w*.46,66,'scroll',{rare:0});L.altar={x:r.at(w*.5),y:r.y}},
 shop(L,r){const x=r.at(r.w*.5);L.shop={x:x-60,y:sit(L,x,r.y),met:0};L.bare_=1},
 chest(L,r){const w=r.w;r.led(w*.5-110,220,150,'t');r.item(w*.5,150,'chest');if(w>380)r.foe(w*.3,0);if(r.rnd()<.4)r.foe(w*.75,0)},
 page(L,r){r.item(r.w*.55,0,'page');r.foe(r.w*.3,0)},
 soul(L,r){r.item(r.w*.6,0,'soul',{n:8});r.foe(r.w*.4,0)},
 nook(L,r){if(r.rnd()<.5&&r.w>200)r.item(r.w*.5,0,'soul',{n:3})},
 // nobody guards it but the road itself
 trial(L,r){const w=r.w,q=r.q,g=w-520,a=120;r.pit(a,a+g*.46);const n=3;for(let i=0;i<n;i++){const u=a+8+i*(g*.46-10)/n;if(q.plat==='blink')r.led(u,104,60+i%2*50,'p',{v:'blink',bl:i%2});else if(q.plat==='raft'||q.plat==='chain')i===1?r.mv(a+30,116,58,g*.46-170,0,3.2):0;else r.cr(u,104,56+i%2*44)}const c=a+g*.46+130;r.up(c,c+60,130);r.pit(c+60,c+60+g*.40);r.mv(c+70,112,150,g*.40-130,0,3.4);const z_=c+60+g*.40;r.up(z_,w,40);if(q.sw!=='none'&&!r.open(z_+60)){r.gim('pend',{x:r.at(z_-20),y:r.y-396,l:300,a:1,T:2.5,p:0})}r.item(w-130,40,'chest',{rare:1});L.trial={x:r.at(w*.5),y:r.y,x0:min(r.at(0),r.at(w)),x1:max(r.at(0),r.at(w))}},
 // somebody nobody has come back for. where everybody is home already, what they were kept from stands there
 ren(L,r){const w=r.w,x=r.at(w*.66),y=sit(L,x,r.y),left=RK_.filter(k=>!ren(k)),was=run&&run.gt&&run.gt.includes(L.sd+'cage'+Math.round(x)),k=left[L.sd%left.length];if(was);else if(k){const g={k:'cage',x,y,n:6,fl:0};L.gm.push(g);g.q=folk(L,k,x,y,r.f>0?-1:1,{cage:1});L.cage=g}else r.item(w*.66,0,'chest',{rare:1});r.foe(w*.16,0);r.foe(w*.36,0);r.foe(w*.88,0);if(r.o.b>0)r.foe(w*.52,0,null,r.rnd()<.35)},
 // nobody guards this one either. it does not need it
 curse(L,r){r.item(r.w*.52,0,'chest',{curse:1})},
 // a wall that is not as solid as the others
 secret(L,r){const w=r.w,a=w*.42,[p,q_]=r.xx(a,a+64),b={x0:p,x1:q_,y0:r.y-HEAD-90,y1:r.y+20};const t=r.y-190;r.block(a-30,a+94,190,HEAD+90);b.y0=t-20;L_bk(r.L,b);r.gim('crack',{b,hp:2});r.item(w*.78,0,r.rnd()<.5?'chest':'page',{hid:1});L.sec=1}
};
/* ================= what he has walked, and where it leads ================= */
const CELL=150;
function navInit(L){const{N,E}=L.nav;for(const e of E){const a=N[e.a],b=N[e.b];e.n=max(2,Math.round((e.v?b.Y-a.Y:b.X-a.X)/CELL));e.seen=new Uint8Array(e.n);e.got=0}L.nav.sum=E.reduce((a,e)=>a+(e.hid?0:e.n),0);L.nav.got=0}
/* once in a while is often enough */
function navStep(L){const V=L.nav;if(!V||!P)return;const{N,E}=V,x=P.x,y=P.y-30;let hit=0;for(const e of E){const a=N[e.a],b=N[e.b];if(e.v){if(abs(x-a.X)>SHW/2+40||y<a.Y-60||y>b.Y)continue}else if(y<a.Y-HEAD-240||y>a.Y+130||x<a.X-60||x>b.X+60||y<a.Y-HEAD&&y<ceil_(x,a.Y-60))continue;const u=e.v?(y-a.Y)/(b.Y-a.Y):(x-a.X)/(b.X-a.X),i=cl(u*e.n|0,0,e.n-1);for(const j of[i-1,i,i+1])if(j>=0&&j<e.n&&!e.seen[j]){e.seen[j]=1;e.got++;if(!e.hid)V.got++;hit=1}}for(const p of V.PT)if(!p.seen){const n=N[p.n];if(abs(y-n.Y+150)<330&&x>min(p.X,n.X)-10&&x<max(p.X,n.X)+10&&abs(x-n.X)>(p.cor?NCELL-30:-9)){p.seen=1;hit=1}}if(hit)V.v=(V.v||0)+1;return hit}
