'use strict';
/* The chain of the ink-stone hammer: seven links and a heavy stone, held only at the hand. It hangs, drags and swings of itself.
   In a stroke the stone is hauled to the end of the arm (J.tip). Only the picture is reckoned here: J.tip, by which every blow is
   measured, is never touched, so nothing about what strikes depends on the chain. All of its state is in F.ych.
   The hero is judged by what he is doing; whoever borrows the hammer, by how fast the arm turns. */
const YLN=7,YLG=59/7;
function chain_(F,dt){
 const S=F.sc,J=F.J,W=F.wd,last=YLN+1,ox=J.haR[0]+W[0]*11*S,oy=J.haR[1]+W[1]*11*S,oz=J.haR[2]+W[2]*11*S;
 let c=F.ych;const gap=c?Math.hypot(c.Q[0][0]-ox,c.Q[0][1]-oy):1e9;
 if(gap>(dt>0?130:25)*S||dt>0&&(F.t-c.t>.12||F.t<c.t)){
  c=F.ych={Q:[],V:[],O:[],G:[],d:0,w:[W[0],W[1],W[2]],t:F.t};
  for(let i=0;i<=last;i++){const x=(11+(i>YLN?YLG*YLN+18:YLG*i))*S;c.Q.push([J.haR[0]+W[0]*x,J.haR[1]+W[1]*x,J.haR[2]+W[2]*x]);c.V.push([0,0,0]);c.O.push([0,0,0]);c.G.push(0)}
  // taken up while the world stands still: let it fall into place before it is first seen
  if(!(dt>0))for(let i=0;i<20;i++)chain_(F,1/60)
 }
 if(!(dt>0))return c.Q;
 const {Q,V,O,G,w}=c,turn=Math.hypot(W[0]-w[0],W[1]-w[1],W[2]-w[2])/dt;
 c.t=F.t;w[0]=W[0];w[1]=W[1];w[2]=W[2];
 const a_=P&&F===P.F?P.act:null,on=P&&F===P.F?+!!(!P.dead&&a_&&(a_.n==='EX'||a_.g==='CH'||a_.A&&a_.A.a!==undefined)):+(turn>4.5);
 let fold=F.A===MO.GD_yanchui?cl(F.P[PX.gw]):0;if(fold<.01)fold=0; // the last trace of a guard never quite fades by itself
 c.d=lp(c.d,on,min(1,dt*(on?42:9)));
 // the ground under every link and under the stone, on the storey he stands on. beyond an edge he keeps the stone up beside him
 const map=F.ong!==undefined&&L&&L.co,st=Q[last],lk=Q[YLN],k_=1/(18*S),wx=abs(st[0]-lk[0])*k_,wy=abs(st[1]-lk[1])*k_,
  lo_=(max(15*wy+11.5*wx,11.5*wy+14.6*wx)+(F.pin===4?9:2.2))*S,low=c.lo=lp(c.lo??lo_,lo_,min(1,dt*14)),air=F.ong===0;
 const ride=map&&!air&&P&&F===P.F&&P.on;
 const under=x=>{
  if(ride?.up)return x>=ride.x0-3&&x<=ride.x1+3?ride.y:null;
  if(!map||inRock(x,oy))return F.y;
  let g=colY(x,F.y-40);if(g!==null&&g<F.y-90)return F.y;
  for(const l of L.led)if(!l.off&&x>l.x0-3&&x<l.x1+3&&l.y>F.y-22&&(g===null||l.y<g))g=l.y;
  return g!==null&&g<F.y+34*S?g:air?g??1e9:null
 };
 for(let i=1;i<=last;i++){
  // the stone is broad: it lies on the higher of what is under its two sides. ground that comes up under it lifts it, never throws it
  const x=Q[i][0],b=i===last?10*S:0;let g=under(x)??F.y;
  if(b)g=min(g,under(x-b)??1e9,under(x+b)??1e9);
  g-=F.y;G[i]=abs(g-G[i])<4*S?lp(G[i],g,min(1,dt*9)):max(g,min(G[i],g+80*S)-700*S*dt)
 }
 const n=min(4,Math.ceil(dt/.009)),h=dt/n,all=(YLG*YLN+18)*S,damp=Math.exp(-h*2.2),u=1-Math.exp(-h*260*c.d*c.d),rest=!air&&!fold;
 // where it lies at rest: the way the hand points, drawn in until there is something under it
 let far=0;
 if(rest){
  const dy=F.y-15*S-oy,f=W[0]<0?-1:1;far=Math.sqrt(max(0,(.93*all)**2-dy*dy));
  while(far>14*S&&under(ox+f*(far+11*S))===null)far-=8*S;
  far*=f
 }
 for(let s=0;s<n;s++){
  for(let i=1;i<=last;i++){const q=Q[i],v=V[i],o=O[i];o[0]=q[0];o[1]=q[1];o[2]=q[2];v[1]+=2300*h;for(let e=0;e<3;e++){v[e]*=damp;q[e]+=v[e]*h}}
  for(let e=0;e<3;e++)st[e]=lp(st[e],J.haR[e]+W[e]*88*S,u);
  if(rest)st[0]=lp(st[0],ox+far,(1-Math.exp(-h*7))*(1-c.d));
  st[2]=lp(st[2],oz,1-Math.exp(-h*8));
  const q0=Q[0];q0[0]=ox;q0[1]=oy;q0[2]=oz;
  for(let k=0;k<12;k++){
   if(fold)for(let e=0;e<3;e++){lk[e]=lp(lk[e],J.haL[e],fold);st[e]=lp(st[e],J.haL[e]+W[e]*18*S,fold)}
   for(let m=0;m<last;m++){
    const i=k&1?last-1-m:m,a=Q[i],b=Q[i+1],l=(i===YLN?18:YLG)*S,x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],d=Math.hypot(x,y,z)||1,
     A=i?1:0,B=i===YLN?.12:1,e=(d-l)/d/(A+B);
    a[0]+=x*e*A;a[1]+=y*e*A;a[2]+=z*e*A;b[0]-=x*e*B;b[1]-=y*e*B;b[2]-=z*e*B
   }
   for(let i=1;i<=last;i++){const g=F.y+G[i]-(i===last?low:3*S)-Q[i][2]*.24;if(Q[i][1]>g)Q[i][1]=g}
  }
  // iron does not stretch: from the hand outwards every link has its own length
  for(let i=0;i<last;i++){const a=Q[i],b=Q[i+1],l=(i===YLN?18:YLG)*S,d=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])||1,r=l/d;for(let e=0;e<3;e++)b[e]=a[e]+(b[e]-a[e])*r}
  for(let i=1;i<=last;i++){
   const v=V[i],q=Q[i],o=O[i];for(let e=0;e<3;e++)v[e]=cl((q[e]-o[e])/h,-2600,2600);
   if(q[1]>F.y+G[i]-(i===last?low:3*S)-q[2]*.24-.5*S){v[0]*=Math.exp(-h*14);v[2]*=.8;if(v[1]>0)v[1]=0}
  }
 }
 return Q
}
/* Five weapons built on the solved hands. The same models turn on the rack.
   PIN supplies the fittings, metal and tassels. Vermilion lacquer only on narrow handles. */
{
 const pen=(mk,a,L,R,rad,pi,c)=>PENS[mk]={mk,a,b:0,r:1,L,w:1,fl:0,R,rad,pi,c};
 pen('cai',-11,36,87,17,1.32,13);
 pen('dou2',-14,34,95,20,1.05,10);
 pen('chi',-12,55,118,18,1.12,21);
 pen('gong',-46,46,108,20,1.15,0);
 pen('yanchui',-14,88,160,27,.78,41);
 const zero=[0,0,0],Zflat=[0,0,1],light=[1,.86,.50],cool=[.66,.92,1],steel=[.66,.70,.78],deep=[.17,.16,.21],night=[.36,.36,.44],
  mix=(D,N,x,y)=>mad3(zero,D,x,N,y),
  slot=(F,o,D,N,Z)=>{const S=F.sc;return(x,y=0,z=0)=>mad3(o,D,x*S,N,y*S,Z,z*S)};
 // the near face stays visible through a turn, also on the rack, where both hands share one point
 const axes=(F,D)=>{const a=F.f||1,N=[D[1]*a,-D[0]*a,0];return broad_(D,Math.hypot(N[0],N[1])<.12?[0,-a,0]:nrm(N),.8)};
 const hung=F=>{const u=ss(0,.60,F.gk||0);return u?nrm(mad3(zero,F.ld,1-u,F.H.U,-.90*u,F.H.F,.48*u)):F.ld};
 // armItem centres on the shaft. Offset broad, asymmetric heads on the rack, and clear the floor.
 function handOf(F,offset,low,high=low){
  const h=F.J.haR;if(!F.bare)return h;
  const s=F.sc,d=F.wd;
  if(abs(d[1])<.12)return[h[0],h[1]-(d[0]<0?low:high)*s,h[2]];
  return[h[0]-d[1]*offset*s,h[1]+d[0]*offset*s,h[2]]
 }
 // narrow lines and raised ridges. use the rig's scratch rings
 const thread=(a,b,w,S,tex='flat',w1=w)=>{pt(0,a);pt(1,b);RA[0]=RB[0]=w*S;RA[1]=RB[1]=w1*S;frames(2,0,0,1);loft(2,5,UVS[tex])};
 function trace(at,path,S,tex,K=6) {
  for(let i=0;i<path.length;i++){const p=path[i];pt(i,at(p[0],p[1],p[2]));RA[i]=S*p[3];RB[i]=S*(p[4]??p[3])}
  frames(path.length,0,0,1);loft(path.length,K,UVS[tex])
 }
 // Hollow eyes, wheel rims and chain links. Seamless torus with a diamond section.
 function ring(o,X,Y,Z,a,b,w,S,tex,K=10,e=0){ // e: how far the two ends are drawn apart, for an oval link
  const M=GL.M,U=UVS[tex],base=M.n,C=circ(K),D=circ(4);
  for(let i=0;i<=K;i++){
   const c=C[i][0],s=C[i][1],x=X[0]*c+Y[0]*s,y=X[1]*c+Y[1]*s,z=X[2]*c+Y[2]*s;
   const g=a*c+(abs(c)<.01?0:c>0?e:-e),px=o[0]+(X[0]*g+Y[0]*b*s)*S,py=o[1]+(X[1]*g+Y[1]*b*s)*S,pz=o[2]+(X[2]*g+Y[2]*b*s)*S;
   for(let j=0;j<=4;j++){
    const u=D[j][0],v=D[j][1],nx=x*u+Z[0]*v,ny=y*u+Z[1]*v,nz=z*u+Z[2]*v;
    M.v(px+w*nx*S,py+w*ny*S,pz+w*nz*S,nx,ny,nz,lp(U[0],U[2],j*.25),lp(U[1],U[3],i/K))
   }
   if(i)for(let j=0;j<4;j++){const k=base+(i-1)*5+j;M.q(k,k+1,k+6,k+5)}
  }
 }
 // shank and binding, one more strand for every step up in grade
 function grip(F,h,D,rod,a,b,id){
  const M=GL.M,q=PIN[F.pin||0],S=F.sc;
  M.sp=.44;M.gw=F.glow+(q.gw||0);tone_(q.t);rod(h,D,a,b,2.34,q.sh||'sDou',id);tone_();
  rim_(h,D,a,a+2.7,3.18,S,q,id+1);
  const start=M.n;
  // On the paired knives the two wing roots take the place of the inner rings.
  for(let i=0;i<(F.pen==='cai'?min(q.n,1):q.n);i++)rim_(h,D,a+4+i*2.3,a+5+i*2.3,2.85,S,q,id+1);
  if(q.n)WEN.clearFace(F,start);
  M.gw=F.glow
 }
 function stance(w,idle,run,air,front,guard){
  const I=hold(GUARD,{...WIDE,...idle}),A=hold(GUARD,air),p={};
  for(const k of ARMK)p[k]=A[PX[k]];
  STN[w]={idle:I,run:hold(GUARD,{...LEAN,...run}),air:p};FRONT[w]=facing(I,front);
  const k=MO.GD.k.map((r,i)=>i?{...r,p:hold(r.p,guard)}:r);k.free=1;
  MO['GD_'+w]={...MO.GD,id:'GD_'+w,k}
 }

 /* The paired birds. A wing on either knife, bright on the cutting plane, blue-black on the spine. */
 const wing=[[7,2.2,1.55],[13,3.8,1.65],[22,4.5,1.27],[28,3.7,.98],[36,-3,.08]],
  barb=[[7,3,0,1.7],[12,5.6,0,2],[18,6.5,0,1.25],[23,9,0,.12]],
  flute=[[9,1.1,1.62,.24],[15,1.9,1.72,.81],[24,1.7,1.33,.54],[31,-.44,.89,.08]];
 ARMS_.cai=(F,rod)=>{
  const M=GL.M,U=UVS,q=PIN[F.pin||0],S=F.sc,H=handOf(F,0,3),D=nrm(F.wd),[N]=axes(F,D);
  slung_(F);
  const knife=(h,W,id,flip)=>{
   const [A,Z]=axes(F,W),Y=flip?mix(A,Z,-1,0):A,at=slot(F,h,W,Y,Z),g=F.pin||0;
   grip(F,h,W,rod,-11,7,id);
   M.id=id+1;M.sp=.95;tone_(q.ct);box_(at(6),W,Y,Z,1.55*S,6.1*S,2.5*S,U[q.cu]);
   if(g<2)trace(at,barb,S,q.cu);
   tone_();
   M.id=id+2;M.sp=1;M.gw=F.glow+(q.fg||0);
   for(const side of [-1,1]){
    const b=M.n;
    for(let i=0;i<wing.length;i++){
     const [x,y,z]=wing[i],edge=lp(-3.7,-3,i/4),mid=lp(edge,y,.61);
     for(let j=0;j<3;j++){
      const a=at(x,j===0?edge:j===1?mid:y,j===1?z*side:0);
      const k=j===0?-.48:j===1?.04:.62;
      const mat=g>=2?U[q.m]:U.steel;
      tone_(j===2?night:j===1?(g===2?cool:steel):null);
      M.v(a[0],a[1],a[2],Z[0]*side+Y[0]*k,Z[1]*side+Y[1]*k,Z[2]*side+Y[2]*k,
       lp(mat[0],mat[2],g>=2?j*.5:j*.24+.46),lp(mat[1],mat[3],i/4))
     }
     if(i){const j=b+(i-1)*3;M.q(j,j+1,j+4,j+3);M.q(j+1,j+2,j+5,j+4)}
    }
   }
   M.sp=.35;M.gw=F.glow;tone_(q.n?q.ct:night);trace(at,flute,S,q.n?q.cu:'flat');
   if(g<2)for(let i=0;i<3;i++){
    const x=10+3*i;
    thread(at(x,1.6,1.68),at(x+2.7,-.92,1.55),.5,S,q.n?q.cu:'flat',.12)
   }
   tone_();
   WEN.trim(F,'cai',h,W,Y,flip);
   if(!flip)sui_(F,at(-12.8),52,q);
   else ring(at(-12),W,Y,Z,3.2,2.6,1.16,S,q.cu,8)
  };
  if(F.bare){
   // Leave room between the guards on the rack. The plain pair still crosses.
   const a=F.pin?.16:.53,y=F.pin?9:-7;
   knife(mad3(H,N,y*S),nrm(mix(D,N,1,a)),40,false);
   knife(mad3(H,N,-y*S,Zflat,-2*S),nrm(mix(D,N,1,-a)),43,true)
  }else{knife(H,D,40,false);knife(gouOff(F),hung(F),43,true)}
 };
 stance('cai',
  {x:-3,y:32.5,hP:12,cP:26,cY:32,px:-24,pp:26,qx:24,rh:[-18,-14,11],rd:[-.99,-.08,.11],lh:[23,3,-5],ld:[.90,.38,.05]},
  {cP:60,hP:35,y:32,rh:[-18,-12,9],rd:[-.98,-.10,.17],lh:[-13,7,-10],ld:[-.91,.35,-.09]},
  {rh:[-9,16,14],rd:[-.74,.58,.18],lh:[21,-7,-3],ld:[.8,-.62,.14]},
  {rh:[-21,-9,9],rd:[-.46,-.88,.14],lh:[21,-9,7],ld:[.52,-.86,.12]},
  {cP:18,rh:[10,-13,11],rd:[.68,.73,.08],lh:[30,-10,3],ld:[-.49,.87,.09]});

 /* Kun. Its belly holds the ink, its gill is a crank, the thread trails from its open mouth. */
 const keel=[[-15,2,0,1.5],[-7,-1,0,3.5],[2,-2,0,3.4],[13,-2,0,4.2],[25,0,0,3.3],[34,2.7,0,.57]],
  snout=[[6,1,0,3.8],[13,4,0,6.8,5.8],[22,4.5,0,6,5],[29,6.5,0,3.3],[34,6.8,0,.72]],
  fin=[[5,6,-1,2],[9,10,-1,3.3],[8,14.2,-1,2],[3,18.5,-1,.14]];
 ARMS_.dou2=(F,rod)=>{
  const M=GL.M,q=PIN[F.pin||0],S=F.sc,h=handOf(F,6,8,-3),W=nrm(F.wd),[N,Z]=axes(F,W),at=slot(F,h,W,N,Z);
  slung_(F);M.id=40;M.sp=.46;M.gw=F.glow+(q.gw||0);
  trace(at,keel,S,q.m,8);trace(at,snout,S,q.m,9);
  M.id=41;tone_(q.ct);trace(at,fin,S,q.cu);
  const collar=M.n;
  for(let j=0;j<=q.n;j++)rim_(at(0,3.4),W,8+j*2.6,9+j*2.6,6.7,S,q,41);
  if(q.n)WEN.clearFace(F,collar);
  // a bright pupil under a brow
  M.sp=.8;tone_(q.ct);ball(at(22,5,5.2),W,N,Z,3.2*S,UVS[q.cu],8,.45);tone_();
  M.gw=F.glow;ball(at(22.3,5.3,6.5),W,N,Z,1.75*S,UVS.ink,7,.6);thread(at(18,9,3),at(28,7.9,3),1.22,S,q.cu,.38);
  thread(at(17,1,5.7),at(27,3,4.2),.5,S,'ink',.91);thread(at(27,3,4.2),at(34,4,0),.91,S,'ink',.14);
  // yarn, cut brass rim and winding peg. The wound thread is the dark annulus.
  M.id=42;M.sp=.38;band_(at(-8,7),Z,-4.8,4.2,10.8,UVS[q.m],S,42,12);
  M.id=43;tone_(deep);ball(at(-8,7,4),W,N,Z,9.2*S,UVS.flat,12,.3);tone_();
  M.sp=.96;tone_(q.ct);ring(at(-8,7,5),W,N,Z,9.3,9.3,1.67,S,q.cu,14);
  const u=(F.t||0)*(F.dLine?13:1.1);
  for(let i=0;i<3;i++){
   const a=u+i*TAU/3,x=cos(a),y=sin(a);
   thread(at(-8,7,6.7),at(-8+9*x,7+9*y,6.7),1.6,S,q.cu,.86);
   if(!i)ball(at(-8+6.8*x,7+6.8*y,7.7),W,N,Z,2*S,UVS[q.cu],6,1.3)
  }
  tone_();M.id=44;ball(at(-8,7,7.5),W,N,Z,3.3*S,UVS.steel,7,.65);
  if(!F.dLine||F.bare){
   const end=F.bare?at(42,4,1):gouOff(F),D=F.bare?W:hung(F),a=at(32,4),b=mad3(end,D,-5*S),m=Math.hypot(a[0]-b[0],a[1]-b[1]);
   M.id=45;M.sp=.22;
   for(let i=0;i<7;i++){
    const k=i/6;pl(i,a,b,k);LC[3*i+1]+=k*(1-k)*min(m*.9,F.bare?4:32);
    RA[i]=RB[i]=(.62+.21*sin(k*PI))*S
   }
   frames(7,0,0,1);loft(7,5,UVS.ink);
   thread(b,mad3(end,D,11*S),1.7,S,'steel',.28);rim_(end,D,-6,-3,3,S,q,45);rim_(end,D,3,5,2.7,S,q,45);
   if(F.pin===3||F.pin===4)WEN.trim(F,'dou2',end,D,null,1)
  }else if(F.dLine.ox!==undefined){
   const a=at(32,4),s=F.dLine,d=Math.hypot(a[0]-s.ox,a[1]-s.oy);
   if(d<85){M.id=45;thread(a,[s.ox,s.oy,0],.9*ss(85,62,d),S,'ink')}
  }
  WEN.trim(F,'dou2',h,W,N);
  sui_(F,at(-15,-1),52,q)
 };
 stance('dou2',
  {x:-6,y:36,hP:9,cP:15,cY:54,px:-20,qx:22,rh:[-11,-17,14],rd:[1,.1,.06],lh:[30,7,-2],ld:[.66,.75,.08]},
  {cP:40,rh:[-11,-15,13],rd:[.99,.18,-.1],lh:[24,-2,1],ld:[.91,.32,.09]},
  {rh:[-10,-11,13],rd:[.92,-.34,.05],lh:[23,8,-4],ld:[.67,.74,.08]},
  {rh:[-19,-13,13],rd:[.98,.18,.11],lh:[24,7,9],ld:[.8,.57,.12]},
  {cP:15,rh:[16,-20,14],rd:[.19,.98,.06],lh:[25,6,1],ld:[-.22,.96,.06]});

 /* Chasing the sun. Three sundials and fifteen notches. Strike when the sun lights up. */
 ARMS_.chi=(F,rod)=>{
  const M=GL.M,q=PIN[F.pin||0],S=F.sc,h=F.J.haR,W=nrm(F.wd),[N,Z]=axes(F,W),at=slot(F,h,W,N,Z),
   beat=F.cBeat||0,num=F.cNum||0,U=UVS;
  slung_(F);grip(F,h,W,rod,-12,8,40);
  M.id=42;M.sp=.49;M.gw=F.glow+(q.gw||0);box_(at(25.2),W,N,Z,20.4*S,5.95*S,2*S,U[q.m]);
  tone_(q.rt);M.id=41;M.sp=1.1;
  for(const x of [5.9,44.1])box_(at(x),W,N,Z,1.2*S,6.6*S,2.6*S,U[q.rm]);
  box_(at(25,-5.9),W,N,Z,19.4*S,.65*S,2.1*S,U[q.rm]);tone_();
  // a strip of bone on the measuring edge; an ink-black bed for the three suns
  M.gw=F.glow;M.id=42;M.sp=.12;
  box_(at(25,3.75,2),W,N,Z,17.9*S,2.08*S,.26*S,U.sFei);
  tone_(deep);box_(at(25,-1.75,2),W,N,Z,17.9*S,3.38*S,.26*S,U.flat);
  for(let i=0;i<15;i++){
   const x=8.2+i*2.4,m=i%5===2;
   thread(at(x,5.9,2.4),at(x,m?1.45:3.81,2.4),m?.72:.52,S,'flat',m?.52:.27)
  }
  tone_();
  const X=mix(W,N,.707,.707),Y=mix(W,N,-.707,.707);
  M.sp=.9;
  for(let i=0;i<3;i++){
   const x=13+i*12,on=i<num;
   M.gw=F.glow+(on?.42+.16*beat:0);
   tone_(on?light:q.ct);box_(at(x,-1.75,2.5),X,Y,Z,2.45*S,2.45*S,.49*S,U[on?'flat':q.cu]);
   tone_(on?null:deep);ball(at(x,-1.75,3.1),W,N,Z,1.72*S,U.flat,6,.40)
  }
  tone_(q.ct);M.sp=1;M.gw=F.glow+(q.fg||0)+.38*beat;
  ring(at(49.4),W,N,Z,5,5,1.56,S,q.cu,12);
  tone_(beat?light:null);M.gw=F.glow+.88*beat;ball(at(49.4),W,N,Z,(2.5+beat*.92)*S,U[beat?'flat':'gold'],9,.71);
  if(beat>.18){
   const r=5.25+beat*4.6;
   ring(at(49.4),W,N,Z,r,r,.84*beat,S,'flat',12)
  }
  M.gw=F.glow;tone_();WEN.trim(F,'chi',h,W,N);sui_(F,at(-13),52,q)
 };
 stance('chi',
  {x:-5,y:41,hP:-3,cP:0,nP:-6,cY:35,hY:29,px:-12,qx:18,qp:22,rh:[14,-15,10],rd:[.71,.71,.07],lh:[-12,-12,-13]},
  {cP:35,hP:23,rh:[-16,-7,10],rd:[-.84,.55,.1],lh:[17,1,-2]},
  {rh:[16,4,12],rd:[.84,.53,.06],lh:[-11,-10,-10]},
  {rh:[-20,-14,10],rd:[-.11,.98,-.02],lh:BELT},
  {rh:[18,-15,10],rd:[.035,.99,.04],lh:[17,4,10],cP:7});

 /* Bi Fang. Pearl-white feathers along a recurve with two brush tips.
    W points to the upper limb. Each limb bends inward and back as the hand takes up the string. */
 const bow=[[3,0,2.35],[7,.1,3.18],[13,.56,3.58],[21,3.3,3.12],[30,8.7,2.74],[36,12.2,2.23],[40,12.8,2.08],[42,11.9,1.46]],
  plumes=[[9,-2.4,1,.6],[15,-3.2,1,1.82],[22,-1.9,.7,1.35],[29,.24,.4,.14]],
  tuft=[[40,12.6,0,1.6],[42,12.1,0,2.61],[45,10.3,0,2.88],[48,7.2,0,2],[50.4,3.5,0,.08]];
 function quiver(F,q){
  const M=GL.M,S=F.sc,C=F.C,H=F.H,h=mad3(F.J.hip,H.F,-8*S,H.U,2*S),
   D=nrm(mad3(zero,H.U,.85,C.F,-.62,C.R,.42)),[N,Z]=axes(F,D),at=slot(F,h,D,N,Z);
  M.id=46;M.sp=.32;tone_(q.t);thread(h,at(27),4.7,S,q.m,6.1);tone_();
  rim_(h,D,0,3,5.4,S,q,47);rim_(h,D,24,27,6.74,S,q,47);
  M.id=46;tone_(deep);ball(at(27),N,Z,D,5.57*S,UVS.flat,8,.28);tone_();
  // Seven feathers stand for the twenty. The middle one is tallest, the outer ones go first.
  M.id=48;M.sp=.36;
  for(let i=0,n=Math.ceil((F.gCount??20)*.35);i<n;i++){
   const j=(i+1>>1)*(i&1?1:-1)*.42,z=i%3-1,x=54-abs(j)*5-abs(z)*1.6,y=j*7.3;
   thread(at(27,j*3.2,z*1.6),at(x,y,z*2.6),1,S,'sLang',.75);
   tone_(i===0?cool:null);
   for(const k of [-1,1])thread(at(x-10,y*.8,z*2.2),at(x-1,y+k*1.38,z*2.6),.38,S,'white',1.28);
   tone_();thread(at(x-2,y,z*2.6),at(x+1,y,z*2.6),1.12,S,q.cu)
  }
 }
 ARMS_.gong=(F,rod)=>{
  const M=GL.M,q=PIN[F.pin||0],S=F.sc,h=handOf(F,5.6,9,-3),W=nrm(F.wd),[N,Z]=axes(F,W),at=slot(F,h,W,N,Z),
   draw=cl(F.gDraw||0),t=ss(0,.18,draw),hand=F.J.haL,mid=at(0,12.8);
  if(draw)for(let i=0;i<3;i++)mid[i]=lp(mid[i],hand[i],t);
  if(!F.bare)quiver(F,q);
  M.id=40;M.sp=.42;tone_(q.t);rod(h,W,-7,7,2.4,q.sh||'sDou',40);tone_();
  // Keep the string on both nocks even in the last frames of a release.
  for(const side of [-1,1]){
   const arm=(x,y=0,z=0)=>{const f=cl(x/40),v=f*f*draw;return at(side*(x-4.6*v),y+10.5*v,z)};
   M.id=41;M.sp=.7;M.gw=F.glow+(q.gw||0);
   for(let i=0;i<bow.length;i++){const [x,y,r]=bow[i];pt(i,arm(x,y));RA[i]=r*S;RB[i]=r*S*.78}
   frames(bow.length,0,0,1);loft(bow.length,8,UVS[q.m]);
   M.id=42;M.sp=.64;if(!F.pin||F.pin<2)trace(arm,plumes,S,side>0?'white':'steel');
   tone_(q.ct);M.sp=1;
   thread(arm(9,-1,1.4),arm(17,.8,2.8),.51,S,q.cu,1.2);
   thread(arm(17,.8,2.8),arm(27,6.2,1.9),1.2,S,q.cu,.18);tone_();
   rim_(h,W,5*side,8*side,3.65,S,q,42);
   const bands=M.n;
   for(let i=0;i<q.n;i++){
    const x=18+i*3.4;
    thread(arm(x,.44*x-5,2.45),arm(x-2.7,.44*x-2,2.45),.79,S,q.cu)
   }
   if(q.n)WEN.clearFace(F,bands);
   M.id=43;M.sp=.46;M.gw=F.glow+(q.lg||0);tone_(q.lt);
   trace(arm,tuft,S,q.n===3?'ink':q.lh,7);tone_();
   M.sp=1.1;tone_(q.ct);thread(arm(38,12.5),arm(41.5,12.1),2.97,S,q.cu,3.04);tone_();
   M.id=44;M.gw=F.glow;M.sp=.22;
   thread(arm(40,12.8),mid,.64,S,draw>.85?'gold':'white');
   if(F.pin){
    // Use the deformed limb tangent, so the ornament follows the recurve.
    const a=arm(16,1.4),b=arm(36,12.2),d=nrm(mad3(b,a,-1)),v=axes(F,d)[0];
    WEN.trim(F,'gong',arm(26,6.1),d,side>0?mix(v,Z,-1,0):v,side)
   }
  }
  if(draw){
   const rest=at(3.5,0,1.8),D=nrm([rest[0]-mid[0],rest[1]-mid[1],rest[2]-mid[2]]),
    root=mad3(mid,D,-3*S),a=mad3(mid,D,44*S);
   M.id=45;M.sp=.62;thread(root,a,1.14,S,q.sh||'sLang');
   for(const k of [-1,1])thread(root,mad3(mid,D,7*S,W,k*3.3*S),.42,S,'white',1.4);
   M.gw=F.glow+.25*draw;thread(a,mad3(a,D,3*S),2.2,S,q.cu,2.7);
   thread(mad3(a,D,3*S),mad3(a,D,13*S),3.05,S,'ink',.12);
   if(F.pin===3||F.pin===4)WEN.trim(F,'gong',a,D,null,2);
   M.gw=F.glow
  }
  sui_(F,at(-13,.55+1.1*draw,2),52,q)
 };
 stance('gong',
  {x:-3,y:38,hP:2,cP:6,cY:21,hY:36,px:-17,qx:21,rh:[23,-3,8],rd:[.57,.82,.05],lh:[6,-7,4]},
  {cP:47,rh:[-8,-12,14],rd:[-.99,.22,.07],lh:[19,-6,-3]},
  {rh:[18,2,13],rd:[.55,.83,.07],lh:[6,-4,4]},
  {rh:[-13,-12,10],rd:[.74,.32,-.54],lh:[12,-12,6]},
  {rh:[21,-5,7],rd:[.19,.98,.09],lh:[10,-5,5],cY:30,cP:12});

 // On the rack or on a card nothing pulls: the stone hangs off its chain, or the chain sags between the two.
 function hangs(F,h,D,S,t){
  const Q=[],flat=F.spun?0:cl(1.3-abs(D[1])*1.6),side=F.spun||flat?0:sin(t*1.7)*3.2;
  for(let i=0;i<=YLN+1;i++){
   const k=min(1,i/YLN),x=11+YLG*YLN*k*(1-.13*flat)+(i>YLN?18:0),b=4*k*(1-k);
   const p=mad3(h,D,x*S);p[0]+=side*k*k*S;p[1]+=(15*b+(i>YLN?-3:0))*flat*S;Q.push(p)
  }
  return Q
 }
 /* The black tortoise. Its beak bites the last link, its shell serves as the inkstone.
    The hollow in the stone takes a moving crescent of light as the ink banks up against its lip. */
 const feet=[[11,12],[12,-11],[-12,-11],[-11,12]];
 ARMS_.yanchui=(F,rod)=>{
  const M=GL.M,q=PIN[F.pin||0],S=F.sc,rack=F.bare&&!F.spun&&F.wd[1]<-.5,D=nrm(rack?mad3(zero,F.wd,-1):F.wd),h=rack?mad3(F.J.haR,D,-108*F.sc):handOf(F,0,13),U=UVS,spin=cl(F.ySpin||0),t=F.t||0;
  slung_(F);grip(F,h,D,rod,-14,11,40);rim_(h,D,7.6,11.6,3.65,S,q,41);
  const Q=F.bare?hangs(F,h,D,S,t):chain_(F,0),o=Q[YLN+1],anchor=Q[YLN];
  const W=nrm([o[0]-anchor[0],o[1]-anchor[1],o[2]-anchor[2]]),[N,Z]=axes(F,W),at=slot(F,o,W,N,Z);
  // Oval links, by turns face on and edge on, each one through the next.
  M.sp=1.13;M.gw=F.glow+(q.fg||0)*.65;
  for(let i=0;i<YLN;i++){
   const a=Q[i],b=Q[i+1],v=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...v)/S,X=nrm(v);
   let Y=crs(Zflat,X);Y=Math.hypot(...Y)<.1?N:nrm(Y);
   const A=crs(X,Y),r=i%2?1.22:.2,U_=mad3(zero,Y,cos(r),A,sin(r)),V=crs(X,U_),c=mad3(a,v,.5);
   M.id=i%2?40:42;tone_(i%2?[.62,.62,.7]:q.rt);
   ring(c,X,U_,V,2.7,3.5,1.12,S,q.n&&!(i%2)?q.cu:'steel',12,max(.6,l*.5-.45))
  }
  tone_();M.gw=F.glow;M.sp=.43;M.id=43;
  // clipped corners: the broad foot below the narrow waist
  tone_([.43,.4,.52]);box_(o,W,N,Z,15*S,11.5*S,7.9*S,U.jade);box_(o,W,N,Z,11.5*S,14.6*S,7.9*S,U.jade);
  tone_();M.id=44;M.sp=.72;M.gw=F.glow+(q.gw||0);
  box_(at(0,0,3),W,N,Z,13.5*S,13.6*S,5.45*S,U[q.m]);
  tone_(q.rt);
  for(const [x,y] of feet)ball(at(x,y,2),W,N,Z,3.34*S,U[q.rm],7,2.32);
  // head, eyes and the last ring clenched in the beak
  tone_(q.ct);M.sp=1;
  ball(at(-15),N,Z,W,5.7*S,U[q.cu],8,.94);ring(at(-19.4,0,.5),W,N,Z,3.3,4.1,1.45,S,q.cu,9);
  for(const s of [-1,1]){tone_(deep);ball(at(-16,s*2.8,4.6),W,N,Z,1.12*S,U.flat,6)}
  tone_();M.id=45;M.sp=.50;
  const edge=at(0,0,8.6);
  tone_(q.rt);ring(edge,W,N,Z,11.6,11.6,1.4,S,q.rm,15);
  tone_(deep);M.sp=.22;ball(edge,W,N,Z,10.9*S,U.flat,14,.15);
  // an ink crescent rising with the force of the swing
  M.gw=F.glow+.42*spin;tone_(spin>.6?light:cool);
  for(let i=0;i<9;i++){
   const v=i/8,b=.42+2.4*v+.16*sin(t*3)-spin*1.4,r=7.8+.7*sin(t*4+v*2);
   pt(i,at(r*cos(b),r*sin(b),10));RA[i]=RB[i]=S*(.10+(1.15+.48*spin)*sin(v*PI))
  }
  frames(9,0,0,1);loft(9,5,U.flat);
  const drops=M.n;
  for(let i=0;i<q.n;i++)ball(at(6-i*2.45,-5.5-i*1.22,10.1),W,N,Z,(1.54-.29*i)*S,U.flat,6,.6);
  if(q.n)WEN.clearFace(F,drops);
  tone_();M.gw=F.glow;WEN.trim(F,'yanchui',o,W,N);sui_(F,mad3(h,D,-15*S),52,q)
 };
 stance('yanchui',
  {x:-5,y:34,cP:14,hP:8,hY:48,cY:55,px:-23,qx:24,rh:[7,-7,13],rd:[.92,-.39,.11],lh:[-4,-2,-3]},
  {cP:53,rh:[-21,-6,11],rd:[-.98,-.21,.09],lh:[22,-1,-5]},
  {rh:[-15,8,14],rd:[-.94,-.32,.1],lh:[21,3,-5]},
  {rh:[-22,-11,10],rd:[-.9,-.39,.18],lh:BELT},
  {cP:16,rh:[1,-11,10],rd:[.85,.54,.06],gw:1,g:29})
}
