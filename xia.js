'use strict';
/* ---- the swordsman himself: a body cut for him alone. the bones, and so every reach and every blow, are the ones in rig.js;
   here is only what is hung on them. everything of his that is painted is at the end of skin.js ---- */
Object.assign(DRESS.hero,{body:1,lr:1.13,wide:0,neck:0,hatR:18.4,rt:[8.1,6.6,7.4,10,10.2,4.2],
 cape:{nx:8,ny:10,len:60,w0:22,w1:48,uv:'cape',air:3.7,damp:3.1},
 skirt:{f:{nx:7,ny:7,len:35,w0:15,w1:25,air:3.4,damp:3},b:{nx:7,ny:7,len:39,w0:22,w1:42,air:2.7,damp:3.4,g:1250},uv:'skirt'},
 tails:[{n:'thr',nx:3,ny:9,len:44,w0:3.2,w1:5,uv:'xhair',id:29,mat:3,air:3.6,damp:2.2,g:760,sp:.3},{n:'tsa',nx:2,ny:6,len:25,w0:3.2,w1:5,uv:'scarf',id:31,air:4,damp:2.2,sp:.8}]});
/* a point given in someone's own right, up and forward */
const xat=(p,b,r,u,f,S)=>[p[0]+(b.R[0]*r+b.U[0]*u+b.F[0]*f)*S,p[1]+(b.R[1]*r+b.U[1]*u+b.F[1]*f)*S,p[2]+(b.R[2]*r+b.U[2]*u+b.F[2]*f)*S];
/* rings round a body: [right, up, forward, half width, half depth] */
function xrings(p,b,L_,S){L_.forEach(([r,u,f,a,d],i)=>{pt(i,xat(p,b,r,u,f,S));for(let c=0;c<3;c++){LA[i*3+c]=b.R[c];LB[i*3+c]=b.F[c]}RA[i]=a*S;RB[i]=d*S});return L_.length}
/* a limb through its joint. rows: [where, half width, half depth, pushed toward ref]; where runs 0 to 1 to the joint and on to 2 */
function xlimb(a,m,b,rows,ref,uv,K,S,v0=0,v1=1,sag,cut,id2){const q=.2,A=[0,0,0],B=[0,0,0],Q=[0,0,0];for(let c=0;c<3;c++){A[c]=lp(a[c],m[c],1-q);B[c]=lp(m[c],b[c],q);Q[c]=m[c]+(m[c]-(A[c]+B[c])/2)*.4}
 rows.forEach(([t,ra,rb],i)=>{const o=i*3;for(let c=0;c<3;c++){if(t<=1-q)LC[o+c]=lp(a[c],m[c],t);else if(t>=1+q)LC[o+c]=lp(m[c],b[c],t-1);else{const u=(t-1+q)/(2*q),w=1-u;LC[o+c]=w*w*A[c]+2*u*w*Q[c]+u*u*B[c]}if(sag&&t>1)LC[o+c]+=sag[c]*Math.pow((t-1)*2,1.4)}RA[i]=ra*S;RB[i]=rb*S});
 const n=rows.length;frames(n,ref[0],ref[1],ref[2]);rows.forEach((r,i)=>{if(r[3])for(let c=0;c<3;c++)LC[i*3+c]+=LB[i*3+c]*r[3]*S});if(!cut){loft(n,K,uv,v0,v1);return}
 // one skin, two names: up to the cut it belongs to one part of him and beyond it to another, and nothing shows where they meet
 const M=GL.M,s=M.sub,N_=supple(n,s),k=cut*s,v=lp(v0,v1,k/(N_-1));M.sub=1;loft(k+1,K,uv,v0,v);for(const q of[LC,LA,LB])q.copyWithin(0,k*3,N_*3);for(const q of[RA,RB])q.copyWithin(0,k,N_);M.id=id2;loft(N_-k,K,uv,v,v1);M.sub=s;return N_-k}
const XTORSO=[[0,7.4,-.6,3.9,3.3],[0,5.9,-.4,7,4.5],[0,3.6,0,10.1,5.8],[0,0,.5,10.4,6.9],[0,-4,.5,9.3,6.5]],
 XBELLY=[[0,3,.1,7.7,5.8],[0,-2,0,6.6,5.3]],XHIP=[[0,4,0,7,5.7],[0,0,0,8,6.5],[0,-5,0,8.1,6.6]],
 XHEAD=[[0,8.5,-.6,.3,.3],[0,7.7,-.6,3.3,3.8],[0,5.5,-.5,5.4,6.2],[0,2.6,-.3,6.15,6.9],[0,0,-.1,6.2,7],[0,-2.4,.2,5.8,6.7],[0,-4.8,.8,4.7,5.7],[0,-6.7,1.5,3.2,4.1],[0,-7.8,1.9,1.7,2.3],[0,-8.2,2,.3,.3]],
 XHAIR=[[0,8.6,-1.4,.3,.3],[0,7.2,-1.8,4.3,4.6],[0,4,-2.1,6.3,6.1],[0,0,-2.3,6.6,6.1],[0,-4,-2.6,5.9,5.4],[0,-7.4,-3,4.4,3.9],[0,-9,-3.3,1.6,1.6]],
 XTHIGH=[[0,6.6,6.7],[.25,6.5,6.7,.2],[.5,5.8,6.1,.4],[.75,5.1,5.4,.3],[1,5,5.2,.3],[1.14,5.2,5.4],[1.26,4.6,4.7],[1.3,3.4,3.4]],
 XCALF=[[1.16,3.5,3.6],[1.32,3.9,4.2,-.5],[1.48,3.9,4.3,-.7],[1.66,3.3,3.6,-.4],[1.84,2.7,2.9],[1.97,2.6,2.8]],
 XSLEEVE=[[0,3.6,3.8],[.16,4.6,4.8],[.4,4.8,5],[.7,4.4,4.5],[.96,4.1,4.3],[1.16,4.2,4.5],[1.34,4.9,5.4],[1.5,5.6,6.6]],
 XBRACE=[[1.2,3.1,3.2],[1.4,3.4,3.6],[1.6,3.1,3.2],[1.72,2.7,2.8],[1.75,3.1,3.1],[1.83,3.1,3.1],[1.85,2.1,2.2]],
 XHAT=[[11.8,.3],[10.7,.11],[7.6,.32],[4.6,.57],[2.4,.80],[.7,.96],[0,1],[-.5,.985]];
const XLOCK=[[6,2.3,13.4,.86,0],[6.3,.7,11.4,.98,1.3],[6.3,-1.2,15.6,1.1,2.4]];
/* a head: round behind, and in front a brow, two hollows for the eyes, a nose, cheeks and a chin. the mask is stretched from the nose down, so below it the cloth runs smooth.
   u goes round with the face in the middle, v from the crown to the throat */
const XH={R:21,K:26,p:new Float32Array(22*27*3)};
function xhead(o,N,S,uv){const{R:n,K,p}=XH,L_=XHEAD,g=(x,s)=>Math.exp(-x*x/(2*s*s)),M=GL.M,b=M.n;for(let i=0;i<=n;i++){const t=i/n*(L_.length-1),a=min(L_.length-2,t|0),k=t-a,e=k*k*(3-2*k),A=L_[a],B=L_[a+1],u=lp(A[1],B[1],k),fw=lp(A[2],B[2],e),w=lp(A[3],B[3],k),d=lp(A[4],B[4],k);
  for(let j=0;j<=K;j++){const q=(j/K-.5)*TAU,c=cos(q),s=sin(q),nose=u>-2.7?g(q,.15)*1.75*ss(1.2,-2.5,u):g(q,.15+.10*ss(-2.7,-7,u))*1.75*(1-ss(-2.7,-7.6,u)*.8),
   z=c>0?nose+.42*g(u-1.5,.7)*g(abs(q)-.30,.22)-.62*g(u-.1,.8)*g(abs(q)-.34,.16)+.45*g(u+2.1,1)*g(abs(q)-.66,.2)+.5*g(u+7,1)*g(q,.3):0,X=(i*(K+1)+j)*3,r=w*s,f=fw+d*c+z;for(let c_=0;c_<3;c_++)p[X+c_]=o[c_]+(N.R[c_]*r+N.U[c_]*u+N.F[c_]*f)*S}}
 const W_=(K+1)*3;for(let i=0;i<=n;i++)for(let j=0;j<=K;j++){const x=(i*(K+1)+j)*3,l=j?x-3:x,r=j<K?x+3:x,a=i?x-W_:x,d=i<n?x+W_:x,ax=p[r]-p[l],ay=p[r+1]-p[l+1],az=p[r+2]-p[l+2],bx=p[d]-p[a],by=p[d+1]-p[a+1],bz=p[d+2]-p[a+2];let X=ay*bz-az*by,Y=az*bx-ax*bz,Z_=ax*by-ay*bx;if(X*(p[x]-o[0])+Y*(p[x+1]-o[1])+Z_*(p[x+2]-o[2])<0){X=-X;Y=-Y;Z_=-Z_}M.v(p[x],p[x+1],p[x+2],X,Y,Z_,lp(uv[0],uv[2],j/K),lp(uv[1],uv[3],i/n))}
 for(let i=0;i<n;i++)for(let j=0;j<K;j++){const a=b+i*(K+1)+j;M.q(a,a+1,a+K+2,a+K+1)}}
/* the straw cape. nothing is simulated: every strand knows where it would lie. before and behind it follows the trunk, at the sides it goes with the upper arm wherever that points,
   down the back it rides on the red cape and rises with it. two courses, the upper one shorter and standing off */
const SUO={K:30,R:5,p:new Float32Array(31*6*3),e:[0,0,0]};
function xsuo(F,uv){const{K,R:n,p}=SUO,J=F.J,S=F.sc,C=F.C,Q=J.chest,M=GL.M,lg=F.sl_?F.sl_.p:[0,0,0],cp=F.cape,arm=[['shR','elR',1],['shL','elL',-1]].map(([a,b,g])=>[J[a],nrm([J[b][0]-J[a][0],J[b][1]-J[a][1],J[b][2]-J[a][2]]),g]);
 for(let y=0;y<2;y++){const L0=y?10.6:18.4,off=y?2.7:1.5,b=M.n;for(let i=0;i<=K;i++){const a=(i/K)*TAU+PI,s=sin(a),c=cos(a),as=abs(s),[sh,A,g]=arm[s>=0?0:1],ws=ss(.34,.86,as)*(1-.85*cl(-(A[0]*C.F[0]+A[1]*C.F[1]+A[2]*C.F[2])*c*2.2)),wb=ss(-.12,-.62,c)*(1-ws),L_=L0*(1-.74*ss(.50,.90,c))*(1+.05*sin(a*5+y*2)),r0=[5.5*s,5.1+.4*c,4.9*c-.2],dr=lp(2.6,5,as);
   // the outer side of the arm for this strand
   let v=[0,1,2].map(q=>C.U[q]*.35+C.R[q]*g+C.F[q]*c*1.2),d_=v[0]*A[0]+v[1]*A[1]+v[2]*A[2];v=nrm([v[0]-A[0]*d_,v[1]-A[1]*d_,v[2]-A[2]*d_]);const P0=xat(Q,C,r0[0],r0[1],r0[2],S),ra=(4.7+off)*S;
   for(let j=0;j<=n;j++){const t=j/n,d=L_*t,X=(j*(K+1)+i)*3,e=ss(0,dr+2.4,d),up=5.1+.4*c-d*d/(d+dr*1.5),rs=lp(5.5,10.4+off,e),rf=lp(4.9,(c>0?7.3:7.4)+off,e),k=ss(3,9,d),k2=t**1.6;
    let x,Y,z;{const q=xat(Q,C,rs*s,up,rf*c+.2,S);x=q[0];Y=q[1];z=q[2]}
    if(ws>0){const u=d/6,l=d-6,x1=P0[0]+(sh[0]+v[0]*ra-P0[0])*u,y1=P0[1]+(sh[1]+v[1]*ra-P0[1])*u,z1=P0[2]+(sh[2]+v[2]*ra-P0[2])*u,f=(4.7+off+.13*max(0,l))*S;x=lp(x,lp(x1,sh[0]+A[0]*l*S+v[0]*f,k),ws);Y=lp(Y,lp(y1,sh[1]+A[1]*l*S+v[1]*f,k),ws);z=lp(z,lp(z1,sh[2]+A[2]*l*S+v[2]*f,k),ws)}
    if(wb>0&&cp){const nx=cp.nx,jj=min(cp.ny-1.001,d*S/cp.rv),j0=jj|0,fj=jj-j0,ii=cl((s*.92+1)/2)*(nx-1.001),i0=ii|0,fi=ii-i0,at=q=>{const o=j0*nx+i0,A_=cp.p;return lp(lp(A_[o*3+q],A_[o*3+3+q],fi),lp(A_[(o+nx)*3+q],A_[(o+nx)*3+3+q],fi),fj)},bx=at(0),by=at(1),bz=at(2),w=wb*ss(0,.35,t),o_=(off+.9)*S;x=lp(x,bx-C.F[0]*o_+C.U[0]*o_*.4,w);Y=lp(Y,by-C.F[1]*o_+C.U[1]*o_*.4,w);z=lp(z,bz-C.F[2]*o_+C.U[2]*o_*.4,w)}
    const fl=(sin(F.t*3.1+a*3)*.35+sin(F.t*7.3+a*5)*cl(abs(F.wx)*.0016,0,.7))*S;p[X]=x+(lg[0]+fl)*k2*S;p[X+1]=Y+lg[1]*k2*S;p[X+2]=z+lg[2]*k2*S}}
  const W_=(K+1)*3;for(let j=0;j<=n;j++)for(let i=0;i<=K;i++){const x=(j*(K+1)+i)*3,l=i?x-3:x+(K-1)*3,r=i<K?x+3:x-(K-1)*3,a=j?x-W_:x,d=j<n?x+W_:x,ax=p[r]-p[l],ay=p[r+1]-p[l+1],az=p[r+2]-p[l+2],bx=p[d]-p[a],by=p[d+1]-p[a+1],bz=p[d+2]-p[a+2];let X=ay*bz-az*by,Y=az*bx-ax*bz,Z_=ax*by-ay*bx;if(X*(p[x]-Q[0])+Y*(p[x+1]-Q[1]+4*S)+Z_*(p[x+2]-Q[2])<0){X=-X;Y=-Y;Z_=-Z_}M.v(p[x],p[x+1],p[x+2],X,Y,Z_,lp(uv[0],uv[2],(i/K+y*.37)%1.0001),lp(uv[1],uv[3],y?j/n*.41:.42+.58*j/n))}
  for(let j=0;j<n;j++)for(let i=0;i<K;i++){const a=b+j*(K+1)+i;M.q(a,a+1,a+K+2,a+K+1)}M.id++}}
/* four fingers closed round a shaft, the thumb over them */
function xfist(h,D,A,S,uv){const d=A[0]*D[0]+A[1]*D[1]+A[2]*D[2];let N=[A[0]-D[0]*d,A[1]-D[1]*d,A[2]-D[2]*d];if(Math.hypot(...N)<.2)N=nrm(crs(D,[0,0,1]));N=nrm(N);let Z=nrm(crs(D,N));if(Z[2]<0)Z=Z.map(v=>-v);
 const M=GL.M,o=M.sub;M.sub=1;[[-3.5,.4],[-3.1,2.7],[-2.5,3.4],[-1.75,2.9],[-.85,3.7],[0,3.1],[.85,3.7],[1.75,3],[2.6,3.3],[3.2,2.6],[3.6,.4]].forEach(([k,r],i)=>{pt(i,mad3(h,D,k*S,N,.3*S));for(let c=0;c<3;c++){LA[i*3+c]=Z[c];LB[i*3+c]=N[c]}RA[i]=RB[i]=r*S});loft(11,8,uv);
 pt(0,mad3(h,D,3*S,N,-2*S,Z,2*S));pt(1,mad3(h,D,2.9*S,N,.6*S,Z,3.6*S));pt(2,mad3(h,D,1.2*S,N,2.6*S,Z,3.1*S));RA[0]=RB[0]=1.5*S;RA[1]=RB[1]=1.3*S;RA[2]=RB[2]=.8*S;frames(3,D[0],D[1],D[2]);loft(3,6,uv);M.sub=o}
/* the sword hand sign: two fingers out, the other two held down by the thumb */
function xsign(h,A,S,uv){let P_=crs(A,[0,0,1]);if(Math.hypot(...P_)<.2)P_=[0,-1,0];P_=nrm(P_);if(P_[1]>0)P_=P_.map(v=>-v);const Q=nrm(crs(A,P_)).map(v=>v),q=Q[2]<0?Q.map(v=>-v):Q;const M=GL.M,o=M.sub;M.sub=1;
 [[-3.8,1.9,1.8],[-2,2.7,2],[.6,2.9,2],[2.2,2.5,1.8],[3,1.2,.9]].forEach(([k,a,b],i)=>{pt(i,mad3(h,A,k*S));for(let c=0;c<3;c++){LA[i*3+c]=P_[c];LB[i*3+c]=q[c]}RA[i]=a*S;RB[i]=b*S});loft(5,8,uv);
 const bar=(L_)=>{L_.forEach(([a,p,z,r],i)=>{pt(i,mad3(h,A,a*S,P_,p*S,q,z*S));RA[i]=RB[i]=r*S});frames(L_.length,q[0],q[1],q[2]);loft(L_.length,6,uv)};bar([[1.6,1.8,0,1.3],[5.4,1.7,.1,1.15],[8.8,1.3,0,.8]]);bar([[1.6,.1,.2,1.3],[5.6,.4,.3,1.15],[9.2,.7,.1,.8]]);bar([[2,-1.7,.4,1.4],[3.8,-1.7,1.2,1.4],[2.6,-1.6,2.3,1.1]]);bar([[-1.4,-.6,2,1.2],[1.4,-1,2.9,1.1],[3.2,-1.5,2.7,.8]]);M.sub=o}
/* what moves a little after he does: the mouths of the sleeves. and where the hair and the sash are tied */
function xiaLag(F,dt,pin){const J=F.J,S=F.sc,H=F.H,N=F.N,sv=F.sv||(F.sv={R:[0,3,0],L:[0,3,0],vR:[0,0,0],vL:[0,0,0],hR:null,hL:null});
 for(const s of['R','L']){const h=J['ha'+s],o=sv['h'+s]||h,p=sv[s],v=sv['v'+s];for(let c=0;c<3;c++){const u=cl((h[c]-o[c])/dt,-900,900),g=(c===1?2.6:0)-u*.013;v[c]+=((g-p[c])*420-v[c]*26)*dt;p[c]=cl(p[c]+v[c]*dt,-6,6)}sv['h'+s]=[h[0],h[1],h[2]]}
 for(const q of F.cl)q.gy=F.y+1.5;
 // the skirts fly as high as the belt and no higher, unless he is falling or head over heels
 F.skB.up=F.skF.up=abs(F.P[PX.rot])>16||F.wy>260?0:.34;
 // the straw on his shoulders is late as well
 {const o=F.sl_||(F.sl_={p:[0,0,0],v:[0,0,0],h:null}),h=J.chest,l=o.h||h;for(let c=0;c<3;c++){const u=cl((h[c]-l[c])/dt,-900,900),g=(c===1?-.3:0)-u*(c===1?.012:.0085);o.v[c]+=((g-o.p[c])*300-o.v[c]*17)*dt;o.p[c]=cl(o.p[c]+o.v[c]*dt,-5,5)}o.h=[h[0],h[1],h[2]]}
 const q=F.thr;for(let i=0;i<q.nx;i++)pin(q,i,J.head,N.R,(i/(q.nx-1)-.5)*3.4,N.U,2.4,N.F,-7.6);q.bk=F.bkp;q.bs=.22;
 for(let i=0;i<2;i++)pin(F.tsa,i,J.hip,H.R,3.6+i*1.4,H.U,4.6,H.F,7.4-i*.5)}
function xiaBody(F){const M=GL.M,J=F.J,H=F.H,C=F.C,N=F.N,S=F.sc,U=UVS,f=F.f,so=M.sub,side=cl((J.shR[2]-J.shL[2])/(18*S),-1,1),farL=1-.26*max(0,side),farR=1-.26*max(0,-side),dim=k=>{M.r=M.g=k;M.b=lp(1,k,.8)};M.sub=2;
 // legs: wide trousers tied under the knee, bound calves, cloth shoes
 for(const[h,k,a,ff,uu,id,fr_]of[[J.hiR,J.knR,J.anR,F.fR,F.uR,1,farR],[J.hiL,J.knL,J.anL,F.fL,F.uL,2,farL]]){dim(fr_);M.sp=.12;M.id=id;xlimb(h,k,a,XCALF,H.F,U.xwrp,9,S);xlimb(h,k,a,XTHIGH,H.F,U.leg,10,S);
  M.id=id+2;const R_=[ff[1]*uu[2]-ff[2]*uu[1],ff[2]*uu[0]-ff[0]*uu[2],ff[0]*uu[1]-ff[1]*uu[0]];[[-3.2,-2.6,1.4,1.6],[-1.8,-1.9,3,3.1],[1.2,-1.8,3.2,3.2],[4.6,-3,3,2],[8,-3.7,3,1.5],[10.6,-3.6,2,1.2],[11.8,-3.2,.6,.6]].forEach(([d,u,a_,b_],i)=>{for(let c=0;c<3;c++){LC[i*3+c]=a[c]+(ff[c]*d+uu[c]*u)*S;LA[i*3+c]=R_[c];LB[i*3+c]=uu[c]}RA[i]=a_*S;RB[i]=b_*S});loft(7,9,U.boot)}
 dim(1);
 // trunk: broad at the shoulder, narrow at the belt
 M.id=5;M.sp=.3;{let i=0;const lay=(p,b,L_,b2,k)=>{for(const[r,u,g,a,d]of L_){pt(i,xat(p,b,r,u,g,S));for(let c=0;c<3;c++){LA[i*3+c]=b2?lp(b.R[c],b2.R[c],k):b.R[c];LB[i*3+c]=b2?lp(b.F[c],b2.F[c],k):b.F[c]}RA[i]=a*S;RB[i]=d*S;i++}};lay(J.chest,C,XTORSO);lay(J.mid,C,XBELLY,H,.5);lay(J.hip,H,XHIP);loft(i,16,U.torso)}
 M.sp=.55;loft(xrings(J.hip,H,[[0,8.8,0,6.4,5.2],[0,8.6,.1,7.7,6.5],[0,5.8,.1,7.7,6.5],[0,3,.1,8.1,6.9],[0,2.7,0,6.8,5.6]],S),16,U.xbelt);
 M.sp=.4;M.r=.86;M.g=.78;M.b=.76;{const k=[4.4,4.7,7.1];M.id=19;ball(xat(J.hip,H,k[0],k[1],k[2],S),H.R,H.F,H.U,1.35*S,U.scarf,8,.86);for(const[g,l,d]of[[-1,3.6,2.4],[1,3.1,2.9]]){[[0,0,0,.5],[.45,.8,.5,1.15],[1,.1,.3,1.05],[.7,-1,.2,.8],[.1,-.5,.2,.4]].forEach(([x,y,z,r],i)=>{pt(i,xat(J.hip,H,k[0]+g*l*x,k[1]+y-d*x*.5,k[2]+z-.4*x*l*.3,S));RA[i]=r*S;RB[i]=.5*S});frames(5,H.F[0],H.F[1],H.F[2]);loft(5,6,U.scarf,.1,.6)}}dim(1);
 // sleeves: one cloth with the coat at the shoulder, open at the wrist
 const sv=F.sv,arm=(sh,el,ha,g,fr_,id)=>{const s=g>0?'R':'L',a=xat(sh,C,-g*3.2,.4,0,S),sag=sv?sv[s].map(v=>v*S):[0,3*S,0],ref=[-sag[0]*.05,-1,.12],A=nrm([ha[0]-el[0],ha[1]-el[1],ha[2]-el[2]]);dim(fr_);
  M.sp=.28;M.id=5;const m=xlimb(a,el,ha,XSLEEVE,ref,U.arm,10,S,0,1,sag,2,133);
  const e=mad3(lp3(el,ha,.49),sag,.97),n=(m-1)*3,X=LB.slice(n,n+3),Y=LA.slice(n,n+3);M.r=.36*fr_;M.g=.30*fr_;M.b=.34*fr_;M.sp=0;[[0,5.6,6.6],[-.5,5.2,6.1],[-3,3.2,3.4]].forEach(([k,p,q],i)=>{pt(i,mad3(e,A,k*S));for(let c=0;c<3;c++){LA[i*3+c]=Y[c];LB[i*3+c]=X[c]}RA[i]=p*S;RB[i]=q*S});M.sub=1;loft(3,10,U.arm,.1,.5);M.sub=2;dim(fr_);
  M.id=id;M.sp=.5;xlimb(a,el,ha,XBRACE,ref,U.xbrc,8,S);return A};
 const AL=arm(J.shL,J.elL,J.haL,-1,farL,10),AR=arm(J.shR,J.elR,J.haR,1,farR,11),hv=[U.hand[0],U.hand[1],U.hand[2],lp(U.hand[1],U.hand[3],.4)],dual=F.pen==='pan'||F.pen==='cai'||F.pen==='dou2',two=dual||F.pen==='gong'&&F.gDraw>0||F.pen==='quan'||F.pen==='juan'||/^(mo|suan)$/.test(F.pen),gw=F.P[PX.gw],hit=F.A&&F.A.limb&&F.at<F.A.d;
 M.sp=.1;dim(farR);M.id=15;xfist(J.haR,F.wd,AR,S,hv);dim(farL);M.id=14;if(F.gk>.4)xfist(J.haL,F.ld,AL,S,hv);else if(two||gw>.35||hit)xfist(J.haL,gw>.35?F.wd:dual?F.ld:nrm(crs(AL,[0,0,1])),AL,S,hv);else xsign(J.haL,AL,S,hv);dim(1);
 M.id=33;M.sp=.16;M.r=.90;M.g=.86;M.b=.80;xsuo(F,U.xsuo);dim(1);
 // the cloth round his neck: one turn close under the chin, one fallen loose on the chest
 M.id=17;M.sp=.4;for(const[rr_,rf,u,uf,v,t,ub]of[[7.9,7.1,3.1,-3.4,2.7,1.7,1.2],[5.7,6.2,6.6,-.6,2.5,1.6,.6]]){const n=27;for(let i=0;i<n;i++){const a=i/(n-1)*TAU+PI,c_=cos(a),s_=sin(a),up=u+(c_>0?uf*c_*c_:ub*c_*c_)+.32*sin(a*4+rr_)*(1-.4*c_);for(let c=0;c<3;c++){LC[i*3+c]=J.chest[c]+(C.F[c]*(c_*rf-.2)+C.R[c]*s_*rr_+C.U[c]*up)*S;LB[i*3+c]=C.F[c]*c_+C.R[c]*s_;LA[i*3+c]=C.U[c]}RA[i]=(v+.35*sin(a*2+1)+.30*sin(a*7+rf))*S;RB[i]=(t+.34*sin(a*5+rf*2))*S}M.sub=1;loft(n,10,[U.scarf[0],U.scarf[1],U.scarf[2],lp(U.scarf[1],U.scarf[3],.72)]);M.sub=2}
 // head: a jaw, a nose under the mask, hair behind
 const hd=xat(J.head,N,0,.9,0,S);M.id=6;M.sp=.10;xhead(hd,N,S,F.sip>.3?U.xface2:U.xface);M.sp=.34;loft(xrings(hd,N,XHAIR,S),14,[U.xhair[0],U.xhair[1],U.xhair[2],lp(U.xhair[1],U.xhair[3],.5)]);
 // what falls from under the hat: three thin locks a side, each ending like a brush
 M.sp=.42;for(const g of[-1,1]){const w=cl(-F.wx*.006,-2.4,2.4);for(const[r0,z0,l,q0,o]of XLOCK){[[0,1],[.36,1.02],[.72,.72],[1,.08]].forEach(([k,q],i)=>{pt(i,xat(hd,N,g*(r0+.9*sin(k*2.6)-.5*k),3.4-l*k,z0+.7*sin(k*3+o),S));LC[i*3]+=w*k*k*(2.2+o*.5)+sin(F.t*2.1+o)*k*.35;RA[i]=q*q0*S;RB[i]=q*q0*.62*S});frames(4,N.F[0],N.F[1],N.F[2]);loft(4,5,[U.xhair[0],U.xhair[1],lp(U.xhair[0],U.xhair[2],.5),U.xhair[3]])}}
 // the hat, low over the eyes from the side, lifted a little when he looks at you
 {const fq=F.fq||0,a=(F.hx+lp(-7,-11,fq))*DG,ca=cos(a),sa=sin(a),u=[0,1,2].map(c=>N.U[c]*ca+N.F[c]*sa),v=[0,1,2].map(c=>N.F[c]*ca-N.U[c]*sa),hr=F.K.hatR,b=lp(4.7,4.3,fq),rim=(L_)=>L_.forEach(([h,r],i)=>{for(let c=0;c<3;c++){LC[i*3+c]=hd[c]+(u[c]*(h+b)-v[c]*1.1)*S;LA[i*3+c]=N.R[c];LB[i*3+c]=v[c]}RA[i]=RB[i]=(r===.3?.3:r*hr)*S});
  M.id=7;M.sp=.2;M.sub=1;M.r=.90;M.g=.80;M.b=.66;rim(XHAT);loft(8,28,U.xhat);M.id=8;M.r=.26;M.g=.22;M.b=.24;M.sp=0;rim([[-.4,.98],[2.4,.6],[4,.34]]);loft(3,20,U.hat,.95,.1);
  M.r=.62;M.g=.14;M.b=.11;M.id=6;for(const g of[-1,1]){pt(0,mad3(hd,N.R,g*6.6*S,u,(b+1)*S));pt(1,xat(hd,N,g*6.1,-2.4,1.2,S));pt(2,xat(hd,N,g*3.2,-7.6,3,S));for(let i=0;i<3;i++)RA[i]=RB[i]=.45*S;frames(3,N.F[0],N.F[1],N.F[2]);loft(3,5,U.flat)}}
 dim(1);M.sp=.1;M.sub=so}
const lp3=(a,b,k)=>[lp(a[0],b[0],k),lp(a[1],b[1],k),lp(a[2],b[2],k)];

/* ================= his own clothes, painted =================
   the last strip of the sheet, y 3840 and down; the face sits where the old one did */
function xiaSkin(c,H_){const{cell,grad,weave,folds,mottle,cloud}=H_,Y=3840,line=(p,wd,col,a=1,pr)=>stroke(c,p,wd,col,a,{seed:7,pr:pr||(k=>sin(PI*(.08+.92*k)))}),cut=f=>{c.globalCompositeOperation='destination-out';c.fillStyle='#000';f();c.globalCompositeOperation='source-over'};seed(7311);
/* the face: only a hand's breadth of it shows between hat and mask, so everything it has to say is in brow and eye */
const face=dn=>(w,h)=>{const m=w*.5;c.fillStyle=grad(0,0,0,h,[[0,'#8d5a40'],[.40,'#a26a4a'],[.47,'#d69c72'],[.55,'#eebd92'],[.64,'#e9b58a']]);c.fillRect(0,0,w,h);
 for(const g of[-1,1]){c.fillStyle='rgba(112,48,34,.42)';c.beginPath();c.ellipse(m+g*18,117,17,10,g*.14,0,7);c.fill();c.fillStyle='rgba(255,214,176,.5)';c.beginPath();c.ellipse(m+g*25,133,12,5,g*-.3,0,7);c.fill()}
 line([[m-5,100],[m-6.5,122],[m-8,138]],5,'#8f5337',.5);line([[m+2,104],[m+1.5,122],[m+1,136]],3.4,'#ffe2c0',.8);
 // what the mask hides: the end of the nose, a mouth, the shadow under the lip
 if(dn){line([[m-10,142],[m-3,147],[m+3,147],[m+10,142]],3.6,'#8f5337',.8);line([[m-6,139],[m,143],[m+6,139]],4,'#ffe2c0',.6);line([[m-15,163],[m-5,160.5],[m,162],[m+5,160.5],[m+15,163]],4.6,'#7a2a22',.95);line([[m-9,169],[m,171],[m+9,169]],3.4,'#c9805c',.7)}
 for(const g of[-1,1]){const x=m+g*18.5,Q=q=>[x+g*q[0],q[1]];
  c.fillStyle='#f7efe0';c.beginPath();c.moveTo(...Q([-10,124.5]));c.quadraticCurveTo(...Q([-1,113.5]),...Q([13,113.5]));c.quadraticCurveTo(...Q([5,126.5]),...Q([-10,124.5]));c.fill();
  c.fillStyle='#2a1512';c.beginPath();c.ellipse(x+g*1.2,118.6,5,5.6,0,0,7);c.fill();c.fillStyle='#8a3a20';c.beginPath();c.ellipse(x+g*1.4,120.4,3,2.6,0,0,7);c.fill();c.fillStyle='#050406';c.beginPath();c.arc(x+g*1.2,118.4,2.5,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x-1.6,116.2,1.5,0,7);c.fill();
  // the lid: one stroke, thin at the nose, lifted at the end
  line([Q([-12,125]),Q([-3,115.6]),Q([7,112.2]),Q([19,107.4])],6.4,'#0e0b10',1,k=>.42+.75*k-.85*k*k*k);line([Q([-8,126.6]),Q([3,126.4]),Q([11,120.5])],2,'#6b3a2a',.8);
  // a brow like a sword
  line([Q([-14,109]),Q([-2,101.5]),Q([12,95]),Q([28,93])],9.4,'#0f0c11',1,k=>.62+.62*sin(PI*min(1,k*1.15))-.62*k*k*k)}
 // the shadow the hat throws, and hair round the back and down the temples
 c.fillStyle=grad(0,84,0,118,[[0,'rgba(38,16,26,.78)'],[1,'rgba(38,16,26,0)']]);c.fillRect(0,84,w,34);
 c.fillStyle='#17141b';c.beginPath();c.moveTo(0,0);c.lineTo(w,0);c.lineTo(w,h);c.lineTo(w*.77,h);c.quadraticCurveTo(w*.725,132,w*.72,98);c.quadraticCurveTo(w*.62,78,m,84);c.quadraticCurveTo(w*.38,78,w*.28,98);c.quadraticCurveTo(w*.275,132,w*.23,h);c.lineTo(0,h);c.closePath();c.fill();
 for(let i=0;i<60;i++){const x=R()<.5?rr(0,w*.27):rr(w*.73,w);line([[x,rr(0,40)],[x+rr(-6,6),120],[x+rr(-8,8),h]],rr(1,3),R()<.45?'#4c4456':'#08070a',.6)}
 // a few hairs that will not stay under the hat
 for(const[x,y,e,k]of[[m-20,122,-4,2.6],[m-9,116,3,1.8],[m+15,128,5,2.8],[m+23,112,2,1.8]])line([[x+e*2.4,78],[x+e*.6,98],[x,y]],k,'#120f15',.95,k_=>1.1-k_);
 // the mask: stretched over the nose, gathered at the ears
 const Yd=dn?50:0,e=[[w*.19,152],[w*.31,144],[w*.42,137],[m,131.5],[w*.58,137],[w*.69,144],[w*.81,152]].map((q,i)=>[q[0],q[1]+(i%6?Yd:Yd*.7)+(dn&&i%6?6:0)]);c.fillStyle=grad(0,128+Yd,0,h+Yd,[[0,'#c2301f'],[.30,'#a3201a'],[1,'#5a0d0d']]);c.beginPath();c.moveTo(w*.19,h);e.forEach(q=>c.lineTo(...q));c.lineTo(w*.81,h);c.fill();
 c.save();c.translate(0,Yd);for(const g of[-1,1])for(let i=0;i<7;i++)line([[m+g*rr(2,8),141+i*7],[m+g*rr(24,36),146+i*8],[m+g*rr(64,78),151+i*13]],rr(2,4.8),i%2?'#4d0a0b':'#e0583e',i%2?.6:.42);
 line([[m-1.5,133],[m-2.5,150],[m-1,166]],5,'#f07a58',.42);line([[m+7,137],[m+9,152],[m+5,168]],6,'#4d0a0b',.4);c.restore();line(e,4,'#3c0809',1,()=>1);line(e.map(q=>[q[0],q[1]+4.6]),2,'#f08a62',.65,()=>1)};cell('xface',1280,768,256,256,face(0));
/* straw for the shoulders: two courses, tied through with cord, the ends as they grew */
cell('xsuo',0,Y,512,256,(w,h)=>{
 // one bundle: bound at the top, open below, running out in a point
 const tuft=(x,wd,y0,y1,tip,cs)=>{const p=[[x-1,y0],[x+wd+1,y0],[x+wd*1.02,y1-tip],[x+wd*.80,y1-tip*.42],[x+wd*rr(.42,.58),y1],[x+wd*.20,y1-tip*.42],[x-wd*.02,y1-tip]];c.fillStyle=grad(0,y0,0,y1,[[0,cs[3]],[.35,cs[1]],[.78,cs[0]],[1,cs[2]]]);c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fill();c.save();c.clip();for(let i=0;i<7;i++){const u=rr(.04,.96),X=x+wd*u;line([[X,y0],[X+rr(-1,1),lp(y0,y1,.5)],[x+wd*lp(u,.5,.7),y1]],rr(1.2,3),[cs[2],cs[0],cs[3]][R()*3|0],rr(.5,.9),()=>1)}c.restore();line([p[1],p[2],p[3],p[4]],2.6,'#241505',.85,()=>1);line([p[0],p[6],p[5],p[4]],1.6,'#241505',.55,()=>1)},
  course=(y0,y1,n,dark,light)=>{const wd=w/n;for(let i=-1;i<=n;i++)tuft((i+.5)*wd+rr(-2,2),wd*1.04,y0,y1-rr(6,(y1-y0)*.14),(y1-y0)*rr(.24,.34),dark);for(let i=0;i<n;i++)tuft(i*wd+rr(-1.5,1.5),wd*rr(.9,1.02),y0,y1-rr(0,(y1-y0)*.12),(y1-y0)*rr(.26,.40),light);c.fillStyle=grad(0,y0,0,lp(y0,y1,.30),[[0,'rgba(22,12,4,.6)'],[1,'rgba(22,12,4,0)']]);c.fillRect(0,y0,w,(y1-y0)*.30)};
 course(h*.42,h,25,['#7a5a2a','#4b3416','#8f6d38','#2a1a08'],['#b18c4b','#8a6830','#d6b878','#4e3616']);course(0,h*.41,29,['#8a6831','#553b19','#9f7b40','#2e1d0a'],['#c9a660','#a07b3d','#ecd59a','#5c411c']);
 // a red cord ties the upper course through
 const y=h*.19;line([[-4,y],[w*.33,y+1.5],[w*.66,y-1.5],[w+4,y]],8,'#22090a',.8,()=>1);line([[-4,y],[w*.33,y+1.5],[w*.66,y-1.5],[w+4,y]],5,'#b02a1c',1,()=>1);for(let x=0;x<w;x+=12)line([[x,y+4],[x+6,y-4]],1.6,'#5a0f0c',.8,()=>1)},1);
/* the hat: finer plait, a worn brim, and across it the one stroke he is named for */
cell('xhat',512,Y,512,256,(w,h)=>{c.fillStyle=grad(0,0,0,h,[[0,'#b98a45'],[.4,'#e2bd74'],[.8,'#efd49a'],[1,'#c79a54']]);c.fillRect(0,0,w,h);
 // the strips run from the peak outward and are crossed on the slant
 for(let i=0;i<64;i++){const x=i*w/64;c.fillStyle=`rgba(92,56,20,${i%2?.42:.22})`;c.fillRect(x-1.1,0,2.2,h);c.fillStyle='rgba(255,242,204,.34)';c.fillRect(x+1.4,0,1.5,h)}for(const g of[-1,1])for(let i=-20;i<70;i++){const x=i*w/52;c.strokeStyle=`rgba(104,64,24,${g>0?.34:.24})`;c.lineWidth=1.5;c.beginPath();c.moveTo(x,h);c.lineTo(x+g*150,0);c.stroke()}
 for(let i=0;i<170;i++){const x=rr(0,w),y=rr(h*.1,h);line([[x,y],[x+rr(-4,4),y+rr(6,22)]],rr(.8,2),R()<.5?'#6d441a':'#fff0c4',rr(.25,.7),()=>1)}mottle(w,h,18,['#8a5a24','#fff0c4'],.10,16,60);
 // two hoops under the straw, a bound brim
 for(const y of[h*.36,h*.66]){c.fillStyle='rgba(96,56,20,.38)';c.fillRect(0,y,w,5);c.fillStyle='rgba(255,240,200,.4)';c.fillRect(0,y-3,w,3)}c.fillStyle='#5d331a';c.fillRect(0,h-13,w,13);c.fillStyle='#d9ab55';c.fillRect(0,h-15,w,2.6);for(let x=0;x<w;x+=11)line([[x,h],[x+7,h-13]],2.4,'#2c170c',.8,()=>1);c.fillStyle='#8e1c15';c.fillRect(0,0,w,16);c.fillStyle='#d9ab55';c.fillRect(0,16,w,3);
 // 一笔: from the peak in front, round over the near side and off the brim, dry at the end
 const p=[[w*.46,h*.30],[w*.52,h*.50],[w*.62,h*.70],[w*.74,h*.80],[w*.88,h*.80]],pr=k=>.55+.75*sin(PI*min(1,k*1.25+.08))*(1-.35*k);line(p,46,'#17131a',.97,pr);for(let i=0;i<26;i++){const d=rr(-20,20),k=rr(.45,.8);line([[w*lp(.62,.74,k),h*.75+d],[w*lp(.76,.9,k),h*.80+d],[w*rr(.92,.99),h*(.79+rr(-.03,.03))+d*1.1]],rr(1.4,4),'#17131a',rr(.6,.95))}for(let i=0;i<30;i++){const d=rr(-15,15);line([[w*rr(.66,.8),h*.77+d],[w*rr(.84,.95),h*.80+d]],rr(.8,2),'#e8c888',rr(.4,.9))}},2);
/* hair: strands, a light lying across them, ends like a wet brush */
cell('xhair',1024,Y,128,256,(w,h)=>{c.fillStyle='#131017';c.fillRect(0,0,w,h);for(let i=0;i<70;i++){const x=rr(0,w);line([[x,-4],[x+rr(-5,5),h*.5],[x+rr(-8,8),h]],rr(1,3.4),['#2c2633','#07060a','#443b4e','#1b1720'][R()*4|0],.85,()=>1)}for(const y of[h*.18,h*.46]){for(let i=0;i<40;i++){const x=rr(0,w);line([[x,y+rr(-14,0)],[x+rr(-2,2),y+rr(8,26)]],rr(1,2.6),'#8b86a8',rr(.25,.6))}}cut(()=>{for(let x=0;x<w;){const s=rr(3,8),d=rr(8,58);c.beginPath();c.moveTo(x,h+2);c.lineTo(x+s*.5,h-d);c.lineTo(x+s,h+2);c.fill();x+=s}})},2);
/* the cape was cut from the same cloth as before; now its lower edge runs out in dry strokes, front and lining alike */
{const w=256,h=512,tear=[];for(let x=0;x<w;){const s=rr(4,15),d=(rr(0,1)**1.7)*78+4;tear.push([x,s,d]);x+=s}for(const X of[0,w]){c.save();c.translate(X,0);c.beginPath();c.rect(0,0,w,h);c.clip();c.fillStyle=grad(0,h*.80,0,h,[[0,'rgba(20,13,18,0)'],[.7,'rgba(20,13,18,.72)'],[1,'rgba(20,13,18,.96)']]);c.fillRect(0,h*.80,w,h*.2);for(const[x,s,d]of tear){line([[x+s*.5,h-d-rr(40,120)],[x+s*.5+rr(-3,3),h-d*.6],[x+s*.5,h]],s*rr(.5,1.1),'#140f14',rr(.5,.95),k=>.25+.9*k)}cut(()=>{for(const[x,s,d]of tear){c.beginPath();c.moveTo(x,h+2);c.lineTo(x+s*.18,h-d*.7);c.lineTo(x+s*.45,h-d);c.lineTo(x+s*.7,h-d*.8);c.lineTo(x+s*.8,h+2);c.fill()}});c.restore()}}
/* a pattern in the weave, seen only where the light lies on it: lozenges, a small blossom in every other one */
{const pat=(n,k,a,sx,sy)=>{const u=UVS[n],x=u[0]*SK_-3,y=u[1]*SKH_-3,w=(u[2]-u[0])*SK_+6,h=(u[3]-u[1])*SKH_+6;c.save();c.beginPath();c.rect(x,y,w,h*k);c.clip();c.translate(x,y);for(const[o,col]of[[1.2,`rgba(74,6,8,${a})`],[0,`rgba(255,164,120,${a*.62})`]]){c.strokeStyle=col;c.lineWidth=1.3;c.beginPath();for(let i=-20;i<40;i++){c.moveTo(i*sx,-10+o);c.lineTo(i*sx+(h+20)*sx/sy,h+10+o);c.moveTo(i*sx,-10+o);c.lineTo(i*sx-(h+20)*sx/sy,h+10+o)}c.stroke()}for(let j=0;j*sy<h*2;j++)for(let i=-1;i*sx<w+sx;i++)if((i+j)%2===0){const X=i*sx+(j%2)*sx/2,Y_=j*sy/2-10+sy/2;c.fillStyle=`rgba(255,186,120,${a*.9})`;for(let q=0;q<4;q++){const g=q*PI/2;c.beginPath();c.ellipse(X+cos(g)*2.6,Y_+sin(g)*2.6,2,1.5,g,0,7);c.fill()}}c.restore()};pat('torso',.80,.26,26,30);pat('arm',.85,.26,22,26)}
// the same face with the mask pulled under the chin, for drinking. the dice are put back as they were, so that no other cell comes out differently for it.
// the square is one of the few nobody uses: a cloth's lining lies 256 to the right of its face, so an empty name does not mean an empty place
{const k=S;seed(7311);cell('xface2',1792,3584,256,256,face(1));S=k}}
