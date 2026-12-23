'use strict';
/* ---- costume parts modelled in Blender and worn on the living skeleton.
   KITD comes from tools/kit; a part knows forward, up and right, and is laid on whatever joint it is given ---- */
const GARB={};
for(const k in KITD){GARB[k]={};for(const p in KITD[k])GARB[k][p]=KITD[k][p].map(m=>{const s=atob(m.v),n=m.n,b=new Uint8Array(s.length);for(let i=0;i<b.length;i++)b[i]=s.charCodeAt(i);const D=new DataView(b.buffer),P=new Float32Array(n*3),N=new Float32Array(n*3),K=new Uint32Array(n),T=new Float32Array(n*2);let H=new Float32Array(n),hung=0;
 for(let i=0;i<n;i++){const o=i*16;for(let c=0;c<3;c++){P[i*3+c]=D.getInt16(o+c*2,true)/256;N[i*3+c]=D.getInt8(o+6+c)}const m=Math.hypot(N[i*3],N[i*3+1],N[i*3+2])||1;for(let c=0;c<3;c++)N[i*3+c]/=m;hung|=b[o+9];H[i]=b[o+9]/255;K[i]=b[o+10]|b[o+11]<<8|b[o+12]<<16;T[i*2]=b[o+14]/255;T[i*2+1]=b[o+15]/255}
 const t=atob(m.i),I=new Uint16Array(t.length/2);for(let i=0;i<I.length;i++)I[i]=t.charCodeAt(i*2)|t.charCodeAt(i*2+1)<<8;return{c:m.c,sp:m.sp,s:m.s,g:m.g,n,P,N,H:hung?H:null,K,T,I}})}
/* o origin; F U R the part's own forward, up and right out in the world; S scale; id the first ink line it may use.
   o_.sw how far the loose ends are dragged [x,y,z]; o_.gl how hot the parts that warn are; o_.tn a tint; o_.w how much wider than it was modelled */
const wa_=[0,0,0],wb_=[0,0,0],wc_=[0,0,0];
function wear(part,o,F,U,R,S,id,o_={}){const M=GL.M,gl=o_.gl||0,g0=M.gw,w=o_.w||1;for(let c=0;c<3;c++){wa_[c]=F[c]*S*w;wb_[c]=U[c]*S;wc_[c]=R[c]*S*w}M.mat=0;const nk=126/(S*max(1,w));
 for(const m of part){M.id=id+m.s;M.sp=m.sp;M.gw=m.g===1?max(g0,.25+.75*gl):m.g===2?max(g0,gl*.55):m.g===3?max(g0,.22+.50*gl):g0;M.part(m,o,wa_,wb_,wc_,nk,UVS[m.c]||UVS.flat,m.H&&o_.sw,o_.tn)}
 M.r=M.g=M.b=1;M.gw=g0;M.sp=.1}
/* a frame for something strapped along a limb: up runs from the far joint back to the near one */
const strap=(near,far,fwd,f)=>{const U=nrm([near[0]-far[0],near[1]-far[1],near[2]-far[2]]),d=fwd[0]*U[0]+fwd[1]*U[1]+fwd[2]*U[2];let F=[fwd[0]-U[0]*d,fwd[1]-U[1]*d,fwd[2]-U[2]*d];if(Math.hypot(...F)<.05)F=[-U[1],U[0],.01];F=nrm(F);const R=crs(F,U);return[F,U,[-f*R[0],-f*R[1],-f*R[2]]]};

/* what hangs is dragged by the walk, thrown by a turn, and never quite still */
function drag(F){const S=F.sc,w=F.kw||(F.kw=[0,0,0]);w[0]=lp(w[0],cl(-F.wx*.030,-13,13)*S,.16);w[1]=lp(w[1],cl(-(F.wy||0)*.022,-13,9)*S,.18);w[2]=sin(F.t*1.9)*1.1*S;return[w[0]+sin(F.t*2.3)*.7*S,w[1],w[2]]}
const _o=[0,0,0],to_=(a,b)=>[b[0]-a[0],b[1]-a[1],b[2]-a[2]];

/* the limbs everyone shares: sleeves or plates down the arm, a hand closed round what it holds, wrappings or plates down the leg, a boot.
   A: {up fo th sh} which parts, each [part, tint, width]; ids run from 75 to 97 */
function limbs_(F,A,gl){const K=GARB.blade,J=F.J,C=F.C,H=F.H,S=F.sc,f=F.f,put=(p,o,b,id)=>wear(p[0],o,b[0],b[1],b[2],S,id,{gl,tn:p[1],w:p[2]});
 for(const s of['R','L']){const r=s==='R',sh=J['sh'+s],e=J['el'+s],h=J['ha'+s],kn=J['kn'+s],an=J['an'+s];
  put(A.up||[K.upper],sh,strap(sh,e,C.F,f),r?75:76);put(A.fo||[K.fore],e,strap(e,h,[-C.U[0],-C.U[1],-C.U[2]],f),r?77:79);
  // the fist closes round whatever it holds, knuckles away from the elbow
  const d=nrm(to_(e,h));let u=F.wd;if(!r&&F.P[PX.gw]<.5){if(A.hold)u=A.hold;else{const q=d[0]*C.U[0]+d[1]*C.U[1]+d[2]*C.U[2];u=nrm([C.U[0]-d[0]*q+.01,C.U[1]-d[1]*q,C.U[2]-d[2]*q])}}put(A.fi||[K.fist],h,strap(u,_o,d,f),r?81:82);
  put(A.th||[K.thigh],J['hi'+s],strap(J['hi'+s],kn,H.F,f),r?83:84);put(A.sh||[K.shin],kn,strap(kn,an,H.F,f),r?85:88);
  const bf=r?F.fR:F.fL,bu=r?F.uR:F.uL,x=crs(bf,bu);put(A.bo||[K.boot],an,[bf,bu,[-f*x[0],-f*x[1],-f*x[2]]],r?91:94)}}
/* ---- 墨刀客: the same black wraps, red band and long scarf he always had, now with folds, fingers and a sole to his boots ---- */
const THIN={kit:1,arm:'ink',leg:'ink',torso:'ink',ar:[4.8,4.6,4.4,4.2,3.8,3.2,2.8]};
Object.assign(DRESS.blade,THIN,{
 more(F){const K=GARB.blade,J=F.J,C=F.C,H=F.H,N=F.N,S=F.sc,gl=F.gl||0,sw=drag(F),lo=[sw[0]*.8,sw[1]*.8,sw[2]];
  wear(K.head,J.head,N.F,N.U,N.R,S,60,{gl,sw:[sw[0]*.9,sw[1]*.9,sw[2]]});wear(K.scarf,J.neck,C.F,C.U,C.R,S,66);wear(K.jacket,J.chest,C.F,C.U,C.R,S,67);wear(K.sash,J.hip,H.F,H.U,H.R,S,72,{sw:lo});limbs_(F,{},gl)}});
/* a sabre lies flat to the eye with its edge leading, whichever way he faces */
const edge_=(F,k,W=F.wd)=>{const n=F.wn;let E=[-W[1]*F.f-n[0]*k,W[0]*F.f-n[1]*k,-n[2]*k];const d=E[0]*W[0]+E[1]*W[1]+E[2]*W[2];E=nrm(E.map((v,i)=>v-W[i]*d));return[E,W,crs(E,W).map(v=>-F.f*v)]};
ARMS_.dao=function(F){const q=edge_(F,.4);wear(GARB.blade.dao,F.J.haR,q[0],q[1],q[2],F.sc,40,{gl:F.gl||0})};

/* ---- 铜面刀客, who holds 龙门: a bronze face with its eyes on stalks, palm bark on the shoulders, a nine-ring broadsword ---- */
DRESS.tong={...DRESS.blade,kit:0,arm:'armS',leg:'legS',torso:'torsoS',hair:0,scarf:0,sash:0,sw:10.6,tint:[.74,.64,.62],rt:[8.4,7.4,8,10,10.4,4.4],ar:[6.6,6,5.2,4.8,4.8,4.2,3.6],cape:{nx:7,ny:7,len:42,w0:22,w1:38,uv:'shade'},
 more(F){const K=GARB.tong,J=F.J,C=F.C,H=F.H,N=F.N,S=F.sc,f=F.f,gl=F.gl||0;
  const sw=drag(F);
  const hd=mad3(J.head,N.U,2.6*S,N.F,1.2*S);wear(K.mask,hd,N.F,N.U,N.R,S*1.05,60,{gl});wear(K.mane,hd,N.F,N.U,N.R,S*1.05,69,{sw:[sw[0]*.9,sw[1]*.9,sw[2]]});wear(K.cape,J.chest,C.F,C.U,C.R,S,70,{sw});wear(K.belt,J.hip,H.F,H.U,H.R,S,78);
  for(const s of['R','L']){const a=J['sh'+s],e=J['el'+s],h=J['ha'+s],q=strap(a,e,C.F,f);wear(K.shoulder,a,q[0],q[1],q[2],S,s==='R'?80:83,{sw:[sw[0]*.4,sw[1]*.4,sw[2]*.4]});const b=strap(e,h,[-C.U[0],-C.U[1],-C.U[2]],f);wear(K.bracer,e,b[0],b[1],b[2],S,s==='R'?86:87);const g=strap(J['kn'+s],J['an'+s],H.F,f);wear(K.greave,J['kn'+s],g[0],g[1],g[2],S,s==='R'?88:89)}}};
ARMS_.huan=function(F){const q=edge_(F,.4);wear(GARB.tong.dao,F.J.haR,q[0],q[1],q[2],F.sc,40,{gl:F.gl||0})};

/* ---- the others, in the clothes they always wore ---- */
/* a hat tips with the head and a little after it */
const hat_=(F,k)=>{if(F.nohat)return;const N=F.N,a=(F.hx-12)*DG,c=cos(a),s=sin(a),U=N.U.map((v,i)=>v*c+N.F[i]*s),W=N.F.map((v,i)=>v*c-N.U[i]*s);wear(GARB.bing.hat,F.J.head,W,U,N.R,F.sc*k,66)};
const SASH=GARB.blade.sash.filter(m=>m.s!==2),jacket_=(F,tn,sw)=>{const K=GARB.blade,C=F.C,H=F.H,S=F.sc;wear(K.jacket,F.J.chest,C.F,C.U,C.R,S,69,{tn});wear(SASH,F.J.hip,H.F,H.U,H.R,S,72,{sw:[sw[0]*.8,sw[1]*.8,sw[2]]})};
const mask_=(F,gl)=>wear(GARB.bing.mask,F.J.head,F.N.F,F.N.U,F.N.R,F.sc,60,{gl});
// 枪兵: a straw hat gone black, a torn cape, two hands on the shaft
Object.assign(DRESS.spear,THIN,{more(F){const gl=F.gl||0,sw=drag(F),N=F.N;mask_(F,gl);hat_(F,1);F.nohat||wear(GARB.bing.cord,F.J.head,N.F,N.U,N.R,F.sc,65,{sw});jacket_(F,null,sw);limbs_(F,{},gl)}});
// 弓手: a deep hood; the bow hand is closed round the grip, whichever way it points
Object.assign(DRESS.bow,THIN,{more(F){const gl=F.gl||0,sw=drag(F),N=F.N,L=F.ld,tn=[.88,.96,1];mask_(F,gl);wear(GARB.bing.cowl,F.J.head,N.F,N.U,N.R,F.sc,61,{sw});jacket_(F,tn,sw);limbs_(F,{hold:[L[1]*F.f,-L[0]*F.f,.01],up:[GARB.blade.upper,tn],th:[GARB.blade.thigh,tn]},gl)}});
// 刺客: a sharper hood, a red scarf, a knife in each hand
Object.assign(DRESS.ci,THIN,{more(F){const gl=F.gl||0,sw=drag(F),N=F.N,C=F.C,tn=[.72,.70,.92];mask_(F,gl);wear(GARB.bing.cowlc,F.J.head,N.F,N.U,N.R,F.sc,61,{sw});wear(GARB.blade.scarf,F.J.neck,C.F,C.U,C.R,F.sc,66);jacket_(F,tn,sw);limbs_(F,{hold:F.ld,up:[GARB.blade.upper,tn],th:[GARB.blade.thigh,tn]},gl)}});
// 巫: the same black hat, smaller, over a purple robe
Object.assign(DRESS.wu,THIN,{more(F){const gl=F.gl||0,sw=drag(F),N=F.N,tn=[.86,.80,1];mask_(F,gl);hat_(F,15.5/18);F.nohat||wear(GARB.bing.cord,F.J.head,N.F,N.U,N.R,F.sc,65,{sw});jacket_(F,tn,sw);limbs_(F,{up:[GARB.blade.upper,tn],th:[GARB.blade.thigh,tn]},gl)}});
/* iron leaves on a red lacing: 盾兵, and 锤兵 with shoulders to match */
const iron_=(F,w,gl)=>{const K=GARB.bing,J=F.J,C=F.C,H=F.H,N=F.N,S=F.sc;mask_(F,gl);wear(K.helm,mad3(J.head,N.U,2.3*S),N.F,N.U,N.R,S,61);wear(K.cuirass,J.chest,C.F,C.U,C.R,S,67,{w});wear(K.girdle,J.hip,H.F,H.U,H.R,S,71,{w})};
const PLATE=()=>{const K=GARB.bing;return{up:[K.armu],fo:[K.armf],sh:[K.greave]}};
Object.assign(DRESS.shield,THIN,{ar:[5,4.8,4.6,4.4,4,3.4,3],more(F){const gl=F.gl||0;iron_(F,1,gl);limbs_(F,PLATE(),gl)}});
Object.assign(DRESS.chui,THIN,{ar:[5.4,5.2,5,4.6,4.4,3.8,3.2],more(F){const gl=F.gl||0,C=F.C,J=F.J;iron_(F,1.12,gl);limbs_(F,PLATE(),gl);for(const s of['R','L']){const g=s==='R'?1:-1;wear(GARB.bing.pad,J['sh'+s],C.F,C.U,C.R.map(v=>v*g),F.sc,s==='R'?98:101)}}});
/* what they carry */
const held_=(F,part,id,W=F.wd,h=F.J.haR,o)=>{const q=edge_(F,.4,W);wear(part,h,q[0],q[1],q[2],F.sc,id,o||{gl:F.gl||0})};
ARMS_.spear=function(F){held_(F,GARB.bing.pike,40,F.wd,F.J.haR,{gl:F.gl||0,sw:drag(F)})};
ARMS_.twin=function(F){held_(F,GARB.bing.knife,40);held_(F,GARB.bing.knife,44,F.ld,F.J.haL)};
ARMS_.maul=function(F){const W=F.wd,n=F.wn,R=crs(n,W);wear(GARB.bing.hammer,F.J.haR,n,W,R,F.sc,40,{gl:F.gl||0})};
ARMS_.staff=function(F){const K=GARB.bing,W=F.wd,n=F.wn,S=F.sc,J=F.J;wear(K.staff,J.haR,n,W,crs(n,W),S,40,{gl:F.gl||0});const sw=drag(F);for(let i=0;i<3;i++){const p=mad3(J.haR,W,(44-i*3.4)*S,n,(i-1)*3.4*S),t=F.t*2.6+i*2,a=sin(t)*.35+i*.5-.5;wear(K.fu,p,[cos(a),0,sin(a)],[0,-1,0],[-sin(a),0,cos(a)],S*(1-.08*i),45+i,{sw:[sw[0]*1.1+sin(t)*1.5*S,sw[1]*.7,sw[2]]})}};
ARMS_.shield=function(F){const K=GARB.bing,L=F.ld,f=F.f,J=F.J,S=F.sc;held_(F,K.chop,40);const U=nrm([L[1]*f,-L[0]*f,0]),x=crs(L,U);wear(K.buckler,mad3(J.haL,L,2*S),L,U,[-f*x[0],-f*x[1],-f*x[2]],S,46)};
/* the bow bends: its limbs are laid fresh every frame, only the grip and the arrow are modelled */
ARMS_.bow=function(F){const M=GL.M,S=F.sc,L=F.ld,o=F.J.haL,f=F.f,dr=F.draw||0,U=UVS,pr=[-L[1]*f,L[0]*f,0],n=17,at=k=>{const a=abs(k),b=k*k*(12+8*dr)-Math.pow(a,6)*(5+3*dr)-1.5*a*(1-a);return[0,1,2].map(c=>o[c]+(pr[c]*k*34-L[c]*b)*S)};M.id=41;M.sp=.75;for(let i=0;i<n;i++){const k=i/(n-1)*2-1,a=abs(k),p=at(k);pt(i,p);RA[i]=lp(2.7,1.2,a)*(a>.86?.8:1)*S;RB[i]=lp(1.9,.95,a)*S}frames(n,0,0,1);loft(n,7,U.sDark);
 // horn at the tips, red silk where the limbs are bound
 for(const s of[-1,1]){M.id=43;M.sp=1;M.r=.93;M.g=.86;M.b=.70;for(let i=0;i<4;i++){const p=at(s*(.90+i*.045));pt(i,p);RA[i]=RB[i]=[1.6,1.75,1.5,.7][i]*S}frames(4,0,0,1);loft(4,6,U.flat);M.id=44;M.sp=.4;M.r=.66;M.g=.16;M.b=.13;for(const q of[.34,.62]){for(let i=0;i<3;i++){const p=at(s*(q+i*.035));pt(i,p);RA[i]=RB[i]=[2.2,2.75,2.2][i]*S*(1-.3*q)}frames(3,0,0,1);loft(3,7,U.flat)}}
 M.id=42;M.sp=.3;M.r=.92;M.g=.88;M.b=.80;const a=at(-.985),b=at(.985),mid=dr>.05?F.J.haR:[0,1,2].map(c=>(a[c]+b[c])/2);for(const e of[a,b]){pt(0,e);pt(1,mid);RA[0]=RB[0]=RA[1]=RB[1]=.5*S;frames(2,0,0,1);loft(2,4,U.flat)}M.r=M.g=M.b=1;
 const x=crs(L,pr);wear(GARB.bing.bowgrip,o,L,pr,[-f*x[0],-f*x[1],-f*x[2]],S,45);if(dr>.05){const y=crs(pr,L);wear(GARB.bing.arrow,F.J.haR,pr,L,[-f*y[0],-f*y[1],-f*y[2]],S,48,{gl:F.gl||0})}};
/* the bronze one keeps his mask and his bark cape; hands and boots he has from the others */
