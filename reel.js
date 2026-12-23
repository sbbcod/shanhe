'use strict';
/* ---- how a body takes a blow, in three beats: the hit itself, a foot flung out to save the fall, then finding the stance again.
   Every key is [when (0..1 of the reaction), what to add to the stance]. Between keys the body eases; it starts on the first one at once.
   To give a soldier these, add his kind to REEL at the end; reelAs() makes them his own ---- */
const reelOf=list=>list.map(K=>K.map(([t,o])=>{const p=new Float32Array(NP);for(const k in o){if(PX[k]===undefined)throw Error('reel '+k);p[PX[k]]=o[k]}return{t,p}}));
const REEL_MAN=reelOf([
 // 0 struck high: the head goes first, the arms after it, then a step back
 [[0,{x:-7,y:-2,hP:-12,cP:-40,nP:-56,cY:-20,nR:12,aa:50,ar:4,wr:20,lx:2,ly:24,lz:-10,qx:9,pp:6,sq:.04}],
  [.18,{x:-12,y:-4,hP:-16,cP:-50,nP:-30,cY:-26,nR:8,aa:64,ar:5,wr:38,lx:-8,ly:27,lz:-14,px:-13,py:7,pp:26,qx:11,qp:-14}],
  [.46,{x:-10,y:-9,hP:-2,cP:-14,nP:14,cY:-6,aa:34,ar:3,wr:14,lx:12,ly:12,lz:-4,px:-19,qx:3,qy:6,qp:14}],
  [.74,{x:-4,y:-6,hP:4,cP:14,nP:14,aa:-12,wr:-8,lx:7,ly:1,px:-9,qx:-4}],[1,{}]],
 // 1 struck in the middle: folded over it, the free hand comes in to hold the place, the eyes come up last
 [[0,{x:-12,y:-7,hP:16,cP:44,nP:36,aa:-18,ar:-4,wr:-20,lx:15,ly:-6,lz:14,qx:9,px:-2}],
  [.18,{x:-17,y:-11,hP:22,cP:56,nP:14,aa:-32,ar:-5,wr:-28,lx:19,ly:-12,lz:17,px:-11,py:4,pp:28,qx:11,qp:-10}],
  [.50,{x:-13,y:-13,hP:16,cP:42,nP:-20,aa:-28,ar:-3,wr:-26,lx:18,ly:-13,lz:17,px:-17,qx:2,qy:4,qp:10}],
  [.78,{x:-5,y:-5,hP:4,cP:13,nP:-14,aa:-8,wr:-6,lx:11,ly:-6,lz:11,px:-9,qx:-3}],[1,{}]],
 // 2 cut across: wrung round, the head late, the blade trailing
 [[0,{x:-7,y:-4,cP:-8,cR:20,cY:58,hY:22,nY:66,nP:-16,nR:20,aa:24,ar:4,wr:-10,lx:-6,ly:16,lz:-10,qx:8}],
  [.18,{x:-12,y:-6,cP:-4,cR:26,cY:86,hY:38,nY:30,nP:-6,nR:10,aa:44,ar:5,wr:-8,lx:-14,ly:18,lz:-16,px:-10,py:5,pp:30,qx:10}],
  [.48,{x:-10,y:-10,cP:20,cR:4,cY:44,hY:26,nY:-6,nP:14,aa:8,wr:-32,lx:4,px:-17,qx:2,qy:6,qp:12}],
  [.76,{x:-4,y:-4,cP:9,cY:-14,hY:-4,nY:-10,aa:-8,wr:10,px:-8,qx:-3}],[1,{}]],
 // 3 struck from behind: bowed the wrong way, then a long step to stay up
 [[0,{x:9,y:2,hP:14,cP:-34,nP:-46,aa:60,ar:3,wr:30,lx:4,ly:18,lz:-16,px:-8,pp:26}],
  [.18,{x:14,y:-2,hP:22,cP:-28,nP:-24,aa:88,ar:4,wr:30,lx:10,ly:24,lz:-18,px:-11,py:5,pp:52,qx:-3}],
  [.48,{x:13,y:-11,hP:22,cP:36,nP:4,aa:-10,wr:-28,lx:22,ly:-6,lz:2,px:22,py:5,pp:-8,qx:-11,qp:32}],
  [.76,{x:6,y:-8,hP:8,cP:18,nP:14,aa:-10,wr:-10,lx:10,px:13,qx:-7,qp:10}],[1,{}]],
 // 4 struck low: the front knee goes, a hand reaches for the ground
 [[0,{x:-2,y:-12,hP:14,cP:26,nP:14,hR:10,aa:22,wr:8,lx:12,ly:10,lz:-8,qx:-10,qy:3,qp:30}],
  [.20,{x:-2,y:-19,hP:18,cP:40,nP:-2,hR:12,cR:-10,aa:10,wr:-8,lx:19,ly:-8,qx:-18,qp:54,px:-4}],
  [.50,{x:-4,y:-17,hP:12,cP:33,nP:-24,hR:6,aa:-6,wr:-10,lx:18,ly:-17,qx:-16,qp:46,px:-4}],
  [.80,{x:-2,y:-6,hP:4,cP:10,nP:-8,qx:-5,qp:10}],[1,{}]],
 // 5 struck from above: driven into his own knees, shakes the head clear
 [[0,{x:-3,y:-11,hP:18,cP:36,nP:46,aa:-24,ar:-4,wr:-30,lx:8,ly:4,sq:-.09}],
  [.18,{x:-5,y:-17,hP:24,cP:50,nP:34,aa:-40,ar:-4,wr:-36,lx:14,ly:-12,px:-7,pp:14,qx:6}],
  [.50,{x:-7,y:-12,hP:12,cP:30,nP:-6,nR:16,nY:14,aa:-20,wr:-24,lx:8,ly:-8,px:-13,qx:3,qy:4}],
  [.78,{x:-3,y:-4,hP:2,cP:6,nP:-14,nR:-10,nY:-8,px:-6}],[1,{}]],
 // 6 his own stroke beaten back: the blade is torn up and behind him and takes the arm along
 [[0,{x:-6,y:-1,hP:-8,cP:-26,nP:-24,cY:-30,aa:92,ar:4,wr:0,lx:-4,ly:10,lz:-10,qx:7,sq:.03}],
  [.12,{x:-13,y:-3,hP:-14,cP:-38,nP:-14,cY:-44,aa:132,ar:4,wr:-14,lx:16,ly:18,lz:-14,px:-13,py:7,pp:22,qx:13,qp:-16}],
  [.34,{x:-14,y:-9,cP:-12,nP:14,cY:-30,aa:106,ar:3,wr:-6,lx:19,ly:8,px:-19,qx:2,qy:6,qp:12}],
  [.60,{x:-9,y:-12,hP:6,cP:25,nP:18,cY:-6,aa:16,wr:-44,lx:12,ly:-4,px:-15,qx:-4}],
  [.82,{x:-4,y:-5,cP:12,nP:6,aa:-4,wr:-14,px:-7}],[1,{}]]]);
// 7: from flat on his back to one knee, a hand and the blade on the ground, then up
const RISE_MAN=reelOf([[[0,{x:-3,y:-19,hP:18,cP:44,nP:8,aa:-30,wr:-44,lx:20,ly:-20,lz:6,px:-8,pp:66,qx:3}],[.45,{x:0,y:-17,hP:16,cP:40,nP:-22,aa:-24,wr:-40,lx:18,ly:-20,lz:8,px:-6,pp:52,qx:4}],[.80,{x:2,y:-5,hP:6,cP:14,nP:-10,aa:-10,wr:-14,px:-3,pp:12,qx:2}],[1,{}]]])[0];
const MIR=['cY','nY','hY','cR','nR','hR'].map(k=>PX[k]);
const beat=(T_,K,u,k,m)=>{let i=1;while(i<K.length-1&&K[i].t<u)i++;const a=K[i-1],b=K[i],q=ss(0,1,cl((u-a.t)/(b.t-a.t)));for(let j=0;j<NP;j++){const v=a.p[j]+(b.p[j]-a.p[j])*q;if(v)T_[j]+=v*k*(m<0&&MIR.includes(j)?-1:1)}};
/* which of them it is: from where the blow came, which way it was going and how high it landed */
function reelPick(e,o){const h=(e.y-o.y)/(e.cy*2||1),dn=sin(o.ang||0);e.rm=e.rm>0?-1:1;if(o.dir===e.f)return 3;if(o.thrust)return h>.80?0:1;if(dn>.72)return 5;if(dn<-.55)return 0;if(h<.32)return 4;const r=h>.74?[0,2]:[2,1,0];e.rq=((e.rq??-1)+1)%r.length;return r[e.rq]}
/* cloth and hair feel it as well: the long ends fly with the blow, the hair is left behind by the head */
function fling(F,dir,lv){const v=dir*(520+lv*420);for(const q of F.cl){const n=q.nx*3;for(let k=n;k<q.p.length;k+=3){const w=(k/n|0)/(q.ny-1);q.q[k]-=v*w*q.ld;q.q[k+1]+=(150+lv*120)*w*q.ld}}if(F.kw){F.kw[0]-=dir*(9+lv*4)*F.sc;F.kw[1]-=(3+lv*2)*F.sc}}
/* guard broken: the same torn-up blade first, and only then down on one knee */
function buckle(T_,e){const u=e.t/.52;if(u>=1)return;const q=ss(.42,1,u),K=REEL[e.k].hit[6];for(let j=0;j<NP;j++)bk_[j]=T_[j];T_.set(e.home);beat(T_,K,u*.62,1,1);for(let j=0;j<NP;j++)T_[j]+=(bk_[j]-T_[j])*q}
const bk_=new Float32Array(NP);
/* the same beats on another body. k: how much of each number he shows; add: {which: [what to lay on top of beat 0, 1, 2, 3]} */
const lay_=(K,k,a)=>K.map(({t,p},b)=>{const q=Float32Array.from(p);for(const n in k){if(PX[n]===undefined)throw Error('reel '+n);q[PX[n]]*=k[n]}if(a&&a[b])for(const n in a[b]){if(PX[n]===undefined)throw Error('reel '+n);q[PX[n]]+=a[b][n]}return{t,p:q}});
const reelAs=(k,add={},rise)=>({hit:REEL_MAN.map((K,i)=>lay_(K,k,add[i]||(i<6&&add.all))),rise:lay_(RISE_MAN,k,rise)});
const REEL={blade:{hit:REEL_MAN,rise:RISE_MAN},
 // the bronze one gives less ground
 tong:reelAs({x:.85,cP:.85,nP:.8,aa:.9,px:.9}),
 // the spearman loses hold of the shaft with one hand and has to find it again
 spear:reelAs({aa:.50,wr:.42,lz:.6},{all:[{gw:-.95,lx:-4,ly:6},{gw:-1,lx:-2,ly:4},{gw:-.5,aa:-8,wr:-10},{aa:-4}],1:[{aa:6},{gw:-.2,aa:-4,wr:-8},{aa:-10,wr:-14},{}],5:[{aa:10},{aa:-6,wr:-10},{aa:-8},{}],6:[{gw:-.6},{gw:-1,aa:8},{gw:-1},{gw:-.3}]},[{aa:14,wr:26,x:3},{aa:8,wr:16,x:2},{}]),
 // the archer is light: he goes further, arms wide, and folds round the bow
 bow:reelAs({x:1.25,px:1.2,cP:1.1,aa:.7,wr:0,lx:.55,ly:.6},{all:[{la:38,lt:10},{la:62,lt:16,y:1},{la:14,cP:8,y:-3},{la:-10}],6:[{la:40},{la:66},{la:20},{}]},[{la:-30},{la:-20},{}]),
 // the shield is torn aside, then he gets back behind it as fast as he can
 shield:reelAs({x:.75,cP:.72,nP:.8,px:.85,aa:.40,wr:.34,lx:.4,ly:.5},{all:[{lx:-9,ly:7,lz:-12,la:34},{lx:-13,ly:10,lz:-17,la:58,cY:-10},{lx:-2,ly:4,la:16,y:-3},{lx:5,ly:5,la:-6,y:-5,cP:9,nP:8}],3:[{lx:4,ly:8,la:30},{lx:7,ly:12,la:44},{lx:5,ly:-8,la:-20},{lx:4,la:-6}],6:[{lx:-6,la:24},{lx:-10,ly:6,la:40},{lx:-4,la:16},{lx:5,ly:4,y:-4,cP:8}]},[{lx:3,ly:16,la:26},{lx:4,ly:14,la:16},{lx:3,ly:6}]),
 // the assassin turns a stumble into a crouch, one hand on the ground, and is already looking up
 ci:reelAs({x:1.2,px:1.1,aa:.8,wr:.7},{all:[{la:24},{la:40,y:1},{y:-7,hP:8,cP:18,nP:-26,lx:9,ly:-15,la:-40,qx:4},{x:5,y:-5,cP:8,nP:-12,la:-16}],1:[{la:24},{y:3,la:36},{y:3,nP:-16,lx:4,ly:-4,la:-26},{x:5,y:-2,nP:-8,la:-10}],3:[{la:24},{la:40,y:1},{y:2,nP:-20,lx:4,la:-26},{x:4,nP:-10}],4:[{y:3},{y:7,ly:-4},{y:6,nP:-10},{x:3}],5:[{y:3},{y:7,la:20},{y:4,nP:-14},{}],6:[{},{la:30},{y:-5,la:20},{x:4,y:-4,nP:-10}]},[{y:3,nP:-10,x:3},{y:2,x:4},{x:3}]),
 // the one who writes sways like his robe and leans on the staff
 wu:reelAs({nP:1.15,aa:.40,wr:.26,cY:.8},{all:[{cR:10,nR:12},{cR:18,nR:16,hR:6},{cR:-8,nR:-10,x:3,aa:10},{cR:-5,x:3}],6:[{},{cR:12,nR:14},{cR:14},{cR:-6}]},[{aa:20,wr:34,x:3},{aa:14,wr:24,x:3},{aa:4,wr:6}]),
 // the big one hardly bends; it is the hammer that pulls him off his feet
 chui:reelAs({x:.75,y:.8,cP:.62,nP:.85,cY:.6,aa:.34,wr:.30,px:.9,ly:.6},{all:[{aa:6},{aa:16,wr:14,cR:8,hR:4},{aa:22,wr:20,cR:12,hR:6,x:-3,y:-2},{aa:6,cR:4}],6:[{},{aa:18,wr:10},{aa:26,wr:18,cR:10},{aa:8}]},[{aa:16,wr:20},{aa:10,wr:14},{}])};

/* a blow that lands but does not stop him: behind the shield, inside heavy armour, in the middle of a red stroke. What he is doing goes on, and only the body feels it.
   It lives in the figure alone (Figure.update lays it over the pose), so no timing and no reach changes */
const BRACE=reelOf([
 // the shield is driven into his chest and he gets his weight behind it
 [[0,{x:-6,y:-3,hP:4,cP:-7,nP:12,lx:-8,ly:-1,la:7,aa:-5,cY:-9}],[.24,{x:-9,y:-7,hP:9,cP:12,nP:15,lx:-7,ly:-3,la:11,aa:-9,cY:-6,px:-9,qx:-2}],[.62,{x:-2,y:-5,hP:5,cP:11,nP:4,lx:4,la:-5,px:-6}],[1,{}]],
 // from above: it comes down on his arm and bends his knees
 [[0,{x:-3,y:-7,cP:7,nP:14,lx:-3,ly:-8,la:22}],[.24,{x:-5,y:-13,hP:9,cP:19,nP:9,lx:-4,ly:-10,la:28,px:-5}],[.62,{x:-1,y:-6,cP:9,nP:-3,ly:5,la:6}],[1,{}]]]);
const TRUNK=['x','y','hP','hR','cP','cR','cY','nP','nR','nY','px','py','pp','sq'].map(k=>PX[k]);
const CORE_={};// each soldier's reactions with the arms left out: those belong to the stroke he is making
const coreOf=k=>CORE_[k]||(CORE_[k]=REEL[k].hit.map(K=>K.map(({t,p})=>{const q=new Float32Array(NP);for(const j of TRUNK)q[j]=p[j];return{t,p:q}})));
function jolt(e,K,d,k){const F=e.F;F.jo={K,t:0,d,k,m:e.rm||1};if(F.first)return;F.blend(70);for(let i=0;i<3;i++)F.update(.012,e.x,e.y,e.f,F.lt)}
/* he is hit and does not care to show it: how much of it gets through */
function shrug(e,o,k){if(!REEL[e.k])return;jolt(e,coreOf(e.k)[reelPick(e,o)],.34,k*[.8,1,1.25,1.4][o.lv]);fling(e.F,o.dir,o.lv*.6)}
