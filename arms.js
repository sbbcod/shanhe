'use strict';
/* ---- arms that are not brushes: how they are built, held, and how far they reach ---- */
const nrm=v=>{const m=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/m,v[1]/m,v[2]/m]},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mad3=(o,...r)=>{const v=[o[0],o[1],o[2]];for(let i=0;i<r.length;i+=2)for(let c=0;c<3;c++)v[c]+=r[i][c]*r[i+1];return v};
/* a squared block with bevelled light: six faces, each its own normal. uv: one cell, or [side,+N face,-N face] */
function box_(o,X,Y,Z,hx,hy,hz,uv,cap){const M=GL.M;const f=(n,a,b,s,ha,hb,hn,u)=>{const b0=M.n,c=mad3(o,n,s*hn);for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const p=mad3(c,a,i*ha,b,j*hb);M.v(p[0],p[1],p[2],n[0]*s+(a[0]*i+b[0]*j)*.16,n[1]*s+(a[1]*i+b[1]*j)*.16,n[2]*s+(a[2]*i+b[2]*j)*.16,lp(u[0],u[2],(i+1)/2),lp(u[1],u[3],(j+1)/2))}M.q(b0,b0+1,b0+2,b0+3)};
 f(X,Y,Z,1,hy,hz,hx,uv);f(X,Y,Z,-1,hy,hz,hx,uv);f(Z,X,Y,1,hx,hy,hz,uv);f(Z,X,Y,-1,hx,hy,hz,uv);f(Y,X,Z,1,hx,hz,hy,cap||uv);f(Y,X,Z,-1,hx,hz,hy,cap||uv)}
/* 高品的实心截面。每组三数是沿器轴的位置、下缘和上缘。
   同一截面的正反面共用轮廓，侧面单独打光，印底仍用整幅印文。 */
const cutBlock_=(()=>{
 const cuts={
  // 镇纸：琢玉八棱、下探双齿、鼓腹束腰、右侧崩口。
  fist:[
   [-8.6,-4,4, -4,-9,9, 2,-9,9, 8.6,-3.6,3.6],
   [-8.6,-11,7, -5,-11,6, -2,-6,5, 3,-6,6, 6,-12,7, 8.6,-8,5],
   [-8.6,-10,10, -6,-10,10, -4,-6,6, 0,-8,8, 4,-6,6, 6,-10,10, 8.6,-10,10],
   [-8.6,-3,10, -5,-7,7, -1,-6,8, 2,-10,4, 4,-4,4, 7,-8,10, 8.6,-4,3]
  ],
  // 大印：菱肩、重檐、须弥座、断角。沿印面法线走，字面在两端。
  seal:[
   [-17,-12,12, -14,-15,15, -9,-11,11, 0,-14,14, 9,-11,11, 14,-15,15, 17,-12,12],
   [-17,-16,16, -14,-16,16, -9,-11,11, 7,-11,11, 10,-18,18, 14,-13,13, 17,-16,16],
   [-17,-18,18, -14,-18,18, -13,-14,14, -10,-14,14, -6,-10,10, 5,-10,10, 11,-16,16, 14,-16,16, 17,-11,11],
   [-17,-15,13, -14,-14,14, -11,-10,15, -8,-12,11, 0,-13,12, 6,-17,10, 8,-9,15, 11,-12,12, 17,-5,16]
  ],
  button:[
   [10,-6,6, 14,-8,8, 17,-4,4, 21,-5,5, 24.22,-1,1],
   [10,-7,7, 17,-8,8, 20,-4,4, 22,-9,9, 24.22,-9,9],
   [9,-4,4, 14,-7,7, 17,-7,7, 19,-4,4, 22,-4,4, 24.22,-1,1],
   [10,-7,6, 17,-6,5, 19,-8,1, 21,-3,2, 24.22,-5,-3]
  ],
  // 砚足裁入墨体，两面都保留四字所在的整块墨心。
  ink:[
   [11,-8,8, 14,-10.5,11, 18,-15,12, 24,-15,10.5, 29,-11,10.5, 34,-15,10.5, 40,-15,12, 44,-10.5,11, 47,-8,8],
   [11,-9,8, 14,-17,12, 20,-17,10.5, 23,-11,10.5, 35,-11,10.5, 38,-17,10.5, 44,-17,12, 47,-9,8],
   [11,-8,10, 14,-11,11, 18,-11,12, 23,-16,10.5, 35,-16,10.5, 40,-11,10.5, 44,-11,11, 47,-8,8],
   [11,-13,11, 15,-16,11, 18,-10.5,13, 27,-13,10.5, 30,-17,10.5, 33,-11,10.5, 40,-15,10.5, 42,-12,14, 44,-13,11, 47,-7,6]
  ],
  // 算盘：弧桥、飞檐、分层台阶、错断残梁。内缘始终留出七档算珠。
  lintel:[
   [7.7,10.5,12, 12,10.5,16, 18,10.5,17, 28,10.5,14, 48,10.5,14, 58,10.5,17, 64,10.5,16, 68.3,10.5,12],
   [7.7,14,22, 11,10.5,19, 21,10.5,14, 55,10.5,14, 65,10.5,19, 68.3,14,22],
   [7.7,10.5,20, 14,10.5,20, 15,10.5,17, 20,10.5,17, 22,10.5,14, 54,10.5,14, 56,10.5,17, 61,10.5,17, 62,10.5,20, 68.3,10.5,20],
   [7.7,10.5,13, 19,10.5,19, 22,10.5,12, 31,10.5,15, 52,10.5,14, 56,10.5,18, 60,10.5,12, 68.3,10.5,14]
  ],
  feet:[
   [7.7,-13,-10.5, 15,-14,-10.5, 28,-18,-10.5, 48,-18,-10.5, 61,-14,-10.5, 68.3,-13,-10.5],
   [7.7,-19,-10.5, 15,-19,-10.5, 19,-14,-10.5, 57,-14,-10.5, 61,-19,-10.5, 68.3,-19,-10.5],
   [7.7,-13,-10.5, 16,-19,-10.5, 19,-19,-10.5, 23,-14,-10.5, 53,-14,-10.5, 57,-19,-10.5, 60,-19,-10.5, 68.3,-13,-10.5],
   [7.7,-18,-10.5, 17,-15,-10.5, 29,-14,-10.5, 32,-11.8,-10.5, 36,-15,-10.5, 52,-16,-10.5, 56,-12,-10.5, 62,-18,-10.5, 68.3,-12,-10.5]
  ]
 };
 return (F,name,o,X,Y,Z,depth,uv,edge,stamp)=>{
   const M=GL.M,p=cuts[name][F.pin-2],end=p.length-3,S=F.sc;
   const v=(x,y,z,a,b,c,u,s,t)=>M.v(
    o[0]+S*(x*X[0]+y*Y[0]+z*Z[0]),o[1]+S*(x*X[1]+y*Y[1]+z*Z[1]),o[2]+S*(x*X[2]+y*Y[2]+z*Z[2]),
    a*X[0]+b*Y[0]+c*Z[0],a*X[1]+b*Y[1]+c*Z[1],a*X[2]+b*Y[2]+c*Z[2],
    lp(u[0],u[2],s),lp(u[1],u[3],t));
   // 大印四面跨度大，补上中线，掠过脸时也能在中央单独退让。
   const n=stamp?2:1,stride=4*(n+1);
   for(let i=0;i<=end;i+=3){
     const k=M.n,x=p[i],a=max(0,i-3),b=min(end,i+3),s=(x-p[0])/(p[end]-p[0]);
     for(let j=0;j<2;j++)for(let t=0;t<=n;t++)
       v(x,lp(p[i+1],p[i+2],t/n),(2*j-1)*depth,(s-.5)*.36,(t/n-.5)*.32,2*j-1,uv,stamp?t/n:s,stamp?s:t/n);
     for(let j=1;j<=2;j++){
       const side=2*j-3,slope=side*(p[a+j]-p[b+j])/(p[b]-p[a]);
       for(let t=0;t<=n;t++)v(x,p[i+j],(2*t/n-1)*depth,slope,side,(t/n-.5)*.32,edge,s,t/n);
     }
     if(i)for(let j=k;j<k+stride;j+=n+1)for(let t=j;t<j+n;t++)M.q(t-stride,t-stride+1,t+1,t);
   }
   for(let j=0;j<2;j++){
     const i=j*end,steps=stamp?4:1;
     for(let a=0;a<=steps;a++)for(let b=0;b<=steps;b++){
       const s=a/steps,t=b/steps,k=M.n;
       v(p[i],lp(p[i+1],p[i+2],s),(2*t-1)*depth,2*j-1,(s-.5)*.32,(t-.5)*.32,stamp||edge,s,t);
       if(a&&b)M.q(k-steps-2,k-steps-1,k,k-1);
     }
   }
 };
})();
const band_=(o,D,k0,k1,r,uv,S,id,K=8)=>{GL.M.id=id;[[k0-.6,r*.8],[k0,r],[k1,r],[k1+.6,r*.8]].forEach(([k,q],i)=>{for(let c=0;c<3;c++)LC[i*3+c]=o[c]+D[c]*k*S;RA[i]=RB[i]=q*S});frames(4,0,-1,.2);loft(4,K,uv)};
Object.assign(PENS,{
 quan:{mk:'quan',a:0,b:0,r:1,L:15,w:1,fl:0},
 yin:{mk:'yin',a:-36,b:48,r:2.7,L:26,w:1,fl:0},
 shan:{mk:'shan',a:-8,b:0,r:1,L:56,w:1,fl:0},
 bian:{mk:'bian',a:-12,b:14,r:2.2,L:26,w:.6,fl:0},
 juan:{mk:'juan',a:-10,b:12,r:1.4,L:13,w:.46,fl:.8}});
/* a brush, any size, anywhere: used for the one slung on his back and the small one that writes in the air */
function brush_(F,o,D,T_,P,S,id){const M=GL.M,U=UVS,W=D,q=PIN[F.pin||0];M.sp=.35;M.id=id;for(let i=0;i<4;i++){const k=lp(P.a,P.b,i/3);for(let c=0;c<3;c++)LC[i*3+c]=o[c]+W[c]*k*S;RA[i]=RB[i]=P.r*S}frames(4,0,-1,.2);loft(4,7,U[q.sh||P.sh]);M.sp=.8;band_(o,W,P.b-2,P.b+4,P.r*1.6,U[q.n||q.wr?q.cu:'gold'],S,id+1);
 if(F.pin)WEN.trim(F,F.pen,o,W,null,0,P===MINI?-P.b:P.b);M.id=id+2;M.sp=.3;const n=7,rs=[.7,1.05,1,.84,.58,.28,.03];for(let i=0;i<n;i++){const k=i/(n-1),l=P.b+4+P.L*k,bd=k*k*(P.fl||1);for(let c=0;c<3;c++)LC[i*3+c]=o[c]+(W[c]*l+(T_[c]-W[c])*P.L*bd*1.5)*S;RA[i]=5.9*P.w*rs[i]*S;RB[i]=RA[i]*.86}frames(n,0,-1,.2);loft(n,8,U[P.tip])}
const SLUNG={sh:'sLang',tip:'ink',a:-46,b:34,r:2.3,L:28,w:.86,fl:.5},MINI={sh:'sLang',tip:'red',a:-9,b:13,r:1.35,L:12,w:.44,fl:.9};
const slung_=(F,id=46)=>{if(F.bare)return;const C=F.C,S=F.sc,f=F.f,o=mad3(F.J.chest,C.F,-8.5*S,C.U,-4*S),D=nrm(mad3([0,0,0],C.U,-.80,C.R,.55,C.F,-.12));brush_(F,o,D,D,SLUNG,S,id)};
const ARMS_={
 /* paperweights of bronze and jade, strapped over the fists */
 quan(F){const M=GL.M,J=F.J,S=F.sc,U=UVS,q=PIN[F.pin||0];slung_(F);for(const[e,h,id]of[[J.elL,gouOff(F),40],[J.elR,J.haR,43]]){const D=id===40&&F.gk>.3?nrm(mad3([0,0,0],F.H.U,-1,F.H.R,-.25)):nrm([h[0]-e[0],h[1]-e[1],h[2]-e[2]]),up=Math.abs(D[1])>.86?[F.f*-1,0,0]:[0,-1,0],Z=nrm(crs(D,up)),Y=crs(Z,D),o=mad3(h,D,3.6*S);M.sp=.95;M.gw=F.glow+(F.gl||0)+(q.gw||0);M.id=id;
   const g=F.pin||0,start=M.n;
   if(g<2)box_(o,D,Y,Z,8.6*S,5.9*S,5.5*S,U[q.m]);
   else cutBlock_(F,'fist',o,D,Y,Z,5.5,U[q.m],U[q.rm]);
   M.id=id+1;M.sp=q.n?1.2:.4;tone_(q.rt);
   box_(mad3(o,D,-4.4*S),D,Y,Z,1.5*S,6.5*S,6.1*S,U[q.rm]);
   if(g<2)box_(mad3(o,D,6.2*S),D,Y,Z,1.3*S,6.4*S,6*S,U[q.rm]);
   else WEN.clearFace(F,start);
   WEN.trim(F,'quan',o,D,Y,id===40);M.gw=F.glow;M.id=id+2;tone_(q.s?q.s.rb?[.9,.86,.74]:q.s.c:[.44,.36,.30]);M.sp=.3;band_(h,D,-9,-5.4,4.6,U.sui,S,id+2);tone_();if(q.s)sui_(F,mad3(h,D,-7*S,Y,-4.6*S),id+4,q)}},
 /* the great seal: carved stone on a pole, its red face struck into whatever it meets */
 yin(F,rod){const M=GL.M,J=F.J,S=F.sc,W=F.wd,N=F.wn,Z=nrm(crs(W,N)),U=UVS,q=PIN[F.pin||0],mt=q.m;M.sp=.4;tone_(q.t);rod(J.haR,W,-36,50,2.7,q.sh||'sDou',40);tone_();
  if(q.n){const rings=M.n;for(const k of[-34,-6])rim_(J.haR,W,k,k+3,3.7,S,q,41);WEN.clearFace(F,rings)}
  rim_(J.haR,W,30,33,3.7,S,q,41);const o=mad3(J.haR,W,62*S);M.id=42;M.sp=.8;M.gw=F.glow+(F.gl||0)+(q.gw||0);const g=F.pin||0,start=M.n;
  if(g<2)box_(o,W,N,Z,12.6*S,17*S,12.8*S,U[mt],U.sealF);
  else cutBlock_(F,'seal',o,N,W,Z,12.8,U[mt],U[q.rm],U.sealF);
  M.gw=F.glow;M.id=43;M.sp=q.n?1:.4;tone_(q.rt);
  const foot=g===4?18.5:g===3?16.5:g===2?15.5:13.5;
  box_(mad3(o,N,13.4*S),W,N,Z,(g===5?10:foot)*S,1.5*S,13.7*S,U[q.rm]);
  box_(mad3(o,N,-13.4*S),W,N,Z,foot*S,1.5*S,13.7*S,U[q.rm]);
  if(g>=2)WEN.clearFace(F,start);
  tone_();sui_(F,mad3(J.haR,W,-37.5*S),46,q);
  WEN.trim(F,'yin',J.haR,W,N);
  // The peg, stepped bronze pad and carved button all stop at the original height.
  M.id=44;M.sp=.7;
  if(!F.pin)box_(mad3(o,W,18*S),W,N,Z,6.2*S,3.4*S,3.4*S,U[mt]);
  else if(F.pin===1){box_(mad3(o,W,15*S),W,N,Z,3*S,10*S,9*S,U[mt]);box_(mad3(o,W,21*S),W,N,Z,3.2*S,6*S,6*S,U.gold)}
  else{const peg=M.n;cutBlock_(F,'button',o,W,N,Z,5.8,U[mt],U[q.rm]);WEN.clearFace(F,peg)}},
 /* folding fan: ribs swing out from the pivot, the leaf pleats between them */
 shan(F){const M=GL.M,J=F.J,S=F.sc,W=F.wd,U=UVS,Q_=PIN[F.pin||0],fo=F.fo,o=mad3(J.haR,W,3*S);let N=F.wn;{const m=Math.hypot(W[0],W[1]);if(m>.2){let q=[-W[1]/m,W[0]/m,0];if(q[0]*N[0]+q[1]*N[1]<0)q=q.map(v=>-v);N=nrm(mad3([0,0,0],N,.32,q,.68))}const d=N[0]*W[0]+N[1]*W[1]+N[2]*W[2];N=nrm(mad3(N,W,-d))}let Z=nrm(crs(W,N));if(Z[2]<0)Z=Z.map(v=>-v);const th=(.05+fo*2.42),n=13,dir=k=>{const a=(k-.5)*th;return mad3([0,0,0],W,cos(a),N,sin(a))};
  const leaf=F.pin?U[Q_.m]:U.fan;M.id=40;M.sp=Q_.n>2?.8:.35;M.gw=F.glow+(F.gl||0)*.6+(Q_.fg||0);tone_(Q_.fan);const b=M.n;for(let i=0;i<n;i++){const k=i/(n-1),d=dir(k),t=mad3([0,0,0],W,-sin((k-.5)*th),N,cos((k-.5)*th)),z=(i%2?1:-1)*(1.6*fo+.2);for(const r of[17,36,55]){const p=mad3(o,d,(r-(r===55?F.pin===4?fo*(i===0||i===n-1?4:12):fo*WEN.notch(F.pin,i):0))*S,Z,z*S);M.v(p[0],p[1],p[2],Z[0]+t[0]*(i%2?.42:-.42),Z[1]+t[1]*(i%2?.42:-.42),Z[2]+t[2]*(i%2?.42:-.42),lp(leaf[0],leaf[2],k),lp(leaf[3],leaf[1],(r-17)/38))}}for(let i=0;i<n-1;i++)for(let j=0;j<2;j++)M.q(b+i*3+j,b+i*3+j+1,b+i*3+j+4,b+i*3+j+3);M.gw=F.glow;tone_();
  M.sp=.8;for(let i=0;i<n;i+=i===0||i===n-2?(i===0?2:1):2){const e=i===0||i===n-1,d=dir(i/(n-1)),z=(i%2?1:-1)*(1.6*fo+.2)+(e?(i?1.2:-1.2):0);M.id=e?41:42;pt(0,mad3(o,d,-7*S,Z,z*S));pt(1,mad3(o,d,(e?56:20)*S,Z,z*S));RA[0]=RB[0]=(e?1.7:1)*S;RA[1]=RB[1]=(e?1.2:.7)*S;frames(2,0,-1,.2);loft(2,5,e?U[Q_.sh||'sDark']:U.sLang)}M.id=43;tone_(Q_.ct);ball(o,W,N,Z,2.4*S,U[Q_.cu],7);tone_();WEN.trim(F,'shan',J.haR,W,N);sui_(F,mad3(o,W,-7*S),44,Q_)},
 /* a lash of soft hair on a short bamboo grip */
 bian(F,rod){const M=GL.M,J=F.J,S=F.sc,W=F.wd,U=UVS,Q=F.wpts,q=PIN[F.pin||0];slung_(F);M.sp=.4;tone_(q.t);rod(J.haR,W,-13,14,2.5,q.sh||'sLang',40);tone_();rim_(J.haR,W,11,15,3.5,S,q,41);rim_(J.haR,W,-14,-12,3.2,S,q,41);sui_(F,mad3(J.haR,W,-15.5*S),44,q);WEN.trim(F,'bian',J.haR,W);if(!Q)return;M.id=42;M.sp=q.n>1?.9:.45;M.gw=F.glow+(q.lg||0);tone_(q.lt);const n=Q.length;for(let i=0;i<n;i++){const k=i/(n-1);pt(i,Q[i]);RA[i]=RB[i]=(k<.86?lp(2.5,1.15,k/.86):lp(3.1,.15,(k-.86)/.14))*S}frames(n,0,0,1);loft(n,7,U[q.lh]);tone_();M.gw=F.glow},
 /* the unwritten book in one hand, a small red brush in the other */
 juan(F){const M=GL.M,J=F.J,S=F.sc,U=UVS,C=F.C,Q_=PIN[F.pin||0],page=F.pin?U[Q_.m]:U.page;brush_(F,J.haR,F.wd,F.tl,MINI,S,40);slung_(F);const o=mad3(gouOff(F),[0,-1,0],9*(1-(F.gk||0))*S),X=nrm([F.f,.10,.42]),Y=nrm([F.f*-.16,-1,.10]),Z=nrm(crs(X,Y)),n=9,op=(.55+.45*F.fo)*(1-.78*ss(0,.6,F.gk||0)),b=M.n;M.id=44;M.sp=.25;M.gw=F.glow+.10+(F.fo||0)*.16;const wv=sin(F.t*3)*1.2;for(let i=0;i<n;i++){const k=i/(n-1)*2-1,w=18*op,z=(k*k*7-3+wv*(1-k*k))*(Z[2]<0?-1:1);for(const j of[1,0,-1]){const p=mad3(o,X,k*w*S,Y,j*13*S,Z,z*S),s=Z[2]<0?-1:1;M.v(p[0],p[1],p[2],Z[0]*s-X[0]*k*.7,Z[1]*s-X[1]*k*.7,Z[2]*s-X[2]*k*.7,lp(page[0],page[2],(k+1)/2),lp(page[1],page[3],(1-j)/2))}}for(let i=0;i<n-1;i++)for(let j=0;j<2;j++)M.q(b+i*3+j,b+i*3+j+1,b+i*3+j+4,b+i*3+j+3);M.gw=F.glow;M.sp=.6;for(const k of[-1,1]){const p=mad3(o,X,k*18.6*op*S,Z,4*(Z[2]<0?-1:1)*S);M.id=45;pt(0,mad3(p,Y,17*S));pt(1,mad3(p,Y,-17*S));RA[0]=RB[0]=RA[1]=RB[1]=2.3*S;frames(2,0,0,1);tone_(Q_.t);loft(2,7,U[Q_.sh||'sDou']);tone_(Q_.ct);for(const j of[1,-1])ball(mad3(p,Y,j*17*S),X,Z,Y,3*S,U[Q_.cu],7);tone_();if(k>0)sui_(F,mad3(p,Y,-18*S),47,Q_)}WEN.trim(F,'juan',o,X,Y)},
 /* ---- what the others carry ---- */
 maul(F,rod){const M=GL.M,J=F.J,S=F.sc,W=F.wd,N=F.wn,Z=nrm(crs(W,N)),U=UVS;M.sp=.4;rod(J.haR,W,-40,48,2.8,'sDark',40);const o=mad3(J.haR,W,58*S);M.id=42;M.sp=.7;M.gw=F.glow+(F.gl||0);M.r=.46;M.g=.44;M.b=.52;box_(o,W,N,Z,12*S,19*S,12*S,U.steel);M.gw=F.glow;M.id=43;M.r=.66;M.g=.18;M.b=.14;for(const s of[-1,1])box_(mad3(o,N,s*15*S),W,N,Z,13*S,2.2*S,13*S,U.flat);M.r=M.g=M.b=1;M.id=44;M.sp=.9;for(const s of[-1,1]){pt(0,mad3(o,N,s*18*S));pt(1,mad3(o,N,s*27*S));RA[0]=RB[0]=5*S;RA[1]=RB[1]=.3;frames(2,W[0],W[1],W[2]);loft(2,6,U.steel)}},
 staff(F,rod){const M=GL.M,J=F.J,S=F.sc,W=F.wd,N=F.wn,U=UVS;M.sp=.4;rod(J.haR,W,-48,52,2,'sDark',40);M.id=41;M.sp=.9;for(let i=0;i<9;i++){const a=i/8*5.2-.9;for(let c=0;c<3;c++)LC[i*3+c]=J.haR[c]+(W[c]*(64+11*sin(a))+N[c]*11*cos(a))*S;RA[i]=RB[i]=lp(2.4,1.2,i/8)*S}frames(9,0,0,1);loft(9,6,U.gold);const e=mad3(J.haR,W,64*S);M.id=42;M.r=.80;M.g=.52;M.b=1;M.gw=.75+(F.gl||0);ball(e,W,N,nrm(crs(W,N)),(4.4+(F.gl||0)*2.4)*S,U.flat,8);M.gw=F.glow;M.r=.94;M.g=.80;M.b=.36;M.id=43;for(let i=0;i<3;i++){const p=mad3(J.haR,W,(46-i*4)*S,N,(i-1)*4*S),q=sin(F.t*4+i)*3;const b=M.n;for(const[x,y]of[[-3,0],[3,0],[3,16],[-3,16]])M.v(p[0]+x*S-F.wx*.012*(y>0),p[1]+y*S,p[2]+(y?q:0),q*.1,-.2,1,U.flat[0],U.flat[1]);M.q(b,b+1,b+2,b+3)}M.r=M.g=M.b=1},
 twin(F,rod){const M=GL.M,J=F.J,S=F.sc,U=UVS;for(const[h,D,id]of[[J.haR,F.wd,40],[J.haL,F.ld,44]]){M.sp=.4;rod(h,D,-9,5,1.7,'sDark',id);band_(h,D,5,7,4.2,U.gold,S,id+1);M.id=id+2;M.sp=1.5;M.gw=F.glow+(F.gl||0);blade_(h,D,S,[[7,2.6],[16,3.2],[28,2.8],[38,.2]],U.steel,1,5);M.gw=F.glow}}};
/* ---- the lash: every point along it goes where the hand was pointing a little earlier, so the crack travels to the end ---- */
const WLEN=214;
function whip_(F,dt){const W=F.wd,H_=F.wh||(F.wh=[]),t=F.t,S=F.sc,n=19;H_.unshift([t,W[0],W[1],W[2]]);if(H_.length>60)H_.length=60;const p=H_[Math.min(H_.length-1,3)],sp=Math.hypot(W[0]-p[1],W[1]-p[2],W[2]-p[3])/Math.max(.004,t-p[0]);F.wsl_=lp(F.wsl_??1,1-cl((sp-2)/9),min(1,dt*(sp>6?30:5)));F.wex=lp(F.wex??.6,F.fopen?1:.56,min(1,dt*(F.fopen?26:7)));const Q=F.wpts||(F.wpts=Array.from({length:n},()=>[0,0,0])),sg=WLEN*F.wex/(n-1)*S,g0=F.y-1.6,ox=F.wdx||0;for(let c=0;c<3;c++)Q[0][c]=F.J.haR[c]+W[c]*14*S;let k=0,fl=0;for(let i=1;i<n;i++){const s=i/(n-1),tt=t-s*.105;while(k<H_.length-2&&H_[k+1][0]>tt)k++;const a=H_[k],b=H_[Math.min(H_.length-1,k+1)],u=cl((a[0]-tt)/((a[0]-b[0])||1));let x=lp(a[1],b[1],u),y=lp(a[2],b[2],u),z=lp(a[3],b[3],u);y+=F.wsl_*(s*2.6+.25);if(fl){y=0;z*=.6;x=x||-F.f}const m=Math.hypot(x,y,z)||1,q=Q[i-1];Q[i][0]=q[0]+x/m*sg;Q[i][1]=q[1]+y/m*sg;Q[i][2]=q[2]+z/m*sg;if(F.ong!==0&&Q[i][1]+Q[i][2]*.24>g0){Q[i][1]=g0-Q[i][2]*.24;fl=1}}}
/* ---- how each is carried: standing, running, in the air. only what differs from the brush ---- */
const ARMK=['aa','ar','wr','wt','ax','ay','az','g','gw','lx','ly','lz','la','lt'];
/* wide and low, side on: the feet well apart, the weight on the back leg */
const WIDE={x:-5,y:36.5,hY:46,hP:1,hR:0,cY:52,cP:5,cR:0,nY:32,nP:-3,px:-20,py:0,pz:8,pp:0,qx:20,qy:0,qz:-6,qp:0};
/* the trunk of the run, before the arms are put on it */
const LEAN={x:-3,y:34.5,hY:20,hP:30,hR:0,cY:36,cP:50,cR:0,nY:34,nP:3,nR:0};
/* just the arms of such a pose */
const grip_=o=>{const p=hold(GUARD,o),r={};for(const k of ARMK)if(!/^l/.test(k))r[k]=p[PX[k]];return r};
const STN={
 /* the long four are held the way a master holds a spear.
    zhongping, the level spear: bow stance, back hand at the hip, front hand down the shaft, the tip on their heart. running he trails it */
 lang:{br:1,drag:2.3,idle:hold(GUARD,{...WIDE,x:-3,y:34,hY:52,cY:62,cP:4,nY:30,px:-23,pp:8,qx:23,rh:[-13,-13,11],rd:[.985,.13,-.06],gw:1,g:27}),run:hold(GUARD,{...LEAN,rh:[-21,-8,11],rd:[-.93,-.34,.12],lh:[17,-9,2]}),air:grip_({rh:[-10,-9,11],rd:[.90,-.42,.08]})},
 /* too heavy to lift for nothing: the head rests on the ground behind him, he is coiled in front of it */
 dou:{br:1,low:1,drag:4.4,idle:hold(GUARD,{...WIDE,x:-3,y:34.5,cP:15,hP:6,px:-22,qx:22,rh:[-15,-12,11],rd:[-.88,-.40,.25],lh:[17,-9,-2]}),run:hold(GUARD,{...LEAN,cP:54,rh:[-19,-8,12],rd:[-.92,-.38,.1],lh:[4,-17,9]})},
 /* beigun: slung up behind the back in one hand, the open palm toward them */
 fei:{br:1,idle:hold(GUARD,{...WIDE,y:37.5,px:-19,qx:20,rh:[-17,-17,8],rd:[-.55,.82,-.16],lh:[22,1,0]}),run:hold(GUARD,{...LEAN,cP:44,rh:[-22,-4,10],rd:[-.98,.18,.05],lh:[-17,-3,-12]})},
 /* dishui, the dripping spear: back hand above the head, the tip hanging down at them */
 zhu:{br:1,idle:hold(GUARD,{...WIDE,x:-6,y:35,hY:50,cY:60,cP:2,px:-22,qx:21,rh:[-17,19,9],rd:[.88,-.47,-.02],gw:1,g:29}),run:hold(GUARD,{...LEAN,rh:[-3,6,13],rd:[-.99,.12,0],lh:[15,-6,2]}),air:grip_({rh:[-13,15,10],rd:[.86,-.5,0]})},
 /* one low in front, one drawn up behind the head */
 pan:{br:1,idle:hold(GUARD,{...WIDE,y:35.5,cP:10,rh:[8,-13,12],rd:[.90,-.42,.1],lh:[-7,17,-10],ld:[.40,.90,-.1]}),run:hold(GUARD,{...LEAN,rh:[-21,-3,12],rd:[-.95,.05,.3],lh:[-19,2,-14],ld:[-.93,.30,-.2]})},
 quan:{idle:hold(GUARD,{...WIDE,y:35,cP:12,nP:-4,rh:[-3,-13,13],rd:[.96,.2,.1],lh:[22,-1,-3],la:4,lt:0}),run:hold(GUARD,{...LEAN,rh:[4,-14,12],rd:[.8,.6,0],lh:[17,-5,-2],la:30,lt:0}),air:{aa:-20,ar:16,wr:44,ax:2,az:9,lx:15,ly:9,lz:-9,wt:0}},
 yin:{idle:hold(GUARD,{...WIDE,x:-3,y:36,cP:8,rh:[3,-2,13],rd:[-.86,.50,-.1],lh:[13,-12,2]}),run:hold(GUARD,{...LEAN,y:35.5,cP:46,rh:[-14,-2,13],rd:[-.97,-.22,.05],lh:[2,-15,9]}),air:{aa:-20,ar:16,wr:150,wt:-20,lx:14,ly:6,lz:-11}},
 shan:{idle:hold(GUARD,{...WIDE,x:-5,y:41.5,cP:-3,hP:-2,nP:-6,px:-11,qx:14,qp:22,rh:[19,-3,8],rd:[.30,.95,.05],lh:[-10,-17,-9]}),run:hold(GUARD,{...LEAN,cP:44,rh:[-21,-5,11],rd:[-.86,.50,.1],lh:[-16,-6,-12]}),air:{aa:-150,ar:21,wr:-14,wt:-30,ay:3,lx:13,ly:12,lz:-12}},
 bian:{idle:hold(GUARD,{...WIDE,y:36,cP:3,rh:[-15,12,10],rd:[-.80,.58,.1],lh:[21,-1,-1]}),run:hold(GUARD,{...LEAN,rh:[-22,-2,11],rd:[-.98,.1,.15],lh:[16,-9,2]}),air:{aa:-130,ar:20,wr:-30,wt:-20,lx:12,ly:9,lz:-11}},
 juan:{idle:hold(GUARD,{...WIDE,x:-3,y:40.5,cP:0,hP:0,nP:2,px:-13,qx:14,rh:[5,11,13],rd:[.62,.78,.1],lh:[18,-6,-2]}),run:hold(GUARD,{...LEAN,y:36.5,cP:30,hP:20,rh:[-16,-13,8],rd:[-.9,-.2,.1],lh:[17,-3,-1]}),air:{aa:-60,ar:18,wr:50,lx:17,ly:4,lz:-7}}};
/* the same ten, facing the one who watches */
const BELT=[11,-23,7],SMALL=[9,-19,-9],FRONT={
 lang:facing(STN.lang.idle,{rh:[-17,-19,-3],rd:[.52,.84,-.30],lh:BELT}),
 dou:facing(STN.dou.idle,{rh:[-19,1,-5],rd:[1,.10,-.02],lh:[20,3,-4]}),
 fei:facing(STN.fei.idle,{rh:[-20,-9,9],rd:[-.05,1,.02],lh:SMALL}),
 zhu:facing(STN.zhu.idle,{rh:[-5,-12,11],rd:[-.40,.86,-.44],lh:[4,-10,14]}),
 pan:facing(STN.pan.idle,{rh:[9,-10,12],rd:[.55,.83,.05],lh:[-9,-10,14],ld:[-.55,.83,.05]}),
 quan:facing(STN.quan.idle,{y:42.5,rh:[-7,-9,15],rd:[1,.1,0],lh:[7,-9,15],la:176,lt:0}),
 yin:facing(STN.yin.idle,{rh:[-9,-9,11],rd:[-.55,.83,-.1],lh:[16,-23,3]}),
 shan:facing(STN.shan.idle,{rh:[-19,-13,9],rd:[-.95,.16,.26],lh:SMALL}),
 bian:facing(STN.bian.idle,{rh:[-19,-20,5],rd:[-.35,-.85,.4],lh:BELT}),
 juan:facing(STN.juan.idle,{rh:[-18,-20,6],rd:[-.4,-.8,.4],lh:[11,-19,12]})};
const setP=(T,o)=>{for(const k in o)T[PX[k]]=o[k]};
/* the edge that cuts, as segments in the world */
function weaponSegs(A,F=P.F){const J=F.J,s=[],pn=PENS[F.pen],l=pn.b+pn.L,S=F.sc,lh=()=>[J.haL,[J.haL[0]+F.ld[0]*l,J.haL[1]+F.ld[1]*l,J.haL[2]+F.ld[2]*l]];
 if(A.limb){const ext=(a,b,k)=>[a,[b[0]+(b[0]-a[0])*k,b[1]+(b[1]-a[1])*k,b[2]+(b[2]-a[2])*k]];for(const c of A.limb==='B'?['R','L']:[A.limb])s.push(c==='R'?ext(J.elR,J.haR,.8):c==='L'?ext(J.elL,J.haL,.8):c==='K'?ext(J.hiR,J.knR,.3):c==='FR'?ext(J.knR,J.baR,.18):ext(J.knL,J.baL,.18));return s}
 if(pn.mk==='bian'){const Q=F.wpts;if(Q)for(let i=0;i<18;i+=3)s.push([Q[i],Q[min(18,i+3)]]);return s}
 if(!A.left)s.push([J.haR,J.tip]);if(A.left||A.both)s.push(lh());return s}
